# CONCEPT — «The Candle and the Rain»

**Run:** 2026-12-31 trial (replacement for the superseded Hiroshige × Leiter study)
**Pair:** Kawase Hasui (`kawase_hasui_night_prints`) × Georges de La Tour (`georges_de_la_tour_candlelight`)
**Skill:** EXPLORE-VISUAL-STYLES v2.5.0
**Pair status:** both are new reference entries added for this run; neither appears in any earlier test, catalog entry or `state.json.used`.

## Idea
A small room at night. A woman sits at a table beside a tall window, hands resting near a single candle, while the candle lights her cheek, fingers and sleeve edge. Outside, a shin-hanga town sleeps under indigo rain; the candle returns as a soft amber reflection on the wet glass. Nothing moves except the rain. Hasui carries the outer world (flat indigo bands, rain marks, roof silhouettes), La Tour the inner one (one candle, hard falloff, simplified dark masses); the glass is the hinge.

## Selected properties
**Hasui:** deep indigo/blue-black night; soft horizontal bokashi bands in the sky; many thin parallel slanting rain streaks; flat roof/eave silhouettes; one small warm reflection in the glass; isolated figure against a tall still window.
**La Tour:** one warm light source only (candle); hard falloff; warm-lit cheek/hands against a body merging into shadow; calm geometric simplification; silence.
**Still-life object:** one shallow bowl with a cool rim on the right side of the table (La Tour quiet still life, no second light).
**Omitted:** Hasui's tiny distant figures (the sitter is mid-scale), bright street lanterns, snow, signature and cartouche; La Tour's religious props, mirrors, skulls and detailed features.
**Conflict resolved:** Hasui's outdoor warm lights would compete with La Tour's single source, so the only outside warm note is a dim reflection of the same candle, not a second lamp.

## Spatial setup (coordinates, 1024×1536)
- Window outer frame: x 240–1010, y 90–1020; glass aperture: x 268–982, y 112–998 (714×886 = 40.2% of frame).
- Opaque mullion x 690 (right third line 683–690), transom y 400; window frame bars 26 px.
- Table: far edge y=1000, top surface 1000–1315, front panel 1315–1536.
- Sitter: head ellipse cx 282, cy 562, rx 44, ry 58 (top y=504); bun at (238,550) r 23; back/shoulder mass x 108–462; lit cheek plane on candle-facing right side, no eyes/mouth.
- Candle: body x 323–359, y 946–1046; wick to y 928; flame bbox x 331–353, y 878–942 (centre 341, 910).
- Folded hands: bbox x 362–438, y 1040–1078, resting on the table; nearest edge to flame centre ≈ 137 px.
- Reflection patch on glass: x 490–530, y 792–884, soft blob only (no flame tip, V ≤ 0.55, S ≤ 0.45).
- Roof line: y 900–998; sky bands: 112–292, 292–462, 462–642, 642–842.
- Dark negative zones: rect A x 0–300, y 1100–1536; rect B x 700–1024, y 0–90.

### Layer order (back to front)
1. Night sky, bokashi bands, far hills, flat roofs, eave/pole silhouettes (all inside glass clip; hard flat shapes).
2. Rain streaks (clipped to glass aperture, 175 generated, opacity 0.15–0.35).
3. Wet-glass sheen (opacity ≤0.10); a soft candle reflection blob is added at the end, in unoccluded glass right of the figure.
4. Window frame, mullions and sill (opaque; cover rain and reflection at edges).
5. Dark interior wall (aperture is drawn by the glass above; wall sits outside the aperture). No element of the wall is drawn over the frame.
6. Figure: back mass, sleeve, neck, head, cheek crescent, shawl edge (opaque, edges crisp except warm rim).
7. Table top polygon and grain lines (occludes the lower figure/back).
8. Forearm and hand drawn ON TOP of table, touching the table surface.
9. Candle, holder, flame, radial halo (drawn last so warm light falls on hand, sleeve and table).
10. Paper/woodblock grain overlay at low opacity.

## Time frame
One continuous present night; no anachronism, no modern objects; light is candlelight plus its faint glass reflection.

