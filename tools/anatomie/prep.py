import json,re,numpy as np
P=np.fromfile('p.f32','f4').reshape(-1,3);N=np.fromfile('n.f32','f4').reshape(-1,3);I=np.fromfile('i.u32','u4').reshape(-1,3);ID=np.fromfile('id.u32','u4')&65535
nm=dict(json.load(open('names.json')))
G=dict( # Muskelgruppen
 chest=r'pectoralis major',lats=r'latissimus|teres major',traps=r'trapezius|levator scap',rhomb=r'rhomboid|infraspinatus|teres minor|supraspinatus',lower=r'longissimus thor|iliocostalis (lumb|thor)|spinalis thor|multifidus lumb|quadratus lumb|thoracolumbar',
 fdelt=r'clavicular part of deltoid',sdelt=r'acromial part of deltoid',rdelt=r'spinal part of deltoid',biceps=r'biceps brachii|brachialis|coracobrach',triceps=r'triceps brachii|anconeus',
 fore=r'brachioradialis|extensor carpi|extensor digit.*(?<!longus)$|flexor carpi|flexor digitorum (superf|prof)|palmaris longus|pronator teres|pollicis longus|supinator',
 abs=r'rectus abdominis|pyramidalis',obl=r'oblique muscle|abdominal oblique|serratus anterior',hipf=r'iliacus m|psoas major|tensor fasciae|sartorius m',
 glute=r'gluteus',quads=r'rectus femoris|vastus',hams=r'biceps femoris|semimembranosus m|semitendinosus m',add=r'adductor (brev|long|magn)|gracilis|pectineus',calf=r'gastrocnemius|soleus|calcaneal tendon$|plantaris m',shin=r'tibialis anterior|extensor digitorum longus|extensor hallucis longus|fibularis')
bad=r'bursa|sheath|fascia(?!e latae)|retinac|septum|investing|platysma|ligament of (wrist|hand)|tarsus|arch'
keys=list(G);cat={};drop=set()
for i,(s,n) in nm.items():
    l=(n or '').lower();l2=re.sub(r'\.[lr]\)?$','',l)
    if s=='muscular':
        if re.search(bad,l) or 'abdominal fascia' in l: drop.add(i);continue
        c=next((k for k in keys if re.search(G[k],l2)),None)
        if c=='obl' and re.search('eye|internal|superior oblique|inferior oblique',l2): c=None
        if 'of foot' in l2 or 'tendon of ext' in l2: c=None
        if 'extensor digitorum brevis' in l2: c=None
        cat[i]=c or ('tendon' if re.search('tendon|aponeuro|linea|tract|ligament',l2) else 'other')
    elif s=='skeletal': cat[i]='bone'
    else: 
        cat[i]='cart' if re.search('cartil|disc|menisc|symph',l2) else None
        if not cat[i]: del cat[i];drop.add(i)
import collections
if __name__=='__main__':
    for k in keys: print(k,sorted({re.sub(r'\.[lr]$','',nm[i][1]) for i in cat if cat[i]==k}))
    C=keys+['other','tendon','bone','cart'];cid=np.full(max(nm)+1,255,'u1')
    for i,c in cat.items(): cid[i]=C.index(c)
    vc=cid[ID];keep=(vc[I[:,0]]!=255);I2=I[keep];u,inv=np.unique(I2,return_inverse=True);print(len(u),len(I2))
    p=P[u];n=N[u];vid=ID[u];c=vc[u]
    # Faserrichtung: Koordinate quer zur Faser. Standard: Hauptachse; Fächermuskeln: Winkel um den Ansatz
    across=np.zeros((len(u),2),'f4')
    for m in np.unique(vid):
        s=vid==m;q=p[s];l=nm[int(m)][1].lower();k=C[c[s][0]];side=np.sign(q[:,0].mean())
        o=q.mean(0);U,S,V=np.linalg.svd((q-o)[::max(1,len(q)//3000)],full_matrices=False)
        fan={'chest':(.165,1.34,.03),'lats':(.15,1.35,-.0),'traps':(.165,1.43,-.02),'sdelt':(.2,1.25,0),'fdelt':(.2,1.25,0.01),'rdelt':(.2,1.25,0)}.get(k)
        if k=='glute': fan=(.16,.84,-.02)
        if 'external abdominal' in l: a=np.array([side*.62,-.75,.2]);a/=np.linalg.norm(a);V=np.array([a,np.cross(a,[0,0,1]),[0,0,1]])
        if fan and 'teres' not in l:
            f=np.array(fan)*[side,1,1];d=q-f;across[s,0]=np.arctan2(d[:,1],np.abs(d[:,0])+np.abs(d[:,2])*.7)*.22*1.0;across[s,1]=np.linalg.norm(d,axis=1)
        else: across[s,0]=(q-o)@V[1]+((q-o)@V[2])*.6;across[s,1]=(q-o)@V[0]
    p.tofile('mp.bin');n.astype('f4').tofile('mn.bin');inv.reshape(-1,3).astype('u4').tofile('mi.bin');c.tofile('mc.bin');across.tofile('ma.bin');vid.astype('u4').tofile('mid.bin')
    json.dump(C,open('cats.json','w'));print(p.min(0),p.max(0))
