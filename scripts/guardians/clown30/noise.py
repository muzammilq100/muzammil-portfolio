import numpy as np
from scipy.ndimage import map_coordinates
R=np.random.default_rng(7).random((64,64,64)).astype('f')
def vn(p,f,seed=0):
    q=p*f+np.array([seed*7.3+11,seed*3.1+5,seed*5.7+23]); return map_coordinates(R,(q.T%64),order=1,mode='grid-wrap')
def fbm(p,f,o=4,seed=0):
    s=0;a=1;t=0
    for i in range(o): s=s+a*vn(p,f*2**i,seed+i); t+=a; a*=.5
    return s/t
def worley(p,f,seed=0):
    """nearest two cell centres; returns F1,F2,cell id noise"""
    q=(p*f).astype('f'); c=np.floor(q).astype(int); F1=np.full(len(p),9.,'f'); F2=F1.copy(); I=np.zeros(len(p),'f'); r=np.random.default_rng(seed).random((32,32,32,4)).astype('f')
    for i in(-1,0,1):
        for j in(-1,0,1):
            for k in(-1,0,1):
                d=c+[i,j,k]; g=r[d[:,0]%32,d[:,1]%32,d[:,2]%32]; v=np.sqrt((((d+g[:,:3])-q)**2).sum(1)); n=v<F1; F2=np.where(n,F1,np.minimum(F2,v)); I=np.where(n,g[:,3],I); F1=np.where(n,v,F1)
    return F1,F2,I
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
