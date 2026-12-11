# @nanisoft/prism-ui

## 1.14.0

### Minor Changes

- 75aa928: Add `labelFirst`, `headingAlign` and `size`, and lighten the particle field and reveal entry
  
  `Metric` gains an optional `labelFirst` prop: the figure still reads first by default, but a stat tile in a card grid can now lead with its name, so a long delta no longer sits between the figure and the words that say what it is. `Stats01` passes it on every tile and gains `headingAlign` (`start` keeps the heading flush left for operate surfaces such as consoles; `center` remains the default landing arrangement) and `size`, forwarded to `Section`, so a console composition can take the compact rhythm instead of a landing band's full section padding. A `Metric` value no longer sets tabular figures, which drew a slashed zero at display sizes.
  
  `TsparticlesField` now loads its engine and slim preset by dynamic import inside the one shared arming promise, defers arming until the browser is idle (the server-rendered floor paints the complete figure first), runs at 30 fps instead of 60, and pauses while the document is hidden or the field is offscreen. Pages that wear the field no longer pay for the engine in their initial bundle, and a page that never mounts it never fetches it.
  
  The `prism-reveal` entry now begins at partial opacity (0.35) with a shorter scroll range, so no section is unreadable or invisible at any scroll position; arrival remains bound to the reader's own scroll through a view timeline, with no script and no clock. The aurora wash planes move one veil rung deeper at both intensities (`present` leads at `veil-quiet`, `subtle` at `veil-light`), the wash root fades at its container edges so an in-column wash dissolves instead of clipping as a rectangle, and the spectrum ink on display type now sweeps through `brand-ink` stops, which hold their contrast as text in every pack and mode.

## 1.13.0

### Minor Changes

- dfe3477: DocsShell's navigation rail stands behind a disclosure below lg
  
  Below the `lg` cut the rail's one copy of the tree now stands behind a named trigger and opens in place, so a phone reader reaches the article one tap from the navigation instead of past the whole tree. It is the deliberate client island the 0.16.1 removal commit asked for: the tree is still drawn once at every width, the disclosure wraps it rather than repeating it, there is no second `<nav>` under the rail's accessible name, and the trigger carrying `navLabel` is the only control the frame holds. The island renders open, which is the server's answer and the answer for a reader with scripting disabled, and once script is present it agrees with the frame's own `lg` cut via `matchMedia`, closed below it and open above it, so the one cost is a fold at hydration that is stated in the JSDoc rather than hidden. The rail-level slots `docs-rail-disclosure`, `docs-rail-trigger` and `docs-rail-panel` are new, and the retired `docs-nav-compact` and `docs-nav-disclosure` names stay retired.

### Patch Changes

- dfe3477: Raise `Item` and `BlogPostPage` targets, make figures keyboard-scrollable, label `DocsShell` rails
  
  Every anchor and `[tabindex="0"]` region now inherits a 3px `var(--ring)` focus-visible outline from `@layer base` when no component utility replaces it, `BlogPostPage` trail links carry a 44px minimum height (`min-h-11`) and explicit 3px focus ring, `SiteFooter` links carry explicit 3px focus rings, `Item` links carry a 24px target floor (`flex min-h-6 items-center`) with two-line descriptions (`line-clamp-2`), all `Diagram` and `PulseGraph` horizontal scroll containers carry `tabIndex={0}`, with accessible region labels on non-decorative drawings, `DocsShell` names its two `<aside>` regions with `navLabel` and `tocLabel`, and `.site-footer-tagline` resolves to `var(--brand-ink)`.
