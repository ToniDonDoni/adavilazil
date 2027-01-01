# The Candle and the Rain — Hasui × La Tour

A night interior built from two new reference styles: Kawase Hasui's indigo rain and flat roof silhouettes outside, Georges de La Tour's single candle and simplified dark figure inside. A seated woman rests her folded hands by a candle; her cheek and fingers catch the only warm light while rain falls beyond the glass.

![The Candle and the Rain](images/01-candle-and-rain.png)

- [Specification](SPEC-HASUI-LA-TOUR-CANDLE-AND-RAIN.md)
- [Concept review](REVIEW-CONCEPT.md)
- [Self verification](REVIEW-SELF.md)
- [Independent result review](REVIEW-RESULT-INDEPENDENT.md)
- [Generator](render.py) — Python standard library, deterministic seed, rasterized from `images/01-candle-and-rain.svg` with ffmpeg/librsvg

## Result
The final version uses a local candle glow after Doni asked for the wide halo to be removed. The earlier wide-halo variant is kept in `images/02-candle-and-rain-wide-halo.png`. An independent reviewer passed 11 of 15 criteria before revision; the checked fixes were a smaller halo, a reflection in unoccluded glass, a cheek clipped to the head, and a rain-opacity cap.

## Regenerate
```
python3 render.py
ffmpeg -y -loglevel error -i image.svg -frames:v 1 image.png
```
`render.py` writes `image.svg` in the working directory.
