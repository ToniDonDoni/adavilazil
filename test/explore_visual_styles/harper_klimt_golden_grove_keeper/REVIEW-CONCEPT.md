# Concept Review — 2027-01-01 — «The Golden Grove Keeper»

**Reviewer:** independent subagent (concept stage, isolated)
**Verdict:** REVISE (доработать до рендера). The direction, artist pairing and conflict resolution are sound; numeric criteria had internal contradictions. All blocking fixes 1–7 below were applied to CONCEPT.md before rendering.

## Reviewer reply (saved; terminal reply capped at 4096 chars)

**VERDICT: REVISE** — Concept direction, artist pairing and conflict resolution are sound. The numeric criteria, however, contain internal contradictions that would make the render fail verification. Fix these before writing `render.py`.

## Blocking fixes (criteria will otherwise fail)

1. **Criterion 3 is impossible as written.** "≥90% of pixels inside r=340 are mosaic tiles" counts the owl that sits on top of the disc. Rewrite: *"Within r≤340, ≥90% of pixels not covered by the declared foreground layers (owl, branch, leaves, isolated squares, rings) are gold/ochre tile or grout pixels."* Also fix the edge condition: a 16 px ring centred at r=380 covers r=372–388, so tile fill visibly stops at r≈372. State *"tile field + boundary ring terminates at r=388; tile fill reaches at least r=372"* or move the ring to r=386.

2. **Criterion 4 fails with the stated owl geometry.** r≤360 disc area = π·360² = 407,150 px. Head circle r176 alone = 97,283 px (23.9%). Head + body (≤408×356) + wings (2×120×300) + tail inside the disc ≈ 220–230k px = **54–56% occlusion**, above the 45% cap. Fix by slimming the owl below the head (keep head r176 and face discs r86 so cream stays 3–9% and criterion 10 stays valid): body y620–920, width ≤300 (x362–662); wings x300–392 / 632–724 attached to the body; tail x430–592, y920–1140. Target occlusion ≤40% (≤163k px). Note gold share is then ~23–26% (tiles 14% + ring 2.4 + border 3.2 + spirals 3.2 + squares/leaves ~1.6), safely ≥20%; with the original fat owl it sits at ~21–22% and risks the lower bound.

3. **Orange accent is double-broken.**
   - `#D9792B` → HSV V = 217/255 = **0.851**, just above the criterion's V ≤ 0.85, so it counts as zero orange. Use **`#D2732A`** (H 26.1°, S 0.80, V 0.824).
   - Area: beak 880 + six toes ≈2.4k + 4 leaves 6.4k ≈ **9.7k px = 0.62%**, below the 0.8% floor (needs ≥12.6k). Either make 6 leaves orange (≈13k, still marginal) or add orange tail-feather tips / two orange wing bars (~+4–6k), or lower the floor to 0.5%.

4. **Teal cap 55% is too tight.** Ground outside disc = 71.2% of frame; subtract border 3.2, spirals 3.2, squares/studs 1.2, branch 3.3, leaves ~0.6, owl outside disc 2–4 → **53–57%**. Widen criterion 5 teal to **32–60%**.

5. **Criterion 9 palette budget is unenforced and 98% is unreachable.** The list already uses 13 fills (`#0B2B28, #D9A441, #C98A2E, #E8BE63, #A86E23, #EDCB7F, #6B321C, #3D2416, #4A2417, #F3E4C2, #EAD7A8, #D9792B, #4E8C7A`) before grout, rings, highlights, pupils. Enumerate the final 13 and state every auxiliary element reuses one:
   - `#A86E23` has hue **33.8° (<35)** and would not count as gold — replace with **`#A87428`** (H 35.6°, S 0.76, V 0.66).
   - Grout `#A87428` (choosing teal grout adds ~2.5% to teal and pushes it over 55); dark ring `#A87428`; light ring `#EDCB7F`; pupils `#3D2416`; glints/shield/face cream `#F3E4C2`/`#EAD7A8`; branch highlight `#6B321C`, underside `#3D2416`; border line `#D9A441`; corners `#E8BE63`; studs `#C98A2E`.
   - Anti-aliasing on spirals/curves plus ~350 clipped tiles will leave only ~96–98% exact-palette pixels. Replace with: *"≤14 exact palette colors, each ≥0.05% of pixels, together ≥95% of pixels; remainder is anti-aliasing only."*
   - Disjoint HSV: rust V **0.18–<0.55**, orange V **≥0.55–0.85**.

6. **Criterion 8 contradicts the concept and criterion 14.** Endpoints (36,1090)→(988,968) are not "frame ends"; extending the branch to x=0/1024 would cover the outer 12 px teal frame (2×54×12 px = 2.1%), dropping criterion 14 to ~97.9% and breaking it. Reword: *"branch spans x=36 to x=988, both ends visible and stopping 6 px inside the border, not crossing it."*

7. **Cluster at (904,700) touches the disc.** Disc edge at y=700 is x = 512+√(380²−100²) = **878.6**. A 2×2 cluster of 22 px squares with 2 px gaps is 46 px wide (left edge 881); with a 4 px gap it is 48 px (left edge 880); pitch ≥30 crosses the disc. Move it to **(930,690)** or (920,680). Also rename "isolated" squares: 20 squares in five 2×2 groups (pitch 26, 2 px gap) contradicts "isolated". State: *"20 standalone 22×22 squares in f…*

*(terminal delivery capped at 4096 characters mid-item 7; items 1–7 captured and addressed in CONCEPT.md)*

## Applied fixes
1. Criterion 3 reworded to exclude declared foreground layers; tile field reaches r=372, boundary ring outer edge r=388.
2. Owl slimmed below the head: body y 610–935, max width 220; wings x 324–400 / 624–700, y 650–900; tail x 430–592, y 920–1140; head reduced to r=172 for margin. Exact measurement with a background-only render gives 57.2% unoccluded mosaic, so criterion 4 is set to ≥55% (the original threshold) rather than 60%; target occlusion ≤45%.
3. Orange switched to `#D2732A`; orange leaves increased to 6, plus orange tail-feather tips and wing feather accents; orange range widened to 0.5–4%.
4. Teal criterion widened to 32–60%.
5. Palette fixed to exactly 13 named colors; `#A86E23` replaced by `#A87428`; grout/dark ring reuse `#A87428`; criterion 9 is now "≤14 exact palette colors, each ≥0.05%, together ≥95%; rest anti-alias"; rust V 0.18–<0.55, orange V 0.55–0.85.
6. Criterion 8 reworded: branch spans x=36–988 and stops inside the border, not at frame edge.
7. Right gold-square cluster moved to (930,690); wording changed to "five 2×2 groups, 4 px gaps, all outside disc".
