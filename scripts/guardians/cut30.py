"""Scene four's recordings (all CC0): cut, evened out, and saved for the page.  python3 cut30.py"""
import numpy as np,subprocess,wave,os; from scipy.ndimage import gaussian_filter1d as gf; from scipy.signal import butter,sosfilt
SR=44100; load=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','c/'+f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def parts(a,th=.05,gap=.45,least=.4):
    e=gf(np.abs(a),SR*.02); i=np.where(e>e.max()*th)[0]; s=i[0]; o=[]
    for x,y in zip(i[:-1],i[1:]):
        if y-x>gap*SR: o.append((s,x)); s=y
    o.append((s,i[-1])); return [(max(0,p-int(.04*SR)),min(len(a),q+int(.18*SR))) for p,q in o if q-p>least*SR]
def lv(a,rms=.16,pk=.92):
    b=sosfilt(butter(2,90,'high',fs=SR,output='sos'),a); w=int(.4*SR); e=np.sqrt(np.convolve(b**2,np.ones(w)/w,'same')); b=b*(rms/np.percentile(e,85)); return np.tanh(b*1.0/pk)*pk if np.abs(b).max()>pk else b
def fade(a,i=.01,o=.12): a=a.copy(); n,m=int(i*SR),int(o*SR); a[:n]*=np.linspace(0,1,n); a[-m:]*=np.linspace(1,0,m)**1.5; return a
def save(n,a,k='96k'):
    w=wave.open(f'out/{n}.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes()); w.close(); subprocess.run(['ffmpeg','-y','-v','error','-i',f'out/{n}.wav','-b:a',k,f'out/{n}.mp3']); os.remove(f'out/{n}.wav'); print(n,round(len(a)/SR,2),'s',os.path.getsize(f'out/{n}.mp3')//1024,'KB')
m=load('maniac.ogg'); P=parts(m); print('laughs',[(round(p/SR,1),round(q/SR,1)) for p,q in P]); gapS=np.zeros(int(.22*SR)); L=[]
for p,q in P: L+=[fade(lv(m[p:q])),gapS]
save('laughlong30',np.concatenate(L))
s=load('438808.mp3'); save('sobs30',fade(lv(s[int(4.6*SR):int(52.6*SR)],.15),.4,1.2))
w=load('449439.mp3'); save('weep30',fade(lv(w[int(.15*SR):],.16),.05,1.4))
save('clown30_1',fade(lv(load('808417.mp3')[int(.12*SR):int(3.2*SR)],.2)))
c=load('732921.mp3'); save('clown30_2',fade(lv(c[int(.55*SR):int(4.1*SR)],.2),.01,.4)); save('clown30_3',fade(lv(c[int(5.4*SR):],.2),.01,.4))
t=load('840628.mp3'); t=t[int(.42*SR):int(10*SR)]; save('thunder30',fade(np.tanh(t/np.abs(t).max()*1.6)*.9,.001,3.5))
