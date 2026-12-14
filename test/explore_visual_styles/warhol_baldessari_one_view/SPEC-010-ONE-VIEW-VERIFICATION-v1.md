# SPEC-010 · One View · Verification v1

[Specification](SPEC-010-ONE-VIEW.md) · [Final decoded frames](images/contact.jpg) · [Artistic assessment](ART-REVIEW.md)

## Acceptance checklist

| Test | Result | Evidence |
| --- | --- | --- |
| W | Pass | [Edition](images/serial.png). Four equal impressions hold the curl line, grip and gaze fixed. The fingers advance against the phone in the yellow impression and recede in the pink one. |
| B | Pass | [Masked](images/concealment.png). One flat pink disc removes both eyes and the mouth, leaving the grip and camera lenses intact. The [control](images/control.png) was added after the review. |
| H | Pass | Frames 102, 118 and 147. Four numbered faces give way to four visible expressions, then one broad smile. |
| C | Pass | Pink, yellow and turquoise share a dark key. In frames 735 and 780, paper replaces the turquoise ground at the personal message. See the separate grayscale study exception in the art review. |
| P | Pass | The header is above the eyes, which are above the captions. The held text clears the bottom fifth. The lower two phones in the grid share space with a caption, while both upper phones stay legible. |
| N | Pass | Frame 0 asks why a million disappoints. Frames 147 and 189 establish a first post. Frames 320 and 495 give the ordinary and previous results. The sole viewer is identified by frame 735. Frames 855 and 899 ask the viewer a question and return to the opening. |
| T | Pass | Full decode with FFmpeg and stream checks with ffprobe. 900 frames, 1080 × 1920, 30 fps, 30.000 s, H.264 4:2:0 and 48 kHz stereo AAC. Audio peak −1.6 dBFS. |

## Revision record

1. [Initial layout proof](images/initial-review.jpg). The count crowded the portrait, caption bands touched and the first preview tile retained a study. Moved the portrait, spaced the captions and redrew time zero explicitly.
2. Two GPT-6.2-SOL reviewers checked the exported film and the source separately. The first identified a momentary break in the small heading. The second flagged the mutable font link and a browser sample beyond the last encoded frame. The [intermediate sheet](images/header-review.jpg) includes the corrected wipe at frame 91. Pinned the font revision, verified downloads before installation and sampled frame 899.
3. GPT-6.3-Astra assessed the stills against the artistic requirements. Its [findings](ART-REVIEW.md) distinguish the missing comparison from the passing masked image. The unmasked control and the changes to disc contrast and timing followed this review.
4. The author built the movie in a separate clean directory with only the composition, scripts, downloaded font and GSAP. No photographic inputs were present. The final author check used the [decoded sheet](images/contact.jpg) and full decode. The independent reviews predate the last changes.

## Limits of validation

Hyperframes check passed, with a startup readiness timeout advisory. Separate runtime validation reported no console errors and inspection found zero layout issues at 15 samples. The canvas has one linear playhead. The checker cannot assess the contrast of text painted inside it, so the captions were inspected in the exported frames. No Instagram upload or audience testing was performed.
