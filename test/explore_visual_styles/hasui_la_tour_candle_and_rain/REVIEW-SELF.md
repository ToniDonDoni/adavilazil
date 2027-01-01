# REVIEW-RESULT — The Candle and the Rain

Self-check on `image.png` (1024×1536, 1.4 MB), measured on raw RGB plus `view_image`.

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | PNG 1024×1536, <4 MB, no text | pass | 1.4 MB; no glyphs |
| 2 | Aperture ≥35%, visible ≥32% | pass | glass rect 734×886 = 41.3%; mullions+transom 2.0%, figure overlap ~2.3% → visible ≈37% |
| 3 | Flame brightest, max in bbox, bright ≤1.5% | pass | max V 0.996 at (343,887), inside flame bbox; V>0.9 = 0.14% |
| 4 | Blue-black ≥55% | pass | 76.3% |
| 5 | Warm 4–12%, confined to halo/cheek/hands/reflection | pass | 5.6%; no warm outside halo/reflection by inspection |
| 6 | One figure, head top 500–650, x≤470, hands near flame | pass | head top 504; figure x 108–462; hands 362–438 × 1040–1078, ~131 px to flame centre |
| 7 | Lit cheek 15–35% of head ellipse | pass | measured 20.5% of head ellipse |
| 8 | ≥120 visible rain streaks, 11–14°, clipped | pass | 195 generated in glass clip; slant 12.5°; none outside glass |
| 9 | Three planes readable | pass | table+candle, figure+frame, roofs+sky |
| 10 | ≥3 sky bands ΔV≥.05, flat roofs, no lit windows | pass | four band means V 0.131 / 0.231 / 0.393 / 0.220; roofs flat, no windows |
| 11 | Candle only warm source | pass | no second flame/lamp/lit window; window warm only as halo spill and dim reflection |
| 12 | Dark zones A,B ≥8% each; total dark ≥25% | pass | A 87%, B 98.8%, total V<0.12 = 55.1% |
| 13 | Stillness | pass | no second figure/motion besides rain |
| 14 | Grain subtle, crisp edges | pass | grain visible at 100% (2–4/255); edges crisp in crops |
| 15 | ≤4 figure tones + rim | pass | hair/back/sleeve/shawl + warm face/hands |

**Self verdict: all pass on measurement.** Visual caveats noted honestly:
- The lit cheek plane is a broad warm shape without facial features; from a distance it reads as a stylised profile crescent. Deliberate La Tour simplification, but it is the weakest element.
- Folded hands read as small warm shapes on the table; not anatomically detailed.
- Candle halo spills onto the lower-left window, which slightly warms the "indigo only" field.
- Candle reflection is partly overlapped by the bright halo/candle, so its own value is hard to isolate.

Files: `image.svg` (28.7 KB), `image.png` (1.4 MB), `render.py` (stdlib only, seed 3112).
