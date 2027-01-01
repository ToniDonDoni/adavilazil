# The Golden Grove Keeper — Harper × Klimt

A flat heraldic nature panel for 2027-01-01. Charley Harper's owl is assembled from circles, triangles and straight-sided feather rows; Gustav Klimt's golden mosaic disc, spirals and tiled border frame it. Teal negative space keeps the silhouette crisp.

![The Golden Grove Keeper](images/01-golden-grove-keeper.png)

- [Specification](SPEC-HARPER-KLIMT-GOLDEN-GROVE-KEEPER.md)
- [Concept review](REVIEW-CONCEPT.md)
- [Verification and independent result review](REVIEW-RESULT.md)
- [Generator](render.py) — Python standard library, deterministic, no gradients/blur/text
- 1024 × 1536 PNG; 15 of 15 acceptance criteria passed in self and independent review

## Regenerate
```
python3 render.py
ffmpeg -y -loglevel error -i image.svg -frames:v 1 image.png
```
`render.py` writes `image.svg` in the working directory.
