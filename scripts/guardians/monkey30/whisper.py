"""What the monkey counts. A public domain voice (LJ Speech, Piper) says the words; its throat is taken out and only breath is left (linear prediction, noise in place of the voice), then drawn longer and lower.
   python3 whisper.py <folder of vits-piper-en_US-ljspeech-high> <snd folder>"""
import sys,os,numpy as np,soundfile as sf,subprocess; from piper import PiperVoice,SynthesisConfig; from scipy.signal import lfilter,resample,butter,sosfilt; from scipy.linalg import solve_toeplitz
D,OUT=sys.argv[1:3]; V=PiperVoice.load(f"{D}/{[f for f in os.listdir(D) if f.endswith('.onnx')][0]}")
def say(t,speed): c=list(V.synthesize(t,SynthesisConfig(length_scale=1/speed,noise_scale=.5,noise_w_scale=.6))); return np.concatenate([q.audio_float_array for q in c]),c[0].sample_rate
ONES='one two three four five six seven eight nine ten'.split(); W={f'count_{i+1}':(w,.80,1.0) for i,w in enumerate(ONES)}
for i,w in enumerate(['seventy seven','seventy eight','seventy nine','eighty','eighty one']): W[f'days22_{i+1}']=(f'five thousand, four hundred and {w}',.78,.90)
for i,w in enumerate(['three hundred and ninety seven','three hundred and ninety eight','three hundred and ninety nine','four hundred','four hundred and one']): W[f'days30_{i+1}']=(f'eight thousand, {w}',.66,.80)
W['ready30']=('ready... or not',.52,.76)
for i in range(10): W[f'ten30_{i+1}']=(ONES[i],.70,.78)
rng=np.random.default_rng(3)
def whisper(x,sr,order=26):
    n=int(sr*.028); h=n//4; w=np.hanning(n); x=np.pad(lfilter([1,-.95],[1],x),n); y=np.zeros(len(x)+n); s=np.zeros_like(y); e=rng.normal(0,1,len(y))
    for i in range(0,len(x)-n,h):
        f=x[i:i+n]*w; r=np.correlate(f,f,'full')[n-1:n+order]; 
        if r[0]<1e-7: continue
        r[0]*=1.0005; a=solve_toeplitz(r[:-1],r[1:]); g=np.sqrt(max(r[0]-a@r[1:],0)/np.sum(w**2)); y[i:i+n]+=lfilter([g],np.r_[1,-a],e[i:i+n])*w; s[i:i+n]+=w*w
    return lfilter([1],[1,-.80],y/np.maximum(s,.1))[n:-n]
for k,(txt,speed,low) in W.items():
    x,sr=say(txt+'.',speed); x=x/np.abs(x).max(); y=whisper(x,sr); y=resample(y,int(len(y)/low)); y=sosfilt(butter(2,[170,7500],'band',fs=sr,output='sos'),y); q=np.sqrt(np.convolve(y*y,np.ones(900)/900,'same')); y=y/(q.max()*.35+q*.65+1e-4)*.16   # every breath of it near
    on=np.where(np.abs(y)>.02)[0]; y=y[max(0,on[0]-600):on[-1]+2500]; y[-2500:]*=np.linspace(1,0,2500); y=np.tanh(y*1.6)/1.0*.8; y/=np.abs(y).max()/.8; sf.write('/tmp/w.wav',y,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/w.wav','-c:a','libmp3lame','-b:a','56k','-ac','1',f'{OUT}/{k}.mp3'],check=True); print(k,round(len(y)/sr,2),end='  ')
print()
