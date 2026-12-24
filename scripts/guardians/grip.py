"""Her fingers closed into a ring round a crayon: moves the vertices of the hand at rest (a shape, not bones)."""
import numpy as np
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def rot(P,o,ax,th):
    ax=ax/np.linalg.norm(ax); Q=P-o; c,s=np.cos(th)[:,None],np.sin(th)[:,None]; return o+Q*c+np.cross(ax,Q)*s+ax*(Q@ax)[:,None]*(1-c)
AX=np.array([.53,-.78,-.33]); AX/=np.linalg.norm(AX)          # along the knuckles, from the little finger to the forefinger
C0=np.array([-.2705,-.078,.5325]); RC=.0112                      # the crayon goes through here, along AX
#        knuckle                  middle joint              which vertices     how far each closes
FING=[(np.array([-.2790,-.088,.5530]),(-.2935,-.092,.5345),'a',(.30,1.35)),
      (np.array([-.2890,-.072,.5580]),(-.3040,-.076,.5350),'b',(.42,1.35)),
      (np.array([-.2975,-.052,.5650]),(-.3120,-.055,.5480),'c',(.95,1.15))]
Q0=dict(a1=-.05,a1p=.45,a2=1.05,a2p=.1,c=(-.012,.006))
E1=np.cross(AX,[0,0,1]); E1/=np.linalg.norm(E1); E2=np.cross(AX,E1)
centre=lambda g=None:C0+E1*(g or Q0)['c'][0]+E2*(g or Q0)['c'][1]
def close(V,W,F,k=1.,side=1,q0=None,press=True):
    """V: vertices, W: how much each belongs to the hand; side -1 for the left hand. The fingers close as one row, each at its own knuckle"""
    M=np.array([side,1,1.]); P=V*M; out=P.copy(); own=W>.5; x,y,z=P.T
    th=own&(x>-.2665)&(z<.558)&(y<-.066); s0=(P-np.array([-.2835,-.070,.5555]))@np.array([-.62,0,-.78]); i=np.where(own&~th&(s0>-.012)&(x<-.262))[0]
    ka,ja,kc,jc=[np.array(q) for q in(FING[0][0],FING[0][1],FING[2][0],FING[2][1])]; u=P[i]@AX; t=np.clip((u-ka@AX)/(kc@AX-ka@AX),-.3,1.2)[:,None]; K=ka+(kc-ka)*t; J=ja+(jc-ja)*t
    d=J-K; d-=np.outer(d@AX,AX); L=np.linalg.norm(d,axis=1); d/=L[:,None]; q=P[i]; s=((q-K)*d).sum(1); g=q0 or Q0; a1=g['a1']+g['a1p']*np.clip(t[:,0],0,1); a2=g['a2']+g['a2p']*np.clip(t[:,0],0,1)
    def turn(Q,O,th_): R=Q-O; c,n=np.cos(th_)[:,None],np.sin(th_)[:,None]; return O+R*c+np.cross(AX,R)*n+AX*(R@AX)[:,None]*(1-c)
    r=turn(q,J,a2*k*ss(L-.012,L+.012,s)); out[i]=turn(r,K,a1*k*ss(-.010,.010,s))
    j=np.where(th)[0]; Kt=np.array([-.2420,-.080,.5600]); T=np.array([-.2520,-.098,.5270]); d=(T-Kt)/np.linalg.norm(T-Kt); st=(P[j]-Kt)@d; out[j]=rot(P[j],Kt+d*.014,AX,-.45*k*ss(.004,.026,st))
    if not press: return out*M
    # whatever would still be inside the crayon lies against it instead
    h=np.where(own)[0]; R=out[h]-centre(); al=R@AX; rd=R-np.outer(al,AX); n=np.linalg.norm(rd,axis=1); m=(n<RC*1.03)&(z[h]<.575); out[h[m]]=centre()+np.outer(al[m],AX)+rd[m]/n[m][:,None]*RC*(1.03+.02*(n[m][:,None]/RC)); print('pressed',int(m.sum()))
    return P*0+out*M
