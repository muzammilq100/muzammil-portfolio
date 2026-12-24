# is she in the picture when she changes place? projects both places through the camera on three screens
import sys
from playwright.sync_api import sync_playwright
JS="""([beat,to,n])=>{const R=__room,s=R.story,V=R.camera.position.constructor;const out=[];const sets={floor:[-.56,1.72,-.42,64,[[0,.50,0],[0,1.36,0],[.25,.8,0],[-.25,.8,0],[0,.5,.6],[.1,1.1,.2],[-.1,1.1,.2],[0,.9,.3]]],chair:[1.525,1.585,.07,90,[[0,.2,0],[0,1.4,0],[.25,.8,0],[-.25,.8,0],[0,.5,.45],[0,.1,.4],[0,.9,.3],[0,.6,-.2]]],bed:[-1.36,3.5,.205,0,[[0,.45,0],[0,1.36,0],[.25,.8,0],[-.25,.8,0],[0,.5,.6],[0,.9,.3]]]};
for(let i=1;i<=n;i++){s.to(beat,to/n);R.draw(0,3);const r={t:+s.T.t.toFixed(2)};R.camera.updateMatrixWorld(true);for(const k in sets){const [x,y,z,a,P]=sets[k];const c=Math.cos(a*Math.PI/180),q=Math.sin(a*Math.PI/180);let m=9;for(const p of P){const u=p.map(v=>v*.89);const w=new V(x+u[0]*c+u[2]*q,z+u[1],-y-u[0]*q+u[2]*c);const e=w.clone().applyMatrix4(R.camera.matrixWorldInverse);if(e.z>-.05)continue;w.project(R.camera);m=Math.min(m,Math.max(Math.abs(w.x),Math.abs(w.y)))}r[k]=+m.toFixed(2)}out.push(r)}return out}"""
b_,to,n=sys.argv[1],float(sys.argv[2]),int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    for W,H in((480,270),(195,422),(480,206),(300,400)):
        g=b.new_page(viewport=dict(width=W,height=H)); g.set_default_timeout(280000); g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&lite&nobloom'); g.wait_for_function('window.__room&&window.__room.things.held'); r=g.evaluate(JS,[b_,to,n]); print(W,H); print(' '.join(f"{o['t']}:{o['floor']}/{o['chair']}/{o['bed']}" for o in r),flush=True); g.close()
    b.close()
