"""where every texel sits on him"""
import bpy,numpy as np,ctypes
bpy.ops.wm.open_mainfile(filepath='base.blend'); o=bpy.data.objects['ScaryClown']; me=o.data; me.calc_loop_triangles(); M=np.array(o.matrix_world)
n=len(me.vertices); P=np.empty(n*3,'f'); me.vertices.foreach_get('co',P); P=P.reshape(-1,3)@M[:3,:3].T+M[:3,3]
N=np.empty(n*3,'f'); me.vertices.foreach_get('normal',N); N=N.reshape(-1,3)@M[:3,:3].T; N/=np.linalg.norm(N,axis=1,keepdims=True)
pt=np.array([a.value for a in me.attributes['part'].data]); T=len(me.loop_triangles); tl=np.empty(T*3,'i'); me.loop_triangles.foreach_get('loops',tl); tv=np.empty(T*3,'i'); me.loop_triangles.foreach_get('vertices',tv)
uv=np.empty(len(me.loops)*2,'f'); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)[tl]
tp=pt[tv].reshape(-1,3)[:,0]
SK=[4264,4480,4811,5000,5111,5152,2334,2570,2733,2885,2971,3071,3119,3357,3518,3670,3756,3856]
L=ctypes.CDLL('./rast.so')
def go(sel,U,name,mir):
    A=np.hstack([U,P[tv],N[tv]]).reshape(-1,3,8)[sel].astype('f').copy(); w=2048; out=np.zeros((w,w,6),'f'); mask=np.full((w,w),-1,'i'); pid=tp[sel].astype('i').copy()
    L.rast(A.ctypes.data_as(ctypes.c_void_p),pid.ctypes.data_as(ctypes.c_void_p),len(A),w,w,out.ctypes.data_as(ctypes.c_void_p),mask.ctypes.data_as(ctypes.c_void_p)); np.savez(name,p=out[...,:3],n=out[...,3:],m=mask); print('QQ',name,(mask>=0).mean(),(mask!=-1).mean())
isk=np.isin(tp,SK); go(isk,(uv-[0,.555])/[.64,.445],'m_skin.npz',0); go(~isk,uv,'m_cloth.npz',0)
