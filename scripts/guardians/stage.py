"""keeps the page open: curl -s localhost:PORT --data 'beat:amount|js|name' ; python3 stage.py port W H query"""
import sys,time
from http.server import BaseHTTPRequestHandler,HTTPServer
from playwright.sync_api import sync_playwright
port,W,H,q=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
p=sync_playwright().start(); b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']); g=b.new_page(viewport=dict(width=W,height=H)); g.set_default_timeout(280000); log=[]; g.on('console',lambda m: log.append('LOG '+m.text[:500]) if m.type=='error' else None); g.on('pageerror',lambda e:log.append('ERR '+str(e)[:500]+(e.stack or '')[:300]))
def load(): g.goto(f'http://127.0.0.1:8123/rooms/guardians/?hold&{q}'); g.wait_for_function('window.__room&&window.__room.things.held'); g.add_style_tag(content='#sub,#cue{font-size:9px!important}')
load()
class S(BaseHTTPRequestHandler):
    def log_message(s,*a): pass
    def do_POST(s):
        d=s.rfile.read(int(s.headers['content-length'])).decode().strip(); out=[]; log.clear()
        for l in d.split('\n'):
            t=time.time(); a=(l.split('|')+['',''])[:3]
            try:
                if a[0]=='load': load(); out.append('loaded'); continue
                r=None
                if a[0]: n,x=a[0].split(':'); g.evaluate(f"__room.story.to('{n}',{x})")
                if a[1]: r=g.evaluate(a[1])
                if a[2]: g.evaluate("(()=>{const R=__room;R.lens.uniforms.uDark.value=R.things.night??0;R.things.night??=0;R.draw(0,3);})()"); g.wait_for_timeout(60); g.screenshot(path=a[2],type='jpeg',quality=88)
                out.append(f'{l[:60]} {round(time.time()-t,1)} {r if r is not None else ""}')
            except Exception as e: out.append('FAIL '+l[:80]+' '+str(e)[:400])
        o='\n'.join(out+log).encode(); s.send_response(200); s.send_header('content-length',str(len(o))); s.end_headers(); s.wfile.write(o)
HTTPServer(('127.0.0.1',port),S).serve_forever()
