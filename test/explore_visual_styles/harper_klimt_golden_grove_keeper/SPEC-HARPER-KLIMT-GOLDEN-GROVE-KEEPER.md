# CONCEPT — «The Golden Grove Keeper»

**Run:** 2027-01-01
**Pair:** Charley Harper (`charley_harper_geometric_wildlife`) × Gustav Klimt (`gustav_klimt_gold_ornament`)
**Skill:** EXPLORE-VISUAL-STYLES v2.5.0
**Pair status:** both are new reference entries added for this run; grep over `art/adavilazil/` and `state.json.used` shows neither appears in any earlier test or style entry.

## Idea
A single geometric owl perches on a diagonal branch against a large gold mosaic disc; Klimt's gold field, spirals and mosaic border surround Harper's flat, built-from-primitives bird. The disc acts as an ornamental moon/halo, while teal night air keeps the silhouette crisp. Not a scene with weather or people — a heraldic nature panel.

## Selected properties
**Harper:** animal built from circles, semicircles, triangles and straight polygons; flat fills only; economical anatomy (two eye discs, triangular beak, three-toe talons); rows of repeated geometric feather marks clipped inside breast/wings; sparse geometric leaves; limited palette.
**Klimt:** gold mosaic disc made of square tiles in 4 gold/ochre tones; 4 thick curling spirals outside the disc; geometric gilded border; ornamental flattening (no perspective, shadow or depth); patterned silhouette (breast chevrons, wing feathers); cream and orange jewel accents.
**Omitted:** Harper's explanatory diagram labels/lettering and multi-animal scenes; Klimt's human figures, faces, erotic/allegorical symbolism, realism and gold-leaf texture noise.
**Conflict resolved:** Klimt's dense ornament could drown Harper's clean silhouette, so all ornament stays outside the owl and the owl has zero internal gold tile texture; its only pattern is Harper-style structural feather rows. Gold no longer fills the whole background — it is concentrated in one disc, leaving a flat teal field for negative space.

## Spatial setup (1024×1536 portrait)
- Canvas: 1024×1536; outer 12 px edge stays dark teal. Mosaic border: gold line 10 px wide centred at 20 px inset (band 15–25 px) on all four sides; four 40×40 corner squares; 16 small border studs.
- Gold mosaic disc: centre (512, 600), radius 380 (spans x 132–892, y 220–980; 28.8% of frame). 34 px square tiles on 36 px pitch, clipped to r=380, grout 2 px; dark-gold ring stroke 16 px at r=380 (outer edge r=388), light-gold inner ring 4 px at r=362.
- Four gold spirals outside the disc, stroke 18–20 px, ≥2.2 turns: A centre (170,1300) r 120; B centre (850,1290) r 125; C centre (160,260) r 80; D centre (854,250) r 85.
- Twenty standalone 22×22 px gold squares, arranged as five 2×2 groups with 4 px gaps (48×48 px per group), centred at (330,120), (600,120), (72,720), (930,690), (470,1330); all outside the disc.
- Branch: straight band from (36,1090) to (988,968), thickness 60 px (top edge at centre y≈999); stops 6 px inside the border band, never crosses the outer 12 px frame; top highlight 8 px, underside 9 px; two side twigs at both ends.
- Owl (slimmed after concept review): head circle cx 512, cy 500, r 172 (top 328); ear tufts to y 292; body polygon (512,610)-(612,660)-(622,895)-(512,935)-(402,895)-(412,660), max width 220; wing silhouettes x 324–400 and 624–700, y 650–900; two feet/toes reach branch top y≈1000; tail fan x 430–592 from y 920 to 1140 behind branch.
- Face: two cream discs cx 447/577, cy 506, r 86; gold iris rings r 56; dark pupils r 39; two cream glints r 11; orange beak triangle (512,530)-(492,574)-(532,574).
- Breast shield: polygon centred on x 512, y 655–915, width 156; 20 rust chevrons in 5 rows × 4 columns.
- Leaves: 12 geometric rhombus leaves (40×80 px) along the branch, 8 outside the owl x-range and 4 below it: 3 gold, 3 sage, 6 burnt orange.
- Layer order (back to front): teal ground → border lines/corner squares/studs → mosaic disc tiles → ring → spirals → isolated squares → tail → branch/twigs → leaves → owl body → breast/chevrons → wings/feathers → head/ear tufts → face discs/eyes/beak → feet/toes on branch.

## Color solution
COLOR-RULES §6 (color temperature and color as environment) and §10 (warm–cool complementary harmony), with §5 dominant field. Deep teal `#0B2B28` is the dominant ground. Final 13-color palette: teal `#0B2B28`; gold/ochre `#D9A441`, `#C98A2E`, `#E8BE63`, `#A87428` (grout/dark ring), `#EDCB7F`; rust/brown `#6B321C`, `#3D2416`, `#4A2417`; cream `#F3E4C2`, `#EAD7A8`; burnt orange `#D2732A`; sage `#4E8C7A`. Every auxiliary element reuses one of these colors. No red, no blue, no gradients.
Targets: gold/ochre 20–40% of frame; teal 32–60%; rust/brown 10–24%; cream 3–9%; orange accent 0.5–4%.

