"""bones for Noor at fifteen (the same doll, other measures; plaits that hang on the blouse) -> h15_rig.blend"""
import sys; sys.path.insert(0,'/home/claude/w/noor'); import rig as R
R.P.update(neck=.930,waist=.690,hipA=.615,hipB=.545,sh=(.108,.012,.862),t_el=.034,t_wr=.116,ank=.060)
import inspect; src=inspect.getsource(R.rig).replace("(z<.945)","(z<.957)").replace("(z>.86)&(z<=P['neck'])","(z>.88)&(z<=P['neck'])").replace("(z<.89)","(z<.905)").replace("(0,0,.675)","(0,0,.690)").replace("(0,.005,.76)","(0,.005,.78)").replace("(0,.014,.875)","(0,.014,.900)").replace("(0,.016,.915)","(0,.016,.942)").replace("(0,.016,1.15)","(0,.016,1.17)").replace("ss(.72,.80,z)","ss(.74,.82,z)").replace("&(z[Ew[:,0]]<.89); ok=~cut","&(z[Ew[:,0]]<.905); cut|=PL[Ew].any(1); cut|=((X[Ew[:,0]]-.1225)*(X[Ew[:,1]]-.1225)<=0)&(z[Ew[:,0]]<.735); ok=~cut").replace("    arm={}\n","    arm={}; PL=(np.hypot(np.abs(x)-np.interp(z,[.78,.86,.95],[.090,.088,.075]),y-np.interp(z,[.78,.86,.92,.95],[-.082,-.050,-.008,.015]))<.032)&(z>.768)\n",1)
exec(src,R.__dict__); import sit; sit.rig=R.rig; from sit import *
import bpy
bpy.ops.wm.open_mainfile(filepath='/home/claude/w/noor/h15.blend'); o=[x for x in bpy.data.objects if x.type=='MESH'][0]; A=R.rig(o)
d=np.load('/tmp/n15.npz'); V=d['V']; C=d['C']; x,y,z=V.T; ax=np.abs(x); dark=(C.max(1)<.40)
# the plaits: front of the shoulders, brown, with their ties; they follow the head at the top and the breast below
cx=np.interp(z,[.78,.86,.95],[.090,.088,.075]); cy=np.interp(z,[.78,.86,.92,.95],[-.082,-.050,-.008,.015]); r=np.hypot(ax-cx,y-cy); br=(z>.768)&(z<.965)&(r<.034)&(dark|((r<.022)&(z<.815)&(C[:,0]>C[:,2]*1.25)))
k=R.ss(.880,.950,z[br]); I=np.where(br)[0]; print('plaits',len(I)); 
for g in o.vertex_groups: g.remove(I.tolist())
for q in np.unique(np.round(k,2)):
    J=I[np.round(k,2)==q].tolist(); q=float(q)
    if q>0: o.vertex_groups['head'].add(J,q,'REPLACE')
    if q<1: o.vertex_groups['chest'].add(J,1-q,'REPLACE')
lap(o); bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/noor/h15_rig.blend'); print('ok')
