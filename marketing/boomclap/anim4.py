import cv2,numpy as np,subprocess,wave,sys
Q=1.5;W0,H0=720,1280;W,H=1080,1920;FPS=30;DUR=13.;N=int(DUR*FPS);BOOM1,SHOT1,SHOT2=3.5,3.0,9.0
rng=np.random.default_rng(4);Z=np.load('capas.npz');ex0=lambda m:cv2.GaussianBlur(cv2.resize(m.astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC),(0,0),1.3).clip(0,1)
im=cv2.resize(cv2.imread('boomclap_fotograma_inicial.png'),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
king=Z['king'];elf=Z['elf'];gold=Z['gold'];ka,ea,ga=map(ex0,(king,elf,gold))
hole=cv2.GaussianBlur(cv2.resize(cv2.dilate(king|elf|gold,np.ones((17,17),np.uint8)).astype(np.float32),(W,H)),(0,0),3).clip(0,1)[...,None]
bg=im*(1-hole)+cv2.resize(cv2.imread('bg3.png'),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32)*hole
tube=np.zeros((H,W),np.uint8);cv2.fillPoly(tube,[(np.array([(467,644),(480,639),(496,642),(526,757),(510,764),(498,772)])*Q).astype(np.int32)],1);ta=cv2.GaussianBlur((tube*(ea>.5)).astype(np.float32),(0,0),1)[...,None]
g=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),5)*.8+g*.2
gi=im*(1-ta)+np.clip(np.stack([45*(.35+g/190),150*(.35+g/190),205*(.35+g/190)],-1),0,255)*ta
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)/Q
ss=lambda t,a,b:(lambda u:u*u*(3-2*u))(np.clip((t-a)/(b-a),0,1))
G=lambda x,y,cx,cy,sx,sy:np.exp(-((x-cx)**2/(2*sx*sx)+(y-cy)**2/(2*sy*sy)))
sing=lambda t:(.5+.5*np.sin(2*np.pi*t*2.18))*(.55+.45*np.sin(2*np.pi*t*.73+1))
def state(t):
    s=dict(dx=3.2*np.sin(2*np.pi*t*.545)-1.5,dy=1.6*abs(np.sin(2*np.pi*t*1.09)),m=2.6*sing(t),lid=0.,brow=0.,hx=3*np.sin(2*np.pi*t*.545+.6),hy=-6*np.sin(2*np.pi*t*.545+.3),reach=0.,sq=0.)
    for b in(1.4,4.7,6.4,8.1,11.9):s['lid']=max(s['lid'],1-min(abs(t-b)/.085,1))
    j=t-SHOT1-.07
    if j>0:
        e=np.sin(min(j*15,np.pi/2));s['dx']-=16*e*np.exp(-j*3)*np.cos(j*7);s['dy']-=9*e*np.exp(-j*4);s['brow']=e*np.exp(-max(j-.5,0)*2.5);s['hy']-=16*e*np.exp(-j*3.2);s['m']=s['m']*(1-np.exp(-j*2.5))+3.6*e*np.exp(-j*3.5);s['lid']=max(s['lid'],.95*(1-min(abs(j-.09)/.09,1)))
    j=t-SHOT2-.08
    if j>0:
        l=ss(j,.35,.7)*(1-ss(j,2.0,2.5));s['dx']+=8*ss(j,0,.3)*(1-ss(j,1.9,2.4))+l*2.5*np.sin(2*np.pi*j*2.1);s['dy']+=l*3.4*np.sin(2*np.pi*j*4.2);s['m']=s['m']*(1-l)+l*(3.8+1.2*np.sin(2*np.pi*j*4.2));s['sq']=l*.62;s['brow']=max(s['brow'],np.exp(-j*2.5));s['hy']+=l*4*np.sin(2*np.pi*j*4.2)
    r=ss(t,11.25,11.85);s['reach']=r;s['hx']*=1-r;s['hy']=s['hy']*(1-r);s['dx']-=9*r
    for a in(12.05,12.45):s['dy']+=5.5*np.sin(np.pi*np.clip((t-a)/.36,0,1))
    s['m']*=1-.7*r
    return s
def disp(x,y,s):
    k=np.clip((890-y)/430,0,1.15)**1.6;dx=s['dx']*k;dy=s['dy']*k
    # mandibula y barba: abre bajo los labios y se disipa hacia abajo
    j=np.clip((y-574)/4,0,1)*np.exp(-np.clip(y-578,0,None)/42)*np.exp(-((x-296)/30)**2);dy=dy+s['m']*j
    dy=dy+max(s['lid'],s['sq'])*5.2*(G(x,y,311,540,7,3.6)+.8*G(x,y,288,540,4,3.6))-s['brow']*3.2*G(x,y,305,529,20,6)-s['sq']*1.8*G(x,y,306,556,16,6)
    h=G(x,y,308,708,40,44);h2=G(x,y,285,705,62,50);dx=dx+s['hx']*h-26*s['reach']*h2;dy=dy+s['hy']*h-7*s['reach']*h2
    return dx,dy
