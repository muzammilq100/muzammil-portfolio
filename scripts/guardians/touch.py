"""does the hand (or a toy, or Noor) pass through anything?  python3 touch.py query pick beat:amount ...    amounts a..b/n make a series"""
import sys,json,base64,numpy as np
from playwright.sync_api import sync_playwright
from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
q,pick,*bs=sys.argv[1:]; TOL=.03
JS='''(only)=>{const R=__room,st=R.story,V=R.camera.position.constructor,out={}; const b64=(a)=>{const u=new Uint8Array(a.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}; const v=new V();
const add=(n,root)=>{ const P=[],I=[]; let o0=0; root.updateMatrixWorld(true); root.traverseVisible((o)=>{ if(!o.isMesh||!o.geometry.attributes.position||o.material.isShaderMaterial)return; if(n!=='hand'&&n!=='left'&&o.material.name==='x')return; const c=o.geometry.attributes.position.count,ix=o.geometry.index; for(let i=0;i<c;i++){ if(o.isSkinnedMesh||o.morphTargetInfluences) o.getVertexPosition(i,v); else v.fromBufferAttribute(o.geometry.attributes.position,i); v.applyMatrix4(o.matrixWorld); P.push(v.x,-v.z,v.y);} if(ix) for(let i=0;i<ix.count;i++)I.push(ix.getX(i)+o0); else for(let i=0;i<c;i++)I.push(i+o0); o0+=c;}); if(I.length) out[n]=[b64(new Float32Array(P)),b64(new Uint32Array(I))]; };
const TH=st.three&&st.three.st.on?st.three:null, HER=TH?TH.her:st.two.st.on?st.two.her:st.me; const T=R.toys, mine=new Set([HER,...(TH?[TH.brush,...['Petal','Coat','HisBooks','Dinner','Lever','Track','Knob','Plate'].map(n=>TH.Q[n])]:[]),st.two.her,st.two.stick,st.H.group,st.H2.group.parent,st.me,...Object.values(T),...Object.values(st.P),...Object.keys(st.P).includes('Key')?[st.P.Key.parent]:[]]);
for(const n of ['FacadeL','FacadeR']) if(st.T.i>2) R.things[n].rotation.y=0; if(only==='static'){ const w=st.me.parent.name==="rig"?st.me.parent.parent:st.me.parent; for(const c of w.children){ if(mine.has(c)||/^rig|Facade|Crayonc_red|Door$/.test(c.name)||!c.isObject3D||c.isPoints)continue; add('room:'+(c.name||c.type),c);} }
else { if(st.H.group.visible)add('hand',st.H.group); if(st.H2.group.visible)add('left',st.H2.group); add('noor',HER); if(TH&&TH.brush.visible)add('red',TH.brush); for(const n in T) if(T[n].visible)add('toy:'+n,T[n]); for(const n in st.P) if(n!=='Bulbs')add('prop:'+n,st.P[n]); if(!TH)add('red',R.things.Crayonc_red); for(const n of ['FacadeL','FacadeR','Door'])add('room:'+n,R.things[n]); }
const c=R.camera.position; out.cam=[c.x,-c.z,c.y]; out.beat=st.BEATS[st.T.i]?.id; out.bend=st.H.state.bend; out.vis=st.H.group.visible; { const f=v=>[v.x,-v.z,v.y].map(x=>+x.toFixed(2)); out.wr=f(st.H.wrist.getWorldPosition(new V()))+' > '+f(st.H.bones.forearm.getWorldPosition(new V())); } return out;}'''
def dec(x): return np.frombuffer(base64.b64decode(x[0]),np.float32).reshape(-1,3).copy(),np.frombuffer(base64.b64decode(x[1]),np.uint32).reshape(-1,3).astype(np.int32)
def scene(V,F): s=rs.EmbreeScene(); TriangleMesh(s,V.astype(np.float32),F); return s
def cross(V,F,sc):
    e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); e=e[e[:,0]<e[:,1]] if len(e)>60000 else e; a=V[e[:,0]]; d=V[e[:,1]]-a; L=np.linalg.norm(d,axis=1); ok=L>1e-7; a,d,L=a[ok],d[ok],L[ok]; d=d/L[:,None]; t=sc.run(a.astype(np.float32),d.astype(np.float32),query='DISTANCE'); h=t<L-1e-6; return a[h]+d[h]*t[h][:,None]
