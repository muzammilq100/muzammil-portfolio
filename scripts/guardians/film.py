"""python3 film.py out W H query beat:amount ...   (amount: seconds, or 0..1 of the scrolling)"""
import sys,time,base64
from playwright.sync_api import sync_playwright
pre,W,H,q,*bs=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); c=b.new_context(viewport=dict(width=int(W),height=int(H)),has_touch='touch' in q,is_mobile='touch' in q); g=c.new_page(); g.set_default_timeout(280000); g.on('console',lambda m: print('LOG',m.text[:700]) if m.type=='error' else None); g.on('pageerror',lambda e:print('ERR',str(e)[:600],(e.stack or '')[:300]))
    g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&'+q)
    try: g.wait_for_function('window.__room&&window.__room.things.held')
    except Exception: print('NOT READY',g.inner_text('#diag')[:500]); sys.exit()
    for v in bs:
        n,a=v.split(':')[:2]; t=time.time(); ex=v.split(':')[2] if len(v.split(':'))>2 else ''
        if n!='title': g.evaluate(f"__room.story.to('{n}',{a}); {ex}")
        g.evaluate("(()=>{const R=__room;R.lens.uniforms.uDark.value=R.things.night??0;R.things.night??=0;R.draw(0,"+str(3+float(a))+");})()"); g.wait_for_timeout(1000); f=f'{pre}{n}_{a}.jpg'; g.screenshot(path=f,type='jpeg',quality=90); print(f,round(time.time()-t,1),flush=True)
    b.close()
