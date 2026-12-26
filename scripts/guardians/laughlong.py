exec(open('/home/claude/muzammil-portfolio/scripts/guardians/sounds.py').read().split("for n,f,th,gap,least")[0])
def lvl(y): return 20*np.log10(np.sqrt((y**2).mean())+1e-9)
a=load('child-laughter'); e=gf(np.abs(a),SR*.05); i=np.where(e>e.max()*.05)[0]; y=a[i[0]:i[-1]]; save('laughlong7',y,rms=.30,peak=.92,fi=.02,fo=.25)
a=load('girl-soft-laughing'); e=gf(np.abs(a),SR*.03); 
P=parts(a,.030,.45,.30); out=[]
for p,q in P:
    s=a[p:q].copy(); r=np.sqrt(np.convolve(s**2,np.ones(4410)/4410,'same')).max(); s*=min(6,.30/max(r,1e-4)); m=np.abs(s).max(); s*=min(1,.92/m); n=int(.04*SR); s[:n]*=np.linspace(0,1,n); s[-n:]*=np.linspace(1,0,n); out+=[s,np.zeros(int(.16*SR))]
y=np.concatenate(out); print('15:',len(P),len(y)/SR); save('laughlong15',y,peak=.92,fi=.01,fo=.2)
