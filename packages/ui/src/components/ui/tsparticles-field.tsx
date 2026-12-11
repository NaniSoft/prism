'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'

import type { Container, ISourceOptions } from '@tsparticles/engine'

import { cn } from '../../lib/utils'

/**
 * The props a `TsparticlesField` takes.
 */
export type TsparticlesFieldProps = {
  /**
   * How many points the field carries. Read as a suggestion and clamped, because
   * a field behind a hero wants dozens and a field behind a panel wants a
   * handful.
   */
  count?: number
  /**
   * How far apart two points may sit and still be linked, in CSS pixels. The links
   * are what make a field read as a medium rather than as dust.
   */
  linkDistance?: number
  /** Layout only, exactly as on every Component. */
  className?: string
}

/**
 * Fetches the engine and its slim preset, registers the preset, and resolves
 * to the singleton both are armed through. The return type is the engine's
 * type, derived here rather than named by an indexed-access literal: a string
 * literal in a type position is still a string literal to the copy gate, and
 * the checker's exemption covers angle-bracket positions, not this one.
 */
async function loadEngine() {
  const [{ tsParticles }, { loadSlim }] = await Promise.all([
    import('@tsparticles/engine'),
    import('@tsparticles/slim'),
  ])
  await loadSlim(tsParticles)
  return tsParticles
}

/** The engine singleton, as the dynamic import below resolves it. */
type ParticleEngine = Awaited<ReturnType<typeof loadEngine>>

/**
 * The engine, armed at most once for the app lifecycle. Registration is
 * idempotent and expensive, so every field on the page shares the one
 * promise, and a field that mounts before the registration settles waits on
 * the same promise rather than registering the plugins twice.
 *
 * **Neither the engine nor its slim preset is a static import.** Both are
 * fetched by dynamic `import()` here, inside the one shared promise, so a
 * page either pays for the engine once or never pays for it at all: no field
 * ever mounts, or every mount happens after the reader has asked for less
 * motion, and the engine chunk stays out of the bundle the floor shipped
 * with. The type-only import at the head of the file is erased at compile
 * time and carries no runtime weight.
 */
let engineArming: Promise<ParticleEngine> | null = null

function armEngine(): Promise<ParticleEngine> {
  engineArming ??= loadEngine()
  return engineArming
}

/**
 * Runs `arm` at an idle moment, or after a short grace period where the
 * platform offers no idle moments, and returns the cancellation for either
 * scheduling. The grace period is a timer rather than a frame, because the
 * deferral exists to keep the engine's parse and registration off the first
 * paint, and a field unmounted inside the window cancels cleanly out of it.
 * The floor has already painted the complete figure by the time this fires,
 * so the delay is invisible: what arrives late is only the movement.
 */
function whenIdle(arm: () => void): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const handle = window.requestIdleCallback(arm, { timeout: 1000 })
    return () => window.cancelIdleCallback(handle)
  }
  const handle = window.setTimeout(arm, 200)
  return () => window.clearTimeout(handle)
}

/**
 * The floor the page paints before any script runs, in its own user units: the
 * static field the living field stands in for, so the figure is complete with
 * scripting off and still true with the animation stopped.
 */
const FLOOR_WIDTH = 1400
const FLOOR_HEIGHT = 800

/**
 * The static floor: a scatter of small marks with a few larger halos in the
 * pack's primary, placed by the same golden-angle walk `SignalField` uses so it
 * is reproducible without a seed and never looks hand-scattered.
 */
function floorMarks(count: number): Array<{ x: number; y: number; r: number; halo: boolean }> {
  const golden = 2.399963229728653
  return Array.from({ length: count }, (_, index) => ({
    x: ((index * golden) % 1) * FLOOR_WIDTH,
    y: ((index + 0.5) / count) * FLOOR_HEIGHT,
    r: index % 11 === 0 ? 4.5 : 1.6,
    halo: index % 11 === 0,
  }))
}

