# SPEC: The Treasure Bridge

## Versions
- **Spec Template:** 2.0.0
- **Skills Used:** Explore Visual Styles 2.5.0 (adapted for a three-way concept comparison)
- **Rules Used:** Color 1.0.0 and Composition 1.0.0
- **Repository reference snapshot:** main at c5d4ea52972d1810950a43d80940fef4fe81b2d2

## 1. Problem and Current State
The original illustrative metaphor was readable but visually generic: an overengineered defended connection culminates in a chest representing the value of the destination. The user requested three distinct artistic alternatives and an independent selection.

## 2. Required State
A wide, immediately understandable editorial artwork presents a tiny source VM on the left, an absurdly defended bridge in the center and a giant, open, standalone treasure chest on the right. The grouped bridge caption reads "SSH · Tailscale · Proxy · Firewall"; the source reads "Виртуалка". The gold is the emotional and visual focal point. Technical terms describe the metaphor only; the image does not depict an implementation topology. The artwork should feel intentionally art-directed rather than like a set of generic 3D clip-art icons.

## 3. Acceptance Criteria
- AC1: A tiny source labeled "Виртуалка" appears clearly at left.
- AC2: A recognizable bridge spans the source and asset; repeated generic security symbols convey excessive complexity. The four technology names are readable as a single caption.
- AC3: A visibly open, oversized chest with gold appears at right, without a large sphere or desktop computer.
- AC4: Contrast, scale and a directed reading path make the chest the primary focal point.
- AC5: Each image has a consistent and distinct artistic language, with no extraneous text or decorative competition that obscures the metaphor.
- AC6: The concept remains legible at a reduced size; important elements are not problematically clipped.
- AC7: Three unmodified output images, prompts and independent reviews are retained; selection uses the artistic brief, not only numerical readability.

## 4. Analysis
The useful comparison is between engraved architectural excess, immersive light-led surrealism and modernist conceptual reduction. The desired message is expressed through scale and visual weight rather than a literal technical diagram.

Repository references consulted during assessment:
- [Piranesi's Carceri](../../../reference/visual_styles/piranesi_carceri/README.md): monumental arches, architectural density, scale disparity and etched linework. A adapts texture and architecture, but deliberately departs from strict monochrome and spatial ambiguity to preserve the visible destination.
- [Kuindzhi's Moonlit Night on the Dnieper](../../../reference/visual_styles/kuindzhi_moonlit_dnieper/README.md): dominant darkness, a singular luminous region and atmospheric depth. B adapts these relationships with a deliberately warm gold focal source rather than the reference's cool green-white.
- [Swiss Style](../../../reference/visual_styles/swiss_style_poster/README.md): restrained palette, asymmetrical hierarchy, repetitive geometry, whitespace and functional type. C uses these attributes with illustrative rather than purely primitive chest geometry.
- [Tomaszewski's Polish film posters](../../../reference/visual_styles/tomaszewski_film_posters/README.md): visual shorthand, unexpected scale and a single contradiction. C adapts those conceptual properties, not the artist's painterly line or lettering.

These are creative analogies identified with the repository after the initial concept generation began. None is presented as a faithful reproduction or independently complete study of an artist.

## 5. Proposed Solution
- A — engraving: delicate ink texture and ceremonial medieval security architecture. Gold foil highlights create satire.
- B — nocturnal surrealism: the dominant gold source at the far right throws light along the bridge, subordinating the infrastructure to the asset. Cool teal darkness, warm amber, atmospheric layering, oversized chest and a diagonal recession serve Color Rules 1, 5, 6 and Composition Rules 2, 3, 4, 8, 9, 10.
- C — modernist poster: a single gold region, spare two-dimensional silhouettes, functional typography, repeating arches and security icons. This serves Color Rules 1, 5 and Composition Rules 3, 5, 8, 9.

The three alternatives explore the same subject independently; there is no claim of a formal fourth hybrid output.

## 6. ToDo
Compare the three concepts, generate all originals, inspect them at normal and reduced reading scale, record independent reviews and select the work optimized for artistic expression. Preserve any remaining issues rather than silently treating incomplete criteria as full passes.

## 7. Implementation Verification
See [verification v1](SPEC-TREASURE-BRIDGE-STUDY-VERIFICATION-v1.md). All three were generated once and retained unchanged.
