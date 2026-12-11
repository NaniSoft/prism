---
'@nanisoft/prism-ui': minor
---

Add `labelFirst`, `headingAlign` and `size`, and lighten the particle field and reveal entry

`Metric` gains an optional `labelFirst` prop: the figure still reads first by default, but a stat tile in a card grid can now lead with its name, so a long delta no longer sits between the figure and the words that say what it is. `Stats01` passes it on every tile and gains `headingAlign` (`start` keeps the heading flush left for operate surfaces such as consoles; `center` remains the default landing arrangement) and `size`, forwarded to `Section`, so a console composition can take the compact rhythm instead of a landing band's full section padding. A `Metric` value no longer sets tabular figures, which drew a slashed zero at display sizes.

`TsparticlesField` now loads its engine and slim preset by dynamic import inside the one shared arming promise, defers arming until the browser is idle (the server-rendered floor paints the complete figure first), runs at 30 fps instead of 60, and pauses while the document is hidden or the field is offscreen. Pages that wear the field no longer pay for the engine in their initial bundle, and a page that never mounts it never fetches it.

The `prism-reveal` entry now begins at partial opacity (0.35) with a shorter scroll range, so no section is unreadable or invisible at any scroll position; arrival remains bound to the reader's own scroll through a view timeline, with no script and no clock. The aurora wash planes move one veil rung deeper at both intensities (`present` leads at `veil-quiet`, `subtle` at `veil-light`), the wash root fades at its container edges so an in-column wash dissolves instead of clipping as a rectangle, and the spectrum ink on display type now sweeps through `brand-ink` stops, which hold their contrast as text in every pack and mode.
