import cv2,numpy as np
im=cv2.resize(cv2.imread('boomclap_fotograma_inicial.png'),(720,1280),interpolation=cv2.INTER_AREA)
S=.625
def gc(rect,fg,bg):
    m=np.full(im.shape[:2],cv2.GC_BGD,np.uint8);x0,y0,x1,y1=[int(v*S) for v in rect];m[y0:y1,x0:x1]=cv2.GC_PR_BGD
    for p in fg: cv2.fillPoly(m,[(np.array(p)*S).astype(np.int32)],cv2.GC_FGD)
    for p in bg: cv2.fillPoly(m,[(np.array(p)*S).astype(np.int32)],cv2.GC_BGD)
    a=np.zeros((1,65));b=a.copy();cv2.grabCut(im,m,None,a,b,7,cv2.GC_INIT_WITH_MASK)
    r=((m==1)|(m==3)).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(r);k=1+s[1:,4].argmax();r=(l==k).astype(np.uint8)
    r=cv2.morphologyEx(r,cv2.MORPH_CLOSE,np.ones((5,5)));inv=1-r;n,l,s,_=cv2.connectedComponentsWithStats(inv)
    for i in range(1,n):
        if s[i,4]<250:r[l==i]=1
    return r
king=gc((80,712,722,1880),[[(490,800),(620,840),(640,960),(560,1010),(660,1040),(690,1200),(680,1420),(560,1450),(560,1700),(630,1800),(400,1850),(230,1770),(120,1700),(200,1400),(330,1290),(340,1130),(400,1050),(420,930)]],
 [[(600,1490),(720,1450),(740,1880),(660,1880)],[(0,700),(75,700),(75,1900),(0,1900)]])
elf=gc((738,1012,1150,1705),[[(770,1050),(800,1040),(850,1210),(900,1180),(900,1130),(1050,1080),(1085,1080),(1100,1160),(1060,1190),(1070,1260),(1010,1310),(1010,1470),(950,1490),(850,1440),(860,1320),(800,1240)],[(810,1460),(850,1460),(860,1580),(840,1580)],[(1000,1500),(1035,1500),(1040,1570),(1015,1590)],[(790,1640),(870,1600),(880,1670),(800,1680)],[(1000,1640),(1060,1600),(1070,1670),(1010,1680)],[(752, 1030), (768, 1024), (790, 1026), (795, 1048), (834, 1211), (800, 1216), (771, 1104)]],
 [[(806, 1008), (960, 1008), (936, 1104), (906, 1128), (883, 1165), (872, 1197), (845, 1203), (822, 1120)], [(845, 1386), (890, 1370), (883, 1434), (845, 1440)], [(1048, 960), (1152, 960), (1152, 1046), (1048, 1046)],[(880,1525),(970,1530),(975,1690),(900,1690)]])
gold=np.zeros_like(king);cv2.fillPoly(gold,[(np.array([(872,1700),(1115,1672),(1132,1750),(900,1782),(872,1750)])*S).astype(np.int32)],1)
np.savez('capas.npz',im=im,king=king,elf=elf,gold=gold)
k=np.ones((9,9),np.uint8)
hk=cv2.dilate(king,k);he=cv2.dilate(elf,k)
bg=cv2.inpaint(im,he|gold,5,cv2.INPAINT_TELEA)

b=im.copy()
st=im[640:900,452:470];st=np.vstack([st,st[::-1][:35]]);t=np.hstack([st,st[:,::-1]]*8)[:,:280];b[640:935,440:720]=t
fl=im[1112:1262,440:720][::-1];fl=np.vstack([fl[:0:-1],fl])[-175:];b[935:1110,440:720]=(fl*.62).astype(np.uint8)
a=cv2.GaussianBlur((cv2.dilate(elf|gold,np.ones((13,13),np.uint8))*255).astype(np.float32),(0,0),3)[...,None]/255
kk=cv2.dilate(king,np.ones((3,3)))[...,None]
bg=(im*(1-a)+cv2.GaussianBlur(b,(0,0),.8)*a).astype(np.uint8)
cv2.imwrite('bg.png',bg)
# fondo tambien sin Melchor: relleno suave, solo se ve en 1-8 px de borde
bg2=cv2.inpaint(bg,cv2.dilate(king,np.ones((7,7),np.uint8)),3,cv2.INPAINT_TELEA);cv2.imwrite('bg2.png',bg2)
v=im.copy();v[king>0]=(v[king>0]*.5+np.array([255,0,255])*.5);v[elf>0]=(v[elf>0]*.5+np.array([0,255,0])*.5)
cv2.imwrite('capas.jpg',np.hstack([v,bg])[430:1200])
