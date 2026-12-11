# Contrast audit

Computed from the token hex values with alpha blending, using the WCAG relative-luminance formula. "Large text" means at least 24px, or 18.66px and bold. Ratios were re-checked against the rendered page in the browser at 1440 x 900.

## Pairs

| Foreground | Background | Ratio | Required | Result |
| --- | --- | --- | --- | --- |
| Ink `#0B0B0A` | Cream `#F6EEE1` | 17.10 | 4.5 | Pass |
| Ink-soft `#3A3A36` | Cream `#F6EEE1` | 9.92 | 4.5 | Pass |
| Cream `#F6EEE1` | Forest `#33493A` | 8.46 | 4.5 | Pass |
| Cream 75% | Forest `#33493A` | 5.58 | 4.5 | Pass |
| Cream 70% | Forest `#33493A` | 5.10 | 4.5 | Pass |
| Cream `#F6EEE1` | Ink `#0B0B0A` | 17.10 | 4.5 | Pass |
| Cream 70% | Ink `#0B0B0A` | 8.52 | 4.5 | Pass |
| Cream 60% | Ink `#0B0B0A` | 6.46 | 4.5 | Pass |
| Amber `#FBAD1B` | Forest `#33493A` | 5.15 | 4.5 | Pass |
| Sand `#DCD2BF` | Forest `#33493A` | 6.50 | 4.5 | Pass |
| Ink `#0B0B0A` | Amber `#FBAD1B` | 10.40 | 4.5 | Pass |
| Ink 75% | Amber `#FBAD1B` | 6.32 | 4.5 | Pass |
| Ink 70% | Amber `#FBAD1B` | 5.51 | 4.5 | Pass |
| Ink `#0B0B0A` | Vermilion `#F05A31` | 5.82 | 4.5 | Pass |
| Ink `#0B0B0A` | Terracotta `#BF6539` | 4.82 | 4.5 | Pass |

## Adjustments made

Three initial choices did not clear AA for small text, so they were raised:

- Mono metadata on forest moved from cream at 55% (3.80:1) to 70% (5.10:1).
- Mono metadata on ink moved from cream at 45% (4.06:1) to 60% (6.46:1) and 65% (7.45:1).
- The internship duration on the amber card moved from ink at 60% (4.17:1) to 70% (5.51:1).

## Notes

- Outline echo stacks render a transparent fill with an amber stroke and are `aria-hidden`. They are decoration, not text, so they are not held to text contrast; the stroke against forest measures 5.15:1.
- Body text on cream and on forest passes AA at every breakpoint. Body copy on the cream background uses ink-soft, never a lighter grey.
- Hover fills use terracotta behind ink text (4.82:1). Work rows and contact rows switch their text from cream to ink on hover for that reason.
- Amber is only ever used with ink on top, or as a background for ink text, never as text on cream.
