import { ArrowRight } from 'lucide-react'

import { CtaLink } from '@nanisoft/prism-ui/components/cta-link'
import { Section, SectionHeading, type HeadingLevel } from '@nanisoft/prism-ui/components/section'
import themes from '@nanisoft/prism-tokens/dist/themes.json'

/**
 * The landing page's pack band: every pack, drawn in its own values.
 *
 * **This is the band that answers "is this a design system or a theme kit".** The
 * other three bands on the landing page are words about the system, and words
 * about a design system are indistinguishable from words about any product. The
 * claim this band makes is checkable by looking at it: one card per pack, each
 * one drawing a miniature page in the pack's own compiled values, in the same
 * markup, with nothing selected and no JavaScript involved. The figure spends
 * only the axes a boundary re-points at a size a reader can separate at a
 * glance: the primary as a filled nav block and a solid button chip, the
 * `primary-foreground` ink as the wordless block on that fill, an `accent`
 * surface row, the primary again at the `veil-light` step inside it, the
 * foreground ink lines, and the corner radius spent on every chip. The chart
 * scale is deliberately not spent here: `chart-2`, `chart-3` and `chart-5`
 * emit the same value in every pack in both modes, and only `chart-1` follows
 * the pack, so a bar chart in the scale showed mostly the same bars eight
 * times and argued one axis of an eight-way claim.
 *
 * **The base pack is on this band, and it is the honest entry.** `themes.json`
 * carries the pastels only; `default` is the absence of a `data-pack`
 * attribute, which is how the token build expresses it, so it is added here
 * rather than skipped. A row of pastel fills with no neutral in it reads as a
 * theme gallery, and the neutral is the one a reader is most likely to be
 * using right now.
 *
 * **The boundary sits on an element with no radius utility, which is where
 * `DESIGN.md` says it may sit.** The card is `rounded-lg overflow-hidden` in the
 * site's own pack, and the `data-pack` boundary is on the inner `div`, so the
 * pack's colour re-points for the subtree while the card keeps the shape of the
 * page. A boundary on the rounded card itself would re-point `--radius` beneath
 * it and the whole scale is computed from that, so the cards on one row would
 * carry different corner radii and a reader comparing packs would be
 * comparing shape as well as colour. `check-pack-boundary.mjs` reads this file,
 * and it is why the swatch carries `rounded-none` explicitly rather than
 * inheriting nothing: an element whose parent clips it needs no radius, and
 * saying so is cheaper than a comment saying so.
 *
 * **The pack's radius is shown as data, in the mono face, because it is a
 * property of the pack and the band above is what it looks like.** Each card
 * carries `r 0.875rem` and so on, read from `themes.json`, so the fact is on the
 * page rather than only in the token source.
 *
 * The one action leads to the reader that shows every pack in both modes. It is
 * the only theme intent on the page: the header's theme switcher changes the
 * page a reader is already on, and this leads somewhere else.
 */
