"""where the hand would be for a hold: python stand-in for hand.js"""
import json; from rigio import *
h=Hand(); G=json.load(open('/home/claude/muzammil-portfolio/src/guardians/grips.json')); S=.070
TUCK={'f_ring.01':[52,0,2],'f_ring.02':[62,0,0],'f_ring.03':[30,0,0],'f_pinky.01':[56,0,2],'f_pinky.02':[64,0,0],'f_pinky.03':[30,0,0],'f_middle.01':[38,0,0],'f_middle.02':[52,0,0],'f_middle.03':[26,0,0]}
FAN={'f_ring.01':[26,0,0],'f_ring.02':[34,0,0],'f_ring.03':[16,0,0],'f_pinky.01':[22,0,0],'f_pinky.02':[28,0,0],'f_pinky.03':[14,0,0],'f_middle.01':[20,0,0],'f_middle.02':[34,0,0],'f_middle.03':[16,0,0]}
def pose(w,tri,fan):
    T=G['pulp']['tri' if tri else 'two']; i=0
    while i<len(T)-2 and w>T[i+1][0]: i+=1
    k=np.clip((w-T[i][0])/(T[i+1][0]-T[i][0]),0,1.35); p={n:list(np.array(TUCK[n])*(1-fan)+np.array(FAN[n])*fan) for n in TUCK}
    for n in T[i][1]: p[n]=list(np.array(T[i][1][n])*(1-k)+np.array(T[i+1][1][n])*k)
    return p
def local(w,tri=0,fan=0):
    p=pose(w,tri,fan); M=h.fk(p); q=lambda f:M[h.ix[G['pads'][f]['b']]][:3,:3]@np.array(G['pads'][f]['p'])+M[h.ix[G['pads'][f]['b']]][:3,3]; ti,tt=q('index'),q('thumb'); ti=(ti+q('middle'))/2 if tri else ti; v,_=h.skin(p,M=M); return v[v[:,1]>4],(ti+tt)/2,(ti-tt)/np.linalg.norm(ti-tt),M[h.ix['hand']][:3,3]
def basis(a,b): x=a/np.linalg.norm(a); y=b-b@x*x; y/=np.linalg.norm(y); return np.stack([x,y,np.cross(x,y)],1)
def place(L,at,A,aim):
    v,mid,ax,wr=L; R=basis(np.array(A,float),np.array(aim,float))@basis(ax,np.array([0,0,1.])).T; return (v-mid)@R.T*S+at,(wr-mid)@R.T*S+at,R
if __name__=='__main__':
    at=np.array([1.98,1.41,1.12]); tail=np.array([-.07,-.62,.78]); tail/=np.linalg.norm(tail); u=np.cross(tail,[1,0,0]); u/=np.linalg.norm(u); w=np.cross(tail,u); best=[]
    for fan in(0,.5):
        L=local(.27,0,fan)
        for th in np.arange(0,360,15):
            A=u*np.cos(np.radians(th))+w*np.sin(np.radians(th)); b1=tail; b2=np.cross(A,tail)
            for ph in np.arange(0,360,20):
                aim=b1*np.cos(np.radians(ph))+b2*np.sin(np.radians(ph))
                if aim[2]>.2: continue
                v,wr,R=place(L,at,A,aim); X=R[:,0]
                if wr[1]>1.25: continue
                best.append((v[:,0].max(),v[:,0].min(),v[:,2].min(),fan,th,ph,A.round(2).tolist(),aim.round(2).tolist(),wr.round(2).tolist(),X.round(2).tolist()))
    best=[b for b in best if b[1]>1.45 and b[2]>.90]; best.sort(key=lambda b:b[0])
    for b in best[:14]: print(*[round(x,2) if isinstance(x,float) else x for x in b])
