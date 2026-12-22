import numpy as np,wave,subprocess
DUR,SHOT1,SHOT2=13.,3.0,9.0
sr=48000;A=np.zeros(int(DUR*sr)+2*sr);nr=np.random.default_rng(1)
def add(t,x):i=int(min(t,DUR+1)*sr);A[i:i+len(x)]+=x
T=lambda d:np.arange(int(d*sr))/sr
for a,v in((SHOT1,.42),(SHOT2,.6)):
    u=T(.4);add(a,v*nr.normal(0,.6,len(u))*np.exp(-u*30)+v*.6*np.sin(2*np.pi*(70*u+5*(1-np.exp(-u*25))))*np.exp(-u*13))
    for _ in range(90 if a==SHOT1 else 220):u=T(.02);add(a+.25+nr.gamma(2,.55),.02*nr.uniform(.2,1)*nr.normal(0,1,len(u))*np.exp(-u*260))
A=np.clip(A[:int(DUR*sr)]+nr.normal(0,.0012,int(DUR*sr)),-.95,.95);w=wave.open('foley.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((A*32767).astype('<i2').tobytes());w.close()
subprocess.run('ffmpeg -v error -y -i mudo3.mp4 -i foley.wav -c:v copy -c:a aac -b:a 192k -ac 2 -shortest -movflags +faststart boomclap_v3.mp4',shell=True,check=True)