export function PackBand({
  eyebrow,
  title,
  description,
  action,
  headingLevel = 'h2',
}: {
  eyebrow?: string
  title: string
  description?: string
  action: { label: string; href: string }
  headingLevel?: HeadingLevel
}) {
  const base = { id: 'default', name: 'Base', radius: '0.5rem' }
  const packs = [base, ...themes]

  return (
    <Section>
      <SectionHeading
        as={headingLevel}
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="mx-auto max-w-measure mb-10"
      />

      {/*
        Two columns on a phone and four above the small breakpoint, because the
        count divides evenly by both: a row of orphaned cards at the end of a
        band is the one ragged edge this page has otherwise refused, and an even
        grid costs the band nothing, since a swatch card is legible at both
        widths the columns resolve to.

        Hover is the same first law the specimen cards run, on the band the
        reader is comparing colours on: a border tint and a half-step lift at
        the authored fast duration, with the lift a transform so the universal
        reduced-motion rule can remove it and leave the swatches untouched.
      */}
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {packs.map((pack) => (
          <li
            key={pack.id}
            className="border-border hover:border-primary/40 hover:-translate-y-0.5 overflow-hidden rounded-lg border transition duration-fast ease-out"
          >
            {/*
              The boundary and the clip are two different jobs on two different
              elements, which is the whole of the pack-boundary rule: this `div`
              re-points `--primary` and `--border` and carries no radius utility,
              and the `li` above it owns the shape and the clip.

              `undefined` for the base pack rather than `"default"`, because the
              token build expresses the base pack as the absence of the attribute
              and emits no `[data-pack="default"]` block. Writing the id out would
              render an attribute that re-points nothing while reading as though it
              did, and the first cell in this row is the one a reader is most
              likely to be looking at, because it is the pack they are in.
            */}
            <div
              data-pack={pack.id === 'default' ? undefined : pack.id}
              className="bg-card flex flex-col gap-3 p-3"
            >
              {/*
                The swatch is a page, not two bars. A pack re-points colour AND
                corner radius beneath its boundary, and two full-width bars can
                show the first of those and nothing else, so eight near-identical
                rectangles argued one axis of an eight-way claim. The first
                miniature this band shipped spent most of its area on a chart in
                `chart-1` to `chart-4`, and the measurement behind this rebuild
                is that `chart-2`, `chart-3` and `chart-5` carry one value in
                every pack: the bars were the same bars eight times, and only the
                small dot and button chip changed. The figure below therefore
                spends its area on the roles that do move, at a larger scale: a
                filled primary nav block carrying its wordless
                `primary-foreground` block, headline and nav readouts in the
                pack's own foreground ink, an `accent` surface row with the
                primary spent again at the `veil-light` step inside it, and a
                solid primary button chip, also carrying its
                `primary-foreground` block, beside an `accent` chip. Every corner
                on it is spent from a pack-relative radius utility, which is the
                half of a boundary the bars could not show: Base at 0.5rem and
                Gold at 1rem draw visibly different corners on the same markup,
                which is the contract this band exists to prove.

                It is a readout, and it says so: `aria-hidden` on the figure,
                because the pack's name and radius below it are the accessible
                content and the figure is the picture of them.
              */}
              <div
                aria-hidden="true"
                className="bg-background border-border flex flex-col gap-2.5 rounded-md border p-3"
              >
                <div className="flex items-center gap-1.5">
                  <span className="bg-primary text-primary-foreground flex h-5 w-9 items-center justify-center rounded-sm">
                    <span className="bg-primary-foreground h-1 w-4 rounded-full" />
                  </span>
                  <span className="bg-foreground/60 h-1.5 w-6 rounded-full" />
                  <span className="bg-foreground/30 h-1.5 w-5 rounded-full" />
                  <span className="bg-foreground/30 h-1.5 w-4 rounded-full" />
                </div>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <span className="bg-foreground/75 h-2 w-4/5 rounded-full" />
                  <span className="bg-foreground/35 h-1.5 w-3/5 rounded-full" />
                </div>
                <div className="bg-accent flex items-center gap-2 rounded-md p-2">
                  <span className="bg-primary/(--veil-light) h-4 flex-1 rounded-sm" />
                  <span className="bg-foreground/50 h-1.5 w-8 rounded-full" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground flex h-7 w-20 items-center justify-center rounded-md">
                    <span className="bg-primary-foreground h-1.5 w-10 rounded-full" />
                  </span>
                  <span className="bg-accent h-7 flex-1 rounded-md" />
                </div>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium tracking-tight">{pack.name}</span>
                <span className="text-muted-foreground font-mono text-mono">r {pack.radius}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        <CtaLink href={action.href} variant="outline" className="group">
          {action.label}
          <ArrowRight
            className="transition-transform size-4 group-hover:translate-x-0.5"
            aria-hidden
          />
        </CtaLink>
      </div>
    </Section>
  )
}
