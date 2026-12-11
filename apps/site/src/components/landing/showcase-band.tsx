import { Showcase01 } from '@nanisoft/prism-ui/blocks/showcase-01'

/**
 * The two applications the actions open, as the panel's preview targets.
 *
 * One row per application: the route the action beside the panel opens, and
 * the name the frame carries. The route does double duty as the caption under
 * the frame, so the words under a preview and the address its action opens
 * are the same string rather than two spellings of it that can drift.
 */
const PREVIEWS = [
  { route: '/showcase/landing', title: 'Meridian landing preview' },
  { route: '/showcase/admin', title: 'Meridian console preview' },
] as const

/**
 * The landing's showcase band: two whole applications, linked and shown running.
 *
 * The page's law is that every figure is the package running rather than a
 * picture of it, and the two showcase apps are that law at full scale: a
 * fictional store operations product whose marketing site and admin console are
 * separate consumers, each importing the stylesheet this page imports and owning
 * neither a sheet nor a script. A screenshot here would be a second copy of
 * their appearance the next release silently rots, and a drawing of them would
 * be a third thing making a claim about pixels no release checks. So the panel
 * holds the applications themselves, scaled down: the same documents the
 * actions beside the panel open, loaded in frames at a desktop device width
 * and shrunk to the panel's width, so what is drawn cannot disagree with what
 * a reader reaches by pressing the action. Two limits are stated rather than
 * hidden. Each frame shows the top of its application at that width, the rest
 * of the page being a scroll away inside the application rather than squeezed
 * into the panel, and if a route were ever missing from the export the frame
 * would be empty where a drawing would have kept arguing. The actions, not
 * the frames, are the way in.
 *
 * **The scale is the container's own width, stated in CSS rather than measured
 * in script.** A frame is laid out at 1280 by 800, the desktop device size the
 * documentation previews declare (`SHOWCASE_HEIGHTS` in `lib/showcase.ts`), and
 * scaled by `100cqw / 1280px` inside a frame that is a query container at a
 * fixed 16/10 ratio, the same ratio 1280 by 800 carries, so the scaled frame
 * fills its box exactly at every width. That is the statement `SiteShowcase`
 * makes by measuring its column in a client component and dividing; here the
 * band stays a server component, so the container does the measuring and the
 * scale is exact rather than stepped at breakpoints. The ratio reserves the
 * box before either frame loads, so the band does not move when they arrive,
 * and loading is lazy, so two whole applications are not fetched for a reader
 * who never scrolls here. A browser with neither container units nor division
 * in `calc()` drops the transform and shows the top of the application at
 * full size, cropped by the box: the box keeps its shape and the actions keep
 * working, which is the honest residue of a figure that cannot be drawn.
 *
 * **The frames are figures, and they behave like the other figures on this
 * page.** The wrapper is `aria-hidden` and `inert` and the frames take no
 * pointer events, for the reason the specimens band wraps its calendar in
 * `inert`: a running application holds tab stops and controls of its own, and
 * two applications a reader can see into but not use, sitting inside a
 * showcase, would be dead controls at application scale. The specification
 * beside the panel carries the meaning and the Block's figure label names
 * what is shown; each frame still carries a `title` naming its application,
 * as every preview frame in this site does, so the document inside is named
 * wherever a name is read from the element itself.
 *
 * The facts name the two surfaces by what they hold rather than by counts that
 * would go stale the day either app grows a route.
 */
export function ShowcaseBand() {
  return (
    <Showcase01
      headingLevel="h2"
      eyebrow="The showcase"
      name="Meridian"
      standfirst="One fictional product, two whole applications, composed entirely from this package and published beside this site: the marketing site at /showcase/landing and the admin console at /showcase/admin, each with its own gate chain, its own pack of routes and not one stylesheet or script of its own."
      facts={[
        { label: 'The landing', value: 'Hero, pricing, about and contact, from the marketing Blocks' },
        { label: 'The console', value: 'Overview, orders, products, customers and settings, in the application shell' },
        { label: 'One stylesheet', value: 'Both apps import @nanisoft/prism-ui/styles.css once and own no sheet' },
        { label: 'No scripts', value: 'Neither app registers a client boundary or holds a handler' },
      ]}
      media={
        <div aria-hidden="true" inert className="grid gap-3 sm:grid-cols-2">
          {PREVIEWS.map((preview) => (
            <div key={preview.route} className="flex flex-col gap-2">
              <div className="border-border bg-background @container relative aspect-[16/10] overflow-hidden rounded-lg border">
                <iframe
                  title={preview.title}
                  src={preview.route}
                  loading="lazy"
                  className="pointer-events-none absolute top-0 left-0 h-[800px] w-[1280px] origin-top-left border-0"
                  style={{ transform: 'scale(calc(100cqw / 1280px))' }}
                />
              </div>
              <span className="text-muted-foreground mt-auto pt-1 font-mono text-mono uppercase">
                {preview.route}
              </span>
            </div>
          ))}
        </div>
      }
      mediaLabel="The two applications running at reduced scale: the Meridian landing and the Meridian console, the same documents the actions beside them open"
      actions={[
        { label: 'Open the landing', href: '/showcase/landing' },
        { label: 'Open the console', href: '/showcase/admin', variant: 'outline' },
      ]}
    />
  )
}
