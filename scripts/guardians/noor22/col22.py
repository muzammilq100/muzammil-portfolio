import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='noor22.blend'); o=[x for x in bpy.data.objects if x.type=='MESH'][0]; me=o.data
for i in bpy.data.images: print(i.name,i.size[:])
nt=me.materials[0].node_tree; print(len(me.materials),[(l.from_node.type,l.to_socket.name) for l in nt.links]); im=[l.from_node.image for l in nt.links if l.to_socket.name=='Base Color'][0]; W,H=im.size; p=np.empty(W*H*4,np.float32); im.pixels.foreach_get(p); p=p.reshape(H,W,4)
n=len(me.vertices); V=np.empty(n*3,np.float32); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); uv=np.empty(len(me.loops)*2,np.float32); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2); lv=np.empty(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',lv)
c=p[(uv[:,1]%1*H).astype(int).clip(0,H-1),(uv[:,0]%1*W).astype(int).clip(0,W-1),:3]; C=np.zeros((n,3)); np.add.at(C,lv,c); C/=np.bincount(lv,minlength=n)[:,None]; F=np.array([q.vertices[:3] for q in me.polygons]); np.savez('/tmp/n22.npz',V=V,C=C,F=F)
x,y,z=V.T; r,g,b=C.T; mx=C.max(1)
hair=(mx<.42)&(r-b<.16)&(r<g*1.9); red=(r>g*2.0)&(r>.25); cream=(g>.45)&(g>b*1.08)&(np.abs(r-g)<.12); skin=(r>.5)&(r>g*1.12)&~red
for nm,m in(('hair',hair),('red',red),('cream',cream),('skin',skin)): print(nm,m.sum(),V[m].min(0).round(3),V[m].max(0).round(3))
k=skin&(x>.15)&(z<.70)&(z>.45); P=V[k]; 
for a,b_ in((.60,.66),(.585,.60),(.655,.675),(.67,.70),(.56,.585)): q=P[(P[:,2]>a)&(P[:,2]<b_)]; print(a,b_,len(q),q.mean(0).round(4) if len(q) else '',(q.max(0)-q.min(0)).round(3) if len(q) else '')
k=skin&(x<-.15)&(z<.70)&(z>.45); P=V[k]
for a,b_ in((.655,.675),(.60,.66),(.56,.585)): q=P[(P[:,2]>a)&(P[:,2]<b_)]; print('R',a,b_,len(q),q.mean(0).round(4))
