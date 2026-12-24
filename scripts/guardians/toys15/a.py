import sys; from g import *; import scipy.sparse as sp, scipy.sparse.csgraph as cg, cv2
f='/mnt/user-data/uploads/d738c527-clown.glb'; j,B=load(f); p=j['meshes'][0]['primitives'][0]; at=p['attributes']; P=acc(j,B,at['POSITION']); uv=acc(j,B,at['TEXCOORD_0']); J=acc(j,B,at['JOINTS_0']); W=acc(j,B,at['WEIGHTS_0']); F=acc(j,B,p['indices']).reshape(-1,3)
bv=j['bufferViews'][j['images'][0]['bufferView']]; o=bv.get('byteOffset',0); im=cv2.imdecode(np.frombuffer(B,np.uint8,bv['byteLength'],o),1); cv2.imwrite('/tmp/v/ctex.png',im); h,w=im.shape[:2]; print(im.shape)
_,inv=np.unique(np.round(P,6),axis=0,return_inverse=True); inv=inv.ravel(); q=inv[F]; m=inv.max()+1; A=sp.coo_matrix((np.ones(len(q)*2),(np.r_[q[:,0],q[:,1]],np.r_[q[:,1],q[:,2]])),(m,m)); n,l=cg.connected_components(A,False); l=l[inv]
nm=[j['nodes'][k]['name'] for k in j['skins'][0]['joints']]; dom=np.array(nm)[J[np.arange(len(J)),W.argmax(1)]]
px=im[np.clip((uv[:,1]*h).astype(int),0,h-1),np.clip((uv[:,0]*w).astype(int),0,w-1)][:,::-1]
r=[(int((l==i).sum()),i,P[l==i].min(0).round(3).tolist(),P[l==i].max(0).round(3).tolist(),np.median(px[l==i],0).astype(int).tolist(),sorted(set(dom[l==i]))[:5]) for i in range(n)]
r.sort(reverse=True); [print(x) for x in r[:26]]; print(n); np.savez('c.npz',l=l,px=px,dom=dom)
