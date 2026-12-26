# playf.py laptop|phone toy scene(1|2|3)
import sys; s=open('/tmp/play.py').read(); sc=sys.argv[3]
if sc!='1': s=s.replace("guardians/?hold'",f"guardians/?hold&scene={sc}&toy='+toy")
s=s.replace("if i[3] and i[2]>1:","if i[3] and i[2]>1 and not(toy=='book' and i[0]=='toy2'):").replace("while n<3000","while n<2200").replace("print('\\nchosen'","print('\\nAT',i); print('\\nchosen'")
exec(compile(s,'p','exec'))