- dfe3477: InstrumentPanel01 state words never truncate, and text-link targets take the coarse-pointer floor
  
  `InstrumentPanel01`'s `stateLabel` span drops `truncate` and carries `shrink-0`, so the state's words arrive whole at any width and the label is the one span that yields: the word-first rule carried down to a phone bar, where an ellipsis in place of a state word was the usual outcome when a long label and a short state word shared one row. `DocsShell` rail links (page links and group headings) and `SiteFooter` social and column links now step up to a 44px target box under a coarse pointer (`pointer-coarse:min-h-11`, with the rail link's block turning into a centred flex row), the same step `Button` and `CtaLink` already take, paid on the box rather than on the type and leaving the fine-pointer rows untouched.
  
  A rail group heading also carries the 24px target-size floor at every pointer now, as `flex min-h-6 items-center`: the heading was a bare inline anchor whose whole hit area was the type's content area, which is the exact shape `DESIGN.md`'s target-size floor is written against, and a floor owed under a mouse as much as under a finger is not delivered by a coarse-pointer step alone. `SiteNavbar`'s brand link takes the coarse step as well, because the brand is a control the bar asks to be hit and the step is a flex item's height inside the bar's own centred row, so nothing beside it moves.

## 1.12.0

### Minor Changes

- 24d6ada: Landing band blocks centre their section headings
  
  `FeatureGrid01`, `NoteGrid01`, `ProcessFlow01`, `ProcessRail01`, `StackGrid01`,
  `StatusLedger01`, `ProductGrid01`, `LogoStrip01`, `Stats01`, `Testimonial01` and
  `Bento01` now centre their section heading and its lede above the band's
  content, because a page whose job is to persuade opens every band that way and
  the blocks the landing pages compose centre together, so one page never mixes
  the two. The rule has run in both directions, and the history is recorded where
  the law lives: `SectionHeading`'s documentation states the tier rule, and
  `test/section-heading-align.test.tsx` holds the centre roster, so a Block joins
  it as a listed decision.
  
  `left` stays where a reader is working rather than deciding: every operate and
  reading Block keeps its heading flush left, and copy that sits beside media
  stays left too, which is now pinned by a `MediaBand01` row in the same test.
  `Hero01` keeps its own `align` and `Cta01` is unchanged. A consumer landing page
  sees the change without editing anything; a page that wants the old arrangement
  on one band cannot opt out per call site, because alignment is a catalogue
  decision and the no-override-path rule is why.
- 24d6ada: `ProductGrid01` rows draw at the size a platform band is read at
  
  The closing product band on every landing page drew its rows like table rows: a
  mark at the smallest drawn size, one line of padding under a hairline, and a
  tagline at the caption step. A band whose job is the one place a reader decides
  which product to leave for read as a footnote about the products it names.
  
  Each row now draws its mark at `lg`, steps its tagline to the body size above
  the small breakpoint, breathes at six lines of padding, and rounds its hover
  wash at the `lg` radius so the row reads as a surface rather than as a
  highlight painted over a rule. The API, the anchor semantics, the boundary on
  `ProductMark` and the two-level `tagline` and `detail` rule are unchanged, and
  a consumer sees the change without editing anything. A caller whose product set
  lives in a working area composes the table suite, which is what it is for.
- 744a512: SelectableTree picks a record out of a hierarchy
  
  Adds `SelectableTree`, the Component a master and detail screen was assembling by
  hand: a tree of records where the reader picks one and the pick is the record the
  page shows beside it. A record carries a name, a supporting line, a leading mark
  and a trailing fact; a chapter over records is a group and cannot be picked. The
  pick is one value the caller holds and `aria-selected` states it, the whole tree
  is one Tab stop with the arrows inside it, and Enter or Space picks the record the
  reader is on, so browsing with the arrows never rewrites the pane beside it.
  
  It is a second tree rather than a mode on `Tree`, because `Tree` navigates by
  address and its own documentation refuses selection. Nothing collapses, the empty
  case is authored, and the Component draws no frame: it composes inside
  `ListPanel`, which owns the heading, the count, the toolbar and the scroll region.

## 1.11.0

### Minor Changes

- 69a6e8e: `SiteNavbar` yields the sites menu and the pack chooser below `sm`
  
  Five 44 pixel controls and the brand lockup need about 400 pixels, so on a phone the row pushed its last control off the viewport edge and the page scrolled horizontally. Below 640 pixels the two menus that are choices about where to be now leave the row; search, the mode control, any `actions` and the mobile trigger remain, and that row fits a 320 pixel viewport. Nothing changes at `sm` and above. A reader who needs the family switcher or the pack chooser on a phone no longer has it on the row; if that reader matters to your site, keep the bar to one menu or pass fewer controls.

### Patch Changes

- 8662b14: `Diagram` keeps a node's label inside the canvas at the frame's edge
  
  A node placed at the caller's own 0 or 100 sits on the padding wall, and a label wider than that wall centred on the mark ran past the viewBox, where the drawing clipped its own words. A label whose measured half-width reaches an edge now ends at the edge instead of centring on the mark, which keeps the whole line and moves it the shortest distance that keeps it; the stroke trim follows the moved ink rather than the mark. Labels that fit the band are drawn exactly as before.

## 1.10.0

### Minor Changes

- 615a4fc: Glass panes across every pack
  
  Surfaces are now a thickness ladder of translucent panes over a tinted page
  ground: `sidebar` at 0.55 alpha, `card` at 0.72 and `popover` at 0.92, each
  carrying the rim highlight and inside hairline of the elevation stacks, with
  the ground behind them blurred by the new `blur-glass` token. A dialog, an
  alert dialog and a drawer render as the thickest pane rather than the page
  ground. A reader with `prefers-reduced-transparency` gets every pane opaque,
  from a fallback the token build emits beside each role, and every backdrop
  blur the package authors stops. Focus rings in the seven pastels move one ramp
  step deeper to hold 3:1 on the tinted ground.

### Patch Changes

- Updated dependencies [615a4fc]
  - @nanisoft/prism-tokens@1.10.0

## 1.9.0

### Minor Changes

- 8316e02: Close the 1.8 audit's filings: grid track, panel new tab, sheet pair, field's engine
  
  - `DSGrid`'s one-column template below `sm` is explicit (`grid-cols-1`, `repeat(1, minmax(0, 1fr))`) instead of the implicit track a bare `grid` leaves. An implicit auto track sizes to its content's max-content, so a tile carrying its own legible floor (a `Diagram` at the width its labels stop being legible) grew the page at phone width and scrolled it sideways; the track is clamped now and the overflow belongs to the tile's own scroll container, the bargain those Components document.
  - The mobile panel's entries accept `newTab`. The panel is the site's navigation and navigates in place, so a `mobileOnly` entry whose destination leaves the site can now open the way the row would have, and a destination held back to the panel no longer loses the way it opened.
  - The stylesheet emits `hidden`, `sm:inline-flex` and `xl:inline-flex`, the classes the site-navbar documentation prescribes for the cluster-action half of that pair and no Component of Prism's own uses. A consumer of the published sheet could write neither, which left the documented arrangement legal on the site that builds its own Tailwind and unwritable in the four consumer repositories the sheet exists for.
  - `TsparticlesField` mounts the engine directly and holds the whole chain: loads are serialized per field so two never race the same element, a container that arrives after an unmount is destroyed on arrival, and an engine rejection (the `TSP-1101` the 1.8 audit caught as an uncaught page error) reaches `console.warn` with the static floor standing behind the field, never the page. `@tsparticles/react` is no longer a dependency: its load promise was the uncaught path, and its provider's callback-stability contract was the defect 1.7.1 fixed.

## 1.8.0

### Minor Changes

- 64e5c91: `Ground01`, the page's one continuous ground as a published Block: the aurora
  wash, the particle field, the fixed `site-atmosphere` layer and the bar's
  transparency state in one composition, so an application no longer assembles the
  four by hand in its layout and the assembly cannot drift per site. `AuroraWash`
  gains an `intensity` prop that steps every plane one rung down the veil ladder,
  which retires the wrapper-opacity dimming a working surface used to carry.
  
  Every translucent surface in the library now names a rung of the `veil` scale
  the token package publishes: the wash planes, the hero and CTA washes, the
  backdrop veil, the gallery cover, the dialog family's scrims, and the bar that
  turns to glass on scroll. A utility reaches a rung as
  `bg-primary/(--veil-light)`, which compiles to a `color-mix` on the token, so a
  retune of the scale reaches every translucent surface at once. The `site-main`
  stacking contract is now held for a `main` carrying the slot, which the
  stylesheet's own comment always described and no markup could actually reach.
  
  The gate kit's contract generation is 2. It adds the `view-only` law and its
  gate, for the repositories that have decided Prism is a view-only library and
  hold themselves to it: no stylesheet, no style-tooling configuration or
  dependency, no client module, no inline style. The law is named rather than
  universal, so a consumer declares it by naming the gate; the showcase
  applications run it at kit generation 2.
- 64e5c91: `AppShell01` accepts `theme` and `mode`, composing the site bar's own
  `ThemeMenu` and `ModeToggle` in its top bar before the caller's actions. The
  controls are imported from the navbar rather than drawn again, so a reader meets
  one chooser on a console's bar and a site's, and a repository that holds no
  client module of its own, which the view-only law asks of a showcase, can still
  offer its operator the pack and the mode. The two are separate props because a
  console that offers the mode and not the pack is a real shape and not half of
  one.
  
  `SiteNavbar`'s links gain `mobileOnly`, which holds a destination back to the
  panel below the row's threshold and out of the row itself. The row and the panel
  render the one array, and the field exists for the one honest exception: a
  destination the row already carries another way, as an action in its controls
  cluster above the width that cluster fits, is held in the panel below it rather
  than lost to the reader entirely.
  
  The pack-boundary law names the second shape a boundary may land on: the pack
  swatch, which the `pack-swatch` slot draws, beside the mark the consumer's
  `markSlot` names. A swatch is a boundary's other half, showing a pack as a disc
  where a mark names a product with one, and the chooser the bar renders could not
  cross a consumer's gate without it, because a boundary the gate cannot tell from
  a misplaced one is a boundary the gate fails. The chooser's swatches now carry
  the slot, and a consumer's map declares the chooser's region as its own.
- 64e5c91: The `links` and `pack-boundary` gates accept a `basePath`, so a consumer whose
  export is mounted at a sub-path can run its gate chain.
  
  The file a build writes is `out/pricing.html` while the address a reader uses at
  a sub-path host is `/team/pricing`, so a gate that derived routes from files
  alone reported every internal link in a working export as broken. A consumer now
  declares `"basePath": "/team"` once per route-derived gate and every derived
  route carries the prefix, while the routes its configuration names (`landing`,
  `knownBroken`) stay app-internal, because where an app is hosted is not a fact
  about its pages.
  
  The same gate's reader-handled scheme test also misread `mailto:` and `tel:`
  addresses as unclassified destinations, because its pattern asked for a second
  colon neither scheme carries, so a consumer with an email link was a finding on
  a working page. The pattern now names the two schemes as they are written.

### Patch Changes

- 64e5c91: Every anchored popup the package portals now carries its `z` on the Base UI
  positioner: the dropdown menu and its submenus, the context menu and its
  submenus, and the menubar's menus. Popover, Select, Tooltip, HoverCard and
  NavigationMenu already did, which is why a site's colour chooser could open
  behind the page while the select beside it opened above it.
  
  The positioner is the element Base UI places with an inline `transform`, and a
  transformed element is a stacking context, so the `z-50` the popup itself
  carried was trapped inside a context the page could outrank. The ground contract
  gives the page's `main` `z-index: 1`, and an unranked positioner painted below
  it: a menu opened from the bar landed behind the hero and its clicks reached the
  page. The fix joins the positioner to the layer its popup always claimed.
  
  The same release repairs the provider's first render. A `PrismProvider` whose
  `defaultMode` is `system` reported the reader's own preference while the theme
  was still unresolved, which the server render beside it cannot know, so the mode
  toggle hydrated as a mismatch on every system-dark reader of a site that
  defaults to the system mode. The unresolved render now reports the light member
  on both sides, and the mount resolution replaces it with the truth before a
  reader can act.
- Updated dependencies [64e5c91]
  - @nanisoft/prism-tokens@1.8.0

## 1.7.1

### Patch Changes

- Fix `TsparticlesField` throwing on re-render
  
  `ParticlesProvider` keeps the first `init` callback it receives and throws
  `ParticlesProvider init callback must be stable across the app lifecycle`
  when a later one differs. The field passed an inline arrow, so the ink
  re-read on mount, or a double mount before the engine finished loading,
  handed the provider a new function and threw. The callback now lives at
  module scope, so its identity is stable for the app lifecycle.

## 1.7.0

### Minor Changes

- Add the governed asset registry, its subpaths and its three gates
  
  `@nanisoft/prism-ui/assets` exports the closed category and presentation
  vocabulary, the byte budgets, the recommended source sizes and the
  minimum-resolution arithmetic. `@nanisoft/prism-ui/assets/manifest.json` is the
  checked registry of everything the package ships: the four Inter faces, the
  favicon family, and the five product marks, each with the measured size, the
  presentation it may take and the ceiling it was judged against.
  
  Three gates run in the package `check`: `check-asset-metadata` (file exists,
  fits its budget, dimensions agree), `check-asset-resolution` (every raster
  source clears its rendered maximum at 2x on both axes) and `check-svg-security`
  (no script, event handler, external reference or unexempted painted literal).
  The full contract and the ingestion steps live in `docs/asset-contract.md`.
- Prove the release builds outside the monorepo with a Gate J isolation test
  
  `node scripts/test-clean-consumer.mjs` (also `pnpm test:clean-consumer`, and
  the `verify` CI job) packs the tarballs, scaffolds a Vite CSR app and a Next.js
  static-export app outside the repo, installs only the tarballs, and builds
  both. Neither carries a Tailwind config, a PostCSS config, a Sass setup, or a
  custom stylesheet: the one `@nanisoft/prism-ui/styles.css` import and the
  `DS*` imports are the whole styling story. Both builds assert the governed
  CSS (`--aspect-hero`, `--breakpoint-xl`) and the shipped Inter faces
  (`dist/fonts/*.woff2`) reach the consumer bundle.
  
  The packed `@nanisoft/prism-ui` manifest now resolves
  `@nanisoft/prism-tokens` to an exact registry version, `sideEffects` names
  `**/*.css`, and `peerDependencies` stay `react react-dom ^19.2.0`.
  `verify-tarballs` additionally asserts `dist/assets/manifest.json` ships.
- Add the governed media and layout components
  
  Nine new components in `Data display` and `Layout`, exported from their own
  subpaths and the barrels: `DSImage` (client: it notices a failed source and
  hands over to the fallback), `DSIcon` (a closed registry of `settings`,
  `search` and the chrome glyphs the catalogue already needs, five sizes, no SVG
  file a consumer imports), `DSLogo`, `DSAvatar`, `DSIllustration`, `DSVideo`
  (the governed frame over `VideoPlayer`), `DSMediaCard`, `DSStack` and `DSGrid`.
  
  Every string is a prop (`alt`, `label`, `title`, `description`). There is no
  prop for a raw ratio, size, fit or gap, so no consumer can reproduce a decision
  the tokens own, and `className` is layout only. The aspect the tokens author is
  the aspect the component renders, and an unknown icon name throws rather than
  rendering nothing.
  
  The catalogue kebab gain for an acronym word boundary, so `DSImage` keys to
  `ds-image` in the checked list. `docs/ds-components.md` records the audit of
  the existing catalogue, the capped internal exceptions (`Gallery01` portrait,
  `Lightbox`, `ImageZoom`, `VideoPlayer`) and why each is not a second governed
  path.
- Close the Mission §10 quality-gate set: token compliance, stylesheet budget and asset integrity
  
  Three new gates in the package `check`: `check-token-compliance` (Gates A and B: no hex outside the foundation tier and no Tailwind arbitrary value that resolves a colour, over 452 files including 118 arbitrary-colour utilities, one canvas fallback exempted in code), `check-asset-integrity` (Gate L: every shipped font listed, present, non-empty, and named by the emitted CSS), and `check-stylesheet-budget` (Gate K: `dist/styles.css` 139.7 KB against a 160 KB ceiling).
  
  `test/ds-matrix.test.tsx` extends the theme matrix (Gates F/G/H) over the governed layer: all nine `DS*` components render under all 16 pack×mode combinations, grid narrowing below `sm` is asserted, and axe runs over them. `test/compliance-gates.test.tsx` proves each new gate fails loudly with a staged defect and prints what it read otherwise.
  
  `docs/quality-gates.md` is the A-L map to the program that holds each law.
- Add the reference consumer that certifies every release
  
  `apps/reference-consumer` is the zero-CSS consumer: one import of
  `@nanisoft/prism-ui/styles.css`, catalogue Blocks/Pages, the nine `DS*`
  components, `DSStack`/`DSGrid` layout primitives, pack boundaries on marks,
  and three routes (marketing, dashboard, assets) across mobile, tablet and
  desktop. It carries no custom stylesheet, no font, and no competing icon
  library; `@nanisoft/prism-ui` is pinned as the only styling source.
  
  It is wired into the monorepo as a workspace app and passes its own consumer
  gates (`stylesheet-ownership` and `hidden-state` vacuously, with printed
  vacuous-pass proof; `pack-boundary` with 7/7 boundaries on marks on 5
  documents; `links` 5 routes; `runtime-token-read`). Its build is the surface
  future releases certify alongside the pack-and-install isolation harness
  (`pnpm test:clean-consumer`).
- Add governed responsive and media tokens, and the `system` default mode
  
  The token package authors the `xl` breakpoint at 90rem (1440px) for wide
  desktop, the standard `aspect-*` ratios, the `z-*` stacking layers and the
  `media-*` heights for hero, banner and avatar. The component package accepts
  `system` as a `defaultMode` on `PrismProvider` and `PrismThemeScript`: it
  reads `prefers-color-scheme` once per resolution and resolves to `light` or
  `dark` before applying, so a stored choice still outranks it.
  
  Consumers that set an explicit `light` or `dark` default are unchanged. A
  consumer that wants the reader's appearance passes `defaultMode="system"` to
  the provider or the boot script; the origin attribute keeps its five closed
  values and `system` never appears as a stored mode.

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @nanisoft/prism-tokens@1.7.0

## 1.6.0

### Minor Changes

- Add three Components and unify the marketing surface behind them.
  
  `TsparticlesField` is a living field whose links reach out to the reader's
  pointer: a connected network drawn by the tsParticles slim bundle over a complete
  static floor, inked by the page's own foreground tokens and disarmed under
  `prefers-reduced-motion`. It is the pointer-answering form of `ParticleField`,
  and the only place this package carries a particle engine.
  
  `HeaderTransparency` is the scroll state that makes the bar transparent at the
  top of a page and translucent below it. It renders nothing and writes two
  attributes, and the package stylesheet keyed on those attributes carries the
  transparency. The same stylesheet now also carries the raised, centred brand
  lockup, the continuous fixed page ground, and the footer that sits on it, so a
  consumer that composes `SiteNavbar` and `SiteFooter` gets the treatment with no
  stylesheet of its own.
  
  `ProductMarks` is the five NaniSoft family marks as drawn components, for
  `ProductMark`'s `mark` slot, so a consumer listing the family draws each member's
  own logo rather than a two-colour disc.
  
  `SwitcherProduct` and `ProductGrid01Product` now carry the optional `mark`, and
  `ProductGrid01`'s `title` is a `ReactNode` so a caller can carry the spectrum ink
  into a section title. The shared marketing CSS is also folded into the emitted
  stylesheet: the header proportions, the scroll-transparency rules, and the
  transparent footer and manifesto band now live in one stylesheet every consumer
  imports once.

## 1.5.0

### Minor Changes

- Add the third law of motion: arrivals, living fields, and the reading rail
  
  Motion now has three laws. Feedback and the ambient cycles are unchanged; the
  new law admits three authored mechanisms, each shipped as primitives rather
  than opened as a licence:
  
  - `Reveal` wraps a band in a scroll-driven arrival bound to the reader's own
    scroll through `prism-reveal` utilities behind a view-timeline capability
    check. No script arms it, a browser without the timeline ships no rule at
    all, and the universal reduced-motion rule hands that reader the visible
    page.
  - `ParticleField` is the one script-driven figure: a linked, pointer-answering
    medium whose complete still field renders on the server, whose loop stops off
    screen, and whose palette is re-read when the document's pack or mode
    changes. `AuroraWash` is the still counterpart: translucent planes in the
    pack's own colours on the new `aurora` cycle, transform-only.
  - `SiteNavbar` gains a reading rail on its sticky hairline, `scrollRail` on by
    default: a spectrum line filling with the page's own scroll, drawing nothing
    in a browser that cannot run the timeline. The current link's filled pill
    becomes a persistent spectrum underline, and `Hero01` gains a `backdrop` slot
    so a hero composes its own ground.
  
  `Backdrop01` offers `field="aurora"`, and `prism-text-spectrum` is the one
  admitted motion on text: display ink lit at the sweep tempo with foreground
  ends, so it holds contrast in every pack and both modes.
  
  `scripts/check-motion.mjs` holds the new layer: a reveal or rail selector
  outside the `@supports` block naming its timeline fails the build, because an
  animation whose timeline fails to resolve pauses at its invisible keyframe.

### Patch Changes

- Updated dependencies
  - @nanisoft/prism-tokens@1.5.0

## 1.4.0

### Minor Changes

- 3f9cc78: Add `MediaBand01`, an editorial band with a caller-owned media slot, and a `size`
  prop on `Section` for compact, default and tall vertical rhythms.
  
  The band owns the frame, the ratio, the surface and the order, and it never puts
  the copy on top of an arbitrary photograph. The media is the caller's node, so an
  image, a video poster or a composed figure can sit in the frame. The Section size
  keeps the existing default byte-identical and gives a page three authored rhythms
  instead of five site stylesheets inventing their own.

## 1.3.0

### Minor Changes

- 250b34e: SiteFooter takes an `about` slot: a word from the site under the mark, for the
  sentence or two a footer carries about what the site is and who publishes it.
  Rendered under the lockup at the measure with no colour of its own, so the
  muted treatment and any headings stay the caller's. The design system's own
  site composes this footer now, and the two labelled facts its hand-written
  footer carried for years ride in that slot.
- 290642e: Let `SiteNavbar`'s `nav` carry groups, rendered as one trigger that opens a menu
  
  A `nav` entry may now be a group: `{ label, children }` beside the existing
  link shape. On the row a group renders as the row's one control, a trigger
  whose menu lists its children as real anchors, marked with `aria-current` when
  the reader is on one; below the row's threshold the panel lists the same group
  flat, as a label above its links, so no destination is two disclosures deep.
  The current mark now reads the route as a place rather than a string, so a
  reader on `/components/button` finds `Components` marked rather than nothing.
  A flat `nav` renders exactly as before, and the new `SiteNavGroup` and
  `SiteNavEntry` types are exported beside `SiteNavLink`.
- 8265662: A `ProductMark` takes a `mark`: the product's own drawing, in place of the
  disc. The node is the consumer's and fills the sized slot the disc occupies,
  so one drawing arrives at every drawn size; the name beside it is unchanged
  and still the announced half. `SiteNavbar` and `SiteFooter` carry it through
  the `product` prop they already take, so a site's logo is the sign in the
  bar, in the mobile panel and at the foot of the page from one fact, and the
  two-colour disc remains the mark of a product whose identity is a hue. The
  design system's own site draws its beam-and-refraction in both places now,
  in place of the spectrum disc.

### Patch Changes

- 290642e: Render `Sparkline`'s hidden numbers table without the `Table` Component's scroll container
  
  The readings behind a `Sparkline` are published to assistive technology as a
  table in a visually hidden wrapper. The wrapper is one pixel wide, so the
  horizontal scroll container `Table` wraps its table in always computed
  scrollable and never focusable, which the `scrollable-region-focusable` rule
  fails on wherever a `Sparkline` renders. The hidden table is now plain `table`
  markup with the same caption, row heads and cells: a table nobody can see
  cannot be panned, and the semantics are the whole of what it owes.
- 290642e: Lay `Calendar`'s month grid as a table again: the `flex` came off its cells
  
  The weekday headings and the day cells carried `display: flex`, and a flexed
  `th` or `td` is pulled out of the table's column layout: the browser wraps each
  one in its own anonymous cell, and the seven-column month collapsed into a
  single stacked column at four times its height. In `Calendar` the day cell is
  the `td` itself, so the whole grid fell; in `MiniCalendar` the day is a button
  inside the cell, so the weekday row alone stacked above a surviving grid, and
  `DatePicker` and the `Calendar01` Block inherit whichever they compose. The
  cells are centred by the table instead (`text-center` with `align-middle` and
  `p-0`), which keeps the seven columns, the 36px cell, the 44px coarse-pointer
  floor and every state exactly as they were designed, and the weekday heading
  now sits over the column it names.
- 290642e: Align `PulseSeries`'s scan reticle with the columns it reads
  
  The wash behind the reticle stopped short of the baseline while its own line
  crossed it, and the line rode inside the wash at a third of its width rather
  than at its centre. The wash is now one column slot wide and the line runs
  down its centre, so at every instant the wash covers exactly the column the
  line is crossing, and both shapes meet the baseline. The travel is the plot's
  own width, so the reticle enters and leaves aligned with the columns' field
  and its opacity ramps are spent on the margins beside the end columns.

## 1.2.0

### Minor Changes

- Two new packs: Cyan and Gold
  
  The family's product map asked for two hues the palette did not carry, and a
  product's ground is a fact about the system rather than about the site that
  wears it, so the hues arrive here instead of as consumer overrides.
  
  `cyan` is the Nexus pack: pastel cyan-blue, generated at hue 215 in OKLCH with
  the same perceptually even lightness ramp as the other five, at the crispest
  radius in the set (0.5rem) beside Sky. `gold` is the AlphaLens pack: pastel
  amber-gold at hue 80, at the roomiest radius (1rem) beside Peach. Both carry
  the full shadcn-compatible contract, tinted neutrals at the family's chroma,
  and pass the contrast gate at 38/38 required pairs in both modes.
  
  `PACKS` in the theming module and `STORE_PACKS` in the llms corpus carry the
  two new ids, so a consumer's ground-pack validation and every agent reading
  the corpus see the same vocabulary. Peach returns to reserved. The published
  pack count is now seven pastels plus the neutral default.

### Patch Changes

- Updated dependencies
  - @nanisoft/prism-tokens@1.2.0

## 1.1.0

### Minor Changes

- ad69fa2: A message carries the caller's per-message metadata
  
  `ChatMessage` gains an optional `meta: ReactNode`, drawn in the message's header
  beside the sender and the time. It carries the caller's own per-message metadata:
  the model a provider stated for a turn, a token count it reported, and the cost or
  the latency the caller derived. It is a node and not a set of Prism fields because
  no provider read publishes a cost or a latency, so the surface states no model, no
  count, no cost and no latency for itself and draws only what the caller hands it.
  The parts stay the way content is carried. The roster does not change: no new Item,
  Kind, Page or catalogue entry appears.
- ad69fa2: The date view takes a per-item move control
  
  `Calendar01` exposes a per-item `handle`, a node the caller fills with their own
  control and wires to whatever owns their schedule. It exists for the one
  interaction a date view has that the Block does not own: a reschedule, which is a
  drag with a drop target, a new order, a write and a conflict, every one of them the
  consumer's. The Block places the node at the leading edge of the item's row and
  owns nothing beyond it: no drag, no drop, no order and no move callback, which is
  the arrangement `Kanban01` already takes for a board's drag.
  
  A `CalendarItem` gains an optional `handle: ReactNode`; `Calendar01`'s props are
  otherwise unchanged. The roster does not change: no new Item, Kind, Page or
  catalogue entry appears.
- ad69fa2: The index gains a picture arrangement and a write grid
  
  Two coverage gaps in the record-index territory are closed by authoring two Blocks
  rather than by widening a union, and each is the arrangement `DESIGN.md` already
  named as forcing a second Item.
  
  **`CardIndex01` is the record index as pictures.** It draws a set of records as a
  grid of cards rather than as rows, with the caller composing each card's picture,
  name and price through `renderCard` and its per card actions through
  `renderCardActions`. It shares the record index's selection and announcement
  contract, which ticket 166 made the law for the index family: the same `selectable`
  union, the same held set of keys, the same three-state header control, the same
  single polite live region carrying a count, the same batch bar around the caller's
  own `batchActions` node, and the same `selectionScope` distinguishing a page-wide
  selection from a filter-wide one. It fetches, sorts, filters and slices nothing.
  
  **`RecordGrid01` is a grid edited in place.** Its columns are the shared
  `FieldSpec`, because a cell that writes is a control and the only vocabulary this
  package publishes for a control is the field specification; `ColumnKind` is the
  vocabulary for a value a reader reads and is held disjoint from it. The Block seeds
  each cell from the caller's row, holds the in-progress values so a cell redraws as
  it is typed, and reports every edit through a required `onCellChange` as the row
  identity and the column key. It fetches nothing, sorts nothing and pages nothing,
  and it owns no command.
  
  **Why `ColumnKind` was not widened.** The obvious alternative was an editable cell
  arm on `ColumnKind` plus a change callback. That arm would name a field Component
  (`Input`, `Select` and their kin), which is a member of `FieldKind`, and
  `scripts/check-spec-unions.mjs` reports it as an `overlapping-union` between the
  read union and the write union, in the same run that would otherwise pass. The
  disjointness the gate protects is exactly the fact that a cell that writes is a
  different job from a cell that reads, so the answer is a new Item that takes the
  field union rather than a wider column union.
- ad69fa2: The record detail draws a dated trail as one of its relations
  
  `RelationKind` gains the `ActivityFeed01` arm, so a record's event history is a
  first-class relation drawn over `EventSpec` values rather than the generic `slot`
  arm. The union previously offered only `Timeline`, whose `TimelineEntry` carries a
  `duration` and a `state` and no `at`, so a record's dated occurrences had no
  relation to draw them. A `Timeline` is an instrument and a trail is not, so the fix
  is a new arm and not a moment on `TimelineEntry`: one Component carrying both a
  moment and a duration would be a second answer to a question that already has one.
  
  `RecordDetail01` draws the arm with the shared `ActivityFeed01` Block, exactly as
  it draws the other arms, and its relations are unchanged otherwise. The roster does
  not change: this widens an existing union and an existing Block, and no new Item,
  Kind, Page or catalogue entry appears.

## 1.0.0

### Major Changes

- dbc8a65: Every superseded figure declaration is deleted
  
  The five local declarations of a reading over a population are gone from the
  published interface, and `MetricSpec` from `@nanisoft/prism-ui/spec` is the one
  shape a figure is declared with in this package. The expand step made each of the
  five an alias of the shared type so an old name resolved while its callers moved;
  this is the contract step, and it deletes every one of them now that a search of
  the whole tree, the documentation and the corpus finds no caller left. Deleted:
  
  - `Dashboard01Metric`, from `@nanisoft/prism-ui/blocks/dashboard-01`.
  - `ProjectDashboard01Figure`, from `@nanisoft/prism-ui/blocks/project-dashboard-01`.
  - `ChartCard01Reading`, from `@nanisoft/prism-ui/blocks/chart-card-01`.
  - `Trend01Item`, from `@nanisoft/prism-ui/blocks/trend-01`.
  - `Stat`, from `@nanisoft/prism-ui/blocks/stats-01`.
  
  `Dashboard01`, `ProjectDashboard01`, `ChartCard01`, `Trend01` and `Stats01` keep
  their own names, kinds and arrangements; only the shape is shared, because a shape
  is shared and a screen is not. This is the close of the metric expand-contract
  sequence, and the count of declarations describing a reading over a population in
  this package is one.
  
  The process stage shape, `ProvisioningStep`, stays declared with `Provisioning01`
  and is not migrated. It is the inside of one Item rather than a shape two Items
  would each declare, and a declared stage has not happened, so it is not migrated
  onto the event specification either.
  
  # Migration
  
  - Replace every use of `Dashboard01Metric`, `ProjectDashboard01Figure`,
    `ChartCard01Reading`, `Trend01Item` and `Stat` with `MetricSpec`, imported from
    `@nanisoft/prism-ui/spec`.
  - The shape is unchanged, so the migration is a rename of the type reference. A
    figure or row still carries `key`, `label` and `value`, and the optional `delta`,
    `deltaFormat`, `hint`, `series` with `seriesLabel`, and `href` with `hrefLabel`.
  - A build that reports one of the five names as missing is reporting a name that
    was deleted here rather than an exported entry that moved.
- e9e73d6: Four forms take the shared field specification
  
  `AuthForm01`, `Contact01`, `Provisioning01` and `Signup01` now take the same
  `FieldSpec` and `FieldSpecGroup` a record write form takes, so the vocabulary a
  consumer learns on one screen is the vocabulary on all five. Each Block's own
  field declaration goes from the published interface, and a control Prism does not
  ship arrives as the `slot` arm of `FieldKind` rather than as a property on a
  per-Block type.
  
  - **`AuthForm01`**: `fields: AuthFormField[]` becomes `groups: readonly
    FieldSpecGroup[]`. The controlled `value` and `onChange` on a field go, because
    the specification is data and holds no callback; the Block is uncontrolled and
    the caller reads the values out of the form element. `error` becomes
    `submitError`, and `errorId` becomes an entry in the new `issues` list keyed by
    field. `AuthFormField` is removed and `AuthForm01Issue` is added.
  - **`Contact01`**: `fields: ContactField[]` becomes `groups: readonly
    FieldSpecGroup[]`, and a new `issues` list draws a message under a field.
    `ContactField` and `Contact01Option` are removed and `Contact01Issue` is added.
  - **`Provisioning01`**: a step's `fields: readonly ProvisioningField[]` becomes
    `fields: readonly FieldSpec[]`. `ProvisioningField`, `ProvisioningFieldType` and
    `ProvisioningOption` are removed; `ProvisioningStep`, `ProvisioningValue` and
    `Provisioning01Status` are unchanged.
  - **`Signup01`**: `fields: readonly SignupField[]` becomes `groups: readonly
    FieldSpecGroup[]`. `SignupField` and `SignupOption` are removed; the `password`
    arrangement, `SignupValue`, `Signup01Password`, `Signup01Reading`,
    `Signup01Status` and `Signup01SignIn` are unchanged.
  
  `FieldCommon` gains an optional `autoComplete`, the platform's autofill hint, once
  for every screen rather than in a second declaration per Block. Requiredness stays
  a rendering fact and an HTML attribute; no specification carries a rule.
  
  # Migration
  
  Replace a field list with groups of `FieldSpec` from `@nanisoft/prism-ui/spec`:
  
  - Rename a field's `id` to `key`, its `type` to a `kind` naming a Prism control
    (`'text'`, `'email'` and `'tel'` become `'Input'`, `'password'` becomes
    `'PasswordField'`, `'textarea'` becomes `'Textarea'`, `'select'` becomes
    `'NativeSelect'`), and its `description` to `help`.
  - Move a choice's `options` under its kind, unchanged in shape.
  - Wrap the list in one or more `{ fields: [...] }` groups and pass it as `groups`.
  - Pass a control Prism does not ship as `{ kind: 'slot', control: <your control /> }`.
  - On `AuthForm01`, replace `error` with `submitError` and, where you marked a
    field, pass `issues={[{ field: key, message }]}` instead of `errorId`.
  - Read `onSubmit` values by each field's `key`. `AuthForm01` is uncontrolled: read
    `new FormData(event.currentTarget)` rather than a controlled `value`/`onChange`.
  - Pass `autoComplete` on the fields a password manager or a phone keyboard fills.
- dbc8a65: The activity trail takes the shared event specification
  
  `ActivityFeed01.events` is now an `EventSpec[]` from `@nanisoft/prism-ui/spec`
  rather than the Block's own `ActivityFeed01Event`, and that local type is gone from
  the published interface. The trail is the activity feed Block widened, so no new
  Item appears beside it: a shipment's chain of events, an issue's whole history and a
  transaction's trail are record details, and the trail's own entry declaration is the
  one declaration of a dated attributed occurrence every Block in this package takes.
  
  An entry carries a stable `key` that is never the words of a label, a moment printed
  exactly as the caller passed it with the machine value on the element, a required
  `actor` and `action`, an optional `target`, an optional `detail` node, a `tone` whose
  `toneLabel` is required wherever the tone is set, and a destination whose words are
  required wherever it is set.
  
  The specification names no vocabulary of what happened: there is no `kind`, because
  a closed union is legitimate only when its members are Components this package
  ships, and a caller needing one puts the word in `action` or composes a status into
  `detail`. Immutability is a rendering fact and nothing more, so there is no
  `immutable` prop, no seal glyph and no verification mark. A trail draws a moment and
  never a length, so there is no scale, no range and no axis, and the Block owns no
  retention window, archive, purge, legal hold, export or as-of clock.
  
  # Migration
  
  - Replace `ActivityFeed01Event` with `EventSpec`, imported from
    `@nanisoft/prism-ui/spec`, on the `events` prop.
  - Rename each entry's `id` to `key`.
  - Move the tone's label to `toneLabel` wherever `tone` is set.
  - Remove any `kind`, `immutable`, seal, verification, scale, range, axis or
    retention member: the specification does not carry them and does not accept them.
    Put a happened- word in `action`, and compose a status into `detail`.
- dbc8a65: The settings panel takes the shared field specification
  
  `SettingsPanel01` now takes the same `FieldSpec`, `FieldSpecGroup` and `FieldKind`
  a record write form takes, and its own field declaration, `SettingsPanelField`, is
  gone from the published interface. The archetype is answered by the record write
  form Block and earns no Item of its own: the difference between a form and a setting
  is about what sits behind the surface, not about the surface.
  
  Two things change in the props, and the second is breaking.
  
  - `sections` is now `groups`, and a field is a `FieldSpec` with a stable `key`, a
    required `label` and a required `kind`. The `slot` arm means a control this
    package does not ship has somewhere to go, and a field's shell stays Prism's
    either way.
  - `secondaryAction` is gone. That position is now `footerStart`, a node the caller
    wrote, placed without styling. A caller who passed a label and no function could
    previously produce a focusable control that activated to nothing; a `CtaLink` with
    its required `href` cannot.
  
  `submitLabel` is now one arm of a save union: `action`, `onSubmit` or `submit`, each
  forbidding the others, exactly as the write form takes them. A region that applies
  on change passes `values` and an `onValueChange` that applies the mutation, and no
  save arm at all, and the Block draws no footer. Whether a setting leaves on change,
  on blur or at a save is the caller's own handler and the caller's own submission
  arm, and no prop here decides it.
  
  The Block renders no revert control, no reset to defaults control and no storage of
  any kind, and it draws no tab strip and no rail.
  
  # Migration
  
  - Rename the `sections` prop to `groups`, and pass each field as a `FieldSpec` with
    a stable `key`, a required `label` and a required `kind`, imported from
    `@nanisoft/prism-ui/spec`. A control this package does not ship goes in the
    `slot` arm.
  - Replace `secondaryAction` with `footerStart`, a node you write, placed without
    styling. A label with no function no longer compiles into a control that does
    nothing.
  - Replace `submitLabel` with one arm of the save union: `action` for a destination,
    `onSubmit` for a handler, or `submit` for a node you write. The three forbid one
    another. A region that applies on change passes `values` and `onValueChange` and
    no save arm, and draws no footer.
  - Remove any use of `SettingsPanelField`; it is gone from the published interface.

### Minor Changes

- f11799a: Add `emptied-by-reader` to `EMPTY_REASONS`, for a region the reader emptied
  
  `EmptyState01` takes a fourth reason beside the three it takes today: a region
  whose records were there and that this reader's own earlier action moved every one
  of them out of. A bin, an archive or a recycle view a reader has just cleared is
  the case it exists for.
  
  **A member on a published union, not a new Block and not a catalogue row.** The
  existing `EmptyReason` type gains its fourth member and the changeset says so
  because a consumer's own code that enumerates the union now has one more case to
  handle. `EMPTY_REASONS` is published through
  `@nanisoft/prism-ui/blocks/empty-state-01` beside the Block, and `catalog.ts`
  holds the same number of rows it held before, because a union member is a value on
  an existing exported type rather than an Item: it has no slug, no page, no Demo
  and no corpus entry of its own.
  
  **It is a fourth reason rather than a fourth Block because it is a statement about
  a collection, which is what the other three are.** Each of them answers what
  happened to the set the region would have drawn, so the frame they share stays
  true of all four: there is nothing here to read, and the frame makes no claim
  about why. A bin the reader emptied has nothing readable beside it, so the shared
  frame is honest there. That is the whole difference from `NothingChosen01`, which
  is a statement about a reader's pointer at a record and whose records are all
  still there: it draws no frame, it is a separate Block, and the two arguments
  argue the same line from opposite sides.
  
  **Two of the four are the reader's own doing and they are not the same doing.**
  `no-match` hides rows out of a set that is still there, so clearing it brings them
  back. `emptied-by-reader` is a record gone from the live set rather than hidden in
  it, and the reader put it there. Every saved view a caller builds out of the filter
  values it holds is already `no-match` whenever it comes back empty; a trash view
  is the one that differs in kind, because it fetches a different collection rather
  than narrowing this one. So the two members differ in exactly the fact a reader
  must be told honestly, and one sentence for both would tell a reader who has
  deleted everything that their own search found nothing. Both are named in the
  JSDoc on the union, which the emitted declarations preserve and the corpus reads.
  
  **It renders no control, and the Block already had that arm.** The reason takes
  the caller's `title` and an optional `body` and nothing else, because a reader who
  has deleted nothing has nothing to restore and the records a restore would bring
  back are the caller's own nodes in the index around this region. `EmptyState01`
  has never rendered an action without an `actionLabel`, so the member adds no
  render branch, no prop and no gate exemption: `scripts/check-block-controls.mjs`
  is green on the source exactly as it was, and the one control in it is still the
  `Button` behind that label.
  
  It carries no ink either, for the reason the Block gives: nothing is broken,
  nothing is missing, and nobody is blocked. `REASON_INK` is unchanged, so the only
  reason drawn in `muted-foreground` is still the permission boundary.
- e9e73d6: Four more figure owners take the shared metric specification
  
  `ChartCard01`, `ProjectDashboard01`, `Stats01` and `Trend01` now take the same
  `MetricSpec` the metric summary takes, so a figure a consumer declares on one of
  these surfaces is the same figure it declares on the others. This is the migrate
  step of a breaking consolidation: five shapes are declared across this package
  for a reading over a population, and they disagree about whether a delta is a
  number or a percentage, about `deltaFormat`, about `hint`, and about whether a
  series and a destination are part of a figure at all. This release moves the four
  remaining owners onto `MetricSpec`, so one shape is left in use. Their superseded
  local declarations stay exported as deprecated aliases until the contract ticket
  deletes them, so an existing name continues to resolve.
  
  **The shape every one of the four now takes.** A stable `key` that is never the
  words of the label, a required `label` (a `ReactNode`) and `value` (the caller's
  own node), a `delta` whose sign is the direction, an optional `deltaFormat` (the
  caller's own words for the change, a `ReactNode` rather than a callback), an
  optional `hint` for the period or the caveat, and an optional `series` with its
  `seriesLabel` and an optional `href` with its `hrefLabel`. The two pairs are held
  by the type: a series set without its name, or a destination set without its
  words, does not compile.
  
  **What changes per Block, and the arm that replaces each prop that goes.**
  
  - **`ChartCard01`**: `ChartCard01Reading` becomes an alias of `MetricSpec`. A
    reading's `deltaFormat` is now the caller's own words rather than a `(value:
    number) => string` callback, so pass a node, and `key` is now required. The
    reading line draws the series and the destination too.
  - **`ProjectDashboard01`**: `ProjectDashboard01Figure` becomes an alias of
    `MetricSpec`, `key` is now required, and a figure can now carry `deltaFormat`,
    `hint`, `series` and `href`. The bare `0.12` a delta without a formatter used to
    print is now a decision rather than a drift.
  - **`Stats01`**: `Stat` becomes an alias of `MetricSpec`, `key` is now required,
    and a delta no longer has a percent sign appended to it. A delta with no
    formatter prints the number the caller passed, and a delta with a formatter
    prints the caller's own words.
  - **`Trend01`**: `Trend01Item` becomes an alias of `MetricSpec`, a row's `id`
    becomes `key`, and `deltaLabel` becomes the `deltaFormat` node. A row can now
    carry a series and a destination, and a delta with no formatter prints the
    number rather than making the Block throw.
  
  **What is kept, and what is still not owned.** Each Block keeps its own name,
  kind and arrangement. `ChartGroup01`, the page fixtures and the site landing page
  were updated at their call sites, because this package resolves the shared type
  through the component package. No Block performs aggregation, derives a rate of
  change, owns a period, a unit, a threshold, a target, a severity or a freshness
  state, and none draws a period switcher, a comparison toggle or an export. A
  metric's period stays the caller's own words, carried by `deltaFormat` and `hint`.
  
  `@nanisoft/prism-ui/spec` is the type to import: `MetricSpec`, from
  `@nanisoft/prism-ui/spec`, replaces `ChartCard01Reading`, `ProjectDashboard01Figure`,
  `Stat` and `Trend01Item` at every call site.
- f11799a: Add `@nanisoft/prism-ui/spec`: one shared specification module, and the gate for it
  
  This adds published surface and changes no existing one. Nothing you compose
  differs today; what changes is that five screens worth of declared content now
  have one declaration each instead of several that disagree, and that the
  declarations are held by a gate rather than by review.
  
  **The five specifications.** `FieldSpec` and `FieldSpecGroup` describe the fields
  a write form, a wizard or a settings region renders, in the order the array is
  written. `ColumnSpec` describes a column of a record index. `RelationSpec`
  describes one relationship of a record, one ring deep. `MetricSpec` describes a
  figure taken over a population. `EventSpec` describes one dated, attributed
  occurrence. Every one of them is plain serialisable data: no validator, no
  constraint object, no schema, no pattern, no callback. That is what lets an agent
  read one out of a document, and it is why validation is yours entirely.
  
  **Three closed unions, and the one arm that is an escape rather than a catch-all.**
  `FieldKind` names the input Components this package ships, `ColumnKind` the
  reading Components, `RelationKind` the collection arrangements already drawn. Each
  carries a `slot` member for the control, cell or arrangement you draw yourself, and
  Prism still draws the shell around it: the label, the help, the error, the header,
  the alignment, the frame. A `props` bag would have been the alternative and would
  have put the hole back.
  
  **What is deliberately absent, so that you are not waiting for it.** A
  specification carries no rule and no validator, because a Block ships no behaviour
  and evaluating a rule is behaviour; `required` stays, and it is the mark and the
  HTML attribute rather than a check. A metric carries no period, because a
  comparison needs a period and a billing screen's month is not a trading screen's
  week: the words for it go in `deltaFormat` and `hint`, in your own units. An event
  carries no `kind`, no immutability, no retention window and no time axis, because
  no enumeration of what your product calls a thing that happened is ours to publish
  and because a drawing has no authority over the store behind it. A relation holds
  members and never another relation; a descendant is reached by a link you pass.
  
  **The gate.** `packages/ui/scripts/check-spec-unions.mjs` reads the emitted
  declarations rather than the source, because that is the seam your editor
  resolves. It fails when a union member names something this package does not
  ship, when two of the three unions claim the same member, when a specification
  grows a validator, a rule, a schema, a pattern, an immutability claim, a retention
  window or a time axis, when an event grows a `kind`, and when a relation holds a
  relation. Before it existed, every one of those was accepted by every gate in the
  repository, because a specification type is not an Item and no catalogue gate reads
  the module at all.
  
  **One thing it does not hold, so you know what a green run means.** It does not
  hold that there is one shape per concept: a second declaration of the field, column,
  relation, metric or event shape would be named differently from the first, and the
  rule that would catch it would be a list somebody maintains. That is held by review.
  
  **The surface gate's internal boundary moved with it, in one direction only.**
  `packages/ui/src/lib/` is where the internal helpers live, but the `exports` map is
  what decides: a declaration under it that a published entry reaches is public
  surface and the surface gate reads it, and one that no entry reaches is still
  internal and still has to be declared. `dist/lib/spec.d.ts` is the first such file.
  Nothing under `dist/lib` was declared internal and then undeclared, and no published
  subpath was removed.
- caee732: `Directory01` gains a per-member node
  
  `Directory01` takes a new `renderMemberAction` prop: a function from a member to a
  `ReactNode` the Block places at the member's trailing edge, in both the card and the
  row arrangements, and draws nothing of its own where it is not passed.
  
  **The control and its handler are the caller's, and that is why it is a node.** A
  directory is a browse, so a plugin or model row's enable is a property of a member
  rather than a command on a selection, and `scripts/check-block-controls.mjs`
  classifies `Switch` and fails a Block that renders one without its handler. A Block
  ships no behaviour and so cannot supply one, so the enable arrives as the caller's
  own node, in the shape `DataTable01`'s `renderRowActions` already takes.
  
  No new Item and no new catalogue entry: the change is a prop on an Item that ships,
  with its JSDoc, its Demo and its test.
- caee732: `DocumentPage`, the document and research workspace
  
  A new Page arrives at `@nanisoft/prism-ui/pages/document-page`. It draws one
  document read in full, its body held to the reading measure, and one or more
  regions beside it.
  
  **It is authored beside `DocsShell`, and neither of that Page's two rules is
  relaxed.** A section stays a label and not a control, and a group with no index
  stays a label and not a route, because both are statements about a documentation
  site's navigation tree and this workspace never asks that question. A status
  belongs to a region of one document, and a route is the document's own contents.
  No consumer of `DocsShell` is affected.
  
  **One Page draws all seven screens.** The document is `RecordDetail01` and the
  body is `Prose`; a version list is an `activity` region, a source or output list
  is a `table` region, a comment thread is a `members` or a `table` region, and the
  evidence comparison matrix is a `comparison` region drawn by `Compare01`. The
  region union is by arrangement and not by subject matter, so the Page mints no
  document, version, comment or source type and ships no sentence. The editor, the
  fetch, the retention, the share, the export and the permission are the consumer's.
  
  The Page ships with a catalogue entry, a JSDoc block, an Item page and a Demo, a
  corpus and store entry, a composition test and an accessibility test over its
  heading structure and named regions.
- f11799a: Add `NothingChosen01`, the resting state of a detail pane
  
  `NothingChosen01` draws a region that can hold a record and has none chosen in it
  yet: the caller's words, an optional sentence under them, and an optional mark of
  the caller's choosing. It is a new Block beside `EmptyState01` rather than a fourth
  reason on it, and the difference is the shape of the claim rather than a matter of
  taste.
  
  The three reasons `EmptyState01` takes are all statements about a collection:
  nothing ever existed in it, the reader's own filter emptied it, or this reader may
  not see it. The dashed frame and the height floor those three share assert
  something that follows from all three together: there is nothing here to read.
  Nothing chosen is not that. No collection has been emptied, filtered or hidden, the
  records are in the index a few centimetres away, and what is missing is the
  reader's pointer at one of them. A fourth arm would have had to keep that frame
  honest while a readable region sat next to it, which is the failure the separate
  Block exists rather than to commit.
  
  So the Block ships no reason value, because one cause is not a choice a caller
  makes; no default sentence and no fallback, because the words are entirely yours;
  no frame, for the reason above; and no action. That last one is not an omission. A
  Block ships no behaviour, so a control here would be either one this Block cannot
  wire or a second copy of an affordance the index beside it already draws for the
  same reader, and `scripts/check-block-controls.mjs` has nothing to catch in a
  source that contains no control.
  
  It also declares no height floor. A pane in a grid is already as tall as its
  neighbour, so a `min-h` authored here would be a second answer to a question the
  split's tracks have already answered. What the Block does is fill the height it is
  given and centre itself in it.
  
  Two things it inherits rather than re-derives: the icon is a slot drawn
  `aria-hidden`, because a mark a screen reader reads is a second announcement of
  something the words already say, and the title is a `<p>` rather than a heading,
  because the pane outlives its contents and an outline entry that vanishes on the
  first click is an entry a reader navigating by heading cannot follow.
  
  The split's tracks hold their ratio at every selection state, so the list never
  moves out from under the hand that clicked it. What changes is content, and a
  caller who wants the index louder makes the index denser, which is the index's own
  decision to take.
- dbc8a65: The issue detail Block is deprecated in favour of the record detail Block
  
  `IssueDetail01` is deprecated, not merged and not deleted. It is the same job as
  `RecordDetail01` under a name that is wrong the moment the record is an invoice, an
  order or a subscription, and a name that has to be wrong about nine tenths of its
  uses is a name that fails the test that its name survives being wrong. The Item
  still renders and is still supported for now, but nothing new should be started on
  it, and a consumer composing a record detail today composes `RecordDetail01`.
  
  **The published interface is unchanged.** This release marks the Item and changes
  its JSDoc and its documentation; no export is removed, renamed or re-shaped, so a
  consumer already composing `IssueDetail01` keeps composing it and can read the
  release without moving. `IssueDetail01` and its four types stay exported from
  `@nanisoft/prism-ui/blocks/issue-detail-01`. Its own field declaration stays with
  it and is not migrated onto the shared field specification, because it is a label
  and a value node a reader is entitled to be told about a record rather than an
  input.
  
  The catalogue entry carries the `deprecated` status, so the Item page shows a
  deprecated mark, and the Item page and the record detail Block's documentation each
  name the other, so a reader arriving at either arrives at the answer.
- dbc8a65: Add `IndexDetail01`, the master and detail split
  
  `IndexDetail01` is a composition Block that renders an index pane beside a detail
  pane and holds no selection state at all. Selection, routing and which record is
  open belong to the consumer, because Prism never imports a router. Nothing in the
  Block connects the two panes: the index reports every selection change through its
  own callback, and reacting to it is the caller's own read of that callback and a
  pass of the record it wants into `detail`.
  
  The tracks hold their ratio at every selection state, so clicking a row does not
  move the list out from under the hand that clicked it. The pane before anything is
  selected holds what the caller placed, or nothing at all, so the Block ships no
  fallback sentence, no frame of its own and no loading mark. The detail slot is a
  required node, because a record that is gone, one this reader may not see and one
  whose fetch failed are three causes sharing one address and three different
  sentences.
  
  The split does not collapse at a narrow viewport. Which pane survives is the
  caller's composition rather than a media query deciding a shape, so the narrow
  arrangement is one the caller writes. The Block renders no control of its own.
  
  This change also corrects the record index section of the design document, which
  claimed the split was already authored while the roster counted from source held no
  such Item.
- caee732: `MessageThread01`, the live Kind's second family
  
  A new `live` Item, the message-thread surface, arrives at
  `@nanisoft/prism-ui/live/message-thread-01`. It renders a conversation whose
  messages arrive over a `subscribe` function the consumer supplies and it opens no
  connection of its own, so a WebSocket, an `EventSource`, a polling timer and a test
  array are all the same shape to it.
  
  **A message list with ordered parts, and not an event list or a turn list.** A
  message has a stable identity, a sender and an ordered list of parts, and a part is
  text, a tool call, a reasoning block, a citation or an attachment. The message and
  part vocabulary lives with the surface, beside `RunEvent` and `ToolCall`, and is
  deliberately outside the shared specification module, so no sixth specification
  member and no `CONTEXT.md` word is added.
  
  **It reuses what the Kind already names rather than minting a second answer.** A
  tool-call part is drawn through `ToolLedger01`'s own row, so there is no second
  tool-call shape. The status tiers are `RunStatus`, published once and shared by both
  live surfaces. The run controls are `PromptComposer`'s send, stop, retry and attach,
  composed beside the thread rather than a second set drawn inside it. The one surface
  it does not reuse is `RunStream01`, because a run's log is a sequence of occurrences
  and a conversation is a sequence of messages.
  
  **Prism holds a bounded in-memory window and promises no resumption.** The durable
  resumption buffer that outlives a mount is the consumer's, through the same `initial`
  and `resubscribeKey` seam `RunStream01` already documents: a surface opened
  mid-thread is seeded from the consumer's own record, and a reconnect is a new key
  over a fresh seed. The surface sorts by `at` with a tie on `id`, bounds its window,
  announces a growing list once rather than reading it whole on every arrival, and
  holds no control it cannot act on.
  
  The Item ships with a catalogue entry, a JSDoc block, an Item page and a Demo, a
  corpus and store entry, and a boundary test in the shape of the `RunStream01` one.
- 1079d02: The metric summary Block takes the shared metric specification
  
  `Dashboard01.metrics` is now a `MetricSpec[]` from `@nanisoft/prism-ui/spec`
  rather than the Block's own figure shape. This is the first step of a breaking
  consolidation: five metric shapes are declared across this package today and they
  already disagree about whether a delta is a number or a percentage, about
  `deltaFormat`, about `hint` and about whether a series and its name are part of a
  figure at all. `MetricSpec` is the one shape, and this release makes the metric
  summary Block the first surface to take it. The other four owners are migrated in
  later batches, so this is one Block wider rather than five replaced at once.
  
  **What a figure is now.** Every entry is a `MetricSpec`: a stable `key` that is
  never the words of the label, a required `label` and `value`, a `delta` whose sign
  is the direction, an optional `deltaFormat` carrying the caller's own words for
  that change, an optional `hint` for the period or the caveat, and an optional
  `series` with its `seriesLabel` and an optional `href` with its `hrefLabel`. The
  two pairs are held by the type: a series set without its name, or a destination set
  without its words, does not compile.
  
  **What changes for a consumer.** `label` is now a `ReactNode`, so a caller that
  passed a string passes the same string and a caller that passed a node keeps it.
  `deltaFormat` is the caller's own words rather than a `(value: number) => string`
  callback, so `deltaFormat: (v) => String(Math.abs(v))` becomes
  `deltaFormat: '3 fewer than yesterday'` and the direction mark still comes from the
  sign of `delta`. `sparkline` and `sparklineLabel` are now `series` and
  `seriesLabel`, and `key` is now required. `Metric` takes the words as a node when
  the Block hands them over, so a delta with a formatter prints the caller's words
  and a delta without one prints the number the caller passed.
  
  **`Dashboard01Metric` is kept as an alias** of `MetricSpec` so an existing name
  resolves while the other four figure owners are migrated. It is a synonym on its
  way out, not a second shape, and a later contract release removes it alongside the
  superseded `ProjectDashboard01Figure`, `ChartCard01Reading`, `Trend01Item` and
  `Stat`.
  
  **Nothing else is owned.** The Block still performs no aggregation, owns no period,
  no unit, no threshold, no target, no severity and no freshness, and draws no period
  switcher, no comparison toggle and no export.
- dbc8a65: Add `RecordWizard01`, the multi-step record write form
  
  `RecordWizard01` is the write form's second arrangement rather than a prop on the
  plain form. A wizard draws one group of fields at a time above a rail and asks a
  decision the plain form never asks, which is whether a step may be left forwards, so
  it earns its own name: it is a property of how many fields a record has, not one of
  two renderings a consumer picks between on purpose.
  
  The step is the consumer's. `current` is controlled and `onStepChange` is required,
  and the Block draws the step it was handed and no reachability at all. The
  specification is per step, and a step is a `FieldSpecGroup` from
  `@nanisoft/prism-ui/spec` with a stable `id` and a string `label`, so nothing new is
  declared in order to hold the steps and a group's heading and its rail label are one
  word. One specification sliced by a caller grouping is refused.
  
  Every field on the stepped arm is controlled and carries the consumer's value and
  change handler, so the values are the consumer's from the first keystroke. Back, the
  forward control and the rail are `FormWizard`'s, and this Block renders none of
  them, declares no submission arm of its own, and leaves an issue naming a key that
  is not on the step being drawn undrawn without moving the reader.
- 1079d02: The record detail draws one record and its relationships
  
  `RecordDetail01` is a new Block: one record in full, its relationships drawn open
  as one ordered list, and its own actions beside its identity. It is a Block rather
  than a Page because the frame and the claim belong to a caller and a Page owns no
  URL, so a detail Page would have to own the selection the consumer holds. It is
  authored beside `Summary01` and `QuickView01` rather than by widening either,
  because a summary exists to add up and a quick view is a transient dialog.
  
  **Relationships are one declared list on one frame, not a card per relation.**
  Each entry is a `RelationSpec` from `@nanisoft/prism-ui/spec` plus the words its
  own empty frame needs, drawn in the declared order under one heading level inside
  one bounded frame with one rule between them. The `kind` names a collection
  arrangement this package already draws: `Table`, `ListPanel`, `Timeline`,
  `AvatarGroup` or the caller's own `slot`. **Depth is one, and the bound is in the
  type**: a relation's members never name `RelationSpec`, so a related record with
  its own related records is a graph the consumer walks, reached by the caller's
  `href` rather than by depth. The Block composes no disclosure anywhere.
  
  **The record's actions are one optional node, placed in the record's own band.**
  The Block renders no control of its own, there is no declared action union and no
  destination arm, and the confirmation for a destructive action is the caller's own
  `AlertDialog` composed around their control in the same slot. **A relation with no
  members draws `EmptyState01` at a reason the caller names**, in the relation's own
  frame, because a customer with no invoices is a collection that is empty and
  `NothingChosen01` is a statement about a reader's pointer at the index beside the
  pane, which this Block cannot be in. **The Block takes no total, no count and no
  sum**: a relation's `count` is the caller's own string and is never derived from
  the members, and a screen that wants a figure composes `Summary01` or `Stats01`
  into the Block's `children`.
- 1079d02: The record index groups by a key on a row and announces the two selection scopes differently
  
  `DataTable01` widens again rather than adding an Item, and the roster does not
  change: a grouped index is the same job with a `groupBy` on a row, not a second
  arrangement, so no `-02` is earned.
  
  **Grouping is a key on a row.** `groupBy` takes a row and returns the key it
  belongs to, or `undefined` for an ungrouped row, and `groupLabel` names the
  heading the Block draws above each run of rows that shares one. The two are a
  single arm: `groupLabel` is required wherever `groupBy` is set, because a heading
  with no words is a blank row. The Block never reorders the rows it was handed, so
  same-key rows must arrive adjacent and a run of them is one group. A group heading
  is a row in the same body as any other, and it is not a record: it is never in
  the selection set, never in the count and never in what the header's page scope
  covers, so forty headings over four hundred rows select four hundred records and
  say so.
  
  **The two selection scopes are announced differently, and the filter scope's
  number is the caller's.** `selectionScope` is new and is a union. Its page arm is
  the default and the Block speaks `labels.selectedCount` over the keys it holds.
  Its filter arm reports that the whole matching population is selected and carries
  a required `count` from the caller, and the Block speaks
  `labels.selectedAllMatching(count)` rather than printing the page as if it were
  the total. The Block owns no control that selects a population it cannot see: the
  caller selects in its own store and reports the scope here.
  
  **What is new on the surface:**
  
  - `groupBy` and `groupLabel`, together, for a grouped body.
  - `selectionScope`, a `DataTable01SelectionScope` union, for the page or the
    filter scope.
  - `selectedAllMatching`, a required `labels` member: the summary and announced
    sentence for the filter scope. `selectedCount` is now the page-scope sentence,
    and it should say the page.
  
  The per-row prop that went and the node that replaced it are named in the record
  index selection entry in this release: `rowActions`, a declared list of action
  objects with an optional handler, is gone, and `renderRowActions`, a node per row,
  replace it, so a row that looks like a command and carries none cannot be built.
- 1079d02: The record index draws typed columns and holds the selection set it was given
  
  `DataTable01` widens rather than adding an Item, and the roster does not change:
  every one of the in-scope screens is one job, a reader scanning rows and acting on
  them, differing only in its columns, its keys, its filters and its sort key. No
  `-02` is earned by it.
  
  **The columns are typed data now, and the callback is gone.** `columns` is a
  `readonly ColumnSpec[]` from `@nanisoft/prism-ui/spec` rather than an array of
  `{ id, header, cell }`. `key`, `header` and `kind` are required on each column,
  because a column a reader reaches without a name is a column every row announces
  as untitled, and `kind` is drawn from Prism's own cell vocabulary rather than from
  an HTML attribute. The row value at the column's key is the cell's content: a
  single-node kind draws it as that Component's child, a structured kind takes it as
  that Component's props, and the `slot` kind draws it as your own node inside the
  header, alignment and sort affordance the Block draws. `DataTableColumn` and
  `DataTableRowAction` are removed with it.
  
  **Selection is required whenever the index is selectable.** `getRowId` is required
  on the Block, because sorting, filtering, paging and deleting all move a row's
  index and an index-keyed selection silently changes which records a batch action
  acts on. `onSelectedIdsChange` is required on the selectable arm and `batchActions`
  with it; the Block holds the set on its uncontrolled arm and reports every change
  through the one callback, so mirroring the set is one line and ignoring it is zero.
  
  **What is new on the surface:**
  
  - `columns`, now `ColumnSpec[]`. `sortable` draws `TableSort` and reports the next
    direction through the new `sort` and `onSortChange`.
  - `getRowId`, now required.
  - `onSelectedIdsChange`, required on the selectable arm.
  - `batchActions`, required on the selectable arm: one `ReactNode` the Block places
    in a bar that mounts only while the set is non-empty and displaces the filter
    controls. The Block draws the count and the dismiss and no command of its own.
  - `renderRowActions`, replacing `rowActions`. A node per row rather than a declared
    action list whose handler was optional, so a row that looks like a command and
    carries none cannot be built.
  - `sort` and `onSortChange`, for the ordered column.
  - `selectRow` is now `(row) => string` so every checkbox names its record,
    `selectedCount` is the count the live region speaks, and `clearedSelection` and
    `dismissSelection` join it. `sort` is the words for the next direction.
  
  **One polite live region carries the count**, never an assertive one, mounted while
  there is an announcement; it speaks the count rather than a list of labels, and it
  speaks the emptying as its own sentence rather than a count of zero. The visible
  summary and the announced number are the same string.
  
  **Nothing else is owned.** The Block fetches nothing, sorts nothing, filters
  nothing and slices nothing, owns no action, no aggregate, no address and no second
  pane. The detail pane reacts through your read of `onSelectedIdsChange`; no bridge
  is built between the two.
- 1079d02: The record write form renders a field specification whole
  
  `RecordForm01` is a new Block: a create or edit screen rendered from a typed,
  ordered field specification. It takes `FieldSpecGroup[]` from
  `@nanisoft/prism-ui/spec` and draws Prism's own controls, each inside one shell of
  label, help and error. Every field carries a stable `key`, a required `label`, a
  required `kind` and optional help, hint, placeholder, disabled flag and starting
  value; a control the package does not ship is the `slot` arm, and the Block still
  draws the shell around the caller's node.
  
  **The error state is an issue list keyed by field**, the shape `FormDialog` and
  `FormWizard` already publish, and a message about the submission rather than about
  a control is `submitError`, which names no field. **The save union has three arms**
  and the compiler holds it: `action` posts to a URL, `onSubmit` hands over the
  form's element, and `submit` is a slot for the caller's own control. The save
  control is `type="submit"` inside the `<form>` the Block renders. **Layout is
  derived**: `columns` is `1 | 2` at the form level, one column again at the narrow
  breakpoint, and there is no per-field layout prop and no slot per region.
  
  **One piece of per-kind rendering data is added.** The `MoneyField` arm of
  `FieldSpec` gains a required `currency` and an optional `locale`, because an
  amount is meaningless without the currency it is in and no locale can supply it.
  Nothing else in the shared module changes, and the module stays plain serialisable
  data with no rule, no validator and no callback on it.

### Patch Changes

- f11799a: The gate that holds a Block's controls now reads the menu row and the switch
  
  **No published surface changed.** Nothing in this entry is a prop, a Component or a
  behaviour you compose differently: the change is to `scripts/check-block-controls.mjs`,
  which is a repository gate and is not in the published tarball. It is here because the
  law it holds reaches a consumer as the shape their own Block has to take, and a
  consumer reading the changelog should be able to find that law without reading this
  repository.
  
  That gate classified `Button` and `CtaLink`, and neither of them is a menu row. The
  shipped record index takes a declared list of per-row actions whose handler is
  optional and renders each entry as a `DropdownMenuItem`, so a caller who passes a
  label and no handler gets a row that sits in the menu's keyboard order, is announced
  as a menu item, and activates to nothing. The gate could not see that Component, so
  every gate in the repository was green while it shipped, and a clean run was the
  absence of a check rather than the presence of a correct one.
  
  Four Components are classified now, each with the arms that make it act:
  
  - `Button`: `onClick`, `type="submit"`, `type="reset"`. Unchanged.
  - `CtaLink`: `href`, which is required, so that arm is the compiler's. Unchanged.
  - `DropdownMenuItem`: `onClick`, or `render` together with `href` in the element it
    renders as. Both words rather than either one, because `render={<span />}`
    navigates to nothing and a bare `href` would accept a `data-href` as a destination.
  - `Switch`: `onCheckedChange`, and nothing else. A switch does not navigate and is
    meaningless without the handler, because the state it changes is the consumer's
    setting rather than anything a Block holds.
  
  Every `DropdownMenuItem` and every `Switch` the tree renders already carries one of
  those arms, so nothing shipped failed and no Block moved. What the widening buys is
  the next one: a menu row or a switch a Block renders with nothing behind it is a
  finding naming the file and the line, where yesterday it was invisible.
  
  **Two limits are printed on every run and neither is new.** A `{...rest}` spread
  inside a rendered control reads as carrying no handler, and a handler forwarded from a
  declared optional prop reads as present, because resolving whether the caller passed
  it is reading a type rather than a file. The second is why the shipped row action list
  is still a finding for a reader and not for this gate: the optional handler behind the
  attribute is invisible to a source scan. Removing that declared list is the authoring
  work, and this gate is what makes the next one of them fail the run.
  
  **A Block that holds a disclosure itself is still not caught, and that gap was left
  open on purpose.** `Collapsible` and `Accordion` put none of the four classified
  Components in a Block's source, so a Block rendering one with a `defaultOpen` and no
  change handler reads as clean while the state is still state a Block holds. A
  disclosure's activation lives inside the disclosure rather than on an attribute of the
  row that opens it, so there is no arm for this gate to read, and a rule that inferred
  one would report the Blocks that compose `Collapsible` correctly. The prohibition
  stays a design rule in `DESIGN.md`, an auditor checks it by looking for the absence,
  and the run prints that it is not a finding so a clean run is not read as more than it
  is.
- dbc8a65: The log and event stream is the record index drawing event rows
  
  A delivery log or a console events screen is the record index, `DataTable01`,
  drawing rows from the shared event specification, `EventSpec`. No Item, Kind or
  Page is added: a log gains a filter region, a second axis on which entries are
  compared and a page boundary, and every one of those already belongs to the record
  index rather than to a rail. The row type is the shared event specification, and no
  sixth event shape is minted for a log or a console.
  
  A screen that wants the events of one record composes `ActivityFeed01`; a screen
  that wants to find one entry among many composes `DataTable01`. The Block composes
  no disclosure: seeing one entry in full is a destination the caller names with its
  required words, expanding a payload in place is the caller's own `Collapsible`
  placed in a `slot` cell, and taking an identifier away is the caller's own control
  beside a code block. No prop changed; this release adds the Item documentation, the
  Demo and the JSDoc that record the arrangement.

## 0.16.1

### Patch Changes

- bf34d82: `DocsShell` drew its navigation twice in 0.16.0 and draws it once again
  
  **0.16.0 introduced a regression and this release removes it.** To give a reader below `lg` some navigation, 0.16.0 drew each tree a second time behind a `<details>`: one copy in the rail for a wide screen and one behind a disclosure for a narrow one. Only one of the two was displayed at any width, so the accessibility tree was never wrong and a reader never met two copies at once. Every documentation page in the family still shipped two of everything, and the payload of that is paid on the largest surface the system has.
  
  Three consumer test files failed against 0.16.0 as published, and two distinct defects produced every one of those failures. Two files failed on a count that came back doubled, and two failed on a `getByRole('navigation', { name })` that had two answers where it expects one: the disclosure drew its own `<nav>` under the rail's own accessible name, and that name is how a consumer's suite reaches the rail at all. A suite that holds that a documentation rail contains no disclosure control was never the finding, because the `<details>` was a sibling of the rail in the same frame and never inside it.
  
  **What a consumer measured on 0.16.0, in three built exports.** The Nexus page `/docs/architecture/kanban-service` carried 3 `aria-current="page"` markers where 2 is right, because the third belongs to that site's own bar and the other two are this Page drawing the same page twice. It carried 8 `<nav>` elements where 6 is right, and 52 `data-slot="docs-nav-page"` rows on a corpus of 26. The AlphaLens index at `/docs` carried 12 `data-slot="docs-nav-label"` spans on a six section corpus. The Prism preview route that renders this Page, `apps/site/out/preview/docs-shell.html`, carried 22 `docs-nav-page` rows on an 11 row outline and 5 `<nav>` elements where 3 is right.
  
  **What changes.** Each tree is drawn once, at every width. A documentation page carries one `aria-current` marker, one navigation list per tree and one row per document. Below `lg` the frame is a single column and the rail is its first child, so a reader at a phone or tablet width meets the navigation before the document rather than after it, which is the gap 0.16.0 was reaching for. The Page is still a server Component: no `'use client'`, no hook, no context, no handler, no runtime token read, and no new client JavaScript on any documentation page.
  
  **The fade is now bound to the cut it marks, and it was not.** The fade element was left unprefixed while the `padding-bottom` reserving the band beneath it was already `lg:`-prefixed. The cut exists only where the rail scrolls, which is `lg` and up, so below `lg` the band went inert and the gradient kept painting: the rail's last 2rem carried a fade over the last row or two, permanently, at exactly the width this release starts serving the tree at. Both numbers still matched and no row lost legibility, which is why it survived every lane that was looking. The fade and the band are now written against the same `lg:` as the `max-h`, the `overflow-y-auto` and the `sticky`, so a fade with nothing to fade is no longer painted. **The price, stated rather than left to be found:** below `lg` the rail is bounded by its content rather than by the viewport, so a long tree runs past the fold of a phone screen with nothing marking where it ends. No cut to mark, no band to reserve and no scroll region to scroll inside. That is the honest limit of one copy of the tree at every width, and it is now written into the Page's own documentation beside the rule that causes it.
  
  **The published surface loses two slots.** `data-slot="docs-nav-compact"` and `data-slot="docs-nav-disclosure"` were added in 0.16.0 and are removed here. They were published for exactly one release, and no call site in the four downstream repositories addresses either by name, so nothing there has to change. A call site that reached for one now finds nothing rather than finding an empty region, which is the honest outcome and the reason this is called out. Every slot that existed before 0.16.0 stays, `docs-rail-fade` included.
  
  **What it costs, with the number.** A phone reader now scrolls past the whole navigation to reach the article. One consumer's rail measured 1,318 pixels of content in a built export at 1280 by 680, and those rows wrap on a phone, so the scroll a narrow reader now makes is a thousand pixels or more. That is a real regression for that reader and it is the reason a disclosure was reached for in the first place. It is paid rather than hidden, because the two arrangements that avoid it are both worse: a rail at `lg` and nothing below it reopens the gap 0.16.0 closed, and drawing the tree twice to keep the scroll short is what broke three consumer test files here.
  
  **What would actually remove that scroll.** A collapsed rail below `lg` needs an open state, and a server Component cannot hold one. `<details>` is the only disclosure the platform holds on the Page's behalf, so a control that opens one has to be a client island inside the Page. That is separate work with its own budget and it is not built here: shipping a client boundary to save one scroll is a different trade from the one above, and it belongs in its own change rather than as a side effect of removing a duplicate.
  
  **One Item document was corrected, and no gate reads it.** This Page's own documentation said under Best practices that an entry with no words is a label. That was true before this work and became false the moment the Page began dropping a nameless entry rather than rendering one, and it shipped false through 0.16.0 because nothing in the tree compares that bullet with the Page's own source. The bullet now states what the Page does, and `docs/quality-gates.md` records why no gate was added for it rather than leaving the question open: a gate over prose claims has to enumerate the claims, and a list somebody maintains is the shape that already left the heading gate holding one Block and passing over four, or it has to match on wording, which fires on a rewrite and not on a lie. The decidable half of that failure class has a gate, in the heading-scale table comparison. This half is a reader's, and the hole is now named in the document that collects them.
  
  **Three things 0.16.0 got right and this release leaves as they were, with the fade's bound corrected above.** The rail fade, pinned to a non-scrolling sticky wrapper with the band it covers reserved in `padding-bottom`, both written against the `lg:` that creates the cut; the sticky `max-height` arithmetic in `100svh` rather than `dvh`, which cannot exceed the space it is pinned in; and nameless entries dropped rather than rendered as an empty `<li>`, including the group-label and empty-group arms, counted on each rail as `data-unnamed-entries`.

## 0.16.0

### Minor Changes

- 1a0ba35: A page `h1` is now visibly larger than the `h2` sections under it
  
  A page `h1` rendered at 1.875rem and every section heading under it at 1.5rem, so
  the two were one fifth apart and the page had no top to its hierarchy. The fix is
  in the type scale rather than in the Component, because the scale stopped at `4xl`
  and there was no step for a page's own claim to take.
  
  **Two steps are authored, and they are the two widest gaps in the group.**
  `5xl` is 3rem and `6xl` is 3.75rem, both at a line-height of 1. Every other step
  in the `text` group is a whole multiple of 0.125rem and these two are too;
  `4xl` to `5xl` is four thirds, the first gap in the group wider than any gap it
  already had, and `5xl` to `6xl` is five fourths. They are authored as a pair
  rather than as one step because every rung of the heading ladder is a pair, a base
  step and one step up at `sm`, so a single step above `4xl` would have made the
  page heading the one heading in the system that does not grow at a width.
  
  Both steps reach CSS and the published pack contract the way every other authored
  step does, so `text-5xl` and `text-6xl` are utilities a consumer can compose, and
  neither is a value a consumer has to write.
  
  **The heading ladder now descends from the new ceiling, one authored step per
  level, and every level holds a step of its own.** There are exactly six authored
  steps at or above Body, so the table lands on the floor with a distinct step at
  every rung, where before `h4` through `h6` shared one. `h1` is at `5xl`, rising to
  `6xl` at `sm`; `h2` is at `4xl`, rising to `5xl`; and the table descends to `lg` at
  `h6`, which is the step Body is set at. **What a consumer sees is every section
  title moving up one step and every page heading moving up two**: a section title
  goes from 1.5rem to 2.25rem and from 1.875rem to 3rem at `sm`, and a page `h1` goes
  from 1.875rem to 3rem and from 2.25rem to 3.75rem at `sm`. No call site changes,
  because the level a Block was already passing is still what decides its size.
  
  **Five surfaces that render a page's own `h1` now ask the same table for its size
  rather than naming a step.** `page-header-01`, `docs-shell`, `blog-post-page`,
  `not-found-page` and `error-page` each wrote a fixed step into a heading that was
  meant to be a page's top-level claim, so with the ceiling lifted they would have
  rendered a page heading a rung or two below the section titles under it. They ask
  `headingSizeClass`, which is what `SectionHeading` and `Cta01` already asked, and
  `Cta01` still carries no literal.
  
  **Four more surfaces that resolved their own heading size, found the same way.**
  A Block that takes a `headingLevel` and writes the size beside it forwards the level
  and changes nothing a reader can see, which is the defect above at the scale of one
  Block. `data-table-01` said `text-lg`, `run-console-01` said `text-base`, and both
  moved the outline without moving the size. `run-stream-01` renders a literal `h2`
  at `text-lg`, which was the floor of the old scale, so a live region's `h2` came
  out below the `h3` introducing the section holding it. `/foundation/themes` said
  `text-3xl`, which had been Display and is now the `h3` step, so that page's `h1`
  rendered a rung below the section titles under it. All four ask `headingSizeClass`
  now, and the three Blocks carry `text-balance` with the size they gained: the ladder
  states weight, tracking and balance as one package and `SectionHeading` carries all
  three at every rung, so a title lifted from 16 or 18 pixels to 24 or 36 is worse
  unwrapped than the one it replaced.
  
  **The Item page's appendix heading is on the article's ladder, and asking the Block
  ladder for it was the wrong correction.** It said `text-xl`, which put an `h2` at 20
  pixels under the prose `h2` at 30 and below the prose `h3` at 24 above it. Asking
  `headingSizeClass` removed the third tier and created a worse one: "API reference"
  is a section of an article exactly as "Overview" is, so it takes the article's
  ladder, and the Block ladder is a step and a half above it at `sm`. The Item page
  then carried three sections at 30 pixels and an appendix at 48, and the appendix was
  the second largest thing on the page. It is now a bare `<h2>` inside the same
  `.prose` wrapper as the Item's own MDX body, so the article's rules size it at 30
  pixels and it carries no class of its own: every section heading in that article is
  a bare tag the article styles, and a heading naming its own step would be the second
  answer to a question the article has already answered. The table stays outside
  `.prose`, whose descendant rules would put its cells at the body step in the muted
  colour, and the gap above it is the article's own 16 pixels rather than a second
  region's 32.
  
  **The five theme names are card titles, and they compose `CardTitle` to say so.**
  They carried `font-medium` and no size, so they rendered at 16 pixels and 500 under
  a 60 pixel `h1`. Asking the ladder for the size would have been wrong: five themes at
  the `h2` step is five 48 pixel headings over five cards on a page whose own claim is
  the `h1` above them. `CardTitle` already holds the answer the library needs: a card
  title sits at body size, and the element and the visual step are separate questions.
  So the size stands, the tag stands at `h2` because the grid draws no section heading
  of its own, and the weight now comes from the one Component that owns it rather than
  from a literal. What a consumer sees is five theme names one step heavier.
  
  **The two Foundation readers took opposite answers, and the reason is worth more
  than either change.** Both render inside an MDX body, which the site wraps in
  `.prose`, and both used to carry literals, which a utility layer lets win over the
  article's own component-layer rule: `/foundation/colors` published an `h2` at 18
  pixels and an `h3` at 14, below the `h3` above them.
  
  `ColorTokens`' four headings are sections. Two divisions of an article and a
  partition under one of them is a structure, not a list of labels, so they name no
  step and the article decides, which is the one copy of the ladder there is.
  
  `TokenBrowser`'s are not sections, and dropping its literals let the wrong authority
  decide them: every group name came out at the prose `h2`, 30 pixels, which is more
  than twice the 14 pixels the navigation rail's own section titles are set at, on the
  page whose whole job is being navigated. Each of those 184 names is a table's name
  and nothing else, so they are captions: `h3` at `text-sm`, in the mono face because a
  token key is machine notation, at the same 14 pixels and 500 as the column heads of
  the table underneath. That is the caption `ApiTable` already renders for a compound
  export's part names on every Item page, so this is the repository's own treatment
  rather than a third one. One heading on the page, "Semantic contract", is a division
  of the article rather than a label, and it keeps naming no step.
  
  **`Prose` walks the same ladder from one rung down, and a prose heading therefore
  sits below a Block heading at the same level.** Its child treatments now set `h1`
  at `4xl` and descend one authored step per level to `lg` at `h5` and `h6`,
  which is the same scale and the same floor entered at the rung that fits the
  reading measure: Display is 3rem, and a 42rem column is fourteen of those. The new
  `h5` and `h6` treatments are new, so a document that reached past `h4` before now
  has an answer rather than inheriting nothing. **The consequence is stated rather
  than left to be found.** A Block-composed `h2` is 2.25rem and 3rem above `sm`; a
  prose `h2` is 1.875rem and does not grow. They are 1.2 apart at the base width and
  1.6 apart above `sm`, where they were 1.25 apart before this change, so a consumer
  who sets a `Prose` section beside a Block section sees two tiers rather than one.
  `DESIGN.md` under Typography, Hierarchy now says so, and says which to reach for.
  `DocsShell` runs `Prose` at `fullWidth`, so the frame decides the width: 35rem of
  article track at a viewport of 1216px or wider, and less below that, which makes
  the case for entering one rung down stronger there rather than weaker.
  
  **`Heading`'s free `size` prop is unchanged, and this is stated rather than
  implied.** `size` is a choice made beside the tag, for a heading the surrounding
  document has already placed and wants attuned, and its largest arm is a step of
  the scale rather than a rung of the ladder. Its two largest arms were not removed
  and no new ones were added, so no consumer's call site changes and there is still
  no second route to a page `h1` from inside the library. `search-page` and
  `status-page` are the two surfaces that take a heading's *tag* from
  `childLevel(headingLevel)` and its size from this prop, and they are left as they
  are: those are labels over a list of results and over a list of incidents, and a
  caption is not a rung.
  
  **`scripts/check-heading-scale.mjs` now holds three things it described but did not
  check.** Its rule 4 claimed a table that jumps is a finding and only tested for a
  table that rises, so a table that skipped a rung passed it: descending, reaching
  the ceiling and flooring at or above Body, and rendering the page `h1` one gap
  above its own `h2`, which is the defect these steps exist to remove. And the
  literal Display step it refused on `Cta01` was written out as `text-3xl` and
  `sm:text-4xl`, which stopped being Display the moment the ceiling moved. Both are
  now read from the authored scale and the shipped table rather than restated, and
  both have a staged fixture in `scripts/__tests__/heading-scale.test.mjs`. The third
  is the Item rule below, which is new rather than a restatement.
  
  **The Item document's own table was the retired ladder, and it now states this
  one.** `apps/site/items/component/layout/section/section.mdx` is the page a reader
  is on when they ask what `as` resolves to, and it listed `h1` at `text-3xl` and
  `h4` through `h6` all at `text-lg`: the table as it was before this change. It now
  states the ladder the Component renders, and the sentence under it about where the
  scale stops has been corrected with it, because a corrected table beside a stale
  paragraph is the same disagreement one row down.
  
  **The gate also reads the Item document now, and that is the third copy of the
  table.** `apps/site/items/component/layout/section/section.mdx` states the ladder
  in its prose, and neither the declaration build nor the corpus reaches it, so when
  the ceiling moved it kept publishing the retired table. The new rule compares it to
  the same `HEADING_SIZE` the JSDoc is compared to, by the same cell-for-cell shape,
  so it names no step of its own; it reads the whole Item rather than a slice, so a
  second table in that prose is a finding; and it fails an Item that states no table
  at all, because a comparison with no rows finds nothing to disagree with. Three
  staged fixtures cover the three cases.
  
  **What the gate still does not hold is written down rather than left to be
  discovered.** `Cta01` is named as a root because it is the one Block whose heading
  cannot be composed from `SectionHeading` at all, so a literal step on it has no
  table to fall back to. Beyond that file the gate cannot go, and the reason is
  stated rather than left to be found: whether a heading a Block renders is a rung of
  the ladder or a caption inside that Block is not decidable from source.
  Forty-eight headings across `packages/ui/src` and `apps/site/src` name a step of
  their own, the eleven rungs among them now ask the table, and the thirty-seven that
  remain are captions. Two surfaces bind a caption to `headingLevel` rather than to
  `childLevel`, so a rule reading the tag cannot sort them, and a root list holding
  the rungs would be a list somebody maintains. That is how the `Cta01`-only rule
  came to hold the one Block already fixed and pass over the four that were not, and
  the count is written into `docs/quality-gates.md` so the next reader starts from it.
  `TokenBrowser` adds one more to that population, which is the point of naming a
  caption's step rather than inheriting it: the scan can see it, and it is below the
  floor by arithmetic.
  
  **The limit of the scan that took that count is now written down too, and it is the
  more useful half of it.** The count came from looking for a literal size utility
  beside a heading tag, and a heading whose size it inherits names nothing: the five
  theme names above carried no size at all, and two scans of exactly that shape passed
  them at 16 pixels and 500. A size that is inherited is a size nobody chose, and "no
  literal" is invisible to a scan that looks for literals, so that count has never
  been a count of every heading that names a step, and the number nobody chose is the
  half of it that reached a reader. What the count is good for is the arithmetic: a
  heading it reports is a rung if the step it names is at or above the step Body is set
  at, and a caption if it is below, so the two sort without anybody deciding which is
  which. The remedy for what the scan cannot see is on the surfaces rather than in the
  gate, and it is the one the token inventory now uses: a caption names its own step,
  so it is visible to the scan and it is below the floor by definition.
  
  The bump is a minor in both packages rather than a patch because a new authored
  step is a new public contract: `--text-5xl` and `--text-6xl` with their
  `--line-height` companions enter the emitted CSS and the published pack contract,
  and every heading on every page composed from a Block moves.
- 1a0ba35: `BlogPostPage` refuses a post whose display date is its machine date
  
  Measured on `www.nanisoft.com/blog/where-the-products-stand`: the page rendered the date
  as `2026-09-26`, the raw machine value. All four NaniSoft sites pass one raw ISO string to
  both `date` and `dateTime`, so the reader was handed a machine value and the `datetime`
  attribute was handed the same one.
  
  **The contract stands and the Page now holds it.** `date` is the words a reader sees and
  `dateTime` is the machine value on the `time` element, and they are separate props
  precisely so the two can differ. Formatting is a locale decision, so it belongs to
  whoever owns the fact, and Prism renders `date` verbatim. What was missing was any way for
  the library to notice when a caller did not do that: a prop called `date` that takes a
  `string` is not obviously wrong, the defect is invisible to every reviewer who does not
  open the page, and a JSDoc block is read only by whoever is integrating the library. So
  the Page now throws when `date` and `dateTime` are the same string, naming the fix in the
  message. `StackGrid01` refuses its own missing `ownLabel` for the same reason and by the
  same mechanism, and a rule that is only written down is a rule four repositories read and
  none of them are caught by.
  
  **The refusal is on the pair, not on the shape of either value.** A site that writes
  `2 Sep 2026` and a site that writes `2026-09-26` both pass. What fails is handing the
  Page no display formatting at all, and the machine value is already on the element in the
  `datetime` attribute for every feed reader and every index, so displaying it a second
  time is a redundancy rather than a choice.
  
  **`dateTime` is typed as the shape it is**, `` `${number}-${number}-${number}` ``, so a
  formatted string passed there is a compile error rather than an attribute no reader can
  check. `date` stays a `string`, and the reason is in the Component's JSDoc: no TypeScript
  type separates `21 September 2026` from `2026-09-26`, which is exactly why the refusal
  above has to exist at run time.
  
  **This is a breaking change and it is released as a minor.** It breaks every consumer at
  build time, so it is a break and not an additive change, and each of the four call sites
  below has to change in the same release:
  
  - `alphalens/app/blog/[[...slug]]/page.tsx`, lines 121 and 122
  - `atlas/app/blog/[[...slug]]/page.tsx`, lines 137 and 138
  - `landing-page/app/blog/[[...slug]]/page.tsx`, lines 119 and 120
  - `nexus/app/blog/[[...slug]]/page.tsx`, lines 135 and 136
  
  Each is the same two lines, `date={page.data.date}` and `dateTime={page.data.date}`, and
  each needs a formatted string in the first. `CONTRIBUTING.md` says a breaking change is a
  `major`; `DESIGN.md` records the decision that a minor is the right line for a break from
  a `0.x` version, with the reasoning that taking `1.0.0` would declare the public API stable
  rather than describe the change. That reasoning is dated and deliberate, so the minor is
  taken here and the disagreement with the contributing guide is recorded rather than
  silently resolved.
  
  `DESIGN.md` states the rule once, in **The composition layers** beside the other Page
  rules. Nothing else about the Page changed: same props, same elements, same `data-slot`
  values, and it is still a server Component with no client code and no router.

### Patch Changes

- 1a0ba35: `Diagram` labels stay legible on a phone, and no stroke crosses one
  
  Two defects, both measured on the five-node architecture drawing the company
  site renders. Its node names were drawing at 6.95 CSS pixels and its relation
  words at 5.88 in the 342 pixels a phone leaves the drawing, and ten of the
  twenty-five label and stroke pairs on that drawing intersected: all five node
  names were struck through by an edge leaving their own node, and all five
  relation words sat on their own line.
  
  **Labels now have a floor, and it is the drawing's own coordinate space.** Type
  inside a scaled `<svg>` is sized in user units, so a label's rendered size is its
  size in user units times the rendered width over the canvas. That is why the
  canvas is fixed, and it is not the whole answer, because it has no floor in it.
  The drawing is now never rendered narrower than 640 pixels, one user unit is
  therefore never less than one pixel, and the smallest label the drawing sets is
  twelve units, which is what `text-xs` resolves to. A container that cannot give
  it that much scrolls sideways rather than letting the labels fall through it,
  which is the arrangement `Table` already makes with seven columns and `Gantt01`
  with a schedule of names and bars.
  
  The cost is stated rather than hidden: on a phone a reader sees about half the
  drawing at a time and pans for the rest. The alternative was the whole drawing at
  5.88-pixel type, and `DESIGN.md` records that trade under **The figure floor**.
  Nothing above 640 pixels of container changes at all, so no desktop or tablet
  rendering moves.
  
  **Strokes now stop where the ink runs out, and each label is asked on its own.**
  A node's name is printed under its mark, so a relation drawn centre to centre ran
  through the name under whichever node it left downward. The first version of this
  fixed that by trimming every stroke back to the box enclosing the mark and every
  label beside it, which is also wrong in the other direction: a relation along a
  row never touches the name printed under its mark, so backing it off by the
  half-width of that name detached it from the mark it connects. On three things on
  one baseline with names at length, every end of every relation stood sixty units
  clear of its mark. A relation is now trimmed against whichever comes first, its
  own mark's edge plus the clearance or the far side of an individual label the
  stroke actually runs through, so a relation leaving sideways reaches its mark and
  one leaving downward still stops below the name in front of it. The whole line
  between the two marks is divided once rather than each end trimmed alone, because
  a name and a subtitle sit below their mark at two depths and a stroke arriving
  from below runs through the first and back into the second.
  
  The box is computable from a server Component because every label in a drawing is
  set in the monospaced face, where a label's width is its character count rather
  than a measurement. That is what `DESIGN.md` records under **The ink-avoidance
  rule**, with the reason a halo was rejected and the direction clause that the
  first form of the rule was missing.
  
  **The drawing is wrapped in a container.** It carries `data-slot="diagram"` and
  still scrolls, and the wrapper carries `data-slot="diagram-container"`, following
  `Table`'s `table-container`. Every existing `data-slot` value, the derived or
  passed `aria-label`, `role="img"`, and `data-unresolved-relations` are unchanged,
  so no call site and no test that addresses the drawing by slot needs to move. The
  Component is still a server Component with no client code.
- 1a0ba35: `FactList` sets its values flush left, and says why there is no numeric mode
  
  Rendered on `www.nanisoft.com/about`: a three-row fact list where every value was set
  `text-align: right`. The middle answer is long enough to wrap, so its second line began
  wherever the first one ended and the column read as ragged-left, which is what a mistake
  looks like rather than what a decision looks like.
  
  **Right alignment is the right answer in a column of figures, and `FactList` has no
  figures.** That was the question to settle before changing anything, because the two
  answers need opposite fixes. `FactList` takes `label` and `value` and nothing else: there
  is no `numeric` prop, no `tabular-nums` anywhere in the module, no monospaced arm and no
  per-row alignment of any kind. So nothing in it is a figure, nothing lines up on its last
  digit, and what right alignment moved was the first letter of each answer to a different
  place on every row. The suite asserts the absence as a fact rather than restating a prop
  list, so a `numeric` prop added later fails there instead of quietly making the default
  wrong for every caller that never passes it.
  
  The value is now `text-left`, and `text-balance` stays, because it is the same reason it
  was there: a two-line answer should break where it breaks well rather than where the
  measure runs out.
  
  A caller that genuinely wants a right-aligned column of figures is not refused anything.
  `value` is a `ReactNode`, so the caller can pass the span it wants, and Prism holds no
  opinion about a value it did not lay out.
  
  Nothing else about the Component changed: same element, same props, same `data-slot`
  values, same server Component with no client code.
  
  **One thing found and not changed, because it is a different claim.** The Component's own
  JSDoc says the term column is a fixed fraction rather than a content width, and the code
  says otherwise: the `dt` carries `shrink-0` and no basis, so the term column is sized by
  its content and the left edge of the value column is therefore not straight down the
  list. That is a real mismatch between a documentation source and the thing it documents,
  and left-aligning the value does not make it worse or better. Fixing the code to match
  the sentence would move every fact list in four consumer repositories, so it is a decision
  for the maintainer and not a side effect of this one. Recorded here rather than made.
- 1a0ba35: `StackGrid01` lifts both arms of the grid to the type floors
  
  Measured on `nexus.nanisoft.com`: the in-house arm set its tile names at 14 pixels and
  the line under them at 12, so a heading on this Block rendered smaller than the copy
  around it and the tile read as a caption rather than as a tile.
  
  **Both arms are raised, and the reason is a floor rather than a comparison.** `DESIGN.md`
  already states both, which is why this is a Component coming into line rather than a new
  rule:
  
  - A tile name is a card title, and `CardTitle` says a card title sits at Body. Body is
    `text-lg` in this system, 18 pixels, so a name at 14 was below it.
  - A role and a blurb are supporting copy, and `DESIGN.md` gives supporting copy
    `text-sm`, 14 pixels, so a line at 12 was below that too.
  
  The first is the floor the heading ladder stops to avoid: `lg` is the deepest authored
  step that is not smaller than Body, precisely so that a heading never renders smaller
  than the copy it introduces. A tile name at 14 against copy at 18 broke exactly that.
  
  **The two arms set the same steps in both, which is a fact and not a comparison.**
  They already agreed here, so this was not a reconciliation and the reported arms
  never disagreed: what agreed was below both floors. The difference the two arms are
  supposed to carry is a claim about provenance, and it is carried in weight and ink,
  the muted tile against the page with a `border-primary` hairline and the `md` shadow
  step. A second group set quieter than the first would be a grid claiming the in-house
  work matters less than the assembled parts, which is the opposite of what the group is
  for. The assertion in the suite states the agreement as a fact so it cannot drift.
  
  The mono annotation over an in-house name and under a codename is left at `text-xs` on
  purpose. That is a machine annotation in the platform monospace stack, which is what
  `DESIGN.md` uses the mono face for, not a run of prose, and it is the only type on the
  tile that is not prose.
  
  No `data-slot` changed, no prop changed, no field was added to either arm and neither
  arm was widened, and the Block is still a server Component with no client code. The
  tile's own height grows by the four pixels of the name plus the two of the line, which is
  what the floors cost and not a change of rhythm: the grid was already `h-full` per row, so
  a row of tiles is as tall as its tallest and both arms move together.
- 1a0ba35: `SiteFooter` links are a 24 pixel target instead of a 17 pixel one
  
  Measured in the built exports of three consumer sites: six to eight destinations per
  footer, every one of them 17 pixels tall (`39x17`, `30x17`, `42x17`, `33x17`, `70x17`,
  `37x17`), with the code a reader can see at
  `https://www.w3.org/TR/WCAG22/#target-size-minimum` asking for 24 by 24.
  
  **The link had no box.** A bare inline anchor is not a 17 pixel target by design; it
  has no box at all. What a pointer aims at on one is the font's content area, and for
  the shipped face at `text-sm` that is 16.94 pixels: fourteen pixels of type times the
  face's own ascent and descent, times its size-adjust. Those three numbers are not a
  guess, they are read out of the `@font-face` this package ships for `Inter Fallback`,
  and reading them is what produced 16.94 against the 17 in the export. The social row
  was the other shape and the other number: an `inline-flex` box, so its height is its
  line box, 20.01 pixels.
  
  **The floor is paid on the box, so the link looks the same.** Both links are now
  `flex min-h-6 items-center`: a block at least `--spacing-6`, 24 pixels, tall, with the
  same fourteen-pixel type at the same weight in the same colour inside it. It is the
  arrangement `mobile-nav` already uses for a stacked navigation link at the
  coarse-pointer floor, one step lower and at every pointer rather than only on a coarse
  one. `--spacing-6` is arithmetic on the authored spacing multiplier the way every
  `size-*` and `h-*` in this package is, so a retune of the scale moves the floor and the
  Block could not have pinned it.
  
  **No height anywhere moves.** A footer column link sat in a line box built from the
  footer's inherited sixteen-pixel body, so each row was already 24 pixels tall before the
  floor and each row is the same 24 after it; only the 17 pixels of target inside the row
  grew. The footer's own height is unchanged at both widths, which is the outcome four
  consumer pages are composed against, and the assertion that says so is in the suite.
  
  The 24 pixel circle exception in the criterion arguably held, because consecutive rows
  in a footer column stand 32 pixels apart centre to centre and a 24 pixel circle on
  either clears the other. The fix is made anyway, and `DESIGN.md` records why under
  **The target-size floor**: a target whose size depends on the gap beside it is one edit
  away from failing and nothing in this repository would report it.
  
  No `data-slot` changed, no prop changed, no call site moves, and the Block is still a
  server Component with no client code. `DESIGN.md` states the rule once, in the section
  beside **The coarse-pointer floor** it is deliberately not merged with.
- 1a0ba35: `DocsShell` marks where its rails cut off, drops the rows it cannot name, and reaches a tablet
  
  Three defects on the one documentation screen the other NaniSoft sites import.
  
  **The contents rail hid a third to a half of the navigation behind an invisible
  scroll.** The rail is capped against the viewport and scrolls inside that cap, and
  Chrome's scrollbars are overlay scrollbars, so they appear only once the reader has
  already scrolled. Measured in two consumers' built exports at 1280 by 680, the rail's
  content stood at 912 and 1318 pixels in a 568 pixel box: 344 and 750 pixels of a
  primary documentation navigation below the fold with `mask-image: none`, no
  persistent scrollbar, no fade and no count. The last visible row was cut mid-word
  above dead space, which reads as a rendering fault rather than as a scroll region.
  A cap nobody can see is not a cap.
  
  **The affordance is a fade across the foot of each rail, and the space it covers is
  reserved rather than borrowed.** The sticky offset moved to a wrapper that does not
  scroll, because nothing inside a scroll container stays put while that container
  scrolls: a gradient or a mask written into the scrollport travels with the content
  and marks nothing. The wrapper travels, so the gradient is pinned to its foot, and
  the `<nav>` inside keeps the cap, the independent scrolling and the whole of its
  class contract. The rail reserves `padding-bottom` of the same height as the fade,
  which is the half that makes it honest: at rest the gradient falls on reserved space
  and the last row is fully legible, and only while there is more below does it fall on
  content. Without that padding the same gradient washes the last row permanently,
  which is the usual cost of this answer and the reason it is not optional.
  
  Two alternatives were rejected for stated reasons rather than passed over. A
  persistent themed scrollbar is truthful at both ends and costs nothing to
  legibility, but it says "there is more" without saying which way, and it needs its
  gutter reserved in a 15rem rail so a short tree becoming a tall one does not shift
  the content. A collapse control, and an "N more" control, both need state or a count
  this Page cannot have: one is a client Component and the other is a measurement a
  server Component cannot take.
  
  The fade costs a keyboard and a screen-reader reader nothing. It is an empty element
  with `aria-hidden` and `pointer-events-none`, inside the `<nav>` and outside the
  `<ul>`, so it is not a list item, it is never announced, it never takes a press and it
  never reaches a Tab stop. The region still scrolls on its own, so the arrow keys walk
  every entry exactly as before.
  
  **The Page can emit a navigation row containing nothing, and now refuses to.** An
  entry whose `title` is the empty string rendered as
  `<li data-slot="docs-nav-page"><span data-slot="docs-nav-label"></span></li>`: a row of
  nothing inside a `<nav>`, which one consumer measured at 102 across 25 of its 31
  documentation pages, because that site maps a heading whose title arrives as a React
  element to `''`. A blank row is not a destination, and it is not a label either,
  because a label is words. The Page now drops the entry, drops a group label it cannot
  name while keeping the pages under that group, and drops a group that has neither
  words nor pages. Nothing is swallowed: the rail carries the tally as
  `data-unnamed-entries`, the same answer `Diagram` gives a relation it cannot resolve,
  so a consumer can tell "nothing was wrong" from "the Page stopped counting".
  
  A blank `title` and a blank `href` are still answered differently, because they have
  different amounts left. A page with an address and no words is a real page with one
  unrenderable field, so losing the row costs a reader nothing while taking the screen
  down over it would cost them everything. A page with words and no address is a row
  whose entire content is a route that does not exist, and that is still refused by
  name.
  
  **Below `lg` there was no navigation at all.** At 768 and at 1024 both rails were
  `hidden` and the only navigation left inside the article was the two-item pager at
  its foot, so a reader on a thirty-one document reference at tablet width had no
  contents, no on-this-page and no way to a sibling page except Previous and Next. Each
  tree is now also drawn behind a `<details>`, first in the document so it is what a
  narrow reader meets before the text. `<details>` is the disclosure that needs no
  runtime: the platform holds the expanded state, the control is in the Tab order with
  a real expanded state, and the Page stays a server Component with no hook, no context
  and no handler. The summary carries `navLabel` or `tocLabel`, which is the caller's
  own word for that navigation, so the Page ships no reader-facing copy and a
  consumer that files its documentation in another language gets the control in that
  language by having named the region once.
  
  The tree is therefore in the document twice, and only one copy is displayed at any
  width: the rail is `hidden lg:block` and the disclosures are `lg:hidden`, so the
  other is `display: none` and is out of the accessibility tree and out of the tab
  order rather than a second list a reader meets.
  
  **What did not change, and what a consumer may notice.** Every existing `data-slot`
  value stays, so no call site and no test that addresses the Page by slot needs to
  move; three new slots are added, `docs-rail-fade`, `docs-nav-compact` and
  `docs-nav-disclosure`. The rail's `<nav>` now sits inside a wrapper, which is what
  lets the fade stay put, so a consumer stylesheet reaching for it as a direct child of
  `[data-slot="docs-rail"]` reaches the wrapper instead. `data-slot` is documented as
  markup metadata rather than a styling API, and `Diagram` and `PulseGraph` took the
  same wrapper for the same reason in the same release line.
  
  The bump is a patch rather than a minor because nothing a consumer composes through
  widens: no prop is added, no export is added, no token and no name in the contract
  move, and no call site changes. What changes is what the Page draws from data it
  already accepted.
  
  **The one thing this leaves alone is stated rather than left to be found.** Below
  `lg` the frame is a single column and this Page runs `Prose` at `fullWidth`, so the
  frame decides the track: the article column is the whole container, which is 45rem at
  768 and 61rem at 1024, against the 35rem it gets at 1216 and above. That is a wider
  measure than the one the reading column is held to, in the band between the two
  breakpoints, and it is a frame decision rather than a `Prose` one. A phone at 390
  gets 21rem and is inside the measure. Capping the article track below `lg` is a
  deliberate layout choice with two honest forms, a centred column at the measure or a
  two-column frame from `md`, and either one changes what a narrow reader sees on
  every documentation page in the family, so it is left to the maintainer rather than
  taken here beside two defects that had no such choice in them.
- 1a0ba35: `PulseGraph` labels stay legible on a phone, and no stroke crosses one
  
  Three defects, all measured on a four-stage pipeline the way `Diagram`'s two were
  measured on the five-node architecture drawing the company site renders.
  
  **Labels now have a floor, and it is the drawing's own coordinate space.** Type
  inside a scaled `<svg>` is sized in user units, so a label's rendered size is its
  size in user units times the rendered width over the canvas. That is why the
  canvas is fixed, and it is not the whole answer, because it has no floor in it. In
  the 356 pixels a phone leaves the drawing, a stage name was rendering at 7.23 CSS
  pixels and a node's note at 5.56, and ten user units was the smallest type the
  whole package emitted anywhere, including inside a figure. The drawing is now
  never rendered narrower than 640 pixels, one user unit is therefore never less
  than one pixel, and the smallest label the drawing sets is twelve units, which is
  what `text-xs` resolves to. A container that cannot give it that much scrolls
  sideways rather than letting the labels fall through it, which is the arrangement
  `Table` already makes with seven columns. Nothing above 640 pixels of container
  changes at all, so no desktop or tablet rendering moves.
  
  **Connectors now stop where the ink runs out, and each label is asked on its own.**
  A node's name is printed under its mark, so an edge drawn centre to centre ran
  through the name and the note under whichever node it left downward. On the
  pipeline this fix lands on, eight of the thirty-two label and connector pairs
  intersected: the two stages nearest the top of the canvas, each with its own name
  and its own note struck through by the two edges that met it. The first version
  of this trimmed every connector back to the box enclosing the mark and every
  label beside it, which fixes the crossings and detaches the drawing instead: a
  stage's name and note both sit below its mark, so a connector along the rail
  touches neither, and backing it off by the half-width of the widest name at the
  node left four of the five connectors on the six-stage figure floating free of
  both their marks, by up to fifty-five units. A connector is now trimmed against
  whichever comes first, its own mark's edge plus the clearance or the far side of
  an individual label it actually runs through, so all five connectors on that
  six-stage figure touch both their marks with the clearance between them and the
  stroke is thirty to fifty units longer, and a connector leaving a node downward
  still stops below the name in front of it. The whole line between two marks is
  divided once rather than each end trimmed alone, because a name and a note sit
  below their mark at two depths and a connector arriving from below runs through
  the first and back into the second.
  
  You do not have to space your nodes to avoid this, and you always had to space
  them to keep two names from touching each other.
  
  **The rail no longer sits on a note.** The rail was a fixed distance up from the
  bottom of the canvas while a node's note reached a fixed distance below its mark,
  so the two met on one range of mark positions: a lane whose mark landed low enough
  put its note under the rail's own stroke. The fitted area now stops above the band
  the rail reserves, which is the rail's distance up from the bottom plus its own
  thickness, the drawing's ink clearance, and the deepest ink a node draws. A graph
  with no lanes has no rail, so nothing reserves the foot and the fit is unchanged.
  
  **The drawing is wrapped in a container.** It carries `data-slot="pulse-graph"` and
  now scrolls, and the wrapper carries `data-slot="pulse-graph-container"`, following
  `Table`'s `table-container` and `Diagram`'s `diagram-container`. Every existing
  `data-slot` value, the `role="img"`, the passed `aria-label`, `data-lanes` and
  `data-unresolved-relations` are unchanged, so no call site and no test that
  addresses the drawing by slot needs to move. The Component is still a server
  Component with no client code.
  
  `DESIGN.md` records the two rules this applies under **The figure floor** and **The
  ink-avoidance rule**, the latter with the direction clause that the first form of
  the trim was missing, and the geometry both Components now share is one internal
  module rather than a second copy in each.
- Updated dependencies [1a0ba35]
  - @nanisoft/prism-tokens@0.16.0

## 0.15.0

### Minor Changes

- 6dc7bb8: A Block action is a destination or your own control, and a gate now holds it
  
  **Five Blocks shipped a control that could not be acted on, and the previous release
  fixed three of them without the law.** `Hero01`, `Hero02` and `Hero03` each declared
  an action union whose `href`-less arm rendered a bare `Button`, and that release closed
  the arm and then said, in its own changeset, that seven sibling Blocks still had it and
  that "a law held by a type in three Blocks is three types". That was the right
  reasoning and it was also the reason the hole stayed open: the next audit found five
  more Blocks, and one of them had a shape nobody had looked for.
  
  **`About01` and `Showcase01`** declared the same two-arm union as the heroes and
  rendered a `Button` on the arm with no `href`. Each one's JSDoc called it "inert by
  design" and defended that as a Block shipping no behaviour, which is true and is not an
  answer. Both are now a union of two named arms: `AboutLinkAction` /
  `AboutSlotAction` and `ShowcaseLinkAction` / `ShowcaseSlotAction`. `href` is required
  on the link arm; the slot arm carries the caller's own `ReactNode` and forbids `label`,
  `href`, `newTab` and `variant`.
  
  **`PageHeader01` was worse, and its own type said so.** `PageHeaderAction` had **no
  `href` member at all**, so there was nothing to make optional: `{ label: 'Share' }` was
  the only value the type could express and every value rendered a `Button` that
  activated to nothing, at the top of every screen a consumer rendered. It is now the
  same two-arm union. Its `actionsSlot` sibling prop is **gone**, and that is the one
  structural change here: a sibling slot renders before the row's own actions and cannot
  say which position it fills, so a caller who wanted a primary menu trigger at the front
  and a link behind it had to put the link first and accept the order, or pass the trigger
  in `actions` where it was a dead button. As an arm, position and element are the same
  value.
  
  **`Pricing01` was the one no audit had found.** `Plan` carried a required `cta: string`
  and the Block rendered it as a `Button`, so every pricing table in every consumer's
  product shipped a focusable control, announced as a button, that activated to nothing, on
  the card a reader was about to decide on. `cta` is replaced by `action`, a two-arm union,
  and a plan whose control is a checkout trigger is the `slot` arm. The featured plan
  still draws a filled anchor and the rest an outlined one, so the recommendation still
  reads. `pricing-01/index.tsx` also exported the value alone until now, so a consumer
  could not name `Plan` at all; `Plan`, `Pricing01Props` and the three action types are on
  the surface.
  
  **`Plan` now carries a required `id`, which is the second change to one record and was
  deferred from this entry once.** The first version of this changeset recorded the
  observation and the reason for leaving it: *"a second breaking change to a record this
  release already changes, and bundling two migrations into one entry makes both harder to
  read. It is a follow-up, not an oversight."* Both halves of that reasoning have since
  stopped applying, and the second one was never quite true.
  
  The `id` is real. `Pricing01` keyed its cards on `plan.name`, which is the word a reader
  reads on the card, so a monthly and an annual row of the same tier produced a React
  duplicate key and cards the renderer had been told are ambiguous, and a rename in the
  copy was a rename in the key, which loses a caller's saved selection over an edit to a
  sentence. `Careers01` and every other Block in this package key on an `id` and say why;
  `Pricing01` was the last one that did not.
  
  The bundling reason does not survive contact with the release. There is no released
  boundary between the two changes, because both are in this same unreleased body of work,
  so "bundling" describes nothing a reader would ever have to unpick: they upgrade once
  and read one entry either way. And one `Plan` with two migrations in one place is more
  readable than one `Plan` with two migrations in two places, because the second entry has
  to re-establish that it is talking about the same record. It is in this entry for that
  reason and the deferral was the mistake, not the delay.
  
  **`Waitlist01` is the fifth, and it is not a union.** `Waitlist01Referral` declared
  `copyLabel` and `copied`: the accessible name of a copy control and the state to draw on
  it. The Block then rendered `<Button type="button">{copyLabel}</Button>` with **no
  handler**, beside a read-only field holding the code it was labelled as copying. The
  JSDoc described a second weight and a `data-copied` attribute for a control that never
  copied anything. Both props are gone and `copyControl` is a `ReactNode`. Prism will not
  call `navigator.clipboard` on a consumer's behalf and then report a success it cannot
  verify: the permission is the caller's to grant, the secure context is the caller's to
  know about, and a copy can fail. The sentence that says it worked belongs in `status`,
  which is where it already belonged.
  
  **The four Blocks whose union renders nothing on the `href`-less arm were already
  correct, and the audit that named them was wrong.** `Careers01`, `CaseStudies01`,
  `Industries01` and `Services01` each declare an item union whose no-link arm renders **no
  control at all**: the `CtaLink` is inside `isLink ? … : null`. That is the right shape
  for a card, where a link is an addition rather than a required part, and there is nothing
  to repair. `Gallery01` is the same story with a different reason: its tile is a real
  `<button>` with an `onClick` that opens the lightbox, in a `'use client'` Block. Five of
  the nine names in the earlier changeset were false positives, and saying so is part of
  the record: a list of sites is a claim about a tree, and the tree is what settles it.
  
  **`scripts/check-block-controls.mjs` is the gate, and it is green.** The previous release
  declined to write one because it would have failed on five real Blocks, and that was the
  right call at the time. It can be green now, so it exists. It reads `packages/ui/src/blocks`
  and `packages/ui/src/pages` and fails on a rendered `Button` or `CtaLink` that carries
  none of `onClick`, `type="submit"` or `type="reset"`, and no `href`. It deliberately does
  **not** read `apps/site/items`, because the documentation Demo for `Button` renders
  `<Button>Save changes</Button>` with no handler and showing the control is the whole
  point of showing it; the demos are held by the compiler, because a demo passes a Block's
  props and fails to build the moment `AboutAction` stops accepting a dead action. The
  gate's own proof is `scripts/__tests__/block-controls.test.mjs`, which plants each of the
  five shipped shapes as a fixture, because the five Blocks that shipped them have since
  been fixed and a gate whose only evidence is a clean run is a gate nobody has watched
  fail.
  
  Two things the first version of that gate got wrong are recorded because they are the
  kind of defect a clean run hides. It deleted comments rather than blanking them, which
  removed their newlines and printed every finding below the first JSDoc block on the
  wrong line. And it matched a tag's attributes with `<Name([^<>]*)>`, which stops at the
  first `<` or `>` in the attribute text, which in JSX is very often not the end of the tag:
  `onClick={() => step(-1)}` contains `=>`, `disabled={position <= 0}` contains `<=`, and
  `disabled={currentPage >= pageCount}` contains `>=`. Each truncated the attributes before
  the handler two lines further down, so three Blocks with working handlers were reported
  as shipping dead buttons. The tag end is found by brace and paren balance now.
  
  **The bump is `minor` rather than `major`, and the argument is the version line rather
  than the severity.** Five Blocks' public prop types change and two of them (`Plan.cta`
  and `Waitlist01Referral`) do not compile against a value that compiled a release ago.
  That is breaking by any ordinary reading and this entry says so plainly. `major` in this
  repository publishes `1.0.0`, and every release to date has been `minor` on a `0.y.z`
  line where the `y` is already the breaking-equivalent slot; publishing 1.0.0 with this in
  it would assert an API stability guarantee this library has not earned, and it would be
  the first release in the project's history to use the bump at all. The same argument
  carried the hero change and the `Cta01` change at 0.6.0. The break is real and is the
  subject of this entry; the number it lands on is the line's decision.
  
  Migration, per Block:
  
  ```tsx
  // About01, Showcase01, PageHeader01: an action with no href
  // Before
  actions={[{ label: 'Start free' }, { label: 'Docs', href: '/docs' }]}
  // After
  actions={[
    { slot: <NextLink href="/start">Start free</NextLink> },
    { label: 'Docs', href: '/docs' },
  ]
  
  // PageHeader01 only: actionsSlot is gone, and the node moves into the row
  // Before
  <PageHeader01 actions={[{ label: 'New deployment' }]} actionsSlot={<Menu />} />
  // After
  <PageHeader01 actions={[{ slot: <Menu /> }, { label: 'New deployment', href: '/deployments/new' }]} />
  
  // Pricing01: `cta: string` becomes `action`, and the card is keyed on an `id`
  // Before
  plans={[{ name: 'Team', price: '$24', features: [], cta: 'Choose Team' }]}
  // After
  plans={[{ id: 'team', name: 'Team', price: '$24', features: [], action: { label: 'Choose Team', href: '/signup?plan=team' } }]
  
  // Waitlist01: the copy control is the caller's, whole
  // Before
  referral={{ value: CODE, label: 'Your referral code', copyLabel: 'Copy code', copied }}
  // After
  referral={{
    value: CODE,
    label: 'Your referral code',
    copyControl: <Button onClick={() => navigator.clipboard.writeText(CODE)}>Copy code</Button>,
  }}
  ```
  
  Every one of these was a compile error before and is a compile error now, which is the
  point: a consumer upgrading finds a failed build rather than a page that silently renders
  nothing.
  
  **One thing about the `Pricing01` migration is separate from the rest of it.** Every other
  line above changed a member a consumer had to add. The `id` also changes what a consumer
  has to add to the same object, so a plan that compiles after this release and renders two
  cards correctly is a plan that passed an `id`. Nothing here needs a second entry, and the
  observation that started this is in the entry above rather than at the end of this one.
- 6dc7bb8: A disclosure opens at the step the motion scale gives it, and the rail says why it is still a width
  
  `DESIGN.md` has said for a while that `duration-slow` is "transform or layout
  state such as a disclosure". Three disclosures animated a height or a width at
  `duration-base`, which is 160ms against the 280ms the scale assigns them, and both
  chevrons rotated at `base` beside a panel that now takes longer than the icon does.
  
  **`AccordionContent`, `CollapsibleContent` and `Sidebar` are on `duration-slow`,
  and so are the two chevrons.** A chevron and the panel it opens are one motion, and
  a 160ms icon against a 280ms panel is two events where the reader is watching one.
  
  **`Progress` stays at `duration-base` and this is the one exception the scale has.**
  A disclosure is a spatial transition that happens once, on a reader's click, and
  280ms is what makes it read as opening. A progress indicator's value changes on
  every tick of a running job, often several times a second, and the reader did not
  cause it: at 280ms the bar lags the work it is reporting. It is the same
  distinction the two laws of motion draw, applied inside the feedback scale. An
  answer wants the long end of the band; a reading wants the middle of it.
  
  **`Sidebar`'s rail still animates `width`, and it is a named exception rather than
  an unexplained gap.** `Progress` and `RangeField` both express their value as a
  `scaleX` about the inline start, and a rail cannot: it carries a mark, a list of
  items with a 16px icon, each item's label and a trailing count, and a `scaleX`
  scales every one of them into ovals, condensed labels and unreadable numbers. The
  decisive part is that a transform cannot reflow text. At `scaleX(0.25)` the labels
  are still laid out for a 16rem column, so the rail's contents would never reflow
  into the 4rem column they are supposed to occupy, and the only property that does
  that is the one being animated.
  
  The cost is stated rather than argued away: it is a main-thread layout pass, once
  per reader's click, over one element with a small subtree. That is a different
  order of cost from a bar that advances on every frame of a running job, which is
  why the two were not the same decision.
  
  `DESIGN.md`'s motion section records all of it, so the table and the call sites no
  longer disagree.
- 6dc7bb8: A form-level error marks the field it is about, not every field
  
  `AuthForm01` set `aria-invalid` on every field whenever a form-level `error` existed,
  so a reader tabbing through a sign-in card heard "invalid" on a correctly filled
  email address because the password was wrong. A form-level message is usually not
  about a control at all: bad credentials, a locked account and a rate limit are three
  things no field is wrong about, and the first thing a screen reader says about each
  field is the state, so a reader told two correct answers are wrong stops trusting the
  rest of the form.
  
  `AuthFormField` gains `errorId`. The Block marks the field whose `id` the caller
  names there and no other, and a caller with nothing to name leaves every field
  unmarked, which is the honest state: the message is still drawn in an `Alert`, which
  is announced when it enters, and WCAG 3.3.1 is answered by the message rather than by
  a mark on a control that is not the problem. Omitting `errorId` on every field is now
  the way to say "this is about the submission", and the JSDoc says so.
  
  **A field's description was drawn and never announced.** The `FieldDescription`
  carried no id and the input carried no `aria-describedby`, so a hint about a format
  or a constraint was on the page for a sighted reader alone. The id is derived from
  the field's own `id`, which is already the one stable caller-owned string on the
  field, so the reference costs a template and cannot collide. `login-01` and
  `signup-01` already wired the pair; this was the Block that had not.
  
  **`SettingsNotifications01` had the same unlinked description.** Each event's
  `FieldDescription` was drawn under the control's visible label and referred to by
  nothing, while the section note was referred to by every read-only switch. The one
  `aria-describedby` now carries both: the event's own description and, on a read-only
  control, the note that says why it will not move. A reader who meets one without the
  other has to work out which half they are missing.
  
  Two notes for a caller. `AuthForm01` renders no `aria-invalid` on any field unless a
  field names itself, so a form that relied on every field being marked has to name the
  one that is. And `SettingsNotifications01` writes the joined pair as a template rather
  than through a `join`, which is the same reason `MultiCombobox` does: a bare
  separator literal is a string the copy gate reads as a space somebody typed.
  
  No prop is removed and no import breaks.
- 97d9b99: A heading's size follows its level, so a page `h1` and its section titles are no longer one size
  
  **If you composed a page from Blocks, every section title on it just got smaller.**
  An `h2` section title moves from 1.875rem to 1.5rem, and above `sm` from 2.25rem to
  1.875rem. A page `h1` is unchanged at 1.875rem, and 2.25rem above `sm`. Nothing
  about the props you pass changes, and nothing about the outline changes: the same
  `headingLevel` you already pass now decides the size as well as the tag.
  
  `DESIGN.md` gave Display two roles at once, "section titles, the CTA banner
  heading, and every page `h1`", and `SectionHeading` implemented that literally by
  writing one class string for all six levels. So an `h1` and an `h2` came out
  byte-identical, and a landing page of a hero plus six Blocks showed one `h1` and
  six section titles at 36 pixels, with no hierarchy between what the page claims
  and what it elaborates. The level was already on every Block as `headingLevel`
  and `childLevel()` already existed to carry it down a level, so the document
  decided where each heading sits in the outline and the visual size simply never
  followed it.
  
  **The table, and where it stops.**
  
  | level | step | value | above `sm` |
  | --- | --- | --- | --- |
  | `h1` | `text-3xl` | 1.875rem | 2.25rem |
  | `h2` | `text-2xl` | 1.5rem | 1.875rem |
  | `h3` | `text-xl` | 1.25rem | 1.5rem |
  | `h4` | `text-lg` | 1.125rem | 1.25rem |
  | `h5` | `text-lg` | 1.125rem | 1.25rem |
  | `h6` | `text-lg` | 1.125rem | 1.25rem |
  
  It is the authored scale walked down one step per level, and it floors at `h4`.
  `lg` is the deepest authored step that is not smaller than Body, which is 400 at
  1.125rem, so a heading one step further down would render smaller than the copy it
  introduces and read as a caption. `h5` and `h6` hold at that step rather than
  wrapping, which is the same trade `childLevel()` makes when it clamps at `h6`. A
  heading at the floor is still a heading: it keeps `font-semibold`,
  `tracking-tight` and `text-balance` at every step, so weight and tracking tell it
  apart from body copy where size no longer can.
  
  **Nothing goes above `4xl`, and no scale changed.** The step above Display does
  not exist and this does not invent one, so `DESIGN.md`'s ceiling holds untouched
  and `@nanisoft/prism-tokens` is unchanged. `h1` is Display because that is the
  role the document gives it, and `h2` is the step below.
  
  **No new prop.** The alternative was a `size` on `SectionHeading` and on every
  Block that renders one, which widens the public surface across more than a
  hundred call sites for a decision the surrounding document has already made by
  choosing a level. You get the hierarchy by passing the level you were already
  passing, and a Block moved from an `h2` section into an `h3` one carries its size
  with it, which is what `headingLevel` was introduced to do. Nothing about the
  no-override-path rule changes: a consumer who wanted Display for their thesis
  still has it, at `h1`.
  
  **`Cta01` follows its level too, and this is the one Block outside
  `SectionHeading`.** It draws a centred title on a filled primary panel with
  nothing under it, so the muted description colour and `gap-4` are wrong there and
  it resolves its own heading element. It was carrying the same hardcoded size, so
  fixing the Component and not it would have left a closing banner one step above
  every other section title on the page and level with the page's own `h1`. Its
  banner moves with everything else: an `h2` closing banner is 1.5rem, and at `h1`
  it is 1.875rem.
  
  **The blast radius, measured rather than guessed.** 132 `SectionHeading` render
  sites across 115 files resolve to this table. 6 are at `h1` and are unchanged.
  125 are at `h2` and each moves from `text-3xl sm:text-4xl` to
  `text-2xl sm:text-3xl`. 1 is at `h3` and moves to `text-xl sm:text-2xl`. That is
  the whole change, and it is deliberately not softened: a documentation site
  whose own prose hierarchy shifts is a visible change, and the point of the fix is
  that the shift is the hierarchy coming back.
  
  **A gate now holds the table, and proof it fires.**
  `scripts/check-heading-scale.mjs` reads the table out of `section.tsx`, judges
  every step in it against the `text` group in the token source rather than a list
  beside the gate, and holds it against the markdown table the Component's own
  JSDoc states, which is the documentation source the declaration build preserves
  and the corpus reads. It fails on a level with no size, on a step the token source
  does not author, on `h1` and `h2` sharing one step, on a step-down table that
  rises, on a level deeper than the page heading rendering above it, on a floor below
  Body, on the heading losing its weight, tracking or balance, on the JSDoc and the
  code disagreeing, and on `DESIGN.md` giving Display the section title as well as
  the `h1`. `scripts/__tests__/heading-scale.test.mjs` stages each of those against
  a tree the gate reads, including the table the Component actually shipped before
  this change, and asserts the gate is red on it.
- 6dc7bb8: A hero action is a destination or your own control, and never an inert button
  
  `Hero01`, `Hero02` and `Hero03` accepted an action of `{ label }` with no
  destination, and each Block rendered that as a bare `Button`. Every one of those is
  a focusable control, announced as a button, that activates to nothing, and it sat
  where a reader looks first: the primary call to action of a marketing hero, in
  three published Blocks, so every consumer of any of them shipped a dead button
  where the most important action should have been. Each Block's JSDoc called the
  button "inert by design" and defended that as a Block shipping no behaviour, which
  is true and is not an answer. A Block that ships no behaviour cannot make a control
  work, so it should not render a control at all.
  
  **The defect was in the type, not in the render, so the fix is a type.** The
  rendering half had already been repaired once: `CtaLink` renders a native anchor
  and `Cta01` requires `href`, which is why the three heroes, predating both, kept
  the old shape. What survived was the third arm, and it could only be closed by
  removing it.
  
  `HeroAction`, `Hero02Action` and `Hero03Action` are now a union of two named arms
  rather than one shape with an optional `href`:
  
  - `HeroLinkAction` (and its two siblings) **requires** `href`, so a value that is
    sometimes a string and sometimes `undefined` is a compile error rather than a
    control that navigates on the renders where the address happens to be there.
    `slot` is forbidden on this arm.
  - `HeroSlotAction` (and its two siblings) **carries `slot`**, the caller's own
    control, and forbids `label`, `href`, `newTab` and `variant`. It exists because
    a server Component cannot receive an `onClick`, so the honest form of "this does
    something" in a composed section is a node the caller renders. This is
    `Cta01`'s `actionSlot` moved inside the row, because a hero carries an ordered
    list of up to two actions and a sibling prop cannot say which position it fills.
    `check-block-imports.mjs` already holds that a `ReactNode` slot is how a consumer
    injects an interactive child without the Block owning any state.
  
  The Block places a slot and adds no class to it, because a class it adds to a node
  it does not render is a style the caller cannot see and cannot remove, and this
  package has no override path.
  
  **Nothing else moved.** The anchor is the element the link arm always produced, at
  the same size and the same variant, and the positional default variant still
  follows the position: the first action in the row is filled and the rest are
  outlined, whether the first one is an anchor or a caller's control. The forward
  arrow still marks the row's one primary destination and now, with every action
  Prism renders being a link, the position is the whole of the test. A `slot` at the
  front of the row wears no arrow, because the control the caller drew owns its own
  marks. Each Block is still a server Component.
  
  **The bump is `minor` rather than `major`, and the argument is the version line
  rather than the severity.** `{ label: 'Coming soon' }` compiled a release ago and
  does not now, which is breaking by any ordinary reading, and this entry says so
  plainly. `major` in this repository publishes `1.0.0`, and every release to date
  has been `minor` on a `0.y.z` line where the `y` is already the breaking-equivalent
  slot. Publishing 1.0.0 with this change in it would assert an API stability
  guarantee this library has not earned, and it would be the first release in the
  project's history to use the bump at all. The same argument carried the `Cta01`
  change at 0.6.0. The break is real and is the subject of this entry; the number it
  lands on is the line's decision and the line is pre-1.0.
  
  Migration: every action in a hero now carries either a destination or your own
  control. Where you passed a label alone and meant a link, give it the `href` it
  was always declared with. Where you meant a control that is not a link, a router's
  own `Link`, a submit button or a menu trigger, move it into `slot` as the element
  itself rather than as a label:
  
  ```tsx
  // Before
  actions={[{ label: 'Start free' }, { label: 'Sign in', href: '/sign-in' }]}
  
  // After
  actions={[
    { slot: <NextLink href="/start">Start free</NextLink> },
    { label: 'Sign in', href: '/sign-in' },
  ]}
  ```
  
  Both mistakes are now compile errors, which is the point: a consumer upgrading
  finds a failed build rather than a site that silently renders nothing.
  
  **The same arm was still in seven sibling Blocks when this was written, and
  `a-block-action-is-a-destination-or-your-own-control.md` closes them.** The audit
  behind this entry named `About01`, `Careers01`, `CaseStudies01`, `Gallery01`,
  `Industries01`, `Services01` and `Showcase01` as carrying the same two-arm union with
  a rendered `Button` on the arm that has no `href`, and `PageHeader01` as rendering
  its declared `actions` as buttons with no destination at all. **Five of those nine
  were correct and four were defective, and the later entry records which is which**:
  `About01` and `Showcase01` had the union, `PageHeader01` was worse and had no
  destination member at all, and `Pricing01` and `Waitlist01` were not on the list at
  all. `Careers01`, `CaseStudies01`, `Industries01` and `Services01` render **nothing**
  on their `href`-less arm, which is the right shape for a card, and `Gallery01`'s tile
  is a real button with an `onClick` in a client Block.
  
  This entry stands as the record of the heroes. The shape every Block now takes is the
  one adopted here, and `scripts/check-block-controls.mjs` is what holds it: the earlier
  reasoning in this paragraph, that "a law held by a type in three Blocks is three
  types", was right about the risk and wrong about the remedy, and the remedy is a gate
  rather than a shared type.
- 6dc7bb8: A popup that matched nothing is still an open popup, and its message is not an option
  
  Four Components said "collapsed" while a popup was on the page, and two of them put
  the sentence saying so inside the listbox.
  
  `aria-expanded` was reading "are there results" rather than "is the popup displayed",
  and the two came apart in exactly the state a search field exists to render: a query
  that matched nothing. `CommandPalette` and `Combobox` both drew a bordered panel
  carrying the caller's empty sentence and told the field there was nothing to reach.
  `aria-expanded` is now the open state in all four, because that is what the
  attribute is for and because closing on a non-match tells the reader their keystroke
  broke the control, which `Combobox` already argued in prose.
  
  `aria-controls` pointed at a listbox that was not rendered. `Combobox`,
  `MultiCombobox` and `CreatableCombobox` omit the listbox entirely when nothing
  matched and left the reference written anyway, so the field pointed at an id nothing
  carried. **It now points at the popup rather than at the listbox inside it**, which
  is the decision the existing axe run forced and the right one on its own terms:
  `aria-controls` is a required attribute on an expanded `combobox`, so a field that is
  expanded and carries no reference is itself a violation, and the panel is what the
  field opened either way. `CommandPalette` points at the palette itself for the same
  reason. All four write the reference only while the popup is displayed, so a closed
  field carries none.
  
  **A listbox owns `option` and `group` and nothing else.** `CommandPalette` drew its
  no-results `<p>` inside the listbox and its group headings in a bare `<div>`, so the
  message was a row the index counted and no reader could choose, and the rows under a
  heading could not say what they belonged to. `CreatableCombobox` drew its
  `<p role="status">` in the same place. In all three the empty state is now a sibling
  of the listbox rather than a child of it, which is the arrangement `Combobox` and
  `MultiCombobox` already shared, and each group wrapper is a `group` named by the
  heading already drawn above it through `aria-labelledby`.
  
  `CommandPalette` gains two things to know about: the two branches carry the same box,
  so the panel does not change size or position when the last result is filtered out,
  and its listbox now appears only when there is something in it, so a caller selecting
  `[data-slot="command-palette-list"]` finds nothing in the empty state. The empty
  state carries `data-slot="command-palette-empty-state"` on its box and the message
  keeps `data-slot="command-palette-empty"`.
  
  No prop changes and no import breaks.
- 6dc7bb8: `Prose` gives a table a scroll container, and the two search fields stop zooming an iPhone
  
  Four defects, three of them narrow-viewport, one of them about a reader's own
  settings. A consumer sees all four.
  
  **A table in a Prose widened the page instead of scrolling.** The Component's
  JSDoc has always listed tables among the content it accepts, and the code fence
  beside them has always scrolled, but the table itself could not: `overflow`
  applies to block containers, and a `display: table` element is not one. A table
  box cannot be a scroll container, so a four-column table in a Markdown document
  pushed the whole page sideways rather than offering a scrollbar.
  
  A `<table>` passed straight to a Prose now gets `display: block`, which is what
  makes it a block container, and the same `overflow-x: auto` the code fence has.
  The grid inside now sizes to its content up to the measure rather than stretching
  to fill it, which is the trade the technique always carries and is the one worth
  knowing about before you rely on it. Collapsed borders are unaffected: the row
  groups are wrapped in an anonymous table box that still inherits
  `border-collapse`.
  
  The treatment is a child selector rather than a descendant one, on purpose. A
  descendant selector would reach a `Table` you have already put in a scroll
  container of your own and set `display: block` on the table inside it, which
  moves the caption off being a caption and stops the grid filling its wrapper. A
  table you have wrapped in your own element is left alone as it was; give that
  element `overflow-x-auto` and it is what scrolls. For a table whose markup you
  control, `Table` remains the right answer.
  
  **`SearchDialog` and `CommandPalette` zoomed the page on focus.** Both drew their
  search field at 14 pixels. iOS Safari zooms the viewport on a focused input whose
  font size is under 16 pixels and does not zoom back out, so a reader who opened
  either surface on a phone was left on a magnified page with no way off it. Both
  now carry the `text-base` then `md:text-sm` pair that `Input`, `Textarea`,
  `Combobox`, `Form` and `NumberField` already carried, which is the same 16 pixels
  at a phone's width and the same 14 everywhere else.
  
  **The bump is `minor` rather than `patch`.** A table in a Prose renders
  differently: a narrow one no longer stretches to the measure. That is a visible
  change to a published Component rather than a fix nobody notices, and a site that
  was relying on a prose table filling its column is the one thing that needs to
  look at it.
- 6dc7bb8: A tree is one Tab stop, and no node claims to collapse
  
  `Tree` documented a mechanism it did not have and shipped a state it could not
  honour. Its JSDoc said "a tree is one Tab stop, and the arrow keys move inside it.
  That is the ARIA pattern" and then described the roving tabindex that makes it true,
  and no `tabIndex` appeared anywhere in the file: a forty-node rail was forty Tab
  stops. A comment in the same file argued the other way, and it was wrong on its own
  terms, because it deferred the keyboard model to "a caller's own keyboard model" in a
  Component that does not forward `onKeyDown` and therefore has no caller's model to
  defer to.
  
  The roving tabindex is now implemented, in the shape `ToggleGroup` already uses: the
  stop is an address rather than an index, so a caller who reorders or removes nodes
  does not strand the reader; it lands on the current address when the tree has one and
  on the first destination otherwise; and it follows the reader once the arrows move
  it, so Tab away and back returns them to where they were. The fallback and the
  current address are not two answers: a `currentHref` naming another page is ordinary,
  and reading either rule alone would give the tree two tab stops.
  
  **Nothing collapses, so nothing claims to.** Every group with children carried
  `aria-expanded="true"`, hard-coded, which promises a second press that folds nothing
  away. A node that cannot expand omits the attribute, and `aria-level` is what places
  a node in the tree for a reader who wants that instead.
  
  **Two regions announced their bare role name.** `SelectionToolbar` drew the words
  "3 selected" in its leading label and pointed at nothing, so a reader tabbing onto
  the row heard "toolbar" and no more; it is now named by `aria-labelledby` on the
  label, which works for the `ReactNode` label the count requires and cannot drift from
  the words on screen. `ToggleGroup` declared `aria-label` optional while its own JSDoc
  said the prop was required, so TypeScript enforced nothing and a group shipped
  unnamed in both of its roles. See the separate entry for the type change.
  
  To know before you style against it: `Tree` now writes a `tabindex` on every
  destination, so a page with two trees has two Tab stops where it had one per node.
- 6dc7bb8: `Button` is `type="button"`, the carousel leaves the caret keys, and a number field takes one
  
  **`Button` defaults `type` to `"button"`.** A `<button>` with no `type` is a submit
  button as far as the HTML is concerned, so the default was that every Prism `Button`
  a consumer placed in their own form submitted it: a Cancel, a Close, a second step of
  a wizard, anything that was not the one control that should. The failure is silent
  and it costs data, which is why the default is stated on the Component rather than
  left to the HTML.
  
  Nothing in this repository changed, and that is worth saying with the evidence rather
  than as an assurance: every `<form>` in `packages/ui` and `apps/site` already states
  its submit button's `type`, which is why no call site moved. The one behaviour change
  is for a consumer who relied on the old default, and the migration is one token:
  
  ```tsx
  // a control that used to submit by default
  <Button>Save</Button>
  
  // now
  <Button type="submit">Save</Button>
  ```
  
  The trade is deliberate. A submit button is a decision someone makes about a form and
  this Component cannot see the form, so making the destructive default the safe one
  and the deliberate act the explicit one is the only arrangement where the mistake is
  the one you have to write on purpose. `ToggleGroupItem`, `MultiCombobox` and
  `SelectionToolbar` already wrote `type="button"` by hand for the same reason.
  
  **`Carousel` answered the arrow keys for whatever was inside a slide.** The key
  handler sits on the region, so every key that bubbled out of a slide reached it, and a
  slide is the caller's slot: it can hold a field, a number field, a `select` or an
  editable region, and in all four Left, Right, Home and End belong to the value. The
  Component was calling `preventDefault()` on them unconditionally, so a reader typing
  a caption moved the carousel instead. It now answers a key only when nothing inside
  is using it, which is the discipline `ResizableHandle` applies to the same keys on
  the other axis. A reader arriving on the carousel or on one of its own controls is
  unaffected.
  
  **`NumberField` documented a route to the unit that its props did not carry.** The
  drawn unit is `aria-hidden`, on the reasoning that a screen reader already says the
  unit when the caller puts it in the field's description, and there was no
  `aria-describedby` on the props to put it in, so a value of 1,250 was announced as
  1,250. The prop is there now and is forwarded to the input. The unit stays hidden: a
  reference already says it once, and two announcements of the same word is one too
  many. The unit belongs in the description and not in the accessible name, because
  `aria-label` is optional, so a field with a real `<label>` has no name to put it in,
  and a name reading "Parcel weight, kg" against a visible label reading "Parcel
  weight" is what WCAG 2.5.3 forbids and what voice control cannot activate.
  
  `aria-describedby` is an addition, so nothing breaks. `Button` and `Carousel` change
  behaviour, which is why they are here rather than described as a patch.
- 6dc7bb8: Coarse-pointer controls take the 44px floor, and the focus gate reads the whole package
  
  Thirteen controls were drawing targets between 16 and 36 pixels with nothing done
  about it on touch input, so a consumer composing the bare primitive shipped a
  target that fails WCAG 2.2 SC 2.5.8 and falls short of this package's own 44px
  standard. All of them are fixed, and **the desktop metrics are untouched**: a mouse
  and a trackpad see exactly what they saw before, and every change is inside
  `@media (pointer: coarse)`.
  
  `Checkbox`, `RadioGroupItem`, `Calendar`'s day cells and paging controls,
  `Dialog`'s trigger and close control, and `SearchDialog`'s close control grow to
  44 by 44. `Slider`'s and `RangeField`'s thumbs, `Switch`, and `DatePicker`'s clear
  control take a transparent 44 by 44 band around the control instead, because
  growing them would draw something the design does not have: a 44px ball on a six
  pixel rail, a switch that is not a switch. The band is a pseudo-element, so the
  box the value is computed from is the box you see.
  
  **`NumberField` turns its two steppers side by side on a coarse pointer.** This is
  the one place the floor changes an arrangement rather than a size. Two 44px targets
  stacked in the split column need an 88px field, and two 44px bands on two 18px rows
  overlap so much that the lower stepper takes the boundary between them, so a press
  aimed at increment would step down.
  
  **`Calendar` now matches `MiniCalendar` on the same controls.** The identical
  control in one package at two target sizes is the defect, not the 32px.
  
  Three things to know before you style against these:
  
  - A `Calendar` on a phone is six rows of 44px rather than six of 36px, so the panel
    is taller. It is the densest control in the package and the one a finger is least
    able to aim at.
  - `Checkbox` and `RadioGroupItem` draw a 44px bordered box on touch input, and the
    row, column or field around them grows to hold it. That is the price
    `tag-group.tsx` already records for its chips.
  - On a `Slider` and a `RangeField`, a press inside a thumb's band drags the thumb
    from where it was rather than jumping the value to where you pressed. The arrow
    keys and the range input behind the track still reach every value. Two bounds
    closer together than the band is wide are dragged by the one used last until Tab
    moves to the other, so give a range a `minGap` a finger can pinch apart.
  
  `DESIGN.md` states both patterns and the three conditions that decide between them.
  
  **The focus-indicator gate read 132 of the package's 400 source files.** It read
  `components/ui` and nothing else, so it saw no Block, no Page, neither `live`
  surface and no provider, and it skipped any file whose JSDoc made no keyboard claim
  before reading a single class string in it. It now reads `components`, `blocks`,
  `pages`, `live` and `provider`, recursively, and judges every class string in the
  scope. It does not read `apps/site`: that is another package with its own `check`
  chain.
  
  **Its exclusion for menu and listbox options was a suffix match, and is now a
  roster.** `/(?:-item|-sub-trigger)$/` is a statement about spelling rather than
  about menus, and over the Blocks it swallowed `radio-group-item`,
  `toggle-group-item`, `accordion-item`, `breadcrumb-item`, `tree-item` and about
  thirty more, every one of which is an ordinary focusable control.
  
  **Two scanning defects are fixed, and both were making the gate report green over
  a file it had not read.** A block comment inside a `cn()` call held an apostrophe,
  which the scanner read as an opening quote and which hid every class after it; and
  a module-level `const` was sliced to the end of its file rather than to the end of
  its value, so a menu item read as carrying a full-strength ring that belonged to a
  component further down the same module. Both are proved by fixtures that fail
  without the fix. The shipped tree has no genuine findings; a planted one fires in a
  Block and in a file whose JSDoc makes no claim, which is the negative control that
  makes the clean run mean something.
  
  **The bump is `minor` rather than `patch`.** No prop, import or rendered element
  changes, and no desktop metric changes, so nothing breaks a call site. It is
  `minor` because thirteen controls now measure differently on a coarse pointer, and a
  consumer who styles any of them has to know that: a `Calendar` panel is taller, a
  `Checkbox` box and a `RadioGroup` column are bigger, and a `NumberField` lays its
  steppers out differently. That is a visible metric change on the platform most of
  these controls are used on, and describing it as a patch would describe something
  nobody sees.
- 6dc7bb8: `DocsShell` lays out three columns from `lg` rather than two
  
  The documentation frame's third track named a screen the emitted theme closes, so
  the class compiled to nothing and the contents rail fell into an implicit `auto`
  track: two columns at every width from 1024 pixels, with the article column about
  340 pixels wide at 1024, on this site and in all four consumers. The rail is
  15rem, the document takes the rest, and the contents rail is 13rem, all from `lg`,
  which is where both rails already appeared. No prop, import or rendered element
  changes, and the third track still exists only when you pass `toc`.
  
  **`check-breakpoint-variants.mjs` is new, and it is a gate rather than a fix.** It
  reads every responsive variant out of the class strings in the component package
  and the site and compares it to the screens the token package emits, read from
  `layout.tokens.json` and from the build that closes `xl` and `2xl`. A class
  written against a screen the theme does not have is now a finding with a file and
  a line, and every other gate was green through the one above because each of them
  held the value rather than the class.
- 6dc7bb8: Nineteen Blocks name their table, and the name is the heading they already draw
  
  A `<table>` is named by a caption, an `aria-label` or an `aria-labelledby`, and by
  nothing else. A heading that happens to sit above it does not name it: no assistive
  technology derives a table's accessible name from a neighbouring heading. Nineteen
  Blocks drew a real `<table>` under a caller-owned `SectionHeading` and gave the table
  no name at all, so a reader listing the tables on a page found nineteen anonymous
  entries while every element around them was named. `Table`'s own JSDoc asks for one
  of the three.
  
  A Block cannot compose the words itself, so each one takes the name from the heading
  it already draws, by reference. `SectionHeading` gains an optional `id` for the
  handle; a generated id would be no handle at all, since nothing could be written
  down to point at it. No new prop on any Block, no string shipped, and no caption
  drawn: a visible line repeating the heading is noise, and a reference cannot drift
  from the heading it names.
  
  **Three of them write the reference only while the heading is drawn.** `Compare01`,
  `PricingCompare01`, `RateCard01` and `DataTable01` render their heading only when the
  caller passed a `title`, so an unconditional reference would point at an element that
  is not on the page, which is the defect this same release removed from
  `CommandPalette`'s listbox. In the one state where a caller passed no title the table
  is therefore unnamed, which is the honest trade and the caller's own choice: the
  alternative is a reference to nothing.
  
  `DataTable01` also has a `caption` prop, and where a caller passes one the caption
  wins, because a reference outranks a `<caption>` in the accessible name algorithm.
  Writing both would quietly make the heading the name and the caller's own words the
  thing only read on request. `Gantt01` already captioned its table and is unchanged.
  
  The rule is held by a test rather than a gate, and the reason is in that test's
  header: whether a table is named is a runtime property, because the reference has to
  resolve in every state a caller can reach. A source scan would only prove the
  attribute is written, and this repository does not accept a report-only gate.
  
  No import breaks and no prop is removed.
- 6dc7bb8: `OverflowActions` and `ResizableHandle` read layout when it can have changed
  
  Neither Component's rendered output changes for a caller who composes them the way
  their own documentation says. What changes is how often each of them asks the browser
  to settle layout, and a table of rows or a page of dragged panes pays that on the main
  thread in the middle of a reader's work.
  
  `OverflowActions` measured itself after every render of every row, reading the row's
  own box, the cap and every drawn action, and writing the answer back as state. **A
  pass now runs on mount, when the actions' ids or their labels change, when `className`
  changes, when the row's own box changes, and when the page's fonts have finished
  loading.** Passing a fresh `actions` array on every render now costs nothing, which is
  the ordinary case in a table cell under a filter box. **The fonts are in the list
  because a self-hosted face swaps in after the first paint and changes the width of
  every drawn action without changing the row's width**, so nothing else reported it, and
  a row measured in the fallback face was a row whose widths were never true of the page
  the reader was looking at.
  
  `ResizableHandle` read the group's box on every `pointermove`, immediately after the
  frame before had written the new position and therefore written new styles: one forced
  synchronous layout per frame of every drag. **The box is read once at `pointerdown`,
  and every frame after that is arithmetic.** A drag measures from the press rather than
  from the divider's own box, which is what a divider a pixel wide and a reader takes
  hold of wherever their pointer lands requires, and it did that before.
  
  Two cases are pinned rather than handled, and both are written down in the JSDoc and
  the site page:
  
  - A group resized by something else part way through a drag finishes that drag against
    the travel it started with. A caller who needs a drag that follows a changing group
    ends that drag and starts it again.
  - `OverflowActions` cannot see a change that leaves both the row's box and its drawn
    content exactly as they were: an ancestor's font size changing, or an action's mark
    swapped for a different-width one while that action is drawn. Both used to be
    corrected by the row's next render and neither is now.
  
  The bump is `minor` because those two are behaviour a consumer can observe, even though
  no prop, import or rendered element changes.
- 6dc7bb8: There is one container namespace, and `max-w-6xl` no longer resolves
  
  **If you wrote `max-w-6xl`, `max-w-2xl`, `max-w-xl`, `max-w-lg`, `max-w-md`,
  `max-w-sm` or `max-w-5xl` against this package, that class now produces no rule at
  all.** Nothing errors and nothing warns: the element simply loses its cap and lays
  out at whatever its parent gives it. Grep your own repository for `max-w-` before
  you upgrade. The replacements are in the list below and every one of them resolves.
  
  The reason is the defect this release ends. `@nanisoft/prism-tokens` authors three
  container widths and Tailwind ships thirteen of its own, and until now both shipped
  in the same stylesheet. Three of Tailwind's were numerically identical to three of
  ours: its largest at 72rem beside `--container-page`, its fifth at 42rem beside
  `--container-measure`, its fourth at 36rem beside `--container-measure-narrow`.
  Nothing rendered differently, so nothing failed and every gate was green. What it
  cost was that one width had two names, and the first retune of an authored token
  would have moved every surface reaching it by one spelling and left every surface
  reaching it by the other exactly where it was. `Section`, `SiteHeader`,
  `SiteFooter`, `ChartCard01`, `DocsShell` and `QuickView01` all used the Tailwind
  spelling of the page column; `Cta01` and `SectionHeading` used the Tailwind
  spellings of the two measures.
  
  The token build now closes the whole namespace, with
  `--container-*: initial` ahead of the authored entries rather than a list of the
  seven steps that happened to be emitted. A wildcard is the load-bearing word: the
  thirteen names it retires are `3xs 2xs xs sm md lg xl 2xl 3xl 4xl 5xl 6xl 7xl`,
  and a list would have been a second list to keep in step with a dependency's
  default theme, which is the event the line exists to survive. Order matters and is
  asserted: Tailwind resolves a theme in source order, and the same declaration
  written after the authored entries clears all eight of ours and ships no container
  at all.
  
  **What to write instead**
  
  | You wrote | Write | Value |
  | --- | --- | --- |
  | `max-w-6xl` | `max-w-page` | 72rem |
  | `max-w-2xl` | `max-w-measure` | 42rem |
  | `max-w-xl` | `max-w-measure-narrow` | 36rem |
  | `max-w-md` on a dialog or an alert | `max-w-overlay-dialog` | 28rem |
  | `max-w-lg` on a form dialog | `max-w-overlay-form` | 32rem |
  | `max-w-xl` on a command palette or a search | `max-w-overlay-palette` | 36rem |
  | `max-w-sm` on a side sheet or a drawer | `max-w-overlay-panel` | 24rem |
  | `max-w-5xl` on a lightbox | `max-w-overlay-media` | 64rem |
  
  **An overlay's width is a property of the kind of surface it is, not of the page
  grid underneath it**, and that is why the five overlay widths are authored rather
  than carried on a Tailwind name. A retune of the reading measure must not move a
  dialog and a retune of the page column must not move either, so the two families
  are named apart inside the one container group. They share a group because
  Tailwind 4's `max-w-*` resolves `--spacing-*` and `--container-*` and nothing
  else, so a maximum width that is to be a token has to live in one of those two
  namespaces or it is a value written in a Component. `overlay-palette` and
  `measure-narrow` are both 36rem; that is two measurements that happen to agree and
  not one measurement with two names, and the token source says so and the emitted
  contract holds it to saying so.
  
  **Nothing is supposed to change where you can see it.** Every migration above
  preserves the exact rendered width, so a page that only consumed this stylesheet
  looks the same before and after. What changes is the next retune: it now moves one
  surface rather than half of them.
  
  **A width that was arithmetic on the spacing base is left alone, deliberately.**
  `max-w-96`, `max-w-72`, `max-w-64`, `max-w-32` and `max-w-20` resolve to
  `calc(var(--spacing) * N)` and never touched the container namespace at all. They
  are how a chart's axis band, a token table's column and a documentation frame are
  sized, where nobody took a decision and naming one would invent it. They stay.
  
  **Two gates now hold this down, because the question has two sides.**
  `scripts/check-elevation-layout.mjs` reads every `w-*` and `max-w-*` name out of
  the class strings and holds it to the container group read out of the token source,
  so a width nobody authored is a finding with a file and a line; it reads
  `apps/site/items` as well as `apps/site/src` and `packages/ui/src`, because that is
  where the documentation Demos live and where the site's own build scans.
  `packages/ui/scripts/check-container-namespace.mjs` reads the built stylesheet and
  holds the artefact: that the theme block declares exactly the authored containers,
  that none of Tailwind's thirteen steps is declared or read, that the close is
  written ahead of the entries rather than after them, and that every container width
  this package writes is emitted as a utility reading its own variable. It reads the
  step list out of the installed `tailwindcss/theme.css` rather than restating it, so
  a dependency that adds a step is covered without an edit. Tailwind's extractor
  reads this package's comments as well as its code, so a retired class name written
  down in a JSDoc block used to emit a utility; there is now a rule about that too.
  
  **The bump is `minor` rather than `major`, and the argument is the version line
  rather than the severity.** A class a consumer wrote stops producing a rule with no
  error, which is breaking by any ordinary reading, and this entry says so plainly.
  `major` in this repository publishes `1.0.0`, and every release to date has been
  `minor` on a `0.y.z` line where the `y` is already the breaking-equivalent slot.
  Publishing 1.0.0 with this change in it would assert an API stability guarantee
  this library has not earned, and it would be the first release in the project's
  history to use the bump at all. The break is real and is the subject of this
  entry; the number it lands on is the line's decision and the line is pre-1.0.
  
  **One collateral repair on the documentation site, recorded here because it is
  why `globals.css` moved.** The site's own build and this package's meet in one
  `utilities` layer, and this package emits a bare `.grid-cols-6` as the base of the
  `lg:` variant four of its Blocks use. That bare rule landed after the site's
  `sm:grid-cols-11`, so every colour ramp on the Foundations page was drawing six
  columns at every width above 640 against a comment beside the class saying
  eleven. Whether `check-utility-cascade.mjs` saw it depended on which order two
  content-hashed CSS chunks sorted in, which this change perturbed and which nothing
  about the tree controls. Neither side is wrong, so the site's variant is restated
  in the `site-variants` layer that already exists for six other collisions. The
  repaired behaviour is on the documentation site only; nothing in this package
  changes.
- 6dc7bb8: Ship the interface face and its metric-adjusted fallback, and stop the site loading its own
  
  `@nanisoft/prism-ui` shipped three Inter weights and no fallback face, so a reader
  waiting on the web font saw the platform's UI face jump into place when Inter
  arrived. The stylesheet now also ships a local Arial carrying Inter's metrics
  through `size-adjust`, `ascent-override`, `descent-override` and
  `line-gap-override`, and `--font-sans` names it immediately after Inter, so the
  swap window occupies Inter's own line box. The four numbers are measured off the
  shipped face rather than chosen, and they are the ones `next/font` measured for the
  same typeface, so the line box is unchanged from what the documentation site had.
  
  A fourth face ships beside them: Inter italic at weight 400, the Latin subset of
  the same release, covering the same 230 codepoints as its upright siblings.
  `Prose` sets `blockquote` in italic and the surface had been asking for a style no
  shipped file provided, so every consumer has been reading a synthesized oblique.
  One real face covers every weight a browser asks for, because the font matcher
  takes the closest available weight rather than synthesizing once a face exists.
  The whole set is 93.5 KB, up 22.8 KB, and no consumer has to do anything.
  
  **The documentation site no longer loads a face of its own.** It shipped a 723 KiB
  unsubsetted variable Inter and its italic through `next/font/local`, preloaded both
  in all 581 exported documents, and applied the result to `<body>` as a directly set
  `--font-sans`. A directly applied custom property outranks an inherited one, so the
  library's faces were never fetched on the site that documents them: a missing or
  corrupt shipped font rendered perfectly there with every gate green. The site now
  resolves the same stack you do, which is the only way it can be evidence for the
  package. If you were relying on the site to look right while your own copy of Inter
  was broken, that is now a failure you can see.
- 6dc7bb8: `Progress` announces a value text again, and `getAriaValueText` works
  
  Every `Progress` in every consumer was announcing a bare number. `aria-valuenow`
  carried the position and `aria-valuetext` was absent from the tree altogether, so
  the sentence a screen reader says for a bar was a number with nothing to say what
  range it was a number in. A bar with `value={null}` was worse than bare: with no
  `aria-valuenow` to fall back on, its entire value was nothing.
  
  **What changed.** `aria-valuetext` is now passed only when you pass `valueText`, so
  the default that Base UI computes survives. You get it for free:
  
  - a determinate bar announces its value as a percentage of the range, so
    `value={68}` is announced as `68%`;
  - a bar of unknown length announces `indeterminate progress`.
  
  **`getAriaValueText` was dead and is not any more.** It was called on every render
  and its return value was then discarded, so a consumer who wrote one was paying for
  it and hearing nothing. It receives the formatted percentage first and the raw
  `value` second, unchanged.
  
  **`format` and `locale` had no observable effect either, and now do.** Both exist
  only to shape the announced string, so with the attribute absent there was nothing
  for them to shape. One trap worth knowing: `format` is applied to the raw value on
  the scale, not to the share of it, so `format={{ style: 'percent' }}` on a
  zero-to-hundred range reads as `4050%`. The unformatted default is the only path
  that asks for a percentage of the fraction.
  
  **Nothing you passed changes meaning.** An explicit `valueText` still wins, an
  `aria-valuetext` written on the Component itself still wins over both, and a bar
  given both `valueText` and `getAriaValueText` still throws. What a consumer hears
  on a bar that passes neither of them is the whole of this change, and it is a
  change to every bar a consumer that passes neither already has.
  
  The bump is `minor` because it changes what a screen reader says in every
  composition of this Component. No prop, import or exported name changes.
- 6dc7bb8: `Progress` expresses its value as a transform rather than as a width
  
  The fill was transitioned with `transition-[width]`, and `width` is a layout
  property, so every frame of every advancing bar made the browser settle layout on
  the main thread. `Progress` is one of the two or three most-composed Components in
  this package, which is what makes it worth a release of its own: the cost was not
  one bar on one page, it was every bar on every page, in every consumer that
  composes one.
  
  **The indicator is now as wide as the track at every value and is scaled along the
  reading axis.** `aria-valuenow` still comes from `ProgressRoot` and still reports
  `value`, `min` and `max`; the scale factor is the same three numbers read a second
  time, and the test suite holds the two to each other by asserting the transform
  against the announced value rather than against a copy of the arithmetic.
  
  Three things to know:
  
  - **A rule that sized `[data-slot="progress-indicator"]` is now sizing a box this
    Component does not resize.** Style the track's `height`, the track's `width`, or
    the indicator's `transform` instead. The indicator's own inline `width` is `100%`
    and outranks any class, because Base UI writes a percentage width onto the
    element as an inline declaration and nothing in a class list can beat that.
  - **The fill grows from the inline start edge in both directions.** `origin-left`
    under a left-to-right `dir` and `rtl:origin-right` under a right-to-left one, so
    the bar reads from the same end it always did. It takes the `rtl:` variant rather
    than a logical property because CSS has no logical keyword for
    `transform-origin` and Tailwind's `origin` utility ships the nine physical
    positions and nothing else.
  - **At a low value the leading cap is flatter than it was.** A scaled shape's corner
    radius is scaled with it, so a bar at five percent is a short pill with a
    compressed cap rather than a five percent slice of a round one. It is the standing
    trade for a compositor animation, and it is the same one every other
    compositor-priced fill in this package already makes.
  
  `value={null}` is unchanged: an unknown length renders no transform at all, so it is
  the resting state it has always been rather than a zero to animate away from when
  the length becomes known.
  
  The bump is `minor` rather than `patch` because a consumer who styles the indicator
  has to move with it. No prop, import or announced value changes.
- 6dc7bb8: Declare `react` and `react-dom` as peer dependencies
  
  `react` was already a peer dependency in fact: every module in the package imports
  it, and nothing declared it. What that cost was not a failed install but silence.
  A package with no peer range cannot be incompatible with a React version, so npm
  and pnpm had nothing to warn about, and the manifest never said which React this
  library is written for. Both are now `^19.2.0`, the range this repository builds
  and tests against, and the site already resolves. `react` and `react-dom` stay in
  `devDependencies` so the package still builds and tests locally.
  
  `react-dom` is a peer even though no module here imports it, because
  `@base-ui/react` does, for the floating elements the Dialog, the Popover, the Menu
  and the Tooltip render through. Two places already treated it as your copy rather
  than the package's, the client budget's shared runtime and the registry's implicit
  set; this is the manifest catching up with those two decisions.
  
  If your application is on React 18, install React 19. Nothing in the package uses a
  React 19 only API, but every gate, test and build in this repository runs on 19, so
  a narrower claim would not be one this repository can back.
- 6dc7bb8: Reduced motion is now one unlayered rule in the stylesheet, and it stops everything
  
  If you have the `prefers-reduced-motion` setting on, this release changes what you
  see in a way you will notice the first time you open one of our pages.
  
  **What a reader with the setting on gets now.** No animation runs and no transition
  runs, anywhere in the component library. A dialog appears already open instead of
  fading up, a hover changes colour instantly instead of over 80ms, a disclosure
  opens at once instead of growing, a `Spinner` ring stands still instead of turning,
  and a `Timeline`'s running mark holds one opacity instead of breathing. Everything
  that is not movement is unchanged: nothing is hidden, no figure loses a state, and
  every announcement is said exactly as before.
  
  **What this replaces.** The stylesheet already carried a `prefers-reduced-motion`
  rule, and it did two things: it set `animation: none`, and it named the seven
  `prism-ambient-*` classes rather than every element. So every `transition-*` in the
  package ran at full duration, and two unbounded loops ran indefinitely: `Spinner`'s
  ring turned for as long as the work did, and a running `Timeline` step breathed for
  as long as the step did. The comment above that rule described the opposite, which
  is the defect class this repository keeps finding, so the rule and its comment are
  now the same document.
  
  **Why one rule rather than a guard at each call site.** A `motion-safe:` variant
  ADDS a rule inside `prefers-reduced-motion: no-preference`; it never removes one.
  Three Components were guarding a transition per call site and all three were
  different shapes: `Drawer` and `ImageZoom` guarded a duration as well as the
  property, `Lightbox` guarded the property and not the duration, and `RangeField`
  guarded nothing at all while animating `left`, `right` and `width`. The one place
  that decides is the stylesheet, and `scripts/check-motion.mjs` now fails on a
  `motion-safe:` or `motion-reduce:` variant on a motion utility, so a call site
  cannot quietly start answering for itself again.
  
  **What it means for a consumer.** Your own stylesheet is unaffected where it is
  qualified by a class, an id or an inline style: the rule is unlayered and universal
  rather than `!important`, so a class-qualified rule of yours outranks it and still
  wins for your own elements. What changes is the library's motion, which is the
  motion you inherited by installing it.
  
  **One Component had to be repaired before this was safe, and that is the load-bearing
  part.** A stopped transition starts nothing and so never sends `transitionend`, and
  an exit waiting on that event strands whatever it was hiding. `Toast` now asks the
  browser what is actually running on its root and hands over on the same commit when
  the answer is nothing, so a `Toast` still leaves under this rule and under your own
  `transition: none`. The overlays are Base UI's and Base UI settles every popup on
  `getAnimations()`, which resolves immediately when nothing is running.
  
  The bump is `minor` because every consumer of this package inherits the change and
  one stylesheet is the whole surface it lands on. No prop, import or exported name
  changes.
- 6dc7bb8: `SearchDialog` is a real modal, and `Toast` dismisses when no transition runs
  
  Two accessibility defects, and a consumer sees both.
  
  **`SearchDialog` claimed modality it did not have.** It rendered `aria-modal="true"`
  with no focus trap, so Tab walked out of the dialog and into the page behind it;
  it took no focus back, so a keyboard reader who opened search, pressed Escape and
  kept tabbing had lost their place entirely; its field suppressed the browser
  outline and drew no replacement, so the one control holding focus showed nothing;
  and it had no portal and no scroll lock, so the panel scrolled with the document
  and could be clipped by an ancestor.
  
  It is now composed from `Dialog`, so the focus trap, the page scroll lock, the
  portal, the dismissal on Escape and on the scrim, and the return of focus to the
  control that opened it all come from the one modal implementation this package has.
  There is one modal in the package rather than one and a claim. Its props, its
  ranking, its result list and its live region are unchanged.
  
  Two things about the composition are worth knowing:
  
  - `onClose` now fires once the dialog has finished leaving rather than at the
    moment it was asked to. The modal owns the reader's focus while it is closing,
    so handing over earlier would take the focus return with it. Unmount from
    `onClose` exactly as before.
  - The panel and the scrim are now `Dialog`'s rather than the search dialog's own.
    The scrim is a blurred `bg-background/80` wash instead of a `bg-foreground/40`
    one, and the panel is centred in the viewport rather than pinned 15 percent from
    the top. A site that styled either through its own sheet will want to know.
  
  **`Toast` dismissal depended on a transition ending.** The leave handed over on the
  end of its own opacity transition, so a global reduced-motion kill written as
  `transition: none` rather than as a `0.01ms` duration meant the event never fired,
  `onDismiss` was never called, and the toast was stranded in `data-phase="leaving"`
  for good: visible, undismissable, still taking the pointer, and a live region that
  never stopped announcing. This is the one place in the system where a global
  motion kill destroyed state rather than merely removing movement, and
  `packages/ui/src/styles.css` states the invariant it broke.
  
  The leave now asks the browser what is actually running on the toast rather than
  waiting for an event a killed transition never sends. It waits for the fade when
  there is a fade, it hands over on the same commit when there is not, and
  `onDismiss` is called exactly once either way. Nothing else about the contract
  moved, and the length of the leave is still `duration-slow` from the stylesheet
  rather than a number in this package.
  
  **`Dialog` takes an optional `initialFocus`.** Left out, the panel focuses its
  first tabbable element, which is unchanged. It is named for the dialog whose first
  tabbable element is not the control the reader came for, which is what
  `SearchDialog` now uses to put the cursor in the field.
  
  **The bump is `minor` rather than `patch`, for two reasons.** `Dialog` gains a
  public prop, which is new surface rather than a correction. And `SearchDialog`'s
  panel and scrim visibly change to `Dialog`'s, which is a behaviour a consumer can
  see on their site rather than a fix they never notice. Both are additive and
  neither breaks a call site.
- 6dc7bb8: `SiteNavbar` is opaque, and `sticky` can be turned off
  
  The bar was `bg-background/80` with a `backdrop-blur`. A backdrop filter is
  evaluated against everything painted behind the element, and this element is a
  full-viewport-width sticky bar, so on a scrolling page the browser re-sampled and
  re-blurred the backdrop on every frame of the scroll, on every page of every site
  that composes it. The bar is now `bg-background` with a `border-border` hairline,
  which is what `SiteHeader` has always shipped.
  
  **The blur was not kept behind an `@supports` check, because a capability check does
  not pay for it.** `@supports (backdrop-filter: blur(1px))` is false only in a
  browser that was not compositing anything, and true in every browser that does the
  expensive thing, so it changes no reader's cost. It would also have left a third
  outcome in the world and the worst of the three: a bar that is a flat eighty
  percent veil with unblurred text passing under it.
  
  **Opaque is also the more legible of the candidates, and that is the part a token
  can be held to.** An opaque bar makes the bar's own contrast the pair
  `muted-foreground` on `background`, in every pack and in both modes, which is the
  pair the contrast gate already checks. An eighty percent background has no token
  pair at all, because the colour under it is whatever the reader's scroll position
  has brought there and no token in this system describes it.
  
  `will-change` is not on the bar and is not proposed for it. Nothing on the bar
  animates, so a compositing hint applied at rest has no frame to be ready for and
  nothing that would release it. This package ships no `will-change` anywhere.
  
  **`sticky={false}` now works.** The prop was destructured and never reached the
  class list, so a site that passed it was given the sticky bar it had asked not to
  have. The default is unchanged and for the reason it was there: the bar is how a
  reader leaves the page they are on, and it takes that with them on exactly the long
  pages where it is needed.
  
  Two things to know if you were styling against the old bar:
  
  - A rule that set the bar's background translucency has nothing to sit on now. Set
    the colour on the page behind the bar, or leave the bar the way `SiteHeader` has
    it.
  - A rule that relied on the bar being translucent to hide a heading as it scrolled
    under will no longer hide it, which is the point.
  
  The bump is `minor` because the bar's default appearance changes on every page of
  every consumer. No prop, import or landmark changes.
- 6dc7bb8: The elevation scale is three steps or it is nothing, and the gate now says so
  
  `SearchDialog` shipped `shadow-lg`, and `DESIGN.md` said no shipped component
  uses one. Both were true once and neither was true when the sentence was last
  read: the Component took `shadow-lg` as an override on top of the `shadow-md` its
  own `DialogContent` already draws, and the site's skip link took `focus:shadow-lg`
  under a heading that named "the theme disclosure and mobile nav panels" as the
  only places it was allowed.
  
  **`shadow-lg` is not an authored step, so neither of those was drawing an authored
  shadow.** The token package emits `--shadow-xs`, `--shadow-sm` and `--shadow-md`
  and nothing else, so `shadow-lg` resolved against Tailwind's own stock theme. That
  is the second source of truth this package exists to prevent, and the reason it
  was invisible is that Tailwind's `shadow-lg` is a perfectly good black-alpha
  shadow: nothing looked wrong. What was wrong is that a retune of the elevation
  scale would have moved every lifted surface in every consumer and left that panel
  exactly where it was.
  
  **`SearchDialog` now says nothing about elevation at all.** The panel is the one
  lifted element over a modal scrim, which is what `--shadow-md` is for, and
  `DialogContent` already draws it, so the override is deleted rather than
  replaced. A consumer who styles `DialogContent` keeps styling it, which was not
  true of a hardcoded `shadow-lg` sitting on top of it.
  
  **`scripts/check-elevation-layout.mjs` now fails on any `shadow-*` step the token
  source did not author**, in every root it reads, the site's own source included.
  It reads the authored set from `shadow.tokens.json` rather than from a list beside
  the gate, for the reason the width rule beside it reads the container names from
  `layout.tokens.json`: a gate whose subject is the authored scale cannot be
  answered by a second copy of it. `shadow-none` is allowed, because the absence of
  a shadow is not one more step of the scale, and `shadow-inner` is not, because it
  is a shadow nobody authored.
  
  **There is no docs-only exception any more, and that is the part worth arguing
  with.** The exemption said site apparatus is not installable surface. The site's
  own Tailwind build is a second consumer of the same token package, so "the site"
  is not outside the system, it is inside it twice: a site class resolving a shadow
  out of Tailwind is the second source of truth wearing the word apparatus. The
  site's skip link draws `shadow-md` now, which is what it should have drawn.
  
  The bump is `minor` rather than `patch` because a consumer who styles the search
  panel's elevation sees it move from Tailwind's `lg` to Prism's `md`, which is a
  visible change to a published surface and the right one.
- 6dc7bb8: `RangeField` expresses its band as a transform rather than as three layout properties
  
  The band between two bounds was transitioned with `transition-[left,right,width]`.
  Base UI positions that element with a logical `inset-inline-start` and a `width`,
  so `left` and `right` were properties the browser checked on every frame in order
  to discover they had not moved, and `width` was a layout-and-paint animation on
  every frame of every drag. A range is the one control in this package whose value
  changes on every pointer move rather than on every commit, which is why the cost
  was larger here than on the Component that retired the same mechanism a release
  ago.
  
  **The band is now as wide as the track and is scaled about the inline start.**
  `aria-valuenow` still comes from Base UI and still reports each bound; the scale
  factor is the same division read a second time, and the test suite holds the two to
  each other by asserting the transform against what the two thumbs announce.
  
  Three things to know:
  
  - **A rule that sized or positioned `[data-slot="range-field-indicator"]` is now
    sizing or positioning a box this Component does not resize.** Style its
    `transform`, or style the track. Its own inline `width` is `100%` and outranks any
    class, because Base UI writes a percentage width onto the element as an inline
    declaration. Its POSITION is still Base UI's, untouched: the element keeps the
    logical `inset-inline-start` that places the band's left edge on the lower bound
    under a left-to-right `dir` and on the same distance from the other end under a
    right-to-left one, so a `dir="rtl"` band needs no arithmetic of its own.
  - **A partial band has a straight edge where it stops, and no rounded edge.** The
    previous fill carried `rounded-full`, and a `scaleX` scales the shape it is applied
    to, including its own corners, so a band at 40 percent drew a 3px cap squashed to
    1.2px on one axis and left at 3px on the other. The ends of a band are the two
    round thumbs drawn on top of it, so the radius was a second, smaller circle under a
    larger one and squashing it landed on exactly the edge the reader is looking at.
    The track still carries `rounded-full` with `overflow-hidden`, so a band at full
    span has both of its ends rounded. This is the one place the shape differs from
    `Progress`, and the reason is on the Component.
  - **A vertical field scales on `scaleY` about the bottom edge**, chosen by the
    `orientation` the Component already forwards, rather than having the horizontal
    animation applied to a vertical box.
  
  `RangeField` also carried a `motion-safe:` variant on that transition, which was
  doing nothing: the variant adds a rule rather than removing one, so the unguarded
  transition ran at every setting. See the reduced-motion changeset for where the
  policy now lives.
  
  The bump is `minor` because a consumer who styles the indicator has to move with it.
  No prop, import or announced value changes.
- 6dc7bb8: The rest of the controls take the coarse-pointer floor, and the divider explains itself
  
  Fifteen controls were drawing targets between 28 and 40 pixels with nothing done about
  it on touch input, and three more were found by going looking rather than by reading a
  list. All of them now take the 44px floor, and **the desktop metrics are untouched**: a
  mouse and a trackpad see exactly what they saw before, and every change is inside
  `@media (pointer: coarse)`.
  
  **Sixteen take a step, and the step is the default for all of them.** A popup trigger
  (`PopoverTrigger`, `DropdownMenuTrigger`, `NavigationMenuTrigger`, `MenubarTrigger`,
  `AlertDialogTrigger`), an alert dialog's confirm and dismiss pair, a page link
  (`PaginationLink` and the previous and next controls), a tab and its list, a select
  trigger and a native select, a `Toggle`, a `ToggleGroupItem` and the sidebar's toggle
  all grow to 44 tall through `pointer-coarse:h-11`. `Carousel`'s two controls, both of
  `Lightbox`'s, both of `ImageZoom`'s, the drawer's close control and `PaginationLink`'s
  `icon` size take `pointer-coarse:size-11` and are 44 by 44.
  
  **Four of them take `min-w-11` on the second axis as well, because a floor paid on one
  axis is not a floor.** A one-digit page link at 44 tall is 20 wide. An icon-only
  `Toggle` is `size-4` plus `px-2.5`. An icon-only `ToggleGroupItem` is the same. This is
  the arrangement `Button` already states and the reason it states it, and the page-link
  case is the one worth naming: `PaginationPrevious` and `PaginationNext` pass
  `size="default"` and override the padding to `px-2.5`, so on a phone the word is hidden
  and the control is an icon with a 40 pixel width until `min-w-11` says otherwise.
  
  **`TabsList` grows too, and that is the half that is easy to forget.** The list is
  `h-9 p-1`, so its content box is 28 tall and a trigger grown to 44 would not fit inside
  it. It takes `pointer-coarse:h-13`, which is the trigger's 44 plus the list's own `p-1`
  on each side. Both halves are asserted in the test, because either alone leaves a
  control under the floor or a list that clips one.
  
  **Two of the fifteen are not targets and take nothing, and both are worth stating
  because each looks exactly like every other finding here.**
  
  `steps.tsx`'s marker is a `<span>` with no role, no `tabIndex` and no handler. It is not
  focusable, it is announced by nothing, and a press on it falls through to the step's own
  text. The rail is a reading structure: the `<ol>` carries `aria-label`, the `<li>`
  carries `aria-current="step"`, and the connecting rule is `aria-hidden`. Growing a 32px
  disc to 44 would pay the floor on a decoration and push the step's text down the page.
  
  `pagination.tsx`'s ellipsis is a `<span aria-hidden="true">`, for the same reason. The
  page links around it are the targets and they take the floor in `PaginationLink`. The
  floor is a claim about targets a finger is asked to hit, and neither of these is one.
  
  **`ResizableHandle` takes a band, and it is the only control here where a step is
  arithmetically impossible rather than merely wrong.** The panes are given
  `flexBasis: <size>%` with `flexShrink: 0`, so the two of them already sum to the group's
  whole width and the divider is what overflows it, by exactly its own one pixel. A `w-11`
  divider would overflow the group by 44, which on a phone pushes the right pane's edge off
  the screen, and making room would mean changing what `size` means.
  
  The band works because three facts hold that the three conditions in `DESIGN.md` ask
  about. It is a pseudo-element, so the box the drag measures stays the drawn box:
  `onPointerDown` reads the **group's** rect and `onPointerMove` divides by the group's
  travel, so nothing reads this element's own size at all, which is the failure `DESIGN.md`
  warns about for a `Slider` thumb and which does not apply here. It paints above both
  panes without a `z-index`, because the handle is `relative` with `z-index: auto` and the
  panes are static, and a positioned descendant paints after non-positioned siblings. And
  it is 44 by 44 rather than 44 by the handle's length, which is what keeps the overlap
  local: along the split the handle already spans the group so 44 there is free, and across
  the split it reaches 21 pixels into each pane over a 44 pixel stretch of the line rather
  than the whole height of the group.
  
  **The cost is stated at the class rather than hidden in a document.** A press within 21
  pixels of the line, over a 44 pixel stretch of it, grabs the divider rather than the
  pane, and `touch-none` travels with the band because the pseudo-element resolves its
  `touch-action` from this element. Text selection near the divider is unavailable inside
  that patch. That is the trade a resize gutter makes on every platform, and it is bounded
  to a patch rather than run the length of both panes.
  
  Three things to know before you style against these:
  
  - A tab list, a menubar, a navigation bar and a segmented toggle group are 44 tall on
    touch rather than 28 to 36. A `Tabs` panel is that much further down the page.
  - A page header's row of links, an alert dialog's footer and a carousel's control row are
    each 8 to 16 pixels taller on touch. Nothing shifts off an edge: every one of them is
    content-sized and centred rather than flush.
  - On a resizable split, a press inside 21 pixels of the divider grabs the divider. The
    arrow keys, Home and End still move it, and `aria-valuenow` still reports where it is.
  
  **Three controls the earlier list did not name, found by searching for the two patterns
  rather than reading a line number.** `Toggle`, `SelectTrigger` and `NativeSelect` were
  all drawing 32 or 36 pixel targets and all three are the same family as controls the
  earlier release had already fixed. They are included because a trigger that opens a
  popup is a button, not a text field: it has no caret, takes no typed input, and its job
  is to be pressed.
  
  **One family was found and deliberately left, and the reason is worth having in writing.**
  `Input`, `Textarea`, `Form`'s `FieldControl`, `Combobox`'s input and the draft field in
  `CreatableCombobox` all draw 36 tall on a coarse pointer. Growing them is a different
  decision from every one above rather than an omission: a text field is the one control
  whose height also sets the line box the caret sits in, it is composed into dozens of
  Blocks, and this package already carries a deliberate narrow-viewport decision on exactly
  these elements (the `text-base md:text-sm` pair that stops iOS zooming the page on focus).
  The line this release draws is **triggers and buttons take the floor; text entry does
  not, in this sweep**, and the text-entry family is a separate piece of work rather than a
  gap in this one.
  
  **The bump is `minor` rather than `patch`.** No prop, import or rendered element changes,
  and no desktop metric changes, so nothing breaks a call site. It is `minor` because
  eighteen controls now measure differently on a coarse pointer, and a consumer who styles
  any of them has to know that: a tab list is taller, a navigation bar is taller, a
  segmented group is taller, a resizable split claims 21 pixels either side of its line.
  That is a visible metric change on the platform most of these controls are used on, and
  describing it as a patch would describe something nobody sees. This is the same judgement
  the earlier release made for the thirteen controls it fixed.
  
  `DESIGN.md` states both patterns and the three conditions that decide between them, and
  `test/coarse-pointer-floor.test.tsx` asserts the class each floor is written as. **What
  that test does not do is prove a size of 44 pixels, and the file says so in its first
  paragraph:** jsdom has no CSS engine, no cascade and no box, so `@media (pointer: coarse)`
  is never evaluated here and a coarse-pointer variant is a string that a test can only
  assert is present on the element the Component rendered. The assertions query by role and
  name rather than searching the source, so they catch a floor that was moved onto a
  wrapper or dropped in a refactor; they do not and cannot catch a browser that lays the
  element out at 30 pixels. `apps/site/e2e/display.spec.ts` over a real browser is where
  that is checked.
- 6dc7bb8: `SiteFooter`, `DataTable01` and `RunConsole01` take a heading level
  
  Three Blocks drew a hard-coded `<h2>`. A fixed level is right for a Block at the top
  of a page and wrong everywhere else, and all three are Blocks a product opens inside
  something: a footer as the last region of a settings page, a table in a drawer, a run
  console in a panel. In each case the heading became a sibling of the heading the
  surrounding section already had, so "skip to the next heading at or below level two"
  walks straight past the thing the reader came to read.
  
  All three take `headingLevel?: HeadingLevel` and default to `'h2'`, which is the
  arrangement every other Block in this package already uses and which
  `childLevel()` exists to compose. Nothing rendered changes for a caller that passes
  nothing. `DataTable01`'s JSDoc had claimed the fix was needed, so this is the code
  catching up to its own documentation.
  
  **The audit behind this said `SiteFooter` was the only Block in the tree with no
  `headingLevel` prop. It was three.** The count matters because it changes the shape of
  the fix: a single instance reads as a judgement call about that Block and a class of
  three reads as a rule the package had not finished applying, which is what this
  release says.
- 6dc7bb8: `ToggleGroup` requires the accessible name its role already needed
  
  `aria-label` was declared optional on `ToggleGroupProps` while the JSDoc directly
  above it said "Required rather than defaulted". TypeScript enforced nothing, so a
  group shipped unnamed, and both roles this Component draws are ones ARIA puts a MUST
  on: a reader tabbing onto an unnamed `toolbar` is told "toolbar" and cannot ask which
  set of controls they have reached, and an unnamed `radiogroup` says nothing about
  which question its radios are answering. `TextFormatToolbar` draws the same role with
  a required `label`, which is the shape this now matches.
  
  **This is a compile-time break, and the fix is one prop.** A `ToggleGroup` that
  passed no name now fails to build:
  
  ```tsx
  // before
  <ToggleGroup value={range} onValueChange={setRange}>
  
  // after
  <ToggleGroup aria-label="Date range" value={range} onValueChange={setRange}>
  ```
  
  `aria-labelledby` still arrives through the forwarded props, so a caller whose name
  is already drawn somewhere can point at it rather than repeat it.
  
  **Why `minor` and not `major`.** The bump line for this repository is `0.y.z` and the
  package is at 0.7, so `major` would be 1.0.0 and would claim a stability promise for
  a design system whose catalogue gained 130 Items in the release before this one. The
  published precedent is in `packages/ui/CHANGELOG.md`: the `*Variant` to `*Form`
  renames and the prop removals in 0.7.0 shipped on the `minor` line, each with its
  reason in the entry. This is the same shape of change, and it is described here in
  full rather than left to be discovered by a compiler.

### Patch Changes

- Updated dependencies [6dc7bb8]
- Updated dependencies [6dc7bb8]
  - @nanisoft/prism-tokens@0.15.0

## 0.14.0

### Minor Changes

- 4e40c8f: Nine Components, and the naming law that the next thousand will follow
  
  Closes the gap in Component coverage: a `Pill` beside `tag-group`, a `Drawer`
  that is a Sheet with a gesture rather than an overlay, an `ImageZoom` that is a
  `Lightbox` with the dialog taken out, a `VideoPlayer` that owns no engine, an
  `EmojiPicker` that ships no emoji table, a `RepoStars` whose mark is a slot
  because a host logo is a licensed asset, a `ChoiceCard` built on real radios
  rather than ARIA, a `BillingSource` that has no `mask` prop on purpose, and a
  `PackSwitcher` that makes Prism's pack axis switchable at runtime, which nothing
  did before.
  
  Four of the nine ship no JavaScript at all. That is the number worth reading
  against the roster: nine catalogue Items cost 19.3 KB of the deduplicated client
  bundle rather than the sum of their rows, and `VideoPlayer` in particular is a
  server Component that a page can carry a dozen of for free.
  
  `DESIGN.md` gains the naming law this roster needed earlier: a slug says what a
  Component does, and the only number it may carry is a variant ordinal on a name
  that is already true. `button-47` tells a reader nothing; `split-button` tells
  them what it is and what happens if it changes. Five upstream-shaped items are
  refused by that law and each refusal is recorded with its reason rather than left
  to be rediscovered.
  
  The client ceiling moves from 260 KB to 280 KB, measured at 269.7 KB over 177
  entry points, and the gate's header says plainly that this is the third kind of
  number it has printed: not a correction of a bad measurement, and not a forecast
  of weight that had not landed, but a report on weight that is here. It also names
  the pattern, because five moves in a row triggered by the same event is the
  finding: a ceiling that moves once per batch of work is recording a history rather
  than measuring a policy.
  
  `Progress`, `dayKey` and the `live` subpath fix from the previous release are
  unchanged. No consumer import breaks; every name here is an addition, and the
  four `*Variant` to `*Form` renames from that release are still additive because
  nothing imported the old names.
- 829ae83: Take the catalogue from 106 Items to 236
  
  Adds 130 Items in Prism's own vocabulary: 23 foundation Components, 96 Blocks, 10
  Pages and one live surface. Every name is an addition, so no consumer import
  breaks, and every Item follows the rules the package already held rather than
  relaxing them: no shipped copy, no fetching, no raw colour, and motion by token.
  
  The shapes that were not upstream's are the ones worth naming, because each is a
  translation rather than a copy. Upstream's storefront comparison is
  `offering-categories-01` and its spec sheet is `spec-table-01`, because what a
  buyer compares in a pipeline product is a connector's declared bounds rather than
  a plan's feature list. `tool-ledger-01` is the second live surface and takes a
  `subscribe` function the consumer supplies, so Prism still owns no socket.
  `directory-01`, `project-dashboard-01`, `ops-checklist-01` and `handoff-01` were
  added because a Block already in the roster reached for something absent.
  
  Two names move because nothing had imported them. `CalendarBlock01` is now
  `Calendar01`, and the deferred `input-otp` resolved to the published
  `one-time-code`. Four `*Variant` types are now `*Form`, since the surface gate
  rejects an exported union under a name that reads as a styling axis.
  
  `Progress` gains a string `valueText` prop for the server Block that cannot carry
  a callback across the boundary, `dayKey` is exported from `lib/utils` for the
  Blocks that share a date key, and the emitted `live` subpath now resolves its
  relative specifiers, which it did not.
  
  The client bundle is 250.4 KB against a ceiling moved from 208 KB to 260 KB. The
  move is a forecast about weight that had not landed, and the gate's own comment
  records why it differs from the two earlier corrections. `docs/history/roster-expansion.md`
  holds the decisions, and `DESIGN.md` records that the v1.1 deferred tail has
  shipped.
- 4e40c8f: Thirty-four Components, and the audit that refused the other thousand
  
  Component coverage of the upstream catalogue is complete. 1,026 variants were
  audited against the naming law and 34 shipped: 392 were a cross-product of tone,
  size, shape, icon or state that a shipped Component already expresses as props, and
  the rest were motion refused by a law that predates this work.
  
  The zeroes are the result. `form` (85) and `select` (51) produced nothing, because
  a contact form and a settings form differ only in the data a consumer passes.
  `table` (38), `avatar` (34), `skeleton` (30), `dropdown-menu` (30) and `sheet`
  (30) produced nothing for the same reason, and `skeleton` at 30 is six groups of
  five, each one a different arrangement of the same placeholder rectangles.
  
  New: `reorderable-list`, `checklist`, `form-dialog`, `form-wizard`, `stateful-table`,
  `nested-tabs`, `mega-menu`, `task-progress`, `split-button`, `stepper`,
  `overflow-actions`, `selection-toolbar`, `money-field`, `intensity-grid`,
  `proportion-list`, `cohort-grid`, `multi-combobox`, `creatable-combobox`,
  `range-field`, `platform-modifier-key`, `image-list-field`, `repeatable-rows`,
  `text-format-toolbar`, `prompt-composer`, `lifecycle-button`, and the nine from the
  category sweep: `pack-switcher`, `pill`, `billing-source`, `drawer`, `image-zoom`,
  `video-player`, `emoji-picker`, `repo-stars`, `choice-card`.
  
  Five of the new ones exist because two Components disagree and the disagreement
  is the defect: `split-button` joins a trigger and a menu trigger into one shape,
  `stepper` clamps two controls at one bound, `overflow-actions` moves actions into
  a menu when the row runs out, `selection-toolbar` and `text-format-toolbar` take
  opposite positions on whether focus may move, and `nested-tabs` orders two tab
  axes that look identical. A boolean cannot express a conflict.
  
  **`form-dialog` is the largest single job found, at 22 upstream variants** across
  `dialog`, `alert-dialog` and `popover`. All three ship a container and none owns
  what happens between the reader pressing submit and being able to act on the
  answer.
  
  **`pack-switcher` makes the pack axis switchable at runtime**, which is the piece
  a DTCG system was missing. `video-player` owns no player engine and ships no
  JavaScript. `money-field` holds a number for the caller and a locale-formatted
  string for the reader at the same time, and the round trip is the Component.
  
  Four defects the audit found in work already merged are fixed in this release, and
  each was found by a job that did not exist to find it: `button` never had a
  loading state and two documents claimed it did; `cohort-grid` documented a scale
  knob that cannot be moved because a retention row's first column is a hundred by
  definition; `check-item-docs` could not see a generic Component, so a module with
  a full JSDoc block read as declaring no Item rather than as undocumented; and a
  byte order mark on an MDX makes its frontmatter parse as empty with no gate
  noticing, which is what `scripts/check-encoding.mjs` now exists to prevent.
  
  The catalogue is 270 Items and the client bundle is 286.2 KB, inside the 300 KB
  ceiling without moving it, because nine of the thirteen newest compose Components
  the bundle already carries. 34 Components across two passes cost 47.6 KB of
  aggregate where the sum of their individual measurements is several times that.
  
  No consumer import breaks. Every name added is an addition.
- 4e40c8f: The component sweep: 21 Components from 555 audited upstream variants
  
  The naming law in DESIGN.md says a slug describes the job and a variant that
  differs from its siblings only by a prop is a call site. Applied strictly to 555
  upstream variants, 21 survived: 340 were a cross-product of tone, size, icon and
  state that existing Components already express as props, and 122 were motion
  refused by a law that predates this work rather than by a new one. The two zeroes
  are the finding: `form` at 85 and `select` at 51 produced nothing, because a
  contact form and a settings form differ only in the data a consumer passes.
  
  New: `pack-switcher`, which makes the pack axis switchable at runtime and is the
  piece a DTCG system was missing; `pill`, `drawer`, `image-zoom`, `video-player`,
  `emoji-picker`, `repo-stars`, `choice-card`, `billing-source`; `intensity-grid`,
  `proportion-list`, `cohort-grid`; `multi-combobox`, `creatable-combobox`,
  `range-field`, `platform-modifier-key`; `image-list-field`, `repeatable-rows`,
  `text-format-toolbar`, `prompt-composer`, `lifecycle-button`.
  
  Four ship no JavaScript. The catalogue is 257 Items and the client bundle is 278.5
  KB.
  
  **Three defects the audit found in work already merged.** `button` never had a
  loading state and the catalogue and its MDX both said it did; the claim is
  corrected and `lifecycle-button` is now where an outcome after a press lives.
  `cohort-grid` documented `max` as the way to narrow its scale, which is impossible
  because a retention row's first column is a hundred by definition, so the knob is
  `min` and the limit is now stated. And `check-item-docs` could not see a generic
  Component, so a module with a full JSDoc block was reported as declaring no Item
  rather than as undocumented; the pattern is widened, which widens the law's reach
  rather than relaxing it.
  
  **`scripts/check-encoding.mjs` is new.** A byte order mark on an MDX makes its
  frontmatter parse as empty, and no existing gate noticed: the file had a JSDoc
  module, a Demo beside it, all-props strings, and a clean catalogue join. It
  surfaced as seventeen unrelated failures in two files. The class has now bitten
  this repository twice. The gate reports and does not repair, and it is proven to
  fire.
  
  **The client ceiling moves to 300 KB.** It has now moved six times and every move
  was triggered by a batch of new Items, which the gate's header records as the
  finding rather than hiding. A roster-derived ceiling was rejected because a
  ceiling that scales with the catalogue is the same as no ceiling. Deciding one
  fixed number on what a consumer can actually load is a product judgement about
  the four downstream repositories and is the one open decision here.
  
  No consumer import breaks. Every name added is an addition.

## 0.13.0

### Minor Changes

- 66787b0: Add `SiteNavbar`, the site bar with the controls a reader needs on every page
  
  `SiteHeader` is a lockup, a product switcher and a slot. It is not a search box, a
  menu of the family's sites, a colour chooser, a light and dark control, or a
  navigation that survives the width at which a horizontal row stops fitting, and all
  five NaniSoft sites had written the missing parts themselves: Prism's own site had
  search and a colour chooser and no way to reach its four siblings, and each of the
  four had a row of five product marks where a menu belongs and no search, no mode
  control and no navigation at all below its own row's threshold.
  
  `SiteNavbar` is that bar. `search`, `sites`, `theme`, `mode` and `nav` are each
  optional, so a site that owns none of the four controls renders the whole bar as a
  server Component and ships no client JavaScript for it. Every string is a prop: the
  Block ships no site name, no default navigation, no "Search" and no list of packs or
  sites.
  
  ```tsx
  import { SiteNavbar } from '@nanisoft/prism-ui/blocks/site-navbar'
  
  <SiteNavbar
    product={{ id: 'nexus', name: 'Nexus', pack: 'lavender' }}
    defaultPack="lavender"
    defaultMode="dark"
    navLabel="Site"
    mobileLabels={{ open: 'Open menu', close: 'Close menu' }}
    nav={NAV}
    currentSiteId="nexus"
    sitesLabel="The family"
    sites={SITES}
    search={{ indexUrl: '/api/search', label: 'Search documentation', messages: COPY }}
    mode={{ lightLabel: 'Switch to dark mode', darkLabel: 'Switch to light mode' }}
  />
  ```
  
  `currentPath` is the alternative to marking `current` on each link, for a site that
  composes the bar once in a root layout and is therefore handed no pathname.
  
  Also new: `SearchDialog`, the search the bar opens. It fetches a static JSON index
  on the first activation and ranks it in the browser, and the ranking is a scorer
  rather than an inverted index: every query token has to match somewhere, so a
  two-word query narrows instead of listing most of a documentation set. There is no
  stemming and no typo tolerance, which is a deliberate trade against taking a search
  dependency into a package that otherwise depends on a design system and a token
  pipeline and nothing else.
  
  `DropdownMenuItem` now takes `render`, so a menu item can be the link it navigates to
  rather than a focusable element wrapped around one. Two tab stops for one row, and a
  reader who middle-clicks a row that only looks like a link, are what that fixes.

## 0.12.0

### Minor Changes

- 26a6fdc: Export the `Stat` and `Stats01Props` types from `stats-01`
  
  A caller that builds the `stats` array could not name the type it was building,
  so it had to infer it or annotate the array as `any`, and a rename of a field on
  `Stat` then stopped being a compile error at every call site. Both types are
  now exported from the subpath, alongside the Block.

### Patch Changes

- 9f3dd2a: Align `FeatureGrid01` and `Pricing01` section headings left
  
  Both Blocks rendered a centred heading over a grid of cards, and `SectionHeading`
  states that `left` is right for a section with content under it. Every other Block
  that opens with a heading already aligned left, so a page composed from Blocks put
  these two headings out of step with the rest of the page. No prop changed, so no
  call site does; a consumer relying on the centred heading was overriding a default
  rather than setting a value.

## 0.11.0

### Minor Changes

- 3260391: A card title is a heading again, at a level the Block derives rather than guesses
  
  **The defect.** `CardTitle` renders a `div`, and that is correct: four cards in a
  grid are four titles under one section heading, and four `h2`s under one `h2` is
  four sections. But that reasoning is about the **element**, and the catalogue was
  reading it as a reason about the **outline** too. Every Block that drew a titled card
  drew it as plain text, so a page kept its `h2` and lost every heading below it. A
  feature grid of five cards was unreadable by heading navigation while looking
  identical. Found while migrating the company site, whose feature section had five
  `h4`s before the migration and five `<div>`s after.
  
  **The answer is one function, and it is the same answer in all six places.**
  `childLevel(headingLevel)` steps one level down, so a Block that draws a Section
  heading and a set of card titles puts the titles *under* the section, and the whole
  set moves together when the block is composed one level deeper than it was written
  for. A Block that draws no Section heading passes `headingLevel` directly, because
  there the card title is the one heading it renders. Both answers are right, and the
  test carries which is which rather than assuming one for all six.
  
  This is what answers the ticket's third criterion, that the same question be
  answered for *every* Item that draws a titled card. The sites are `FeatureGrid01`,
  `Pricing01`, `StackGrid01`, `AuthForm01`, `SettingsPanel01` and `AuthPage`, and the
  test that holds them is one file, because the consistency is the thing under test:
  five files with one case each would let the next Block answer differently and still
  pass, which is the failure this was filed about.
  
  **`CardTitle` gains `as`, defaulting to `div`.** The change is additive and no
  existing rendering moves. Its JSDoc previously told a caller to pass Prism's
  `Heading` inside it, and that was wrong: `Heading` is a step of the *type* scale
  whose floor is `lg`, and a card title sits at body size, so the only way to use it
  was to override the size back down, which asks a type-scale component to have no
  opinion about type. The element and the visual step are separate questions and this
  is the one that answers the element.
  
  **Two levels in one Block that had one hardcoded.** `SettingsPanel01` drew its
  group headings as a literal `<h3>`, so a panel composed under an `h4` in a document
  whose sections were `h4` announced its groups as siblings of the panel that
  introduces them. They are now one step below the panel title, so the panel's whole
  outline moves when the panel does.
  
  **`h6` holds rather than wraps.** A section already at `h6` has no child level.
  Wrapping to `h1` would put a card title *above* the section that introduces it, which
  a reader navigating by heading would meet first; holding at `h6` costs a repeated
  level, which a screen reader announces as the same depth rather than as a break in
  the outline. The clamp is asserted so a later change to the order is caught.
  
  **The proof that the test can fail.** Replacing `childLevel(headingLevel)` with a
  hardcoded `h3` in `FeatureGrid01` fails two cases, the default and the derived one,
  which is the exact defect the ticket names. A test that asserts "is a heading" would
  have passed that.
- 932ce96: Add `ChartFrame` and `Sidebar`, the two token families that shipped with no consumer
  
  `chart-1` through `chart-5` and the eight `sidebar-*` roles were in the contract
  and used by nothing. These two Components are what consume them honestly.
  
  **`ChartFrame` puts the table inside the frame rather than beside it.** Marks and
  cells are two renderings of one `series` array, so drift is structurally
  impossible; a table passed as a sibling prop is a table that says last quarter.
  The table is always in the document and `table="visible" | "hidden"` only decides
  whether it is *seen*, because `hidden` is `sr-only`: it is still announced and
  still findable in the page.
  
  **One frame means every chart in a product aligns to the same plot box.** Five
  charts each drawing their own axes is five sets of numbers that do not line up, and
  a dashboard where two charts disagree by six pixels looks broken in a way nobody
  can name. `mark="line" | "bar"` is a prop and the marks are internal on purpose: a
  mark with no axis, no gridline and no baseline is a bar that lies, and exporting
  one for a caller to place is the exact failure the frame exists to prevent.
  
  **`Sidebar`'s collapsed state is the same rail at a smaller width, not a second
  Component.** Hover surface, focus ring, current marking and accessible name are
  all present in both states and only the words and the padding change. The name
  moves to `sr-only` rather than unmounting and the trailing count is `aria-hidden`,
  so the name is the same *string* at both widths and a reader who collapses the rail
  loses nothing.
  
  ## The measured findings behind both
  
  **The sidebar needs its own ring, and the numbers are in the tests.** `ring` on a
  `sidebar` surface measures 2.86:1 on Mint light, 2.97 on Sky, 3.13 on Peach, 3.16 on
  Lavender and 3.22 on Blush. Four of the six light-mode packs would have shipped a
  sub-3:1 focus indicator had the rail inherited the page ring, which is the
  measured justification for the whole `sidebar-ring` family existing.
  
  **The chart tokens are below 3:1 and that is why the legend is not optional.** In
  light mode `chart-2` measures 2.49:1 against `card` and `chart-3` measures 2.15:1.
  Both are exempt from the contrast gate as graphic objects, so a mark in either is
  found by position and shape rather than by colour. That is why the legend is
  mandatory, the stroke is 2px, and the table is not optional. Past about three
  series hue is the only channel left, which the documentation states as a consumer
  decision rather than hiding.
  
  **One pair in this family is unmeasured.** `sidebar-ring` against `sidebar-accent`,
  the surface a focused item sits on while hovered or selected, is 3.19:1 in the
  base pack's dark mode and 3.82 to 4.21 in the light packs. It passes everywhere
  and it is the tightest pair in the family with no row in `check-contrast.mjs`, so it
  is reported rather than papered over.
  
  ## Two gate gaps found and closed
  
  **`check-variant-ink` listed eleven foreground roles and omitted the two sidebar
  ones.** `sidebar-primary-foreground` and `sidebar-accent-foreground` are both
  required 4.5:1 rows in the contrast table, so the list was telling the `Sidebar`
  that its own required pairing was an inherited one. It is the first Component in
  the package to put a `sidebar-*` fill in a variant, so nothing had hit it. The
  alternative was to add a decoy `text-sidebar-foreground` to silence the gate, which
  would have been a false pass.
  
  **`check-focus-indicators` recognised `ring-ring` only**, so a `ring-sidebar-ring`
  would have been reported non-compliant. The `Sidebar` therefore keeps the browser's
  outline as well as drawing its ring, which is asserted by a test so it stays a
  deliberate guarantee rather than an accident. Both ring roles are now accepted.
- 4650aff: Add `CommandPalette`, so a reader can reach any command by typing three letters
  
  Prism had a Select, a DropdownMenu and a set of Tabs, and nothing for the fastest
  route to an action that lives behind three levels of menu.
  
  ```tsx
  <CommandPalette
    open={open}
    onOpenChange={setOpen}
    label="Commands"
    inputLabel="Search commands"
    groups={[
      {
        id: 'appearance',
        label: 'Appearance',
        items: [
          {
            id: 'theme',
            label: 'Toggle theme',
            hint: 'Cmd K T',
            keywords: ['dark', 'light', 'colour'],
            onSelect: setTheme,
          },
        ],
      },
    ]}
    empty={{ message: (query) => `Nothing matches ${query}` }}
  />
  ```
  
  **It ranks, and that is the difference between this and a filtered menu.** Matches
  are scored by where the query falls: the start of the name beats the start of a
  word inside it, which beats a match further along, which beats a keyword-only hit.
  A palette that filters without ordering shows every command containing the query in
  declaration order, so the command the reader meant sits below one that merely
  mentions their query and they scroll.
  
  **The groups are ordered by their best match too.** Ranking only *within* a group
  leaves the premise broken, because an exact match in a late group still sits below
  a poor match in an early one. Ordering the groups by their strongest member puts
  the best answer at the top and keeps the headings, which is the whole of what a
  grouped list is for.
  
  **It is composed on the Dialog rather than beside it.** Focus trapping, Escape, the
  portal, the scroll lock and the return of focus are five behaviours that are correct
  in the Dialog and would be five chances to get one wrong here. A palette that rolled
  its own overlay would be a second answer to all five questions, and the second
  answer is the one that ships the bug.
  
  **The matched run is emphasised by weight, not by a background**, which is a
  deliberate difference from `Mark`. A Mark is right in a list of search results,
  where the match is the reason the row is there. In a palette the match is a hint
  while the label is what is being read, and a saturated background on every matched
  character fights the text it sits inside. Two surfaces, two treatments, one reason.
  
  Three behaviours are decisions rather than defaults and are asserted in the tests:
  
  - **Enter never runs a command the reader did not point at.** With nothing
    highlighted it does nothing. This is the one outcome a palette must never
    produce, and it is invisible in a screenshot because nothing on screen changes
    when it happens.
  - **The arrows wrap.** A palette is a transient surface where overshoot is common,
    and a reader who overshot should not have to press Up to come back.
  - **The highlight is clamped, not reset, as the list changes.** A reader who arrows
    down three rows and then types one more character is choosing from a list that
    moved under them, and yanking the highlight to the top discards where they were.
  
  `keywords` is what makes the palette good rather than merely present: a reader who
  has to name a command exactly already knows it exists, which defeats the surface.
  `suggest` covers the rest, because a palette that opens onto a bare list makes a
  reader type before they know what is available. `empty` takes the query so the
  sentence can be the caller's, which is the only way "no results" avoids shipping in
  English.
- 932ce96: Add the data display substrate: item, scroll area, carousel, toggle and the rest
  
  Nine Items, and the one that matters most is `item`, because it is the row almost
  every list in the package hand-rolls today.
  
  **`item` is the row and not the list.** A caller writes the `ul`, the `dl` or the
  grid and composes rows into it, because the same row appears in four different
  parents and a Component that owned the list would own all four.
  
  **`scroll-area` keeps the browser scrolling and takes over only the appearance of
  the bar.** The alternative is a transform on a `div`, which looks identical in a
  screenshot and has no scroll position, so no keyboard, no `scrollIntoView` and
  nothing to announce. The custom bar is also a real accessibility obligation rather
  than a decoration: a scrollbar is a control, and a control made of `div`s is worse
  than the one the browser shipped.
  
  **`aspect-ratio` takes the ratio as a prop rather than as a class.** Prism's
  stylesheet scans only Prism's own source, so a consumer's `aspect-[4/3]` is a rule
  the shipped sheet does not contain, and the box silently collapses.
  
  **`carousel` is never the only route to its content.** Every slide stays in the
  DOM, the controls state where the reader is through a required `position` function,
  and there is a focus handoff: a control that has just been disabled leaves the tab
  order without giving up focus, so a reader who pressed "next" onto the last slide
  would otherwise be stranded inside the carousel.
  
  **`toggle` is pressed; a `switch` takes effect at once.** The JSDoc says so and one
  test asserts the three controls side by side, because confusing them is the usual
  failure and the confusion is a bug report rather than a compile error.
  
  **`toggle-group` changes the role, not the look.** `single` is a `radiogroup` of
  `role="radio"` with `aria-checked`; `multiple` is a `toolbar` of pressed buttons
  where the arrows move the highlight without pressing it. A `group` carrying
  `aria-orientation` is an axe violation, so `group` was not implementable as the
  issue's phrasing suggested, and the toolbar is the more accurate role anyway.
  
  **`native-select` is an addition and not a rival.** The existing `Select` is Base
  UI: a `button role="combobox"` with a portalled popup, not a `select` element. A
  native select is right when the platform picker beats anything this package could
  draw, and wrong the moment an option needs to be more than a string. The test
  renders both and asserts one is a `SELECT` and the other a `BUTTON`.
  
  **`button-group` draws the focus ring once around the group** and the members
  suppress their own, with the click-versus-keyboard trade stated rather than hidden.
  
  **`table-sort` announces the direction it will go next, not the one it is in**, and
  its cycle returns to unsorted in three clicks, so the caller's original order is
  reachable from the control the reader already knows.
- 3260391: `DiagramNode` carries a subtitle and a pack, and an unlabelled `Diagram` is named by its nodes
  
  **The subtitle is drawn, not only announced.** `DiagramNode` had one line of text
  and `DiagramProps` forced `label` on the non-decorative arm, so the only channel
  to a screen reader was the label. That is a text-only channel: a sighted reader
  looking at the picture got nothing, and the drawn name and the announced label
  were two strings a caller had to keep in step by hand. The subtitle is a second
  `<text>` under the name, and a node without one emits no `<text>` at all, so an
  absent subtitle is not an empty line.
  
  **A derived name makes the drift structurally impossible rather than discouraged.**
  `DiagramProps` gains a third union arm in which `label` is absent and the name is
  built from the nodes in draw order: `Tokens (the shared language), Pipeline (the
  engine), Twins`. The arm is `label?: never` and not `label?: string`, so an unnamed
  diagram and a diagram named with an empty string cannot be confused, and a blank
  label falls back to the derived name rather than announcing an unnamed image.
  
  Relation words are deliberately **not** in a derived name. Inventing a sentence out
  of the edges would make `Diagram` write words, which this system does not do; a
  caller who needs the relations announced passes `label`, and the JSDoc says so.
  
  **`pack` is per node and typed `PackId`, not `string`.** A free-text field would
  accept a name matching no emitted rule and the mark would silently keep the pack
  above it. The closed six-pack union is the one `ProductMark` already uses. It is
  per node rather than per diagram because a `pack` is a boundary on a **mark**, and
  a mark in a diagram is a node; a pack on the whole diagram would be a boundary on
  the arrangement, which is the thing the boundary law is not for. It is set on the
  `<circle>` rather than the `<svg>` or the node's `<g>`, so it re-inks that one mark
  and moves nothing else, and a circle is a shape the pack cannot re-round.
  `'default'` is the absence of the attribute, as `ProductMark` spells it.
  
  `check-pack-boundary` now reads three boundaries and reports 0 findings.
- 4650aff: Add `Diff`, where the bar measures how much of a line changed
  
  A conventional diff marks every changed line with the same coloured wash and a
  rail. That tells a reader a line changed and nothing about how much, so rewriting
  one identifier in a long line leaves the same mark as replacing the line outright,
  and the reader's eye, which is fast at finding saturated bands, is drawn to the
  least interesting change in the file.
  
  ```tsx
  <Diff
    lines={[
      { kind: 'context', oldNumber: 1, newNumber: 1, content: 'export function run() {' },
      { kind: 'removed', oldNumber: 2, content: '  const limit = 100', changed: [[8, 13]] },
      { kind: 'added', newNumber: 2, content: '  const limit = 250', changed: [[16, 19]] },
    ]}
    label="Changes to run"
    labels={{ added: 'Added', removed: 'Removed', context: 'Unchanged' }}
    file="src/run.ts"
    summary="1 addition, 1 deletion"
  />
  ```
  
  **The bar is change density.** Its width is the fraction of the line that actually
  changed, so a one-character edit in a long line is a sliver and a rewritten line
  fills the gutter. The marks that used to be a wash become a measurement, and the
  eye goes where the reviewer's attention belongs.
  
  **The line numbers carry the side, not the colour.** An added line has a new number
  and no old one, a removed line the reverse. That asymmetry is structural, it is how
  every diff reader a developer has used distinguishes the two, and it does not depend
  on telling red from green. The colour is redundant on top of it, which is the right
  way round: shape carries the meaning, colour reinforces it.
  
  **The changed words are emphasised by weight, not by tint.** A diff that coloured
  them green and red would spend the two hues a reader is most likely to be unable to
  distinguish, and would also fight the line's own state colour. Weight survives
  greyscale, which is the condition any encoding here has to survive eventually.
  
  **It is a table**, because a diff is two columns of numbers beside a column of
  text, and row and column navigation then come from the semantics rather than from a
  grid of divs.
  
  `labels` is required, for the same reason a Dialog's close label is a prop: a
  shared library cannot know whether the word for this is "added", "ajoute" or
  "hinzugefugt". `summary` is the caller's too, and a diff of a rename has no
  additions and no deletions and is still a change, which is the case a computed
  sentence gets wrong. The counts are exposed as `data-added` and `data-removed` so
  a caller can style them without the Component shipping a sentence.
  
  A test caught a real flaw in the first draft. A minimum bar width was applied to
  every changed line to keep one visible, which meant a one-character change in a
  long line was drawn at twelve percent when the data said half a percent. A
  measurement is not allowed to overstate what it measured, so the floor now applies
  only where the density is genuinely unknown, which is a changed line the caller
  gave no ranges for.
- 3260391: `DocsShell` refuses a page with no address, and renders a link with no words as a label
  
  **This is a behavioural change and the honest reading of it is that a previously
  rendered page now throws.** Two leaks fed it. `DocsNavGroup.href === undefined` was
  the only guard, so `href: ''` fell to the anchor arm on both arms of the union, and
  `flatten` copied the same value into `Neighbour`, so one bad row published a second
  broken link in the pager. `title: string` admitted `''` on both arms, rendering a
  link announced as "link" and nothing else. Nothing in the type could stop either,
  and the Component's own JSDoc claimed that it could.
  
  An anchor with an empty `href` is a control a keyboard can reach and cannot operate,
  so the fix is at the tree rather than at the rendering: one pass over both `nav` and
  `toc` at the top of `DocsShell`, before anything renders, and a **page** with a
  blank address throws, naming the tree and the entry. Only the page arm is refused. A
  group with no address has a documented rendering, and a page has nothing to render
  in place of the link, so a label there would hide a page the tree is missing rather
  than report it.
  
  **Blank counts as absent, and that is required rather than pedantic.** All three
  consumer adapters write `url: node.index?.url ?? ''` for a folder with no index, so
  on the group arm `''` is the documented "no route" state and must render as a label.
  
  **A second bug surfaced while fixing the first.** `containsHref` read the group's
  address directly, and `under('', currentHref)` is `currentHref.startsWith('/')`,
  which is true for every absolute address. Treating `''` as "no address" in the
  renderer without fixing this would have made every label-only section claim to be
  the current one at once, so it reads through the same helper the renderer uses.
  
  The rail and the pager now ask one function whether an entry is a destination, so a
  row that is a label on the rail cannot become a neighbour in the pager.
- 932ce96: Add the feedback substrate: Spinner, Toast and the Empty State Block
  
  Three Items, and the one that changes an existing Component's behaviour is the
  `Toast`.
  
  **A pause holds the remaining time rather than restarting it.** A reader who
  hovers or focuses a toast for ten seconds gets the four seconds they had left, not
  four fresh ones, because a rest is a fact about the reader and the countdown is
  about the content. Restarting the clock on every pointer move means a toast can be
  held open indefinitely by a reader who simply rests on it, which is the opposite of
  what a pause is for.
  
  **`duration` defaults to 4000 with its reason, and `0` turns the clock off.** A
  toast that vanishes before a screen reader has finished announcing it is worse than
  no toast at all, and a toast that never leaves strands the reader. Both are
  judgements about the reader rather than about the content, which is why the
  default is stated and overridable rather than fixed.
  
  **`closeLabel` is required with no default**, and it is the only surface in the
  package where a default is wrong rather than merely unhelpful. A toast arrives on
  its own initiative, with no button the reader pressed and no context to carry an
  implication about the product's language, so four products in two languages cannot
  all be told the control says "Close". A default is right when the caller may
  override it; here the string is the whole of the contract and guessing it is
  guessing a product's words.
  
  **The enter and leave are three phases with the handoff on the element's own
  `transitionend`**, filtered to `opacity` and with no second clock. Two timers for
  one animation is two things to keep in step, and a mismatch shows as a toast that
  fades and never goes.
  
  **`Spinner` is a server Component.** It holds no state, runs no hook and attaches
  no handler, so the client directive would be a claim about work it does not do. Its
  JSDoc states the three-way difference from `Progress` and `Skeleton`, because
  "reports a position", "has the shape of what is arriving" and "something is
  happening" are three different claims and the usual failure is using the third when
  the first or second is what the reader needed. The honest reason a spinner is often
  wrong is layout shift: it hides the shape of what is coming.
  
  **`EmptyState01` requires a `reason` closed to three values**, because
  `first-run`, `no-match` and `not-permitted` want different words and different
  actions, and a consumer who cannot say which kind of empty they have writes "No
  data", which is the state this Block exists to end. It throws rather than shipping
  a button that lies, following the `instrument-panel-01` precedent.
  
  ## Nothing was deleted, and that is a finding
  
  The fourth part of this ticket was to remove a superseded `empty` entry. The search
  was exhaustive across `packages/tokens/src`, the emitted tokens, the catalogue, the
  registry and the whole tree, and there is no `empty` token, no `empty` Component and
  no `empty` catalogue entry to remove. It was already resolved: `DESIGN.md` records
  that the old `empty` Component "returns as `empty-state-01`, a Block", and the
  change note that renamed it is in the history. Nothing was invented in order to
  have something to delete.
- 932ce96: Add the form substrate: combobox, calendar, date picker, number field and the rest
  
  Nine Items, and the one that changes an existing Component's behaviour is the
  `Combobox`.
  
  **Typing never discards a choice.** A field showing exactly the chosen label is
  not narrowing anything, so "chosen and filtered out" is not a reachable state: the
  answer changes only on an explicit choose or an explicit clear. A combobox that
  empties its own selection as a reader types is the usual failure, and it loses
  data silently.
  
  **`Command` is the leaf row and it ranks nothing.** `matchRange` is a prop, so
  whoever filtered the list decides where the match fell, and one command object can
  be spread onto the row with its `keywords` accepted and never rendered.
  
  **`Calendar` keeps a disabled date drawn and in the arrow path, and refuses to be
  chosen.** A date that is simply absent is indistinguishable from a grid that
  failed to render that week, and a reader paging with the arrows should not have
  the path change under them.
  
  **`DatePicker` reseeds the month on show from the chosen value**, so re-picking a
  date in another month does not silently reset the grid to the month the caller
  created the field in.
  
  **`InputGroup` puts the focus on the control and the ring on the control.** The
  frame is a `div` and is never focused, because putting the ring on a wrapper is how
  an indicator ends up around the wrong box.
  
  **`NumberField` clamps a value as it arrives, not only as it is typed**, and an
  empty field reports `null` rather than zero. Base UI clamps typing and refuses the
  steppers past a bound but lets an out-of-range `value` straight through, so the
  clamp is applied on the way in and the consequence for a controlled consumer is
  documented: `onValueChange` is the authority.
  
  **`OneTimeCode` holds the code as one value, not six.** Backspace removes a
  character from the string and the rest close up, which is the only rule for an
  empty box that is not wrong for somebody. Base UI's own field strips the label from
  the first segment on purpose, so a visually hidden `<label for>` is rendered
  instead, and its steppers are put back in the tab order because an announced
  control a keyboard cannot reach is worse than a second stop.
  
  **`Form` makes the error and the way out of it one unit.** `FormError` draws the
  message and the caller's `action` in a single live region that is in the document
  before either of them, so a server error that arrives with the form is announced
  rather than appearing silently.
  
  **`Label` keeps the required mark as decoration.** The control's own `required` is
  what is announced and what the form enforces, so a second signal that says
  something slightly different is the thing to avoid.
  
  ## The ranking is now one module, not two surfaces' private copy
  
  `locate` and `RANKS` moved to `packages/ui/src/lib/rank.ts`, and the `Combobox`
  imports them from there rather than from the `CommandPalette`. A command palette
  and a combobox that each carried their own scorer would agree for a month and then
  diverge on the case nobody thought about, and a reader would find a query that
  floats to the top in one surface and sinks in the other. The first version put the
  scorer inside the palette and the combobox reached into a composite for it, which
  compiles and typechecks and is still wrong: the next surface to need one has no
  honest module to import, and the tempting answer is to copy the one it can see.
- 3260391: A hero action is the element you asked for, and a product row can carry its own sentence
  
  **`HeroAction` is a union, so a wrong action is a compile error.** It was one shape
  with an optional `href`, which made both likely mistakes silent. `{ label: 'Start
  free' }` compiled and rendered a primary button that went nowhere, and a hero's
  first action is almost always a link, so that is the likely one and it looks
  correct on the page. `{ label: 'Start free', href: maybeUrl }` compiled too, and
  rendered a button whenever `maybeUrl` was `undefined`, which is a runtime branch the
  type said nothing about.
  
  So the link arm **requires** `href` and the button arm **forbids** it, as
  `href?: never`. The second is the one worth having: a value that is sometimes a
  string and sometimes `undefined` is now a type error rather than a button. That is
  the ticket's "a caller should not be able to get it wrong silently", and it is a
  type rather than a runtime branch, which is the criterion the ticket asked for.
  
  **The forward arrow now follows the element, not the position.** It was
  `index === 0`, so an inert button was the one control in the action row wearing the
  mark that says it can be followed. A first action that is genuinely a button gets no
  arrow, and a second action gets none even when it is a link, because the arrow marks
  the row's one primary destination.
  
  The default **variant** stays positional, deliberately, and the two now move
  separately. What looks primary is a fact about the row's shape; whether it navigates
  is a fact about the element. Asserting they do not move together is the point,
  because the arrow used to follow position for both.
  
  The ticket's claim that the Block "renders every action as a plain `<Button>`" was
  stale, the way the Cta01 one was: `CtaLink` had already fixed the rendering. What
  was left was the half that had not been fixed, the type, plus the arrow and a test
  file, which did not exist. Eight tests assert the rendered element for each arm, the
  negative as well as the positive, the arrow on a link and its absence on a button,
  and `newTab` with its `rel`.
  
  **`ProductGrid01Product` gains an optional `detail`, and the JSDoc settles which
  level a sentence belongs at.** The documentation previously said a second line
  "belongs above the grid in `description`, where it applies to the set". That is true
  of a sentence about the set and false of a sentence about one product, and the
  company site had five products each carrying a sentence that was true of one and
  vacuous beside the other four. The migration folded nothing in, so three published
  sentences were dropped and the ledger recorded the loss as a catalogue gap rather
  than papering over it with a copy edit.
  
  Both levels now exist and the question to ask is written down: **does the sentence
  survive its neighbours?** A `description` would be equally true if you deleted any
  one row. A `detail` is false, or vacuous, beside the other four. A tagline is the
  shortest true thing about a member and reads the same in every row, which is what
  distinguishes it from a `detail`.
  
  A `detail` is drawn only when passed. A row that reserved the line would push every
  row below it down by one, and this is a stack of full-width rules where a ragged
  left edge is the most visible thing on the page. Six tests render both shapes,
  because a test asserting only the new field would pass on a Block that had quietly
  stopped drawing the grid-level description, which is the half every existing caller
  depends on.
  
  **Two proofs that the new tests can fail.** Reverting the arrow to `index === 0`
  fails exactly one case, the one the defect lives in. Reverting
  `childLevel(headingLevel)` to a hardcoded `h3` in the card-title work fails two.
  Neither defect would have been caught by an assertion of the shape the ticket
  described.
- 4650aff: Add `Meter`, so a bounded measurement can show the limits it is approaching
  
  A disk at 95 percent and a test at 95 percent are the same reading until you say
  where the line is. Prism had a Progress for a task moving toward an end whose
  length is not known in advance, and nothing for a quantity that already has an
  answer against a limit the caller knows.
  
  ```tsx
  <Meter
    value={97}
    label="Storage used"
    valueText="97 gigabytes of 100"
    thresholds={[
      { at: 80, tone: 'warning' },
      { at: 95, tone: 'destructive' },
    ]}
  >
    <span>97 of 100 GB</span>
  </Meter>
  ```
  
  **The thresholds are the design.** A fill on its own is one number, and a number
  with no limit beside it cannot be acted on. Drawing the caller's own limits as
  notches on the track puts the boundary next to the reading, so a consumer passing
  a latency budget gets a latency budget rather than a generic bar filled to a
  similar fraction. The Component has no opinion about which numbers matter.
  
  **It stays neutral below every threshold.** It can see that a value is 40 percent
  of a maximum; it cannot see that 40 percent is a problem. The same number is
  routine on a latency budget and urgent on a disk quota, so a Component that
  coloured itself would be making a claim about the caller's product on the
  caller's behalf.
  
  **It is drawn as a hairline with ticks, not as a bar.** The Progress in this system
  is a two-pixel rounded trough, and a Meter that looked like one would be read as
  one. The difference is visible before it is read.
  
  `role="meter"` rather than `progressbar`, which is the ARIA distinction the whole
  Component turns on, and assistive technology reports the two differently. It is
  not a live region: the change that moved the reading is usually the thing worth
  announcing, so a consumer that wants it announced wraps it in a `LiveRegion`.
  
  Two failures are handled rather than rendered, because neither is visible in a
  screenshot. A value past the maximum is clamped to the track instead of drawn
  past its end, and a scale whose minimum equals its maximum draws an empty track
  instead of a `NaN` width, while still measuring.
- 932ce96: Add the overlay and menu substrate: alert dialog, context menu, menubar, sheet
  
  The eight Items that every menu-shaped surface in a product otherwise hand-rolls.
  Each is composed on the Base UI primitive rather than reimplemented, because focus
  trapping, portals, dismiss-on-outside-press and escape handling are four behaviours
  that are already correct there and four chances to get one wrong here.
  
  Each one makes a decision a consumer would otherwise make badly:
  
  - **`alert-dialog`** removes dismissal from the *type*, not just the default.
    `modal` and `disablePointerDismissal` are omitted from its props, so a caller
    cannot pass a value that re-enables outside-press dismissal on a surface whose
    subject is a decision. Escape still closes, and there is no corner X, because an X
    is a third answer to a question with two. `AlertDialogAction` is its own part,
    styled destructive by default, because the one button that must exist is that one.
  - **`context-menu`** knows which rows are commands and which are destinations.
    `ContextMenuItem` is a `div role=menuitem`; `ContextMenuLinkItem` is a native
    anchor. Two parts rather than one, so the "open in a new tab" case cannot be a div.
  - **`hover-card`** can never be the only route to what it shows, which is what makes
    its delay safe. The trigger is a real anchor, so a long delay costs a reader
    nothing, and `delay` is a prop because a pointer rest is a fact about the reader.
  - **`menubar`** is one Tab stop and owns the arrows inside itself, and it requires a
    `label` because nothing announces a bar until focus lands on it.
  - **`navigation-menu`** knows it holds links, so it ships no command part at all, and
    a closed group holds no links with `keepMounted` as the stated seam.
  - **`sheet`** is the Dialog with an edge. `side` is required and excludes `center`.
    All six overlay behaviours are inherited, not reimplemented, and a sheet dismisses
    on an outside press, which is the contrast with the alert dialog.
  - **`collapsible`** wires the trigger and the region with the library's own
    `aria-controls` and `aria-expanded`, and unmounts the closed panel so find-in-page
    and a screen reader see the same page the reader does.
  - **`resizable`** puts the whole behaviour on a focusable `separator` with a value,
    and remembers nothing: the position is a prop and a callback, because a design
    system cannot know a reader's panes.
  
  **`resizable` is not composed on Base UI, because Base UI 1.8.0 ships none.** The
  package's exports were enumerated and there is no `./resizable` and no `Resizable*`
  symbol, so the separator role, the focusable-divider keyboard model and the pointer
  drag are authored here. That is the one hand-rolled overlay in the batch, and it is
  confined to the three things an overlay must not reimplement, none of which a
  divider needs. It should be revisited when Base UI ships one.
  
  The focus-indicators gate test no longer pins which slot happens to sort first in
  the composite-widget bucket, nor the exact excluded total. Every additional menu in
  the package adds members to that bucket, so both were tests that failed when a
  correct Component was added. The count is now bounded from below, which is the
  invariant that holds as the tree grows.
- e14a903: `ProcessFlow01`: a pipeline of any length, drawn in order across as many lines as it needs
  
  `ProcessRail01` holds two, three or four steps and refuses a fifth in its type, and
  that decision is not in question. A rail is a claim about a sequence on one line, and
  a rail that quietly dropped a step to fit a width would be a diagram of a process that
  is not the process. A company site states six stages and was drawing them as a grid of
  short points, where the six ordinals and the terminal label were lost: a set read
  where a sequence had been.
  
  So the repair is a second shape rather than a wider tuple. Raising the rail's ceiling
  to six would have made the fourth column unrepresentable as a type error, which is
  the property that made the original decision good.
  
  **It is one ordered list, and the layout is built around that.** A flow that wrapped
  into a list per line would be several lists, and a screen reader would announce three
  lists of two, which is precisely the set-where-a-sequence-was this Block exists to
  prevent. So the stages are one `<ol>` and the wrapping is done by the grid. That has a
  consequence worth stating: the Block never learns where a line broke, and therefore
  cannot draw anything that is only correct on the widest screen.
  
  **The ordinal is the continuity mechanism, and it is treated as one.** It runs
  continuously from `01` to the last stage and it is stated as text rather than only
  drawn, so a reader who lands on stage four hears `04` and knows it continues stage
  three at whatever width they are using. Nothing else in the Block is load-bearing for
  the sequence, and that is why nothing else needs to know where the line broke.
  
  **The thread is a line through the stages, not a box around each one.** Each stage
  draws a top border and the grid separates them by a single pixel, so a run of stages
  on one line reads as one line broken by hairline gaps and the gap between two lines is
  wider. It is the rail's technique, and it is chosen here for one reason: it holds at
  any column count, including the single column a phone gets, without the Block knowing
  anything about it. A connector drawn between a stage and its successor would need the
  column count to be right and would be wrong at every width the type does not describe.
  
  **`stages` is an array and `columns` is a prop**, which is the split the ticket asks
  for. The length is content and the grid carries it; how many sit on one line is
  layout, and a caller who has to state both has to keep them in step by hand.
  
  **A flow of fewer than two stages throws.** One stage is a label, not a sequence, and
  the line the Block draws through it would claim a sequence that is not there. The
  message names `ProcessRail01` as the answer for two.
  
  ## The proof that the tests can fail
  
  The two assertions that matter are structural rather than visual, and each was proved
  by writing the mistake it exists to catch:
  
  - An ordinal that restarts per row, which is what a per-row implementation does, fails
    two cases: the continuous-ordinal assertion and the terminal-label one, because the
    last stage is then no longer the one the label is attached to.
  - A list nested per group of three, which is the set-where-a-sequence-was failure
    arriving through the markup, fails four.
  
  An assertion that the flow "looks like" a sequence would have passed both.
  
  The stage names are deliberately **not** headings. The sequence is the list, and
  promoting six stages to headings would put six entries in the outline for one process,
  so the section title is the only heading this Block renders.
- 4650aff: Add `RunConsole01`, a run as a heading, a budget and the steps that got there
  
  The surface the fourth Kind exists for, and a Block rather than a Component
  because a run console is not one thing: it is a measurement beside a sequence
  beside a stream, and a reader needs all three in the same frame to answer the
  only question they have, which is whether the run will finish and what it is
  costing.
  
  ```tsx
  <RunConsole01
    title="Nightly reconcile"
    streaming={running}
    copy={{
      budgetLabel: 'Budget spent',
      budgetValue: (value, max) => `${value} of ${max} credits`,
      stepsLabel: 'Run steps',
      title: 'Run',
      waiting: 'Waiting for the first step',
    }}
    budget={{ value: 4200, max: 5000, thresholds: [{ at: 4500, tone: 'warning' }] }}
    steps={steps}
  />
  ```
  
  **It reimplements nothing.** The budget is a `Meter`, which draws the limits the
  caller named and stays neutral below all of them. The steps are a `Timeline`, which
  draws each duration to scale against the slowest one. What the Block adds is the
  arrangement, and two facts belonging to neither component: a run with no budget
  gets no budget meter, because a local run has no ceiling to be near and an empty
  meter is a measurement of nothing that is invisible because an empty meter looks
  like a meter; and the budget sits above the steps, because the first question about
  a run is whether it will finish and two columns would make the reader choose.
  
  **The live region exists only while the run is arriving.** A test caught this. The
  first draft wrapped the steps unconditionally, which left a live region on the
  page for a run that had already finished: it announces nothing on mount, but it is
  still there, and a later re-render with different steps is an unrelated change it
  will announce. Mounting it when the run starts is also the order that does not
  lose an announcement, because the region is on the page before the first event
  arrives, which is when a screen reader is listening. It wraps the steps and not the
  budget, so an append does not re-read the spending every time.
  
  **`LiveRegion` is a server Component, and that is a correction.** It shipped in
  0.8.0 carrying `'use client'` while reading its props, holding no state, running no
  hook and taking no event handler. The directive was a claim about work the
  Component does not do, and sixteen of forty-one components in this package are
  client. A live region is announced by the browser's own mutation observer rather
  than by JavaScript, which is the reason it is a good primitive: it works in a
  server-rendered page.
  
  ## The client budget
  
  The whole-tree client bundle measures **108.1 KB** with this branch's components
  in it, against a 116 KB ceiling, and the five components here cost about **0.1 KB**.
  
  That is worth stating plainly, because the number looked very different for a
  while. An earlier draft of this branch reported that the components added 2.3 KB,
  crossed a 92 KB ceiling, and needed the ceiling raised. That measurement was taken
  against a gate whose roster read two directories, and it was wrong for the same
  reason the old ceiling was: 53 emitted client modules were never read. The roster
  has since been widened to the whole tree, the honest figure is 108 KB, and these
  components land inside the existing ceiling with about 8 KB of headroom.
  
  **No ceiling change is proposed here.** The one that was drafted has been dropped
  rather than applied, because it would have moved a number to accommodate a
  measurement that was itself measuring the wrong set of files.
- 3260391: `StackGrid01` names the real product behind a codename, and `Cta01` states the rule it enforces
  
  **`StackPart` gains an optional `realName`.** The value goes inside the tile the
  Block already draws, so it is an additive optional field, matching `ProductGrid01`'s
  `pack` and `StatusLedger01`'s `detail`. It renders only when passed: a tile that
  reserves a line for absent content is a layout shift on the first thing a reader
  scrolls to, and because the grid is a grid, an empty line in one column would also
  knock the row's baseline out for every tile beside it. Both are asserted, the
  second by counting elements rather than by checking a class.
  
  **`Cta01`'s JSDoc told consumers the opposite of the truth.** It said a panel wants
  `default` or `secondary` and never `outline`, which was the answer *before* the
  `outline` variant was given its ink, and it contradicted the code forty lines below
  it, where the second action defaults to `outline`. A consumer reading the type would
  have been actively misled. The settled rule is the inverse on the first variant:
  `secondary` and `outline` are both fine and `default` is the one to avoid, because
  the band is `bg-primary` and `default` fills with `--primary`, so a default action
  on this band is the band's own colour against the band's own colour. Its label is
  legible, because `primary-foreground` on `primary` is a gated pair, and the control
  has no edge, which is a different defect and the reason the sentence is about the
  fill rather than the text.
  
  **A test that measured a pair it believed in.** The existing resolved-ink test
  asserted the pair the test itself thought the defaults resolve to, so it stayed green
  on a Block that had stopped asking for it. The new case renders `Cta01` with no
  explicit variant, reads the utilities off the two anchors, maps each to the token it
  names, and resolves those tokens from the emitted CSS. It asserts the resolved pair
  rather than the class string, because a class-string assertion passes on a token
  change, and it adds two things a ratio cannot see: that the ink is stated rather than
  inherited, and that the fill is one the band is not.
  
  The ticket's single lavender-dark figure understated the blast radius. The base pack
  failed in **both** modes, at 1.00:1 and 1.01:1, and seven of twelve combinations were
  affected. It is 13.59:1 or better in all twelve now.
  
  **The acceptance criterion asked for the wrong instrument.** It asked for a row in
  the token contrast gate, and that gate structurally cannot see this class of defect:
  it measures token pairs, and what failed was a component declining to use a value it
  was relying on by accident. `check-variant-ink.mjs` is the gate that holds it, and it
  already existed.
- e14a903: The fourth Kind: `live`, a surface whose content changes without a navigation event
  
  **This is a breaking change, released as a minor: 0.11.0.** `CATALOG_KINDS` gains a
  member, so a consumer switching exhaustively over `kind` is broken. A minor is the
  right line for a breaking change from a `0.x` version, where anything may change at
  any time, and taking 1.0.0 would declare the public API stable rather than describe
  this change. `CONTRIBUTING.md` says a breaking change is a `major` bump, so this is
  the one place the convention and the record disagree; the disagreement is deliberate
  and `DESIGN.md` carries it with the reasoning.
  
  **A `live` surface is what the other three cannot express.** A Component, a Block and
  a Page are all rendered from props, and props arrive when the caller says so. A run's
  event log, a monitoring view, anything fed by a socket, changes on its own. That is
  the whole of the fourth Kind, and it is why `RunStream01` is the first client
  Component in the package: a surface that receives events owns the subscription that
  delivers them, and that is not an accident of implementation.
  
  **Prism owns the surface, the consumer owns the transport.** `subscribe` is a
  function the consumer supplies and a function it tears down. There is no socket, no
  endpoint, no retry policy, no persistence and no provider to mount, so a consumer
  that already has a connection passes it in and one that does not has not acquired a
  client runtime by importing this.
  
  **Four transcriptions were found by the compiler rather than by a reader**, which is
  the argument for the ties that already existed. `STORE_KINDS`'s `_KindsMatch`
  assertion fired on the first edit. The exhaustive `KIND_LABELS` record added
  earlier fired the next, and adding a Kind is now a compile error in both places. The
  corpus builder's `KIND_SEGMENT` produced a mirror path of `undefined` and the
  `llms` gate reported it. And the site's three copies of the Kind labels were
  collapsed into one table, so the fourth Kind is one edit rather than three.
  
  **One divergence is deliberate and named.** A `live` surface ships as
  `registry:block`, because the `type` field belongs to the shadcn registry schema,
  which has no live surface and rejects a type it does not know. The **Kind** is ours
  and is `live` in `CATALOG_KINDS`, the corpus, the MCP tools and the site's Sections.
  The registry is a derived internal artefact, never served and never an install lane,
  so the two vocabularies are allowed to differ because only one of them is ours. The
  catalogue gate carries it as a named exception keyed on the Item's own `source`, so
  the exception cannot drift from the thing it excuses, and the other 103 items are
  still compared strictly.
  
  **The Section plurality rule is gone, and two Sections is why.** It read that a
  Section holding Items is plural. `patterns` broke it from the prose side and `live`
  from the catalogue side, because `components`, `blocks` and `pages` are plural nouns
  and `live` is an adjective with no plural. A rule two of nine Sections decline is a
  convention, not a law, and a second exception would have invited a third. What is
  asserted instead is the fact underneath it: every Section is registered once, in the
  root ordering, at a segment the manifest agrees with.
  
  ## The proof that the tests can fail
  
  `RunStream01`'s fourteen tests are proved by writing the mistakes they exist to catch.
  Appending instead of sorting, which is the reconnect bug, fails the ordering cases.
  And three defects were found by the tests rather than reasoned about in advance:
  
  - **`statusLabel` rendered twice.** The heading fell back to it when no `title` was
    given, so "Failed after 3 attempts" was the surface's subject *and* its state. A
    status is not a heading.
  - **`initial` was a trap.** It read like the current event list and quietly seeded
    only once. It now also *reseeds* when `resubscribeKey` changes, which is what a
    second run in one surface means, and the log clears with it rather than the old
    run's events growing the new run's.
  - **A `setNewest` before its declaration**, which the run-switch test caught as a
    temporal-dead-zone error and which no type checker in this repository would.
  
  **A `live` surface is budgeted, not exempted.** A Block composes Components, so its
  own client figure restates theirs. A live surface is the only client code a consumer
  pulls in *for itself*, so it has a row: 10 KB, of which `ScrollArea` is 8.1. The
  figure is set above the measured size, because a budget below it is a wish.
- 4650aff: Add `Timeline`, so a run of events can be read for where the time went
  
  A run's events in order answer "what happened" and are silent on the only other
  question anyone has about an agent run, a deploy or an import: which step was
  slow. Today that means reading every number and doing the arithmetic.
  
  ```tsx
  <Timeline
    entries={[
      { id: 'plan', title: 'Plan', duration: 900 },
      { id: 'read', title: 'Read feed', duration: 4200 },
      { id: 'edit', title: 'Edit source', duration: 1200 },
      { id: 'done', title: 'Ready' },
    ]}
    label="Run steps"
  />
  ```
  
  **The bars share a left edge and are scaled against the longest step in the run.**
  That is the whole idea, and the relative scale is the deliberate choice: the shape
  of the run is the question, and a shared zero baseline would be a second axis
  nobody reads. The consequence worth stating is that the bars answer "which step was
  slow" and deliberately do not answer "how long did the run take", because only the
  caller knows whether its steps ran sequentially or overlapped.
  
  **A step with no duration draws no bar.** A run's opening event has no length, and
  a zero-width bar beside it would read as "this was instant" rather than "this has
  no duration", which are different claims and only one is true.
  
  **It is an ordered list, so the sequence and the count are in the accessibility
  tree.** The marks and spine are `aria-hidden` on the rail that holds both, and the
  entry's own words carry the state, so nothing depends on a reader distinguishing
  the marks. It is not a live region: a run still arriving is normally wrapped in a
  `LiveRegion` by the caller, because announcing the list itself would re-announce
  the whole run on every append.
  
  Three degeneracies are handled rather than rendered, and all three are invisible in
  a screenshot: a run where no step reports a duration draws no bars rather than
  dividing by nothing, a zero duration does not win the longest-step comparison and
  scale everything else away, and the spine stops at the last entry rather than
  trailing past the end of the run as though a step had not arrived.
  
  The four states are a different vocabulary from the four product-capability tiers
  a `StatusLedger01` row carries, and they are two lists about two subjects rather
  than two lists about one: a `planned` agent run is a category error and a `failed`
  capability is a category error, which is the test that tells them apart.

## 0.10.2

### Patch Changes

- `Hero01`'s headline and supporting line take a node rather than a string
  
  `SectionHeading` has always taken a `ReactNode` for both, so a `string` here made
  this Block the odd one out rather than making it stricter. Three of the five
  product sites set the emphasised word in their own mark inside the headline, so
  the narrow type would have cost each of them the emphasis or a second component.
  
  A widening, and additive. Every string a site renders is still the site's own, and
  `check-block-copy.mjs` still holds this Block to shipping no copy of its own.

## 0.10.1

### Patch Changes

- A drawing's data props accept a read-only array
  
  `PulseGraph`, `PulseSeries` and `Diagram` took `SomeNode[]` rather than
  `readonly SomeNode[]`, so a consumer whose content is held as `as const` had to
  copy the array at every call site to satisfy the type. Every NaniSoft product site
  holds its landing content as `as const`, so the copy was not optional: the first
  consumer to compose a running hero had to write `nodes={[...FIGURE.nodes]}` to get
  it to compile, which is a cost in exchange for nothing.
  
  The props now take a read-only array. This is a widening, so it is additive rather
  than breaking, and it is the correct shape for a prop that only reads its data: a
  Component that mutates an array a caller passed is a Component that has taken
  ownership of it, and none of these three do.

## 0.10.0

### Minor Changes

- 75434f8: Add a running figure to the system, and the ambient cycle scale that prices it
  
  The system had one law of motion: motion is state feedback, on an 80/160/280
  millisecond scale, and there are no keyframes anywhere. That law was right and
  it held. It also meant a product page could say what its product does and show
  nothing about it, which is what happened to four sites at once.
  
  This adds the second law, and it is a separate law rather than an exception to
  the first. Feedback is a response to something the reader did. A cycle is a
  demonstration of something the system does, and no reader is waiting for it.
  The test for which one a motion is does not require taste: stop the animation
  and ask whether the figure is still true and still legible.
  
  **New Components**
  
  - `PulseGraph` draws a running system: named nodes, the relations between them, a
    marker travelling a rail, and a breathing focus. A node's `lane` says it is a
    stage in a sequence, which draws the rail; a node with no lane is a field.
    `carries` on a relation says the line is carrying something, and draws a head
    at its end so the claim survives motion being off.
  - `PulseSeries` draws a live instrument: columns rising out of a caller-named
    baseline, with a reticle crossing them once per cycle. The values are the
    caller's own and the tallest sets the scale.
  - `SignalField` is a field of marks: the atmosphere a figure is drawn over.
    Decorative by default, still unless asked to drift, and honestly named as the
    one component in the system that is texture.
  
  **`Hero01` gains the band it was missing**
  
  All four sites hand-wrote the same two-column grid, each with its own gap and its
  own breakpoint. It is now the `instrument` slot, and an action naming an `href`
  renders as a real link rather than a button that goes nowhere. The centred form
  is unchanged, so this is additive.
  
  **New tokens**
  
  `ambient` and `ambient-ease` are two closed groups measured in seconds, separate
  from `duration` because folding them in would have made one name mean both 280ms
  and 7.2s. The emitted contract asserts the closed set and fails any cycle under
  one second, because a sub-second cycle is a flicker and no value in the 80 to
  280ms band could ever have caught that.
  
  **What this does not change**
  
  Nothing is hidden. No ambient rule sets `opacity: 0` and nothing waits for a
  script, an intersection or a timer, so every figure is complete at first paint
  and a consumer needs no exception to enable the `hidden-state` gate. Reduced
  motion is one `animation: none`, and because every resting state is the full
  form, that reader gets the same figure, still. All three are server Components,
  so this adds zero bytes of client JavaScript.

### Patch Changes

- cb16073: A variant that sets its own fill sets its own ink, and `outline` now says which
  
  `Button`'s and `CtaLink`'s `outline` variant carried `bg-background` with no `text-` for the life of the package. On the page ground and on a card the omission was invisible, because the ink a control inherits there is `foreground` and `card-foreground` is equal to it in all twelve pack and mode combinations, so the variant was correct everywhere the design system itself placed it and wrong everywhere else.
  
  `Cta01` draws its band as a filled `bg-primary` surface with `--primary-foreground` as the band's ink, and defaulted its second action to `outline`. The second action was therefore `--background` behind `--primary-foreground` and measured **1.00:1 to 1.10:1 in seven of the twelve combinations**: the base pack in both modes, where light mode pairs `#ffffff` with `#ffffff`, and all five pastel packs in dark mode. The button was in the document, focusable, announced, and unreadable. It was found by resolving computed values in a browser, because neither the class name nor the token contract says anything about it.
  
  The fix is `text-foreground` on the variant, which is a no-op on the page ground and on a card and correct everywhere else. Measured across all twelve after the change: lowest is 13.59:1.
  
  A consumer that passed `variant="secondary"` on that action, as the product site did, saw no difference and needs no change. The default is unchanged, deliberately: `outline` reads as one filled action and one alternative, and it is now a safe default because it carries its own ink rather than because it was made to stop.
  
  Two gates hold it, and neither could have caught the original:
  
  - `check:variant-ink` fails a variant whose own fill has no `text-` utility of its own, read from the source. It reads source rather than the emitted stylesheet on purpose: Tailwind only emits a variant something uses, so the sheet is a record of what was chosen rather than of what is available. A state fill such as `hover:bg-accent` is exempt, because exempting it is the difference between a rule that finds the defect and a rule nobody can run.
  - a test resolves the pair from the emitted token CSS for all twelve combinations rather than asserting a class name, and pins the seven that used to fail by name. A test written over class names would have passed against the broken button, because the class name never changed; only the resolved pair did.
  
  `Cta01Action`'s `variant` now states which weight a panel wants and why, with the measurement, so a consumer does not have to discover it.
- Updated dependencies [75434f8]
  - @nanisoft/prism-tokens@0.10.0

## 0.9.0

### Minor Changes

- 93758a6: The face ships with the package, so a site writes one property for its typeface
  
  `@nanisoft/prism-ui` declared `--font-sans: Inter, ui-sans-serif, system-ui, ...` and shipped no font file. Naming a family is not shipping it: the first entry resolved to nothing and every page fell through to the platform's UI face, which is the one face a design system never means by its first choice. All four consumer sites were compensating with their own custom property and a build-time network fetch, and the company site had already shipped that way by accident.
  
  The face is here now, as three latin roman weights with the licence beside them, and the `@font-face` sources are relative to the emitted stylesheet so they resolve from a consumer's install rather than from the consumer's origin. That last point is the old line's failure exactly: it emitted the face at an absolute path, which resolved against whichever site imported it, and the face silently failed in all four repositories.
  
  A consumer's own override is now unnecessary rather than merely discouraged. `--font-sans` resolves to a face this package ships, so a site that deletes its `--font-sans` override still renders in the design system's face rather than in the platform's.
  
  Three gates hold the arrangement, and none of them is discipline:
  
  - `check:typeface.mjs` fails a token family that names no face this package ships and no family the reader's own machine provides, read from the **emitted** stylesheet rather than the source. The original defect was invisible in source: the rules shipped, the subsets were preloaded, and only the class carrying the variable was missing, so the family resolved to nothing at computed-value time with no error anywhere.
  - the same gate fails an `@font-face` source that is absolute or a web-root path, which is how the old line failed silently.
  - the build refuses to emit a stylesheet that names a face it did not copy, so a package cannot ship a sheet pointing at a file that is not in the tarball.
  
  The face is 70.7 KB and every consumer installs it whether or not it renders a page, because a subpath does not reduce install size. That is the accepted price of one package instead of two.
  
  The weight axis is absent, deliberately. The design system retired the width axis, and optical sizing, which it approximated, is the browser's initial behaviour, so a file carrying a width range is not the file this design asked for. 700 is absent for a second reason: the authored scale emits it and the shipped source renders it nowhere, and a 23.8 KB file no page renders is 23.8 KB every consumer downloads forever.

## 0.8.0

### Minor Changes

- 86cbc20: The accessible name a control announces is now a prop, so a consumer can localise it
  
  `Pagination`, `Dialog` and `Breadcrumb` each shipped an `aria-label` that a
  consumer could not change, and `ProductSwitcher` shipped a `label` default that
  put the word "Products" into every consumer's navigation. A consumer could
  localise the visible text of a pagination step and not the name a screen reader
  announced for it, which left a control that looked localised and was half of it.
  
  What changed:
  
  - `Pagination` takes `label` for the region name, and each of `PaginationPrevious`
    and `PaginationNext` takes `label` beside its existing `text`, so the visible
    word and the announced name move together.
  - `Dialog` takes `closeLabel` for the built-in close control, so a localised
    dialog no longer announces "Close" in a product that never uses that word.
  - `Breadcrumb` takes `label` for its region name.
  - `ProductSwitcher` no longer defaults `label`. A switcher with no `label`
    renders a navigation with no accessible name, which is a real state the caller
    resolves, rather than one that is quietly wrong.
  
  Every new prop keeps the word Prism would have used as its default, so nothing
  changes for a consumer that never set one. The one behaviour that does change is
  `ProductSwitcher`'s, and it is the point: the default was a claim about a
  consumer's product that the prop existed so they would not have to make.
- b31e444: Ship the consumer gate kit, so a cross-repository law reaches a consumer in one release
  
  The four repositories that consume this package coordinated through a prose
  contract mirrored in four files. It could not be enforced, because prose cannot
  fail, and it had already drifted: two sites that mattered held three
  implementations of one rule and one of the three rules was false.
  
  The laws are now the failure messages of gates in this package, and a consumer's
  repository holds only its own data.
  
  ```sh
  pnpm exec prism-gates                 # every gate prism-gates.json names
  pnpm exec prism-gates --gate=links    # one gate
  pnpm exec prism-gates --json          # machine-readable, for a test
  ```
  
  Configure it with a `prism-gates.json` at your repository root. A consumer holds
  its stylesheets, its pack map, its coverage floors, the destinations its own
  corpus gets wrong, and the custom properties its own build supplies. It does not
  hold the wording of a rule, because a wording held in four places is four rules
  that will disagree.
  
  The gates are `pin` (the design system is an exact version, and the token package
  is this package's dependency rather than yours), `retired-line`, `stylesheet-ownership`
  with `token-read`, `links`, `pack-boundary`, `hidden-state` and `runtime-token-read`.
  
  **This release adds the `gates` export subtree and a `prism-gates` binary, and
  adds `gates` to `files`.** It also means a consumer no longer needs to declare
  `@nanisoft/prism-tokens`: resolve it through this package, which requires it at an
  exact version, and the pair cannot be mismatched. Removing the token package from
  a consumer's `package.json` and from its `pnpm-workspace.yaml` is part of the
  adoption; the `pin` gate fails on either.
  
  The kit is outside `dist/` on purpose. It is a build-time program for another
  repository and must never enter a consumer's module graph or its bundle.
- 86cbc20: Add `LiveRegion`, a region that announces what just changed in it
  
  Prism had no live region at all, so a result list that filtered as you type, a
  search whose count updated, and any stream that appended to the page all changed
  silently for anyone using a screen reader. The fourth Kind the design rules
  already decide, `live`, is specified to own an event log surface, and an event
  log surface is a live region, so this is the prerequisite rather than a
  convenience.
  
  ```tsx
  <LiveRegion busy={streaming} label="Run output">
    {lines.map((line) => (
      <p key={line.id}>{line.text}</p>
    ))}
  </LiveRegion>
  ```
  
  Three decisions are in the Component rather than left to each consumer to make
  the same way:
  
  - **It renders nothing when it has nothing to say.** A live region that is
    always present announces every unrelated state change of its ancestors, so an
    empty region is not rendered at all rather than rendered as an empty element.
    The test is "renders nothing" rather than a list of the nothing values, because
    an empty string, a null state and a false condition are three routes to it and a
    list of three is a list a fourth route would miss.
  - **The politeness default is the least interruptive value still announced.** A
    run log that announces assertively interrupts a screen reader mid-sentence, and a
    consumer with a genuinely urgent event passes `politeness="assertive"`.
  - **`aria-busy` is about the caller's knowledge, not about an animation.** A busy
    region is still readable, and a caller that sets it permanently has told
    assistive technology the stream never ends.
  
  The component owns the region and not the transport. A consumer owns the socket,
  the retry, the persistence and the order events arrive in, which is the same split
  the documentation Page makes with its navigation, and it is why Prism stays
  transport-agnostic and no consumer inherits a connection it did not ask for.
- 86cbc20: Add `Mark`, so a search result can show which characters matched
  
  A command palette and a search result list both need to show why a result
  matched, and until this existed the only way to do that inside Prism was to drop a
  span with hand-written styling into a consumer's own markup, which the authoring
  contract does not permit.
  
  ```tsx
  <Mark text="component library" ranges={[{ start: 0, end: 9 }]} />
  ```
  
  It takes the string and the ranges rather than pre-split nodes, because a caller
  that assembled the nodes had to compute the ranges and this Component has the
  string. The ranges are handled rather than refused: they are sorted, overlapping
  runs are merged, and a range that runs past the end of the string is clamped. Each
  is a thing a search backend does as a matter of course, and a Component that threw
  on any of them would be one a consumer has to wrap in a try, which is a worse
  failure than a highlight that stops at the last character.
  
  **It adds no semantics, and that is the decision rather than an omission.** A
  consumer marking a hit wants a visual difference, not a screen reader announcing
  "highlighted" between every character of a result. So it styles a `mark` and puts
  nothing else on it, and a consumer who wants the announcement writes it.
  
  The treatment is the existing warning token pair rather than a new role. A mark
  sits behind the text it marks, so it needs a ground and a foreground, and that
  pair is already measured against every surface in every pack and both modes by the
  token contrast gate. A search hit is emphasis and not a caution, and the two are
  kept apart by spending the existing token rather than by adding a role that means
  "highlighted" and will be re-pointed at something else within a year.
- 86cbc20: Add `Tree`, so a file browser, a category tree and an outline have something to build from
  
  Prism had a working tree and could not reach it. The implementation existed as
  two private renderers inside the documentation Page, with its depth rule, its
  current-item marking and its rule that a group with no index renders a label.
  What was missing was that it was unreachable, and that its data type was bound to
  documentation navigation rather than being a tree's own vocabulary, so a file
  tree, a category tree, an outline and a knowledge base all had nothing to build
  from.
  
  ```tsx
  <Tree
    label="Documentation"
    currentHref="/foundation/colors"
    nodes={[
      { type: 'group', title: 'Foundation', items: [
        { type: 'page', title: 'Colors', href: '/foundation/colors' },
      ] },
      { type: 'divider', title: '' },
      { type: 'page', title: 'Overview', href: '/overview' },
    ]}
  />
  ```
  
  **It is navigable by the arrow keys**, which is the part a consumer cannot
  assemble for themselves. A tree is one Tab stop and the arrows move inside it.
  Composing the markup gives the Tab order of the document instead, which is every
  node in the tree and none of the arrows. The flat order is collected from the DOM
  rather than computed from the node data, so there is no second list to fall behind
  the first, and a label is skipped rather than focused and doing nothing.
  
  **A flat list renders a flat tree.** An outline is a tree of depth one, so a caller
  passes leaves and gets leaves. A Component that required nesting to express a flat
  structure would make the common case the awkward one.
  
  **A group with no index is a label, not a link.** This is the rule the
  documentation Page already reasoned at length and it is carried across rather than
  reinvented: a group with an index is a destination and renders an anchor, a group
  without one renders a span that carries no `href`, is not focusable, and cannot be
  reached by Tab. Inventing a route for it would publish an address that resolves to
  nothing. The empty case is authored too, because a tree that renders nothing is a
  control with nothing in it.
  
  The documentation Page keeps its own renderers and does not change. Its two rules
  are specific to a documentation rail, which is one shape a tree takes rather than
  the shape. Whether the Page later composes this Component is a separate decision
  this does not make.

## 0.7.0

### Minor Changes

- 5c43520: Add `DocsShell`, a documentation page that takes a site's navigation as data
  
  `DocsShell` is a documentation screen: a navigation rail, the document, a
  contents rail, and a pager to the neighbouring pages. It replaces the unstyled
  `docs-shell` the retired line published, and it is the Page the three NaniSoft
  product sites already import by that name.
  
  The navigation is data. A tree of one page and a tree of twenty-seven render the
  same way, at any depth, and the frame is sized by what the caller passed rather
  than by a fixed arrangement, so three sites whose documentation sets differ in
  shape share one Page with no per-site fork.
  
  - `nav` and `toc` are closed unions of `page`, `group` and `divider`. Both are
    read in the order given: nothing is sorted or alphabetised, so a site that
    files its rail as a pipeline and its contents as a reference has both in one
    render.
  - The pager is derived from `nav` and `currentHref`. There is no `neighbours`
    prop, so a neighbour that is not in the tree cannot be expressed, and each
    consumer loses one derivation of its own.
  - A group with no `href` renders a `span` rather than an anchor with no
    destination. The three sites spell that case today as an empty string, and two
    of them carry a stylesheet rule that styles the result back into a label; those
    rules are now deletable.
  - A section carries no status, no badge, no count, no collapse and no sort. A
    status written into a title stays in the title as words.
  - Both rails are bounded against the viewport, because one site's tree is half
    again as tall as another's.
  
  The corpus fix that shipped with it: the props extractor read each declaration
  body twice with two depth counters that disagreed, so a Page whose `index.tsx`
  re-exported a value and a type from one sibling published every prop twice and
  swept the members of its navigation union into its own prop list. It now reads
  each body once.

## 0.6.0

### Minor Changes

- 956fc8f: A call to action with a destination renders a link, and an icon is required only where a tile is
  
  Every primary call to action in the Block family declared an `href` its type then
  never rendered. The control was a `<button>` with no handler: the type said the
  component could navigate, the documentation implied it, and the markup could not
  do either. Sixteen of them across the family, five of them to another origin.
  
  **`CtaLink` is a new Component.** It renders a native `<a>` and carries the
  visual weight of a call to action, so assistive technology announces a link and
  the browser's own affordances all work: a status bar showing the destination, a
  context menu to copy it, middle-click to open a new tab. It is a Component in its
  own right rather than an `as` or `href` prop on `Button`, which is the answer
  `BreadcrumbLink` and `PaginationLink` already give twice in this package. It is a
  server component, so the swap costs no client JavaScript.
  
  `href` is required on `CtaLink`: an anchor without one is not a link. `newTab` is
  a declared prop and the only way to open a new browsing context, because `target`
  is not accepted, so the relationship cannot be opted out of by accident. When it
  is set, `rel` defaults to `noopener noreferrer`; a consumer that needs a
  different relationship passes `rel` and it wins. Prism does not parse the
  destination and does not decide what counts as external.
  
  **`Cta01` no longer offers an action that navigates nothing.** `Cta01Action`'s
  `href` is required, there is no optional arm and no dead-button arm, and a new
  `actionSlot` takes a control the Block does not own, such as a client router's
  link. The Block makes no guess about cross-origin. The one rendered change in
  this release is a button becoming the link its type always said it was: the link
  is styled from the same recipe as the button it replaces, at every shared variant
  and size, and a test asserts that class-for-class.
  
  **`FeatureGrid01`'s icon is required only where a tile is rendered.** The
  requirement is a union discriminated on `variant` rather than an optional prop,
  because an optional prop turns a safe-at-render condition into an unsafe one and
  permits an empty accent tile per feature. The `icon` variant is the one an
  omitted `variant` selects, so the default and the required icon live on the same
  arm; the `bare` variant renders no tile and requires no icon, and the type says
  so rather than the renderer finding out. `IconFeature` and `BareFeature` are
  exported, and the union is the type the site's API table is extracted from.
  
  **The version the four downstream site plans pin is `0.6.0`.** It is
  `@nanisoft/prism-ui@0.6.0`, and `@nanisoft/prism-tokens@0.6.0` with it, because the
  two are linked in `.changeset/config.json` and the pending
  `a-server-rendered-pack-boundary-can-be-mode-correct` changeset already declares a
  minor for both from `0.5.1`. This one declares a minor as well and so does not
  raise it.
  
  Migration: a `Cta01` action needs a destination. Where the action was a label
  alone, give it the `href` it was always declared with, or move the control into
  the new `actionSlot`. A `FeatureGrid01` in the `bare` variant can now drop the
  `icon` its type used to demand; the `icon` variant still demands one per feature.
- d001983: A diagram is a Component, and a product's mark is one item rather than two copies
  
  Three of the four product sites draw something in the position where an empty box
  is most visible, and all of it was a canvas. A canvas reads computed style from
  one element while a pack is an attribute on an ancestor, so a scoped `data-pack`
  boundary hands it the pack's light values on a dark page, and no token gate can
  see it: the value the drawing holds is a legal token value, applied to the wrong
  pack. Cutting the canvases without a replacement is the alternative, and it
  leaves three heroes with an empty slot.
  
  `Diagram` draws named things and the labelled relations between them as inline
  vector markup. Every stroke and every fill is a semantic utility, never a
  resolved value, so a boundary restyles the drawing through the cascade exactly as
  it restyles a heading. It is a server Component: no hook, no mode, no context, no
  prop spread, and no client code, so a consumer renders it from a server file
  with no provider mounted. Its node mark is a circle and a relation is a path
  because both are shapes with no radius concept, which is what keeps a boundary
  from moving anything but colour; a `<rect>` was rejected because its corner
  attribute is a CSS property and no utility pins it. Every mark names an explicit
  stroke width, an explicit stroke and an explicit fill, because a shape left to
  its defaults either paints opaque black over its own labels or resolves its edge
  to the surface it sits on. A relation naming a node it does not have is dropped,
  and the count of dropped relations is on the element rather than swallowed.
  
  `ProductMark` promotes the two-part mark the product row and the product switcher
  each hand-wrote into one catalogue item. The ring is `brand-ink` and the core is
  `primary`, which is not a preference: a pastel brand value is a fill and never
  text, so the core may be `primary` and the name may not, and a wordmark reads
  `brand-ink` rather than `foreground` or `primary-foreground`. A hand-written copy
  gets one of those two wrong and nothing in the rendered result says which. The
  mark carries its own `data-pack` boundary, so a product's hue follows from the
  pack the caller passed rather than from whichever pack the page is wearing, and
  the boundary sits on an element with no radius utility, which is the placement
  the pack-boundary law allows. A product with no pack of its own is drawn as the
  full spectrum rather than as a colourless mark, built from the five series tokens
  because they are the only five-way colour set the contract publishes.
  
  `scripts/check-vector-ink.mjs` holds both Components to the emitted contract. It
  fails a literal colour, a gradient whose stops are not contract references, a
  `var(--x)` naming a property the contract does not publish, and a paint utility
  whose suffix is not a contract role, which is the last of the four a colour
  regex cannot see because a Tailwind class is a name and not a value. Its scanned
  set is a declared list of two file names rather than a pattern, a Component that
  is not on disk fails the run rather than emptying it, and every exclusion carries
  a reason and is printed on every run, with an exclusion that resolves to nothing
  a finding rather than a line that quietly stops appearing.
- 4f9ce77: A server-rendered pack boundary can now be mode-correct
  
  The only dark selector for a pack was `[data-pack="<id>"].dark`, which requires
  the mode class on the same element. A server cannot know the reader's mode, so a
  subtree carrying a second pack rendered in that pack's light values on a dark
  page. The token build now emits the two-member list
  
  ```
  [data-pack="<id>"].dark, .dark [data-pack="<id>"]
  ```
  
  as one rule with one declaration block, for all five packs. The compound half is
  retained, because it is what a dark surface on a light page is and it is a
  capability the package already published.
  
  Consumers get a second change alongside it. `themeAttributes` now takes `mode` as
  optional, because a required one is that same impossibility written into the type:
  the only way to ask for a boundary with no mode class of its own was to pass
  `'light'` as a guess, and the guess is wrong for half of readers. Omitting `mode`
  is the honest spelling of "wear the mode of the element carrying `.dark`". The
  change is a widening, so every existing caller still compiles.
  
  The theme-boundary law in `DESIGN.md` is rewritten to match. It previously
  instructed an implementer to put `data-pack` and `class="dark"` on a boundary
  together, which works for a client-applied boundary and cannot work for a
  server-rendered one.
- c126ee3: A stored theme is written when a reader decides, and not before
  
  `PrismProvider` wrote `prism-theme` on every resolved change, including the
  first resolution from the server-rendered attributes or from its own defaults. A
  first-time visitor therefore ended the load with a stored value they never chose,
  and that value outranked the site's default on every later visit, so a site that
  changed its default could not reach anyone who had ever loaded the page.
  
  The write is now gated on a decision. It happens when a caller changes the pack,
  the mode or the toggle, and when the library recovers a decision from
  `prism-theme-mode`, a key earlier lines wrote and this one does not. It does not
  happen on a first resolution from the document or the defaults, so a first visit
  ends with an empty store and a returning visit keeps its choice.
  
  Two readers of one stored value now share one rule. `resolveTheme` in
  `@nanisoft/prism-ui/theming` is the rule, `PrismProvider` calls it, and the boot
  script implements it as a string. The script cannot import the function, because
  the build minifies and a renamed identifier inside its own `try` would throw
  there and fail open, so the two are held together by a build-failing equivalence
  gate that runs the emitted string and the rule over one table of stored values:
  nothing stored, a valid pair, a valid mode with a retired pack, a valid pack with
  a retired mode, garbage, a JSON array, a JSON string, `null`, an empty object, a
  partial, a server-rendered pack and mode, and the retired key. Every fall-through
  is asserted to be whole, which is the divergence this fixes: the old string
  validated the pack and the mode independently, so a stored `{ mode: 'dark' }` with
  no pack half-applied there and fell through whole in the rule.
  
  A value that is present but is not a pair is no longer repaired field by field,
  and it is not cleared. It is the only record that this reader ever chose anything.
  
  The boot script records where the theme came from in `data-theme-origin` on
  `<html>`, and it is the only writer: the provider never touches it, because two
  writers would make the origin a race rather than a record. The value is one of
  
  | Value | Meaning |
  | --- | --- |
  | `stored` | the key held a valid `{ pack, mode }` pair |
  | `legacy` | the key was empty and `prism-theme-mode` held a recoverable mode |
  | `unparsed` | the key held a value that is not a pair, and the theme fell through whole |
  | `document` | the key was empty and the root element's own attributes supplied the theme |
  | `default` | neither did, so the consumer's defaults apply |
  
  It is written on every path the script reaches, so an absent origin is never an
  unread one. It is not `data-theme`, which the migration guide retires; it records
  the provenance of a resolution and never a pack.
  
  The migration clause reads `prism-theme-mode`, puts the recovered decision in
  `prism-theme` and removes the key it read, in one guarded step. That is how it
  expires: it fires only while a retired key still holds a mode, at most once per
  reader, and it is retired for good by deleting the last entry of
  `LEGACY_MODE_STORAGE_KEYS`. There is no date and no version constant in it.
  
  The pre-paint string gets its own ceiling in raw bytes,
  `check-boot-budget.mjs`, because it runs before paint on every page and adding it
  to the per-component client budget would corrupt the unit that table measures. The
  ceiling is derived by addition: the pinned non-migration base, plus the measured
  clause, plus one migration generation.
- 76c8d96: Fourteen items, four catalogue gates, and a Block that publishes its interface
  
  **Fourteen items ship.** Three Components (`Prose`, `FactList`, `ProductSwitcher`),
  nine Blocks (`ProcessRail01`, `StatusLedger01`, `ProductGrid01`, `StackGrid01`,
  `LogoStrip01`, `NoteGrid01`, `InstrumentPanel01`, `SiteHeader`, `SiteFooter`) and two
  Pages (`NotFoundPage`, `BlogPostPage`). Every one of them earns its place by the
  growth rule rather than by taste: a marketing Block when at least three of the four
  sites compose that section today, a Component when it has one job no existing
  Component can express. The evidence is in the ticket and in each item's own
  JSDoc, which names the sites and the line numbers.
  
  **The three contested shapes are settled as specified, and the specifications
  held.** A process rail admits four steps and refuses five, in the type: `steps` is
  a tuple union, so a five-element array is a compile error and not a fifth column. A
  status ledger has four tiers rather than five, and the words for a tier are the
  caller's: the four sites between them use eight words for those four states
  (`live`, `available` and `complete` are one; `approved`, `specified` and `designed`
  are one; then `planned`; then `direction`), and the vocabulary is what `statusLabel`
  is for. A product row's mark is two parts because a filled dot fails contrast on a
  light card, so the mark is `ProductMark`: a hairline ring in `brand-ink` around a
  core in the product's own `primary` fill, with the name in the brand ink beside it.
  
  **Four gates the catalogue's own rules depend on now exist and are wired into
  `check` and, because they read only `src/`, into `build`.** `check-item-docs`
  holds AGENTS.md's claim that a documentation comment is the only path from an Item
  to its published interface. `check-block-copy` holds DESIGN.md's claim that a
  Block ships no copy and no sample data. `check-item-category` holds CONTEXT.md's
  closed set of seven Categories and the sentence that a Block and a Page have none.
  `check-block-imports` holds the claim that a Block fetches nothing and a Page
  imports no router and no data client. Each resolves its roots from its own
  location, fails a root that resolves to nothing, prints its coverage and every
  exclusion on every run, has no report-only mode, and is proved red by a fixture
  before it is proved green.
  
  **Two of those four gates were red on the tree they were written against, and both
  findings were real.** `check-item-docs` found seven exported functions whose
  documentation comment was not attached to the declaration: `CardHeader`,
  `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `SectionHeading` and
  `Hero01`. A comment three functions above a declaration does not reach the emitted
  `.d.ts`, so those seven were absent from the corpus. `check-block-copy` found
  `pricing-01` rendering the word "Popular" on a featured plan that passed no badge:
  a hardcoded claim every consumer of the Block inherited, published by the corpus as
  part of the Block's own documentation. The fallback is gone; a featured plan with
  no badge now renders no badge.
  
  **Five additive fields on four shipped items**, each with three of the four
  consumers passing a value the item could not take, counted per consumer with a
  file and a line and never per string. `SectionHeading.index`, for the mono ordinal
  all four sites render above every section head (www `Landing.tsx:49`, atlas
  `landing.tsx:48`, nexus `Landing.tsx:38`, alphalens `Landing.tsx:66`).
  `Cta01.secondaryAction`, for the pair of actions all four closing bands render
  (www `Landing.tsx:186`, atlas `landing.tsx:243`, nexus `Landing.tsx:221`,
  alphalens `Landing.tsx:285`). `Cta01.note`, for the footnote three of the four
  render under it (atlas `landing.tsx:250`, nexus `Landing.tsx:228`, alphalens
  `Landing.tsx:292`). `FeatureGrid01.numbered`, for the ordinal all four render on
  every card (www `Landing.tsx:166`, atlas `landing.tsx:116`, nexus `Landing.tsx:132`,
  alphalens `Landing.tsx:142`). `Hero01.align`, for the left-aligned hero three of
  the four compose (atlas `landing.tsx:69`, nexus `Landing.tsx:63`, alphalens
  `Landing.tsx:87`). All five are additive: nothing changed shape and nothing was
  removed.
  
  **A Block and a Page publish both an interface section and a composition section.**
  `packages/llms` read the extractor's output for a Block and threw the interface half
  away, so the tool told an agent a Block had no own props. The extractor reads a
  named props type off an emitted declaration whether that declaration belongs to a
  Component or to a Block, so both sections are now built and both are assembled into
  the mirror file, `llms-full.txt` and the Store's `doc`.
  
  The Store now carries both fields for every kind, and `get_item_props` prints
  both when it has both. The sentence "a Block has no own props" is gone from the
  tool as well as from the published document. It was the one place the two
  sections were still exclusive, because that tool branched on `item.props` and
  fell back to the composition section, so a Block was answered with its
  composition and a denial of the interface it publishes. The test asserts the
  sentence's absence, so a refactor that restores it fails even if the composition
  is still printed, and a second test covers the one-present case so the
  both-present branch cannot swallow it.
  
  **Four accessible names became required props** on `SiteHeader`, `LogoStrip01`,
  `NotFoundPage` and `BlogPostPage`, and a Block that ships no copy ships no
  reader-facing copy either. `navLabel`, `productsLabel`, `label`, `linksLabel` and
  `trailLabel` are words a screen reader reads out, and no Block should be choosing
  them for a consumer whose site calls its own landmarks something else. This is the
  one breaking change in the release, and it is on four new Blocks and two new Pages
  plus one new required prop on `SiteHeader`, all of which are new in the same
  release, so no existing call site changes.
  
  **`ProductSwitcher.label` has no default** for the same reason: a consumer whose set
  is not a set of products should pass its own word rather than accept a claim about
  what the set is.

### Patch Changes

- 8d24f32: A pack boundary's effect on corner radius is stated, and gated
  
  A scoped `data-pack` boundary resolves the pack's colour AND the pack's corner
  radius beneath it, because radius is the only non-colour member of a pack block
  and the token build emits it the same way. The radius range across the five packs
  is 0.5rem to 1rem, so a row of elements each carrying its own pack shows a spread
  of corner radii, and a small pill becomes a different pill five times over. The
  governing law stated the colour half and was silent on the shape half, so an
  implementer following it exactly produced mismatched corners and called it
  correct.
  
  The law now states both halves and where a boundary may sit. The agent-facing
  surface no longer says the attribute belongs on the root element, which it did
  while listing the radius among the values it will pick up: a tool that shows the
  value and denies the subtree is worse than a tool that is silent.
  
  `check-pack-boundary.mjs` holds the law. It reads the emitted `--radius-*`
  bindings rather than a list of class names, which is the part that matters: a
  scale step like `rounded-xl` is `calc(var(--radius) * 1.4)`, so an element
  carrying one is pinned to a step and the step is pack-relative. The first version
  of the gate treated "carries a radius utility" as the safe case and passed
  exactly the defect the ticket is about. The gate also reads the colour contract
  from the token source, so a second per-pack axis the token build has not been
  asked about is a finding rather than a property silently counted as a colour.
  
  One live boundary was found and repaired: the themes page scoped five cards, one
  per pack, each with `rounded-xl`, so the page a reader uses to compare packs was
  comparing shape as well as colour. The cards now carry a literal radius and the
  pack's radius is shown in the row's own label, where it is information rather
  than an accident.
- feb1384: The catalogue is a set comparison between three lists, not a count
  
  A module on disk with no catalogue entry left every count correct. It shipped,
  `shadcn add` installed it, and `registry.json` listed it, so it was absent from
  the corpus, the documentation site and every agent-facing tool with a fully
  green gate run. The two lists a reader trusts, the catalogue and the registry,
  were on the wrong side of that hole, and the checks that believed they covered it
  compared lengths or compared a file against something derived from itself.
  `validate-registry.mjs` holds the registry against the disk and the manifest and
  never reads the catalogue. `sync-registry.mjs` reads the disk, so it cannot
  disagree with the disk about what is on it. The site's
  `test/catalogue-order.test.ts` holds the catalogue against the generated
  ordering and the documentation tree, and both are built from the catalogue, so a
  disagreement there is impossible by construction.
  
  `scripts/check-catalogue.mjs` reads the three sets independently and compares
  them in both directions, name for name, with one printed line per offending
  item. A length assertion cannot report which item is wrong, so nothing in the
  run reports a length on its own: the three set sizes print as supplementary
  coverage underneath the findings that carry the detail. All six directions a
  three-set comparison implies are implemented, plus the kind of an item in each
  pair of sets, the three naming rules that reconcile the three conventions, and a
  claim that a canonical key is held by only one entry in each set.
  
  The registry generator deliberately keeps reading the disk. Deriving the
  registry from the catalogue is the obvious way to remove the second list, and it
  would delete the disagreement the check exists to see, because the generator
  would then agree with the catalogue by construction.
  
  The version and the roster are two claims on two labelled lines, so a version
  bump and a roster error cannot produce the same output. The run states its
  coverage every time: roots resolved, files walked, files actually read, and how
  many comparisons passed. Roots resolve from the script's own location and never
  from the working directory, and a root that resolves to nothing fails the run
  naming both causes.
  
  `PRISM_CATALOGUE_ROOT` points a run at another package root. It changes which
  directory is read and nothing else, which is what lets the tests run the real
  command over a fixture tree and read the real output. The gate fails on a
  catalogue it cannot read, including an empty one: a roster that cannot be read
  and a roster with nothing in it are different facts, and only one of them is a
  green run.
- 4744cce: The Slider thumb rings at full strength, and the surface check now reads both ways
  
  Two changes, and only two, in the component package.
  
  **The focus indicator.** The Slider's thumb suppressed the browser outline and
  drew its ring at `ring-ring/50`, so the element a keyboard user lands on carried
  an indicator that composites to between 1.14:1 and 2.74:1 against every surface
  in all six themes. That fails WCAG 1.4.11 on the one indicator a keyboard user
  has, and the Slider's own JSDoc says it is reachable by Tab. Thirteen other
  components already drew that ring at full strength; the Slider was the one that
  was missed. Nothing said so, because the contrast gate measures the `ring`
  TOKEN and the alpha is applied in the component rather than in the token, so it
  reads the Slider's ring as compliant.
  
  `packages/ui/scripts/check-focus-indicators.mjs` is the new gate. It reads the
  class strings on the elements of every shipped Component, derives the set of
  components whose own JSDoc claims keyboard reach or operation, and fails any of
  them that suppresses a focus style without declaring a `ring-ring` colour at
  full alpha alongside a `focus-visible:ring-N` width. The claim is read from the
  JSDoc because `AGENTS.md` names that as this repository's documentation source,
  so a component that stops claiming to be focusable is a documentation change and
  shows up in the table the run prints rather than in a list someone maintains
  beside the code. The unit is a class string on one element, so a Dialog's panel
  or a Tooltip's trigger can suppress the outline legitimately; every such
  exclusion is declared with its reason, printed with the slots it resolved to,
  and fails the run if it stops matching anything. The run fails if the table
  empties, and states how much it read, classified, tabled and excluded.
  
  **The surface check.** `scripts/check-surface.mjs` compared the published
  surface against the source in one direction for two of its three rules. A
  wildcard subpath that resolved to zero declarations used to leave those two
  rules reading no file at all and the run still printed its success line, which is
  how a published surface drifts from its source without a consumer failing first.
  A wildcard target that matches nothing is now a finding naming the target. The
  internal side, which the gate deliberately did not check, is now a declared
  boundary checked in both directions: a new file under `dist/lib` is a finding
  naming it, and a declared internal declaration that is no longer emitted is a
  finding naming it too. The boundary and the per-target match counts are printed
  on every run. The three existing rules and their messages are unchanged.
  
  **The version the four downstream site plans pin is `0.6.0`.** It is
  `@nanisoft/prism-ui@0.6.0`, and `@nanisoft/prism-tokens@0.6.0` with it, because
  the two are linked in `.changeset/config.json` and the pending
  `a-server-rendered-pack-boundary-can-be-mode-correct` changeset declares a minor
  for both from `0.5.1`. The patch declared here does not raise it: changesets
  takes the highest bump in the queue, and a minor is already queued. A site plan
  that pins `0.6.0` therefore resolves every subpath the export map publishes,
  including `./components`, `./blocks`, `./pages`, `./provider`, `./theming`,
  `./catalog` and `./styles.css`.
  
  No public prop, no type and no export changed. The one rendering change is a
  ring alpha on the Slider thumb, in both modes.
- Updated dependencies [4f9ce77]
- Updated dependencies [5dcb347]
  - @nanisoft/prism-tokens@0.6.0

## 0.5.1

### Patch Changes

- 2fc6a0a: Retune `muted-foreground` so muted text clears 4.5:1 on the muted surface
  
  The base pack's `muted-foreground` moves from neutral 500 to neutral 600. It
  cleared 4.5:1 on the page background but fell to 4.34:1 on `muted`, where the
  pill, avatar fallback, kbd and tab-list pattern place it. The contrast gate now
  also checks `muted-foreground` on `muted`. The pastel packs were already pinned
  to their neutral 700 and are unchanged.
- Updated dependencies [2fc6a0a]
  - @nanisoft/prism-tokens@0.5.1

## 0.5.0

Prism was rebuilt from a fresh repository on a clean break. The package is now a
published React library a consumer installs and composes, not component source to
copy. It ships one precompiled `styles.css`, the optional `PrismProvider` and the
`data-pack` plus `dark` theme axes, and the Components, Blocks and Pages
taxonomy. There is no override path.

Changesets are appended above this entry for every published change.
