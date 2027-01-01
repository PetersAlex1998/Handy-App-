const {chromium}=require('playwright'),fs=require('fs'),L=require('./poses.js');const sel=(process.argv[2]||'').split(',').filter(Boolean),W=+process.argv[3]||360,N=+process.argv[4]||2,out=process.argv[5]||'x';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('http://localhost:8781/work/r2.html');await p.waitForFunction('window.ready',null,{timeout:30000});
for(const e of L.filter(e=>!sel.length||sel.includes(e.id))){const t=Date.now();const im=await p.evaluate(([e,W,N])=>{fl(true);
 const mix=(a,b,t)=>{if(typeof a==='number')return typeof b==='number'?a+(b-a)*t:a;if(a&&typeof a==='object'){const o={};for(const k in a)o[k]=mix(a[k],b[k],t);return o}return a};
 const A=e.P[0],B=e.P[1]||A,n=e.P[1]?N:1,fr=[];for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;fr.push(pose(mix(A,B,t*t*(3-2*t))))}
 const lo=Math.min(...fr.map(f=>f.lo[1])),z0=fr[0].key[e.anc].z,pl=fr.map(f=>({dy:e.prop==='stange'?2.15-f.key.H.y:e.anc==='P'&&!e.ground?-lo:-f.lo[1],dz:z0-f.key[e.anc].z}));
 let a=[9,9,9],z=[-9,-9,-9];fr.forEach((f,i)=>{for(let d=0;d<3;d++){const s=[0,pl[i].dy,pl[i].dz][d];a[d]=Math.min(a[d],f.lo[d]+s);z[d]=Math.max(z[d],f.hi[d]+s)}});
 let bk;if(e.bank){const y=fr[0].key.P.y+pl[0].dy-.105,zh=fr[0].key.P.z+pl[0].dz;bk=[y,zh-.95,zh+.06];z[1]+=.1}
 const az=(e.az??58),el=e.el??9,q=az*Math.PI/180,w=(z[2]-a[2])*Math.abs(Math.sin(q))+(z[0]-a[0])*Math.abs(Math.cos(q)),hh=z[1]-a[1],half=Math.max(hh*.55,w*.55*3/4,.42)*(e.wide||1),c=[0,(a[1]+z[1])/2,(a[2]+z[2])/2];
 return fr.map((f,i)=>{setPose(f,pl[i].dy,pl[i].dz);const gr=f.grips.map(g=>{const o=new g.constructor(g.x,g.y,g.z);o.q=g.q;o.y+=pl[i].dy;o.z+=pl[i].dz;return o}),x={ax:e.ax};if(e.wand)x.wand=a[2]-.03;if(bk)x.bank=bk;if(e.wandr)x.wand=z[2]+.03;props(e.prop,gr,x);return cam3(W,W*3/4,az,el,c[0],c[1],c[2],half,e.hi)})},[e,W,N]);
im.forEach((u,i)=>fs.writeFileSync(`${out}/${e.id}-${i}.png`,Buffer.from(u.split(',')[1],'base64')));console.log(e.id,im.length,Date.now()-t)}
await b.close()})()
