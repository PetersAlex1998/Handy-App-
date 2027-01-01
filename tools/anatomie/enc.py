import glob,os,sys,numpy as np
from PIL import Image
from tone import tone
from concurrent.futures import ProcessPoolExecutor
W,H=560,420
y,x=np.mgrid[0:H,0:W];t=np.clip(np.hypot((x/W-.5)/.72,(y/H-.42)/.8),0,1)[...,None]
BG=Image.fromarray(((1-t)*np.array([0xFC,0xF4,0xE7])+t*np.array([0xEE,0xDF,0xC9])).astype('u1')).convert('RGBA')
S=lambda f:tone(Image.open(f)).convert('RGBa').resize((W,H),Image.LANCZOS).convert('RGBA')
RUND={'bike':90,'swim':150,'cross':105}      # laufen im Kreis statt hin und zurück
def one(i):
    fs=sorted(glob.glob(f'fr/{i}-?.png'));im=[Image.alpha_composite(BG,S(f)).convert('RGB') for f in fs];im[{'swim':3,'cross':6,'rower':2}.get(i,-1)].resize((280,210),Image.LANCZOS).save(f'out/th/{i}.webp',quality=78,method=6)
    if len(im)==1: im[0].save(f'out/ex/{i}.webp',quality=80,method=6)
    elif i in RUND: im[0].save(f'out/ex/{i}.webp',save_all=True,append_images=im[1:],duration=RUND[i],loop=0,quality=70,method=4,minimize_size=False,kmax=20)
    else:
        q=im+im[-2:0:-1];d=[75]*len(q);d[0]=650;d[len(im)-1]=450;q[0].save(f'out/ex/{i}.webp',save_all=True,append_images=q[1:],duration=d,loop=0,quality=70,method=4,minimize_size=False,kmax=20)
    return i,len(im),os.path.getsize(f'out/ex/{i}.webp')
if __name__=='__main__':
    ids=sorted({os.path.basename(f)[:-6] for f in glob.glob('fr/*.png')}&(set(sys.argv[1:]) or {os.path.basename(f)[:-6] for f in glob.glob('fr/*.png')}))
    with ProcessPoolExecutor(4) as p: r=list(p.map(one,ids))
    print(len(r),sum(a[2] for a in r)//1024,'KB',max(r,key=lambda a:a[2]))
    for n,i in(('dehnen','hipflexor-7'),('cardio','run-0')):
        m=Image.open(f'fr/{i}.png').convert('RGBA');a=np.asarray(m);b=Image.fromarray(np.where((a[...,3:]>250),a,a*np.array([1,1,1,1],'u1'))).getbbox();c=tone(m).crop((int(m.width*.14),0,int(m.width*.14)+840,840)) ;c.convert('RGBa').resize((440,440),Image.LANCZOS).convert('RGBA').save(f'out/body/t-{n}.webp',quality=80,method=6)
