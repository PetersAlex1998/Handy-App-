'use strict';
/* Trainingsmodul: Start, Fortschritt und Übungen. Rechnet nur mit dem, was Train gespeichert hat (move[].log = [{e,s:[[Wdh. oder Sekunden,kg]]}]). */
const Gym=(()=>{
  const C=Fit.core,{num,r1,de,day,dates,F,bar,bars,big}=C,X=Train.X,{exOf,pic,amt,plural,WD}=X;
  let tab='start',ch='min',all=false;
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

  /* ---------- Start ---------- */
  function next(){
    const t=today(),ps=X.plans().filter(p=>(p.list||[]).length),run=Train.getRun();
    if(run)return{l:'Läuft gerade',n:run.n,s:run.list.length?`${run.list.filter(x=>x.sets.every(s=>s.ok)).length} von ${run.list.length} Übungen fertig`:'Noch keine Übung gewählt',ex:(run.list[run.i]||{}).ex,b:F('resume',ic('play',18,2)+' Weiter trainieren','d0b')};
    const go=(p,l)=>{const z=moves().filter(x=>String(x.m.p)===p.id).pop();return{l,n:p.n,s:`ca. ${X.est(p.list)} Min. · ${plural(p.list.length,'Übung','Übungen')}${z?' · zuletzt '+ago(dist(z.d,t)):''}`,ex:p.list[0].ex,g:[...new Set(p.list.map(i=>exOf(i.ex).g).filter(Boolean))].slice(0,4),b:F('start|'+p.id,ic('play',18,2)+' Training starten','d0b')}};
    const td=Train.planned(t).filter(p=>!p.del&&(p.list||[]).length),op=td.find(p=>!Train.doneOf(t,p.id));if(op)return Object.assign(go(op,'Heute dran'),{x:F('startm|'+op.id,'Nur die Mini-Version','link')+F('tdone|'+op.id,'Schon erledigt','link')});
    const ms=X.missed().filter(p=>(p.list||[]).length&&!Train.doneOf(t,p.id))[0];if(ms)return go(ms,'Diese Woche noch offen');
    for(let i=1;i<7;i++){const d=addDays(t,i),p=Train.planned(d).find(p=>!p.del&&(p.list||[]).length);if(p)return go(p,(td.length?'Heute geschafft. ':'')+'Als Nächstes '+(i===1?'morgen':'am '+new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:'long'})))}
    return ps.length?go(ps[0],'Bereit, wenn du es bist'):null;
  }
  const weekCard=(w,ws,t,mi,mg)=>`<div class="card fcard"><div class="fh"><b>Diese Woche</b><span class="pill">${w.plan?`${w.done} von ${w.plan} geschafft`:`${w.done} geschafft`}</span></div><div class="wkd">${w.days.map((x,i)=>`<span class="${x.d===t?'now':''}"><small>${WD[i]}</small><i class="${x.done.length?'g':x.plan.length?(x.d<t?'b':'p'):''}">${x.done.length?ic('check',15,3):''}</i></span>`).join('')}</div><div class="fmeta gmin"><span>Bewegung</span><span>${de(mi)} von ${de(mg)} Min.</span></div>${bar(mi,mg,'Bewegung diese Woche')}${ws.n?`<div class="fmeta sline"><span>Serie: <b>${plural(ws.n,'Woche','Wochen')}</b></span>${X.jok(ws)}</div>`:''}</div>`;
  const tpls=()=>WX_TPL.map((x,i)=>F('tpl|'+i,`${pic(exOf(x[2][0]),false,'mini')}<span class="st"><b>${x[0]}</b><small>${x[2].length} Übungen · ${x[3]}</small></span>${ic('chevR',18,2)}`,'srow')).join('');
  const logRow=({d,m})=>F('sess|'+d+'|'+m.id,`<span>${esc(m.t)}<br><small>${sd(d)}${m.log?' · '+plural(setsOf(m.log),'Satz','Sätze'):''}${volOf(m.log)?' · '+de(Math.round(volOf(m.log)))+' kg':''}</small></span><b>${de(m.min)} Min.</b>`,'fent lrow');
  function startHTML(){
    const t=today(),ps=X.plans(),x=next(),run=Train.getRun(),lg=moves().reverse();
    let h=x?`<section class="day0 gym0"><div class="g0"><div><small>${x.l}</small><h2>${esc(x.n)}</h2><p>${x.s}</p>${(x.g||[]).length?`<div class="gt">${x.g.map(g=>`<span>${esc(g)}</span>`).join('')}</div>`:''}</div>${x.ex?pic(exOf(x.ex),true,'gpic'):''}</div>${x.b}${x.x?`<div class="gx">${x.x}</div>`:''}</section>`
      :`<section class="day0 gym0"><h2>Stell dir dein erstes Training zusammen</h2><p>Nimm eine Vorlage und ändere sie, wie du magst. Oder leg frei los.</p>${tpls()}</section>`;
    h+=`<div class="frow2">${run?'':F('rfree',ic('dumb',17,2)+' Freies Training','btn')}${F('open|move',ic('plus',16,2.2)+' Aktivität','btn')}</div>`;
    if(ps.length||lg.length)h+=weekCard(X.week(monday(t)),Train.weekStat(),t,lg.filter(x=>x.d>=monday(t)&&x.d<=t).reduce((s,x)=>s+num(x.m.min),0),C.moveGoal());
    if(ps.length)h+=`<div class="sec"><h2>Meine Trainings</h2></div>`+ps.map(p=>{const dy=X.daysAt(p,t),l=p.list||[];return `<div class="card fcard"><div class="fh"><b class="pn">${esc(p.n)}</b>${F('plan|'+p.id,'Ändern','link')}</div><div class="fmeta" style="margin-top:2px"><span>${dy.length?dy.map(i=>WD[i]).join(', '):'Ohne feste Tage'} · ${plural(l.length,'Übung','Übungen')} · ca. ${X.est(l)} Min.</span></div><div class="strip">${l.map(i=>{const e=exOf(i.ex);return F('exinfo|'+i.ex,pic(e)+`<small>${esc(e.n)}</small>`,'')}).join('')}</div>${l.length&&!run?F('start|'+p.id,ic('play',16,2)+' Starten','btn'):''}</div>`}).join('');
    h+=F('plan|',ic('plus',18,2.2)+' Neues Training','btn');
    if(ps.length)h+=`<details class="tbl gvor"><summary>Vorlagen ansehen</summary>${tpls()}</details>`;
    if(lg.length)h+=`<div class="sec"><h2>Zuletzt</h2>${lg.length>3?F('gtab|prog','Alle ansehen','link'):''}</div><div class="card rowsc">${lg.slice(0,3).map(logRow).join('')}</div>`;
    return h;
  }

  /* ---------- Fortschritt ---------- */
  function chart(mv){
    const t=today(),ws=[...Array(8)].map((_,i)=>addDays(monday(t),-7*(7-i))),sumW=f=>ws.map(w=>mv.filter(x=>x.d>=w&&x.d<=addDays(w,6)).reduce((s,x)=>s+f(x.m),0));
    const K={min:['Minuten diese Woche','Min.',m=>num(m.min),C.moveGoal()],vol:['kg bewegt diese Woche','kg',m=>Math.round(volOf(m.log)),0],n:['Einheiten diese Woche','Einheiten',()=>1,0]}[ch],v=sumW(K[2]),ok=v.filter(x=>K[3]&&x>=K[3]).length;
    return big(de(v[7]),K[0],ch==='min'&&ok?`Wochenziel in ${ok} von 8 Wochen geschafft`:ch==='vol'?'Wiederholungen mal Gewicht, alle Sätze zusammen':'')
      +bars(ws.map((d,i)=>[dm(d),v[i],i===7,`${i===7?'Diese Woche':'Woche ab '+dm(d)}: ${de(v[i])} ${K[1]}`,['ab '+dm(d),de(v[i])+' '+K[1]]]),K[3],(K[3]?'Gestrichelt: dein Wochenziel. ':'')+'Hell: laufende Woche.',K[1]+' pro Woche in den letzten acht Wochen',['Woche',K[1]]);
  }
  function progHTML(){
    const mv=moves(),t=today();
    if(!mv.length)return `<div class="card fcard"><div class="empty" style="padding:16px 8px"><b>Hier wächst dein Verlauf</b>Nach dem ersten Training siehst du hier Diagramme, Rekorde und deinen Kalender.</div>${F('gtab|start','Zum Training','btn main')}</div>`;
    const l4=mv.filter(x=>x.d>addDays(t,-28)),vol=l4.reduce((s,x)=>s+volOf(x.m.log),0),tile=(v,l)=>`<div><b>${v}</b><small>${l}</small></div>`;
    let h=`<div class="card fcard"><div class="seg hseg">${[['min','Minuten'],['vol','Gewicht'],['n','Einheiten']].map(([k,n])=>F('gch|'+k,n,ch===k?'on':'',`aria-pressed="${ch===k}"`)).join('')}</div>${chart(mv)}</div>`;
    h+=`<div class="sec"><h2>Letzte 4 Wochen</h2></div><div class="card"><div class="ftiles">${tile(l4.length,l4.length===1?'Einheit':'Einheiten')+tile(de(l4.reduce((s,x)=>s+num(x.m.min),0)),'Minuten')+tile(l4.reduce((s,x)=>s+setsOf(x.m.log),0),'Sätze')+tile(de(Math.round(vol))+' kg','bewegt')}</div></div>`;
    const g=new Map();l4.forEach(x=>(x.m.log||[]).forEach(l=>{const k=exOf(l.e).g||'Eigene';g.set(k,(g.get(k)||0)+l.s.length)}));
    if(g.size){
      const mx=Math.max(...g.values()),miss=['Beine','Brust','Rücken','Schultern','Core'].filter(k=>!g.has(k));
      h+=`<div class="sec"><h2>Muskelgruppen</h2><span class="meta">Sätze in 4 Wochen</span></div><div class="card mgr">${[...g].sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div><span>${esc(k)}</span>${bar(n,mx,k+': '+plural(n,'Satz','Sätze'))}<b>${n}</b></div>`).join('')}${miss.length?`<p class="fnote">Zuletzt nicht dabei: <b>${miss.join(', ')}</b>.</p>`:''}</div>`;
    }
    const b=[...bests()].sort((a,z)=>a[1].d<z[1].d?1:-1).slice(0,6);
    if(b.length)h+=`<div class="sec"><h2>Bestwerte</h2></div><div class="card rowsc">${b.map(([id,o])=>{const e=exOf(id);return F('exinfo|'+id,`<span>${esc(e.n)}<br><small>${sd(o.d)}</small></span><b>${topTxt(e,o)}</b>`,'fent lrow')}).join('')}</div>`;
    const from=addDays(monday(t),-28),on=new Set(mv.map(x=>x.d));
    h+=`<div class="sec"><h2>Kalender</h2><span class="meta">letzte 5 Wochen</span></div><div class="card"><div class="cal" style="margin-top:0" role="img" aria-label="An ${[...on].filter(d=>d>=from).length} Tagen der letzten fünf Wochen bewegt">${WD.map(w=>`<span>${w}</span>`).join('')}${[...Array(35)].map((_,i)=>addDays(from,i)).map(d=>`<i class="${d>t?'fut':on.has(d)?'g':''}${d===t?' now':''}"></i>`).join('')}</div></div>`;
    const r=mv.slice().reverse();
    return h+`<div class="sec"><h2>Alle Einheiten</h2><span class="meta">${r.length}</span></div><div class="card rowsc">${r.slice(0,all?300:10).map(logRow).join('')}</div>${r.length>10&&!all?F('gall2','Alle zeigen','btn'):''}`;
  }

  /* ---------- Übungen ---------- */
  function exHTML(){
    const l=X.allEx();
    return `${F('lib',`Alle ${l.length} Übungen durchsuchen`,'btn main')}<div class="ggrid">${WX_GROUPS.map(g=>{const x=l.filter(e=>e.g===g);return x.length?F('glib|'+g,`${pic(x[0],false,'gpic')}<b>${g}</b><small>${plural(x.length,'Übung','Übungen')}</small>`,''):''}).join('')}</div><p class="hint" style="margin:14px 2px 0">Zu jeder Übung siehst du Ausführung, Bestwert und deinen Verlauf. Eigene Übungen mit Foto legst du in der Liste an.</p>`;
  }
  /* Zusatz im Fenster einer Übung: Bestwert und Entwicklung */
  function exStats(id){
    const e=exOf(id),o=bests().get(id);if(!o)return'';
    const p=X.past(id,8).reverse(),kg=p.some(x=>top(x.s).k>0),mn=e.m==='t',val=x=>{const t=top(x.s);return kg?t.k:t.v};
    let h=`<div class="ftiles exst"><div><b>${topTxt(e,o)}</b><small>Bestwert, ${sd(o.d)}</small></div>${o.rm?`<div><b>${de(Math.round(o.rm))} kg</b><small>geschätztes Maximum für eine Wiederholung</small></div>`:''}<div><b>${o.n}</b><small>${o.n===1?'Einheit':'Einheiten'}</small></div></div>`;
    if(p.length>1)h+=`<div class="lbl">Entwicklung</div>`+bars(p.map(x=>[dm(x.d),val(x),false,`${sd(x.d)}: ${topTxt(e,top(x.s))}`,[sd(x.d),topTxt(e,top(x.s))]]),0,kg?'Schwerster Satz je Einheit in kg.':mn?'Längster Satz je Einheit in Sekunden.':'Meiste Wiederholungen in einem Satz.','Entwicklung '+esc(e.n),['Tag','Bester Satz']);
    return h;
  }
  const sub=()=>{const w=X.week(monday(today()));return w.plan?`${Math.min(w.done,w.plan)} von ${w.plan} Trainings diese Woche`:w.done?`${plural(w.done,'Training','Trainings')} diese Woche`:'Dein Trainingsbereich'};
  const html=()=>`<div class="seg">${[['start','Start'],['prog','Fortschritt'],['ex','Übungen']].map(([k,n])=>F('gtab|'+k,n,tab===k?'on':'',`aria-pressed="${tab===k}"`)).join('')}</div>`+(tab==='prog'?progHTML():tab==='ex'?exHTML():startHTML());
  function click(a,v){
    const A={gtab:()=>{tab=v;all=false;window.scrollTo(0,0);render()},gch:()=>{ch=v;render()},gall2:()=>{all=true;render()},glib:()=>{Train.click('lib','');Train.click('grp',v)}};
    if(!A[a])return false;A[a]();return true;
  }
  return{html,sub,click,records,exStats,reset:()=>{tab='start';all=false},volOf};
})();