/**
 * A living field whose links reach out to the reader's pointer: a connected
 * network drawn by tsParticles, for a page that wants the medium to answer the
 * cursor rather than merely drift under it.
 *
 * **The floor is the contract, and the engine only ever adds the motion.** Like
 * Prism's own `ParticleField`, this Component renders the complete figure, a
 * scattered field of marks, on the server, and the script only ever arms the
 * engine over it. A reader with scripting off, a crawler, a print stylesheet, or
 * a reader who asked the platform for less motion meets the static floor, still
 * and complete, rather than an empty rectangle.
 *
 * **The ink is read from the page, not written here.** The particle and link
 * colours are the document's own foreground and muted-foreground tokens, re-read
 * when the pack or mode changes, so the field repaints with the theme like every
 * other element on the page. A canvas paints pixels it has already resolved, and
 * this one is told to repaint rather than being left holding the colours it was
 * born with.
 *
 * **It is a client Component, and the only one in this figure's tree.** The floor
 * is server-rendered markup; the engine is armed by the package and disarmed
 * under `prefers-reduced-motion`, and the whole field is `aria-hidden`, because
 * a medium is not information.
 *
 * **The engine call is the field's own, and its rejections are the field's.**
 * The field does not mount the engine through a second Component's load
 * promise. That promise carried no `catch`, so an engine error — a platform
 * whose canvas APIs are missing, a container racing its own unmount — escaped
 * as an uncaught page error on a site that had done nothing wrong, which the
 * 1.8 audit caught as `TSP-1101` on console. Here the whole chain is held:
 * each load is serialized behind the previous one so two loads never race the
 * same element, an unmount before the load settles destroys the container on
 * arrival, and whatever the engine still rejects is carried to `console.warn`
 * with the floor standing behind it, where the failure is diagnosable and the
 * page is untouched.
 *
 * **The engine arrives late, runs at half the frame rate, and stops when
 * nobody can see it.** Arming is deferred to an idle moment after mount and
 * the engine itself is a dynamic import, so the chunk is fetched only once a
 * field has actually mounted and the page has had its first paint. The frame
 * is capped at 30 fps. The container pauses while the document is hidden and
 * while the field's own element is offscreen, and plays again when either
 * returns, so a field behind a hero the reader has scrolled past costs no
 * frames for a figure nobody is looking at.
 */