OUT,IN=4.6,5.8
def elfpose(t):
    x=y=0;s=1+.012*np.sin(2*np.pi*t*2.18);b=2.5*np.sin(2*np.pi*t*1.09)
    if t<SHOT1:s-=.05*ss(t,SHOT1-.4,SHOT1-.05)
    else:j=t-SHOT1;s+=.07*np.exp(-j*5)*np.cos(j*16);b+=9*np.exp(-j*4)*np.cos(j*9)
    if 3.6<t<OUT:s+=.02*np.sin(2*np.pi*(t-3.6)*5);b+=3*np.sin(2*np.pi*(t-3.6)*5)
    if OUT<t<IN+.6:
        hop=lambda u,n:((np.floor(u*n)+ss(u*n%1,0,.85))/n,abs(np.sin(np.pi*np.clip((u*n%1)/.85,0,1))))
        if t<OUT+.6:h,k=hop(min((t-OUT)/.6,.9999),2);x=310*h
        elif t<IN:h,k=1,0;x=310
        else:h,k=hop(min((t-IN)/.6,.9999),2);x=310*(1-h)
        y=-44*k;s+=.06*k-.05*(1-k);b+=(14 if t<IN else -14)*k
    if t<SHOT2:s-=.06*ss(t,SHOT2-.6,SHOT2-.04);b-=5*ss(t,SHOT2-.6,SHOT2-.04)
    else:
        j=t-SHOT2;s+=.08*np.exp(-j*4)*np.cos(j*14);b+=11*np.exp(-j*4)*np.cos(j*9)
        if .6<j<3.2:y-=20*abs(np.sin((j-.6)*np.pi/2.6*6))
    return x,y,s,b
class P:pass
parts=[]
RB=[(60,60,225),(60,190,250),(80,190,70),(215,140,50),(190,70,200),(235,235,235),(150,100,245)];GD=[(70,205,255),(45,165,235),(140,230,255),(30,130,200)]
def burst(t0,n,cols,pw):
    for i in range(n):
        p=P();p.t0=t0+rng.uniform(0,.05);a=np.radians(rng.normal(-108,15));v=rng.uniform(.35,1)*pw;p.v=np.array([np.cos(a)*v,np.sin(a)*v]);p.x=np.array([481.,645.])+rng.normal(0,4,2);p.d=rng.uniform(.75,1.2);p.k=rng.uniform(2.2,3.6);p.c=cols[rng.integers(len(cols))];p.w,p.h=rng.uniform(2.6,4.8),rng.uniform(6,11);p.ph=rng.uniform(0,6.3,3);p.om=rng.uniform(4,11);p.vt=rng.uniform(230,390);p.floor=rng.uniform(1010,1262);p.front=rng.random()<.75;p.state=0;p.drop=rng.uniform(5,330);p.long=rng.random()<.1;parts.append(p)
burst(SHOT1,240,RB,1900);burst(SHOT2,1050,GD,2500)
top=np.where(king.any(0),king.argmax(0),9999)
def step(p,t,dt):
    if t<p.t0 or p.state:return
    p.v-=p.v*p.k*dt;p.v[1]+=p.vt*p.k*dt;p.x=p.x+p.v*dt+np.array([np.sin(t*p.om*.6+p.ph[0])*38*dt,0]);x,y=p.x;xi=int(x)
    if p.v[1]>0 and p.front and 0<=xi<W0 and y>top[xi] and y<H0 and king[int(y),xi]:
        lim=p.drop if y<880 else p.drop*2
        
        if y-top[xi]>lim:
            if ((x-300)/50)**2+((y-535)/62)**2<1:p.drop+=60+rng.exponential(130)
            else:p.state=2;p.a=rng.uniform(0,3.14);return
    if y>p.floor:p.state=1;p.x[1]=p.floor;p.a=rng.uniform(0,3.14)
def quad(cx,cy,a,w,h,sq=1.):
    c,s=np.cos(a),np.sin(a);q=np.array([[-w,-h],[w,-h],[w,h],[-w,h]])*.5@np.array([[c,s],[-s,c]]);q[:,1]*=sq;return q+[cx,cy]
