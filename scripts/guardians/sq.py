# sq.py out cols toy  item...   item = beat@t or beat@t=cam   (absolute seconds for timed beats; scroll amount for px beats); cam "x,y,z>x,y,z,mm" or '-' for story camera. port env P
import sys,urllib.request,subprocess,os,re
o,cols,toy,*I=sys.argv[1:]; P=os.environ.get('P','8124'); L=['load||',f'|window.__pick="{toy}";window.__cam=null|']; F=[]; last={}
PX={'wind','give','light','blow','clock','door','jam','push','choose','cupboard','play','page','key','again','tuck'}
for i,x in enumerate(I):
    b,_,c=x.partition('='); n,t=b.split('@'); t=float(t); f=f'/tmp/v/{o}_{i}.jpg'; F.append(f)
    js='window.__cam=null'
    if c and c!='-':
        a,q=c.split('>'); p=[float(v) for v in a.split(',')]; q=[float(v) for v in q.split(',')]; js="window.__cam=[%f,%f,%f,%f,%f,%f,%f]"%(p[0],p[2],-p[1],q[0],q[2],-q[1],q[3])
    px=(n in PX); d=t if px else t-last.get(n,0); last[n]=t
    L.append(f'{n}:{d:.3f}|{js}|{f}')
r=urllib.request.urlopen(urllib.request.Request(f'http://localhost:{P}',data='\n'.join(L).encode()),timeout=3000).read().decode()
print('\n'.join(l for l in r.split('\n') if re.search('FAIL|ERR|LOG',l)))
subprocess.run(['python3','/home/claude/w/web/sheet.py',f'/tmp/v/{o}.jpg',cols,*F])
