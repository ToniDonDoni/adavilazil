# One View

[Second edition — source and build instructions](second_edition/README.md)

## First edition

[Watch the 30-second film](one-view.mp4) · [Specification](SPEC-010-ONE-VIEW.md) · [Art direction](STYLE-ANALYSIS.md) · [Brief](BRIEF.md) · [Art review](ART-REVIEW.md) · [Verification](SPEC-010-ONE-VIEW-VERIFICATION-v1.md)

Why would someone be sad about a million views? Four fictional creators check their own posts. The film is in Russian. The soundtrack is instrumental and all dialogue is on screen.

[![Frames from the encoded film](images/contact.jpg)](one-view.mp4)

| Serial color study | Concealment study |
| --- | --- |
| ![Four color impressions of one drawing](images/serial.png) | ![Pink disc covering a face, phone visible](images/concealment.png) |

## Build
Run from this directory. Tested with Node 22.23, Python 3.9, NumPy 2.0.2, curl, FFmpeg 8 with libx264, ffprobe and Chrome Headless Shell. The initial setup needs network access. Hyperframes can provision its own browser.

```sh
python3 -m venv build/venv
build/venv/bin/python -m pip install numpy==2.0.2
python3 fetch.py
build/venv/bin/python score.py
npx --yes hyperframes@0.8.154 check
npx --yes hyperframes@0.8.154 render --workers 3 --fps 30 --crf 17 -o build/master.mp4
ffmpeg -v error -y -i build/master.mp4 -c:v libx264 -threads 5 -preset medium -crf 22 -pix_fmt yuv420p -c:a copy -movflags +faststart one-view.mp4
python3 verify.py
```

For the two independent studies, matching control and browser samples, set `CHROME_PATH` to a local Chrome or Chrome Headless Shell executable, then run the following.

```sh
npm install --prefix build --no-save puppeteer-core@25.12.0
NODE_PATH=build/node_modules node review.cjs
```

## Edit
- [draw.js](draw.js) contains procedural Canvas paths, pose curves, the palette, the shot list, captions and timed wipes. The only inputs to a pose are the character, palette and time.
- [index.html](index.html) registers one paused timeline in Hyperframes. Preview through Hyperframes to see motion. Opening the HTML directly shows the starting pose.
- [score.py](score.py) synthesizes percussion, pitched tones and notification sounds from waveforms and seeded noise. No music samples are required.
- [fetch.py](fetch.py) retrieves [GSAP 3.14.2](https://gsap.com/standard-license/) and [Oswald](https://github.com/google/fonts/blob/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl/oswald/OFL.txt) into the ignored build directory and checks SHA-256 before installation.
- [verify.py](verify.py) checks stream properties, decodes the entire film and rebuilds the contact sheet. Font rasterization, the system monospace face and encoders can vary between hosts.
