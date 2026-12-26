import sys,numpy as np,trimesh,hit_core as h
from playwright.sync_api import sync_playwright
JS=h.JS[:h.JS.index("const out=")].replace("(t)=>","([id,t])=>").replace("__at('dogs4',t)","__at(id,t)")+"""const o={a:[],b:[]};const go=(r,l)=>r.traverse(x=>{let v=x;while(v){if(!v.visible)return;v=v.parent}if(x.isMesh&&x.geometry.attributes.position.count>50)l.push(bake(x))});go(f.SC.g,o.a);go(f.N.g,o.b);if(f.small.visible)go(f.small,o.a);return o}"""
with sync_playwright() as p:
    b=p.chromium.connect_over_cdp('http://127.0.0.1:9333'); g=b.contexts[0].pages[0]; g.set_default_timeout(200000)
    for a in sys.argv[1:]:
        i,t=a.split('@'); o=g.evaluate(JS,[i,float(t)]); r=[]
        for x in o['a']:
            for y in o['b']:
                A,B=h.mesh(x),h.mesh(y)
                for n,P,Q in ((x['n']+'>'+y['n'],A,B),(y['n']+'>'+x['n'],B,A)):
                    k=Q.contains(P.vertices)
                    if k.any(): r.append((n,int(k.sum()),round(float(trimesh.proximity.closest_point(Q,P.vertices[k][:500])[1].max()),3)))
        print(a,r or 'clear',flush=True)
