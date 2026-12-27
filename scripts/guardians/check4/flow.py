"""plays scene four as a visitor would, without drawing, and reports every place where something moves faster than it could:  flow.py open|give|time [clown|monkey]"""
import sys; from playwright.sync_api import sync_playwright
road=sys.argv[1] if len(sys.argv)>1 else 'open'; toy=sys.argv[2] if len(sys.argv)>2 else 'clown'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); g=b.new_page(viewport=dict(width=640,height=360)); g.set_default_timeout(280000)
    g.on('pageerror',lambda e:print('ERR',str(e)[:300],e.stack[:500])); g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&scene=4&toy='+toy); g.wait_for_function("window.__room&&__room.things.held")
    g.evaluate("""()=>{const r=__room;r.renderer.render=()=>{};window.TT=1;window.ROWS=[];window.PREV=null;
      window.step=(n,scroll)=>{const s=r.story,f=s.four;for(let i=0;i<n;i++){TT+=.05;const id0=document.body.dataset.beat;if(scroll&&/^(laugh|count)4$/.test(id0))s.T.target=Math.min(1,s.T.target+.006);r.draw(.05,TT);const id=document.body.dataset.beat,now={cam:r.camera.position.clone()};
        if(f.him&&f.SC.g.visible){now.eye=f.SC.eye();now.hl=f.SC.at('LeftHand');now.hr=f.SC.at('RightHand')} if(f.N.g.visible){now.her=f.N.brow();now.root=f.N.g.position.clone()} if(f.small.visible)now.small=f.small.position.clone(); now.vis=(f.him&&f.SC.g.visible?'C':'-')+(f.N.g.visible?'N':'-');
        if(PREV){const L={cam:.22,eye:.16,hl:.26,hr:.26,her:.09,root:.07,small:.09};for(const k in L)if(now[k]&&PREV[k]){const d=now[k].distanceTo(PREV[k]);if(d>L[k])ROWS.push([id,+s.T.t.toFixed(2),k,+d.toFixed(2)])}if(now.vis!==PREV.vis)ROWS.push([id,+s.T.t.toFixed(2),'seen '+PREV.vis+'>'+now.vis,'dark '+(+(r.things.night||0)).toFixed(2)])}PREV=now}}}""")
    g.evaluate("document.getElementById('begin').click()"); seen=[]
    for n in range(900):
        g.evaluate("step(20,true)"); i=g.evaluate("[document.body.dataset.beat,__room.story.T.t]")
        if not seen or seen[-1]!=i[0]: seen.append(i[0]); print(i[0],end=' > ',flush=True)
        if i[0]=='choose4' and i[1]>2 and road!='time': g.evaluate("document.getElementById('%s').click()"%('pickA' if road=='open' else 'pickB'))
        if i[0]=='over': break
    print(); R=g.evaluate("ROWS"); last=None
    for r in R:
        k=(r[0],r[2]); 
        if last and last[0]==k and r[1]-last[1]<.4: last=(k,r[1]); continue
        print(*r); last=(k,r[1])
    b.close()
