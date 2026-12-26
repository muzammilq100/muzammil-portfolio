import subprocess
from playwright.sync_api import sync_playwright
F=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); g=b.new_page(viewport=dict(width=480,height=270)); g.set_default_timeout(280000); g.on('pageerror',lambda e:print('ERR',str(e)[:400],(e.stack or '')[:600]))
    g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&lite&wide&nobloom&scene=3&toy=clown'); g.wait_for_function('window.__room&&window.__room.things.held'); g.evaluate("__room.story.begin();__room.story.to('handle3',.58);__room.story.T.target=.7"); T=100
    for i,n in enumerate([6,5,6,6,8,12, 30,40,40,60,60,60]):
        g.evaluate(f"(()=>{{const s=__room.story;for(let i=0;i<{n};i++)s.run(.05,{T}+i*.05);__room.lens.uniforms.uDark.value=0;__room.draw(.001,{T}+{n}*.05)}})()"); T+=n*.05; g.wait_for_timeout(500); f=f'/tmp/v/sl_{i}.jpg'; g.screenshot(path=f,type='jpeg',quality=88); F.append(f); print(i,g.evaluate("[__room.story.BEATS[__room.story.T.i].id,+__room.story.T.t.toFixed(2),__room.story.three.Z.sl]"),flush=True)
    b.close()
subprocess.run(['python3','/home/claude/w/web/sheet.py','/tmp/v/sl.jpg','4',*F])
