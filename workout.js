'use strict';
/* Übungssammlung mit selbst gezeichneten Figuren. Reine Daten und Zeichnen, keine Logik der App.
   Eine Haltung besteht nur aus Winkeln in Grad (0 = rechts, 90 = unten, 180 = links, -90 = oben):
   [Rumpf, Oberarm, Unterarm, Oberschenkel, Unterschenkel, 2. Oberschenkel, 2. Unterschenkel, 2. Oberarm, 2. Unterarm]
   Mit zwei Haltungen bewegt sich die Figur dazwischen. c = Krümmung des Rückens, a = fester Punkt (F Fuß, H Hand, P Hüfte). */
const WX_GROUPS=['Beine','Brust','Rücken','Schultern','Arme','Core','Dehnen','Cardio'];
const WX=[
 {id:'squat',n:'Kniebeuge',g:'Beine',m:'r',s:3,v:12,r:60,p:[[-90,0,0,90,90],[-62,0,0,12,112]],t:'Füße schulterbreit. Po nach hinten schieben, Rücken gerade, Knie zeigen über die Zehen. Über die Fersen hochdrücken.'},
 {id:'lunge',n:'Ausfallschritt',g:'Beine',m:'r',s:3,v:10,r:60,p:[[-90,90,90,62,100,115,122],[-90,90,90,8,92,108,176]],t:'Großer Schritt nach vorn, dann senkrecht absenken. Das vordere Knie bleibt über dem Fuß. Wiederholungen je Seite.'},
 {id:'wallsit',n:'Wandsitz',g:'Beine',m:'t',s:3,v:40,r:45,prop:'wand',p:[[-90,60,20,0,90]],t:'Rücken flach an die Wand, Knie im rechten Winkel. Gleichmäßig weiteratmen.'},
 {id:'bridge',n:'Beckenheben',g:'Beine',m:'r',s:3,v:15,r:45,p:[[180,0,0,-55,55],[154,8,0,-20,82]],t:'Auf dem Rücken, Füße aufgestellt. Becken heben, bis Schultern, Hüfte und Knie eine Linie bilden. Oben kurz halten.'},
 {id:'rdl',n:'Rumänisches Kreuzheben',g:'Beine',m:'r',s:3,v:10,r:90,prop:'hantel',p:[[-90,88,88,90,90],[-18,90,90,76,98]],t:'Knie leicht gebeugt, Hüfte weit nach hinten schieben. Rücken gerade halten, Gewicht nah am Bein führen.'},
 {id:'pushup',n:'Liegestütz',g:'Brust',m:'r',s:3,v:10,r:60,p:[[-24,90,90,156,156],[-5,200,48,175,175]],t:'Hände unter den Schultern, Körper bleibt eine gerade Linie. Leichter wird es mit den Knien am Boden.'},
 {id:'bench',n:'Bankdrücken',g:'Brust',m:'r',s:3,v:10,r:90,prop:'bank',p:[[180,50,-90,8,90],[180,-90,-90,8,90]],t:'Schulterblätter zusammen, Füße fest am Boden. Kontrolliert zur Brust senken, dann hochdrücken. Schweres Gewicht nur mit Sicherung.'},
 {id:'row',n:'Rudern vorgebeugt',g:'Rücken',m:'r',s:3,v:10,r:75,prop:'hantel',p:[[-30,90,90,72,104],[-30,172,84,72,104]],t:'Oberkörper nach vorn, Rücken gerade. Ellbogen eng am Körper nach hinten ziehen, Schulterblätter zusammen.'},
 {id:'pullup',n:'Klimmzug',g:'Rücken',m:'r',s:3,v:5,r:90,a:'H',prop:'stange',p:[[-90,-90,-90,95,125],[-84,40,-80,95,125]],t:'Aus dem langen Hang hochziehen, bis das Kinn über der Stange ist. Langsam ablassen. Leichter wird es mit einem Band.'},
 {id:'superman',n:'Superman',g:'Rücken',m:'r',s:3,v:12,r:45,a:'P',p:[[0,0,0,180,180],[-18,-18,-18,193,193]],t:'Bauchlage. Arme, Brust und Beine gleichzeitig leicht anheben, Blick zum Boden. Oben zwei Sekunden halten.'},
 {id:'birddog',n:'Vierfüßler diagonal',g:'Rücken',m:'r',s:3,v:10,r:45,p:[[-18,90,90,90,180,90,180,90,90],[-18,90,90,90,180,176,176,-12,-12]],t:'Im Vierfüßlerstand Arm und gegenüberliegendes Bein strecken. Hüfte bleibt gerade. Seiten abwechseln.'},
 {id:'press',n:'Schulterdrücken',g:'Schultern',m:'r',s:3,v:10,r:75,prop:'hantel',p:[[-90,62,-84,90,90],[-90,-88,-88,90,90]],t:'Bauch fest, nicht ins Hohlkreuz gehen. Gewichte von den Schultern gerade nach oben drücken.'},
 {id:'frontraise',n:'Frontheben',g:'Schultern',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,84,84,90,90],[-90,0,0,90,90]],t:'Leichte Gewichte mit fast gestreckten Armen bis auf Schulterhöhe heben. Ohne Schwung.'},
 {id:'curl',n:'Bizepscurl',g:'Arme',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,92,86,90,90],[-90,92,-62,90,90]],t:'Ellbogen bleiben am Körper. Gewicht anheben und langsam wieder ablassen.'},
 {id:'triceps',n:'Trizepsstrecken über Kopf',g:'Arme',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,-95,130,90,90],[-90,-92,-90,90,90]],t:'Oberarme bleiben neben dem Kopf. Nur die Unterarme bewegen sich.'},
 {id:'plank',n:'Unterarmstütz',g:'Core',m:'t',s:3,v:40,r:45,p:[[-12,90,0,168,168]],t:'Ellbogen unter den Schultern, Bauch und Po fest anspannen. Die Hüfte hängt nicht durch.'},
 {id:'crunch',n:'Crunch',g:'Core',m:'r',s:3,v:15,r:45,a:'P',p:[[180,-15,-15,-55,55],[213,-12,-12,-55,55]],t:'Schulterblätter vom Boden lösen, der untere Rücken bleibt liegen. Nicht am Nacken ziehen.'},
 {id:'deadbug',n:'Käfer (Dead Bug)',g:'Core',m:'r',s:3,v:10,r:45,a:'P',p:[[180,-90,-90,-90,0,-90,0,-90,-90],[180,-90,-90,-90,0,-12,-12,200,200]],t:'Unteren Rücken in den Boden drücken. Gegenüberliegenden Arm und Bein langsam ausstrecken. Seiten abwechseln.'},
 {id:'climber',n:'Bergsteiger',g:'Core',m:'t',s:3,v:30,r:45,a:'H',p:[[-22,90,90,158,158,35,150],[-22,90,90,35,150,158,158]],t:'Aus dem hohen Stütz abwechselnd die Knie zügig zur Brust ziehen. Schultern bleiben über den Händen.'},
 {id:'forward',n:'Vorbeuge im Stehen',g:'Dehnen',m:'t',s:2,v:40,r:15,p:[[-90,90,90,90,90],[48,95,150,90,90]],t:'Aus der Hüfte nach vorn beugen, Knie dürfen weich sein. Kopf und Arme locker hängen lassen.'},
 {id:'dog',n:'Herabschauender Hund',g:'Dehnen',m:'t',s:2,v:40,r:15,p:[[39,39,39,108,108]],t:'Hüfte nach oben schieben, Rücken lang. Fersen sinken Richtung Boden, Knie dürfen gebeugt bleiben.'},
 {id:'child',n:'Kindhaltung',g:'Dehnen',m:'t',s:2,v:45,r:10,p:[[8,2,0,16,180]],t:'Po zu den Fersen, Arme lang nach vorn, Stirn ablegen. Tief in den Rücken atmen.'},
 {id:'cat',n:'Katze und Kuh',g:'Dehnen',m:'r',s:2,v:10,r:15,c:[-8,7],p:[[-18,90,90,90,180],[-18,90,90,90,180]],t:'Im Vierfüßlerstand abwechselnd Rücken rund machen und sanft durchhängen lassen. Im Atemrhythmus.'},
 {id:'cobra',n:'Kobra',g:'Dehnen',m:'t',s:2,v:30,r:15,a:'F',p:[[0,140,30,180,180],[-42,128,42,180,180]],t:'Bauchlage, Hände neben der Brust. Oberkörper sanft anheben, Schultern weg von den Ohren. Nicht in den Schmerz gehen.'},
 {id:'hipflexor',n:'Hüftbeuger dehnen',g:'Dehnen',m:'t',s:2,v:40,r:10,p:[[-90,62,20,0,90,96,180],[-90,62,20,-5,102,120,180]],t:'Hinteres Knie am Boden, Becken nach vorn schieben, Oberkörper aufrecht. Satz 1 links, Satz 2 rechts.'},
 {id:'quad',n:'Oberschenkel vorn dehnen',g:'Dehnen',m:'t',s:2,v:30,r:10,p:[[-90,102,97,90,90,95,-100]],t:'Ferse zum Po ziehen, Knie bleiben nebeneinander. Bei Bedarf festhalten. Satz 1 links, Satz 2 rechts.'},
 {id:'seatfold',n:'Vorbeuge im Sitzen',g:'Dehnen',m:'t',s:2,v:40,r:15,a:'P',p:[[-90,40,10,0,0],[-38,32,8,0,0]],t:'Beine gestreckt, aus der Hüfte nach vorn beugen. Rücken lang lassen, nur bis zur leichten Spannung.'},
 {id:'kneechest',n:'Knie zur Brust',g:'Dehnen',m:'t',s:2,v:30,r:10,a:'P',p:[[180,-25,-10,0,0,-118,10]],t:'Rückenlage. Ein Knie zur Brust ziehen, das andere Bein bleibt lang. Satz 1 links, Satz 2 rechts.'},
 {id:'calf',n:'Wade dehnen',g:'Dehnen',m:'t',s:2,v:30,r:10,prop:'wandr',p:[[-72,-5,-5,58,104,112,112]],t:'Hände an die Wand, hinteres Bein gestreckt, Ferse bleibt am Boden. Satz 1 links, Satz 2 rechts.'},
 {id:'run',n:'Laufen',g:'Cardio',m:'t',s:1,v:1200,r:0,a:'P',p:[[-80,125,20,35,112,122,185,50,-35],[-80,50,-35,122,185,35,112,125,20]],t:'Locker loslaufen. Du solltest dich noch unterhalten können.'},
 {id:'walk',n:'Zügig gehen',g:'Cardio',m:'t',s:1,v:1800,r:0,a:'P',p:[[-88,112,88,70,82,108,122,70,50],[-88,70,50,108,122,70,82,112,88]],t:'Aufrecht und zügig, Arme schwingen mit.'}
];
const WX_MAP=new Map(WX.map(e=>[e.id,e]));
/* Vorlagen: [Name, Art, Wochentage, Übungen] */
const WX_TPL=[
 ['Ganzkörper zu Hause','Kraft',['squat','pushup','bridge','birddog','lunge','plank'],'Ohne Geräte'],
 ['Kraft mit Hanteln','Kraft',['rdl','bench','row','press','curl','triceps'],'Hanteln und Bank'],
 ['Stretching für den Alltag','Stretching',['cat','child','dog','hipflexor','quad','calf','forward'],'Matte reicht'],
 ['Rücken und Core','Core',['cat','birddog','deadbug','superman','plank','child'],'Matte reicht']
];
const wxFig=(()=>{
  const LT=25,LH=9,LU=12,LF=12,TH=17,SH=17,FL=80,R=Math.PI/180;
  const go=(p,a,l)=>[p[0]+Math.cos(a*R)*l,p[1]+Math.sin(a*R)*l];
  function pose(a,anchor){
    const P=[0,0],S=go(P,a[0],LT),H=go(S,a[0],LH),E=go(S,a[1],LU),W=go(E,a[2],LF),K=go(P,a[3],TH),F=go(K,a[4],SH);
    const o={P,S,H,E,W,K,F};
    if(a[5]!==undefined){o.K2=go(P,a[5],TH);o.F2=go(o.K2,a[6],SH)}
    if(a[7]!==undefined){o.E2=go(S,a[7],LU);o.W2=go(o.E2,a[8],LF)}
    const an=anchor==='H'?o.W:anchor==='P'?o.P:o.F;
    return{o,an,low:Math.max(...Object.values(o).map(q=>q[1]))};
  }
  return function(e,move,cls){
    if(!e||!e.p)return'';
    const top=e.prop==='stange',ps=e.p.map(a=>pose(a,e.a)),pts=ps.map(q=>{const dy=top?14-q.o.W[1]:FL-q.low,dx=-q.an[0],o={};Object.entries(q.o).forEach(([k,v])=>o[k]=[v[0]+dx,v[1]+dy]);return o});
    const xs=pts.flatMap(o=>Object.values(o).map(v=>v[0])),mid=60-(Math.min(...xs)+Math.max(...xs))/2;
    pts.forEach(o=>Object.values(o).forEach(v=>{v[0]=Math.round((v[0]+mid)*10)/10;v[1]=Math.round(v[1]*10)/10}));
    const ys=pts.flatMap(o=>Object.values(o).map(v=>v[1])),y1=top?Math.max(...ys)+6:89,xw=2*Math.max(...pts.flatMap(o=>Object.values(o).map(v=>Math.abs(v[0]-60))))+22,hh=Math.round(Math.max(56,xw*.75,y1-Math.min(...ys)+9)),y0=Math.round(y1-hh),ww=Math.round(hh*4/3);
    const c=e.c||[0,0],L=(...q)=>'M'+q.map(v=>v.join(' ')).join('L');
    const tor=(o,i)=>{const b=c[i]||0,mx=(o.P[0]+o.S[0])/2,my=(o.P[1]+o.S[1])/2;return `M${o.P.join(' ')}Q${mx} ${Math.round((my+b*1.6)*10)/10} ${o.S.join(' ')}`};
    const two=move&&pts.length>1,A=pts[0],B=pts[1]||pts[0],stat=move||pts.length<2?A:B;
    const an=(n,a,b)=>two?`<animate attributeName="${n}" values="${a};${b};${b};${a};${a}" keyTimes="0;.4;.5;.9;1" calcMode="spline" keySplines=".4 0 .6 1;0 0 1 1;.4 0 .6 1;0 0 1 1" dur="3.2s" repeatCount="indefinite"/>`:'';
    const path=(f,k)=>`<path class="${k}" d="${f(stat,stat===B&&pts.length>1?1:0)}">${an('d',f(A,0),f(B,1))}</path>`;
    const dot=(k,r,cl)=>`<circle class="${cl}" cx="${stat[k][0]}" cy="${stat[k][1]}" r="${r}">${an('cx',A[k][0],B[k][0])}${an('cy',A[k][1],B[k][1])}</circle>`;
    let s=top?`<path class="prop" d="M${A.W[0]-22} 14H${A.W[0]+22}"/>`:`<path class="floor" d="M8 ${FL+3.5}H112"/>`;
    if(e.prop==='wand')s+=`<path class="prop" d="M${A.P[0]-4.5} 22V${FL+3}"/>`;
    if(e.prop==='wandr')s+=`<path class="prop" d="M${A.W[0]+3.5} 14V${FL+3}"/>`;
    if(e.prop==='bank')s+=`<path class="prop" d="M${A.H[0]-4} ${A.P[1]+5}H${A.P[0]+3}M${A.S[0]} ${A.P[1]+5}V${FL+3}"/>`;
    if(A.K2)s+=path(o=>L(o.P,o.K2,o.F2),'far');
    if(A.E2)s+=path(o=>L(o.S,o.E2,o.W2),'far');
    s+=path(o=>L(o.P,o.K,o.F),'near')+path(tor,'near')+dot('H',5.2,'head')+path(o=>L(o.S,o.E,o.W),'arm');
    if(e.prop==='hantel'||e.prop==='bank')s+=dot('W',4.6,'weight');
    return `<svg class="fig ${cls||''}" viewBox="${60-ww/2} ${y0} ${ww} ${hh}" role="img" aria-label="Zeichnung: ${e.n}">${s}</svg>`;
  };
})();
