'use strict';
/* Trainingsplan, geführtes Training, Gewohnheiten und Serien mit Jokern. Gehört zum Reiter „Fit“ und nutzt dessen
   persönlichen Speicher (Fit.core). Datensätze: plan:<id>, ex:<id>, habit:<id>; erledigte Trainings stehen beim Tag in „move“. */
const Train=(()=>{
  const C=Fit.core,{num,r1,de,clamp,rec,day,edit,editDay,list,dates,F,bar,opts,inp,val,nv,okBtn}=C;
  const sh=()=>C.sheet(),D=()=>C.date();
  const WD=['Mo','Di','Mi','Do','Fr','Sa','So'],WDL=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
  const monday=d=>addDays(d,-dowIdx(d));
  const plural=(n,a,b)=>n+' '+(n===1?a:b);

  /* ---------- Übungen ---------- */
  const okImg=s=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s||'');
  function exOf(id){const b=WX_MAP.get(id),o=rec('ex:'+id);if(!b&&!o.n)return{id,n:'Gelöschte Übung',g:'',m:'r',s:3,v:10,r:60,t:''};return Object.assign({},b,o.del?{}:o,{id})}
  const allEx=()=>WX.map(e=>exOf(e.id)).concat(list('ex:').filter(([id])=>!WX_MAP.has(id)).map(([id])=>exOf(id)));
  const still=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  const pic=(e,move,cls='')=>okImg(e.img)?`<img class="fig ph ${cls}" src="${e.img}" alt="Foto: ${esc(e.n)}">`:e.p?wxFig(Object.assign({},e,{n:esc(e.n)}),move&&!still(),cls):`<span class="fig nofig ${cls}">${ic('dumb',30,1.6)}</span>`;
  const inMin=e=>e.m==='t'&&e.g==='Cardio';
  const hasKg=e=>e.m==='r'&&e.g!=='Dehnen';
  const secs=v=>v>=120&&v%60===0?de(v/60)+' Min.':de(v)+' s';
  const clock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const amt=(e,v)=>e.m==='t'?secs(v):de(v)+' Wdh.';
  const itTxt=i=>{const e=exOf(i.ex);return `${i.s} × ${amt(e,i.v)}${num(i.kg)?' · '+de(i.kg,1)+' kg':''}`};
  const est=l=>Math.max(1,Math.round((l||[]).reduce((s,i)=>s+30+num(i.s)*((exOf(i.ex).m==='t'?num(i.v)+5:num(i.v)*4)+num(i.r)),0)/60));
  // alle früheren Einheiten einer Übung, neueste zuerst
  function past(ex,max=5){
    const out=[];
    for(const d of dates().reverse()){for(const m of (day(d).move||[]).slice().reverse()){const l=(m.log||[]).find(x=>x.e===ex);if(l&&l.s.length){out.push({d,s:l.s});if(out.length>=max)return out}}}
    return out;
  }
  const setsTxt=(e,s)=>s.map(([v,k])=>(e.m==='t'?secs(v):de(v))+(num(k)?' × '+de(k,1)+' kg':'')).join(', ');

  /* ---------- Plan ---------- */
  const plans=()=>list('plan:').map(([id,p])=>Object.assign({},p,{id})).sort((a,b)=>num(a.id)-num(b.id));
  const daysAt=(o,d)=>{let r=[];(o.hist||[]).forEach(([f,l])=>{if(f<=d)r=l});return r};      // was an diesem Tag galt, auch wenn der Plan später geändert wurde
  const planned=(d,all)=>(all||list('plan:',true)).filter(([,p])=>daysAt(p,d).includes(dowIdx(d))).map(([id,p])=>Object.assign({},p,{id}));
  const setDays=(o,l)=>{const t=today();o.hist=(o.hist||[]).filter(h=>h[0]!==t).concat([[t,l.slice().sort()]])};
  const doneOf=(d,id)=>(day(d).move||[]).find(m=>m.p!==undefined&&String(m.p)===String(id));
  function week(mon){
    const all=list('plan:',true),ds=[...Array(7)].map((_,i)=>addDays(mon,i));
    const w=ds.map(d=>({d,plan:planned(d,all),done:(day(d).move||[]).filter(m=>m.p!==undefined)}));
    return{days:w,plan:w.reduce((s,x)=>s+x.plan.length,0),done:w.reduce((s,x)=>s+x.done.length,0)};
  }
  function missed(){                                             // in dieser Woche verpasst und noch nachholbar
    const t=today(),w=week(monday(t));if(w.done>=w.plan)return[];
    return plans().filter(p=>w.days.filter(x=>x.d<t&&x.plan.some(q=>q.id===p.id)).length>w.days.reduce((s,x)=>s+x.done.filter(m=>String(m.p)===p.id).length,0));
  }

  /* ---------- Serien mit Jokern ----------
     Gute Tage zählen, ein Ausrutscher verbraucht automatisch einen Joker. Erst ohne Joker beginnt die Serie neu.
     6 gute Tage je Joker heißt: Ein Ausrutscher pro Woche ist dauerhaft möglich. */
  const DAYC={start:1,every:6,max:3},WEEKC={start:1,every:3,max:2},STEPS=[3,7,14,21,30,50,75,100,150,200,300,365,500,730,1000];
  function sim(units,c){
    let n=0,best=0,j=c.start,p=0;const mark={};
    units.forEach(({k,s})=>{
      if(s==='g'){n++;best=Math.max(best,n);if(j<c.max&&++p>=c.every){p=0;j++}mark[k]='g'}
      else if(s==='b'||s==='m'){if(n>0&&j>0){j--;mark[k]='j'}else{if(n>0)mark[k]='x';else mark[k]=s;n=0}}
      else mark[k]=s;
    });
    return{n,best,j,p,mark,c,next:STEPS.find(x=>x>n)||n+365};
  }
  const own=()=>list('habit:').map(([id,h])=>({k:'h:'+id,id,n:h.n,h}));
  const BASE=[
    {k:'cola',n:'Ohne Cola',s:d=>{const v=day(d).cola;return v===0?'g':v>0?'b':'m'}},
    {k:'sweet',n:'Ohne Süßes und Snacks',s:d=>{const v=day(d).sweet;return v===0?'g':v>0?'b':'m'}},
    {k:'water',n:'Genug getrunken',s:d=>{const v=num(day(d).water);return v>=C.waterGoal()?'g':v>0&&d<today()?'b':'m'}},
    {k:'food',n:'Essen eingetragen',s:d=>(day(d).eat||[]).length?'g':'m'}];
  const habits=()=>BASE.concat(own().map(o=>Object.assign(o,{s:d=>!daysAt(o.h,d).includes(dowIdx(d))?'off':(day(d).h||{})[o.id]?'g':'m'})));
  function stat(h){
    const t=today(),y=addDays(t,-1);let d=dates().find(x=>{const s=h.s(x);return s==='g'||s==='b'});
    const u=[];
    for(let i=0;d&&d<=t&&i<4000;d=addDays(d,1),i++){let s=h.s(d);if(s==='m'&&d>=y)s='open';u.push({k:d,s})}
    return Object.assign(sim(u,DAYC),{started:u.length>0});
  }
  const statOf=k=>stat(habits().find(h=>h.k===k));
  function weekStat(){
    const from=list('plan:',true).flatMap(([,p])=>(p.hist||[]).filter(h=>h[1].length).map(h=>h[0])).sort()[0],u=[],now=monday(today());
    for(let m=from?monday(from):'';m&&m<=now;m=addDays(m,7)){const w=week(m);u.push({k:m,s:!w.plan?'off':w.done>=w.plan?'g':m===now?'open':'b'})}
    return Object.assign(sim(u,WEEKC),{started:u.length>0});
  }
  const jok=s=>`<span class="jok" role="img" aria-label="${s.j} von ${s.c.max} Jokern">${[...Array(s.c.max)].map((_,i)=>`<i class="${i<s.j?'on':''}">${ic('shield',15,2)}</i>`).join('')}</span>`;
  // Änderung ausführen und sagen, was sie für die Serie bedeutet
  function around(k,fn){
    const a=statOf(k);fn();const b=statOf(k),h=habits().find(x=>x.k===k);C.render();
    const used=s=>Object.values(s.mark).filter(x=>x==='j').length;
    if(used(b)>used(a))toast(`Joker eingesetzt. Deine Serie von ${plural(b.n,'Tag','Tagen')} bleibt.`,true);
    else if(b.n<a.n&&b.n===0&&a.n>1)toast(`Kein Joker mehr da, neuer Start. Deine Bestmarke bleibt: ${plural(b.best,'Tag','Tage')}.`,true);
    else if(b.n>a.n&&STEPS.includes(b.n))toast(`${b.n} Tage „${h.n}“. Stark!`,true);
    else if(b.n>a.n&&b.j>a.j)toast('Neuer Joker verdient',true);
  }
  function calendar(s,weekly){
    if(weekly){const now=monday(today());return `<div class="cal wks">${[...Array(12)].map((_,i)=>addDays(now,(i-11)*7)).map(m=>`<i class="${s.mark[m]||''}${m===now?' now':''}"></i>`).join('')}</div>`}
    const t=today(),from=addDays(monday(t),-28);
    return `<div class="cal">${WD.map(w=>`<span>${w}</span>`).join('')}${[...Array(35)].map((_,i)=>addDays(from,i)).map(d=>`<i class="${d>t?'fut':s.mark[d]||''}${d===t?' now':''}">${s.mark[d]==='j'?ic('shield',12,2.4):''}</i>`).join('')}</div>`;
  }
  const LEG=`<p class="hint cleg"><i class="g"></i>geschafft <i class="j"></i>Joker <i class="b"></i>Ausrutscher <i></i>offen</p>`;
  function streaksHTML(){
    const card=(n,s,u,weekly,x='')=>{
      const pr=STEPS.filter(q=>q<=s.n).pop()||0,left=s.next-s.n;
      return `<div class="card fcard scard"><div class="fh"><b>${esc(n)}</b>${jok(s)}</div><div class="fbig">${s.n}<small>${s.n===1?u[0]:u[1]}${s.best>s.n?` · Bestmarke ${s.best}`:s.n>2?' · deine Bestmarke':''}</small></div>${bar(s.n-pr,s.next-pr,'Bis zum nächsten Etappenziel')}<div class="fmeta"><span>Noch ${plural(left,u[0],weekly?'Wochen':'Tage')} bis ${s.next}</span><span>${s.j>=s.c.max?'Alle Joker gesammelt':`Joker in ${s.c.every-s.p} guten ${weekly?'Wochen':'Tagen'}`.replace('in 1 guten Tagen','nach dem nächsten guten Tag').replace('in 1 guten Wochen','nach der nächsten guten Woche')}</span></div>${calendar(s,weekly)}${x}</div>`};
    const all=habits().map(h=>[h,stat(h)]),on=all.filter(([h,s])=>s.started||h.h),off=all.filter(([h,s])=>!s.started&&!h.h),w=weekStat();
    let h=`<div class="card jinfo"><b>${ic('shield',18,2)} So funktionieren Joker</b><p>Ein Ausrutscher gehört dazu. Er verbraucht automatisch einen Joker und deine Serie bleibt bestehen. Alle ${DAYC.every} guten Tage bekommst du einen neuen, bis zu ${DAYC.max} kannst du sammeln. Eine Cola am Wochenende ist also immer drin.</p></div>`;
    if(w.started)h+=card('Trainingswochen',w,['Woche','Wochen'],true,'<p class="hint" style="margin:10px 0 0">Eine Woche zählt, wenn du alle geplanten Trainings geschafft hast. An welchem Tag, ist egal.</p>');
    h+=on.map(([b,s])=>card(b.n,s,['Tag','Tage'],false,b.h?F('habit|'+b.id,'Gewohnheit ändern','link'):'')).join('');
    if(on.length)h+=LEG;
    if(off.length)h+=`<p class="hint" style="margin:16px 2px 0">Noch nicht gestartet: ${off.map(([b])=>b.n).join(', ')}. Die Serie beginnt mit dem ersten Eintrag unter „Tag“.</p>`;
    return h+F('habit|',ic('plus',18,2.2)+' Eigene Gewohnheit','btn main');
  }

  /* ---------- Karten im Tag ---------- */
  function todayHTML(){
    const d=D(),t=today(),isT=d===t,run=getRun();let h='';
    if(run)h+=`<div class="nudge next"><div class="nh"><span class="ni">${ic('dumb',18,2)}</span><b>${esc(run.n)} läuft noch</b></div><div class="na">${F('resume','Weiter trainieren','nbtn main')}</div></div>`;
    const card=(p,l)=>{
      const m=doneOf(d,p.id),e=exOf(((p.list||[])[0]||{}).ex);
      return `<div class="card fcard tcard ${m?'ok':''}"><div class="thead">${pic(e,false,'mini')}<span><small>${l}</small><b>${esc(p.n)}</b><small>${m?de(m.min)+' Min. geschafft':`${plural((p.list||[]).length,'Übung','Übungen')} · ca. ${est(p.list)} Min.`}</small></span>${m?`<i class="tick">${ic('check',18,3)}</i>`:''}</div>${m?'':`<div class="frow2">${F('tdone|'+p.id,ic('check',16,2.6)+' Erledigt','btn')}${isT&&!run&&(p.list||[]).length?F('start|'+p.id,ic('play',16,2)+' Training starten','btn main'):''}</div>`}</div>`};
    const pl=planned(d);h+=pl.map(p=>card(p,isT?'Heute dran':'Geplant')).join('');
    if(isT&&!run)h+=missed().filter(p=>!pl.some(q=>q.id===p.id)&&!doneOf(d,p.id)).map(p=>card(p,'Diese Woche noch offen')).join('');
    return h;
  }
  /* Ein Tipp je Kachel. Darunter klein die Ausnahme. */
  const glass=()=>num(C.prof().glass)||250;
  function quickHTML(){
    const d=D(),o=day(d),t=today(),y=addDays(t,-1),g=glass(),w=num(o.water),wg=C.waterGoal();
    const tile=(a,i,n,sub,on,x,ex,slip,pct)=>`<div class="qt ${on?'on':''} ${slip?'slip':''}">${F(a,`${pct!==undefined&&!on?`<i class="qf" style="height:${pct}%"></i>`:''}<span class="qi">${ic(on?'check':i,26,on?2.8:1.8)}</span><b>${esc(n)}</b><small>${sub}</small>`,'qb',pct===undefined?`aria-pressed="${!!on}"`:'')}${x?F(x,ex,'qx',slip!==undefined&&pct===undefined?`aria-pressed="${!!slip}"`:pct!==undefined&&!w?'disabled':''):''}</div>`;
    const run=k=>{const s=statOf(k);return s.n?plural(s.n,'Tag','Tage'):'Antippen'};
    const hs=habits().filter(h=>h.h&&h.s(d)!=='off');
    let h=`<div class="qgrid">`+tile('water|'+g,'drop','Wasser',`${de(w/1000,2)} von ${de(wg/1000,2)} l`,w>=wg,'water|-'+g,`−${de(g)} ml`,undefined,clamp(w/wg*100,0,100))
      +tile('cola|0','cola','Keine Cola',num(o.cola)>0?de(o.cola)+' ml':run('cola'),o.cola===0,'cola|+250',num(o.cola)>0?'+250 ml':'Doch Cola',num(o.cola)>0)
      +tile('sweet|0','candy','Nichts Süßes',o.sweet>0?'Ausnahme':run('sweet'),o.sweet===0,'sweet|1','Genascht',o.sweet>0)
      +hs.map(b=>tile('hab|'+b.id,'star',b.n,run(b.k),b.s(d)==='g')).join('')+`</div>`;
    if(d===t){
      const open=['cola','sweet'].filter(k=>statOf(k).mark[y]==='open');
      if(open.length)h+=`<div class="yest"><span>Gestern offen: ${open.map(k=>k==='cola'?'Cola':'Süßes').join(' und ')}</span>${F('ygood','Hatte ich nicht','nbtn main')}${F('date|-1','Ändern','nbtn')}</div>`;
    }
    return h;
  }

  /* ---------- Seite Training ---------- */
  function trainHTML(){
    const t=today(),w=week(monday(t)),ws=weekStat(),ps=plans(),run=getRun();let h='';
    if(run)h+=`<div class="nudge next"><div class="nh"><span class="ni">${ic('dumb',18,2)}</span><b>${esc(run.n)} läuft noch</b></div><div class="na">${F('resume','Weiter trainieren','nbtn main')}</div></div>`;
    if(ps.length)h+=`<div class="card fcard"><div class="fh"><b>Diese Woche</b><span>${w.plan?`${w.done} von ${w.plan} geschafft`:`${w.done} geschafft`}</span></div><div class="wkd">${w.days.map((x,i)=>`<span class="${x.d===t?'now':''}"><small>${WD[i]}</small><i class="${x.done.length?'g':x.plan.length?(x.d<t?'b':'p'):''}">${x.done.length?ic('check',15,3):''}</i></span>`).join('')}</div>${ws.n?`<div class="fmeta sline"><span>Serie: <b>${plural(ws.n,'Woche','Wochen')}</b></span>${jok(ws)}</div>`:''}</div>`;
    h+=`<div class="sec"><h2>Meine Trainings</h2></div>`;
    if(!ps.length)h+=`<div class="card"><b>Stell dir dein erstes Training zusammen</b><p class="hint" style="margin:6px 0 0">Starte mit einer Vorlage und ändere sie, wie du magst. Oder beginne ganz leer.</p>${WX_TPL.map((x,i)=>F('tpl|'+i,`${pic(exOf(x[2][0]),false,'mini')}<span class="st"><b>${x[0]}</b><small>${x[2].length} Übungen · ${x[3]}</small></span>${ic('chevR',18,2)}`,'srow')).join('')}</div>`;
    h+=ps.map(p=>{const dy=daysAt(p,t),l=p.list||[];return `<div class="card fcard"><div class="fh"><b class="pn">${esc(p.n)}</b>${F('plan|'+p.id,'Ändern','link')}</div><div class="fmeta" style="margin-top:2px"><span>${dy.length?dy.map(i=>WD[i]).join(', '):'Ohne feste Tage'} · ${plural(l.length,'Übung','Übungen')} · ca. ${est(l)} Min.</span></div><div class="strip">${l.map(i=>{const e=exOf(i.ex);return F('exinfo|'+i.ex,pic(e)+`<small>${esc(e.n)}</small>`,'')}).join('')}</div>${l.length&&!run?F('start|'+p.id,ic('play',16,2)+' Training starten','btn main'):''}</div>`}).join('');
    h+=F('plan|',ic('plus',18,2.2)+' Neues Training','btn'+(ps.length?'':' main'))+F('lib','Alle Übungen ansehen','btn');
    const log=dates().reverse().flatMap(d=>(day(d).move||[]).filter(m=>m.p!==undefined).map(m=>[d,m])).slice(0,10);
    if(log.length)h+=`<div class="sec"><h2>Letzte Trainings</h2></div><div class="card">${log.map(([d,m])=>F('sess|'+d+'|'+m.id,`<span>${esc(m.t)}<br><small>${new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'})}${m.log?' · '+plural(m.log.reduce((s,x)=>s+x.s.length,0),'Satz','Sätze'):''}</small></span><b>${de(m.min)} Min.</b>`,'fent lrow')).join('')}</div>`;
    return h;
  }

  /* ---------- Geführtes Training ---------- */
  const RK=()=>'alltag.fitrun.v1|'+C.who();
  let runC=null,runK='',tick=null,ac=null;
  function getRun(){const k=RK();if(runK!==k){runK=k;runC=load(k,null)}return runC}
  function saveRun(){if(runC)put(runK,runC);else try{localStorage.removeItem(runK)}catch(e){}}
  function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
  function beep(f=880,t=.18){try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}}
  function start(id){
    const p=plans().find(x=>x.id===id);if(!p||!(p.list||[]).length||getRun())return;
    audio();
    runC={p:id,n:p.n,t0:Date.now(),d:today(),i:0,rest:null,hold:null,end:false,list:p.list.map(i=>{const l=(past(i.ex,1)[0]||{s:[]}).s;return{ex:i.ex,v:num(i.v),r:num(i.r),sets:[...Array(clamp(num(i.s,1),1,20))].map((_,j)=>({v:num(i.v),k:num((l[j]||l[l.length-1]||[])[1])||num(i.kg),ok:0}))}})};
    saveRun();go('train');
  }
  const full=x=>x.sets.every(s=>s.ok);
  function complete(j,v){
    const r=runC,x=r.list[r.i],s=x.sets[j];if(!s)return;
    if(v!==undefined)s.v=v;s.ok=1;r.hold=null;
    const more=r.list.some(y=>!full(y));
    r.rest=more&&x.r>0?{end:Date.now()+x.r*1000,dur:x.r}:null;
    if(full(x)){const n=r.list.findIndex((y,k)=>k>r.i&&!full(y));if(n>=0)r.i=n;else if(!more){r.end=true;r.min=runMin()}}
    saveRun();
  }
  const runMin=()=>clamp(Math.round((Date.now()-runC.t0)/6e4),1,240);
  function onTick(){
    if(view!=='train'||!runC){clearInterval(tick);tick=null;return}
    const r=runC,now=Date.now(),el=$('rt-el');if(el)el.textContent=clock((now-r.t0)/1000);
    if(r.rest){
      const z=r.rest,l=(z.end-(z.pz||now))/1000,c=$('rt-rest'),b=$('rt-rbar');
      if(l<=0){afterRest(-l,z.man);return}
      const n=Math.ceil(l);if(!z.pz&&n<=3&&z.b!==n){z.b=n;beep(700,.1)}
      if(c)c.textContent=clock(l);if(b)b.style.width=clamp(l/z.dur*100,0,100)+'%';
    }
    if(r.hold){
      const h=r.hold,c=$('rt-hold'),q=$('rt-hl'),d=$('rt-hd'),t=h.pz||now;
      if(t>=h.end){const e=h.end;complete(h.j,h.v);if(r.rest)r.rest.end=Math.max(now,e+r.rest.dur*1000);beep(660,.4);render();return}
      const pre=t<h.at,l=((pre?h.at:h.end)-t)/1000;if(!pre&&!h.b){h.b=1;beep()}
      if(c)c.textContent=pre?Math.ceil(l):clock(l);if(q)q.textContent=h.pz?'Angehalten':pre?'Mach dich bereit':'Halten';
      const dl=pre?'Sofort starten':'Schon fertig';if(d&&d.textContent!==dl)d.textContent=dl;
    }
  }
  const PRE=5;
  function hold(pre){                                            // Zeit-Satz starten, wahlweise mit Vorlauf
    const r=runC,x=r.list[r.i],j=x.sets.findIndex(q=>!q.ok);if(j<0||exOf(x.ex).m!=='t')return false;
    const at=Date.now()+pre*1000;r.rest=null;r.hold={j,v:x.sets[j].v,at,end:at+x.sets[j].v*1000};return true;
  }
  /* Pause vorbei: Der nächste Zeit-Satz startet von selbst. Neue Übung oder verspätete Rückkehr: erst mit Vorlauf.
     Wer gerade tippt, selbst weitergeblättert hat oder länger weg war, startet wieder von Hand. */
  function afterRest(late,man){
    const r=runC,a=document.activeElement,typing=a&&a.dataset&&a.dataset.r!==undefined;r.rest=null;beep();
    if(!typing&&!man&&late<=10&&hold(late>2||!r.list[r.i].sets.some(s=>s.ok)?PRE:0)){saveRun();render();return}
    saveRun();if(typing){const e=document.querySelector('.restb');if(e)e.remove()}else render();
  }
  function renderRun(){
    const r=getRun();if(!r){view='fit';return Fit.render()}
    if(!tick)tick=setInterval(onTick,200);
    setTop(r.n,'',{back:'Fit'});
    if(r.end){$('view').innerHTML=endHTML(r);return}
    const x=r.list[r.i],e=exOf(x.ex),cur=x.sets.findIndex(s=>!s.ok),pa=past(x.ex,1)[0],mn=inMin(e),kg=hasKg(e);
    let h=`<div class="rprog">${r.list.map((y,k)=>`<i class="${full(y)?'g':''}${k===r.i?' now':''}"></i>`).join('')}</div><div class="fmeta"><span>Übung ${r.i+1} von ${r.list.length}</span><span id="rt-el">${clock((Date.now()-r.t0)/1000)}</span></div>`;
    if(r.rest)h+=`<div class="restb"><span><small>${r.rest.pz?'Pause angehalten':'Pause'}</small><b id="rt-rest">${clock((r.rest.end-(r.rest.pz||Date.now()))/1000)}</b></span><div class="bar5"><i id="rt-rbar" style="width:100%"></i></div><div class="na">${F('rplus','+15 s','nbtn')}${F('rpause',r.rest.pz?'Weiter':'Anhalten','nbtn'+(r.rest.pz?' main':''))}${F('rskip','Überspringen','nbtn')}</div></div>`;
    if(r.hold)h+=`<div class="holdb"><small id="rt-hl">Mach dich bereit</small><b id="rt-hold"></b><div class="na">${F('rhoff','Abbrechen','nbtn')}${F('rpause',r.hold.pz?'Weiter':'Anhalten','nbtn'+(r.hold.pz?' main':''))}${F('rhdone','Sofort starten','nbtn','id="rt-hd"')}</div></div>`;
    h+=`<div class="card rcard">${pic(e,true,'big')}<h2>${esc(e.n)}</h2><p class="rtar">${x.sets.length} × ${amt(e,x.v)}</p>`;
    if(e.t)h+=`<p class="rtip">${esc(e.t)}</p>`;
    if(pa){const ok=kg&&pa.s.length>=x.sets.length&&pa.s.every(q=>q[0]>=x.v);h+=`<p class="hint" style="margin:8px 0 0">Letztes Mal: ${setsTxt(e,pa.s)}.${ok?' Alles geschafft. Versuch heute etwas mehr, wenn es sich gut anfühlt.':''}</p>`}
    h+=`<div class="sets">${x.sets.map((s,j)=>`<div class="setr ${s.ok?'ok':''} ${j===cur?'cur':''}"><span>Satz ${j+1}</span><label><input id="rr-v${j}" data-r="v|${j}" inputmode="decimal" value="${mn?de(s.v/60,1):s.v}" aria-label="Satz ${j+1}: ${mn?'Minuten':e.m==='t'?'Sekunden':'Wiederholungen'}"><small>${mn?'Min.':e.m==='t'?'s':'Wdh.'}</small></label>${kg?`<label><input id="rr-k${j}" data-r="k|${j}" inputmode="decimal" value="${s.k?String(s.k).replace('.',','):''}" placeholder="0" aria-label="Satz ${j+1}: Gewicht"><small>kg</small></label>`:'<label></label>'}${F('rset|'+j,ic('check',18,3),'tck',`aria-label="Satz ${j+1} geschafft" aria-pressed="${!!s.ok}"`)}</div>`).join('')}</div>${F('radd','+ Satz','link')}</div>`;
    if(!r.hold&&cur>=0)h+=F('rmain',e.m==='t'?ic('play',18,2)+` Satz ${cur+1} starten: ${amt(e,x.sets[cur].v)}`:ic('check',18,2.6)+` Satz ${cur+1} geschafft`,'btn main rbig');
    else if(!r.hold&&r.i<r.list.length-1)h+=F('rgo|1','Nächste Übung','btn main rbig');
    const nx=r.list[r.i+1];
    h+=`<div class="frow2">${F('rgo|-1','Zurück','btn',r.i?'':'disabled')}${F('rgo|1',cur>=0?'Überspringen':'Weiter','btn',nx?'':'disabled')}</div>${nx?`<p class="hint" style="margin:14px 2px 0">Als Nächstes: ${esc(exOf(nx.ex).n)}</p>`:''}${F('rend','Training beenden','btn')}`;
    $('view').innerHTML=h;onTick();
  }
  function logOf(r){return r.list.map(x=>({e:x.ex,s:x.sets.filter(s=>s.ok).map(s=>[s.v,s.k||0])})).filter(x=>x.s.length)}
  function endHTML(r){
    const l=logOf(r),n=l.reduce((s,x)=>s+x.s.length,0),all=r.list.reduce((s,x)=>s+x.sets.length,0),vol=l.reduce((s,x)=>s+(exOf(x.e).m==='r'?x.s.reduce((a,[v,k])=>a+v*k,0):0),0);
    return `<div class="card rcard rend"><i class="tick big">${ic(n?'check':'dumb',34,2.6)}</i><h2>${n>=all?'Stark, alles geschafft!':n?'Gut gemacht!':'Noch kein Satz abgehakt'}</h2><p class="hint" style="margin:4px 0 0">${n?'Jede Einheit zählt für deine Serie.':'Geh zurück und hake deine Sätze ab.'}</p><div class="ftiles"><div><b>${n} / ${all}</b><small>Sätze</small></div><div><b>${l.length}</b><small>Übungen</small></div>${vol?`<div><b>${de(Math.round(vol))} kg</b><small>insgesamt bewegt</small></div>`:''}<div class="setr"><label><input id="rr-min" data-r="min" inputmode="numeric" value="${r.min||1}" aria-label="Dauer in Minuten"><small>Minuten</small></label></div></div></div>${n?F('rsave','Training speichern','btn main rbig'):''}${F('rback','Weiter trainieren','btn'+(n?'':' main'))}${F('rdrop','Verwerfen','btn danger')}`;
  }
  const doneMsg=()=>{const w=week(monday(today()));return w.plan?`Geschafft! ${Math.min(w.done,w.plan)} von ${w.plan} Trainings diese Woche.`:'Geschafft!'};
  function finish(){
    const r=runC,l=logOf(r);if(!l.length)return;
    const m={id:uid(),t:r.n,min:clamp(Math.round(num(r.min,1)),1,600),p:r.p,log:l},d=r.d;
    editDay(d,o=>{o.move=(o.move||[]).concat(m)});runC=null;saveRun();C.show('today',d);toast(doneMsg(),true);
  }

  /* ---------- Fenster ---------- */
  const TITLE={plan:'Training',pick:'Übungen auswählen',lib:'Alle Übungen',exinfo:'Übung',exedit:'Übung bearbeiten',habit:'Gewohnheit',sess:'Training'};
  let q='',grp='',dirty=false;
  const to=(k,x)=>{Object.assign(sh(),x,{k});C.title(k);C.body();const p=document.querySelector('#sheet .panel');if(p)p.scrollTop=0};
  const dayPick=l=>`<div class="dpick">${WD.map((w,i)=>F('dtog|'+i,w,l.includes(i)?'on':'',`aria-label="${WDL[i]}" aria-pressed="${l.includes(i)}"`)).join('')}</div>`;
  const newItem=id=>{const e=exOf(id);return{ex:id,s:e.s,v:e.v,r:e.r,kg:0}};
  function exList(){
    const s=nutNorm(q),mode=sh().k,P=sh().p;
    const l=allEx().filter(e=>(!grp||e.g===grp)&&(!s||nutNorm(e.n).includes(s)));
    return (l.map(e=>{const n=mode==='pick'?P.list.filter(i=>i.ex===e.id).length:0;return `<div class="ffood ${n?'in':''}">${F((mode==='pick'?'padd|':'exinfo|')+e.id,`${pic(e,false,'mini')}<span class="st"><b>${esc(e.n)}</b><small>${esc(e.g||'Eigene')} · ${e.s} × ${amt(e,e.v)}</small></span>${mode==='pick'?`<i class="addi">${ic(n?'check':'plus',16,2.6)}</i>`:ic('chevR',18,2)}`,'srow',mode==='pick'?`aria-pressed="${n>0}"`:'')}${mode==='pick'?F('exinfo|'+e.id,'Info','link'):''}</div>`}).join('')||`<p class="hint" style="margin-top:12px">Dazu finde ich keine Übung. Leg sie einfach selbst an.</p>`);
  }
  function body(k){
    const s=sh();
    if(k==='plan'){
      const p=s.p;
      return `<div class="lbl" style="margin-top:4px">Name</div><input id="fw-n" type="text" maxlength="60" value="${esc(p.n)}" placeholder="z. B. Stretching" aria-label="Name des Trainings" autocomplete="off"><div class="lbl">An welchen Tagen?</div>${dayPick(p.days)}<p class="hint" style="margin:8px 0 0">Ohne feste Tage startest du es, wann du magst.</p><div class="lbl">Übungen${p.list.length?` · ca. ${est(p.list)} Min.`:''}</div>${p.list.map((i,j)=>{const e=exOf(i.ex),o=s.open===j,mn=inMin(e);return `<div class="pitem ${o?'open':''}">${F('pit|'+j,`${pic(e,false,'mini')}<span class="st"><b>${esc(e.n)}</b><small>${itTxt(i)}${num(i.r)?` · ${de(i.r)} s Pause`:''}</small></span>${ic(o?'x':'sliders',18,2)}`,'srow',`aria-expanded="${o}"`)}${o?`<div class="${hasKg(e)?'four':'three'}">${[['s','Sätze',i.s],['v',mn?'Minuten':e.m==='t'?'Sekunden':'Wdh.',mn?r1(i.v/60):i.v],['r','Pause s',i.r]].concat(hasKg(e)?[['kg','kg',num(i.kg)||'']]:[]).map(([f,l,v])=>`<div><div class="lbl">${l}</div><input type="text" data-pi="${f}" inputmode="decimal" value="${esc(String(v).replace('.',','))}" placeholder="0" aria-label="${l}"></div>`).join('')}</div><div class="pacts">${F('pmv|-1','Nach oben','chip',j?'':'disabled')}${F('pmv|1','Nach unten','chip',j<p.list.length-1?'':'disabled')}${F('prm','Entfernen','chip red')}</div>`:''}</div>`}).join('')}${F('ppick',ic('plus',18,2.2)+' Übungen hinzufügen','btn'+(p.list.length?'':' main'))}<div class="acts">${p.id?F('pdel','Löschen','del'):''}<button type="submit" class="ok">Speichern</button></div>`;
    }
    if(k==='pick'||k==='lib')return `<input id="fit-xq" class="xq" type="search" value="${esc(q)}" placeholder="Übung suchen" aria-label="Übung suchen" autocomplete="off" enterkeyhint="search"><div class="frow" style="margin-top:10px">${[''].concat(WX_GROUPS).map(g=>F('grp|'+g,g||'Alle','chip'+(grp===g?' on':''))).join('')}</div><div id="fit-xl">${exList()}</div>${F('exnew',ic('plus',18,2.2)+' Eigene Übung anlegen','btn')}${k==='pick'?`<div class="acts sticky">${F('pback',`Fertig${s.p.list.length?` (${s.p.list.length})`:''}`,'ok')}</div>`:''}`;
    if(k==='exinfo'){
      const e=exOf(s.x),l=past(s.x);
      return `${pic(e,true,'big')}<b class="fname" style="margin-top:12px">${esc(e.n)}</b><p class="hint" style="margin:2px 0 0">${esc(e.g||'Eigene Übung')} · Vorschlag ${e.s} × ${amt(e,e.v)}</p>${e.t?`<p class="rtip">${esc(e.t)}</p>`:''}${l.length?`<div class="lbl">Dein Verlauf</div>${l.map(h=>`<div class="rrow"><span class="rn">${setsTxt(e,h.s)}</span><span class="ra">${new Date(h.d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'})}</span></div>`).join('')}`:''}<div class="acts">${s.from?F('xback','Zurück'):''}${F('exedit|'+s.x,'Bearbeiten oder Foto','ok')}</div>`;
    }
    if(k==='exedit'){
      const e=s.e,mn=inMin(e),b=WX_MAP.has(e.id);
      return `<div id="fx-prev">${pic(e,false,'big')}</div><div class="acts" style="margin-top:10px">${F('xpic',okImg(e.img)?'Anderes Foto':'Foto wählen')}${okImg(e.img)?F('xpicrm','Foto entfernen'):''}</div><input type="file" id="fx-file" accept="image/*" hidden aria-label="Foto der Übung"><div class="lbl">Name</div><input id="fx-n" type="text" maxlength="60" value="${esc(e.n||'')}" placeholder="z. B. Beinpresse" aria-label="Name der Übung" autocomplete="off"><div class="two"><div><div class="lbl">Bereich</div><select id="fx-g" aria-label="Bereich">${opts(WX_GROUPS.map(g=>[g,g]),e.g||'Beine')}</select></div><div><div class="lbl">Gezählt wird</div><select id="fx-m" aria-label="Gezählt wird">${opts([['r','Wiederholungen'],['t','Zeit']],e.m||'r')}</select></div></div><div class="three"><div>${inp('fx-s','Sätze',e.s||3)}</div><div>${inp('fx-v',e.m==='t'?(mn?'Minuten':'Sekunden'):'Wdh.',mn?r1(e.v/60):e.v||10)}</div><div>${inp('fx-r','Pause s',num(e.r))}</div></div><div class="lbl">Ausführung (optional)</div><textarea id="fx-t" class="ta" rows="4" maxlength="600" placeholder="Worauf willst du achten?" aria-label="Ausführung">${esc(e.t||'')}</textarea><div class="acts">${s.isNew||(b&&(!rec('ex:'+e.id).n||rec('ex:'+e.id).del))?F('xback','Abbrechen'):F('xdel|'+e.id,b?'Zurücksetzen':'Löschen','del')}<button type="submit" class="ok">Speichern</button></div>`;
    }
    if(k==='habit')return `<div class="lbl" style="margin-top:4px">Was möchtest du dir angewöhnen?</div><input id="fw-n" type="text" maxlength="60" value="${esc(s.p.n)}" placeholder="z. B. 10 Minuten lesen" aria-label="Gewohnheit" autocomplete="off">${s.p.id?'':`<div class="mpick">${['Meditieren','Früh ins Bett','Gemüse gegessen','Kein Handy im Bett','Treppe statt Aufzug'].map(n=>F('hname|'+n,n,'chip')).join('')}</div>`}<div class="lbl">An welchen Tagen?</div>${dayPick(s.p.days)}<div class="acts">${s.p.id?F('hdel','Löschen','del'):''}<button type="submit" class="ok">Speichern</button></div>`;
    if(k==='sess'){const m=s.m;return `<b class="fname">${esc(m.t)}</b><p class="hint" style="margin:2px 0 8px">${new Date(s.d+'T00:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})} · ${de(m.min)} Min.</p>${m.log?m.log.map(x=>{const e=exOf(x.e);return `<div class="rrow"><span class="rn">${esc(e.n)}</span><span class="ra" style="white-space:normal;text-align:right">${setsTxt(e,x.s)}</span></div>`}).join(''):'<p class="hint">Direkt abgehakt, ohne einzelne Sätze.</p>'}<div class="acts">${F('sessdel','Löschen','del')}${F('sessok','Schließen','ok')}</div>`}
    return '';
  }
  function readEx(){const e=sh().e;if(!$('fx-n'))return;e.n=val('fx-n');const ow=inMin(e);const v=nv('fx-v',.1,36000);e.g=val('fx-g');e.m=val('fx-m');if(v)e.v=ow?Math.round(v*60):Math.round(v);e.s=Math.round(nv('fx-s',1,20))||3;e.r=Math.round(nv('fx-r',0,900));e.t=val('fx-t')}
  function planDraft(p){return{id:p?p.id:'',n:p?p.n:'',days:p?daysAt(p,today()).slice():[],list:p?(p.list||[]).map(i=>Object.assign({},i)):[]}}
  const shutSheet=()=>{dirty=false;closeSheet()};
  function closed(s){                                       // Fenster aus Versehen geschlossen: Entwurf nicht verlieren
    if(dirty&&s.p&&s.p.list&&['plan','pick','exinfo','exedit'].includes(s.k)){const p=s.p;setTimeout(()=>toastUndo('Änderungen nicht gespeichert',()=>{dirty=true;C.open('plan',{p})}),0)}
    dirty=false;
  }
  function submit(k){
    const s=sh();
    if(k==='pick'||k==='lib'){const a=document.activeElement;if(a&&a.blur)a.blur()}
    else if(k==='plan'){
      const p=s.p,n=p.n.trim();
      if(!n){toast('Bitte gib dem Training einen Namen.',true);return true}
      if(!p.list.length){toast('Füge mindestens eine Übung hinzu.',true);return true}
      edit('plan:'+(p.id||uid()),o=>{o.n=n;o.list=p.list;if(!o.hist||String(daysAt(o,today()))!==String(p.days.slice().sort()))setDays(o,p.days)});
      shutSheet();render();toast('Training gespeichert',true);
    }else if(k==='exedit'){
      readEx();const e=s.e;if(!e.n){toast('Bitte gib der Übung einen Namen.',true);return true}
      edit('ex:'+e.id,o=>{delete o.del;['n','g','m','s','v','r','t'].forEach(f=>o[f]=e[f]);if(okImg(e.img))o.img=e.img;else o.img=''});
      if(s.p&&s.isNew){s.p.list.push(newItem(e.id));dirty=true;to('pick',{isNew:false})}
      else if(s.p)to(s.from||'pick',{});else{to('exinfo',{x:e.id,from:'lib',isNew:false})}
      toast('Übung gespeichert',true);
    }else if(k==='habit'){
      const p=s.p,n=p.n.trim();if(!n){toast('Bitte gib einen Namen ein.',true);return true}
      if(!p.days.length){toast('Bitte wähle mindestens einen Tag.',true);return true}
      edit('habit:'+(p.id||uid()),o=>{o.n=n;if(!o.hist||String(daysAt(o,today()))!==String(p.days.slice().sort()))setDays(o,p.days)});
      closeSheet();render();toast('Gespeichert',true);
    }else return false;
    return true;
  }
  const drop=(id,msg)=>{const old=JSON.parse(JSON.stringify(rec(id)));edit(id,o=>{o.del=1;if(o.hist)setDays(o,[]);if(o.img)o.img=''});toastUndo(msg,()=>edit(id,o=>{Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,old)}))};

  /* ---------- Aktionen ---------- */
  function click(a,v){
    const s=sh(),r=runC;
    const A={
      cola:()=>around('cola',()=>editDay(D(),o=>{if(v==='0'){if(o.cola===0)delete o.cola;else o.cola=0}else o.cola=clamp(num(o.cola)+250,0,10000)})),
      sweet:()=>around('sweet',()=>editDay(D(),o=>{if(o.sweet===+v)delete o.sweet;else o.sweet=+v})),
      water:()=>around('water',()=>editDay(D(),o=>{o.water=clamp(num(o.water)+(+v),0,10000)})),
      ygood:()=>{
        const y=addDays(today(),-1),k=['cola','sweet'].filter(x=>statOf(x).mark[y]==='open');if(!k.length)return;
        editDay(y,o=>k.forEach(x=>o[x]=0));render();toastUndo('Für gestern eingetragen',()=>editDay(y,o=>k.forEach(x=>delete o[x])));
      },
      hab:()=>around('h:'+v,()=>editDay(D(),o=>{o.h=o.h||{};if(o.h[v])delete o.h[v];else o.h[v]=1})),
      habit:()=>{const h=v?rec('habit:'+v):null;C.open('habit',{p:{id:v,n:h?h.n:'',days:h?daysAt(h,today()).slice():[0,1,2,3,4,5,6]}})},
      hname:()=>{s.p.n=v;$('fw-n').value=v},
      hdel:()=>{const id=s.p.id;closeSheet();drop('habit:'+id,'Gewohnheit gelöscht');render()},
      tdone:()=>{const p=plans().concat(planned(D())).find(x=>x.id===v);if(!p)return;const d=D(),id=uid();editDay(d,o=>{o.move=(o.move||[]).concat({id,t:p.n,min:est(p.list),p:p.id})});render();toastUndo(doneMsg(),()=>editDay(d,o=>{o.move=(o.move||[]).filter(m=>m.id!==id)}))},
      start:()=>start(v),resume:()=>{audio();go('train')},
      plan:()=>{dirty=false;C.open('plan',{p:planDraft(v?plans().find(p=>p.id===v):null),open:-1})},
      tpl:()=>{const x=WX_TPL[+v];dirty=true;C.open('plan',{p:{id:'',n:x[0],days:[],list:x[2].map(newItem)},open:-1})},
      dtog:()=>{const l=s.p.days,i=+v,j=l.indexOf(i);if(j<0)l.push(i);else l.splice(j,1);dirty=true;C.body()},
      pit:()=>{s.open=s.open===+v?-1:+v;C.body()},
      pmv:()=>{const l=s.p.list,j=s.open,n=j+(+v);if(!l[n])return;[l[j],l[n]]=[l[n],l[j]];s.open=n;dirty=true;C.body()},
      prm:()=>{s.p.list.splice(s.open,1);s.open=-1;dirty=true;C.body()},
      ppick:()=>{q='';grp='';to('pick',{open:-1})},pback:()=>to('plan',{open:-1}),
      padd:()=>{const l=s.p.list,j=l.findIndex(i=>i.ex===v);if(j<0)l.push(newItem(v));else l.splice(j,1);dirty=true;$('fit-xl').innerHTML=exList();const b=document.querySelector('[data-f="pback"]');if(b)b.textContent=`Fertig${l.length?` (${l.length})`:''}`},
      grp:()=>{grp=v;C.body()},
      lib:()=>{q='';grp='';C.open('lib',{})},
      exinfo:()=>{if($('sheet').hidden)C.open('exinfo',{x:v,from:''});else to('exinfo',{x:v,from:s.k})},
      xback:()=>{if(s.k==='exedit'&&!s.isNew)to('exinfo',{x:s.e.id});else to(s.from||(s.p?'pick':'lib'),{isNew:false})},
      exnew:()=>to('exedit',{from:s.k,isNew:true,e:{id:String(uid()),n:q.trim(),g:grp||'Beine',m:'r',s:3,v:10,r:60,t:'',img:''}}),
      exedit:()=>to('exedit',{isNew:false,e:exOf(v)}),
      xpic:()=>$('fx-file').click(),
      xpicrm:()=>{readEx();s.e.img='';C.body()},
      xdel:()=>{const b=WX_MAP.has(v);if(!b&&plans().some(p=>(p.list||[]).some(i=>i.ex===v))){toast('Diese Übung steckt noch in einem Training. Entferne sie dort zuerst.',true);return}
        if(s.p)s.p.list=s.p.list.filter(i=>b||i.ex!==v);drop('ex:'+v,b?'Übung zurückgesetzt':'Übung gelöscht');to(s.p?'pick':'lib',{})},
      pdel:()=>{const id=s.p.id;shutSheet();drop('plan:'+id,'Training gelöscht');render()},
      sess:()=>{const[d,id]=v.split('|'),m=(day(d).move||[]).find(x=>String(x.id)===id);if(m)C.open('sess',{d,m})},
      sessok:()=>closeSheet(),
      sessdel:()=>{const{d,m}=s;closeSheet();editDay(d,o=>{o.move=(o.move||[]).filter(x=>x.id!==m.id)});render();toastUndo('Training gelöscht',()=>editDay(d,o=>{o.move=(o.move||[]).concat(m)}))}
    };
    const R={
      rset:()=>{const x=r.list[r.i].sets[+v];if(x.ok){x.ok=0;r.rest=null;saveRun()}else complete(+v);render()},
      rmain:()=>{const j=r.list[r.i].sets.findIndex(q=>!q.ok);r.rest=null;if(hold(PRE))saveRun();else complete(j);render()},
      rhoff:()=>{r.hold=null;saveRun();render()},
      rhdone:()=>{const h=r.hold;if(!h)return;const t=h.pz||Date.now();if(t<h.at){h.at=Date.now();h.end=h.at+h.v*1000;h.pz=0;saveRun()}else complete(h.j,clamp(Math.round((t-h.at)/1000),1,h.v));render()},
      rplus:()=>{if(r.rest){r.rest.end+=15000;r.rest.dur+=15;saveRun();onTick()}},
      rpause:()=>{const z=r.rest||r.hold;if(!z)return;if(z.pz){const d=Date.now()-z.pz;z.end+=d;if(z.at)z.at+=d;z.pz=0}else z.pz=Date.now();saveRun();render()},
      rskip:()=>{r.rest=null;hold(PRE);saveRun();render()},
      rgo:()=>{const n=r.i+(+v);if(!r.list[n])return;r.i=n;r.hold=null;if(r.rest)r.rest.man=1;saveRun();window.scrollTo(0,0);render()},
      radd:()=>{const l=r.list[r.i].sets,z=l[l.length-1];if(l.length<20)l.push({v:z.v,k:z.k,ok:0});saveRun();render()},
      rend:()=>{r.end=true;r.min=runMin();r.hold=r.rest=null;saveRun();window.scrollTo(0,0);render()},
      rback:()=>{r.end=false;const n=r.list.findIndex(y=>!full(y));if(n>=0)r.i=n;saveRun();render()},
      rsave:finish,
      rdrop:()=>{const old=r;runC=null;saveRun();C.show('today');toastUndo('Training verworfen',()=>{runC=old;saveRun()})}
    };
    if(A[a]){A[a]();return true}
    if(R[a]){if(r){audio();R[a]()}return true}
    return false;
  }
  function input(t){
    const s=sh();
    if(t.dataset.r!==undefined){
      const r=runC;if(!r)return;const[f,j]=t.dataset.r.split('|');
      if(f==='min')r.min=clamp(num(t.value),0,600);
      else{const x=r.list[r.i],z=x.sets[+j],n=clamp(num(t.value),0,f==='k'?1000:9999);if(!z)return;if(f==='k'){z.k=n;x.sets.forEach((y,k)=>{if(k>+j&&!y.ok){y.k=n;const e=document.querySelector(`[data-r="k|${k}"]`);if(e)e.value=t.value}})}else if(n>0)z.v=inMin(exOf(x.ex))?Math.round(n*60):Math.round(n)}
      saveRun();
    }else if(t.dataset.pi){const i=s.p.list[s.open];if(!i)return;const f=t.dataset.pi,n=num(t.value,-1),e=exOf(i.ex);dirty=true;
      if(f==='s'&&n>=1)i.s=Math.min(20,Math.round(n));else if(f==='v'&&n>0)i.v=Math.min(36000,Math.round(inMin(e)?n*60:n));else if(f==='r'&&n>=0)i.r=Math.min(900,Math.round(n));else if(f==='kg')i.kg=clamp(n,0,1000);
      const m=t.closest('.pitem').querySelector('.st small');if(m)m.textContent=itTxt(i)+(num(i.r)?` · ${de(i.r)} s Pause`:'')}
    else if(t.id==='fw-n'){s.p.n=t.value;if(s.p.list)dirty=true}
    else if(t.id==='fit-xq'){q=t.value;$('fit-xl').innerHTML=exList()}
    else if(t.id==='fx-m'||t.id==='fx-g'){readEx();C.body()}
    else return false;
    return true;
  }
  async function change(t){
    if(t.id!=='fx-file')return;const f=t.files&&t.files[0];t.value='';if(!f)return;const e=sh().e;
    try{const img=await coverFromFile(f,640,.72);if(sh().e!==e)return;readEx();e.img=img;C.body()}catch(x){toast('Das Bild konnte nicht geladen werden.',true)}
  }
  return{click,input,change,submit,body,closed,TITLE,renderRun,todayHTML,quickHTML,trainHTML,streaksHTML,running:()=>view==='train',sim,stat:statOf,weekStat};
})();
