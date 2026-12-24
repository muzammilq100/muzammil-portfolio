import numpy as np,wave,sys; sys.path.insert(0,'.')
SR=44100; T=13.2; N=int(SR*T); o=np.zeros((N+SR*2,2)); r=np.random.default_rng(4)
def put(t,s,g=1,pan=0): i=int(t*SR); n=min(len(s),len(o)-i); o[i:i+n,0]+=s[:n]*g*(1-pan*.5); o[i:i+n,1]+=s[:n]*g*(1+pan*.5)
def bp(x,lo,hi): f=np.fft.rfft(x); k=np.fft.rfftfreq(len(x),1/SR); f*=np.clip((k-lo*.7)/(lo*.3+1),0,1)*np.clip((hi*1.3-k)/(hi*.3),0,1); return np.fft.irfft(f,len(x))
def tap(p=1.0):   # stick on a small stretched skin, in a plastic shell
    n=int(.42*SR); t=np.arange(n)/SR; s=sum(a*np.sin(2*np.pi*f*p*t*(1+.05*np.exp(-t/.02)))*np.exp(-t/d) for f,a,d in ((196,1,.10),(312,.55,.07),(447,.35,.045),(690,.22,.03),(1180,.14,.016)))
    return s*.55+bp(r.normal(0,1,n),900,6000)*np.exp(-t/.012)*.8+bp(r.normal(0,1,n),200,900)*np.exp(-t/.05)*.5
def tick(f=3200,d=.004): n=int(.05*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*np.exp(-t/d)*.6+bp(r.normal(0,1,n),2500,9000)*np.exp(-t/(d*.8))*.7
def gears(t0,t1,rate):   # clockwork whirr: a fast train of tiny ticks
    t=t0
    while t<t1: k=rate(t-t0); put(t,tick(2300+r.uniform(-250,250),.0022),.045*min(1,k/14)); t+=1/max(k,3)*(1+r.uniform(-.06,.06))
for k in range(3):
    for i in range(9): put(k*.5+.02+i*.036,tick(1700+i*45,.006),.30)
    put(k*.5+.40,tick(900,.012),.35)
L=.8
for i in range(8): put(2.0+i*L/2,tap(1.0 if i%2==0 else 1.09),.62,.35 if i%2==0 else -.35)
for i in range(10): put(5.2+i*L/2,tap(1.0 if i%2==0 else 1.09),.50,.35 if i%2==0 else -.35)
gears(2.0,5.2,lambda t:46); gears(5.2,9.2,lambda t:52)
n=int(4*SR); roll=bp(np.cumsum(r.normal(0,1,n))*.02+r.normal(0,1,n),70,420); roll/=np.abs(roll).max(); e=np.interp(np.arange(n)/SR,[0,.15,1.33,1.40,1.65,2.4,2.7,3.9,4],[0,1,1,.1,.35,.4,1,1,0]); put(5.2,roll*e,.20)
b=int(.3*SR); t=np.arange(b)/SR; put(5.2+1.37,np.sin(2*np.pi*120*t)*np.exp(-t/.05)+bp(r.normal(0,1,b),300,2500)*np.exp(-t/.02),.7)
Td=2.15; k=1/L; full=k*Td/2; end=round(full*2)/2
for i in range(int(end*2)+1):
    ph=i/2*full/end; x=ph/(k*Td/2)
    if x<=1: td=Td*(1-np.sqrt(max(0,1-x))); put(9.2+td,tap((1 if i%2==0 else 1.09)*(1-.05*td)),.62*(1-.28*td/Td),.3 if i%2==0 else -.3)
gears(9.2,9.2+Td,lambda t:max(3,48*(1-t/Td)))
put(9.2+3.14,tap(.90),.55,-.3)
for q in (3.36,3.40): put(9.2+q,tick(1300,.008),.16)
# a small wooden room
ir=np.exp(-np.arange(int(.5*SR))/SR/.11)*r.normal(0,1,int(.5*SR)); ir/=np.sqrt((ir**2).sum())
for c in (0,1): w=np.fft.irfft(np.fft.rfft(o[:,c],2**21)*np.fft.rfft(np.roll(ir,c*37),2**21))[:len(o)]; o[:,c]+=.20*w
o=o[:N]; o/=np.abs(o).max()/.85; o[-int(.15*SR):]*=np.linspace(1,0,int(.15*SR))[:,None]
w=wave.open('el.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o*32767).astype(np.int16).tobytes()); w.close()
