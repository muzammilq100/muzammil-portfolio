"""Cuts his four sounds into what the room needs: laughs one breath at a time, single knocks, the blow."""
import subprocess,numpy as np,glob,os,wave
from scipy.ndimage import gaussian_filter1d as gf
U='/mnt/user-data/uploads/'; O='/home/claude/w/snd/new/'; SR=44100
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',glob.glob(U+f'*{f}*')[0],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def save(n,y,rms=None,peak=.85,fi=.008,fo=.06):
    y=y.copy(); 
    if rms: e=np.sqrt(np.convolve(y**2,np.ones(2205)/2205,'same')).max(); y*=rms/e
    y*=min(1,peak/np.abs(y).max()); a,b=int(fi*SR),int(fo*SR); y[:a]*=np.linspace(0,1,a); y[-b:]*=np.linspace(1,0,b)
    w=wave.open(O+n+'.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((y*32767).astype('<i2').tobytes()); w.close(); subprocess.run(['ffmpeg','-y','-v','error','-i',O+n+'.wav','-b:a','112k',O+n+'.mp3']); os.remove(O+n+'.wav'); print(n,round(len(y)/SR,2))
def parts(a,th,gap,least):
    e=gf(np.abs(a),SR*.012); on=e>e.max()*th; i=np.where(on)[0]; s=[i[0]]; o=[]
    for x,y in zip(i[:-1],i[1:]):
        if y-x>gap*SR: o.append((s[0],x)); s=[y]
    o.append((s[0],i[-1])); return [(max(0,p-int(.05*SR)),min(len(a),q+int(.12*SR))) for p,q in o if q-p>least*SR]
for n,f,th,gap,least in(('laugh7','child-laughter',.14,.13,.40),('laugh15','girl-soft-laughing',.035,.45,.45)):
    a=load(f); P=parts(a,th,gap,least); print(n,[(round(p/SR,2),round(q/SR,2)) for p,q in P])
    for k,(p,q) in enumerate(P): save(f'{n}_{k+1}',a[p:q],rms=.24)
a=load('door-knock'); e=gf(np.abs(a),SR*.004); from scipy.signal import find_peaks; pk,_=find_peaks(e,height=e.max()*.25,distance=int(.15*SR)); print('knocks',pk/SR)
for k,p in enumerate(pk[:4]): save(f'knock_{k+1}',a[max(0,p-int(.012*SR)):(pk[k+1]-int(.02*SR)) if k+1<len(pk) else min(len(a),p+int(.45*SR))],peak=.9,fi=.002,fo=.05)
a=load('blowing-out'); P=parts(a,.04,.3,.1); print(P); p,q=P[0]; save('blow',a[max(0,p-200):],peak=.8,fo=.1)
