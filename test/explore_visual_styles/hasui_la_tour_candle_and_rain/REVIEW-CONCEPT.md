# Concept Review — 2026-12-31 trial — «The Candle and the Rain»

**Reviewer:** independent subagent (concept stage)
**Verdict:** REVISE (доработать) before rendering. The idea and style split are strong; every issue below is geometric, layering or measurability — no change of concept is needed.

## Strengths
- Clear one-sentence hinge: Hasui's indigo rain outside, La Tour's single candle inside, glass as the joint.
- Conflicts are named (outside warm lights vs single source) and resolved by making the only outside warm note a reflection of the same candle.
- Omissions are explicit; neither style appears in `state.json.used`; catalog entries exist for both.
- Color/composition rule sections cited; numeric criteria are mostly decidable from pixels.

## Must-fix before render

1. **Layer order bug.** Current order puts wall/reveal (5) *after* frame/mullions (4), so the wall or reveal will occlude the frame if they overlap; and figure (6) before table (7) means a hand resting on the table is painted under the table. Correct painter's order: sky/roofs → rain → glass sheen+reflection → wall+reveal (aperture cut out) → frame+mullions (cover glass edges 2–3 px) → figure → table → forearm/hand above table → candle. State rain is clipped to the aperture and the figure/table are opaque over lower layers.

2. **Reflection patch × mullion × table.** The patch `x 600–760, y 700–900` straddles the mullion at x=690 (opaque) and may be occluded by the table if its back edge is near y≈800. Split reflection across two panes risks reading as two warm points, against criterion 11. Move the patch fully into one pane (left pane `x 470–660, y 690–870`, or right pane `x 710–860`) and give the table polygon coordinates. Define the reflection as a soft elongated blob: no pointed flame tip, no bright core, max V ≤ 0.55, S ≤ 0.45, low opacity; otherwise it violates "no second flame".

3. **Coordinate errors.**
   - Left third is x=341, right third x=683 — the candle at x=430 is 89 px off the line the concept claims it sits on; head centre x=250 is 91 px off (341,512). Either move the candle to x≈341 (in front of dim wall — stronger La Tour falloff; reflection then belongs in the left pane) or reword to "near the left third".
   - Head centre (250, 590) is incompatible with "head top between y=500 and y=650": top ≤ centre y. Give an explicit head silhouette (cx, cy, rx, ry), e.g. cx 300, cy 565, rx 48, ry 60 → top 505.
   - Add exact boxes for: flame (e.g. x 415–445, y 715–775), candle body, table polygon (back edge y≈800), roofline/horizon y (e.g. 840–900), sky band y-range, and the two dark zones of criterion 12.

4. **"Tiny human scale" contradicts the foreground figure.** Hasui's tiny-figure property is marked selected, yet a seated figure at left 45% with head top ~520 and hand within 120 px of the candle is mid-scale, not tiny. Mark that property omitted and replace with "isolated figure against a tall still window"; also fix COMPOSITION-RULES §8 wording ("small figure") in the composition paragraph.

5. **Rule citation error.** "COLOR-RULES §10 color as compositional tool" does not exist — §10 in COLOR-RULES is Color Harmony; "Color as a Compositional Tool" is COMPOSITION-RULES §10. Cite COLOR-RULES §10 only for warm/cool complementary harmony, or drop it.

6. **Criterion 2 ambiguity (≥35% glass).** Aperture bounding box = 580×1020 = 37.6% of frame; mullions (~12 px, both) cost ≈1.2%; figure/forearm overlap with the aperture's left 390–461 strip can cost another 1–3%. Visible glass can drop below 35%. Restate as: aperture bounding rect ≥35% **and** unoccluded visible glass ≥32%; keep figure silhouette x ≤400 except the forearm/hand.

7. **Strict "zero/never" criteria break on antialiasing.** Criterion 5 "no warm pixels elsewhere": allow stray warm pixels ≤0.3% of frame or within 3 px of warm-zone masks. Criterion 8 "zero streaks over wall/table/figure": clip rain to aperture and require 0 visible streak pixels outside glass, tolerance ≤0.05%.

8. **Measurement definitions to add.**
   - #3: global max V ≥0.98, and that pixel inside the flame bbox; V>0.9 ≤1.5%.
   - #6: distance measured from hand bbox to flame centre (x,y); figure bbox max x ≤450.
   - #7: head silhouette = declared ellipse; lit warm cheek area 15–35% of that ellipse, on the candle-facing (right) side.
   - #10: bokashi bands must differ by ΔV ≥0.05, each ≥60 px tall and visible inside one pane; roofs flat with zero lit windows.
   - #14: grain amplitude 2–4/255; flame/hand/frame edge transition ≤2 px.
   - #12: name two rectangles, each ≥8% of frame with V<0.12.

9. **Rain spec is under-specified.** State: 150+ streaks generated, ≥120 visible after mullion/figure occlusion; width 1–2 px; opacity 0.15–0.35; cool hue 195–235; one consistent slant direction (top-right→bottom-left) 11–14°; length 30–70 px. Confirm streak contrast ΔV ≥0.08 against local background and cap the glass-sheen layer opacity ≤0.12 so it does not wash the rain out.

10. **Crisp/soft allocation missing.** Hasui is flat print, La Tour is painterly tenebrism; without a rule the result drifts to a flat vector poster. Declare: exterior (sky, roofs, rain) hard-edged flat shapes + bokashi bands only; interior gradients allowed only in candle halo, lit cheek/hand and reflection; uniform paper grain unifies the two registers.

## Optional
- Narrow warm area from 5–18% to 4–12% for La Tour restraint (18% starts to read as a lit room).
- State that state.json has exactly these two unused folders; reword "neither artist appears in the catalog" to "both are newly added catalog entries absent from state.json.used" (they are now in the catalog).

With fixes 1–10 applied, the concept is coherent and pixel-testable; resubmit for acceptance.
