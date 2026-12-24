"""Noor at fifteen: poses and faces.  python3 act15.py look [poses]|export"""
import sys; sys.path.insert(0,'/home/claude/w/noor'); import inspect,numpy as np
MODE=sys.argv[1:]; src=open('/home/claude/w/noor/act.py').read().split("if __name__=='__main__':")
head,main=src; head=head.replace('h07_rig.blend','h15_rig.blend').replace("KN=.268","KN=.250").replace("hem=z>.2555","hem=z>.232").replace("N.name='Noor07'","N.name='Noor15'").replace("(V[:,2]>.915)&(V[:,2]<1.075)","(V[:,2]>.935)&(V[:,2]<1.10)")
a=head.index("def face("); b=head.index("import grip"); 
head=head[:a]+'''def face(N,V):
    x,y,z=V.T; fr=ss(-.040,-.062,y)*(z>.945)*(z<1.10); sx=np.sign(x); ax=np.abs(x); G=lambda cx,cz,rx,rz:np.exp(-((ax-cx)/rx)**2-((z-cz)/rz)**2)*fr; M=lambda cz,rx,rz:np.exp(-(x/rx)**2-((z-cz)/rz)**2)*fr
    N.shape_key_add(name='Basis')
    def key(name,dx,dy,dz): k=N.shape_key_add(name=name); W=V.copy(); W[:,0]+=dx*sx; W[:,1]+=dy; W[:,2]+=dz; k.data.foreach_set('co',W.astype(np.float32).ravel()); k.value=0
    c=G(.0165,.9775,.009,.007); key('Smile',c*.004,-G(.036,.990,.018,.015)*.003,c*.0045+G(.034,.990,.018,.014)*.003-M(.976,.010,.006)*.0010)
    e=G(.040,1.037,.021,.014); ex=ax-.040; ez=z-1.037; key('Fright',e*ex*.08-G(.020,1.056,.010,.006)*.0015,G(.036,.990,.02,.018)*.0015,-c*.0022+e*ez*.22+G(.020,1.056,.013,.006)*.0060-G(.055,1.056,.012,.007)*.002)
    l=G(.040,1.0405,.019,.0065); key('Down',0*x,-l*.0010,-l*.0062-G(.040,1.056,.022,.006)*.0010)
'''+head[b:]
# the hand of seven, as it lies on the hand of fifteen
h=np.load('/home/claude/w/noor/hand15.npz'); S_,R_,T_=float(h['s']),h['R'],h['T']; to7=lambda P:(S_*(R_@P.T)).T+T_; to15=lambda Q:(R_.T@((Q-T_)/S_).T).T
head=head.replace("grip.close(V.astype(float),W,F)","to15(grip.close(to7(V.astype(float)),W,F))").replace("M@Vector(grip.centre())","M@Vector(to15(grip.centre()[None])[0])").replace("Vector(grip.AX)","Vector(R_.T@grip.AX)")
p0=head.index("def P_floor("); head=head[:p0]+'''
def P_sketch(A):   # a sketchbook on her lap, her head well down over it
    legsout(A); turn(A,'spine',X,20); turn(A,'spine',Z,-6); turn(A,'chest',X,22); turn(A,'chest',Z,-8); turn(A,'neck',X,8); turn(A,'head',X,12); take(A,(-.060,-.320,.668),(.55,-.78,-.30),(-.34,.22,.91),(-1,.5,.1)); reach(A,'.L',(.185,-.300,.680),(1,.45,.15),hand=(-.25,-.90,-.32))
def P_sketchB(A):  # the same, the hand a little further along
    legsout(A); turn(A,'spine',X,21); turn(A,'spine',Z,-3); turn(A,'chest',X,22); turn(A,'chest',Z,-4); turn(A,'neck',X,8); turn(A,'head',X,12); turn(A,'head',Z,5); take(A,(-.020,-.335,.668),(.55,-.78,-.30),(-.34,.22,.91),(-1,.5,.1)); reach(A,'.L',(.185,-.300,.680),(1,.45,.15),hand=(-.25,-.90,-.32))
def P_take(A):     # the hand comes out for the stick; her face stays low
    legsout(A); turn(A,'spine',X,10); turn(A,'spine',Z,-14); turn(A,'chest',X,12); turn(A,'chest',Z,-14); turn(A,'neck',X,6); turn(A,'head',X,8); turn(A,'head',Z,-16); take(A,(-.260,-.270,.775),(.75,-.65,-.15),(-.10,-.22,.96),(-.8,.5,-.6)); reach(A,'.L',(.185,-.290,.680),(1,.45,.15),hand=(-.25,-.90,-.32))
def P_listen(A):   # the knock: she sits up, the book held against her
    legsout(A); turn(A,'spine',X,4); turn(A,'chest',X,6); turn(A,'neck',X,-2); reach(A,'.R',(-.105,-.250,.705),(-1,.35,-.2),hand=(.55,-.80,-.1)); reach(A,'.L',(.105,-.250,.705),(1,.35,-.2),hand=(-.55,-.80,-.1))
def P_shut(A):     # hands to her ears
    legsout(A); turn(A,'spine',X,14); turn(A,'chest',X,20); turn(A,'neck',X,6); turn(A,'head',X,10); reach(A,'.R',(-.112,-.175,.925),(-1,-.1,-.6),tw=10,hand=(.10,.45,.9)); reach(A,'.L',(.112,-.175,.925),(1,-.1,-.6),tw=-10,hand=(-.10,.45,.9))
def P_side(A):     # one arm round the toy beside her (on her left)
    legsout(A); turn(A,'spine',X,6); turn(A,'spine',Z,10); turn(A,'chest',X,8); turn(A,'chest',Z,10); turn(A,'head',Z,8); turn(A,'head',X,6); reach(A,'.L',(.265,-.120,.690),(1,.5,.3),hand=(.35,-.9,-.2)); reach(A,'.R',(-.070,-.275,.690),(-1,.3,.1),hand=(.5,-.8,-.2))
POSES=[('sketch',P_sketch),('sketchB',P_sketchB),('take',P_take),('listen',P_listen),('shut',P_shut),('side',P_side)]
'''
main=main.replace("import nv;","import nv15 as nv;").replace("('draw','give','keep')","('sketch','sketchB','take')").replace("(72000,'noor'),(54000,'noor_l')","(72000,'noor15'),(54000,'noor15_l')").replace("('Smile','Fright','Basis')","('Smile','Fright','Down','Basis')")
exec(compile(head,'act15h','exec')); 
print('LOCAL',(lambda b:([round(v,5) for v in b@Vector(to15(grip.centre()[None])[0])],[round(v,5) for v in b.to_3x3()@Vector(R_.T@grip.AX)]))(start()[0].data.bones['hand.R'].matrix_local.inverted()) if MODE[0]=='local' else '')
exec(compile("if True:"+main,'act15m','exec')) if MODE[0]!='local' else None
