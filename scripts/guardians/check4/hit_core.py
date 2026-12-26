import sys,json,numpy as np,trimesh
from playwright.sync_api import sync_playwright
JS="""(t)=>{const f=__room.story.four;__at('dogs4',t);const three=[];
const bake=(m)=>{m.updateWorldMatrix(true,false);if(m.skeleton)m.skeleton.update();const g=m.geometry,p=g.attributes.position,n=p.count,o=[],v=m.position.clone();for(let i=0;i<n;i++){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);o.push(+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4))}return{p:o,i:g.index?Array.from(g.index.array):null,n:m.name}};
const out={dogs:[],her:[]};for(const d of f.dogs){if(!d.g.visible){out.dogs.push(null);continue}let b;d.g.traverse(x=>{if(x.isSkinnedMesh&&!b)b=x});out.dogs.push(bake(b))}
f.G.g.traverse(x=>{if(x.isMesh&&x.visible)out.her.push(bake(x))});return out}"""
def mesh(o):
    p=np.array(o['p']).reshape(-1,3); i=np.array(o['i'] if o['i'] else range(len(p))).reshape(-1,3)
    m=trimesh.Trimesh(p,i,process=False); m.merge_vertices(merge_tex=True,merge_norm=True); return m
