"""The faces of Noor at twenty-two, from what the muscles do (Facial Action Coding System). Her mouth and eyes are not in the middle of the model: XC is.
Smile: corners up, out and back (12), cheeks up and the lower lids with them (6). Painted: 12 alone, stronger; the eyes know nothing of it.
Sad: inner brows up and together (1+4), corners down (15), the chin pushing the lower lip up (17), the outer lids heavy. Fright: 1+2+5+20. Down: the upper lids."""
import numpy as np
XC,ZL,HW=.0040,.9722,.0180
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
def keys(V):
    x,y,z=V.T.astype(float); u=x-XC; a=np.abs(u); s=np.sign(u); mm=.001; G=lambda cu,cz,ru,rz:np.exp(-((a-cu)/ru)**2-((z-cz)/rz)**2)
    # only the skin of the face: in front, below the ribbon
    f=(z>.935)&(z<1.085)&(a<.075)&(y<-.02); q=f&(z<1.0)&(a<.05); c=np.polyfit(a[q]**2,y[q],1); front=np.polyval(np.polyfit(a[f]**2,y[f],1),a**2); fr=ss(-.018,-.040,y)*ss(.936,.946,z)*ss(1.085,1.070,z)
    r=a/HW; along=np.where(r<1,r,1); out=np.exp(-(np.maximum(r-1,0)/.62)**2); up=np.where(z>ZL,np.exp(-(np.maximum(z-ZL-.006,0)/.0105)**2),np.exp(-(np.maximum(ZL-z-.007,0)/.0080)**2)); M=out*up; lips=np.exp(-(np.abs(z-ZL)/.0085)**4)*np.exp(-(r/1.02)**8)
    bend=2*c[0]*a          # how the face falls back to the sides, so that what goes out also goes back
    def key(du,dy,dz): D=np.stack([du*s,dy,dz],1)*fr[:,None]; return D
    fold=lambda k:k*np.exp(-(((a-.0205)-(.990-z)*.52)/.0030)**2)*ss(.966,.975,z)*ss(.996,.988,z)      # from the wing of the nose to outside the corner
    K={}
    du=4.0*mm*along**1.2*M; dz=(4.9*along**2.3-.75*(1-along**2))*mm*M-(z-ZL)*.17*lips+G(.033,.990,.017,.012)*2.7*mm+G(.034,1.0150,.021,.0052)*2.5*mm-G(.034,1.0370,.020,.0045)*.5*mm
    K['Smile']=key(du,du*bend+along**3*M*.9*mm+fold(.8*mm)-G(.033,.991,.017,.012)*2.6*mm,dz)
    du=5.0*mm*along**1.2*M; K['Painted']=key(du,du*bend+along**3*M*1.1*mm+fold(1.0*mm)-G(.034,.984,.015,.011)*1.5*mm,(5.8*along**2.3-1.0*(1-along**2))*mm*M-(z-ZL)*.24*lips+G(.034,.984,.016,.011)*1.4*mm)
    low=np.exp(-((z-.9672)/.0040)**2)*np.exp(-(r/.75)**4); chin=G(0,.9545,.013,.0060); brow=np.exp(-((z-1.049)/.0125)**2)+.0; inner=ss(.040,.021,a)*ss(.004,.016,a)*brow
    K['Sad']=key(-1.0*mm*along*M-inner*1.9*mm+0*a,  -low*1.0*mm-chin*1.3*mm+along**3*M*.5*mm-np.exp(-(a/.010)**2)*brow*.7*mm+G(.033,.988,.016,.012)*.7*mm,
        (-4.7*along**2.4+1.5*(1-along**2))*mm*M+low*.7*mm+chin*1.6*mm+inner*5.0*mm-G(.050,1.046,.012,.009)*1.3*mm+G(.024,1.0365,.009,.0055)*1.2*mm-G(.046,1.0335,.012,.0060)*2.7*mm+G(.034,1.0150,.019,.0045)*.9*mm-G(.034,.988,.017,.012)*.9*mm)
    e=np.exp(-((a-.034)/.021)**2)*np.exp(-((z-1.026)/.012)**2)
    K['Fright']=key(1.6*mm*along*M,1.0*mm*along*M,(-1.8*along**2)*mm*M+ss(.056,.020,a)*brow*4.6*mm+G(.034,1.0365,.020,.0055)*1.9*mm-G(.034,1.0155,.020,.0045)*1.0*mm)
    K['Down']=key(0*a,-G(.034,1.0355,.021,.0065)*1.0*mm,-G(.034,1.0355,.021,.0070)*7.0*mm-G(.034,1.048,.022,.0065)*1.0*mm)
    return {k:v.astype(np.float32) for k,v in K.items()}
if __name__=='__main__':
    from look22 import *
    A,N=load(); kb=N.data.shape_keys.key_blocks; n=len(N.data.vertices); V=np.empty(n*3,np.float32); kb[0].data.foreach_get('co',V); V=V.reshape(-1,3)
    for k,D in keys(V).items(): q=kb.get(k) or N.shape_key_add(name=k); q.data.foreach_set('co',(V+D).ravel()); print(k,np.abs(D).max())
    view.setup(8,.6,3072); faces(N,[{},{'Smile':1},{'Painted':.9,'Fright':.4},{'Sad':1,'Down':.15},{'Fright':1}],'/tmp/v/f2.jpg',400)
