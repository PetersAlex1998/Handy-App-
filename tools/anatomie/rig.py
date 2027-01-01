import json,re,numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
from prep import nm,cat,keys
C=json.load(open('cats.json'));P=np.fromfile('mp.bin','f4').reshape(-1,3);V=np.fromfile('mid.bin','u4');F=np.fromfile('mi.bin','u4').reshape(-1,3);ct=np.fromfile('mc.bin','u1')
B=['pelvis','lumbar','chest','neck','head']+[s+x for s in 'lr' for x in('clav','uarm','fore','hand','f1','f2','thigh','shin','foot','toe')]
def bone(n):
    l=n.lower();s='l' if l.endswith('.l') else 'r'
    for k,r in (('f2',r'(middle|distal) phal.*hand'),('f1',r'proximal phal.*hand'),('toe',r'phalanx.*foot'),('foot',r'metatarsal|calcan|cuboid|cuneiform|navicular|talus|sesamoid'),('hand',r'metacarp|capitate|hamate|lunate|pisiform|scaphoid|trapez|triquet'),('thigh','femur'),('shin','fibula|tibia|patella'),('clav','clavicle|scapula'),('uarm','humerus'),('fore','radius|ulna')):
        if re.search(k and r,l):
            if k in('f1','f2') and 'first finger' in l: k='hand'
            return s+k
    for k,r in (('pelvis','hip bone|sacrum|coccyx'),('lumbar',r'vertebra l'),('chest',r'vertebra t|rib|stern|xiph'),('neck',r'vertebra c|atlas|axis|hyoid|cricoid|thyroid|aryten|cornic')):
        if re.search(r,l): return k
    return 'head'
bo={i:bone(nm[i][1]) for i in cat if nm[i][0]=='skeletal'}
TR=('pelvis','lumbar','chest','neck','head')
pts={b:P[np.isin(V,[i for i in bo if bo[i]==b])] for b in B}
J={}
for s,sg in(('l',1),('r',-1)):
    def q(n): return P[V==next(i for i in nm if nm[i][1]==n+'.'+s and i in bo)]
    f=q('Femur');top=f[f[:,1]>f[:,1].max()-.07];J[s+'hip']=top[np.abs(top[:,0])<np.quantile(np.abs(top[:,0]),.3)].mean(0);J[s+'knee']=f[f[:,1]<f[:,1].min()+.045].mean(0)
    J[s+'ank']=q('Talus').mean(0);h=q('Humerus');t=h[h[:,1]>h[:,1].max()-.045];J[s+'sho']=t.mean(0);J[s+'elb']=h[h[:,1]<h[:,1].min()+.025].mean(0)
    J[s+'wri']=q('Lunate bone').mean(0);p=q('Proximal phalanx of third finger of hand');J[s+'mcp']=p[p[:,1]>p[:,1].max()-.01].mean(0);p=q('Middle phalanx of third finger of hand');J[s+'pip']=p[p[:,1]>p[:,1].max()-.008].mean(0)
    p=q('Proximal phalanx of second finger of foot');J[s+'mtp']=p[p[:,2]<p[:,2].min()+.012].mean(0);c=q('Clavicle');J[s+'sc']=c[np.abs(c[:,0])<np.abs(c[:,0]).min()+.02].mean(0)
