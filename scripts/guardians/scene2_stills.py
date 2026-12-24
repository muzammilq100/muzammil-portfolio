# s2.py out cols toy W H query item...   scene two, straight in. item = beat@t[=cam]
import sys,subprocess,time
from playwright.sync_api import sync_playwright
o,cols,toy,W,H,q,*I=sys.argv[1:]; F=[]; last={}
PX={'wind2','give2','toy2'}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); g=b.new_page(viewport=dict(width=int(W),height=int(H))); g.set_default_timeout(280000); g.on('pageerror',lambda e:print('ERR',str(e)[:400],(e.stack or '')[:500])); g.on('console',lambda m:print('LOG',m.text[:600]) if m.type=='error' else None)
    g.goto(f'http://127.0.0.1:8123/rooms/guardians/?hold&scene=2&toy={toy}&{q}'); g.wait_for_function('window.__room&&window.__room.things.held'); g.evaluate('__room.story.begin()'); g.wait_for_timeout(1500)
    for i,x in enumerate(I):
        a,_,c=x.partition('='); n,t=a.split('@'); t=float(t); d=t if n in PX else t-last.get(n,0); last[n]=t; js='window.__cam=null'
        if c: u,v=c.split('>'); P=[float(z) for z in u.split(',')]; Q=[float(z) for z in v.split(',')]; js="window.__cam=[%f,%f,%f,%f,%f,%f,%f]"%(P[0],P[2],-P[1],Q[0],Q[2],-Q[1],Q[3])
        try:
            g.evaluate(f"__room.story.to('{n}',{d})"); g.evaluate(js+";(()=>{const R=__room;R.draw(.02,3);R.lens.uniforms.uDark.value=R.things.night??0;R.draw(0,3)})()"); g.wait_for_timeout(120); f=f'/tmp/v/{o}_{i}.jpg'; g.screenshot(path=f,type='jpeg',quality=88); F.append(f)
        except Exception as e: print('FAIL',x,str(e)[:500])
    b.close()
subprocess.run(['python3','/home/claude/w/web/sheet.py',f'/tmp/v/{o}.jpg',cols,*F])
