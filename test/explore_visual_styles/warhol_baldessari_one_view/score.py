"""A 120 BPM pattern with a break for the last notification."""
import wave
import numpy as np

rate=48000
rng=np.random.default_rng(341)
mix=np.zeros((30*rate,2))
def emit(start,length,fn,amp,pan=0):
    pos=int(start*rate)
    t=np.arange(min(int(length*rate),len(mix)-pos))/rate
    sample=amp*fn(t)*np.minimum(1,t*900)*np.minimum(1,(length-t)*90)
    mix[pos:pos+len(t)]+=sample[:,None]*np.sqrt([1-pan,1+pan])
def hz(note):
    return 440*2**((note-69)/12)
def key(start,n,length=.42,amp=.11,pan=0):
    def voice(t):
        a=2*np.pi*hz(n)*t
        return np.exp(-t*3/length)*(np.sin(a+.82*np.sin(2*a)*np.exp(-13*t))+.2*np.sin(3.003*a))
    emit(start,length,voice,amp,pan)
def noise(t):
    return np.diff(rng.normal(size=len(t)+1))*.37
for j in range(60):
    s=j/2
    if 18<=s<22 or 23<=s<27.5:
        continue
    emit(s,.34,lambda t:np.sin(2*np.pi*(49*t+2.1*(1-np.exp(-39*t))))*np.exp(-13*t),.62)
    if j%2:
        for lag in [0,.013,.029]:
            emit(s+lag,.16,lambda t:noise(t)*np.exp(-27*t),.22)
        emit(s,.17,lambda t:np.sin(1180*t)*np.exp(-32*t),.16)
    for d in [0,.25,.385] if j%4==3 else [0,.25]:
        emit(s+d,.09,lambda t:noise(t)*np.exp(-46*t),.13 if d else .055,(-1)**j*.36)
    root=[38,38,34,36][(j//4)%4]
    for offset,n in [(0,root),(.32,root+12 if j%2 else root+7)]:
        emit(s+offset,.27 if not offset else .15,
             lambda t:np.tanh(1.4*np.sin(2*np.pi*hz(n)*t)+.53*np.sin(4*np.pi*hz(n)*t))*np.exp(-6*t),.31)
    if j%4 in (0,3):
        for k,n in enumerate([0,7,15 if root==38 else 16]):
            key(s+.17+k*.019,root+24+n,.26,.085,k*.4-.4)
for s in [0,3,7.5,12,18,27.5]:
    emit(s,.22,lambda t:noise(t)*np.exp(-18*t),.23)
    for i,n in enumerate([74,81,86]):
        key(s+.065*i,n,.33,.11)
for s in [18.43,19.43,20.43]:
    emit(s,.14,lambda t:np.sin(7600*t-12000*t*t)*np.exp(-56*t),.24)
    key(s+.05,51,.19,.17)
for i,n in enumerate([81,88]):
    key(21.5+.14*i,n,1.15,.23)
for j,notes in enumerate([[58,65,69,74],[60,67,72,76],[62,69,77,81],[65,69,74,81]]):
    for i,n in enumerate(notes):
        key(23.5+j+i*.085,n,1.85,.125,(i-1.5)*.3)
        key(23.86+j+i*.085,n,1.45,.032,(1.5-i)*.4)
mix=np.tanh(mix*1.85)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
with wave.open('build/score.wav','wb') as out:
    out.setparams((2,2,rate,0,'NONE','NONE'))
    out.writeframes((32767*mix).astype('<i2').tobytes())
print('Stereo peak',np.abs(mix).max())