def label(P,own,F):
    """thumb, forefinger, middle finger, little finger: the pieces the hand falls into below the knuckles"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    lab=np.full(len(P),'',dtype='<U1'); s=(P-np.array([-.2835,-.070,.5555]))@np.array([-.62,0,-.78]); x,y,z=P.T; th=own&(x>-.2665)&(z<.552)&(y<-.066)
    key=np.unique(np.round(P,5),axis=0,return_inverse=True)[1].ravel(); f=own&~th&(s>.006)&(x<-.262); G=F[f[F].all(1)]; m=key.max()+1; g=coo_matrix((np.ones(len(G)*3),(key[G].ravel(),key[np.roll(G,1,1)].ravel())),(m,m)); _,c=connected_components(g,directed=False); c=c[key]
    I=np.where(f)[0]; ids,n=np.unique(c[I],return_counts=True); big=[i for i,k in sorted(zip(ids,n),key=lambda t:-t[1])[:3]]; T=sorted(((P[I[c[I]==i]]@AX).mean(),i) for i in big)   # three pieces, along the knuckles
    cen={}
    for (u,i),nm in zip(T[::-1],'abc'): lab[I[c[I]==i]]=nm; cen[nm]=P[I[c[I]==i]]
    from scipy.spatial import cKDTree     # the strip up to the crease goes with the nearest finger
    r=np.where(own&~th&(lab=='')&(s>-.008)&(x<-.262))[0]; D=np.stack([cKDTree(cen[n]).query(P[r])[0] for n in 'abc']); lab[r]=np.array(list('abc'))[D.argmin(0)]; lab[th]='t'; return lab
def fit(V,W,F):
    import itertools; own=W>.5; best=[]
    for a1,a1p,a2,a2p in itertools.product((-.05,.05,.12,.2),(.3,.45,.6),(1.05,1.15,1.25),(-.3,-.1,.1)):
        P=close(V,W,F,q0=dict(a1=a1,a1p=a1p,a2=a2,a2p=a2p),press=False)[own]; P=P[P[:,2]<.572]; R=P-C0; al=R@AX; X=np.stack([R@E1,R@E2],1)
        for cx in np.arange(-.012,.0121,.003):
            for cy in np.arange(-.012,.0121,.003):
                D=X-[cx,cy]; n=np.linalg.norm(D,axis=1); dep=np.clip(RC-n,0,None); near=n<RC+.0035; ang=((np.arctan2(D[:,1],D[:,0])[near]+np.pi)/(2*np.pi)*24).astype(int)%24; bins=((al[near]+.03)/.06*4).astype(int).clip(0,3); cov=len(set(zip(ang,bins)))/96.
                best.append((dep.sum()*3-cov*2.2+.6*(dep.max()/RC),round(dep.sum(),4),round(dep.max(),4),round(cov,2),dict(a1=a1,a1p=a1p,a2=a2,a2p=a2p,c=(round(cx,4),round(cy,4)))))
    best.sort(key=lambda t:t[0]); [print(b) for b in best[:6]]; return best[0][4]
if __name__=='__main__':
    import cv2,sys
    d=np.load('/tmp/hand.npz'); V=d['V'].astype(float);F=d['F'];w=d['R']; own=w>.5; lab=label(V,own,F); print({n:(int((lab==n).sum()),V[lab==n].min(0).round(3).tolist(),V[lab==n].max(0).round(3).tolist()) for n in 'tabc'})
    
    if 'fit' in sys.argv: Q0.update(fit(V,w,F))
    N=close(V,w,F); f=F[own[F].all(1)]; col={'':(200,200,200),'t':(120,160,240),'a':(120,220,120),'b':(230,170,110),'c':(200,120,220)}
    def view(X,right,up,c,crayon=True):
        g=np.full((520,520,3),255,np.uint8); right=np.array(right,float);right/=np.linalg.norm(right); up=np.array(up,float); up-=right*(up@right); up/=np.linalg.norm(up); fw=np.cross(up,right); T=[]; n=np.cross(X[f[:,1]]-X[f[:,0]],X[f[:,2]]-X[f[:,0]]); n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
        for k,t in enumerate(f): T.append((X[t].mean(0)@fw,X[t],col[lab[t[0]]],.45+.55*abs(n[k]@(-fw))))
        if crayon:
            e1=np.cross(AX,[0,0,1]); e1/=np.linalg.norm(e1); e2=np.cross(AX,e1)
            for j in range(20):
                for q in np.arange(-.08,.08,.01):
                    p=[centre()+AX*(q+o_)+RC*(e1*np.cos(a)+e2*np.sin(a)) for o_,a in((0,j*.314),(.01,j*.314),(.01,(j+1)*.314),(0,(j+1)*.314))]; p=np.array(p); T.append((p.mean(0)@fw,p,(60,60,230),.8))
        T.sort(key=lambda t:-t[0])
        for _,p,cc,sh in T: q=np.stack([(p-c)@right*3800+260,260-(p-c)@up*3800],1); cv2.fillPoly(g,[q.astype(np.int32)],tuple(int(v*sh) for v in cc))
        return g
    c=np.array([-.275,-.07,.545]); vs=[((1,0,0),(0,0,1)),((0,1,0),(0,0,1)),(np.cross(AX,[0,0,1]),(0,0,1)),((1,0,0),(0,1,0))]
    vs[1]=((0,-1,0),(0,0,1)); vs.append((-np.cross(AX,[0,0,1]),(0,0,1)))
    cv2.imwrite('/tmp/v/hr.jpg',np.vstack([np.hstack([view(X,r,u_,c) for r,u_ in vs]) for X in(V,N)]))
