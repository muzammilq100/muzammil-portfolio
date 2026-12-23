// A sheet of letter paper let go towards the fire. Grid of points; thin-sheet bending, near-inextensible
// (many small steps), air resistance on every triangle, the warm air rising from the fire, logs and hearth.
//   paper <vz> <vy> <pitch> <spin> <releaseTime> <seed> <out.bin or -> ; prints a score line
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static float GA=4.5f,HX=.055f;
#define NX 15
#define NY 21
#define N (NX*NY)
typedef struct {float x,y,z;} V;
static inline V v(float x,float y,float z){V a={x,y,z};return a;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);} static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);} static inline float len(V a){return sqrtf(dot(a,a));}
static V p[N],q[N],u[N],f[N]; static float w[N];
static const float W=.21f,H=.297f; float hx,hy;
typedef struct {V a,b;float r;} Cap;
static Cap caps[]={{{-.45f,.385f,-3.6385f},{.45f,.265f,-3.4675f},.067f},{{-.42f,.112f,-3.30f},{-.24f,.165f,-3.53f},.050f},{{.12f,.112f,-3.262f},{.36f,.085f,-3.30f},.020f}};
static inline int id(int i,int j){return j*NX+i;}
static float sm(float t,float a,float b){t=(t-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*t*(t*(t*6-15)+10);}
int main(int argc_,char**A){
  if(getenv("HX"))HX=atof(getenv("HX")); if(getenv("GA"))GA=atof(getenv("GA")); float vz=atof(A[1]),vy=atof(A[2]),pitch=atof(A[3]),spin=atof(A[4]),T0=atof(A[5]); srand(atoi(A[6])); FILE*o=strcmp(A[7],"-")?fopen(A[7],"wb"):0;
  hx=W/(NX-1);hy=H/(NY-1); float dt=.00012f,T=T0+(argc_>10?3.6f:2.4f),m=.100f*hx*hy,Bx=1.3e-3f,By=1.9e-3f,kx=Bx*hy/(hx*hx*hx),ky=By*hx/(hy*hy*hy),kt=.6e-3f/(hx*hy); float g=9.81f;
  // the hand: pinches the near edge a little right of the middle
  int gi=9; V hand0=v(HX,atof(A[8]),atof(A[9]));
  float base=.95f; // tilt of the sheet when held (radians up from level)
  for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){float s=(NY-1-j)*hy; float x=(i-gi)*hx; p[id(i,j)]=add(hand0,v(x,s*sinf(base),-s*cosf(base)));u[id(i,j)]=v(0,0,0);w[id(i,j)]=1/m;}
  // row j=NY-1 is the near (lower) edge, j=0 the top of the letter
  int steps=(int)(T/dt),fr=0; V grip[3][3]; float maxy=0; float settle=-1; float side=0;
  for(int st=0;st<steps;st++){ float t=st*dt; int held=t<T0;
    for(int k=0;k<N;k++)f[k]=v(0,-m*g,0);
    // bending along both ways; two soft folds across the page remember the envelope
    for(int j=0;j<NY;j++)for(int i=1;i<NX-1;i++){V d=add(sub(p[id(i-1,j)],mul(p[id(i,j)],2)),p[id(i+1,j)]);V F=mul(d,kx);f[id(i-1,j)]=sub(f[id(i-1,j)],F);f[id(i+1,j)]=sub(f[id(i+1,j)],F);f[id(i,j)]=add(f[id(i,j)],mul(F,2));}
    for(int j=1;j<NY-1;j++){int fold=(j==7||j==14);float K=fold?ky*.45f:ky;for(int i=0;i<NX;i++){V a=p[id(i,j-1)],b=p[id(i,j)],e=p[id(i,j+1)];V d=add(sub(a,mul(b,2)),e);
      if(fold){int i0=i?i-1:0,i1=i<NX-1?i+1:i;V n=cross(sub(p[id(i1,j)],p[id(i0,j)]),sub(a,e));float L=len(n);if(L>1e-9f)d=sub(d,mul(n,(j==7?-.0026f:.0030f)/L));}
      V F=mul(d,K);f[id(i,j-1)]=sub(f[id(i,j-1)],F);f[id(i,j+1)]=sub(f[id(i,j+1)],F);f[id(i,j)]=add(f[id(i,j)],mul(F,2));}}
    for(int j=0;j<NY-1;j++)for(int i=0;i<NX-1;i++){V d=add(sub(p[id(i,j)],p[id(i+1,j)]),sub(p[id(i+1,j+1)],p[id(i,j+1)]));V F=mul(d,kt);f[id(i,j)]=sub(f[id(i,j)],F);f[id(i+1,j)]=add(f[id(i+1,j)],F);f[id(i+1,j+1)]=sub(f[id(i+1,j+1)],F);f[id(i,j+1)]=add(f[id(i,j+1)],F);}
    // air
    for(int j=0;j<NY-1;j++)for(int i=0;i<NX-1;i++)for(int k=0;k<2;k++){int a=id(i,j),b=k?id(i+1,j+1):id(i+1,j),e=k?id(i,j+1):id(i+1,j+1);V n=cross(sub(p[b],p[a]),sub(p[e],p[a]));float L=len(n);if(L<1e-9f)continue;n=mul(n,1/L);float ar=L*.5f;V cc=mul(add(add(p[a],p[b]),p[e]),1/3.f),vel=mul(add(add(u[a],u[b]),u[e]),1/3.f);
      // warm air rises over the fire and draws in along the hearth
      float dx=cc.x-.02f,dz=cc.z+3.66f,up=.85f*expf(-(dx*dx)/(.09f)-(dz*dz)/(.022f)),in=-.18f*expf(-(cc.y-.25f)*(cc.y-.25f)/.05f-(cc.z+3.3f)*(cc.z+3.3f)/.06f);
      V r=sub(v(.03f*sinf(t*3.1f+cc.y*9),up,in),vel);float s=len(r);float vn=dot(r,n);V F=add(mul(n,.5f*1.2f*ar*1.9f*vn*(fabsf(vn)*.55f+s*.45f)),mul(sub(r,mul(n,vn)),.5f*1.2f*ar*.04f*s));F=mul(F,1/3.f);f[a]=add(f[a],F);f[b]=add(f[b],F);f[e]=add(f[e],F);}
    // a light hand on its fall: towards lying across the front log, its upper part to the flames, its foot to her
    { float gk=sm(t,T0+.12f,T0+.85f)*(1-sm(t,T0+2.3f,T0+3.0f)); if(!held&&gk>0)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){int k=id(i,j);
        float x=(i-7)*hx-.02f,sx=(x+.45f)/.9f,cy=.385f+(.265f-.385f)*sx,cz=-3.6385f+.171f*sx,R=.071f,d=(j-8.6f)*hy; V T; float a1=.86f,a2=.62f;
        if(d>0){float a=d/R;if(a<a1)T=v(x,cy+R*cosf(a),cz+R*sinf(a));else T=v(x,cy+R*cosf(a1)-(d-a1*R)*sinf(a1),cz+R*sinf(a1)+(d-a1*R)*cosf(a1));}
        else{float a=-d/R;if(a<a2)T=v(x,cy+R*cosf(a),cz-R*sinf(a));else T=v(x,cy+R*cosf(a2)-(-d-a2*R)*sinf(a2),cz-R*sinf(a2)-(-d-a2*R)*cosf(a2));}
        V e=sub(T,p[k]);float L=len(e),lim=GA; V acc=mul(e,L>1e-6f?fminf(lim,L*38.f)/L:0); f[k]=add(f[k],mul(acc,gk*m)); f[k]=sub(f[k],mul(u[k],gk*m*1.6f)); } }
    static int spun=0; if(!held&&!spun){spun=1;V ce=v(0,0,0);for(int k=0;k<N;k++)ce=add(ce,mul(p[k],1.f/N));for(int k=0;k<N;k++)u[k]=add(u[k],cross(v(spin,0,0),sub(p[k],ce)));}
    for(int k=0;k<N;k++){u[k]=mul(add(u[k],mul(f[k],dt/m)),1-.55f*dt);q[k]=p[k];p[k]=add(p[k],mul(u[k],dt));}
    // the hand
    float back=.035f*sm(t,T0-.75f,T0-.32f),fwd=sm(t,T0-.32f,T0+.02f); V hp=hand0; hp.y+=.004f*sinf(t*1.7f)-.010f*sm(t,T0-.75f,T0-.32f)+vy*.16f*powf((t>T0-.32f?(t-T0+.32f)/.32f:0),2); hp.z+=back-(t>T0-.32f?vz*.5f*.32f*powf((t-T0+.32f)/.32f,2):0); (void)fwd;
    float tilt=base+.05f*sinf(t*1.1f)+.16f*sm(t,T0-.75f,T0-.32f)-(.16f+base-pitch)*sm(t,T0-.36f,T0-.04f);
    if(held)for(int a=-1;a<=1;a++)for(int j=0;j<3;j++){int k=id(gi+a,NY-1-j);float s=j*hy,x=a*hx*.985f;V tg=add(hp,v(x,s*sinf(tilt)+ (a?.0030f:-.0016f)*cosf(tilt),-s*cosf(tilt)+(a?.0030f:-.0016f)*sinf(tilt)));p[k]=tg;w[k]=0;}
    else for(int k=0;k<N;k++)w[k]=1/m;
    // keeps its length: along, across, and corner to corner
    for(int it=0;it<3;it++){
      #define CON(a,b,L0,K) {V d=sub(p[b],p[a]);float L=len(d),ww=w[a]+w[b];if(ww>0){float s=(L-L0)/L*K/ww;p[a]=add(p[a],mul(d,s*w[a]));p[b]=sub(p[b],mul(d,s*w[b]));}}
      for(int j=0;j<NY;j++)for(int i=0;i<NX-1;i++)CON(id(i,j),id(i+1,j),hx,1.f)
      for(int j=0;j<NY-1;j++)for(int i=0;i<NX;i++)CON(id(i,j),id(i,j+1),hy,1.f)
      float hd=sqrtf(hx*hx+hy*hy);for(int j=0;j<NY-1;j++)for(int i=0;i<NX-1;i++){CON(id(i,j),id(i+1,j+1),hd,.8f) CON(id(i+1,j),id(i,j+1),hd,.8f)}
    }
    for(int k=0;k<N;k++){ if(w[k]==0){u[k]=v(0,0,0);continue;} V n=v(0,1,0); float pen=0,mu=.55f;
      if(p[k].y<.076f){pen=.076f-p[k].y;p[k].y=.076f;}
      for(int b=0;b<3;b++){V ab=sub(caps[b].b,caps[b].a),ap=sub(p[k],caps[b].a);float s=dot(ap,ab)/dot(ab,ab);s=s<0?0:s>1?1:s;V d=sub(p[k],add(caps[b].a,mul(ab,s)));float L=len(d);if(L<caps[b].r+.003f){n=mul(d,1/L);float pe=caps[b].r+.003f-L;p[k]=add(p[k],mul(n,pe));pen+=pe;mu=.8f;}}
      if(pen>0){V d=sub(p[k],q[k]);V tn=sub(d,mul(n,dot(d,n)));float L=len(tn),lim=mu*pen+2e-7f;p[k]=sub(p[k],L<=lim?tn:mul(tn,lim/L));}
      u[k]=mul(sub(p[k],q[k]),1/dt); if(pen>0){float vn=dot(u[k],n);if(vn>.02f)u[k]=sub(u[k],mul(n,vn*.8f));} }
    if(held)for(int a=-1;a<=1;a++)for(int j=0;j<3;j++){int k=id(gi+a,NY-1-j);u[k]=mul(sub(p[k],q[k]),1/dt);}
    // a little inner friction, so it does not ring
    for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){V s=v(0,0,0);int n=0;if(i){s=add(s,u[id(i-1,j)]);n++;}if(i<NX-1){s=add(s,u[id(i+1,j)]);n++;}if(j){s=add(s,u[id(i,j-1)]);n++;}if(j<NY-1){s=add(s,u[id(i,j+1)]);n++;}if(w[id(i,j)]>0)u[id(i,j)]=add(u[id(i,j)],mul(sub(mul(s,1.f/n),u[id(i,j)]),.02f));}
    if(argc_<=10&&!held&&st%2000==0&&t>T0+.7f){V n=v(0,0,0);float yy=0;for(int j=0;j<NY-1;j+=2)for(int i=0;i<NX-1;i+=2){n=add(n,cross(sub(p[id(i,j+1)],p[id(i,j)]),sub(p[id(i+1,j)],p[id(i,j)])));}for(int k=0;k<N;k++)yy+=p[k].y/N;n=mul(n,1/len(n));if(n.y<-.2f||yy<.10f||settle>0)break;}
    if((int)(t*30)>=fr){ if(o)fwrite(p,sizeof(V),N,o); fr++; float k=0;for(int a=0;a<N;a++)k+=len(u[a]);k/=N; if(!held&&settle<0&&k<.02f&&t>T0+.5f)settle=t-T0; if(!held&&k>=.05f)settle=-1; }
  }
  V C=v(0,0,0),nn=v(0,0,0);for(int k=0;k<N;k++)C=add(C,mul(p[k],1.f/N));for(int j=0;j<NY-1;j++)for(int i=0;i<NX-1;i++)nn=add(nn,cross(sub(p[id(i,j+1)],p[id(i,j)]),sub(p[id(i+1,j)],p[id(i,j)])));nn=mul(nn,1/len(nn));
  V top=v(0,0,0),bot=v(0,0,0);for(int i=0;i<NX;i++){top=add(top,mul(p[id(i,0)],1.f/NX));bot=add(bot,mul(p[id(i,NY-1)],1.f/NX));} V L=p[id(0,10)],R=p[id(14,10)];
  printf("%.2f %.2f %.2f %.2f %s C %.3f %.3f %.3f n %.2f %.2f %.2f top %.2f %.2f bot %.2f %.2f yaw %.2f settle %.2f frames %d hand %s %s\n",vz,vy,pitch,spin,A[6],C.x,C.y,C.z,nn.x,nn.y,nn.z,top.y,top.z,bot.y,bot.z,atan2f(R.z-L.z,R.x-L.x),settle,fr,A[8],A[9]);
  if(o)fclose(o);return 0;}
