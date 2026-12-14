# One View / Second edition

[Design and shot timing](DESIGN.md) · [First edition](../README.md)

A 30-second Russian-language Reel. Canvas draws both plates, GSAP controls the clock, Hyperframes captures the picture, and Python synthesizes the music. The drawings and music are original. The saved Three Coasts mixer settings inspired the drum and bass choices. No audio or artwork from the site is needed.

## Build

Use Python 3.9–3.12 with NumPy 2.0.2 and SciPy 1.13.1, Node 22, FFmpeg with libmp3lame, ffprobe and curl. Run the following from this directory. The first build requires network access for Hyperframes, GSAP and Oswald. The fetch script checks the two asset hashes.

```sh
python3 -m venv build/venv
. build/venv/bin/activate
python3 -m pip install numpy==2.0.2 scipy==1.13.1
python3 fetch.py
python3 stems.py
npx --yes hyperframes@0.8.154 render --workers 3 --fps 30 --crf 19 -o build/master.mp4
ffmpeg -v error -y -i build/master.mp4 -i build/score.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -t 30 -movflags +faststart one-view-print.mp4
python3 verify.py one-view-print.mp4
ffmpeg -v error -y -i build/score.wav -c:a libmp3lame -b:a 320k -metadata title='One View • 96 BPM' one-view-beat.mp3
```

The verification script decodes the whole movie and writes images/contact.jpg. Open that sheet to check the captions, counter, expressions and loop. The composition uses a paused render timeline. Use the exported movie for real-time playback.

## Editing

- draw.js contains the shot table in beats, pose functions, portrait paths, mask choreography and fixed print texture. The two plates are composited for every frame.
- DESIGN.md describes the visual methods and the story timing.
- score.py produces build/score.wav on its own. The beat lasts 625 ms. The cut to the phone alert lands on beat 34 at 21.25 seconds. The message arrives on beat 38 at 23.75 seconds.
- stems.py renders the mix and four stereo 48 kHz float WAV stems. Import all four at time zero and unity gain. The stems include master gain and room returns. Mute chimes.wav to remove phone cues.
