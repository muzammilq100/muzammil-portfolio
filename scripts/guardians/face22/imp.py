import sys; from look22 import *
A,N=load(sys.argv[1]+'/n.glb','/home/claude/w/face22/t1.png'); n=len(N.data.vertices); V=np.empty(n*3,np.float32); N.data.shape_keys.key_blocks[0].data.foreach_get('co',V); np.save(sys.argv[1]+'/V.npy',V.reshape(-1,3))
