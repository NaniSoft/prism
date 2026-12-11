/**
 * The site's `predev` chain, with the four package builds gated on staleness.
 *
 * `pnpm dev` used to rebuild tokens, ui, llms and mcp-server unconditionally
 * before the dev server started, so a cold start paid for four builds even on
 * a tree nothing had touched since the last one. This script keeps the chain
 * and its order, and makes each build earn its place: a package builds only
 * when its `dist/` is missing or empty, or when some file it is built from is
 * newer than the newest file in `dist/`. A fresh package prints one line
 * saying the build was skipped and why, and the chain moves on.
 *
 * **The inputs are the package's `src/` tree plus its build entry.** The
 * `src/` walk is the whole of the source surface for every package here: the
 * token JSON under `packages/tokens/src`, the corpus builder under
 * `packages/llms/src`, the server under `packages/mcp-server/src`. The build
 * entry sits beside the walk because it is an input the walk cannot see: for
 * ui it is `scripts/build.mjs`, the script whose inputs decide what `dist/`
 * holds, and each package names its own equivalent. The predecessor's `dist/`
 * in build order is the third input, for the reason the freshness paragraph
 * below gives. Everything else a build happens to read is outside the gate,
 * and the gate says so rather than claiming a freshness it does not hold.
 *
 * **The freshness test is mtimes, and its limits are stated rather than
 * hidden.** A source file rewritten with identical bytes still rebuilds,
 * because the mtime moved and the script cannot know the bytes did not. Each
 * package also reads the `dist/` of the package built before it, because that
 * is a real input: the ui stylesheet is compiled over the emitted token CSS,
 * and the corpus over the ui catalogue, so a tokens rebuild makes ui stale by
 * the same test and the staleness cascades down the chain in build order,
 * settling once each rebuilt `dist/` is newer than the one before it. What
 * the test still does not see is everything else a build reads outside its
 * `src/`, its build entry and that predecessor `dist/`, the site's own content
 * tree among it for the corpus. What the test does hold is the case it exists
 * for, a tree nobody has edited since the last build, and on that tree all
 * four builds skip.
 *
 * **The unconditional steps stay unconditional, in their original order.**
 * Copying the changelogs runs first either way, because the llms corpus reads
 * the copies it writes and a build that gated the copy behind a freshness
 * test would gate it behind the wrong package's clock. The dev cache guard
 * runs after the token build it fingerprints, and the demo and API generators
 * run last, exactly as the shell line this replaces ordered them. A step that
 * fails stops the chain with its own exit code: the shell `&&` semantics the
 * line had, carried over rather than reinterpreted.
 *
 * Run: `node scripts/predev.mjs`, from the package's own `predev` script.
 */
import { spawnSync } from 'node:child_process'
import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SITE = path.join(HERE, '..')
const REPO = path.join(SITE, '..', '..')

/**
 * The four packages `predev` built, in the order it built them, with the build
 * entry each one's freshness walk cannot see. The order is load bearing and
 * unchanged: ui is built against the tokens just emitted, and the corpus is
 * built against the ui catalogue and the changelog copies above it.
 */
const PACKAGES = [
  {
    name: '@nanisoft/prism-tokens',
    dir: path.join(REPO, 'packages', 'tokens'),
    buildInputs: [path.join('build', 'build.mjs')],
  },
  {
    name: '@nanisoft/prism-ui',
    dir: path.join(REPO, 'packages', 'ui'),
    buildInputs: [path.join('scripts', 'build.mjs')],
  },
  {
    name: '@nanisoft/prism-llms',
    dir: path.join(REPO, 'packages', 'llms'),
    buildInputs: [path.join('scripts', 'build.mjs')],
  },
  {
    name: '@nanisoft/prism-mcp-server',
    dir: path.join(REPO, 'packages', 'mcp-server'),
    buildInputs: ['tsconfig.build.json'],
  },
]

const IS_WINDOWS = process.platform === 'win32'

/**
 * Runs one step of the chain with inherited stdio, as the shell line did, and
 * stops the chain on failure. `pnpm` is a `.cmd` shim on Windows, which
 * `spawnSync` will not launch without a shell, so the pnpm steps and only the
 * pnpm steps go through one; the node steps name the interpreter directly and
 * need no shell on any platform.
 */
function run(label, command, args, cwd, throughShell = false) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: throughShell && IS_WINDOWS,
  })
  if (result.error) {
    console.error(`predev: ${label} could not start: ${result.error.message}`)
    process.exit(1)
  }
  if (result.status !== 0) {
    console.error(
      `predev: ${label} failed with exit code ${result.status ?? 'unknown'}; stopping the chain.`,
    )
    process.exit(result.status ?? 1)
  }
}

/** The newest mtime under `target`, file or tree, or null when it holds no file. */
function newestMtime(target) {
  let rootStat
  try {
    rootStat = statSync(target)
  } catch {
    return null
  }
  if (!rootStat.isDirectory()) return rootStat.mtimeMs

  let newest = null
  const stack = [target]
  while (stack.length > 0) {
    const dir = stack.pop()
    let entries
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        stack.push(full)
      } else {
        try {
          const mtime = statSync(full).mtimeMs
          if (newest === null || mtime > newest) newest = mtime
        } catch {
          // A file removed between the walk and the stat is a file the build
          // will not read either; it decides nothing here.
        }
      }
    }
  }
  return newest
}

/**
 * Why a package is stale, or null when its `dist/` is newer than everything
 * it is built from. Missing and empty are one answer, because a `dist/` with
 * no files in it decides nothing about freshness and the build is the only
 * way to fill it. `previousDist` is the predecessor's `dist/` in build order,
 * or null for the first package: it is an input like any other, so a rebuild
 * upstream reads here as staleness downstream.
 */
function staleReason(pkg, previousDist) {
  const newestDist = newestMtime(path.join(pkg.dir, 'dist'))
  if (newestDist === null) return 'its dist is missing or empty'

  let newestSource = null
  const inputs = [
    path.join(pkg.dir, 'src'),
    ...pkg.buildInputs.map((input) => path.join(pkg.dir, input)),
    ...(previousDist === null ? [] : [previousDist]),
  ]
  for (const input of inputs) {
    const mtime = newestMtime(input)
    if (mtime !== null && (newestSource === null || mtime > newestSource)) newestSource = mtime
  }
  if (newestSource !== null && newestSource > newestDist) {
    return 'a source file is newer than the newest dist file'
  }
  return null
}

run(
  'copy-changelogs',
  process.execPath,
  [path.join(SITE, 'scripts', 'copy-changelogs.mjs')],
  SITE,
)

let previousDist = null
for (const pkg of PACKAGES) {
  const reason = staleReason(pkg, previousDist)
  if (reason === null) {
    console.log(`predev: skipping ${pkg.name} build; dist is newer than its inputs`)
  } else {
    console.log(`predev: building ${pkg.name}; ${reason}`)
    run(`build of ${pkg.name}`, IS_WINDOWS ? 'pnpm.cmd' : 'pnpm', ['--filter', pkg.name, 'build'], REPO, true)
  }
  previousDist = path.join(pkg.dir, 'dist')
}

run('dev-cache-guard', process.execPath, [path.join(REPO, 'scripts', 'dev-cache-guard.mjs')], SITE)
run('generate-demos', process.execPath, [path.join(SITE, 'scripts', 'generate-demos.mjs')], SITE)
run('generate-api', process.execPath, [path.join(SITE, 'scripts', 'generate-api.mjs')], SITE)
