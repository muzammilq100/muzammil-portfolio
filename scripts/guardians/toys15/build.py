"""the clown made ready: collar over the shoulders, eyes that do not glow.   python3 build.py <the clown as supplied>"""
import sys; from sk import *
f=sys.argv[1]; b=bytearray(open(f,'rb').read()); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); base=20+n+8; at=j['meshes'][[i for i,m in enumerate(j['meshes']) if m['name']=='Clown'][0] if any(m['name']=='Clown' for m in j['meshes']) else 0]['primitives'][0]['attributes']
R=np.load('cP_1.08_0.006.npy').astype(np.float32); z=np.load('cw_UpperArm_0.55.npz')
def put(i,A):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=T[a['componentType']]; k=N[a['type']]; o=base+v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride') or k*np.dtype(t).itemsize; A=A.astype(t)
    for r in range(len(A)): b[o+r*s:o+r*s+A[r].nbytes]=A[r].tobytes()
print({k:j['accessors'][i]['componentType'] for k,i in at.items()}, len(j['meshes'][0]['primitives'])); assert j['accessors'][at['WEIGHTS_0']]['componentType']==5126
P0=at['POSITION']; put(P0,R); j['accessors'][P0]['min']=R.min(0).tolist(); j['accessors'][P0]['max']=R.max(0).tolist(); put(at['JOINTS_0'],z['J']); put(at['WEIGHTS_0'],z['W'])
for m in j['materials']: print(m['name'],m.get('emissiveFactor'),m.get('extensions')); m.pop('emissiveFactor',None); m.pop('emissiveTexture',None); (m.get('extensions') or {}).pop('KHR_materials_emissive_strength',None)
s=json.dumps(j,separators=(',',':')).encode(); s+=b' '*(-len(s)%4); B=bytes(b[base:]); out=struct.pack('<III',0x46546C67,2,12+8+len(s)+8+len(B))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(B),0x004E4942)+B; open('clown15.glb','wb').write(out); print(len(out))
