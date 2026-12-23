"""Where each feather is in the big picture (0.webp) -> rects.npy"""
import cv2, numpy as np
a=cv2.imread('ft/0.webp',-1); al=a[...,3]
n,lab,st,_=cv2.connectedComponentsWithStats((al>25).astype(np.uint8),connectivity=8)
# merge small comps into the nearest big one
big=[i for i in range(1,n) if st[i][4]>900]; big.sort(key=lambda i:(st[i][1]>130,st[i][0])); print([(k,tuple(st[i])) for k,i in enumerate(big)])
R=[]
for k,i in enumerate(big):
    x,y,w,h,_=st[i]; p=5; x0,y0=max(0,x-p),max(0,y-p); R.append((x0,y0,min(512,x+w+p)-x0,min(512,y+h+p)-y0))
np.save('rects.npy',np.array(R))
