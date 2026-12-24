import json,struct,numpy as np
def load(f='/mnt/user-data/uploads/065ce21e-monkey.glb'):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); return j,b[20+n+8:]
T={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}; N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j,B,i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=T[a['componentType']]; n=N[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride'); 
    if s and s!=n*np.dtype(t).itemsize: return np.stack([np.frombuffer(B,t,n,o+k*s) for k in range(a['count'])])
    return np.frombuffer(B,t,a['count']*n,o).reshape(-1,n)
