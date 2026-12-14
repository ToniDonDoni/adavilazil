"""One View. Original 12-bar instrumental, generated at 48 kHz."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io.wavfile import write
from pathlib import Path

R = 48000
beat = .625
rng = np.random.default_rng(815)
tau = np.pi * 2
T = np.arange(30 * R) / R
drums, bass, keys, accents = np.zeros((4, T.size, 2))
duck = np.ones_like(T)


def hz(n):
    return 440 * 2**((n-69)/12)


def times(s):
    return np.arange(round(s*R))/R


def filtered(x, f, kind='lowpass', order=2):
    return sosfilt(butter(order, f, fs=R, btype=kind, output='sos'), x)


def noise(t, f):
    v = filtered(rng.normal(size=t.size), f, 'bandpass')
    return v/v.std()


def hit(bus, b, v, level=1, pan=0):
    start = int(round(R*b*beat))
    n = min(len(v), len(T)-start)
    if n <= 0:
        return
    bus[start:start+n] += level*v[:n,None]*np.sqrt([1-pan, 1+pan])


def kick(b, level):
    t = times(.36)
    th = tau*(52*t + 1.54*(1-np.exp(-t*58)) + .4*(1-np.exp(-t*620)))
    body = np.sin(th)*np.exp(-15*t) + .19*np.sin(2.03*th)*np.exp(-29*t)
    snap = noise(t, [320,4200])*np.exp(-215*t)
    hit(drums,b,np.tanh(1.97*body+.38*snap),level*.73)
    i = round(b*beat*R)
    n = min(len(t),len(T)-i)
    duck[i:i+n] *= 1-.76*np.exp(-20*t[:n])


def snare(b, level=1):
    t = times(.39)
    body = (.79*np.sin(tau*(184*t+.51*(1-np.exp(-t*125)))) +
            .28*np.sin(tau*330*t))*np.exp(-26*t)
    wire = noise(t,[940,12500])
    env = sum(np.exp(-m*np.maximum(0,t-d))*(t>=d)*g for d,m,g in
              [(0,100,.45),(.009,126,.37),(.018,24,.32)])
    v = body + wire*env + noise(t,[380,2500])*.28*np.exp(-19*t)
    hit(drums,b+.015,filtered(np.tanh(1.65*v),11200),level*.56,-.035)
    hit(drums,b+.048,wire*np.exp(-16*t),level*.037,.44)


def hat(b, amp, length=.043):
    t = times(length*5)
    v = noise(t,[6800,15800]) + .38*noise(t,[3600,8700])
    metal = sum(np.sin(tau*f*t) for f in (3831, 5169, 7964, 9243))*.19
    hit(drums,b,(v+metal)*np.exp(-t/length),.099*amp,rng.uniform(-.28,.32))


def sub(b, note, length, glide=0):
    t = times(length*beat)
    f = hz(note)*(1+.63*np.exp(-68*t))*2**(glide/12*np.clip((t-t[-1]+.14)/.11,0,1))
    ph = tau/R*np.cumsum(f)
    env = np.exp(-.9*t)*np.minimum(1,(t[-1]-t)*30)*np.minimum(1,t*164)
    v = np.sin(ph)+.23*np.sin(2*ph+.31)+.09*np.sin(3*ph)
    hit(bass,b,np.tanh(1.65*v)*env,.46)


# Play a detuned electric piano through a simulated sampler. Reuse the
# recorded chords, including hammer noise and pitch drift, in separate cuts.
def piano(note, length=2.4):
    t = times(length)
    f = hz(note)
    pos = t+.00047*np.sin(12*t)+.00008*np.sin(37*t)
    ph = tau*f*pos
    bell = np.sin(ph*3.002)*np.exp(-10*t)*.88
    v = np.sin(ph+bell)+.46*np.sin(ph*1.0037+bell+.19)
    v += (.46*np.sin(ph*2.002)+.28*np.sin(ph*4.012)+.16*np.sin(ph*5.02))*np.exp(-3.5*t)
    v += .25*noise(t,[350,6100])*np.exp(-89*t)
    return v*np.minimum(t*280,1)*np.exp(-(1.35+f/500)*t)


def sample(notes):
    v = np.zeros(2*R)
    for j,n in enumerate(notes):
        i = int(.006*j*R)
        v[i:] += piano(n)[:len(v)-i]*(.19 if j<len(notes)-1 else .24)
    return filtered(filtered(np.tanh(v*1.8),3650),155,'highpass')


def chop(x, b, dur, gain=.22, pan=0, offset=0, reverse=False):
    v = x[int(offset*R):int((offset+dur*beat)*R)].copy()
    if reverse:
        v = v[::-1]
    t = np.arange(len(v))/R
    v *= np.minimum(1,t*310)*np.minimum(1,(t[-1]-t)*59)
    hit(keys,b,v,gain,pan)


palette = [sample(chord) for chord in [
    [53,60,63,68,72,79], [49,56,60,65,68,75],
    [46,53,56,60,65,72], [48,55,58,64,68,73],
    [56,63,67,72,75,82]]]
changes = [0,1,2,3,0,1,3,0,3,1,4,3]
roots = [29,25,34,24,29,25,24,29,24,25,32,24]
patterns = [
    [(0,1),(.78,.46),(1.57,.83),(2.5,.94),(3.77,.42)],
    [(0,1),(.56,.69),(1.78,.9),(2.24,.74),(2.78,.55)],
    [(0,1),(1.55,.87),(2,.9),(2.78,.6),(3.54,.67)]]
for bar, (c, root) in enumerate(zip(changes,roots)):
    s = bar*4
    a = palette[c]
    if bar==8:
        kick(s, .92)
        chop(a,s,.46,.24)
        sub(s,36,.59,-12)
        continue
    if bar==9:
        chop(a,s,.95,.12,0,.06,True)
        chop(a,s+2,1.9,.29)
        sub(s+2,root,1.88)
        kick(s+2,.81)
        hat(s+3,.55,.13)
        continue
    sparse = bar==7
    chop(a,s,1.32 if bar%2==0 else .73,.26,-.07)
    if not sparse:
        chop(a,s+1.54,.37,.15,.22,.025)
        chop(a,s+2.24 if bar%2 else s+2.52,.96,.215,.09)
        if bar in (1,3,5,6,11):
            chop(a,s+3.47,.47,.16,-.25,.04,True)
    for pos, level in ([(0,1),(2,.85)] if sparse else patterns[bar%3]):
        kick(s+pos,level)
    for k in [1,3]:
        snare(s+k,.63 if sparse else 1)
    if bar in (1,3,6,11):
        snare(s+2.79,.23)
    if not sparse:
        for j in range(8):
            if j==7 and bar in (2,6,11):
                for i in range(6):
                    hat(s+3.5+i/12,.28+.09*i,.021)
            else:
                hat(s+j*.5+.042*(j%2)+rng.uniform(.001,.009),
                    [.82,.41,.55,.69,.85,.43,.62,.56][j],.106 if j==7 else .031)
        for j in [1.26,2.77]:
            hat(s+j,.24,.019)
    sub(s,root,1.41 if bar%2 else 1.52)
    sub(s+1.56 if not sparse else s+2,root, .33 if not sparse else 1.13)
    if not sparse:
        sub(s+2.25 if bar%2 else s+2.52,root if bar%2 else root+7, .94,
            12 if bar in (2,6) else 0)
        sub(s+3.54,root+7 if bar%2 else root,.41,-7 if bar in [1,3,11] else 0)

# An answering phrase, pitched up at the first smile and resolved at the end.
for start, phrase in [
    (0, [(0,79),(.55,80),(1.54,75),(2.52,72),(3.55,68)]),
    (4, [(.55,72),(1,75),(2.25,68)]),
    (8, [(0,77),(.55,80),(1.54,84),(2.52,80),(3,77)]),
    (12, [(0,76),(1.55,73),(2.24,72),(3.5,67)]),
    (16, [(0,79),(.55,80),(1.54,75),(2.52,72),(3.55,68)]),
    (20, [(0,75),(.55,77),(1.55,72),(3.54,68)]),
    (24, [(0,76),(.55,79),(1.55,73),(2.24,72),(3.55,67)]),
    (38, [(0,77),(.55,80),(1.55,84)]),
    (40, [(0,82),(1.55,79),(2.52,75),(3.55,72)]),
    (44, [(0,73),(.55,76),(1.55,79),(2.25,76),(3,72)])]:
    for j,(p,n) in enumerate(phrase):
        v = piano(n)
        chop(v,start+p,.48 if j%2 else .78,.137,.12)
        chop(v,start+p+.75,.51,.039,-.45)

# Rim taps for refresh, then a two-note chime while the break drops out.
for b in (28,30,32):
    t=times(.26)
    v=(np.sin(tau*903*t)+.54*np.sin(tau*1577*t)+noise(t,[1200,6000]))*np.exp(-53*t)
    hit(accents,b,v,.18)
for b,n in [(34,80),(34.26,87),(38,84)]:
    t=times(1.7)
    x=tau*hz(n)*t
    v=(np.sin(x)+.21*np.sin(2.01*x)+.11*np.sin(3.98*x))*np.exp(-3.9*t)
    hit(accents,b,v*np.minimum(1,t*200),.147)
room = times(.84)
kernels = []
for ch in [0,1]:
    impulse = filtered(rng.normal(size=len(room)),4500)*np.exp(-6*room)
    impulse[:940]=0
    impulse *= .25/np.linalg.norm(impulse)
    kernels.append(impulse)
    keys[:,ch] += fftconvolve(keys[:,ch]+accents[:,ch],impulse)[:len(T)]
    drums[:,ch] += fftconvolve(drums[:,ch],impulse)[:len(T)]*.44
    keys[:,ch] += .004*noise(T,[120,7400])
mix = drums + bass*duck[:,None] + keys*(.78+.22*duck[:,None]) + accents
mix = np.tanh(mix*1.36)*.91
mix *= (np.minimum(1,T*850)*np.minimum(1,(30-T)*20))[:,None]
Path('build').mkdir(exist_ok=True)
write('build/score.wav', R, np.round(mix*32767).astype(np.int16))
print('Stereo mix', mix.shape, 'RMS dB',20*np.log10(np.sqrt(np.mean(mix**2))))
