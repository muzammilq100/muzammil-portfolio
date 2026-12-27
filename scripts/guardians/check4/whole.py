"""plays the whole piece from the first picture with one toy, without drawing, and says what came and what went wrong:  whole.py monkey open|give [lite]"""
import sys,time; from playwright.sync_api import sync_playwright
toy,road=sys.argv[1:3]; lite='&lite' if len(sys.argv)>3 else ''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required']); g=b.new_page(viewport=dict(width=640,height=360)); g.set_default_timeout(280000); bad=[]
    g.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:500])); g.on('response',lambda r:bad.append((r.status,r.url)) if r.status>=400 else None); g.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning') and 'GPU' not in m.text and 'GL' not in m.text else None)
    g.goto('http://127.0.0.1:8123/rooms/guardians/?hold'+lite); g.wait_for_function("window.__room&&__room.things.held&&__room.story.three")
    g.evaluate("()=>{const r=__room;r.renderer.render=()=>{};window.TT=1;window.step=(n)=>{const s=r.story;for(let i=0;i<n;i++){TT+=.05;s.T.target=Math.min(1,s.T.target+.006);s.T.busy=.7;r.draw(.05,TT)}}}"); g.evaluate("document.getElementById('begin').click()"); seen=[]
    for n in range(2600):
        g.evaluate("step(20)"); i=g.evaluate("[document.body.dataset.beat,__room.story.T.t,!!__room.story.four,document.getElementById('said').textContent,__room.story.chosen.n]")
        if not seen or seen[-1]!=i[0]: seen.append(i[0]); print(i[0],end=' > ',flush=True)
        if i[0]=='choose': g.evaluate("t=>__room.story.choose(t)",toy)
        if i[0]=='kid3' and not i[2]: time.sleep(1)
        if i[0]=='choose4' and i[1]>2 and road!='time': g.evaluate("document.getElementById('%s').click()"%('pickA' if road=='open' else 'pickB'))
        if i[0]=='over': break
    print('\nend',i,'missing',bad); b.close()