## Color solution
COLOR-RULES §5 dominant color, §6 color temperature / color as environment, §10 color harmony (warm–cool complement). Indigo/blue-black covers the wall, night and shadows (target 60–65%). Amber/ochre only around the candle: flame, halo, cheek, hand, sleeve rim and glass reflection (4–12% of frame). No red, no green, no second warm hue. Emotion: measured warmth inside a cold, still night.

## Composition solution
COMPOSITION-RULES §1 rule of thirds (mullion on right third line; head near left third x≈300/341), §2 leading lines (table edge, mullion), §3 negative space, §4 three-plane depth and frame-within-a-frame (window), §8 scale contrast (isolated sitter against tall night window), §10 color as focus (single warm accent in a cool field). Candle is the focal point; reflection is its echo.

## Crisp / soft allocation
Exterior: hard-edged flat silhouettes and bands (Hasui); bokashi blur only in sky bands and glass reflection. Interior: crisp figure/table/frame edges; soft gradients only in the halo, cheek, hand and flame. Paper grain unifies both.

## Acceptance criteria (observable, numeric)
1. Output is a 1024×1536 PNG, < 4 MB, with **no letters, numerals, signatures or logos**.
2. Window glass aperture bounding rect is **≥ 35% of frame**; actually visible unoccluded glass (excluding mullions, frame and figure overlap) is **≥ 32%**. Frame and mullion are opaque and visibly occlude rain/night.
3. Candle flame is the **global brightest region**: global max V ≥ 0.98 and the max pixel lies inside flame bbox x 331–353, y 878–942; pixels with V > 0.9 cover **≤ 1.5%** of frame and stay inside the flame/halo.
4. Blue-black field (hue 190–265°, V < 0.30) covers **≥ 55%** of frame.
5. Warm amber/ochre (hue 15–55°, S > 0.25, V > 0.35) covers **4–12%** of frame, confined to halo, cheek, hand, sleeve rim and reflection patch x 332–380, y 730–900; stray warm pixels elsewhere **≤ 0.3%** (3 px antialias tolerance).
6. **Exactly one human figure.** Head top y=504 (inside 500–650), head ellipse cx 282 cy 562 rx 44 ry 58. Whole figure x ≤ 470. Folded-hands bbox x 362–438, y 1040–1078; distance from hand bbox edge to flame centre ≤ 150 px.
7. Face only partly lit: warm-lit pixels inside the head ellipse are **15–35%** of head ellipse area, located on the right (candle-facing) side; no eyes/mouth lines.
8. **≥ 120 visible rain streaks** inside glass after occlusion (195 generated: 175 normal + 20 heavier), opacity 0.16–0.34. All slanted 11–14° from vertical, length 30–70 px, width 1–2 px, hue 195–235, opacity 0.15–0.35. Outside the glass: **0** streak pixels, tolerance ≤ 0.05% for antialias at frame edge.
9. Three depth planes readable: foreground table + candle, middle figure + window frame, background roofs + sky. Frame overlaps sky; figure overlaps frame reveal/wall.
10. Hasui traits: sky has **≥ 3 horizontal value bands** with ΔV ≥ 0.05 between adjacent bands and each ≥ 60 px tall; roofs are flat silhouettes with **zero lit windows**; one small warm reflection exists in the glass.
11. La Tour traits: candle is the **only warm light source**; no second flame, lamp or lit window; most wall and figure back near-black with clean simplified edges.
12. Dark negative space: rect A (x 0–300, y 1100–1536) and rect B (x 700–1024, y 0–110) each have **≥ 8%** of their area with V < 0.12; total frame area with V < 0.12 is **≥ 25%**.
13. Stillness: no motion blur, no second person, no animals, no movement cues except rain.
14. Surface: mottled paper/woodblock grain of 2–4/255 amplitude, no edge transition wider than 2 px on flame, hand or frame (edges stay crisp).
15. Figure uses ≤ 4 solid tones plus one warm rim tone; no gradients inside the hair/back mass.

## Verification plan
- Decode PNG to raw RGB; measure 2–7 and 12 in Python with named rects/ellipses; inspect crops for 8, 10, 14.
- `view_image` inspection for 1, 8–11, 13–15.
- Measured on final PNG: warm 5.6%, blue-black 76.3%, dark 55.1%, bright 0.14%, lit cheek 20.5% of head ellipse, max V 0.996 inside flame bbox.
- Independent concept review completed; independent result review after rendering; revise if any criterion partial/fail.
