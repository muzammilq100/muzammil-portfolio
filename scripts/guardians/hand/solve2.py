"""grips: for a thing w cm wide, the pads of thumb and finger(s) meet its two sides"""
import numpy as np,json; from scipy.optimize import least_squares; from rigio import *
h=Hand(); M0=h.fk(); v0,n0=h.skin()
def tipset(b):
    k=h.joints.index(h.ix[b]); w=(h.W*(h.J==k)).sum(1); return np.where(w>.55)[0]
PAD={}
for f,b in(('index','f_index.03'),('middle','f_middle.03'),('thumb','thumb.03'),('ring','f_ring.03'),('pinky','f_pinky.03')):
    s=tipset(b); m=M0[h.ix[b]]; l=(v0[s]-m[:3,3])@np.linalg.inv(m[:3,:3]).T; ln=n0[s]@m[:3,:3]; y=l[:,1]; a,c=(1.0,1.7) if f=='thumb' else (.75,1.35); q=(y>a)&(y<c)&(ln[:,2]>.75); PAD[f]=dict(b=b,p=l[q].mean(0),n=ln[q].mean(0)/np.linalg.norm(ln[q].mean(0))); print(f,PAD[f]['p'].round(2),PAD[f]['n'].round(2),q.sum())
def pad(M,f): m=M[h.ix[PAD[f]['b']]]; return m[:3,:3]@PAD[f]['p']+m[:3,3], m[:3,:3]@PAD[f]['n']
# what each joint may do (degrees): flex, twist, spread
def pose(x,tri):
    p={'f_index.01':(x[0],0,x[1]),'f_index.02':(x[2],0,0),'f_index.03':(x[3],0,0),'thumb.01':(x[4],x[5],x[6]),'thumb.02':(x[7],0,0),'thumb.03':(x[8],0,0)}
    if tri: p.update({'f_middle.01':(x[9],0,x[10]),'f_middle.02':(x[11],0,0),'f_middle.03':(x[12],0,0)})
    return p
LO=np.array([-10,-10,0,-5,-25,-45,-40,-15,-10,-10,-12,0,-5.]); HI=np.array([85,14,95,32,55,55,45,45,50,85,14,95,34.])
def solve(w,tri,x0,rest):
    k=13 if tri else 9
    def f(x):
        M=h.fk(pose(x,tri)); ti,ni=pad(M,'index'); tt,nt=pad(M,'thumb'); A=ti-tt; r=[]
        if tri: tm,nm=pad(M,'middle'); A=(ti+tm)/2-tt
        L=np.linalg.norm(A)+1e-6; a=A/L; r+=[(L-w)*4 if not tri else 0, *( (np.cross(nt,a))*2.2), *((np.cross(ni,-a))*2.2),(1-nt@a)*1.5,(1+ni@a)*1.5]
        if tri:
            r+=[((ti-tt)@a-w)*4,((tm-tt)@a-w)*4,*(np.cross(nm,-a)*1.2)]; d=tm-ti; r+=[(np.linalg.norm(d)-1.75)*1.5]
        else:   # one finger: exactly opposite
            r+=[0]
        m=(ti+tt)/2-M[h.ix['hand']][:3,3]; r+=[(m@a)*AL]; r+=list((x-rest)*.012); return r
    s=least_squares(f,np.clip(x0,LO[:k]+.1,HI[:k]-.1),bounds=(LO[:k],HI[:k])); return s.x
AL=float(__import__('sys').argv[1]); out={}
R=np.array([38,0,42,14,14,10,4,10,16.]); x=R.copy(); P=[]
def rec(x,w,tri):
    p=pose(x,tri); M=h.fk(p); ti,ni=pad(M,'index'); tt,nt=pad(M,'thumb'); e=(ti+pad(M,'middle')[0])/2 if tri else ti; a=(e-tt)/np.linalg.norm(e-tt); print('tri ' if tri else 'two ',w,'gap',round(float(np.linalg.norm(e-tt)),2),'facing',round(float(nt@a),2),round(float(-ni@a),2),'along',round(float(((e+tt)/2-M[h.ix['hand']][:3,3])@a),1),'axis',a.round(2),x.round(0)); return p
W=[.05,.3,.6,1,1.5,2,2.7,3.5,4.5,5.5,6.5]; two=[]
for w in W: x=solve(w,False,x,R); two.append((w,rec(x,w,False)))
R3=np.array([34,-3,38,12,14,10,4,10,16,38,3,40,12.]); x=R3.copy(); tri=[]
for w in W: x=solve(w,True,x,R3); tri.append((w,rec(x,w,True)))
json.dump(dict(pads={k:dict(b=v['b'],p=v['p'].tolist(),n=v['n'].tolist()) for k,v in PAD.items()},two=two,tri=tri),open('grips_%s.json'%__import__('sys').argv[1],'w'))
