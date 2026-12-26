import sys; from playwright.sync_api import sync_playwright
JS="""([id,t])=>{__at(id,t);const th=__room.story.three||__room.story.scene3,o=th.soles.o,V=__room.camera.position.constructor,v=new V();o.updateWorldMatrix(true,true);let L=[9,9],n=o.geometry.attributes.position.count,P=[null,null];const B=th.B;for(let i=0;i<n;i+=1){o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld);if(v.y>.12)continue;const a=B.footL.getWorldPosition(new V()).distanceTo(v)<B.footR.getWorldPosition(new V()).distanceTo(v)?0:1;if(v.y<L[a]){L[a]=v.y;P[a]=v.clone()}}
const c=__room.camera;return L.map((y,i)=>{if(!P[i])return null;const g=__room.story.groundAt?__room.story.groundAt(P[i].x,P[i].z):NaN,q=P[i].clone().project(c);return [+(y).toFixed(4),+g.toFixed(4),'scr',+q.x.toFixed(2),+q.y.toFixed(2)]})}"""
with sync_playwright() as p:
    b=p.chromium.connect_over_cdp('http://127.0.0.1:9333'); g=b.contexts[0].pages[0]; g.set_default_timeout(200000)
    if len(sys.argv)>1:
        g.route('**/noor30.glb',lambda r:r.abort()); g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&nodof&toy=clown&scene=3&'+sys.argv[1]); g.wait_for_timeout(3000); g.wait_for_function("window.__room&&__room.story&&__room.story.BEATS.some(b=>b.id==='kid3')"); g.wait_for_timeout(9000); g.evaluate("__room.story.chosen.n='clown'")
    g.evaluate("__at('walk3',.1)")
    for t in (4.7,5.1,5.4,5.7,6.3,6.6,7,7.4,7.8,8.2,8.6,10): print("walk",t,g.evaluate(JS,["walk3",t]),flush=True)
    for t in (6,14,23): print("loud",t,g.evaluate(JS,["loud3",t]),flush=True)
