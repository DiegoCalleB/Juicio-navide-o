# poses.py: recorta las poses nuevas y prepara las transiciones del cuerpo
import cv2,numpy as np
W,H=1080,1920;Z=np.load('capas.npz');rs=lambda a:cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA)
o=cv2.imread('boomclap_fotograma_inicial.png')
def carga(n,A):return rs(cv2.warpAffine(cv2.imread(n),np.float32(A),(1152,2048),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE))
P0=rs(o);PS=carga('respingo.png',[[1.001,0,.246],[0,1.001,.936]]);PH=carga('manos.png',[[1,0,.416],[0,1,.829]])
up=lambda m:(cv2.resize(m.astype(np.float32),(W,H))>.5).astype(np.uint8);K0,E0=up(Z['king']),up(Z['elf'])
k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
trip=np.zeros((H,W),np.uint8);trip[:,:78]=1
def mask(P,M0,x0,x1,y0,y1):
    d=cv2.GaussianBlur(np.abs(P.astype(np.float32)-P0).max(2),(0,0),1.2);ch=(d>13).astype(np.uint8);ch[:y0]=0;ch[y1:]=0;ch[:,:x0]=0;ch[:,x1:]=0
    ch[1330:]=0;ch=cv2.morphologyEx(ch,cv2.MORPH_OPEN,k(5));r=cv2.morphologyEx(cv2.dilate(ch,k(5))|M0,cv2.MORPH_CLOSE,k(15))
    n,l,s,_=cv2.connectedComponentsWithStats(r);r=(l==1+s[1:,4].argmax()).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(1-r)
    for i in range(1,n):
        if s[i,4]<9000:r[l==i]=1
    return r
KS=mask(PS,K0,76,690,650,1780);KH=mask(PH,K0,76,690,650,1780)
tb=np.zeros((H,W),np.uint8);cv2.fillPoly(tb,[(np.array([(747,1032),(766,1021),(790,1023),(862,1335),(850,1346),(824,1350)])*W/1152).astype(np.int32)],1)
EG=cv2.morphologyEx(E0|tb,cv2.MORPH_CLOSE,k(5))
np.savez('poses.npz',P0=P0,PS=PS,PH=PH,K0=K0,KS=KS,KH=KH,E0=E0,EG=EG)
v=[]
for P,M in((PS,KS|EG),(PH,KH)):
    c=P.copy();c[M==0]=(0,170,0);v.append(c)
cv2.imwrite('z.png',cv2.resize(np.hstack(v)[640:1800],None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA))
