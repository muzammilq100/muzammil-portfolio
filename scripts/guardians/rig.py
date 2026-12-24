import bpy,sys,math,numpy as np
from mathutils import Vector,Matrix,Euler
from collections import deque
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
P=dict(neck=.900,waist=.675,hipA=.605,hipB=.535,sh=(.108,.012,.838),t_el=.030,t_wr=.108,ank=.062,ankx=.052,anky=.012,seam=.100)
AO=np.array([.166,0,.677]); AD=np.array([.114,-.040,-.112]); AD=AD/np.linalg.norm(AD)
def rig(o,collar=True,hair=None):
    n=len(o.data.vertices); V=np.empty(n*3,np.float32); o.data.vertices.foreach_get('co',V); V=V.reshape(-1,3).astype(float); E=np.empty(len(o.data.edges)*2,np.int32); o.data.edges.foreach_get('vertices',E); E=E.reshape(-1,2)
    # weld texture seams for walking over the surface
    key=np.round(V*2e5).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); m=inv.max()+1; rep=np.zeros((m,3)); rep[inv]=V; Ew=np.unique(np.sort(inv[E],1),axis=0); Ew=Ew[Ew[:,0]!=Ew[:,1]]
    B=['root','hips','pelvis','legs','spine','chest','neck','head']+[b+s for s in('.L','.R') for b in('upperarm','forearm','hand','foot')]; ix={b:i for i,b in enumerate(B)}; W=np.zeros((m,len(B))); x,y,z=rep.T
    arm={}
    for s,sg in (('.L',1),('.R',-1)):
        X=x*sg; cut=((X[Ew[:,0]]-P['seam'])*(X[Ew[:,1]]-P['seam'])<=0)&(z[Ew[:,0]]>.60)&(z[Ew[:,0]]<.89); ok=~cut; adj=[[] for _ in range(m)]
        for a,b in Ew[ok]: adj[a].append(b); adj[b].append(a)
        seed=np.where((X>.28)&(z<.60))[0]; seen=np.zeros(m,bool); seen[seed]=True; dq=deque(seed)
        while dq:
            a=dq.popleft()
            for b in adj[a]:
                if not seen[b]: seen[b]=True; dq.append(b)
        # loose crumbs go with whatever they lie in
        t=(np.stack([X,y,z],1)-AO)@AD; seen|=(X>.135)&(t>.02)&(z<.70); arm[s]=seen; print(s,'arm',seen.sum(),'x',X[seen].min().round(3),'z',z[seen].min().round(3),z[seen].max().round(3))
    r=np.hypot(x,y-.016); ab=arm['.L']|arm['.R']
    headm=((z>P['neck'])&~((r<.066)&(r>.0385)&(z<.945)))&~ab
    h=np.where(headm,1.,0.); nk=(~headm)&(r<.0385)&(z>.86)&(z<=P['neck']); 
    legs=ss(P['hipA']+.045,P['hipB']-.035,z)          # 0 above the hips, 1 below
    up=ss(P['waist']-.02,P['waist']+.10,z); body=~headm&~ab
    a=np.clip(legs*2,0,1); b=np.clip(legs*2-1,0,1)
    W[:,ix['head']]=h; W[nk,ix['neck']]=1; bb=body&~nk
    W[bb,ix['legs']]=(b)[bb]; W[bb,ix['pelvis']]=(a-b)[bb]; W[bb,ix['hips']]=((1-a)*(1-up))[bb]; W[bb,ix['spine']]=((1-a)*up*(1-ss(.72,.80,z)))[bb]; W[bb,ix['chest']]=((1-a)*up*ss(.72,.80,z))[bb]
    for s,sg in (('.L',1),('.R',-1)):
        X=x*sg; k=arm[s]; t=(np.stack([X,y,z],1)-AO)@AD; e=ss(P['t_el']-.004,P['t_el']+.004,t); 
        # the cuff hangs over the elbow: it stays with the sleeve
        ax=np.stack([X,y,z],1)-AO; rad=np.linalg.norm(ax-np.outer(t,AD),axis=1); e=np.where((t<.052)&(rad>.0315),0,e); w=ss(P['t_wr']-.003,P['t_wr']+.003,t); d=ss(0,.045,X-P['seam']); d=np.where(z<.77,1,d)
        W[k]=0; W[k,ix['hand'+s]]=w[k]; W[k,ix['forearm'+s]]=(e*(1-w))[k]; W[k,ix['upperarm'+s]]=((1-e)*(.45+.55*d))[k]; W[k,ix['chest']]=((1-e)*.55*(1-d))[k]
        q=body&(X>.055)&(z>.76); d2=ss(.045,0,P['seam']-X)*.45; mv=W[q].copy(); W[q]*=(1-d2[q])[:,None]; W[q,ix['upperarm'+s]]+=d2[q]
        f=body&(X>0)&(z<P['ank']+.004); u=ss(P['ank']+.004,P['ank']-.004,z); W[f]*=(1-u[f])[:,None]; W[f,ix['foot'+s]]+=u[f]
    W/=np.maximum(W.sum(1,keepdims=True),1e-9)
    # the bones
    ad=bpy.data.armatures.new('Noor'); A=bpy.data.objects.new('NoorRig',ad); bpy.context.scene.collection.objects.link(A); bpy.context.view_layer.objects.active=A; [q.select_set(False) for q in bpy.data.objects]; A.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); eb=ad.edit_bones
    def bone(nm,h_,t_,par): q=eb.new(nm); q.head=h_; q.tail=t_; q.roll=0; q.parent=eb[par] if par else None
    bone('root',(0,0,0),(0,0,.1),None); bone('hips',(0,.0,.60),(0,0,.675),'root'); bone('spine',(0,0,.675),(0,.005,.76),'hips'); bone('chest',(0,.005,.76),(0,.014,.875),'spine'); bone('neck',(0,.014,.875),(0,.016,.915),'chest'); bone('head',(0,.016,.915),(0,.016,1.15),'neck'); bone('pelvis',(0,.012,P['hipA']),(0,.012,P['hipB']),'hips'); bone('legs',(0,.012,P['hipB']),(0,.012,.10),'pelvis')
    for s,sg in (('.L',1),('.R',-1)):
        f=lambda p:Vector((p[0]*sg,p[1],p[2])); el=AO+AD*P['t_el']; wr=AO+AD*P['t_wr']; bone('upperarm'+s,f(P['sh']),f(el),'chest'); bone('forearm'+s,f(el),f(wr),'upperarm'+s); bone('hand'+s,f(wr),f(wr+AD*.09),'forearm'+s); bone('foot'+s,f((P['ankx'],P['anky'],P['ank'])),f((P['ankx']+.01,-.06,.02)),'legs')
    bpy.ops.object.mode_set(mode='OBJECT')
    full=W[inv]
    for b,i in ix.items():
        g=o.vertex_groups.new(name=b); w=full[:,i]; nz=np.where(w>1e-3)[0]; q=np.round(w[nz],2)
        for val in np.unique(q): 
            if val>0: g.add(nz[q==val].tolist(),float(val),'REPLACE')
    o.parent=A; md=o.modifiers.new('rig','ARMATURE'); md.object=A; return A
def turn(A,name,axis,deg):
    """turn a bone about an axis of the world the doll stands in (rest pose)"""
    pb=A.pose.bones[name]; R=pb.bone.matrix_local.to_3x3(); ax=R.inverted()@Vector(axis); pb.rotation_mode='QUATERNION'; from mathutils import Quaternion; pb.rotation_quaternion=pb.rotation_quaternion@Quaternion(ax,math.radians(deg)) if False else Quaternion(ax,math.radians(deg))@pb.rotation_quaternion
