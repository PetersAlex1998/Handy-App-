'use strict';
/* Trend und Prognose zum Zielgewicht (Fenster „prog“, von der Seite „Gewicht“ aus). Speichert nichts, rechnet immer frisch.
   Trend = Ausgleichsgerade durch alle Messungen der letzten 28 Tage, ab 2 Messungen mit mindestens 5 Tagen Abstand. Je mehr Messungen, desto genauer.
   Davor zeigt die Prognose nur, was mit dem Kalorienziel möglich wäre. Der Verbrauch sinkt mit dem Gewicht, deshalb wird die Kurve flacher. */
const Forecast=(()=>{
  const C=Fit.core,{num,r1,de,F,goal,prof,weights,trendW,planW,dist,lang,kurz,sgn,path,KG}=C;
  const TITLE={prog:'Prognose'},MAX=1095;
  const wk=n=>{n=Math.abs(n);return n<14?n+(n===1?' Tag':' Tage'):n<70?Math.round(n/7)+' Wochen':Math.round(n/30.4)+' Monate'};
  // Gewicht Tag für Tag: D = Defizit heute in kcal, k = kcal weniger Verbrauch je verlorenem kg
  function run(w0,D,k,gw){const l=[w0];let w=w0,hit=-1;for(let i=1;i<=MAX;i++){w-=(D-k*(w0-w))/KG;l.push(w);if(w<=gw+.05){hit=i;break}}return{l,hit}}
  const TQ=[0,3.1,1.9,1.6,1.5,1.5,1.4];                           // Streubreite für etwa 80 % Sicherheit, je weniger Messungen, desto breiter
  function tempo(){
    const W=weights().filter(x=>x.d>addDays(today(),-28)),n=W.length,span=n>1?dist(W[0].d,W[n-1].d):0;if(span<5)return null;
    const x=W.map(q=>dist(W[0].d,q.d)),mx=x.reduce((a,b)=>a+b,0)/n,my=W.reduce((a,q)=>a+q.w,0)/n,sxx=x.reduce((a,v)=>a+(v-mx)**2,0),s=x.reduce((a,v,i)=>a+(v-mx)*(W[i].w-my),0)/sxx;
    const se=n>2?Math.sqrt(x.reduce((a,v,i)=>a+(W[i].w-my-s*(v-mx))**2,0)/(n-2)/sxx)*(TQ[n-2]||1.3):null;
    return{n,span,s,se,wk:r1(s*7),q:n>=8&&span>=18?2:n>=5&&span>=14?1:0};
  }
  const QT=['noch grob','schon brauchbar','gut'];
  const line=()=>{const t=tempo();return t?`Trend: <b>${sgn(t.wk)} pro Woche</b>, ${QT[t.q]} (${t.n} Messungen)`:weights().length?'Dein Trend erscheint ab zwei Messungen mit fünf Tagen Abstand.':''};
  function basis(w,g){
    const cap=w*.01*KG/7,k=10*(g.c?g.c.act:1.45),t=tempo(),lim=D=>Math.max(-cap,Math.min(D,cap));
    const D0=g.c?g.man?g.c.tdee-g.kcal:g.c.def:0,goalD=D0>0?{D:lim(D0),k:g.man?k:0}:null;
    if(t){const D=-t.s*KG;return Object.assign({kind:'w',k,D:lim(D),hi:t.se===null?null:lim(D+t.se*KG),lo:t.se===null?null:lim(D-t.se*KG),cap:Math.abs(D)>cap,goalD},t)}
    return goalD?Object.assign({kind:'z'},goalD):{kind:''};
  }
  function calc(){
    const p=prof(),gw=num(p.gw),w=trendW(),g=goal();if(!gw||!w||p.goal==='halten'||C.curW()<=gw||w<=gw)return null;
    const t=today(),b=basis(w,g),by=p.by&&p.by>t?p.by:'',pl=g.c&&g.c.plan&&by?g.c.plan:null,o={p,gw,w,g,b,by,pl};
    if(b.kind){
      const r=run(w,b.D,b.k,gw);o.l=r.l;o.hit=r.hit>0?addDays(t,r.hit):'';o.rate=-b.D*7/KG;
      const a=i=>o.l[Math.min(i,o.l.length-1)];if(by){o.atBy=r1(Math.max(gw,a(dist(t,by))));o.late=o.hit?dist(by,o.hit):null}
      if(b.kind==='w'&&b.goalD){const z=run(w,b.goalD.D,b.goalD.k,gw).hit;if(z>0)o.can=addDays(t,z)}
      if(b.kind==='w'&&o.hit&&b.hi!==null){const e=run(w,b.hi,b.k,gw).hit,s=run(w,b.lo,b.k,gw).hit;o.rng=[addDays(t,e),s>0?addDays(t,s):'']}
    }
    o.sure=b.kind==='w'&&b.q>0;o.ok=!!o.hit&&(!by||o.late<=14);o.up=b.kind==='w'&&o.rate>=-.05;   // up: kein Weg zum Ziel, dann nur acht Wochen vorausschauen
    if(by)o.need=-(w-gw)/dist(t,by)*7;
    if(pl){o.soll=r1(planW(pl,t));o.di=r1(w-o.soll)}
    return o;
  }
  const late=o=>o.late===null?'':Math.abs(o.late)<=7?'pünktlich zu deinem Termin':`${wk(o.late)} ${o.late>0?'nach':'vor'} deinem Termin`;

  /* ---------- Karte auf der Seite „Gewicht“ ---------- */
  function card(){
    const o=calc();if(!o)return'';const k=o.b.kind,yr=d=>kurz(d)+(d.slice(0,4)!==today().slice(0,4)?' '+d.slice(0,4):''),kg=de(o.gw,1)+' kg';
    const [a,b]=!k?['Wann erreiche ich mein Ziel?','Dafür fehlen noch Angaben']
      :k==='z'?[`${kg} möglich am ${yr(o.hit||addDays(today(),MAX))}`,'Wenn du dein Kalorienziel einhältst']
      :o.rate>.05?['Noch nicht auf Kurs','Dein Trend zeigt gerade nach oben']
      :o.rate>=-.05?['Noch nicht auf Kurs','Dein Gewicht steht gerade still']
      :!o.hit?['Noch nicht auf Kurs',`Bei diesem Tempo nicht bis ${kg}`]
      :[`${kg} etwa am ${yr(o.hit)}`,o.by?late(o).replace(/^./,x=>x.toUpperCase()):'Bei deinem aktuellen Tempo'];
    return F('open|prog',`<em>${ic('chart',22,1.8)}</em><span><small>Prognose${k==='w'&&!o.b.q?', noch grob':''}</small><b>${a}</b><small>${b}</small></span><i>${ic('chevR',18,2)}</i>`,'lqrow big fcrow');
  }
  // Satz unter der Überschrift: „auf Kurs“ nur, wenn das echte Tempo zum Termin reicht
  function status(left){
    const o=calc(),n=`Noch ${de(left,1)} kg bis zum Ziel.`;if(!o||o.b.kind!=='w')return n;
    return o.rate>.05?'Noch nicht auf Kurs: Der Trend zeigt nach oben.':o.rate>=-.05?'Dein Gewicht steht gerade still. '+n:!o.sure?'Die Richtung stimmt. '+n:o.ok?o.by?'Du bist auf Kurs für dein Ziel.':'Die Richtung stimmt. '+n:'Die Richtung stimmt, für deinen Termin aber zu langsam.';
  }

  /* ---------- Fenster ---------- */
  function chart(o){
    const t=today(),H=210,W=340,L=32,R=12,T=16,B=24,hist=weights().filter(x=>x.d>=addDays(t,-60)),mean=hist.map((x,i)=>{const q=hist.slice(0,i+1).filter(y=>y.d>addDays(x.d,-7));return{d:x.d,w:q.reduce((n,y)=>n+y.w,0)/q.length}});
    const d0=[hist.length?hist[0].d:t,o.pl?o.pl.from:t].sort()[0]<addDays(t,-60)?addDays(t,-60):[hist.length?hist[0].d:t,o.pl?o.pl.from:t].sort()[0];
    let d1=[o.hit||'',o.by].sort().pop()||addDays(t,180);if(!o.hit&&o.l)d1=[d1,addDays(t,120)].sort().pop();
    const N=dist(t,d1),at=i=>o.l[Math.min(i,o.l.length-1)],fc=[];if(o.l){const e=o.hit?dist(t,o.hit):o.up?Math.min(56,N):N;for(let i=0;i<=24;i++){const j=Math.round(e*i/24);fc.push([addDays(t,j),at(j)])}}
    const vs=hist.map(x=>x.w).concat(o.gw,o.w,fc.map(x=>x[1]),o.pl?[o.pl.w0]:[]),lo=Math.floor(Math.min(...vs)-1),hi=Math.ceil(Math.max(...vs)+.5),all=Math.max(1,dist(d0,d1));
    const X=d=>r1(L+dist(d0,d)/all*(W-L-R)),Y=v=>r1(T+(hi-v)/(hi-lo)*(H-T-B)),mid=Math.round((hi+o.gw)/2),my=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{month:'short',year:'2-digit'});
    const pf=o.pl?(o.pl.from<d0?d0:o.pl.from):'',tip=[];
    for(let i=0;i<=N;i+=Math.max(1,Math.round(N/40)))tip.push([X(addDays(t,i)),0,`${kurz(addDays(t,i))} ${addDays(t,i).slice(0,4)}: ${o.l&&(!o.up||i<=56)?'Prognose '+de(r1(Math.max(o.hit?o.gw:0,at(i))),1)+' kg':''}${o.pl?(o.l&&(!o.up||i<=56)?', ':'')+'Plan '+de(r1(planW(o.pl,addDays(t,i))),1)+' kg':''}`]);
    return `<div class="fchart fc2" data-chart="${esc(JSON.stringify(tip))}"><p class="fcap" aria-live="polite">Tippe in die Kurve, um einzelne Tage zu sehen.</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf, Prognose und Plan bis ${de(o.gw,1)} Kilogramm">
      ${[hi,mid].map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('')}
      <line x1="${L}" x2="${W-R}" y1="${Y(o.gw)}" y2="${Y(o.gw)}" class="zl"/><text x="${L-6}" y="${Y(o.gw)+4}" text-anchor="end" class="zt">${de(o.gw,1)}</text>
      <line x1="${X(t)}" x2="${X(t)}" y1="${T}" y2="${H-B}" class="td"/><text x="${X(t)}" y="${H-7}" text-anchor="${X(t)<L+20?'start':'middle'}">Heute</text><text x="${W-R}" y="${H-7}" text-anchor="end">${my(d1)}</text>
      ${o.pl?`<path d="M${X(pf)} ${Y(planW(o.pl,pf))}L${X(o.by)} ${Y(o.gw)}" class="pl"/><circle cx="${X(o.by)}" cy="${Y(o.gw)}" r="4.5" class="ple"/>`:''}
      ${hist.map(x=>`<circle cx="${X(x.d)}" cy="${Y(x.w)}" r="2.2" class="raw"/>`).join('')}
      ${mean.length>1?`<path d="${path(mean.map(x=>[X(x.d),Y(x.w)]))}" class="tl"/>`:''}
      ${fc.length?`<path d="${path(fc.map(x=>[X(x[0]),Y(x[1])]))}" class="tl fd"/>`:''}<circle cx="${X(t)}" cy="${Y(o.w)}" r="4.5" class="end"/>${o.hit?`<circle cx="${X(o.hit)}" cy="${Y(o.gw)}" r="4.5" class="end"/>`:''}
      <line class="xh" y1="${T}" y2="${H-B}" x1="0" x2="0" visibility="hidden"/></svg></div><p class="fcl"><span><i></i>Dein Wochenschnitt</span>${o.l?'<span><i class="d"></i>Prognose</span>':''}${o.pl?'<span><i class="p"></i>Plan</span>':''}<span><i class="z"></i>Ziel</span></p>`;
  }
  const row=(a,b,c='')=>`<div class="rrow"><span class="rn">${a}${c?`<small>${c}</small>`:''}</span><span class="ra"><b>${b}</b></span></div>`;
  const wait='Ab zwei Messungen mit fünf Tagen Abstand rechnet die Prognose mit deiner echten Entwicklung.';
  function body(k){
    if(k!=='prog')return'';
    const o=calc();if(!o)return`<p class="hint">Für eine Prognose brauche ich dein Gewicht und ein Zielgewicht.</p>${F('open|profile','Ziel festlegen','btn main')}`;
    const b=o.b,g=C.big;let h='';
    if(!b.kind)return `<p class="hint" style="margin:0 0 10px">Für eine Prognose fehlen noch Angaben wie Größe und Geburtsjahr. ${wait}</p>${F('open|profile','Angaben ergänzen','btn main')}`;
    if(o.hit)h+=g(lang(o.hit),'',`${b.kind==='z'?'So früh ist':b.kind==='w'&&!b.q?'Erste grobe Schätzung für':'Dann bist du voraussichtlich bei'} ${de(o.gw,1)} kg${b.kind==='z'?' möglich, wenn du dein Kalorienziel einhältst':''}${o.by?`, ${late(o)}`:''}.${o.rng?o.rng[1]?my2(o.rng[0])!==my2(o.rng[1])?` Wahrscheinlich ist die Zeit von ${my2(o.rng[0])} bis ${my2(o.rng[1])}.`:'':` Frühestens im ${my2(o.rng[0])}, es kann aber auch deutlich länger dauern.`:''}`);
    else{const e=o.l[o.l.length-1];h+=`<div class="hbig"><b class="fcn">${o.rate>=-.05?o.rate>.05?'Gerade geht es nach oben':'Gerade bleibt dein Gewicht gleich':'So reicht es noch nicht'}</b></div><p class="hsub">${o.rate>=-.05?`So kommst du nicht auf ${de(o.gw,1)} kg. Unten steht, welches Tempo du brauchst.`:`Bei deinem Tempo pendelt sich dein Gewicht bei etwa ${de(Math.round(e))} kg ein, weil dein Körper dann weniger verbraucht.`}</p>`}
    h+=chart(o)+`<div class="progr">${row('Dein Tempo',sgn(r1(o.rate))+' pro Woche',b.kind==='w'?`aus ${b.n} Messungen in ${b.span} Tagen`:'mit deinem Kalorienziel')}`;
    if(o.by)h+=row('Nötiges Tempo',sgn(r1(o.need))+' pro Woche',`für ${de(o.gw,1)} kg am ${lang(o.by)}`);
    if(o.pl)h+=row('Heute laut Plan',de(o.soll,1)+' kg',`dein Wochenschnitt: ${de(o.w,1)} kg${o.di?`, ${de(Math.abs(o.di),1)} kg ${o.di>0?'darüber':'darunter'}`:''}`);
    if(o.up)h+=row('In acht Wochen',de(r1(o.l[56]),1)+' kg','wenn es so weitergeht');
    else if(o.by&&(!o.hit||o.late>7))h+=row(`Am ${kurz(o.by)} voraussichtlich`,de(o.atBy,1)+' kg',o.atBy-o.gw>=.1?`${de(r1(o.atBy-o.gw),1)} kg über deinem Ziel`:'Ziel erreicht');
    if(o.can&&!o.ok)h+=row('Mit deinem Kalorienziel',kurz(o.can)+' '+o.can.slice(0,4),`${de(o.g.kcal)} kcal am Tag, so früh wäre es möglich`);
    h+='</div>';
    if(o.by&&b.kind!=='z'){
      const m=Math.round((o.rate-o.need)*KG/7/10)*10,mx=o.w*.01;
      if(-o.need>mx)h+=`<p class="wnote">Bis ${lang(o.by)} müsstest du mehr als 1 % deines Gewichts pro Woche verlieren. Das ist zu schnell. Wähle lieber einen späteren Termin.</p>`;
      else if(!o.sure)h+='<p class="wnote">Wieg dich zwei- bis dreimal pro Woche, am besten morgens. Dann siehst du hier bald, ob du wirklich auf Kurs bist.</p>';
      else if(m>=50)h+=`<p class="wnote">Für deinen Termin fehlen etwa <b>${de(m)} kcal pro Tag</b>, durch weniger Essen, mehr Bewegung oder beides.</p>`;
      else if(o.ok)h+='<p class="wnote">Dein Tempo passt zu deinem Termin. Weiter so!</p>';
    }
    h+=b.kind==='w'?`<div class="fcq"><span>Genauigkeit: ${QT[b.q]}</span><span class="fcd" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<=b.q?'on':''}"></i>`).join('')}</span></div><p class="hint">${b.q===2?'Der Trend stützt sich auf genug Messungen.':b.q?'Mit acht Messungen in drei Wochen wird der Trend richtig verlässlich.':'Bei so wenigen Messungen kann ein einzelner Tag mit viel Wasser die Richtung noch drehen. Mit jeder Messung wird der Trend genauer.'}`:`<p class="hint">Das ist noch nicht deine echte Entwicklung, sondern was mit ${de(o.g.kcal)} kcal am Tag möglich ist. ${wait}`;
    h+=`${b.cap?' Gerechnet wird mit höchstens 1 % Gewicht pro Woche.':''}${b.k&&o.rate<-.05?' Je weniger du wiegst, desto weniger verbrauchst du. Deshalb wird die Kurve flacher.':''}</p>`;
    if(o.di>1)h+=F('replan','Plan ab heute neu berechnen','btn');
    return h+F('open|profile','Ziel oder Termin ändern','btn');
  }
  const my2=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{month:'long',year:'numeric'});
  return{TITLE,card,body,calc,tempo,line,status};
})();
