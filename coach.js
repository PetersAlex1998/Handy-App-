'use strict';
/* Trainingsplaner: baut aus Ziel, Sportarten, Erfahrung, Ort und Tagen einen Plan über mehrere Wochen.
   Reine Rechnung ohne Speicher und Oberfläche. Ein Plan (prog) hat mehrere Einheiten, jede ist ein eigener Datensatz plan:<id>.
   Ausdauereinheiten werden je Woche berechnet (segs), Krafteinheiten haben eine feste Übungsliste und je Woche angepasste Sätze. */
const SPORT={
  run:{n:'Laufen',ex:'run',u:'km'},bike:{n:'Radfahren',ex:'bike',u:'km'},rower:{n:'Rudern',ex:'rower',u:'m'},swim:{n:'Schwimmen',ex:'swim',u:'m'},
  cross:{n:'Crosstrainer',ex:'cross',u:'km'},walk:{n:'Zügig gehen',ex:'walk',u:'km'}};
const Coach=(()=>{
  const GOALS={
    fit:['Abnehmen und fit werden','Kraft und Ausdauer im Wechsel','flame'],
    kraft:['Muskeln aufbauen','Kraft zuerst, Ausdauer als Ergänzung','dumb'],
    ausdauer:['Ausdauer verbessern','Mehr Puste im Alltag und beim Sport','clock'],
    lauf:['Auf einen Lauf vorbereiten','5 km, 10 km oder Halbmarathon','star'],
    beweglich:['Gesund und beweglich bleiben','Sanft, mit viel Mobilität','sun']};
  const LVL=[['Einsteiger','Ich fange gerade an oder steige wieder ein'],['Etwas Erfahrung','Ich trainiere seit ein paar Monaten'],['Fortgeschritten','Ich trainiere seit Jahren regelmäßig']];
  const PLACE={gym:['Fitnessstudio','Langhantel, Kurzhanteln, Bank'],hantel:['Zu Hause mit Kurzhanteln','Hanteln und eine Matte'],ohne:['Ohne Geräte','Nur das eigene Körpergewicht']};
  const DIST={5:['5 km',12,0],10:['10 km',12,1],21:['Halbmarathon',16,1]};
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),r5=x=>Math.round(x/5)*5;

  /* ---------- Krafteinheiten ---------- */
  function table(pl,l){
    const sq=l?'bbsquat':'squat',hg=l?'deadlift':'rdl',pu=l>1?'pullup':'row',T={
      gym:{A:[sq,'bench','bbrow','press','plank','curl'],B:['rdl','dbbench',pu,'lunge','lateral','deadbug'],C:[l?hg:'squat','press','row','bridge','revfly','legraise'],
        O1:['bench','bbrow','press','fly','curl','skull'],U1:[sq,'rdl','lunge','calfraise','plank','legraise'],O2:['dbbench',pu,'lateral','revfly','hammer','triceps'],U2:[hg,'lunge','bridge','calfraise','deadbug','crunch'],
        D:['bench','press','fly','lateral','skull'],Z:['bbrow',l>1?'chinup':'row','revfly','shrug','curl'],L:[sq,'rdl','lunge','calfraise','legraise']},
      hantel:{A:['squat','pushup','row','press','plank','curl'],B:['rdl','pushup','row','lunge','lateral','deadbug'],C:['lunge','press','row','bridge','revfly','crunch'],
        O1:['pushup','row','press','lateral','curl','triceps'],U1:['squat','rdl','lunge','calfraise','plank','bridge'],O2:['press','row','pushup','revfly','hammer','kickback'],U2:['rdl','lunge','bridge','donkey','calfraise','legraise'],
        D:['pushup','press','lateral','frontraise','triceps'],Z:['row','revfly','shrug','curl','superman'],L:['squat','rdl','lunge','calfraise','legraise']},
      ohne:{A:['squat','pushup','superman','bridge','plank','climber'],B:['lunge','pushup','birddog','donkey','deadbug','crunch'],C:['wallsit','pushup','superman','calfraise','legraise','climber'],
        O1:['pushup','superman','plank','birddog','climber','crunch'],U1:['squat','lunge','bridge','calfraise','wallsit','donkey'],O2:['pushup','birddog','deadbug','superman','legraise','plank'],U2:['lunge','donkey','bridge','squat','calfraise','wallsit'],
        D:['pushup','plank','climber','birddog','crunch'],Z:['superman','birddog','deadbug','plank','legraise'],L:['squat','lunge','bridge','calfraise','wallsit']}};
    return T[pl]||T.ohne;
  }
  const SN={A:'Ganzkörper A',B:'Ganzkörper B',C:'Ganzkörper C',O1:'Oberkörper A',U1:'Beine und Bauch A',O2:'Oberkörper B',U2:'Beine und Bauch B',D:'Brust, Schultern, Trizeps',Z:'Rücken und Bizeps',L:'Beine'};
  const split=(k,l)=>k===1?['A']:k===2?['A','B']:k===3?(l>1?['D','Z','L']:['A','B','C']):k===4?['O1','U1','O2','U2']:k===5?['D','Z','L','O2','U2']:['D','Z','L','D','Z','L'];
  const MAIN=new Set(['bbsquat','bench','bbrow','dbbench','press','rdl','deadlift','row','lunge']);
  function kraft(key,o,est){
    const big=o.goal==='kraft',it=table(o.place,o.lvl)[key].map(x=>{
      const e=WX_MAP.get(x),m=MAIN.has(x)&&o.place!=='ohne',i={ex:x,s:3,v:e.v,r:e.r,kg:0};
      if(e.m==='r'){if(x==='deadlift'){i.v=big?6:8;i.r=120}else if(m){i.v=big?8:12;i.r=big?90:60}else if(o.place!=='ohne'&&!['pullup','chinup','pushup'].includes(x)){i.v=12;i.r=60}}
      return i});
    while(it.length>3&&est(it)>o.min)it.pop();
    if(est(it)>o.min)it.forEach(i=>{i.s=2});
    if(o.lvl>0)for(const i of it.slice(0,2)){i.s++;if(est(it)>o.min){i.s--;break}}
    return it;
  }
  const MOB=[['cat','child','dog','hipflexor','quad','calf','forward'],['cat','birddog','cobra','child','seatfold','kneechest','hipflexor']];
  function mob(n,o,est){const it=MOB[n%2].map(x=>{const e=WX_MAP.get(x);return{ex:x,s:2,v:e.v,r:e.r,kg:0}}),m=Math.min(o.min,30);while(it.length>4&&est(it)>m)it.pop();return it}
  /* Sätze je Woche: Einsteiger starten mit zwei, in der Entlastungswoche einer weniger */
  const wlist=(l,o,wk)=>(l||[]).map(i=>Object.assign({},i,{s:easy(o,wk)?Math.max(1,i.s-1):wk===1&&!o.lvl?Math.min(2,i.s):i.s}));

  /* ---------- Wochen ---------- */
  const easy=(o,wk)=>wk%4===0&&!(o.goal==='lauf'&&wk>=o.weeks-1);
  function phase(o,wk){
    if(o.goal==='lauf'&&wk===o.weeks)return['Zielwoche','Wenig Umfang, frische Beine. Am Ende steht dein Lauf.'];
    if(o.goal==='lauf'&&wk===o.weeks-1)return['Ausruhen vor dem Ziel','Der Umfang sinkt, damit du erholt am Start stehst.'];
    if(easy(o,wk))return['Entlastung','Bewusst weniger. In dieser Woche erholt sich dein Körper und wird stärker.'];
    const q=wk/o.weeks;return q<=.34?['Grundlage','Ruhig anfangen und die Bewegungen sauber lernen.']:q<=.7?['Aufbau','Schritt für Schritt etwas mehr als in den Wochen davor.']:['Festigen','Du hältst das neue Niveau und merkst, was schon geht.'];
  }

  /* ---------- Ausdauer: Abschnitte [Name, Sekunden, Stufe 1 locker bis 3 zügig, Hinweis] ---------- */
  const WR=[[1,2,8],[1.5,2,7],[2,2,7],[2,2,5],[3,2,6],[5,2,4],[8,2,3],[5,2,3],[10,2,3],[15,2,2],[20,0,1],[25,0,1]];     // Laufen und Gehen im Wechsel, Minuten
  const LONG={5:[25,45],10:[40,80],21:[60,130]},RACE={5:38,10:70,21:140};
  const S=(n,min,z,h='')=>({n,s:Math.round(min*60),z,h});
  const EASY={run:'So langsam, dass du dich noch unterhalten kannst.',walk:'Zügig, aber du kannst noch reden.',bike:'Lockerer Tritt, du kannst dich noch unterhalten.',rower:'Erst die Beine, dann Rücken, dann Arme. Etwa 20 bis 22 Züge pro Minute.',swim:'Ruhige Bahnen in deiner Lieblingslage. Nach ein bis zwei Bahnen kurz verschnaufen.',cross:'Aufrecht stehen, gleichmäßig treten.'};
  const FAST={run:'Zügig, nur noch kurze Sätze möglich.',walk:'So schnell du gehen kannst.',bike:'Mehr Widerstand, kräftiger Tritt.',rower:'Kräftiger Beinstoß, etwa 26 Züge pro Minute.',swim:'Schnelle Bahnen, am Rand kurz Pause.',cross:'Mehr Widerstand oder schnellerer Schritt.'};
  function segs(o,c,wk){
    const sp=sport(c,wk),last=o.goal==='lauf'&&wk===o.weeks,tap=o.goal==='lauf'&&wk>=o.weeks-1;let k=c.kind==='mix'?(wk%2||easy(o,wk)?'base':'int'):c.kind;
    if(k==='long'&&last)return{sp,k:'race',l:[S('Locker einlaufen',5,1,'Ganz entspannt, damit die Beine warm werden.'),S(`Dein Lauf: ${DIST[o.dist][0]}`,RACE[o.dist]-(o.lvl>1?RACE[o.dist]*.2:0),2,'Fang langsamer an, als du dich fühlst. '+(o.lvl?'':'Gehpausen sind völlig in Ordnung. ')+'Die Zeit ist nur ein Richtwert.'),S('Ausgehen',5,1)]};
    const fac=(.75+.25*clamp((wk-1)/(o.weeks*.6),0,1))*(easy(o,wk)?.75:1)*(tap?.7:1),T=Math.max(15,r5(o.min*fac));
    if(sp==='run'&&!o.lvl){
      let [r,g,n]=WR[clamp(wk,1,12)-1];if(last){r=5;g=2;n=2}
      const room=(o.goal==='lauf'?Math.max(o.min,45):o.min)-10;n=clamp(Math.floor((room+g)/(r+g)),1,n);r=Math.min(r,room);
      const l=[S('Zügig gehen',5,1,'Zum Aufwärmen.')];for(let i=0;i<n;i++){l.push(S('Laufen',r,2,'Langsam genug, dass du noch reden kannst.'));if(i<n-1&&g)l.push(S('Gehen',g,1,'Durchatmen.'))}
      return{sp,k:n>1?'wr':'base',l:l.concat(S('Ausgehen',5,1))};
    }
    if(k==='long'){const[a,b]=LONG[o.dist],q=clamp((wk-1)/(o.weeks-3),0,1);let L=a+(b-a)*q;if(easy(o,wk))L*=.75;if(tap)L=b*.55;return{sp,k,l:[S('Locker einlaufen',5,1),S('Langer Lauf',r5(L)-5,2,'Ganz ruhiges Tempo. Gehpausen sind erlaubt. Ab einer Stunde Wasser mitnehmen.')]}}
    if(k==='int'){
      const[on,off]=[[1,2],[2,2],[3,2]][o.lvl],n=clamp(Math.floor((T-12)/(on+off)),2,10),l=[S('Aufwärmen',8,1,'Ganz locker beginnen.')];
      for(let i=0;i<n;i++)l.push(S('Zügig',on,3,FAST[sp]),S('Locker',off,1,'Erholen, aber in Bewegung bleiben.'));
      l[l.length-1]=S('Auslaufen',5,1,'Ruhig ausklingen lassen.');if(sp!=='run')l[l.length-1].n='Ausklang';return{sp,k,l};
    }
    return{sp,k:'base',l:[S('Aufwärmen',5,1,'Ganz locker beginnen.'),S(sp==='run'?'Lockerer Lauf':SPORT[sp].n,T-10,2,EASY[sp]),S('Ausklang',5,1,'Langsam ausklingen lassen.')]};
  }
  const sport=(c,wk)=>c.C[c.S>=c.C.length?c.i%c.C.length:(c.i+(wk-1)*c.S)%c.C.length];
  const RN={base:'Lockerer Lauf',int:'Intervalle laufen',long:'Langer Lauf',wr:'Laufen mit Gehpausen'};
  const title=(o,x)=>x.k==='race'?`${DIST[o.dist][0]} laufen`:x.sp==='run'?RN[x.k]:SPORT[x.sp].n+(x.k==='int'?': Intervalle':': locker');

  /* ---------- Plan bauen ---------- */
  function mix(o){
    const C=o.sports.filter(s=>SPORT[s]),K=o.sports.includes('kraft'),M=o.sports.includes('mob'),N=o.days.length;
    let m=M?(K||C.length?(N>=3?1:0):N):0;if(m&&m<N&&o.goal==='beweglich'&&N>=5)m=2;
    const R=N-m,k=!K?0:!C.length?R:o.goal==='kraft'?R-Math.max(1,Math.round(R*.25)):['ausdauer','lauf'].includes(o.goal)?Math.max(1,Math.round(R*.33)):Math.ceil(R/2);
    return{k,c:R-k,m,C};
  }
  function build(o,est){
    const x=mix(o),N=o.days.length,days=o.days.slice().sort(),arr=Array(N).fill(null),race=o.goal==='lauf',free=()=>arr.map((a,i)=>a?-1:i).filter(i=>i>=0),place=(n,f)=>{const l=free();for(let j=0;j<n;j++)arr[l[Math.floor((j+.5)*l.length/n)]]=f(j)};
    let c=x.c;
    const RC=race?['run']:x.C,other=race?x.C.filter(s=>s!=='run'):[];
    if(race&&c){arr[N-1]={typ:'cardio',cd:{kind:'long',C:['run'],i:0,S:1}};c--}
    const mobs=x.m,ks=split(x.k,o.lvl);
    place(x.k,j=>({typ:'kraft',n:SN[ks[j]],list:kraft(ks[j],o,est)}));
    if(x.k===6)arr.filter(a=>a&&a.typ==='kraft').slice(3).forEach(a=>{a.n+=' (2)'});
    place(mobs,j=>({typ:'mob',n:'Beweglichkeit '+'AB'[j%2],list:mob(j,o,est)}));
    const KI=race?['base','int','base','base']:c===1?['mix']:['base','int','base','int','base','base'];
    place(c,j=>({typ:'cardio',cd:race&&other.length&&j===c-1&&c>=2?{kind:'base',C:other,i:0,S:1}:{kind:KI[j],C:RC,i:j,S:c}}));
    // gewählte Sportarten, für die in keiner Woche Platz ist
    const seen=new Set(arr.flatMap(a=>a.cd?[...Array(o.weeks)].map((_,w)=>sport(a.cd,w+1)):[a.typ]));
    return{list:arr.map((a,i)=>Object.assign(a,{day:days[i]})),cut:o.sports.filter(s=>!seen.has(s)).map(s=>SPORT[s]?SPORT[s].n:s==='mob'?'Beweglichkeit':'Krafttraining')};
  }
  const min=l=>Math.round(l.reduce((s,x)=>s+x.s,0)/60);
  const name=o=>o.goal==='lauf'?`${DIST[o.dist][0]} laufen`:GOALS[o.goal][0];
  /* Was beim Auswählen nicht zusammenpasst, wird hier geradegezogen */
  function fix(o){
    if(o.goal==='lauf'){if(!o.sports.includes('run'))o.sports.push('run');if(!DIST[o.dist]||DIST[o.dist][2]>o.lvl)o.dist=5;o.weeks=Math.max(num0(o.weeks),DIST[o.dist][1])}
    o.weeks=clamp(num0(o.weeks)||8,4,16);return o;
  }
  const num0=x=>+x||0;
  const spOf=n=>{const s=String(n||'').toLowerCase();return /lauf|jogg/.test(s)?'run':/rad|bike|ergometer|spinning/.test(s)?'bike':/ruder/.test(s)?'rower':/schwimm/.test(s)?'swim':/crosstrainer|ellipt/.test(s)?'cross':/geh|spazier|walk|wander/.test(s)?'walk':''};
  return{GOALS,LVL,PLACE,DIST,build,segs,title,phase,easy,wlist,min,name,fix,mix,spOf,sport};
})();