def pairs(A,B,ca):
    lo,hi=A[0].min(0),A[0].max(0); l2,h2=B[0].min(0),B[0].max(0)
    if (lo>h2).any() or (l2>hi).any(): return None
    pts=np.vstack([cross(*A,ca[1]),cross(*B,ca[0])]); return pts if len(pts) else None
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); g=b.new_page(viewport=dict(width=480,height=270)); g.set_default_timeout(60000); g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&'+q); g.wait_for_function('window.__room&&window.__room.things.held'); g.evaluate(f"window.__pick='{pick}';__room.story.begin()")
    st={k:dec(v) for k,v in g.evaluate(JS,'static').items() if isinstance(v,list) and len(v)==2}; SC={k:(v,scene(*v)) for k,v in st.items()}; print('static',len(st))
    for v in [b_ for b_ in bs if not b_.startswith('--')]:
        n,a=v.split(':'); xs=[] if '..' in a else [float(a)]
        if '..' in a: r,k=a.split('/'); lo,hi=map(float,r.split('..')); xs=list(np.linspace(lo,hi,int(k)))
        prev=0
        for x in xs:
            g.evaluate(f"(()=>{{const s=__room.story; const B=s.BEATS.find(b=>b.id==='{n}'); s.to('{n}',{x if False else 0}+(B.px?{x}:{max(0,x-prev)}));}})()"); prev=x
            o=g.evaluate(JS,'moving'); cam=np.array(o.pop('cam')); head=(o.pop('beat'),round(x,3),'bend',round(o.pop('bend') or 0)) ; vis=o.pop('vis'); wr=o.pop('wr'); head=head+((wr,) if vis else ('no hand',)); D={k:dec(z) for k,z in o.items()}; S2={k:(z,scene(*z)) for k,z in D.items()}; msg=[]
            if '--dump' in sys.argv: import pickle; pickle.dump(dict(st=st,D=D,cam=cam),open(f'/tmp/dump_{pick}_{head[0]}_{round(x,3)}.pkl','wb'))
            movers=[k for k in D if k in('hand','left','noor') or k=='toy:'+pick or (k=='red' ) or k=='prop:Match']
            allk={**SC,**S2}
            for i,k in enumerate(movers):
                for m,(B,sb) in allk.items():
                    if m==k or (m in movers and movers.index(m)<i) : continue
                    if {k,m}<= {'noor','room:Chair'} or (k=='red' and m not in('hand',)) : pass
                    r=pairs(D[k],B,(S2[k][1],sb))
                    if r is not None: s=r.max(0)-r.min(0); m_=np.median(r,0); d=np.sort(s)[1]; (d>TOL and not ({k,m}&{'red'} and {k,m}&{'noor','hand','toy:train'})) and msg.append(f"{k}×{m.replace('room:','').replace('prop:','p:')} @{m_[0]:.2f},{m_[1]:.2f},{m_[2]:.2f} [{s[0]:.2f} {s[1]:.2f} {s[2]:.2f}]")
            # how near is anything to the camera
            near=[]
            for m,(B,sb) in allk.items():
                d=np.sqrt(((B[0]-cam)**2).sum(1).min()); 
                if d<.14: near.append(f'{m} {d:.3f}')
            brief=[m for m in msg]; brief=brief if '--full' in sys.argv else brief[:5]+([f'+{len(brief)-5} more'] if len(brief)>5 else []); print(*head,'|',' ; '.join(brief) or 'clear','| CAM',near or 'free',flush=True)
    b.close()
