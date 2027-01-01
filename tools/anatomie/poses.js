// Haltungen: aus den Winkeldaten der App plus Feinheiten, die eine Zeichnung nicht braucht
const fs=require('fs');const WX=new Function(fs.readFileSync('/home/user/Handy-App-/workout.js','utf8')+';return WX')();
const H=[ // Übung: {az Blickwinkel, pro Handdrehung 0 Untergriff .5 neutral 1 Obergriff, ft Fuß, hi Muskeln …}
];
const X={
bbsquat:{az:40,pro:1,grip:1,prop:'lang',ub:[38,38],fb:[-4,-4],tb:16,wide:1.1,hi:{quads:1,glute:1,hams:.5,add:.5,lower:.5}},
deadlift:{az:52,pro:1,grip:1,prop:'lang',tb:6,wide:1.1,hi:{glute:1,hams:1,lower:1,quads:.5,traps:.5,fore:.5}},
calfraise:{az:128,pro:.5,ft:[0,40],toe:0,hi:{calf:1}},
donkey:{az:66,pro:1,hand:0,ft:165,ft2:[165,255],swap:1,hi:{glute:1,hams:.5}},
dbbench:{az:40,el:20,wide:1.12,pro:1,grip:1,prop:'hantel',bank:1,ub:[52,12],fb:[0,0],tb:16,hi:{chest:1,triceps:.5,fdelt:.5}},
fly:{az:40,el:20,wide:1.08,pro:.5,grip:1,prop:'hantel',bank:1,ub:[78,12],fb:[58,-4],tb:16,hi:{chest:1,fdelt:.5,biceps:.5}},
bbrow:{az:72,el:16,pro:1,grip:1,prop:'lang',ub:[16,32],fb:[2,0],wide:1.1,hi:{lats:1,rhomb:1,traps:.5,rdelt:.5,biceps:.5}},
chinup:{pro:0,grip:1,prop:'stange',ub:[6,8],ft:50,az:150,hi:{lats:1,biceps:1,rhomb:.5}},
lateral:{az:30,pro:.5,grip:1,prop:'hantel',ub:[10,82],fb:[4,78],hi:{sdelt:1,fdelt:.5,traps:.5}},
revfly:{az:130,el:18,pro:.5,grip:1,prop:'hantel',ub:[8,80],fb:[2,76],hi:{rdelt:1,rhomb:1,traps:.5}},
shrug:{az:148,pro:.5,grip:1,prop:'hantel',el2:[0,20],hi:{traps:1,fore:.5}},
hammer:{az:44,pro:.5,grip:1,prop:'hantel',hi:{biceps:1,fore:1}},
skull:{az:50,el:16,wide:1.2,pro:1,grip:1,prop:'lang',bank:1,ub:[6,6],tb:16,hi:{triceps:1}},
kickback:{az:84,el:12,pro:.5,grip:1,prop:'hantel',hi:{triceps:1,rdelt:.5}},
legraise:{pro:1,ft:-60,ft2:-60,hi:{abs:1,hipf:1,obl:.5}},
squat:{az:46,pro:.5,tb:14,hi:{quads:1,glute:1,hams:.5,add:.5,lower:.5}},
lunge:{az:48,pro:.5,ft:[0,0],ft2:[55,35],toe2:0,hi:{quads:1,glute:1,hams:.5,calf:.5}},
wallsit:{pro:.5,wand:1,hi:{quads:1,glute:.5}},
bridge:{az:62,el:5,pro:1,hi:{glute:1,hams:1,lower:.5}},
rdl:{az:122,pro:1,grip:1,prop:'hantel',hi:{hams:1,glute:1,lower:.5}},
pushup:{pro:1,hand:0,ft:[68,82],toe:0,anc:'H',ub:[12,38],hi:{chest:1,triceps:.5,fdelt:.5,abs:.5}},
bench:{az:40,el:20,wide:1.3,pro:1,grip:1,prop:'lang',bank:1,ub:[52,22],fb:[0,0],tb:16,hi:{chest:1,triceps:.5,fdelt:.5}},
row:{az:100,el:16,pro:.5,grip:1,ax:'z',prop:'hantel',hi:{lats:1,rhomb:1,traps:.5,rdelt:.5,biceps:.5}},
pullup:{pro:1,grip:1,prop:'stange',ub:[22,50],fb:[0,-12],ft:[50,50],az:150,hi:{lats:1,biceps:.5,rhomb:.5,traps:.5}},
superman:{az:66,el:24,pro:1,ft:[160,160],hi:{lower:1,glute:1,rdelt:.5,hams:.5}},
birddog:{el:20,pro:1,hand:0,hand2:[0,-12],ft:[165,165],ft2:[165,165],hi:{lower:1,glute:1,abs:.5,sdelt:.5}},
press:{az:38,pro:1,grip:1,prop:'hantel',ub:[45,14],fb:[0,0],hi:{sdelt:1,fdelt:1,triceps:.5,traps:.5}},
frontraise:{az:48,pro:1,grip:1,prop:'hantel',hi:{fdelt:1,sdelt:.5,chest:.5}},
curl:{az:44,pro:0,grip:1,prop:'hantel',hi:{biceps:1,fore:.5}},
triceps:{pro:.5,grip:1,ax:'z',prop:'hantel',ub:[4,4],az:-125,hi:{triceps:1}},
plank:{pro:1,hand:0,ft:75,toe:0,anc:'H',hi:{abs:1,obl:1,glute:.5,fdelt:.5}},
crunch:{pro:.5,pel:[180,182],hea:[178,222],hi:{abs:1,obl:.5}},
deadbug:{pro:.5,ft:-70,hi:{abs:1,hipf:.5,obl:.5}},
climber:{pro:1,hand:0,ft:[70,45],toe:[0,45],ft2:[45,70],toe2:[45,0],hi:{abs:1,hipf:1,fdelt:.5,quads:.5}},
forward:{pro:.5,pel:[-90,35],che:[-90,62],hea:[-90,75],az:118,hi:{hams:1,lower:.5,calf:.5}},
dog:{az:112,pro:1,hand:0,ft:18,toe:0,hea:55,hi:{hams:1,calf:1,lats:.5,fdelt:.5}},
child:{el:24,pro:1,hand:0,pel:-20,che:22,hea:30,ft:165,hi:{lower:.5,lats:1,glute:.5}},
cat:{el:20,pro:1,hand:0,ft:165,pel:[-34,6],lum:[-16,-16],che:[0,-32],hea:[40,-60],hi:{lower:1,abs:.5,traps:.5}},
cobra:{pro:1,hand:0,ft:162,pel:[0,-8],lum:[0,-24],che:[0,-50],hea:[0,-72],hi:{abs:1,hipf:.5,chest:.5}},
hipflexor:{pro:.5,ft:0,ft2:165,hi:{hipf:1,quads:.5}},
quad:{az:58,swap:1,pro:.5,ft:0,ft2:-165,one:1,hi:{quads:1,hipf:.5}},
seatfold:{az:70,pro:1,ft:-82,pel:[-90,-62],che:[-90,-22],hea:[-90,-10],hi:{hams:1,lower:.5,calf:.5}},
kneechest:{pro:.5,ft:-72,ft2:-60,hi:{glute:1,lower:.5,hams:.5}},
calf:{az:118,pro:1,hand:-90,ft:0,ft2:0,wandr:1,hi:{calf:1,hams:.5}},
run:{az:52,pro:.5,ft:[-15,40],ft2:[40,-15],anc:'P',grip:.6,hi:{quads:1,hams:1,calf:1,glute:.5}},
walk:{az:52,pro:.5,ft:[-15,35],ft2:[35,-15],anc:'P',grip:.35,hi:{quads:1,calf:1,hams:.5,glute:.5}}};
const at=(v,i,d)=>v===undefined?d:Array.isArray(v)?v[i]??v[0]:v;
module.exports=WX.filter(e=>e.p).map(e=>{const x=X[e.id];if(!x)throw e.id;const P=e.p.map((a,i)=>{const[t,ua,fa,th,sh]=a,pel=at(x.pel,i,t),che=at(x.che,i,t);
 const side=(ua,fa,th,sh,n)=>({ua,fa,ub:at(x.ub,i,10),fb:at(x.fb,i,0),pro:x.pro,el:at(x.el2,i,0),grip:x.grip||0,hand:at(n&&x['hand2']!==undefined?x.hand2:x.hand,i),th,sh,tb:at(x.tb,i,5),ft:at(n&&x.ft2!==undefined?x.ft2:x.ft,i,0),toe:at(n&&x.toe2!==undefined?x.toe2:x.toe,i)});
 const S0=[ua,fa,th,sh],S1=[a[7]??ua,a[8]??fa,a[5]??th,a[6]??sh];if(x.swap)return{pel,che,lum:pel,hea:che,l:side(...S1,1),r:side(...S0,0)};return{pel,che,lum:at(x.lum,i,(pel+che)/2),hea:at(x.hea,i,che),l:side(ua,fa,th,sh,0),r:side(a[7]??ua,a[8]??fa,a[5]??th,a[6]??sh,1)}});
 return Object.assign({},x,{id:e.id,n:e.n,P,anc:x.anc||(e.a==='H'||e.a==='P'?e.a:'F')})});
