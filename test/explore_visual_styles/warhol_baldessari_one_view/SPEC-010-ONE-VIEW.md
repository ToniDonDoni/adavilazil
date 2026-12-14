# SPEC-010: One View

## Versions
- **Spec Template** 2.0.0
- **Skills Used** [Explore Visual Styles 2.4.0](../../../skills/EXPLORE-VISUAL-STYLES.md), Hyperframes, GSAP and Hyperframes CLI plugin 0.1.2. Renderer 0.8.154.
- **Rules Used** [Color 1.0.0](../../../engineering/COLOR-RULES.md) and [Composition 1.0.0](../../../engineering/COMPOSITION-RULES.md)

## 1. Problem and Current State
A view count hides what an audience means to its author. Can a portrait make a million look small and a single view feel enormous?

## 2. Required State
A thirty-second vertical Russian short opens on an unhappy creator with a million views. Three creators judge their own results against different expectations. A fourth receives one view and a personal response. A final question returns the audience to the opening. The film works muted and has its own rhythmic score.

## 3. Acceptance Criteria
- W. In the serial study, four equal crops share the same gaze, hand position and dark contours. At least three different ink combinations are visible.
- B. In the concealment study a single flat opaque disc hides the eyes and mouth. A phone and a hand still imply the situation.
- H. In the hybrid, one face is both multiplied in different colors and withheld by a disc. A subsequent reveal makes the expression readable.
- C. The printed portraits use a dark key, warm paper and strong flat color. The single personal response interrupts the recurring palette or scale.
- P. The number, eyes and response occupy distinct vertical positions. No essential line is clipped or placed in the bottom fifth.
- N. The opening question and million are visible by 3 s. The first post, ordinary result, previous result and personal response are understandable without sound. The final question leads back to the opening.
- T. A 1080 × 1920 H.264 video runs for 30 s at 30 fps with a stereo AAC score. All frames decode.

## 4. Analysis
See [the selection and comparison](STYLE-ANALYSIS.md). Historical methods are catalogued separately from the decisions made for this film.

## 5. Proposed Solution
Use color rules 1, 5 and 7. Rotate three inks against a stable dark key, then let warm paper take over at the message. Use composition rules 3, 5, 6 and 8. Keep one reading axis, repeat the drawn square, switch between a repeated portrait and a single close face, and let a tiny audience occupy a large frame.

## 6. ToDo
Compare two studies from a common frame, build the motion test, inspect the encoded result and record revisions.

## 7. Implementation Verification
[Verification v1](SPEC-010-ONE-VIEW-VERIFICATION-v1.md)