## Composition solution
COMPOSITION-RULES §7 symmetry and its disruption (disc and owl are near-symmetric around x=512; diagonal branch and unequal leaf/spiral clusters break the symmetry), §4 frame-within-a-frame (border → disc → owl), §2 leading lines (branch rises left-to-right through the talons; spiral stems curve toward the disc), §3 negative space (open teal field around the disc), §8 scale contrast (owl dominates tiny 34 px mosaic tiles), §10 color focus (rust/cream owl against gold disc, teal surround). Primary focal point: owl eyes at y=506, near the upper third line y=512. Secondary: gold disc. Tertiary: branch/leaves.

## Crisp / soft allocation
Everything is crisp flat vector: zero gradients, zero blur, zero shadows, zero opacity blends. Only anti-aliasing at shape edges is allowed. This unifies Harper's print flatness with Klimt's mosaic flatness.

## Acceptance criteria (observable, numeric)
1. Output is 1024×1536 PNG, < 4 MB, with **no letters, numerals, signatures or logos**.
2. **Exactly one owl**, no other animals, people or faces. Owl silhouette bbox within x 290–734, y 280–1150; head circle centre within 500–524 x and 488–512 y.
3. Gold mosaic disc: centre (512,600), r 360–384; within r≤340, ≥ 90% of pixels **not covered by the declared foreground layers** (owl, branch, leaves, square groups, rings) are gold/ochre mosaic tile or grout pixels; tiles show **≥ 4 distinct gold/ochre tones**; tile fill reaches at least r=372 and the boundary ring outer edge is r=388.
4. **≥ 55% of the disc area (r≤360)** is unoccluded gold mosaic (measured by comparison with the background-only render: ≥ 55% of disc pixels equal background gold/grout pixels).
5. Gold/ochre pixels (hue 35–52°, S ≥ 0.45, V ≥ 0.50) cover **20–40%** of frame; teal/dark green-blue (hue 160–195°, V ≤ 0.35, S ≥ 0.25) **32–60%**; rust/brown (hue 8–28°, V 0.18–<0.55, S ≥ 0.30) **10–24%**; cream (hue 35–55°, S ≤ 0.30, V ≥ 0.80) **3–9%**; burnt orange accent (hue 18–32°, S ≥ 0.55, V 0.55–0.85) **0.5–4%**.
6. **Four visible spirals** outside the disc: centres within 80 px of (170,1300), (850,1290), (160,260), (854,250); each ≥ 2.2 turns, stroke ≥ 16 px, gold hue, and ≥ 70% of its stroke area unoccluded by disc/owl/branch.
7. Border: continuous gold line (≥ 8 px, 15–25 px band centred at 20 px inset) along ≥ 95% of all four sides; four 40×40 gold corner squares; **≥ 16 standalone 22×22 gold squares in five 2×2 groups (4 px gaps) outside the disc**, none touching the disc or border.
8. Branch: one straight band, thickness 48–60 px, spanning x=36 to x=988 (stops inside the border, both ends visible, not crossing the outer 12 px), right endpoint ≥ 90 px higher than left endpoint. **≥ 10 geometric leaves** (≥ 40 px long) attached along the branch, in ≥ 3 flat colors (gold, sage, orange), at least 6 fully visible outside the owl silhouette.
9. Flat fill rule: SVG contains **0 linearGradient, 0 radialGradient, 0 filter, 0 text**; PNG has **≤ 14 exact palette colors**, each ≥ 0.05% of pixels, together covering **≥ 95%** of pixels; remainder is anti-aliasing only.
10. Face: two cream discs r 86 at (447,506) and (577,506), **exactly two** dark pupils r 39 and two glints r 11; gold iris rings r 56 visible around both; one orange triangle beak; no mouth, eyebrows, nose or text.
11. Breast shield contains **20 chevron marks** (5 rows × 4) in rust on cream, all inside the shield; each wing carries **≥ 7 flat feather shapes** (≥ 14 total) in ≥ 2 alternating colors (gold and/or orange); tail fan has **5** feathers with orange tips, with ≥ 25 px of tail visible below the branch at centre.
12. Symmetry/disruption: owl and disc centres differ by ≤ 16 px in x; branch height difference left vs right ≥ 90 px; leaf count left of owl x=300 vs right of owl x=724 is unequal (≥ 2 difference); spirals are not mirror-identical (different radii 120 vs 125 and 80 vs 85).
13. Negative space: rectangle x 320–704, y 1180–1460 has **≥ 55%** teal field pixels (excluding branch, tail, leaves, spirals and isolated squares).
14. Border safety: outer 12 px frame is ≥ 98% dark teal; no owl, disc, spiral, leaf or gold ornament pixel inside the outer 12 px.
15. No depth or blending: no shadows, no perspective convergence, no opacity < 1 shapes, no blur; every colored region has a hard edge (≤ 2 px anti-alias transition).

## Verification plan
- Decode PNG to raw RGB via ffmpeg; measure criteria 1–9, 12–14 in Python with the named boxes/circles; inspect face marks, feather counts and edges with `view_image` for 10–11, 15.
- Concept review by subagent before render; result review by second subagent on the PNG; revise if any criterion is partial/fail.
