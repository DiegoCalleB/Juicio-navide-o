import cv2,numpy as np
o=cv2.resize(cv2.imread('boomclap_fotograma_inicial.png'),(720,1280),interpolation=cv2.INTER_AREA);b=cv2.imread('bg2.png');Z=np.load('capas.npz')
P=60
# suelo: tablas de mas abajo, comprimidas por la perspectiva
fl=o[1150:1278,585:720];fl=np.hstack([fl,fl[:,::-1],fl,fl[:,::-1]])[:,-420:];g=cv2.GaussianBlur(fl.astype(np.float32),(0,0),22);fl=np.clip(fl-g+g.mean((0,1)),0,255).astype(np.uint8);fl=cv2.resize(fl,(420,112),interpolation=cv2.INTER_AREA);fl=np.vstack([fl[::-1],fl])[-215:]
src=b.copy();src[908:908+215,300:720]=fl
src[640:912,452:720]=b[640:912,452:720]
m=np.zeros((1280,720),np.uint8);cv2.fillPoly(m,[np.array([(452,940),(470,925),(719,925),(719,1116),(545,1116),(470,1075),(452,1060)])],255)
m[cv2.dilate(Z['king'],np.ones((5,5),np.uint8))>0]=0
stool=np.zeros_like(m);cv2.fillPoly(stool,[np.array([(330,900),(446,900),(448,1116),(330,1116)])],255);m[stool>0]=0
pad=lambda a:cv2.copyMakeBorder(a,0,0,0,P,cv2.BORDER_REFLECT_101)
M=cv2.copyMakeBorder(m,0,0,0,P,cv2.BORDER_REPLICATE);M[:,-4:]=0
x,y,w,h=cv2.boundingRect(M);r=cv2.seamlessClone(pad(src),pad(b),M,(x+w//2,y+h//2),cv2.NORMAL_CLONE)[:,:720]
# pared: suaviza la trama repetida con las vetas verticales reales
wall=cv2.dilate(Z['elf'],np.ones((15,15),np.uint8));wall[908:]=0
st=o[640:905,452:470].astype(np.float32);base=cv2.GaussianBlur(r.astype(np.float32),(0,0),9)
rng=np.random.default_rng(2);n=cv2.GaussianBlur(rng.normal(0,1,(1280,720)).astype(np.float32),(0,0),sigmaX=1.1,sigmaY=40);n2=cv2.GaussianBlur(rng.normal(0,1,(1280,720)).astype(np.float32),(0,0),sigmaX=7,sigmaY=120);n=n/n.std()*1.1+n2/n2.std()*2.4+rng.normal(0,1.2,n.shape).astype(np.float32)
A=cv2.GaussianBlur(wall.astype(np.float32),(0,0),3)[...,None];r=np.clip(r*(1-A)+(base+n[...,None])*A,0,255).astype(np.uint8)
cv2.imwrite('bg3.png',r);cv2.imwrite('z.png',np.hstack([o,b,r])[560:1280])
