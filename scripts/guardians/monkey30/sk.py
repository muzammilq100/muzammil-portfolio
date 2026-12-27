import json,struct,numpy as np,sys
def load(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+n]),b[28+n:]
T={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8,5122:np.int16,5120:np.int8}; NN={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j,B,i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=T[a['componentType']]; n=NN[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride') or n*np.dtype(t).itemsize
    return np.stack([np.frombuffer(B,t,n,o+k*s) for k in range(a['count'])])
if __name__=='__main__':
    j,B=load('clown30_open.glb'); s=j['skins'][0]; ib=acc(j,B,s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
    for n,m in zip(s['joints'],ib):
        M=np.linalg.inv(m); print(j['nodes'][n]['name'],np.round(M[:3,3],3),'scl',np.round(np.linalg.norm(M[:3,0]),2))
    for n in j['nodes']:
        if 'mesh' in n or n.get('name') in('ClownRig','Root'): print({k:v for k,v in n.items() if k!='children'})
