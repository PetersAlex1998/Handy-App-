import glob,os,json,numpy as np
from PIL import Image
from tone import tone
S=lambda i,w,h:i.convert('RGBa').resize((w,h),Image.LANCZOS).convert('RGBA')
for f in glob.glob('bd/t-*.png'):
    n={'Brust':'brust','Rücken':'ruecken','Beine':'beine','Gesäß':'gesaess','Schultern':'schultern','Arme':'arme','Core':'core'}[os.path.basename(f)[2:-4]];S(tone(Image.open(f)),560,440).save(f'out/body/t-{n}.webp',quality=80,method=6)
L={}
for v in 'fb':
    B=Image.open(f'bd/{v}-base.png').convert('RGBA');b=np.asarray(B).astype(int);S(tone(B),440,950).save(f'out/body/{v}.webp',quality=82,method=6);L[v]=[]
    for f in sorted(glob.glob(f'bd/{v}-*.png')):
        k=os.path.basename(f)[2:-4]
        if k=='base':continue
        a=np.asarray(Image.open(f).convert('RGBA')).astype(int);d=np.abs(a-b).max(2);m=np.clip(d/18,0,1)
        if (m>.5).sum()<1500: continue
        o=np.asarray(tone(Image.open(f))).astype(int).copy();o[...,3]=(o[...,3]*m);S(Image.fromarray(o.astype('u1')),440,950).save(f'out/body/{v}-{k}.webp',quality=78,method=6);L[v].append(k)
print(L)