J['l5']=P[V==next(i for i in nm if nm[i][1]=='Vertebra L4')].mean(0);J['t12']=P[V==next(i for i in nm if nm[i][1]=='Vertebra T12')].mean(0);J['c7']=P[V==next(i for i in nm if nm[i][1]=='Vertebra C7')].mean(0);J['c1']=P[V==next(i for i in nm if nm[i][1]=='Atlas (C1)')].mean(0)
json.dump({k:[float(x) for x in v] for k,v in J.items()},open('joints.json','w'));print({k:np.round(v,3).tolist() for k,v in J.items() if k[0]!='r'})
AL=dict(chest='T clav uarm',lats='T clav uarm',traps='T clav',rhomb='T clav uarm',lower='T',fdelt='clav uarm',sdelt='clav uarm',rdelt='clav uarm',biceps='clav uarm fore',triceps='clav uarm fore',fore='uarm fore hand f1 f2',abs='T',obl='T clav',hipf='T thigh shin',glute='T thigh',quads='T thigh shin',hams='T thigh shin',add='T thigh shin',calf='thigh shin foot',shin='shin foot toe')
NB=dict(T='T',clav='T clav uarm',uarm='clav uarm fore',fore='uarm fore hand',hand='fore hand f1',f1='hand f1 f2',f2='f1 f2',thigh='T thigh shin',shin='thigh shin foot',foot='shin foot toe',toe='foot toe')
trunk=np.vstack([pts[b] for b in TR]);tree={'T':cKDTree(trunk)};[tree.__setitem__(b,cKDTree(pts[b])) for b in B if b not in TR]
W=np.zeros((len(P),len(B)),'f4');ix={b:i for i,b in enumerate(B)}
ys=[J['l5'][1]-.05,J['l5'][1]+.02,J['t12'][1]-.02,J['t12'][1]+.05,J['c7'][1],J['c7'][1]+.05,J['c1'][1]-.02,J['c1'][1]+.02]
def split(y):
    o=np.zeros((len(y),5));o[:,0]=np.interp(y,ys[:2],[1,0]);a=np.interp(y,ys[2:4],[0,1]);n=np.interp(y,ys[4:6],[0,1]);h=np.interp(y,ys[6:],[0,1]);o[:,1]=(1-o[:,0])*(1-a);o[:,2]=a*(1-n);o[:,3]=n*(1-h);o[:,4]=h;return o
for m in np.unique(V):
    s=V==m;q=P[s];sy,n=nm[int(m)]
    if int(m) in bo:
        b=bo[int(m)]
        if 'Patella' in n: W[s,ix[b]]=.5;W[s,ix[b[0]+'thigh']]=.5
        elif b in TR and b!='head' : W[s,:5]=split(np.full(s.sum(),q[:,1].mean())) if 'ertebra' in n else np.eye(5)[ix[b]]
        else: W[s,ix[b]]=1
        continue
    sd=n[-1] if n.endswith(('.l','.r')) else ('l' if q[:,0].mean()>0 else 'r');k=C[ct[s][0]];al=AL.get(k)
    if not al:
        r=[x for x in NB];d=[tree[x if x=='T' else sd+x].query(q[::max(1,len(q)//200)])[0].mean() for x in r];al=NB[r[int(np.argmin(d))]]
    if re.search('iliotibial',n.lower()): al='T thigh shin'
    if 'flexor pollicis brevis' in n or 'pollicis' in n and k not in('fore',): al='hand'
    al=al.split();D=np.stack([tree[a if a=='T' else sd+a].query(q)[0] for a in al],1);w=1/(D+.006)**3;w/=w.sum(1,keepdims=True)
    for j,a in enumerate(al):
        if a=='T': W[s,:5]+=w[:,[j]]*split(q[:,1])
        else: W[s,ix[sd+a]]+=w[:,j]
# glätten über das Netz, Knochen bleiben starr
key=np.round(P*20000).astype('i8');_,inv=np.unique(np.c_[key,V],axis=0,return_inverse=True);inv=inv.ravel();n=inv.max()+1
U=np.zeros((n,len(B)),'f4');cnt=np.bincount(inv,minlength=n);[U.__setitem__((slice(None),j),np.bincount(inv,W[:,j],n)/cnt) for j in range(len(B))]
e=inv[np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]];A=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(n,n)).tocsr();A.data[:]=1;A=diags(1/np.maximum(1,np.asarray(A.sum(1)).ravel()))@A
isb=np.zeros(n,bool);isb[inv[np.isin(V,list(bo))]]=True
for _ in range(40):
    X=.4*U+.6*(A@U);X[isb]=U[isb];U=X.astype('f4')
W=U[inv];o=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,o,1);w/=w.sum(1,keepdims=True);o.astype('u1').tofile('mj.bin');w.astype('f4').tofile('mw.bin');json.dump(B,open('bones.json','w'))
