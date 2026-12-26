"""s3.py name beat@t[=cam>aim,mm] ... : pictures of scene three with the clown, played there properly (four is not loaded)"""
import sys,os,cv2,numpy as np; from playwright.sync_api import sync_playwright
W,H=map(int,os.environ.get('SIZE','960x540').split('x')); name,*I=sys.argv[1:]; SC=os.environ.get('SC','3')
with sync_playwright() as p:
    b=p.chromium.connect_over_cdp('http://127.0.0.1:9333'); g=b.contexts[0].pages[0]; g.set_default_timeout(280000); g.set_viewport_size(dict(width=W,height=H)); g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    if not os.environ.get('KEEP'):
        g.route('**/noor30.glb',lambda r:r.abort()); g.goto('http://127.0.0.1:8123/rooms/guardians/?hold&nodof&toy=clown&scene='+SC); g.wait_for_timeout(3000); g.wait_for_function("window.__room&&__room.story&&__room.story.BEATS.some(b=>b.id==='kid3')"); g.evaluate("__room.story.chosen.n='clown'"); g.wait_for_timeout(9000); g.unroute('**/noor30.glb')
    F=[]
    for i,x in enumerate(I):
        q,_,cm=x.partition('='); js='window.__cam=null'
        if cm: u,v=cm.split('>'); P=[float(z) for z in u.split(',')]; Q=[float(z) for z in v.split(',')]; js="window.__cam=[%f,%f,%f,%f,%f,%f,%f]"%(P[0],P[2],-P[1],Q[0],Q[2],-Q[1],Q[3])
        g.evaluate(js); n,t=q.split('@'); g.evaluate(f"window.__at('{n}',{t})"); g.evaluate("__room.draw(.001,__room.__t=(__room.__t||3)+.001)"); g.wait_for_timeout(500); f=f'/tmp/v/{name}_{i}.jpg'; g.screenshot(path=f,type='jpeg',quality=90); F.append(cv2.imread(f))
    n=min(int(os.environ.get('COLS','3')),len(F)); F+=[np.zeros_like(F[0])]*(-len(F)%n); cv2.imwrite(f'/tmp/v/{name}.jpg',np.vstack([np.hstack(F[i:i+n]) for i in range(0,len(F),n)])); print('ok')
