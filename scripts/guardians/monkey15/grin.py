"""adds the shape 'Grin' to the supplied monkey and lets his eyes shine with the room's light. python3 grin.py"""
from g import *
SRC='/mnt/user-data/uploads/065ce21e-monkey.glb'
j,B=load(SRC); i=np.load('info.npz'); P,l,w=i['P'].astype(float),i['l'],i['w']; pr=j['meshes'][0]['primitives']; nm=[j['nodes'][n]['name'] for n in j['skins'][0]['joints']]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
x,y,z=P.T; s=np.sign(x); u=np.abs(x)/.0225; head=w[:,nm.index('Head')]+w[:,nm.index('Jaw')]
side=.87+(np.where(x>0,1.0,.74)-.87)*ss(0,.006,np.abs(x))   # one corner higher than the other
far=1-ss(1.05,1.75,u); front=ss(-.046,-.020,z); band=np.exp(-((y-.171)/.0125)**2); M=head*front*far*band
curve=np.minimum(u,1.15)**2*side
D=np.stack([s*.0062*np.minimum(u,1.1)*side*M, .0125*curve*M, -.0030*np.minimum(u,1)**2*M],1)
up=ss(.171,.176,y)*np.exp(-((y-.177)/.007)**2)*front*head*(1-ss(.6,1.2,u)); D[:,1]+=.0022*up; D[:,1]-=.0016*np.exp(-((y-.163)/.006)**2)*front*head*(1-ss(.5,1.1,u))
ck=np.exp(-(((np.abs(x)-.0225)/.0075)**2+((y-.193)/.0075)**2))*ss(-.03,-.012,z)*head*side; D+=np.stack([s*.0016*ck,.0022*ck,.0034*ck],1)   # the cheeks push up
cnt=np.bincount(l); teeth=np.isin(cnt[l],[66,70])&(y<.19)&(y>.155)&(head>.9); D[teeth]=0
for k in np.unique(l[teeth]): q=l==k; c=P[q].mean(0); D[q]=[0,.0055*(abs(c[0])/.0225)**2*(1.0 if c[0]>0 else .8),0]
D[l==223]=0; D[np.abs(D).max(1)<2e-5]=0
F=np.vstack([acc(j,B,p['indices']).reshape(-1,3) for p in pr]).astype(int); _,inv=np.unique(np.round(P,6),axis=0,return_inverse=True); inv=inv.ravel()
def nrm(V):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); A=np.zeros((inv.max()+1,3)); [np.add.at(A,inv[F[:,k]],n) for k in range(3)]; A=A[inv]; return A/np.maximum(np.linalg.norm(A,axis=1,keepdims=True),1e-12)
DN=nrm(P+D)-nrm(P); DN[np.abs(DN).max(1)<1e-3]=0
B=bytearray(B[:j['buffers'][0]['byteLength']])
def add(a):
    while len(B)%4: B.append(0)
    a=a.astype(np.float32); j['bufferViews'].append(dict(buffer=0,byteOffset=len(B),byteLength=a.nbytes)); B.extend(a.tobytes()); j['accessors'].append(dict(bufferView=len(j['bufferViews'])-1,componentType=5126,count=len(a),type='VEC3',min=a.min(0).tolist(),max=a.max(0).tolist())); return len(j['accessors'])-1
# 'Long': arms and legs drawn out between the joints (the joints themselves are moved by the room, monkey15.js: E)
J0={'UpperArm':(.054,.142,-.074),'Forearm':(.078,.084,-.086),'Hand':(.099,.022,-.062),'Thigh':(.034,.025,-.036),'Shin':(.042,.021,.014),'Foot':(.047,.020,.060)}
E={'Forearm':.070,'Hand':.085,'Shin':.1825,'Foot':.0625}; LD=np.zeros_like(P)
for sd,g in(('_L',1),('_R',-1)):
    for a_,b_,c_,kids in(('UpperArm','Forearm','Hand',('Hand','Thumb','Fingers1','Fingers2')),('Thigh','Shin','Foot',('Foot',))):
        W_=lambda n:w[:,nm.index(n+sd)]; A_,B_,C_=[np.array(J0[n])*[g,1,1] for n in(a_,b_,c_)]; d1=(B_-A_)/np.linalg.norm(B_-A_); d2=(C_-B_)/np.linalg.norm(C_-B_); l1=np.linalg.norm(B_-A_); l2=np.linalg.norm(C_-B_)
        wa,wb,wc=W_(a_),W_(b_),sum(W_(n) for n in kids); al=wa+wb+wc; t1=np.clip((P-A_)@d1/l1,0,1); t2=np.clip((P-B_)@d2/l2,0,1)*(t1>.5)
        want=(np.outer(t1*E[b_],d1)+np.outer(t2*E[c_],d2)); LD+=al[:,None]*want-np.outer((wb+wc)*E[b_],d1)-np.outer(wc*E[c_],d2)
LD[np.abs(LD).max(1)<2e-5]=0
a,b,c=add(D),add(DN),add(LD); zero=add(np.zeros_like(P))
for p in pr: p['targets']=[dict(POSITION=a,NORMAL=b),dict(POSITION=c,NORMAL=zero)]; p['attributes'].pop('TANGENT',None)
j['meshes'][0]['weights']=[0,0]; j['meshes'][0]['extras']=dict(targetNames=['Grin','Long'])
e=j['materials'][1]; [e.pop(k,None) for k in('emissiveTexture','emissiveFactor','normalTexture','occlusionTexture')]; e['pbrMetallicRoughness'].pop('metallicRoughnessTexture',None); e['pbrMetallicRoughness']['roughnessFactor']=.10
j.pop('animations',None)   # the room moves him itself: he has to fit round her
while len(B)%4: B.append(0)
j['buffers'][0]['byteLength']=len(B); js=json.dumps(j,separators=(',',':')).encode(); js+=b' '*(-len(js)%4)
open('monkey15.glb','wb').write(struct.pack('<III',0x46546C67,2,28+len(js)+len(B))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(B),0x004E4942)+bytes(B)); print('moved',(np.abs(D).max(1)>0).sum(),np.abs(D).max(0),'teeth',teeth.sum())
