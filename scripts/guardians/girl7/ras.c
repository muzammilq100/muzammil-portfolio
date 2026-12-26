#include <stdio.h>
#include <stdlib.h>
#include <math.h>
int main(int c,char**a){int S=atoi(a[1]);FILE*f=fopen("tri.bin","rb");int n;fread(&n,4,1,f);float*t=malloc(n*3*8*4);fread(t,4,n*24,f);float*o=calloc(S*S*6,4);
for(int i=0;i<n;i++){float*p=t+i*24;float X[3],Y[3];for(int k=0;k<3;k++){X[k]=p[k*8]*S-.5f;Y[k]=(1-p[k*8+1])*S-.5f;}float A=(X[1]-X[0])*(Y[2]-Y[0])-(X[2]-X[0])*(Y[1]-Y[0]);if(fabsf(A)<1e-9)continue;
int x0=fmaxf(0,fminf(X[0],fminf(X[1],X[2]))-1),x1=fminf(S-1,fmaxf(X[0],fmaxf(X[1],X[2]))+2),y0=fmaxf(0,fminf(Y[0],fminf(Y[1],Y[2]))-1),y1=fminf(S-1,fmaxf(Y[0],fmaxf(Y[1],Y[2]))+2);
for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float b=((x-X[0])*(Y[2]-Y[0])-(X[2]-X[0])*(y-Y[0]))/A,g=((X[1]-X[0])*(y-Y[0])-(x-X[0])*(Y[1]-Y[0]))/A,q=1-b-g,e=-.02f;if(b<e||g<e||q<e)continue;float*r=o+(y*S+x)*6;for(int k=0;k<6;k++)r[k]=q*p[2+k]+b*p[10+k]+g*p[18+k];}}
f=fopen("pos.bin","wb");fwrite(o,4,(size_t)S*S*6,f);}
