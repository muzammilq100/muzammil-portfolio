"""the big monkey's skin and nails against her: how many of the sampled points are inside her, and how deep.  hit30.py hands4@9 give4@14 ..."""
import sys,numpy as np,trimesh
from playwright.sync_api import sync_playwright
JS="""([id,t])=>{const f=__room.story.four;__at(id,t);const h=f.N.brow(),out={p:[],v:[],i:[]};const w=(m,cb,st)=>{m.updateWorldMatrix(true,false);m.skeleton&&m.skeleton.update();const n=m.geometry.attributes.position.count,v=m.position.clone();for(let i=0;i<n;i+=st){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);cb(v,i)}};
f.SC.g.traverse(m=>{if(m.isMesh&&/skin|nail/.test(m.name))w(m,v=>{if(v.distanceTo(h)<.45)out.p.push(+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4))},4)});
const m=f.N.skin[0];w(m,v=>out.v.push(+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4)),1);out.i=Array.from(m.geometry.index.array);return out}"""
with sync_playwright() as p:
    b=p.chromium.connect_over_cdp('http://127.0.0.1:9333'); g=b.contexts[0].pages[0]; g.set_default_timeout(200000)
    for a in sys.argv[1:]:
        i,t=a.split('@'); o=g.evaluate(JS,[i,float(t)]); P=np.array(o['p']).reshape(-1,3); M=trimesh.Trimesh(np.array(o['v']).reshape(-1,3),np.array(o['i']).reshape(-1,3),process=False); M.merge_vertices(merge_tex=True,merge_norm=True)
        if not len(P): print(a,'far'); continue
        k=np.concatenate([M.contains(P[j:j+400]) for j in range(0,len(P),400)]); d=trimesh.proximity.closest_point(M,P[k][:400])[1] if k.any() else [0]; print(a,len(P),'near',int(k.sum()),'inside, deepest',round(float(np.max(d))*100,1),'cm',flush=True)
