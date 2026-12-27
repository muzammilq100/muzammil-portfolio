"""talk to the page that is kept open:  q.py open <query> | q.py js '<expr>' | q.py shot name beat@t[=x,y,z>x,y,z,mm] ..."""
import sys,time,json; from playwright.sync_api import sync_playwright
import os; PORT=os.environ.get('PORT','9333'); W,H=map(int,os.environ.get('SIZE','640x360').split('x'))
with sync_playwright() as p:
    b=p.chromium.connect_over_cdp('http://127.0.0.1:'+PORT); c=b.contexts[0]; g=c.pages[0] if c.pages else c.new_page(); g.set_default_timeout(280000); g.on('pageerror',lambda e:print('ERR',str(e)[:500],(e.stack or '')[:700])); g.on('console',lambda m:print('LOG',m.text[:700]) if m.type=='error' else None)
    g.set_viewport_size(dict(width=W,height=H))
    cmd,*a=sys.argv[1:]
    if cmd=='open':
        cd=c.new_cdp_session(g); cd.send('Network.enable'); cd.send('Network.clearBrowserCache')
        t=time.time(); g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&'+(a[0] if a else '')); g.wait_for_function('window.__room&&window.__room.things.held'); print('ready',round(time.time()-t))
    elif cmd=='js': print(json.dumps(g.evaluate(a[0]),indent=None)[:6000])
    elif cmd=='shot':
        name,*I=a; F=[]
        for i,x in enumerate(I):
            t0=time.time(); q,_,cm=x.partition('='); js='window.__cam=null'
            if cm: u,v=cm.split('>'); P=[float(z) for z in u.split(',')]; Q=[float(z) for z in v.split(',')]; js="window.__cam=[%f,%f,%f,%f,%f,%f,%f]"%(P[0],P[2],-P[1],Q[0],Q[2],-Q[1],Q[3])
            g.evaluate(js); 
            if '@' in q: n,t=q.split('@'); g.evaluate(f"window.__at('{n}',{t})")
            g.evaluate("__room.draw(.001,__room.__t=(__room.__t||3)+.001)"); g.evaluate("document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})"); g.wait_for_timeout(450); g.evaluate("document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})"); f=f'/tmp/v/{name}_{i}.jpg'; g.screenshot(path=f,type='jpeg',quality=90); F.append(f); print(x,round(time.time()-t0,1),flush=True)
        import cv2,numpy as np
        I=[cv2.imread(f) for f in F]; n=int(os.environ.get('COLS','3')); n=min(n,len(I)); I+=[np.zeros_like(I[0])]*(-len(I)%n); cv2.imwrite(f'/tmp/v/{name}.jpg',np.vstack([np.hstack(I[i:i+n]) for i in range(0,len(I),n)]))
