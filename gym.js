'use strict';
/* Trainingsmodul: Start, Fortschritt und Übungen. Rechnet nur mit dem, was Train gespeichert hat (move[].log = [{e,s:[[Wdh. oder Sekunden,kg]]}]). */
const Gym=(()=>{
  const C=Fit.core,{num,r1,de,day,dates,list,F,bar,bars,big}=C,X=Train.X,{exOf,pic,amt,plural,WD}=X;
  let tab='start',ch='min',all=false,pw=0;
  const sd=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'}),dm=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'numeric'});
  const monday=d=>addDays(d,-dowIdx(d)),dist=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5),ago=n=>n<1?'heute':n===1?'gestern':`vor ${n} Tagen`;
  const moves=()=>dates().flatMap(d=>(day(d).move||[]).map(m=>({d,m})));
  const volOf=l=>(l||[]).reduce((s,x)=>s+(exOf(x.e).m==='r'?x.s.reduce((a,[v,k])=>a+num(v)*num(k),0):0),0);
  const setsOf=l=>(l||[]).reduce((s,x)=>s+x.s.length,0);
  const rm=s=>Math.max(0,...s.filter(([v,k])=>k>0&&v>0&&v<=12).map(([v,k])=>v<2?k:k*(1+v/30)));      // Epley, nur bis 12 Wiederholungen brauchbar
  const top=s=>{const k=Math.max(0,...s.map(x=>num(x[1])));return{k,v:Math.max(0,...s.filter(x=>num(x[1])===k).map(x=>num(x[0])))}};
  const better=(a,b)=>a.k>b.k||(a.k===b.k&&a.v>b.v);
  const topTxt=(e,t)=>t.k?`${de(t.k,1)} kg × ${de(t.v)}`:amt(e,t.v);
  function bests(){
    const m=new Map();
    moves().forEach(({d,m:x})=>(x.log||[]).forEach(l=>{const t=top(l.s);if(!t.v)return;const o=m.get(l.e)||{k:0,v:0,n:0,rm:0,d};o.n++;o.rm=Math.max(o.rm,rm(l.s));if(better(t,o))Object.assign(o,t,{d});m.set(l.e,o)}));
    return m;
  }
  /* Neue Bestwerte einer Einheit, verglichen mit allem davor. Das erste Mal zählt nicht als Rekord. */
  function records(log){const b=bests();return log.map(x=>({e:exOf(x.e),t:top(x.s),o:b.get(x.e)})).filter(x=>x.o&&better(x.t,x.o)).map(x=>`${x.e.n}: ${topTxt(x.e,x.t)}`)}

  /* ---------- Muskeln: Sätze der letzten Tage, helfende Muskeln zählen halb ---------- */
  const BIG=['chest','lats','rhomb','sdelt','abs','glute','quads','hams'];
  function load(mv,n){const f=addDays(today(),-n),o={};mv.filter(x=>x.d>f).forEach(x=>(x.m.log||[]).forEach(l=>{const[a,b]=wxMus(exOf(l.e));a.forEach(k=>o[k]=(o[k]||0)+l.s.length);b.forEach(k=>o[k]=(o[k]||0)+l.s.length/2)}));return o}
  function muscles(mv,n,list){
    const o=load(mv,n),ks=Object.keys(o).sort((a,b)=>o[b]-o[a]),mx=o[ks[0]]||1,lev={},miss=BIG.filter(k=>!o[k]);ks.forEach(k=>lev[k]=.25+.75*o[k]/mx);
    return `<div class="sec"><h2>Trainierte Muskeln</h2><span class="meta">${n===7?'letzte 7 Tage':'Sätze in 4 Wochen'}</span></div><div class="card mus mcard">${wxBody(lev)}${list?`<div class="mgr">${ks.slice(0,8).map(k=>`<div><span>${WX_MU[k]}</span>${bar(o[k],mx,WX_MU[k]+': '+de(o[k],1)+' Sätze')}<b>${de(o[k],1)}</b></div>`).join('')}</div>`:''}<p class="mnote">${!ks.length?'In den letzten 7 Tagen noch kein Training mit Sätzen.':miss.length?`Noch nicht dabei: <b>${miss.slice(0,4).map(k=>WX_MU[k]).join(', ')}</b>`:'Alle großen Muskeln waren dabei.'}</p>${list?'<p class="mnote">Helfende Muskeln zählen als halber Satz.</p>':F('gtab|prog','Zum Fortschritt','link')}</div>`;
  }

  /* ---------- Trainingsplan ---------- */
  const wd=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:'long'});
  const nm=d=>addDays(monday(d),7);
  const prog=()=>{const l=list('prog:').map(([id,o])=>Object.assign({},o,{id})).sort((a,b)=>num(b.id)-num(a.id));return l[0]||null};
  const over=o=>today()>=Coins.endOf(o);
  const sessions=(o,d)=>list('plan:').filter(([,p])=>p.prg===o.id).map(([id,p])=>X.at(Object.assign({},p,{id}),d));
  /* alle Einheiten einer Planwoche mit Datum, auch die inzwischen geänderten Tage der Vergangenheit */
  function weekRows(o,wk){
    const m=Coins.wkStart(o,wk),out=[];
    for(let i=0;i<7;i++){const d=addDays(m,i);Train.planned(d).filter(p=>o.ids.includes(p.id)).forEach(p=>out.push({d,p,m:Train.doneOf(d,p.id)}))}
    // an einem anderen Tag der Woche nachgeholt
    out.filter(x=>!x.m).forEach(x=>{for(let i=0;i<7&&!x.m;i++){const d=addDays(m,i);if(!out.some(y=>y!==x&&y.d===d&&y.p.id===x.p.id)){x.m=Train.doneOf(d,x.p.id);if(x.m)x.md=d}}});
    return out;
  }
  const sIcon=p=>p.segs?'flame':p.typ==='mob'?'sun':'dumb';
  const sRow=(x,t)=>F(`ps|${x.p.id}|${x.d}`,`${pic(X.lead(x.p),false,'mini')}<span class="st"><small>${x.d===t?'Heute':wd(x.d)}, ${dm(x.d)}</small><b>${esc(x.p.n)}</b><small>${x.m?`${de(x.m.min)} Min. geschafft${x.md?' am '+wd(x.md):''}`:X.psub(x.p)}</small></span>${x.m?`<i class="tick">${ic('check',16,3)}</i>`:x.d<t?'<small class="opn">offen</small>':ic('chevR',18,2)}`,'srow');
  const planPct=o=>{let n=0,k=0;const end=Coins.endOf(o);for(let d=o.start;d<end;d=addDays(d,1)){const l=Train.planned(d).filter(p=>o.ids.includes(p.id));n+=l.length}moves().forEach(x=>{if(x.d>=o.start&&x.d<end&&o.ids.some(i=>i===String(x.m.p)))k++});return{n,k:Math.min(k,n)}};
  const planCard=(o,t)=>{
    if(over(o)){const q=planPct(o);return `<div class="card fcard pcard"><small>Plan abgeschlossen</small><h3>${esc(o.n)}</h3><p>${q.k} von ${q.n} Einheiten geschafft. ${q.k>=q.n*.7?'Stark durchgezogen.':'Jede davon zählt.'} Zeit für den nächsten Plan.</p>${F('wiz','Nächsten Plan erstellen','btn main')}</div>`}
    const wk=X.wkOf(o,t),[ph]=Coach.phase(o,wk),later=o.start>t;
    return `<div class="card fcard pcard">${F('gtab|plan',`<span><small>Mein Trainingsplan</small><h3>${esc(o.n)}</h3><small>${later?`Start am ${sd(o.start)}`:`Woche ${wk} von ${o.weeks} · ${ph}`}</small></span>${ic('chevR',20,2)}`,'phead')}${bar(later?0:wk,o.weeks,'Planwoche')}</div>`;
  };
  function planHTML(){
    const o=prog(),t=today(),own=X.plans().filter(p=>!p.prg);let h='';
    if(!o)h+=`<section class="day0 gym0 hero pintro"><small>Trainingsplan</small><h2>Dein Plan, passend zu dir</h2><p>Du sagst mir dein Ziel, was du gern machst und wann du Zeit hast. Daraus entsteht ein Plan über mehrere Wochen, mit Kraft, Laufen, Rudern, Schwimmen oder was du magst.</p>${F('wiz',ic('plus',18,2.2)+' Plan erstellen','d0b')}</section>`;
    else if(over(o))h+=planCard(o,t);
    else{
      const cur=X.wkOf(o,t);if(!pw||pw>o.weeks)pw=cur;
      const ses=[...Array(o.weeks)].map((_,i)=>sessions(o,addDays(Coins.wkStart(o,i+1),6)).reduce((s,p)=>s+X.pmin(p),0)),mx=Math.max(...ses,1),[ph,pt]=Coach.phase(o,pw),rows=weekRows(o,pw),m=Coins.wkStart(o,pw);
      h+=`<div class="card fcard pcard"><small>Mein Trainingsplan</small><h3>${esc(o.n)}</h3><p>${o.weeks} Wochen, bis ${sd(addDays(Coins.endOf(o),-1))}${Coins.endOf(o)!==o.end?', durch deine Auszeit verschoben':''}</p><div class="wbars">${ses.map((v,i)=>F('pw|'+(i+1),`<i style="height:${Math.round(12+52*v/mx)}px"></i><small>${i+1}</small>`,`${i+1===pw?'on':''} ${i+1===cur?'cur':''} ${i+1<cur?'past':''}`,`aria-label="Woche ${i+1}, ${v} Minuten" aria-pressed="${i+1===pw}"`)).join('')}</div><p class="hint" style="margin:8px 0 0">Geplante Minuten je Woche. Antippen zum Ansehen.</p></div>`;
      h+=`<div class="sec"><h2>Woche ${pw}${pw===cur?', jetzt':''}</h2><span class="meta">${dm(m)} bis ${dm(addDays(m,6))}</span></div><div class="card"><b class="phn">${ph}</b><p class="hint" style="margin:2px 0 6px">${pt}</p>${rows.length?rows.map(x=>sRow(x,t)).join(''):'<p class="hint">In dieser Woche ist nichts geplant.</p>'}</div>`;
      h+=`<div class="frow2">${F('wizedit',ic('sliders',16,2)+' Anpassen','btn')}${F('pend','Plan beenden','btn')}</div>`;
    }
    h+=`<div class="sec"><h2>Eigene Einheiten</h2></div>`;
    h+=own.length?`<div class="card rowsc">${own.map(p=>{const dy=X.nowDays(p);return `<div class="ffood">${F('plan|'+p.id,`${pic(X.lead(p),false,'mini')}<span class="st"><b>${esc(p.n)}</b><small>${dy.length?dy.map(i=>WD[i]).join(', '):'Ohne feste Tage'} · ${X.psub(p)}</small></span>`,'srow')}${X.ready(p)&&!Train.getRun()?F('start|'+p.id,ic('play',16,2),'plb',`aria-label="${esc(p.n)} starten"`):''}</div>`}).join('')}</div>`:'<p class="hint" style="margin:0 2px">Hier kannst du dir zusätzlich selbst Einheiten zusammenstellen.</p>';
    return h+F('plan|',ic('plus',18,2.2)+' Eigene Einheit','btn');
  }

  /* ---------- Assistent: Schritt für Schritt zum Plan ---------- */
  const SP=()=>[['kraft','Krafttraining','bench'],...Object.entries(SPORT).map(([k,s])=>[k,s.n,s.ex]),['mob','Beweglichkeit','dog']];
  const steps=p=>['goal','sports','lvl'].concat(p.goal==='lauf'?['dist']:[],p.sports.includes('kraft')?['place']:[],['days','view']);
  const optB=(a,on,t,s,i)=>F(a,`${i?`<span class="ni">${ic(i,20,2)}</span>`:''}<span class="st"><b>${t}</b><small>${s}</small></span>${on?ic('check',18,2.8):''}`,'wopt'+(on?' on':''),`aria-pressed="${on}"`);
  const est=X.est,draft=p=>{const o=Coach.fix(Object.assign({},p,{sports:p.sports.slice(),days:p.days.slice()}));return Object.assign(o,{b:Coach.build(o,est)})};
  function wizHTML(p){
    const st=steps(p),k=st[p.step-1],nx=(ok,l='Weiter')=>`<div class="acts sticky">${p.step>1?F('wback','Zurück'):''}${F('wnext',l,'ok',ok?'':'disabled')}</div>`;
    let h=`<div class="wst" role="img" aria-label="Schritt ${p.step} von ${st.length}">${st.map((_,i)=>`<i class="${i<p.step?'on':''}"></i>`).join('')}</div>`;
    if(k==='goal')return h+`<h3 class="wq">Was ist dein wichtigstes Ziel?</h3>${Object.entries(Coach.GOALS).map(([g,[t,s,i]])=>optB('wset|goal|'+g,p.goal===g,t,s,i)).join('')}${nx(p.goal)}`;
    if(k==='sports')return h+`<h3 class="wq">Was möchtest du machen?</h3><p class="hint" style="margin:0 0 4px">Wähle alles, was du magst und wofür du Gelegenheit hast.${p.goal==='lauf'?' Laufen ist bei diesem Ziel immer dabei.':''}</p><div class="wgrid">${SP().map(([s,n,e])=>{const on=p.sports.includes(s);return F('wsp|'+s,`<img src="img/th/${e}.webp" alt=""><b>${n}</b>${on?`<i>${ic('check',14,3)}</i>`:''}`,on?'on':'',`aria-pressed="${on}"`)}).join('')}</div>${nx(p.sports.length)}`;
    if(k==='lvl')return h+`<h3 class="wq">Wie viel Erfahrung hast du?</h3><p class="hint" style="margin:0 0 4px">Im Zweifel lieber eine Stufe niedriger. Der Plan steigert sich von selbst.</p>${Coach.LVL.map(([t,s],i)=>optB('wset|lvl|'+i,p.lvl===i,t,s)).join('')}${nx(p.lvl!==null)}`;
    if(k==='dist')return h+`<h3 class="wq">Welche Strecke?</h3>${Object.entries(Coach.DIST).map(([d,[t,w,l]])=>p.lvl<l?`<div class="wopt off"><span class="st"><b>${t}</b><small>Erst nach den 5 km sinnvoll</small></span></div>`:optB('wset|dist|'+d,p.dist===+d,t,`${w} Wochen Vorbereitung`)).join('')}${nx(Coach.DIST[p.dist]&&Coach.DIST[p.dist][2]<=p.lvl)}`;
    if(k==='place')return h+`<h3 class="wq">Wo machst du Krafttraining?</h3>${Object.entries(Coach.PLACE).map(([g,[t,s]])=>optB('wset|place|'+g,p.place===g,t,s)).join('')}${nx(p.place)}`;
    if(k==='days')return h+`<h3 class="wq">Wann hast du Zeit?</h3><div class="dpick">${WD.map((w,i)=>F('wday|'+i,w,p.days.includes(i)?'on':'',`aria-label="${X.WDL[i]}" aria-pressed="${p.days.includes(i)}"`)).join('')}</div><p class="hint" style="margin:8px 0 0">${p.days.length<2?'Wähle mindestens zwei Tage.':p.days.length>6?'Ein Ruhetag pro Woche sollte bleiben. Nimm höchstens sechs Tage.':`${p.days.length} Einheiten pro Woche.`}</p><div class="lbl">Wie lange pro Einheit?</div><div class="mpick">${[20,30,45,60,75].map(m=>F('wset|min|'+m,m+' Min.','chip'+(p.min===m?' on':''),`aria-pressed="${p.min===m}"`)).join('')}</div>${p.goal==='lauf'?'':`<div class="lbl">Wie lange soll der Plan laufen?</div><div class="mpick">${[4,8,12].map(m=>F('wset|weeks|'+m,m+' Wochen','chip'+(p.weeks===m?' on':''),`aria-pressed="${p.weeks===m}"`)).join('')}</div>`}${p.edit?'':`<div class="lbl">Wann geht es los?</div><div class="mpick">${[['now','Heute'],['mon','Nächsten Montag']].map(([m,n])=>F('wset|st|'+m,n,'chip'+(p.st===m?' on':''),`aria-pressed="${p.st===m}"`)).join('')}</div>`}${nx(p.days.length>1&&p.days.length<7,'Plan ansehen')}`;
    // Vorschau
    const o=draft(p),l=o.b.list,W=p.pv||1,own=X.plans().filter(x=>!x.prg&&X.nowDays(x).length),sv=(x,wk)=>{if(x.cd){const q=Coach.segs(o,x.cd,wk);return{n:Coach.title(o,q),m:Coach.min(q.l),e:SPORT[q.sp].ex,s:''}}const q=Coach.wlist(x.list,o,wk);return{n:x.n,m:est(q),e:x.list[0].ex,s:plural(x.list.length,'Übung','Übungen')+', '}},tot=wk=>l.reduce((s,x)=>s+sv(x,wk).m,0),[ph,pt]=Coach.phase(o,W),hv=Math.max(...[...Array(o.weeks)].flatMap((_,i)=>l.map(x=>sv(x,i+1).m)));
    return h+`<h3 class="wq">Dein Plan: ${esc(Coach.name(o))}</h3><p class="hint" style="margin:0">${o.weeks} Wochen, ${l.length} Einheiten pro Woche. Woche 1: ${tot(1)} Minuten, später bis zu ${Math.max(...[...Array(o.weeks)].map((_,i)=>tot(i+1)))} Minuten.</p>
      <div class="wpv">${F('wpv|-1',ic('chevL',20,2),'',W>1?'aria-label="Woche davor"':'disabled aria-label="Woche davor"')}<span><b>Woche ${W}: ${ph}</b><small>${pt}</small></span>${F('wpv|1',ic('chevR',20,2),'',W<o.weeks?'aria-label="Woche danach"':'disabled aria-label="Woche danach"')}</div>
      ${l.map(x=>{const q=sv(x,W);return `<div class="srow"><img class="fig mini ph" src="img/th/${q.e}.webp" alt=""><span class="st"><small>${X.WDL[x.day]}</small><b>${esc(q.n)}</b><small>${q.s}ca. ${q.m} Min.</small></span></div>`}).join('')}
      ${hv>o.min+10?`<p class="wnote">Für dein Ziel werden einzelne Läufe länger als ${o.min} Minuten, im Höchstfall etwa ${hv}.</p>`:''}${o.b.cut.length?`<p class="wnote">Bei ${l.length} Tagen ist kein Platz für: <b>${o.b.cut.join(', ')}</b>. Mit mehr Tagen kommt es dazu.</p>`:''}
      ${own.length?F('wpause',`<span class="st"><b>Bisherige Einheiten pausieren</b><small>${own.map(x=>esc(x.n)).join(', ')}: bleibt erhalten, aber ohne feste Tage</small></span><i class="tg ${p.pause?'on':''}"></i>`,'srow',`role="switch" aria-checked="${!!p.pause}"`):''}
      <p class="hint" style="margin:12px 0 0">Der Plan ist ein Vorschlag nach gängigen Trainingsregeln. Bei Beschwerden oder Vorerkrankungen kläre den Einstieg bitte vorher ärztlich ab. Übungen und Tage kannst du danach ändern.</p>${nx(true,p.edit?'Änderungen übernehmen':'Plan übernehmen')}`;
  }
  const cl=x=>JSON.parse(JSON.stringify(x));
  function apply(p){
    const t=today(),o=draft(p),old=prog(),ed2=p.edit&&old?old:null,snap=new Map(),keep=id=>{if(!snap.has(id))snap.set(id,cl(C.rec(id)))};
    let start=p.st==='mon'?nm(t):t;if(ed2){start=old.start>t?old.start:t}
    const kd=!!old&&start===t&&(day(t).move||[]).some(m=>old.ids.includes(String(m.p)));if(kd)start=addDays(t,1);      // heutige Einheit ist schon erledigt
    const from=ed2?old.from:monday(start),end=addDays(from,o.weeks*7),pid=String(uid()),ids=[];
    if(old){keep('prog:'+old.id);C.edit('prog:'+old.id,x=>{x.del=1});list('plan:').filter(([,x])=>x.prg===old.id).forEach(([id])=>{keep('plan:'+id);C.edit('plan:'+id,x=>{x.del=1;x.hist=(x.hist||[]).filter(h=>h[0]<=t);if(kd)x.hist.push([start,[]]);else X.setDays(x,[])})})}
    if(p.pause)X.plans().filter(x=>!x.prg&&X.nowDays(x).length).forEach(x=>{keep('plan:'+x.id);C.edit('plan:'+x.id,q=>X.setDays(q,[]))});
    o.b.list.forEach(x=>{const id=String(uid());ids.push(id);C.edit('plan:'+id,q=>{Object.assign(q,{n:x.n||SPORT[Coach.sport(x.cd,1)].n,typ:x.typ,prg:pid,end,hist:[[start,[x.day]],[end,[]]]},x.cd?{cd:x.cd}:{list:x.list})})});
    C.edit('prog:'+pid,q=>Object.assign(q,{n:Coach.name(o),goal:o.goal,sports:o.sports,lvl:o.lvl,place:o.place||'',days:o.days,min:o.min,weeks:o.weeks,dist:o.dist||0,from,start:ed2&&old.start<start?old.start:start,end,ids:ed2?old.ids.concat(ids):ids}));
    let gid='';if(o.goal==='lauf'&&!list('goal:').some(([,g])=>g.ty==='dist'&&g.sp==='run'&&g.to>=o.dist)){gid='goal:'+uid();C.edit(gid,g=>Object.assign(g,{ty:'dist',sp:'run',to:o.dist===21?21.1:o.dist,base:far('run')}))}
    pw=0;C.render();
    toastUndo(ed2?'Plan angepasst':start>t?`Plan steht. Los geht es am ${wd(start)}.`:'Plan steht. Los geht’s!',()=>{
      ['prog:'+pid].concat(ids.map(i=>'plan:'+i),gid||[]).forEach(id=>C.edit(id,x=>{x.del=1;if(x.hist)x.hist=[]}));
      snap.forEach((v,id)=>C.edit(id,x=>{Object.keys(x).forEach(k=>delete x[k]);Object.assign(x,v)}));pw=0});
  }

  /* ---------- Ziele ---------- */
  const far=sp=>Math.max(0,...moves().filter(x=>x.m.sp===sp).map(x=>num(x.m.km)));
  const GT={lift:'Gewicht steigern',dist:'Strecke schaffen',pace:'Schneller werden',month:'Strecke pro Monat'};
  function gInfo(g){
    if(g.ty==='lift'){const e=exOf(g.ex),c=(bests().get(g.ex)||{}).k||0;return{n:e.n,c,ct:`${de(c,1)} von ${de(g.to,1)} kg`}}
    const sp=SPORT[g.sp]||SPORT.run;
    if(g.ty==='dist'){const c=far(g.sp);return{n:`${X.kmTxt(g.sp,g.to)} ${sp.n}`,c,ct:c?`weiteste Strecke ${X.kmTxt(g.sp,c)}`:'Noch keine Strecke eingetragen'}}
    if(g.ty==='month'){const m=today().slice(0,7),c=moves().filter(x=>x.m.sp===g.sp&&x.d.slice(0,7)===m).reduce((s,x)=>s+num(x.m.km),0);return{n:`${sp.n}: ${X.kmTxt(g.sp,g.to)} im Monat`,c,ct:`${X.kmTxt(g.sp,c)} in diesem Monat`}}
    const r=moves().filter(x=>x.m.sp===g.sp&&num(x.m.km)>=g.km*.98).map(x=>x.m.min/x.m.km*g.km),c=r.length?Math.min(...r):0;
    return{n:`${X.kmTxt(g.sp,g.km)} ${sp.n} in ${de(g.to)} Min.`,c,ct:c?`Bestzeit umgerechnet ${de(c,1)} Min.`:`Noch keine Einheit über ${X.kmTxt(g.sp,g.km)}`,low:1};
  }
  const gPct=(g,i)=>{if(i.low)return !i.c?0:i.c<=g.to?100:num(g.base)>g.to?clampP((g.base-i.c)/(g.base-g.to)*100):clampP(g.to/i.c*100);const b=g.ty==='lift'?num(g.base):0;return i.c>=g.to?100:clampP((i.c-b)/(g.to-b)*100)},clampP=x=>C.clamp(x,0,99);
  function goalsHTML(){
    const p=C.prof(),w=C.curW(),gw=num(p.gw),rows=[];
    if(gw&&w&&p.goal!=='halten'){const w0=num(p.w0)||w,ok=p.goal==='zunehmen'?w>=gw:w<=gw,q=ok?100:clampP(w0===gw?0:(w0-w)/(w0-gw)*100);rows.push(F('seg|weight',`<span class="gtx"><b>${de(gw,1)} kg Körpergewicht</b><small>${ok?'Geschafft':`aktuell ${de(w,1)} kg, noch ${de(Math.abs(w-gw),1)} kg`}</small>${bar(q,100,'Gewichtsziel')}</span>${ok?`<i class="tick">${ic('check',16,3)}</i>`:`<em>${Math.round(q)} %</em>`}`,'goalr'))}
    list('goal:').sort((a,b)=>num(a[0])-num(b[0])).forEach(([id,g])=>{const i=gInfo(g),q=gPct(g,i);rows.push(F('tgoal|'+id,`<span class="gtx"><b>${esc(i.n)}</b><small>${q>=100?'Geschafft: ':''}${esc(i.ct)}</small>${bar(q,100,esc(i.n))}</span>${q>=100?`<i class="tick">${ic('check',16,3)}</i>`:`<em>${Math.round(q)} %</em>`}`,'goalr'))});
    return `<div class="sec"><h2>Meine Ziele</h2>${F('tgoal|','+ Ziel','link')}</div>${rows.length?`<div class="card rowsc">${rows.join('')}</div>`:`<div class="card"><p class="hint" style="margin:0">Ein klares Ziel macht es leichter dranzubleiben, zum Beispiel 80 kg Bankdrücken oder 5 km am Stück laufen.</p>${F('tgoal|','Ziel festlegen','btn')}</div>`}`;
  }
  function goalBody(s){
    const g=s.g,sp=SPORT[g.sp]||SPORT.run,o=(l,v)=>l.map(([k,n])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(n)}</option>`).join(''),I=(f,l,v,ph)=>`<div><div class="lbl">${l}</div><input type="text" inputmode="decimal" data-tg="${f}" value="${esc(v||'')}" placeholder="${ph}" aria-label="${l}" autocomplete="off"></div>`;
    return `<div class="mpick" style="margin-top:4px">${Object.entries(GT).map(([k,n])=>F('tgty|'+k,n,'chip'+(g.ty===k?' on':''),`aria-pressed="${g.ty===k}"`)).join('')}</div>${g.ty==='lift'?`<div class="lbl">Übung</div><select data-tg="ex" aria-label="Übung">${o(X.allEx().filter(e=>e.m==='r'&&!['Dehnen','Cardio'].includes(e.g)).map(e=>[e.id,e.n]),g.ex)}</select>${I('to','Zielgewicht in kg',g.to,'80')}<p class="hint" style="margin:8px 0 0">Dein schwerster Satz bisher: ${de((bests().get(g.ex)||{}).k||0,1)} kg</p>`
      :`<div class="lbl">Sportart</div><select data-tg="sp" aria-label="Sportart">${o(Object.entries(SPORT).map(([k,x])=>[k,x.n]),g.sp)}</select>${g.ty==='pace'?`<div class="two">${I('km',`Strecke in ${sp.u==='m'?'Metern':'km'}`,g.km,sp.u==='m'?'1000':'5')}${I('to','Zeit in Minuten',g.to,'30')}</div>`:I('to',`${g.ty==='month'?'Strecke pro Monat':'Strecke'} in ${sp.u==='m'?'Metern':'km'}`,g.to,sp.u==='m'?'2000':g.ty==='month'?'40':'5')}<p class="hint" style="margin:8px 0 0">Zählt alle Einheiten, bei denen du die Strecke einträgst.</p>`}<div class="acts">${s.id?F('tgdel','Löschen','del'):''}<button type="submit" class="ok">Speichern</button></div>`;
  }

  /* ---------- Entwicklung: 4 Wochen gegen die 4 davor ---------- */
  function devHTML(mv){
    const t=today(),cut=n=>addDays(t,-n),rng=(a,b)=>mv.filter(x=>x.d>a&&x.d<=b),A=rng(cut(28),t),B=rng(cut(56),cut(28)),ws=[...Array(8)].map((_,i)=>addDays(monday(t),-7*(7-i)));
    const sum=(l,f)=>l.reduce((s,x)=>s+f(x.m),0),T=[['Einheiten',()=>1,''],['Minuten',m=>num(m.min),''],['Kilometer',m=>num(m.km),' km'],['Bewegt',m=>volOf(m.log),' kg']].filter((x,i)=>i<2||sum(A,x[1])||sum(B,x[1]));
    return `<div class="sec"><h2>Meine Entwicklung</h2><span class="meta">letzte 4 Wochen</span></div><div class="card"><div class="devg">${T.map(([n,f,u])=>{const a=sum(A,f),b=sum(B,f),d=a-b,v=ws.map(w=>sum(rng(addDays(w,-1),addDays(w,6)),f)),mx=Math.max(...v,1),dg=n==='Kilometer'?1:0;return `<div><small>${n}</small><b>${de(dg?a:Math.round(a),dg)}${u}</b><span class="${d>0?'up':''}">${!b?'&nbsp;':Math.abs(d)<.05?'wie davor':(d>0?'+':'−')+de(dg?Math.abs(d):Math.round(Math.abs(d)),dg)+u}</span><span class="spk" aria-hidden="true">${v.map((x,i)=>`<i class="${i===7?'c':''}" style="height:${Math.round(3+25*x/mx)}px"></i>`).join('')}</span></div>`}).join('')}</div>${B.length?'<p class="hint" style="margin:12px 0 0">Plus und Minus: Vergleich mit den 4 Wochen davor. Balken: die letzten 8 Wochen.</p>':'<p class="hint" style="margin:12px 0 0">Balken: die letzten 8 Wochen, rechts die laufende.</p>'}${F('gtab|prog','Alle Auswertungen','link')}</div>`;
  }

  /* ---------- Start ---------- */
  function next(){
    const t=today(),ps=X.plans().filter(X.ready),run=Train.getRun();
    if(run&&run.kind==='c')return{l:'Läuft gerade',n:run.n,s:SPORT[run.sp].n,ex:SPORT[run.sp].ex,lev:{},x:F('rdrop','Training verwerfen','link'),b:F('resume',ic('play',18,2)+' Weiter trainieren','d0b')};
    if(run)return{l:'Läuft gerade',n:run.n,s:run.list.length?`${run.list.filter(x=>x.sets.every(s=>s.ok)).length} von ${run.list.length} Übungen fertig`:'Noch keine Übung gewählt',lev:wxLev(run.list.map(x=>exOf(x.ex))),x:F('rdrop','Training verwerfen','link'),b:F('resume',ic('play',18,2)+' Weiter trainieren','d0b')};
    const go=(p,l,d=t)=>{const z=moves().filter(x=>String(x.m.p)===p.id).pop(),sw=p.sp==='swim';return{l,n:p.n,s:X.psub(p)+(z?' · zuletzt '+ago(dist(z.d,t)):''),lev:X.plev(p),ex:p.segs?X.lead(p).id:'',sg:p.segs,b:sw?F('ps|'+p.id+'|'+d,'Ablauf ansehen','d0b'):F('start|'+p.id,ic('play',18,2)+' Training starten','d0b'),p}};
    const det=p=>F('ps|'+p.id+'|'+t,'Details','link');
    if(ps.length&&Coins.trainOff(t)){const q=Coins.off(t);return{l:esc(q.n)+' bis '+Coins.dt(q.t),n:'Dein Training hat Pause',s:'Erhol dich gut. Danach geht es an derselben Stelle weiter, deine Serien bleiben.',lev:{},b:'',rest:1}}
    const td=Train.planned(t).filter(p=>!p.del&&X.ready(p)&&!X.early(p,t)),op=td.find(p=>!Train.doneOf(t,p.id));if(op)return Object.assign(go(op,'Heute dran'),{x:(op.segs?det(op):F('startm|'+op.id,'Nur die Mini-Version','link'))+F('tdone|'+op.id,'Schon erledigt','link')});
    const ms=X.missed().filter(p=>X.ready(p)&&!Train.doneOf(t,p.id))[0];if(ms)return go(ms,'Diese Woche noch offen');
    for(let i=1;i<8;i++){const d=addDays(t,i),p=Train.planned(d).find(p=>!p.del&&X.ready(p)&&!X.early(p,d));if(p)return go(p,(td.length?'Heute geschafft. ':'')+'Als Nächstes '+(i===1?'morgen':'am '+wd(d)),d)}
    const o=prog();return ps.length&&!(o&&over(o))?go(ps[0],'Bereit, wenn du es bist'):null;
  }
  const weekCard=(w,ws,t,mi,mg)=>`<div class="card fcard"><div class="fh"><b>Diese Woche</b><span class="pill">${w.plan?`${w.hit} von ${w.plan} geschafft${w.done>w.hit?`, ${w.done-w.hit} extra`:''}`:`${w.done} geschafft`}</span></div><div class="wkd">${w.days.map(x=>Object.assign(x,{plan:x.plan.filter(p=>!X.early(p,x.d))})).map((x,i)=>`<span class="${x.d===t?'now':''}"><small>${WD[i]}</small><i class="${x.done.length?'g':x.plan.length?(x.d<t?'b':'p'):''}">${x.done.length?ic('check',15,3):x.plan.length?ic(sIcon(x.plan[0]),15,2):''}</i></span>`).join('')}</div><div class="fmeta gmin"><span>Bewegung</span><span>${de(mi)} von ${de(mg)} Min.</span></div>${bar(mi,mg,'Bewegung diese Woche')}${ws.n?`<div class="fmeta sline"><span>Serie: <b>${plural(ws.n,'Woche','Wochen')}</b></span>${X.jok(ws)}</div>`:''}</div>`;
  const logRow=({d,m})=>F('sess|'+d+'|'+m.id,`<span>${esc(m.t)}<br><small>${sd(d)}${m.log?' · '+plural(setsOf(m.log),'Satz','Sätze'):''}${volOf(m.log)?' · '+de(Math.round(volOf(m.log)))+' kg':''}${m.km&&SPORT[m.sp]?' · '+X.kmTxt(m.sp,m.km):''}</small></span><b>${de(m.min)} Min.</b>`,'fent lrow');
  function startHTML(){
    const t=today(),ps=X.plans(),x=next(),run=Train.getRun(),lg=moves().reverse(),o=prog();
    const wz=`<section class="day0 gym0 hero"><div class="g0"><div><small>${lg.length?'Trainingsplan':'Willkommen'}</small><h2>Dein persönlicher Trainingsplan</h2><p>Kraft, Laufen, Rudern, Schwimmen und mehr. In einer Minute erstellt, passend zu deinem Ziel und deiner Zeit.</p></div>${wxBody({chest:1,abs:1,quads:1,biceps:1},'bh','1')}</div>${F('wiz',ic('plus',18,2.2)+' Plan erstellen','d0b')}</section>`;
    let h=x?`<section class="day0 gym0 hero${x.rest?' grest':''}"><div class="g0${x.ex?' gx0':''}"><div><small>${x.l}</small><h2>${esc(x.n)}</h2><p>${x.s}</p><div class="gt">${Object.keys(x.lev).filter(k=>x.lev[k]===1).slice(0,x.ex?3:4).map(k=>`<span>${WX_MU[k]}</span>`).join('')}</div></div>${x.ex?`<div class="hx">${pic(exOf(x.ex),true,'')}</div>`:Object.keys(x.lev).length?wxBody(x.lev,'bh','1'):''}</div>${x.sg?X.segBar(x.sg):''}${x.b}${x.x?`<div class="gx">${x.x}</div>`:''}</section>`:o&&over(o)?planCard(o,t):wz;
    h+=`<div class="frow2">${run?'':F('rfree',ic('dumb',17,2)+' Freies Training','btn')}${F('open|move',ic('plus',16,2.2)+' Aktivität','btn')}</div>`;
    if(o&&!over(o))h+=planCard(o,t);
    else if(x&&!o)h+=`<div class="card fcard pcard"><small>Trainingsplan</small><h3>Lass dir einen Plan erstellen</h3><p>Kraft, Laufen, Rudern, Schwimmen und mehr, passend zu Ziel und Zeit.</p>${F('wiz','Plan erstellen','btn main')}</div>`;
    if(ps.length||lg.length)h+=weekCard(X.week(monday(t)),Train.weekStat(),t,lg.filter(x=>x.d>=monday(t)&&x.d<=t).reduce((s,x)=>s+num(x.m.min),0),C.moveGoal());
    if(ps.length||lg.length)h+=goalsHTML();
    if(lg.length)h+=devHTML(lg)+`<div class="sec"><h2>Zuletzt</h2>${lg.length>3?F('gtab|prog','Alle ansehen','link'):''}</div><div class="card rowsc">${lg.slice(0,3).map(logRow).join('')}</div>`;
    return h;
  }

  /* ---------- Fortschritt ---------- */
  function chart(mv){
    const t=today(),ws=[...Array(8)].map((_,i)=>addDays(monday(t),-7*(7-i))),sumW=f=>ws.map(w=>mv.filter(x=>x.d>=w&&x.d<=addDays(w,6)).reduce((s,x)=>s+f(x.m),0));
    const K={min:['Minuten diese Woche','Min.',m=>num(m.min),C.moveGoal()],vol:['kg bewegt diese Woche','kg',m=>Math.round(volOf(m.log)),0],n:['Einheiten diese Woche','Einheiten',()=>1,0],km:['km diese Woche','km',m=>num(m.km),0]}[ch],v=sumW(K[2]).map(x=>Math.round(x*10)/10),ok=v.filter(x=>K[3]&&x>=K[3]).length;
    return big(de(v[7],ch==='km'?1:0),K[0],ch==='min'&&ok?`Wochenziel in ${ok} von 8 Wochen geschafft`:ch==='vol'?'Wiederholungen mal Gewicht, alle Sätze zusammen':'')
      +bars(ws.map((d,i)=>[dm(d),v[i],i===7,`${i===7?'Diese Woche':'Woche ab '+dm(d)}: ${de(v[i],ch==='km'?1:0)} ${K[1]}`,['ab '+dm(d),de(v[i],ch==='km'?1:0)+' '+K[1]]]),K[3],(K[3]?'Gestrichelt: dein Wochenziel. ':'')+'Hell: laufende Woche.',K[1]+' pro Woche in den letzten acht Wochen',['Woche',K[1]]);
  }
  function progHTML(){
    const mv=moves(),t=today();
    if(!mv.length)return `<div class="card fcard"><div class="empty" style="padding:16px 8px"><b>Hier wächst dein Verlauf</b>Nach dem ersten Training siehst du hier Diagramme, Rekorde und deinen Kalender.</div>${F('gtab|start','Zum Training','btn main')}</div>`;
    const l4=mv.filter(x=>x.d>addDays(t,-28)),vol=l4.reduce((s,x)=>s+volOf(x.m.log),0),tile=(v,l)=>`<div><b>${v}</b><small>${l}</small></div>`;
    let h=`<div class="card fcard"><div class="seg hseg">${[['min','Minuten'],['vol','Gewicht'],['n','Einheiten']].concat(mv.some(x=>x.m.km)?[['km','Strecke']]:[]).map(([k,n])=>F('gch|'+k,n,ch===k?'on':'',`aria-pressed="${ch===k}"`)).join('')}</div>${chart(mv)}</div>`;
    h+=`<div class="sec"><h2>Letzte 4 Wochen</h2></div><div class="card"><div class="ftiles">${tile(l4.length,l4.length===1?'Einheit':'Einheiten')+tile(de(l4.reduce((s,x)=>s+num(x.m.min),0)),'Minuten')+tile(l4.reduce((s,x)=>s+setsOf(x.m.log),0),'Sätze')+tile(de(Math.round(vol))+' kg','bewegt')}</div></div>`;
    if(mv.some(x=>x.m.log))h+=muscles(mv,28,1);
    const ea=Object.keys(SPORT).map(k=>[k,mv.filter(x=>x.m.sp===k)]).filter(x=>x[1].length);
    if(ea.length)h+=`<div class="sec"><h2>Ausdauer</h2></div><div class="card rowsc">${ea.map(([k,l])=>{const km=l.reduce((s,x)=>s+num(x.m.km),0),w=l.filter(x=>x.m.km),f=far(k),pc=w.length?w.reduce((a,x)=>x.m.min/x.m.km<a.m.min/a.m.km?x:a):null;return `<div class="earow">${pic(exOf(SPORT[k].ex),false,'mini')}<span class="st"><b>${SPORT[k].n}</b><small>${plural(l.length,'Einheit','Einheiten')}, ${de(l.reduce((s,x)=>s+num(x.m.min),0))} Min.${km?', '+X.kmTxt(k,km):''}</small>${w.length?`<small>Weiteste Strecke ${X.kmTxt(k,f)}<br>Bestes Tempo ${X.paceTxt(k,pc.m.min,pc.m.km)}</small>`:''}</span></div>`}).join('')}</div>`;
    const b=[...bests()].sort((a,z)=>a[1].d<z[1].d?1:-1).slice(0,6);
    if(b.length)h+=`<div class="sec"><h2>Bestwerte</h2></div><div class="card rowsc">${b.map(([id,o])=>{const e=exOf(id);return F('exinfo|'+id,`<span>${esc(e.n)}<br><small>${sd(o.d)}</small></span><b>${topTxt(e,o)}</b>`,'fent lrow')}).join('')}</div>`;
    const from=addDays(monday(t),-28),on=new Set(mv.map(x=>x.d));
    h+=`<div class="sec"><h2>Kalender</h2><span class="meta">letzte 5 Wochen</span></div><div class="card"><div class="cal" style="margin-top:0" role="img" aria-label="An ${[...on].filter(d=>d>=from).length} Tagen der letzten fünf Wochen bewegt">${WD.map(w=>`<span>${w}</span>`).join('')}${[...Array(35)].map((_,i)=>addDays(from,i)).map(d=>`<i class="${d>t?'fut':on.has(d)?'g':''}${d===t?' now':''}"></i>`).join('')}</div></div>`;
    const r=mv.slice().reverse();
    return h+`<div class="sec"><h2>Alle Einheiten</h2><span class="meta">${r.length}</span></div><div class="card rowsc">${r.slice(0,all?300:10).map(logRow).join('')}</div>${r.length>10&&!all?F('gall2','Alle zeigen','btn'):''}`;
  }

  /* ---------- Übungen ---------- */
  function exHTML(){
    const l=X.allEx(),IM={Brust:'brust','Rücken':'ruecken',Beine:'beine','Gesäß':'gesaess',Schultern:'schultern',Arme:'arme',Core:'core',Dehnen:'dehnen',Cardio:'cardio'};
    return `${F('lib',`${ic('search',20,2)}<span>${l.length} Übungen durchsuchen</span>`,'gsearch')}<div class="glist">${WX_FIL.map(g=>{const n=l.filter(e=>wxIn(e,g)).length;return n?F('glib|'+g,`<span><b>${g==='Core'?'Bauch':g}</b><small>${plural(n,'Übung','Übungen')}</small></span><img src="img/body/t-${IM[g]}.webp" alt="">`,'gcard'):''}).join('')}</div>${F('exnew0',ic('plus',18,2.2)+' Eigene Übung anlegen','btn')}<p class="hint" style="margin:16px 2px 0">Körpermodell: Z-Anatomy, nach BodyParts3D (DBCLS), bearbeitet, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p>`;
  }
  /* Zusatz im Fenster einer Übung: Bestwert und Entwicklung */
  function exStats(id){
    const e=exOf(id),o=bests().get(id);if(!o)return'';
    const p=X.past(id,8).reverse(),kg=p.some(x=>top(x.s).k>0),mn=e.m==='t',val=x=>{const t=top(x.s);return kg?t.k:t.v};
    let h=`<div class="ftiles exst"><div><b>${topTxt(e,o)}</b><small>Bestwert, ${sd(o.d)}</small></div>${o.rm?`<div><b>${de(Math.round(o.rm))} kg</b><small>geschätztes Maximum für eine Wiederholung</small></div>`:''}<div><b>${o.n}</b><small>${o.n===1?'Einheit':'Einheiten'}</small></div></div>`;
    if(p.length>1)h+=`<div class="lbl">Entwicklung</div>`+bars(p.map(x=>[dm(x.d),val(x),false,`${sd(x.d)}: ${topTxt(e,top(x.s))}`,[sd(x.d),topTxt(e,top(x.s))]]),0,kg?'Schwerster Satz je Einheit in kg.':mn?'Längster Satz je Einheit in Sekunden.':'Meiste Wiederholungen in einem Satz.','Entwicklung '+esc(e.n),['Tag','Bester Satz']);
    return h;
  }
  const sub=()=>{const w=X.week(monday(today()));return w.plan?`${w.hit} von ${w.plan} Trainings diese Woche`:w.done?`${plural(w.done,'Training','Trainings')} diese Woche`:'Dein Trainingsbereich'};
  const html=()=>`<div class="seg seg4">${[['start','Start'],['plan','Plan'],['prog','Fortschritt'],['ex','Übungen']].map(([k,n])=>F('gtab|'+k,n,tab===k?'on':'',`aria-pressed="${tab===k}"`)).join('')}</div>`+(tab==='prog'?progHTML():tab==='plan'?planHTML():tab==='ex'?exHTML():startHTML());
  /* ---------- Fenster und Aktionen ---------- */
  function body(k,s){
    if(k==='wiz')return wizHTML(s.p);
    if(k==='tgoal')return goalBody(s);
    const raw=C.rec('plan:'+s.id),p=X.at(Object.assign({},raw,{id:s.id}),s.d),t=today(),m=Train.doneOf(s.d,s.id),run=Train.getRun(),wl=p.wl||p.list||[],dy=X.nowDays(p),lv=X.plev(p);
    return `${p.segs?pic(X.lead(p),true,'big'):''}<b class="fname" style="margin-top:12px">${esc(p.n)}</b><p class="hint" style="margin:2px 0 0">${s.d===t?'Heute':wd(s.d)+', '+dm(s.d)}${p.wk?` · Woche ${p.wk}`:''} · ${X.psub(p)}</p>${p.segs?`${X.segBar(p.segs)}<div class="sgl">${X.segRows(p.segs)}</div>${p.sp==='swim'?'<p class="wnote">Im Wasser brauchst du das Handy nicht. Trag die Einheit danach kurz ein.</p>':''}`
      :`${Object.keys(lv).length?`<div class="mus">${wxBody(lv)}</div>`:''}${wl.map(i=>{const e=exOf(i.ex);return F('exinfo|'+i.ex,`${pic(e,false,'mini')}<span class="st"><b>${esc(e.n)}</b><small>${X.itTxt(i)}</small></span>${ic('chevR',18,2)}`,'srow')}).join('')}`}
      ${raw.del?'':s.ch?`<div class="lbl">Fester Wochentag</div><div class="dpick">${WD.map((w,i)=>F('psday|'+i,w,dy.includes(i)?'on':'',`aria-label="${X.WDL[i]}" aria-pressed="${dy.includes(i)}"`)).join('')}</div>`:`<div class="frow2">${F('psch',ic('cal',16,2)+' Tag ändern','btn')}${p.segs?'':F('plan|'+s.id,ic('edit',16,2)+' Übungen ändern','btn')}</div>`}
      <div class="acts">${m?`<span class="okl">${ic('check',18,2.6)} Erledigt</span>`:s.d<=t?F('tdone|'+s.id+'|'+s.d,p.segs?'Eintragen':'Schon erledigt'):''}${!m&&p.sp!=='swim'&&!run?F('psgo',ic('play',16,2)+' Starten','ok'):''}</div>`;
  }
  function submit(k,s){
    if(k!=='tgoal')return true;
    const g=s.g,m=(SPORT[g.sp]||{}).u==='m',to=num(g.to),km=g.ty==='pace'?X.toKm(g.sp,g.km):0;
    if(!(to>0)||(g.ty==='pace'&&!km)){toast('Bitte trag dein Ziel als Zahl ein.',true);return true}
    const o=g.ty==='lift'?{ty:g.ty,ex:g.ex,to}:{ty:g.ty,sp:g.sp,to:g.ty==='pace'?to:X.toKm(g.sp,g.to),...(km?{km}:{})},id=s.id||String(uid()),old=s.id?C.rec('goal:'+id):{},same=old.ty===o.ty&&old.ex===o.ex&&old.sp===o.sp&&num(old.km)===num(o.km);
    o.base=same?num(old.base):gInfo(o).c;C.edit('goal:'+id,x=>{Object.keys(x).forEach(q=>delete x[q]);Object.assign(x,o)});closeSheet();C.render();toast('Ziel gespeichert',true);return true;
  }
  const input=(t,s)=>{const f=t.dataset.tg;s.g[f]=t.value;if(f==='sp'||f==='ex')C.body()};
  const top0=()=>{C.body();const q=document.querySelector('#sheet .panel');if(q)q.scrollTop=0};
  function click(a,v){
    const s=C.sheet(),p=s.p;
    const A={gtab:()=>{tab=v;all=false;pw=0;window.scrollTo(0,0);render()},gch:()=>{ch=v;render()},gall2:()=>{all=true;render()},exnew0:()=>{Train.click('lib','');Train.click('exnew','')},glib:()=>{Train.click('lib','');Train.click('grp',v)},
      pw:()=>{pw=+v;const y=window.scrollY;render();window.scrollTo(0,y)},
      wiz:()=>{const g=C.prof().goal;C.open('wiz',{p:{step:1,goal:g==='abnehmen'?'fit':'',sports:[],lvl:null,place:'',days:[],min:45,weeks:8,dist:5,st:dowIdx(today())>2?'mon':'now',pause:true}})},
      wizedit:()=>{const o=prog();if(!o)return;C.open('wiz',{p:{step:1,edit:1,goal:o.goal,sports:o.sports.slice(),lvl:o.lvl,place:o.place,days:o.days.slice(),min:o.min,weeks:o.weeks,dist:o.dist||5,st:'now',pause:false}})},
      wset:()=>{const[k,x]=v.split('|');p[k]=['lvl','min','weeks','dist'].includes(k)?+x:x;C.body()},
      wsp:()=>{const i=p.sports.indexOf(v);if(i<0)p.sports.push(v);else p.sports.splice(i,1);C.body()},
      wday:()=>{const i=p.days.indexOf(+v);if(i<0)p.days.push(+v);else p.days.splice(i,1);p.days.sort();C.body()},
      wpause:()=>{p.pause=!p.pause;C.body()},
      wpv:()=>{p.pv=(p.pv||1)+(+v);C.body()},
      wback:()=>{p.step--;p.pv=1;top0()},
      wnext:()=>{if(steps(p)[p.step-1]==='view'){s.ok=1;closeSheet();apply(p);return}p.step++;p.pv=1;if(p.goal==='lauf'&&!p.sports.includes('run'))p.sports.push('run');top0()},
      pend:()=>{const o=prog();if(!o)return;const old=[['prog:'+o.id,cl(C.rec('prog:'+o.id))]];C.edit('prog:'+o.id,x=>{x.del=1});list('plan:').filter(([,x])=>x.prg===o.id).forEach(([id,x])=>{old.push(['plan:'+id,cl(x)]);C.edit('plan:'+id,q=>{q.del=1;q.hist=(q.hist||[]).filter(h=>h[0]<=today());X.setDays(q,[])})});pw=0;window.scrollTo(0,0);render();toastUndo('Plan beendet. Deine Einheiten bleiben im Verlauf.',()=>old.forEach(([id,x])=>C.edit(id,q=>{Object.keys(q).forEach(k=>delete q[k]);Object.assign(q,x)})))},
      ps:()=>{const[id,d]=v.split('|');C.open('ps',{id,d:d||today()})},
      psch:()=>{s.ch=1;C.body()},
      psday:()=>{C.edit('plan:'+s.id,o=>X.setDays(o,[+v]));closeSheet();render();toast(`Ab jetzt immer am ${X.WDL[+v]}`,true)},
      psgo:()=>{const id=s.id;closeSheet();Train.click('start',id)},
      tgoal:()=>{const g=v?C.rec('goal:'+v):null,m=g&&SPORT[g.sp]&&SPORT[g.sp].u==='m',k=x=>x?String(m?Math.round(x*1000):x).replace('.',','):'';C.open('tgoal',{id:v,g:g?Object.assign({ex:'bench',sp:'run'},g,{to:g.ty==='pace'||g.ty==='lift'?String(g.to).replace('.',','):k(g.to),km:k(g.km)}):{ty:'lift',ex:'bench',sp:'run',to:'',km:''}})},
      tgty:()=>{s.g.ty=v;s.g.to='';C.body()},
      tgdel:()=>{const id='goal:'+s.id,o=cl(C.rec(id));closeSheet();C.edit(id,x=>{x.del=1});render();toastUndo('Ziel gelöscht',()=>C.edit(id,x=>{delete x.del;Object.assign(x,o)}))}};
    if(!A[a])return false;A[a]();return true;
  }
  return{html,sub,click,body,submit,input,records,exStats,reset:()=>{tab='start';all=false;pw=0},volOf};
})();
