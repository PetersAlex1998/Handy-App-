// Ausdauergeräte und Schwimmen: Bewegungen als Kreis aus Einzelbildern. node cardio.js <ids|leer> <Breite> <Bilder> <Ordner>
const {chromium}=require('playwright'),fs=require('fs');const sel=(process.argv[2]||'').split(',').filter(Boolean),W=+process.argv[3]||420,N=+process.argv[4]||10,out=process.argv[5]||'c';
const HI={rower:{lats:1,quads:1,rhomb:1,glute:.5,hams:.5,lower:.5,biceps:.5},bike:{quads:1,glute:1,hams:.5,calf:.5},swim:{lats:1,sdelt:1,rdelt:1,triceps:.5,chest:.5,abs:.5,glute:.5},cross:{quads:1,glute:1,hams:.5,calf:.5,lats:.5,chest:.5}};
const VIEW={rower:[62,10,[0,.60,-.24],.84],bike:[56,8,[0,.86,.2],1.0],swim:[66,20,[0,.48,.10],.94],cross:[50,8,[0,.95,.2],1.08]};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('http://localhost:8781/work/r2.html');await p.waitForFunction('window.ready',null,{timeout:30000});
for(const id of Object.keys(HI).filter(i=>!sel.length||sel.includes(i)))for(let i=0;i<(id==='rower'?8:N);i++){
 const u=await p.evaluate(([id,f,H,V,W])=>{fl(true);
  const D=Math.PI/180,jv=k=>new T.Vector3(...J[k]),len=(a,b)=>jv(a).distanceTo(jv(b)),th=len('lhip','lknee'),sh=len('lknee','lank'),ua=len('lsho','lelb'),fa=len('lelb','lwri');
  const ik=(z,y,a,c,s)=>{const d=Math.min(Math.hypot(z,y),(a+c)*.999),g=Math.atan2(-y,z)/D,k=Math.acos((a*a+d*d-c*c)/(2*a*d))/D,A=g-s*k,kz=Math.cos(A*D)*a,ky=-Math.sin(A*D)*a,q=d/Math.hypot(z,y);return[A,Math.atan2(-(y*q-ky),z*q-kz)/D]};
  const ta=f*Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  const side=(o)=>Object.assign({ua:90,fa:90,ub:8,fb:0,pro:1,grip:1,th:90,sh:90,tb:5,ft:0},o);
  const hipY=jv('lhip').y,hipZ=jv('lhip').z;
  let P={},hp=[0,0],ank={},hand={},grip=1;
  if(id==='rower'){const l=sm(f/.62),bo=sm((f-.3)/.5),ar=sm((f-.45)/.55);hp=[lerp(-.36,-.80,l),.44];const a=[.02,.30];P={pel:lerp(-72,-106,bo),che:lerp(-58,-112,bo),hea:lerp(-70,-104,bo)};ank={l:a,r:a};const h=[lerp(.16,hp[0]+.20,Math.max(ar,l*.35)),lerp(.66,.74,ar)];hand={l:h,r:h};P.ft=lerp(-30,-42,l);P.arm=-1}
  if(id==='bike'){hp=[0,1.03];const c=[.17,.43],r=.165;for(const[s,o]of[['l',0],['r',Math.PI]])ank[s]=[c[0]+Math.cos(ta+o)*r,c[1]-Math.sin(ta+o)*r];P={pel:-66,che:-48,hea:-62,ft:12};hand={l:[.60,1.13],r:[.60,1.13]};P.arm=-1}
  if(id==='cross'){hp=[0,1.0+.012*Math.cos(2*ta)];for(const[s,o]of[['l',0],['r',Math.PI]]){ank[s]=[.04+Math.cos(ta+o)*.23,.27-Math.sin(ta+o)*.075];hand[s]=[.40-Math.cos(ta+o)*.15,1.22]}P={pel:-88,che:-84,hea:-86,ft:10,arm:-1}}
  let o={pel:P.pel,lum:(P.pel+P.che)/2,che:P.che,hea:P.hea};
  if(id==='swim'){hp=[-.12,.52];const KF=[[0,-4,-4],[.18,35,70],[.36,95,108],[.52,165,172],[.68,222,110],[.84,292,40],[1,356,-4]],at=x=>{x=((x%1)+1)%1;let i=0;while(KF[i+1][0]<x)i++;const t=(x-KF[i][0])/(KF[i+1][0]-KF[i][0]);return[1,2].map(q=>lerp(KF[i][q],KF[i+1][q],t))};
   o={pel:2,lum:0,che:-4,hea:2};for(const[s,q]of[['l',0],['r',.5]]){const[a,e]=at(f+q),k=Math.sin(ta*2+(s==='l'?0:Math.PI))*9;o[s]=side({ua:a,fa:e,ub:10,pro:1,grip:.1,th:180+k,sh:182+k*.6-4,ft:128,tb:3})}}
  else for(const s of'lr'){const[a,e]=ik(ank[s][0]-hp[0],ank[s][1]-hp[1],th,sh,1);o[s]=side({th:a,sh:e,ft:P.ft})}
  let R=pose(o);
  if(id!=='swim'){for(const s of'lr'){const q=jv(s+'sho').applyMatrix4(R.m[s+'uarm']),z=q.z-hipZ+hp[0],y=q.y-hipY+hp[1];const[a,e]=ik(hand[s][0]-z,hand[s][1]-y,ua,fa,P.arm);Object.assign(o[s],{ua:a,fa:e,ub:id==='rower'?10:6,pro:id==='cross'?.5:1})}R=pose(o)}
  const dy=hp[1]-hipY,dz=hp[0]-hipZ;setPose(R,dy,dz);Pr.clear();
  const beam=(a,c,r,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...c),q=cyl(r,A.distanceTo(B),m,'y',0,0,0);q.position.copy(A).add(B).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());Pr.add(q)},bx=(...a)=>{const q=box(...a);Pr.add(q);return q};
  const G=R.grips.map(g=>new T.Vector3(g.x,g.y+dy,g.z+dz)),A2=s=>{const q=jv(s+'mtp').applyMatrix4(R.m[s+'foot']);return new T.Vector3(q.x,q.y+dy,q.z+dz)};
  if(id==='rower'){bx(.07,.05,1.75,iron,0,.27,-.42);bx(.3,.05,.24,pad,0,.34,hp[0]+.05);for(const z of[-1.2,.42])bx(.42,.04,.06,iron,0,.02,z),bx(.05,.24,.05,iron,0,.14,z);Pr.add(cyl(.25,.13,pad,'x',0,.42,.46));Pr.add(cyl(.17,.15,iron,'x',0,.42,.46));const m=G[0].clone().add(G[1]).multiplyScalar(.5);Pr.add(cyl(.014,.5,chrome,'x',0,m.y,m.z));beam([0,m.y,m.z],[0,.56,.4],.005,chrome);for(const s of[-1,1]){const q=bx(.12,.02,.3,pad,s*.1,.28,.13);q.rotation.x=-.95}}
  if(id==='bike'){const c=[.17,.33];beam([0,.94,-.06],[0,c[1],c[0]],.022,iron);beam([0,c[1],c[0]],[0,1.02,.52],.022,iron);beam([0,.55,.08],[0,.72,.40],.018,iron);bx(.2,.06,.26,pad,0,.93,-.03);for(const z of[-.35,.75])bx(.5,.04,.06,iron,0,.02,z);beam([0,.04,-.35],[0,c[1],c[0]],.02,iron);beam([0,.04,.75],[0,c[1],c[0]],.02,iron);Pr.add(cyl(.25,.05,pad,'x',0,.32,.58));Pr.add(cyl(.18,.06,iron,'x',0,.32,.58));Pr.add(cyl(.08,.05,iron,'x',0,c[1],c[0]));beam([0,1.02,.52],[0,1.08,.58],.02,iron);Pr.add(cyl(.016,.46,chrome,'x',0,(G[0].y+G[1].y)/2,(G[0].z+G[1].z)/2));for(const[s,x]of[['l',1],['r',-1]]){const q=A2(s);beam([x*.045,c[1],c[0]],[x*.05,q.y-.03,q.z-.02],.014,chrome);bx(.1,.02,.09,pad,x*.09,q.y-.035,q.z-.02)}}
  if(id==='cross'){Pr.add(cyl(.25,.12,pad,'x',0,.33,.86));Pr.add(cyl(.18,.14,iron,'x',0,.33,.86));for(const z of[-.55,1.02])bx(.52,.04,.06,iron,0,.02,z);bx(.06,.04,1.6,iron,0,.04,.24);beam([0,.05,.66],[0,1.3,.56],.028,iron);bx(.2,.13,.03,pad,0,1.34,.56);for(const[s,x]of[['l',1],['r',-1]]){const q=A2(s),g=G[s==='l'?0:1];beam([x*.13,q.y-.05,q.z-.25],[x*.13,.33,.86],.016,iron);bx(.13,.025,.34,pad,x*.13,q.y-.04,q.z-.09);beam([g.x,g.y+.09,g.z],[x*.2,.62,.58],.014,chrome)}}
  return cam3(W,W*3/4,V[0],V[1],...V[2],V[3],H)},[id,id==='rower'?i/7:i/N,HI[id],VIEW[id],W]);
 fs.writeFileSync(`${out}/${id}-${i}.png`,Buffer.from(u.split(',')[1],'base64'))}
await b.close()})()
