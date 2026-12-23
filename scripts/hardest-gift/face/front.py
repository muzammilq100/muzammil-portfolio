import bpy, numpy as np, mathutils
from mathutils.bvhtree import BVHTree
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath='./her.blend')
o=bpy.data.objects['Body']; dg=bpy.context.evaluated_depsgraph_get(); m=o.evaluated_get(dg).to_mesh(); M=np.array(o.matrix_world)
n=len(m.vertices); V=np.empty(n*3,np.float32); m.vertices.foreach_get('co',V); V=V.reshape(-1,3)@M[:3,:3].T+M[:3,3]
m.calc_loop_triangles(); T=np.empty(len(m.loop_triangles)*3,np.int32); m.loop_triangles.foreach_get('vertices',T); T=T.reshape(-1,3); L=np.empty(len(m.loop_triangles)*3,np.int32); m.loop_triangles.foreach_get('loops',L); L=L.reshape(-1,3)
uv=np.empty(len(m.loops)*2,np.float32); m.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
np.savez('mesh.npz',V=V,T=T,uv=uv,L=L)
b=BVHTree.FromPolygons([tuple(v) for v in V],[tuple(t) for t in T])
im=bpy.data.images['her_body_color']; W,H=im.size; px=np.empty(W*H*4,np.float32); im.pixels.foreach_get(px); px=px.reshape(H,W,4)
# front view: x right on screen = -? she faces -y in Blender. grid in cm around the eyes
N=720; S=.24; cx,cz=0.,1.575
D=np.full((N,N),np.nan,np.float32); C=np.zeros((N,N,3),np.float32)
for r in range(N):
  z=cz+S/2-(r+.5)/N*S
  for c in range(N):
    x=cx-S/2+(c+.5)/N*S
    p,nn,i,d=b.ray_cast(Vector((x,-1,z)),Vector((0,1,0)))
    if p is None: continue
    D[r,c]=p.y; t=T[i]; A,B,Q=V[t[0]],V[t[1]],V[t[2]]; P=np.array(p); v0,v1,v2=B-A,Q-A,P-A; d00,d01,d11,d20,d21=v0@v0,v0@v1,v1@v1,v2@v0,v2@v1; de=d00*d11-d01*d01+1e-18; v=(d11*d20-d01*d21)/de; w=(d00*d21-d01*d20)/de; u=1-v-w
    q=uv[L[i][0]]*u+uv[L[i][1]]*v+uv[L[i][2]]*w; X=q[0]*W-.5; Y=q[1]*H-.5; x0,y0=int(np.floor(X)),int(np.floor(Y)); fx,fy=X-x0,Y-y0; g=lambda a,b_:px[min(H-1,max(0,b_)),min(W-1,max(0,a)),:3]
    C[r,c]=(g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy
np.savez('front.npz',D=D,C=C)
from PIL import Image
Image.fromarray((np.clip(C,0,1)*255).astype('uint8')).save('fc.png')
d=np.nan_to_num(D,nan=0.1); gy,gx=np.gradient(d,S/N); nrm=np.stack([gx,np.full_like(gx,1),-gy],-1); nrm/=np.linalg.norm(nrm,axis=-1,keepdims=True); l=np.clip(nrm@np.array([-.5,.7,.5]),0,1); Image.fromarray((l*255).astype('uint8')).save('fd.png')
print(np.nanmin(D),np.nanmax(D))
