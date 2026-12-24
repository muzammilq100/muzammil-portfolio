import sys
from playwright.sync_api import sync_playwright
ph=sys.argv[1]=='phone'; toy=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=user-gesture-required']); c=b.new_context(viewport=dict(width=390,height=844) if ph else dict(width=1000,height=600),has_touch=ph,is_mobile=ph); g=c.new_page(); g.set_default_timeout(200000)
    g.on('pageerror',lambda e:print('ERR',str(e)[:500],e.stack[:400])); g.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None); g.on('response',lambda r:print('HTTP',r.status,r.url) if r.status>=400 else None)
    g.goto('http://127.0.0.1:8123/rooms/guardians/?hold'); g.wait_for_function("window.__room&&__room.things.held"); g.evaluate("__room.renderer.render=()=>{};window.T=1;window.TOY='"+toy+"';window.step=(n)=>{for(let i=0;i<n;i++){T+=.05;__room.draw(.05,T)}}"); g.wait_for_timeout(900)
    (g.tap if ph else g.click)('#begin'); seen=[]; log=[]; n=0
    while n<3000:
        n+=1; g.evaluate('step(10)'); i=g.evaluate("[document.body.dataset.beat,document.getElementById('sub').textContent,+__room.story.T.t.toFixed(1),!!__room.story.BEATS[__room.story.T.i].px]")
        if not seen or seen[-1]!=i[0]: seen.append(i[0]); print(i[0],end=' > ',flush=True); g.wait_for_timeout(450)
        if i[0]=='over': break
        if i[3] and i[2]>1:
            if ph: g.evaluate("(()=>{const c=document.querySelector('canvas');for(const [t,y] of [['pointerdown',600],['pointermove',520],['pointermove',440],['pointerup',440]]){const e=new PointerEvent(t,{pointerId:1,clientX:200,clientY:y,pointerType:'touch',bubbles:true});c.setPointerCapture=()=>{};c.dispatchEvent(e)}})()")
            else: g.mouse.move(500,300); g.mouse.wheel(0,120)
        if i[0]=='choose' and i[2]>1:
            q=g.evaluate("(()=>{const s=__room.story.shelf[TOY],v=s.c.clone();v.y+=.08;v.project(__room.camera);return [(v.x*.5+.5)*innerWidth,(.5-v.y*.5)*innerHeight]})()")
            if ph: g.touchscreen.tap(*q); g.evaluate('step(6)'); print('[',g.inner_text('#tag').replace('\n',' / '),']',end=' '); g.touchscreen.tap(*q)
            else: g.mouse.move(*q); g.evaluate('step(6)'); print('[',g.inner_text('#tag'),']',end=' '); g.mouse.click(*q)
    print('\nchosen',g.evaluate("__room.story.chosen.n"),'steps',n); g.wait_for_timeout(3500); print('again visible',g.is_visible('#again')); b.close()
