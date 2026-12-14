"""Write aligned stems including the master gain envelope and room returns."""
from pathlib import Path
from scipy.io.wavfile import write, read
from scipy.signal import fftconvolve
import numpy as np
from score import T, R, drums, bass, duck, keys, accents, mix, kernels

# The score exposes the two room impulse responses in channel order.
wet = np.stack([fftconvolve(accents[:, ch], kernels[ch])[:len(T)] for ch in range(2)], axis=1)
swell = .78 + .22*duck[:, None]
parts = {'drums': drums, 'sub': bass*duck[:, None], 'keys': (keys-wet)*swell,
         'chimes': accents+wet*swell}
dry = sum(parts.values())
gain = np.divide(mix, dry, out=np.ones_like(dry), where=np.abs(dry)>1e-10)
dest = Path('build/stems')
dest.mkdir(exist_ok=True)
total = np.zeros_like(dry)
for name, part in parts.items():
    track = dest / (name+'.wav')
    write(track, R, (part*gain).astype('float32'))
    rate, samples = read(track)
    assert rate == R and samples.shape == (30*R, 2)
    total += samples
    print(track, 'peak', round(float(abs(samples).max()), 4))
assert np.max(np.abs(total-mix)) < 1e-6
print('Summed stems match the float mix.')
