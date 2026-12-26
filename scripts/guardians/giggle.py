"""Giggles from the same CC0 recording: its short, clearly voiced syllables, each with its own breath in front, set close together (5-6 a second) in little falling runs."""
import subprocess,numpy as np
from scipy.signal import butter,sosfilt
from scipy.ndimage import gaussian_filter1d as gf
SR=44100; rng=np.random.default_rng(7)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def f0(w):
    w=w*np.hanning(len(w)); c=np.correlate(w,w,'full')[len(w)-1:]; a,b=SR//900,SR//260; k=np.argmax(c[a:b])+a; return SR/k,c[k]/(c[0]+1e-9)
syl=[]
for n in(1418,1419,1420):
    a=load(f'/home/claude/w/snd/in/{n}.mp3'); e=gf(np.abs(a),SR*.010); hop=int(.02*SR); W=int(.03*SR); M=e.max()
    i=W
    while i<len(a)-W*4:
        if e[i]>M*.12:
            F=[f0(a[j-W//2:j+W//2+W//2]) for j in range(i,i+int(.08*SR),hop)]; q=min(x[1] for x in F); fs=[x[0] for x in F]
            if q>.40 and max(fs)/min(fs)<1.30 and 330<np.median(fs)<760: syl.append((q,n,i,np.median(fs),float(e[i:i+int(.08*SR)].mean()),a[i-int(.012*SR):i+int(.105*SR)].copy())); i+=int(.12*SR); continue
        i+=hop
syl.sort(key=lambda s:-s[0]); print(len(syl),[(round(s[0],2),s[1],round(s[2]/SR,2),round(s[3])) for s in syl[:16]]); best=syl[:9]
def rs(x,k): t=np.arange(0,len(x)-1,k); return np.interp(t,np.arange(len(x)),x)
def one(s,f,v,d):
    x=rs(s[5],f/s[3]); n=int(d*SR); x=np.pad(x,(0,max(0,n-len(x))))[:n]; t=np.arange(n)/n; env=np.minimum(1,t/.10)*(1-t)**1.1; x=x/(np.sqrt((x**2).mean())+1e-6)*.13*env*v
    h=rng.normal(0,1,int(.045*SR)); h=sosfilt(butter(2,[1500,5200],'band',fs=SR,output='sos'),h); h*=np.hanning(len(h))*.030*v; return np.concatenate([h,x])
def run(notes,start=0.):   # (gap, pitch, loudness, length)
    out=np.zeros(int(2.4*SR)); t=.02
    for k,(g,f,v,d) in enumerate(notes): y=one(best[(k*2+rng.integers(2))%len(best)],f*rng.uniform(.98,1.02),v,d); i=int(t*SR); out[i:i+len(y)]+=y[:len(out)-i]; t+=g*rng.uniform(.94,1.06)
    return out[:int((t+.18)*SR)]
P=[[(.17,560,.7,.10),(.165,610,1,.10),(.165,585,.95,.10),(.17,550,.8,.10),(.19,515,.6,.11)],
   [(.15,600,.8,.09),(.15,640,1,.09),(.33,620,.9,.11),(.15,590,.8,.09),(.15,625,.95,.09),(.16,585,.75,.10),(.2,540,.5,.12)],
   [(.18,520,.6,.10),(.16,560,.8,.10),(.16,600,1,.10),(.16,640,1,.10),(.17,600,.8,.10),(.2,555,.55,.12)]]
import wave
for i,p in enumerate(P):
    y=run(p); y=sosfilt(butter(2,[260,8200],'band',fs=SR,output='sos'),y); y=y/np.abs(y).max()*.72; f=f'/home/claude/w/snd/out/giggle{i+1}.wav'; w=wave.open(f,'wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((y*32767).astype('<i2').tobytes()); w.close(); subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-b:a','96k',f'/home/claude/w/snd/out/giggle{i+1}.mp3'])
    print(i+1,round(len(y)/SR,2)); 
subprocess.run('ffmpeg -y -v error -i giggle1.wav -i giggle2.wav -i giggle3.wav -filter_complex "[0][1][2]concat=n=3:v=0:a=1,showspectrumpic=s=1100x380:stop=6000:legend=0" /tmp/v/gig.png',shell=True,cwd='/home/claude/w/snd/out')
