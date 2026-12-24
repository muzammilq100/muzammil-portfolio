import cv2,numpy as np,sys
o=sys.argv[1]; n=int(sys.argv[2]); I=[cv2.imread(f) for f in sys.argv[3:]]; I+= [np.zeros_like(I[0])]*(-len(I)%n); cv2.imwrite(o,np.vstack([np.hstack(I[i:i+n]) for i in range(0,len(I),n)]))
