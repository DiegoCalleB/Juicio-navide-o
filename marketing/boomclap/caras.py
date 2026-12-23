# caras.py: caras intermedias entre las cuatro expresiones (en coordenadas 1080x1920)
import cv2,numpy as np
S=1080/1152;L=cv2.imread('lamina.png')
o=cv2.imread('boomclap_fotograma_inicial.png');im=cv2.resize(o,(1080,1920),interpolation=cv2.INTER_AREA)
X,Y,D=[int(round(v*S)) for v in(250,640,480)]
P=[cv2.resize(L[i//2*512:i//2*512+512,i%2*512:i%2*512+512],(D,D),interpolation=cv2.INTER_AREA).astype(np.float32) for i in range(4)]
b=im[Y:Y+D,X:X+D].astype(np.float32)
# mascara de cara y barba alta
yy,xx=np.mgrid[0:D,0:D]/D*512.
m=(((xx-262)/62)**2+((yy-268)/92)**2<1).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),11)[...,None]
C=[]
for p in P:
    lo=cv2.GaussianBlur(b,(0,0),30)-cv2.GaussianBlur(p,(0,0),30);C.append(np.clip(b*(1-m)+(p+lo*.6)*m,0,255))
g=lambda a:cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_BGR2GRAY)
def flow(a,b):
    d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(0);return cv2.GaussianBlur(d.calc(g(a),g(b),None),(0,0),2.5)
gy,gx=np.mgrid[0:D,0:D].astype(np.float32);W=lambda a,f,k:cv2.remap(a,(gx-f[...,0]*k).astype(np.float32),(gy-f[...,1]*k).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
N=8;R={}
for i,j in((0,1),(1,2),(1,3),(2,3),(0,3)):
    f,h=flow(C[i],C[j]),flow(C[j],C[i])
    R[f'{i}{j}']=np.array([np.clip(W(C[i],f,u)*(1-w)+W(C[j],h,1-u)*w,0,255) for u in np.linspace(0,1,N+1) for w in[np.clip((u-.25)/.5,0,1)]]).astype(np.uint8)
np.savez('caras.npz',X=X,Y=Y,D=D,**R)
q=lambda a:a[120:330,110:300]
cv2.imwrite('z.png',np.vstack([np.hstack([q(R[k][n]) for n in(0,2,3,4,5,6,8)]) for k in R]))
