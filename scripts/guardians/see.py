"""python3 see.py out_prefix W H query view[:t[:open]] ..."""
import sys,time,json
from playwright.sync_api import sync_playwright
pre,W,H,q,*views=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); c=b.new_context(viewport=dict(width=int(W),height=int(H)),has_touch='touch' in q,is_mobile='touch' in q); g=c.new_page(); g.on('console',lambda m: print('LOG',m.type,m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); g.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    t=time.time(); g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&'+q,timeout=120000)
    try: g.wait_for_function('window.__room&&window.__room.things.held',timeout=280000)
    except Exception as e: print('NOT READY',g.inner_text('#diag')[:400]); g.screenshot(path=pre+'fail.png'); sys.exit()
    print('ready',round(time.time()-t,1)); 
    for v in views:
        n,*r=v.split(':'); js=f"(()=>{{ const R=window.__room; {r[2] if len(r)>2 else ''}; const i=R.shot('{n}',{r[0] if r else 3},{r[1] if len(r)>1 else 1}); return [i.calls,i.triangles,R.renderer.domElement.toDataURL('image/jpeg',.93)]; }})()"
        g.evaluate("document.body.classList.add('ready','open')"); t=time.time(); x=g.evaluate(js); import base64; open(f'{pre}{n}.jpg','wb').write(base64.b64decode(x[2].split(',')[1])); print(n,x[0],'calls',x[1],'tris',round(time.time()-t,1),'s')
    b.close()
