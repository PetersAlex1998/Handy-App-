import numpy as np
from prep import nm
P=np.fromfile('mp.bin','f4').reshape(-1,3);V=np.fromfile('mid.bin','u4');F=np.fromfile('mi.bin','u4').reshape(-1,3)
ids=lambda s:[i for i in nm if nm[i][1] and s in nm[i][1].lower()]
q=P[np.isin(V,ids('rectus abdominis'))];yb=np.linspace(q[:,1].min(),q[:,1].max(),40);w=np.array([np.abs(q[np.abs(q[:,1]-y)<.012][:,0]).max() for y in yb]);print(np.round(yb[::6],3),np.round(w[::6],3))
ob=np.isin(V,ids('abdominal oblique')+ids('transversus abdominis'));c=P[F].mean(1);lim=np.interp(c[:,1],yb,w,left=0,right=0)
d=ob[F[:,0]]&(np.abs(c[:,0])<lim-.004)&(c[:,2]>.06);print(d.sum());F[~d].tofile('mi.bin')