function TsparticlesField({ count = 60, linkDistance = 150, className }: TsparticlesFieldProps) {
  const [ink, setInk] = useState({ particle: '#aebccb', link: '#8b98a7' })
  const [reduced, setReduced] = useState(false)
  const marks = Math.max(12, Math.min(140, Math.round(count)))
  const canvasId = useId()
  /*
   * The loads this field has run, chained. `tsParticles.load` targets its
   * element by id, so two loads in flight for one element is a race the
   * engine answers badly; the chain makes the next load wait for the last
   * one to settle, whichever way it settled.
   */
  const operations = useRef<Promise<void>>(Promise.resolve())
  /*
   * The wrapper the offscreen pause observes. The canvas element is looked
   * up by id by the engine, so the observation has to hang off the one
   * element this Component renders unconditionally.
   */
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const read = () => {
      const styles = getComputedStyle(document.documentElement)
      const particle = styles.getPropertyValue('--foreground').trim()
      const link = styles.getPropertyValue('--muted-foreground').trim()
      if (particle) setInk({ particle, link: link || particle })
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-pack'],
    })

    // `matchMedia` is not present in every environment this component mounts in,
    // and the reduced-motion stop is a courtesy rather than a requirement for the
    // medium to draw. Where the platform cannot answer the question, the field
    // simply stays in motion.
    let motion: MediaQueryList | null = null
    let onMotion: (() => void) | null = null
    if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
      motion = mql
      setReduced(mql.matches)
      onMotion = () => setReduced(mql.matches)
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onMotion)
      } else if (typeof mql.addListener === 'function') {
        mql.addListener(onMotion)
      }
    }

    return () => {
      observer.disconnect()
      if (motion && onMotion) {
        if (typeof motion.removeEventListener === 'function') {
          motion.removeEventListener('change', onMotion)
        } else if (typeof motion.removeListener === 'function') {
          motion.removeListener(onMotion)
        }
      }
    }
  }, [])

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false, zIndex: 0 },
      fpsLimit: 30,
      detectRetina: true,
      particles: {
        number: { value: marks, density: { enable: true, area: 900 } },
        color: { value: ink.particle },
        shape: { type: 'circle' },
        opacity: { value: 0.35 },
        size: { value: { min: 1, max: 2.5 } },
        links: { enable: true, distance: Math.min(220, Math.max(48, linkDistance)), color: ink.link, opacity: 0.22, width: 1 },
        move: { enable: true, speed: 0.6, direction: 'none', random: true, outModes: { default: 'bounce' } },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: 'grab' } },
        modes: { grab: { distance: 180, links: { opacity: 0.55 } } },
      },
    }),
    [ink, marks, linkDistance],
  )

  useEffect(() => {
    if (reduced) return
    let cancelled = false
    let container: Container | undefined
    /*
     * Whether the field may run at all, and whether it is already paused.
     * Both start permissive: a field nobody has observed yet is assumed
     * visible, and a container that has just loaded is already playing, so
     * the first pause is the first change of state rather than a play called
     * for its own sake. The two signals that can pause it, a hidden document
     * and an offscreen element, are read together here, so neither one needs
     * to know about the other and the field resumes only when both clear.
     */
    let intersecting = true
    let paused = false
    const syncPauseState = () => {
      if (!container || container.destroyed) return
      const shouldPause = !intersecting || document.hidden
      if (shouldPause && !paused) {
        container.pause?.()
        paused = true
      } else if (!shouldPause && paused) {
        container.play?.()
        paused = false
      }
    }
    const onVisibilityChange = () => syncPauseState()
    document.addEventListener('visibilitychange', onVisibilityChange)

    /*
     * The offscreen half of the pause. An environment with no
     * `IntersectionObserver` keeps the permissive default above: the field
     * stays in motion there rather than stopping outright, because stopping
     * is the failure a reader can see and motion is the one the floor was
     * already standing behind.
     */
    let observer: IntersectionObserver | null = null
    const target = wrapperRef.current
    if (target && typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) intersecting = entry.isIntersecting
        syncPauseState()
      })
      observer.observe(target)
    }

    /*
     * The load itself, deferred to idle. The serialized chain is entered
     * only once the idle moment arrives, so a field unmounted inside the
     * window never enters it, and a field unmounted after it entered still
     * destroys its container on arrival, exactly as before.
     */
    const cancelIdle = whenIdle(() => {
      if (cancelled) return
      const run = operations.current
        .then(async () => {
          if (cancelled) return
          const engine = await armEngine()
          if (cancelled) return
          const loaded = await engine.load({ id: canvasId, options })
          if (cancelled) {
            loaded?.destroy()
            return
          }
          container = loaded
          syncPauseState()
        })
        .catch((error: unknown) => {
          // An engine rejection is a platform or a race the page cannot act on,
          // and the floor stands behind the field complete. Say it where a
          // developer can see it; never let it reach the page uncaught.
          console.warn('TsparticlesField: the particle engine could not arm; the static floor stands in.', error)
        })
      operations.current = run
    })
    return () => {
      cancelled = true
      cancelIdle()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      observer?.disconnect()
      container?.destroy()
    }
  }, [canvasId, options, reduced])

  return (
    <div
      ref={wrapperRef}
      data-slot="tsparticles-field"
      data-marks={marks}
      aria-hidden
      className={cn('pointer-events-none relative h-full w-full', className)}
    >
      {/*
        The floor. Absolute behind the engine's canvas, so a reader who never gets
        the engine sees the field the engine would have drawn, at rest.
      */}
      <svg
        data-slot="tsparticles-field-floor"
        viewBox={`0 0 ${FLOOR_WIDTH} ${FLOOR_HEIGHT}`}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {floorMarks(marks).map((mark, index) => (
          <circle
            key={index}
            data-slot="tsparticles-field-mark"
            cx={mark.x}
            cy={mark.y}
            r={mark.r}
            strokeWidth={0}
            className={mark.halo ? 'fill-primary/30' : 'fill-foreground/12'}
          />
        ))}
      </svg>
      {reduced ? null : (
        /*
         * The element the engine loads its canvas into, looked up by the id
         * the effect above passes. It carries no content: the floor's svg
         * behind it is the figure, and the canvas only ever adds the motion.
         */
        <div data-slot="tsparticles-field-canvas" id={canvasId} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  )
}

export { TsparticlesField }
