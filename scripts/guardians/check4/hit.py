import sys,json,numpy as np,trimesh
from playwright.sync_api import sync_playwright
JS="""(t)=>{const f=__room.story.four;__at('dogs4',t);const three=[];
const bake=(m)=>{m.updateWorldMatrix(true,false);if(m.skeleton)m.skeleton.update();const g=m.geometry,p=g.attributes.position,n=p.count,o=[],v=m.position.clone();for(let i=0;i<n;i++){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);o.push(+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4))}return{p:o,i:g.index?Array.from(g.index.array):null,n:m.name}};
const out={dogs:[],her:[]};for(const d of f.dogs){if(!d.g.visible){out.dogs.push(null);continue}let b;d.g.traverse(x=>{if(x.isSkinnedMesh&&!b)b=x});out.dogs.push(bake(b))}
f.G.g.traverse(x=>{if(x.isMesh&&x.visible)out.her.push(bake(x))});return out}"""
def mesh(o):
    p=np.array(o['p']).reshape(-1,3); i=np.array(o['i'] if o['i'] else range(len(p))).reshape(-1,3)
    m=trimesh.Trimesh(p,i,process=False); m.merge_vertices(merge_tex=True,merge_norm=True); return m
with sync_playwright() as p:
    b=p.chromium.connect_over_cdp('http://127.0.0.1:9333'); g=b.contexts[0].pages[0]; g.set_default_timeout(200000)
    for t in map(float,sys.argv[1:]):
        o=g.evaluate(JS,t); D=[mesh(x) if x else None for x in o['dogs']]; H=[(x['n'],mesh(x)) for x in o['her']]
        if t==float(sys.argv[1]): print('tight',[d and d.is_watertight for d in D],[ (n,len(m.vertices)) for n,m in H])
        row=[]
        for i,d in enumerate(D):
            if d is None: continue
            for n,m in H:
                k=d.contains(m.vertices); c=int(k.sum())
                if c:
                    dep=trimesh.proximity.closest_point(d,m.vertices[k][:400])[1].max()/8.5; row.append(f'd{i+1}/{n}:{c} deep {dep*1.6:.3f}')
            for j in range(i):
                if D[j] is not None:
                    k=D[j].contains(d.vertices); c=int(k.sum())
                    if c: row.append(f'd{i+1}/d{j+1}:{c}')
        print(t,row,flush=True)