fx=lambda q:np.round(q*Q*16).astype(np.int32)
def draw(img,p,t,s):
    if t<p.t0:return
    x,y=p.x
    if p.state==2:dx,dy=disp(x,y,s);x+=dx;y+=dy
    if not(-20<y<H0 and -20<x<W0+20):return
    if p.state==0:
        f=np.cos(t*p.om+p.ph[1]);q=quad(x,y,p.ph[2]+t*p.om*.35,max(p.w*abs(f),1)*p.d,p.h*p.d*(2.2 if p.long else 1));lum=.45+.55*abs(np.cos(t*p.om+p.ph[1]+.6))
        if np.hypot(*p.v)>600:e=p.v/FPS*.22;q=(q-[x,y])*.7+[x,y];q=cv2.convexHull(np.vstack([q-e,q]).astype(np.float32))[:,0]
    elif p.state==1:q=quad(x,y,p.a,p.w,p.h,.45);lum=.55
    else:
        q=quad(x,y,p.a,p.w,p.h);lum=.92+.2*np.sin(p.ph[0])
        if not p.long:cv2.fillConvexPoly(img,fx(q+[.5,.8]),(18,14,20),cv2.LINE_AA,4)
    lum*=.62+.3*np.clip((y-150)/500,0,1)
    if p.long and p.state==2:
        u=np.linspace(0,1,18);c=np.stack([x+np.sin(u*9+p.ph[0])*5,y+u*(26+16*np.sin(p.ph[1]))],1);cv2.polylines(img,[fx(c+[1,1.4])],False,(18,14,20),2,cv2.LINE_AA,4);cv2.polylines(img,[fx(c)],False,[min(v*lum,255) for v in p.c],2,cv2.LINE_AA,4);return
    cv2.fillConvexPoly(img,fx(q),[float(v*lum) for v in p.c],cv2.LINE_AA,4)
over=lambda b,f,a:b+(f-b)*a[...,None]
ff=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r 30 -i - -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p mudo4.mp4'.split(),stdin=subprocess.PIPE)
nz=[cv2.GaussianBlur(rng.normal(0,3.2,(H,W)).astype(np.float32),(0,0),.7)[...,None] for _ in range(5)]
rm=lambda a,mx,my,**k:cv2.remap(a,mx,my,cv2.INTER_LINEAR,**k)
for n in range(N):
    t=n/FPS;s=state(t)
    for k in(0,1):
        for p in parts:step(p,t+k/60,1/60)
    f=over(bg,im,ga) if t<OUT+.3 else bg.copy()
    back=lambda p:not p.front or(p.state==1 and p.floor<1090)
    ex,ey,es,eb=elfpose(t);sh=np.zeros((H//4,W//4),np.float32);z=Q/4;o=.6*(1+ey/30)
    for cx,cy,r in((520,1048,36),(646,1050,32),(585,1050,70)):cv2.ellipse(sh,(int((cx+ex)*z),int(cy*z)),(int(r*z),int(8*z)),0,0,360,o,-1)
    f*=1-cv2.resize(cv2.GaussianBlur(sh,(0,0),3),(W,H))[...,None]
    f=np.ascontiguousarray(f)
    for p in parts:
        if p.state!=2 and back(p):draw(f,p,t,s)
    v=(yy-1062-ey)/es+1062;ux=xx-ex-eb*np.clip((1000-v)/360,0,1.1)**1.5;ux=(2*590-ux) if OUT<=t<OUT+.6 else ux;mx,my=(ux*Q).astype(np.float32),(v*Q).astype(np.float32)
    f=over(f,rm(gi if t>OUT+.65 else im,mx,my,borderMode=cv2.BORDER_REPLICATE),rm(ea,mx,my))
    dx,dy=disp(xx,yy,s);mx,my=((xx-dx)*Q).astype(np.float32),((yy-dy)*Q).astype(np.float32)
    f=np.ascontiguousarray(over(f,rm(im,mx,my,borderMode=cv2.BORDER_REPLICATE),rm(ka,mx,my)))
    for p in parts:
        if p.state==2 or not back(p):draw(f,p,t,s)
    for a in(SHOT1,SHOT2):
        j=t-a
        if 0<=j<.12:f+=(G(xx,yy,478,610,70,70)*150*(1-j/.12))[...,None]*np.array([.6,.85,1.],np.float32)
    a=1.02;sx=2.2*np.sin(t*1.3)+1.3*np.sin(t*2.9+1);sy=2*np.sin(t*1.7+2)+sum(6*np.exp(-(t-b)*7)*np.sin((t-b)*40) for b in(SHOT1,SHOT2) if t>b)
    f=cv2.warpAffine(f,np.float32([[a,0,(1-a)*W/2+sx*Q],[0,a,(1-a)*H/2+sy*Q]]),(W,H))+nz[n%5]
    ff.stdin.write(np.clip(f,0,255).astype(np.uint8).tobytes())
ff.stdin.close();ff.wait()
import os;os.system('ffmpeg -v error -y -i mudo4.mp4 -i foley.wav -c:v copy -c:a aac -b:a 192k -ac 2 -shortest -movflags +faststart boomclap_v4.mp4')
