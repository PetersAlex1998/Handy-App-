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
  const pic=(e,move,cls='')=>okImg(e.img)?`<img class="fig ph ${cls}" src="${e.img}" alt="Foto: ${esc(e.n)}">`:WX_HI[e.id]?`<img class="fig ph ${cls}" src="img/${move&&!still()?'ex':'th'}/${e.id}.webp" ${move?`style="background-image:url(img/th/${e.id}.webp)"`:'loading="lazy"'} alt="${esc(e.n)}">`:`<span class="fig nofig ${cls}">${ic('dumb',30,1.6)}</span>`;
  const muTags=e=>{const a=wxMus(e)[0];return a.length?`<div class="mtags">${a.map(k=>`<span>${WX_MU[k]}</span>`).join('')}</div>`:''};
  const muCard=e=>{const[a,b]=wxMus(e);return a.length?`<div class="lbl">Trainierte Muskeln</div><div class="mus">${wxBody(wxLev([e]))}<p><i></i><span><b>Hauptmuskeln</b>${a.map(k=>WX_MU[k]).join(', ')}</span></p>${b.length?`<p><i class="m2"></i><span><b>Helfen mit</b>${b.map(k=>WX_MU[k]).join(', ')}</span></p>`:''}</div>`:''};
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
  const progOf=p=>p.prg?rec('prog:'+p.prg):{};
  const wkOf=(o,d)=>clamp(Math.floor(Math.round((new Date(monday(d)+'T12:00')-new Date(o.from+'T12:00'))/864e5)/7)+1-Coins.lostWeeks(o,monday(d)),1,o.weeks);
  /* Einheit eines Trainingsplans für einen Tag: Woche, Sätze dieser Woche, Abschnitte der Ausdauereinheit */
  function at(p,d){
    const o=progOf(p);if(!o.from)return p;const wk=wkOf(o,d);
    if(p.cd){const x=Coach.segs(o,p.cd,wk);return Object.assign({},p,{wk,sp:x.sp,kd:x.k,segs:x.l,n:Coach.title(o,x)})}
    return Object.assign({},p,{wk,wl:Coach.wlist(p.list,o,wk)});
  }
  const pmin=p=>p.segs?Coach.min(p.segs):(p.list||[]).length?est(p.wl||p.list):0;
  const ready=p=>!!(p.segs||(p.list||[]).length);
  const psub=p=>p.segs?`ca. ${pmin(p)} Min.`:`${plural((p.list||[]).length,'Übung','Übungen')} · ca. ${pmin(p)} Min.`;
  const lead=p=>exOf(p.segs?SPORT[p.sp].ex:((p.list||[])[0]||{}).ex),plev=p=>wxLev(p.segs?[lead(p)]:(p.list||[]).map(i=>exOf(i.ex)));
  const plans=()=>list('plan:').map(([id,p])=>at(Object.assign({},p,{id}),today())).sort((a,b)=>num(a.id)-num(b.id));
  const daysAt=(o,d)=>{let r=[];(o.hist||[]).forEach(([f,l])=>{if(f<=d)r=l});return r};      // was an diesem Tag galt, auch wenn der Plan später geändert wurde
  // Nach einer Auszeit endet ein Trainingsplan später als ursprünglich eingetragen
  function dAt(p,d){
    const o=p.prg&&p.end?progOf(p):{};if(!o.from||o.del)return daysAt(p,d);const e=Coins.endOf(o);if(e===p.end)return daysAt(p,d);
    return d>=e?[]:daysAt({hist:(p.hist||[]).filter(h=>h[0]!==p.end||h[1].length)},d);
  }
  const planned=(d,all)=>Coins.trainOff(d)?[]:(all||list('plan:',true)).filter(([,p])=>dAt(p,d).includes(dowIdx(d))).map(([id,p])=>at(Object.assign({},p,{id}),d));
  const setDays=(o,l)=>{const t=today();o.hist=(o.hist||[]).filter(h=>h[0]!==t&&(h[0]<t||!l.length||h[0]!==o.end)).concat([[t,l.slice().sort()]],l.length&&o.end>t?[[o.end,[]]]:[])};
  const nowDays=p=>{const f=((p.hist||[])[0]||[])[0]||'';return dAt(p,f>today()?f:today())};      // auch bei einem Plan, der erst nächste Woche beginnt
  const doneOf=(d,id)=>(day(d).move||[]).find(m=>m.p!==undefined&&String(m.p)===String(id));
  function week(mon){
    const all=list('plan:',true),ds=[...Array(7)].map((_,i)=>addDays(mon,i));
    const w=ds.map(d=>({d,plan:planned(d,all),done:(day(d).move||[]).filter(m=>m.p!==undefined)}));
    // hit = geplante Einheiten, die erledigt sind (auch an einem anderen Tag); der Rest ist zusätzlich
    const pn={},dn={};w.forEach(x=>{x.plan.forEach(p=>pn[p.id]=(pn[p.id]||0)+1);x.done.forEach(m=>dn[m.p]=(dn[m.p]||0)+1)});
    return{days:w,plan:w.reduce((s,x)=>s+x.plan.length,0),done:w.reduce((s,x)=>s+x.done.length,0),hit:Object.keys(pn).reduce((s,i)=>s+Math.min(pn[i],dn[i]||0),0)};
  }
  // Einheit vom Tag d wurde in derselben Woche schon vorgezogen
  function early(p,d){
    const w=week(monday(d)).days;if(w.find(x=>x.d===d).done.some(m=>String(m.p)===p.id))return false;
    return w.filter(x=>x.d<d).reduce((s,x)=>s+x.done.filter(m=>String(m.p)===p.id).length,0)>=w.filter(x=>x.d<=d&&x.plan.some(q=>q.id===p.id)).length;
  }
  function missed(){                                             // in dieser Woche verpasst und noch nachholbar
    const t=today(),w=week(monday(t));if(w.done>=w.plan)return[];
    return plans().filter(p=>w.days.filter(x=>x.d<t&&x.plan.some(q=>q.id===p.id)).length>w.days.reduce((s,x)=>s+x.done.filter(m=>String(m.p)===p.id).length,0));
  }

  /* ---------- Serien mit Jokern ----------
     Gute Tage zählen, ein Ausrutscher verbraucht automatisch einen Joker. Erst ohne Joker beginnt die Serie neu.
     6 gute Tage je Joker heißt: Ein Ausrutscher pro Woche ist dauerhaft möglich. */
  const DAYC={start:1,every:6,max:3,back:1},WEEKC={start:1,every:3,max:2},STEPS=[3,7,14,21,30,50,75,100,150,200,300,365,500,730,1000];
  function sim(units,c){
    let n=0,best=0,j=c.start,p=0,ms=0;const mark={},up=[];
    units.forEach(({k,s})=>{
      if(s==='g'){if(c.back&&ms>=2&&best>0&&j<c.max)j++;ms=0;n++;up.push([k,n]);best=Math.max(best,n);if(j<c.max&&++p>=c.every){p=0;j++}mark[k]='g'}
      else if(s==='b'||s==='m'){ms++;if(n>0&&j>0){j--;mark[k]='j'}else{if(n>0)mark[k]='x';else mark[k]=s;n=0}}
      else mark[k]=s;
    });
    return{n,best,j,p,mark,up,c,next:STEPS.find(x=>x>n)||n+365};
  }
  const own=()=>list('habit:').map(([id,h])=>({k:'h:'+id,id,n:h.n,h}));
  const BASE=[
    {k:'cola',n:'Ohne Cola',s:d=>{const v=day(d).cola;return v===0?'g':v>0?'b':'m'}},
    {k:'sweet',n:'Ohne Süßes und Snacks',s:d=>{const v=day(d).sweet;return v===0?'g':v>0?'b':'m'}},
    {k:'water',n:'Genug getrunken',s:d=>{const v=num(day(d).water);return v>=C.waterGoal()||mini(d,'water')?'g':v>0&&d<today()?'b':'m'}},
    {k:'food',n:'Essen eingetragen',s:d=>(day(d).eat||[]).length||mini(d,'food')?'g':'m'},
    {k:'open',n:'App geöffnet',s:d=>rec('opn:'+d).at?'g':'m'},
    {k:'move',n:'Bewegt',s:d=>(day(d).move||[]).length||mini(d,'move')?'g':'m'}];
  const mini=(d,k)=>!!(day(d).mini||{})[k];
  // In einer Auszeit zählt nur, was gut lief. Alles andere ist frei und kostet keinen Joker.
  const habits=()=>BASE.map(b=>Object.assign({},b,{s:spare(b.s)})).concat(own().map(o=>Object.assign(o,{s:spare(d=>!daysAt(o.h,d).includes(dowIdx(d))?'off':(day(d).h||{})[o.id]||mini(d,o.k)?'g':'m')})));
  const spare=f=>d=>{const s=f(d);return s!=='g'&&Coins.off(d)?'off':s};
  function stat(h){
    const t=today(),y=addDays(t,-1);let d=(h.k==='open'?list('opn:').map(x=>x[0]).sort():dates()).find(x=>{const s=h.s(x);return s==='g'||s==='b'});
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
    else if(b.n===1&&a.n===0&&b.best>1&&b.j>a.j)toast('Zurück! Genau das zählt. Dafür gibt es einen Joker.',true);
    else if(b.n<a.n&&b.n===0&&a.n>1)toast(`Kein Joker mehr da. Morgen zählt wieder neu, deine Bestmarke bleibt: ${plural(b.best,'Tag','Tage')}.`,true);
    else if(b.n>a.n&&STEPS.includes(b.n))toast(`${b.n} Tage „${h.n}“. Stark!`,true);
    else if(b.n>a.n&&b.j>a.j)toast('Neuer Joker verdient',true);
  }
  function calendar(s,weekly){
    if(weekly){const now=monday(today());return `<div class="cal wks">${[...Array(12)].map((_,i)=>addDays(now,(i-11)*7)).map(m=>`<i class="${s.mark[m]||''}${m===now?' now':''}"></i>`).join('')}</div>`}
    const t=today(),from=addDays(monday(t),-28);
    return `<div class="cal">${WD.map(w=>`<span>${w}</span>`).join('')}${[...Array(35)].map((_,i)=>addDays(from,i)).map(d=>`<i class="${d>t?'fut':s.mark[d]||''}${d===t?' now':''}">${s.mark[d]==='j'?ic('shield',12,2.4):''}</i>`).join('')}</div>`;
  }
  const LEG=`<p class="hint cleg"><i class="g"></i>geschafft <i class="j"></i>Joker <i class="b"></i>Ausrutscher <i></i>offen</p>`;
  /* ---------- Kleine Schritte: höchstens zwei Schwerpunkte, Stufen, Neustart, Wochenrückblick ----------
     Stufe = gute Tage pro Woche. Nach 3 Wochen fragt die App nach der nächsten Stufe, nach 8 Wochen nach etwas Neuem,
     beides nur, wenn es gut läuft. Datensätze: focus {who,items[{id,when,then,mini,from,lvl,since}],later[],done[]}, rev:<Montag> */
  const LAD={cola:[5,6,7],sweet:[4,5,6,7],food:[4,5,6,7],water:[4,5,6,7],move:[2,3,4,5]},LADH=[3,4,5,6,7];
  const HINT={
    cola:['ich Lust auf Cola bekomme','trinke ich zuerst ein großes Glas Wasser','Nur bis heute Abend keine Cola'],
    food:['ich vom Abendessen aufstehe','trage ich mein Essen ein','Nur das Abendessen eintragen'],
    sweet:['ich abends Lust auf Süßes bekomme','esse ich zuerst etwas Obst','Heute nach dem Abendessen nichts Süßes'],
    water:['ich morgens in die Küche komme','trinke ich ein Glas Wasser','Jetzt ein Glas Wasser'],
    move:['ich nach Hause komme','bewege ich mich zuerst 10 Minuten','Nur 5 Minuten gehen']};
  const hint=k=>HINT[k]||['ich morgens aufgestanden bin','fange ich direkt damit an','Nur 2 Minuten'];
  const FO=()=>rec('focus');
  const hab=k=>habits().find(h=>h.k===k);
  const focus=()=>(FO().items||[]).filter(i=>hab(i.id)).slice(0,2);
  const isFocus=k=>focus().some(i=>i.id===k);
  const ladder=k=>{const h=hab(k);if(!h||!h.h)return LAD[k]||LADH;const n=daysAt(h.h,today()).length||7,l=LADH.filter(x=>x<=n);return l.length?l:[n]};
  const lvl=i=>clamp(num(i.lvl),0,ladder(i.id).length-1),target=i=>ladder(i.id)[lvl(i)];
  function goodDays(k,from,to){const h=hab(k);let n=0;for(let d=from;d<=to;d=addDays(d,1))if(h.s(d)==='g')n++;return n}
  const thisWeek=k=>goodDays(k,monday(today()),today());
  const total=k=>{const h=hab(k);return dates().filter(d=>d<=today()&&h.s(d)==='g').length};
  const since=(d)=>Math.round((new Date(today()+'T12:00')-new Date(d+'T12:00'))/864e5);
  const perWeek=k=>goodDays(k,addDays(today(),-21),addDays(today(),-1))/3;                // Schnitt der letzten 3 vollen Wochen
  const startLvl=k=>{const p=perWeek(k),l=ladder(k);let n=0;l.forEach((x,i)=>{if(x<=p)n=i});return n};
  const setItem=(k,fn)=>edit('focus',o=>{const i=(o.items||[]).find(x=>x.id===k);if(i)fn(i)});
  const step=(t,p,b,ico='star')=>`<div class="nudge next fstep"><div class="nh"><span class="ni">${ic(ico,18,2)}</span><b>${t}</b></div><p>${p}</p><div class="na">${b}</div></div>`;
  const revWeek=()=>{const t=today(),i=dowIdx(t);return i===6?monday(t):i<=1?addDays(monday(t),-7):''};   // Sonntag bis Dienstag
  function focusCard(){                                    // immer nur ein Hinweis auf einmal
    const t=today(),fs=focus(),hid=k=>(C.snz(k)||'')>t;if(Coins.off(t))return'';
    if(!fs.length)return hid('setup')?'':step('Fang klein an',`Such dir höchstens zwei Dinge aus, die dir gerade wichtig sind. Alles andere darf warten. Mein Vorschlag: keine Cola und Essen eintragen.`,F('focus','Einrichten','nbtn main')+F('snz|setup|3','Später','nbtn'));
    for(const i of fs){
      const h=hab(i.id),y=addDays(t,-1),z=addDays(t,-2);
      if(z>=i.from&&!['g','off'].includes(h.s(y))&&!['g','off'].includes(h.s(z))&&h.s(t)!=='g'&&!hid('re:'+i.id))
        return step('Heute einfach neu anfangen',`„${esc(h.n)}“ ist zweimal liegen geblieben. Das passiert jedem. Heute reicht die kleinste Version: <b>${esc(i.mini||hint(i.id)[2])}</b>.`,F('mini|'+i.id,'Geschafft','nbtn main')+F('snz|re:'+i.id+'|1','Heute nicht','nbtn'),'flame');
    }
    const w=revWeek();
    if(w&&fs.some(i=>i.from<=addDays(w,3))&&!rec('rev:'+w).at&&!hid('rev'))return step('Dein Wochenrückblick','Zwei Minuten: Was lief gut, was war im Weg und was machst du dir nächste Woche leichter?',F('review|'+w,'Los geht’s','nbtn main')+F('snz|rev|1','Später','nbtn'),'chart');
    for(const i of fs){
      if(since(i.since||i.from)<21||hid('lv:'+i.id)||[...Array(21)].some((_,n)=>Coins.off(addDays(t,-n-1))))continue;
      const h=hab(i.id),l=ladder(i.id),n=lvl(i),p=perWeek(i.id),no=F('snz|lv:'+i.id+'|7','Noch so lassen','nbtn');
      if(p>=l[n]-.34&&l[n+1])return step('Bereit für die nächste Stufe?',`„${esc(h.n)}“ klappt seit drei Wochen. Der nächste kleine Schritt: <b>${l[n+1]} statt ${l[n]} Tage</b> pro Woche.`,F(`lvl|${i.id}|1`,'Eine Stufe weiter','nbtn main')+no);
      if(p<l[n]*.6&&n>0)return step('Eine Stufe kleiner?',`„${esc(h.n)}“ ist gerade zu viel. Mit <b>${l[n-1]} Tagen</b> pro Woche bleibst du dran, und das ist wichtiger als das Tempo.`,F(`lvl|${i.id}|-1`,'Kleiner machen','nbtn main')+no);
      if(p<l[n]*.6)return step('Mach es dir leichter',`„${esc(h.n)}“ klappt noch nicht so oft. Meist passt der Auslöser nicht. Such dir einen Moment, der jeden Tag sicher kommt.`,F('focus','Auslöser ändern','nbtn main')+no);
    }
    const ok=fs.find(i=>since(i.from)>=56&&perWeek(i.id)>=target(i)-.34);
    if(ok&&fs.every(i=>since(i.from)>=56)&&!hid('new'))return step('Zeit für etwas Neues?',`„${esc(hab(ok.id).n)}“ läuft seit acht Wochen gut. Du kannst es als Gewohnheit ablegen und Platz für den nächsten kleinen Schritt machen.`,F('grad|'+ok.id,'Ablegen und Neues wählen','nbtn main')+F('snz|new|14','Noch nicht','nbtn'));
    return '';
  }
  const revNote=()=>{const r=rec('rev:'+addDays(monday(today()),-7));return r.next?`<p class="wnote"><b>Diese Woche:</b> ${esc(r.next)}</p>`:''};
  const cue=i=>i.when?`Wenn ${esc(i.when)}, dann ${esc(i.then||'geht es los')}.`:'';
  function pathHTML(){
    const o=FO(),fs=focus(),open=k=>pathOpen===k;
    let h=`<div class="card jinfo"><b>${o.who?esc(o.who):'Jeden Tag ein kleines bisschen besser'}</b><p>${o.who?'Jeder gute Tag ist eine Stimme dafür. ':''}Zwei Schwerpunkte reichen. Erst wenn sie sitzen, kommt der nächste Schritt.</p></div>`;
    h+=`<div class="sec"><h2>Jetzt</h2>${fs.length?F('focus','Ändern','link'):''}</div>`;
    if(!fs.length)h+=`<div class="card"><p class="hint" style="margin:0">Noch kein Schwerpunkt gewählt.</p>${F('focus','Einrichten','btn main')}</div>`;
    const op=statOf('open');
    if(op.started)h+=`<div class="card rowsc" style="margin-top:12px"><div class="feat"><span class="fent"><span>Deine Grundlage<br><small>Jeden Tag kurz die App öffnen</small></span><b>${plural(op.n,'Tag','Tage')}</b></span></div></div>`;
    h+=fs.map(i=>{const b=hab(i.id),st=stat(b),l=ladder(i.id),n=lvl(i),w=thisWeek(i.id);
      return `<div class="card fcard scard"><div class="fh"><b>${esc(b.n)}</b>${jok(st)}</div>${cue(i)?`<p class="hint" style="margin:4px 0 0">${cue(i)}</p>`:''}<div class="lad" role="img" aria-label="Stufe ${n+1} von ${l.length}">${l.map((x,k)=>`<span class="${k<n?'g':k===n?'now':''}"><i></i><small>${x} Tage</small></span>`).join('')}</div><div class="fmeta"><span>Diese Woche: <b>${w} von ${l[n]}</b></span><span>Serie ${st.n}</span><span>Gute Tage insgesamt: <b>${total(i.id)}</b></span></div>${F('pcal|'+i.id,open(i.id)?'Kalender ausblenden':'Kalender ansehen','link')}${open(i.id)?calendar(st)+LEG:''}</div>`}).join('');
    const p=C.prof(),big=num(p.gw)&&p.goal!=='halten'?`${de(num(p.gw),1)} kg${p.by?' bis '+new Date(p.by+'T00:00').toLocaleDateString('de-DE',{month:'long',year:'numeric'}):''}`:'';
    h+=`<div class="sec"><h2>Irgendwann</h2></div><div class="card"><p class="hint" style="margin:0 0 4px">Da willst du mal hin. Heute musst du dafür nichts tun.</p>${big?`<div class="feat"><span class="fent"><span>Zielgewicht</span><b>${big}</b></span></div>`:''}${(o.later||[]).map(x=>`<div class="feat"><span class="fent"><span>${esc(x.t)}</span></span>${F('ldel|'+x.id,ic('x',16,2),'fx',`aria-label="${esc(x.t)} entfernen"`)}</div>`).join('')}<div class="fw"><input id="fw-later" type="text" maxlength="80" placeholder="z. B. 10 km laufen" aria-label="Späteres Ziel" autocomplete="off">${F('ladd','Merken','btn')}</div></div>`;
    const ws=weekStat(),dn=new Set((o.done||[]).map(x=>x.id)),rows=habits().filter(b=>!isFocus(b.k)&&(b.h||dn.has(b.k)||(['cola','sweet'].includes(b.k)&&stat(b).started)));
    if(rows.length||ws.started){
      h+=`<div class="sec"><h2>Läuft nebenbei</h2></div><div class="card rowsc">`;
      if(ws.started)h+=F('pcal|week',`<span>Trainingswochen</span><b>${plural(ws.n,'Woche','Wochen')}</b>`,'fent lrow',`aria-expanded="${open('week')}"`)+(open('week')?calendar(ws,true)+'<p class="hint" style="margin:8px 0">Eine Woche zählt, wenn du alle geplanten Trainings geschafft hast.</p>':'');
      h+=rows.map(b=>{const st=stat(b);return F('pcal|'+b.k,`<span>${esc(b.n)}${dn.has(b.k)?' <small>sitzt</small>':''}</span><b>${plural(st.n,'Tag','Tage')}</b>`,'fent lrow',`aria-expanded="${open(b.k)}"`)+(open(b.k)?`<div class="fmeta"><span>Bestmarke ${st.best}</span>${jok(st)}</div>${calendar(st)}${LEG}${b.h?F('habit|'+b.id,'Gewohnheit ändern','link'):''}`:'')}).join('')+`</div>`;
    }
    h+=F('habit|',ic('plus',18,2.2)+' Eigene Gewohnheit','btn');
    const rv=list('rev:').filter(([,r])=>r.at).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,6);
    if(rv.length)h+=`<div class="sec"><h2>Deine Rückblicke</h2></div><div class="card">${rv.map(([d,r])=>`<div class="rvr"><small>Woche ab ${new Date(d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'long'})}</small>${r.good?`<p>Gut: ${esc(r.good)}</p>`:''}${r.block?`<p>Im Weg: ${esc(r.block)}</p>`:''}${r.next?`<p>Nächster Schritt: ${esc(r.next)}</p>`:''}</div>`).join('')}</div>`;
    h+=`<details class="tbl"><summary>So funktionieren Stufen und Joker</summary><p class="hint">Eine Stufe heißt: so viele gute Tage pro Woche. Nach drei guten Wochen schlägt die App die nächste vor, du entscheidest. Eine Gewohnheit braucht im Schnitt etwa zwei Monate, bei manchen deutlich länger.</p><p class="hint">Ein Ausrutscher verbraucht einen Joker, deine Serie bleibt. Alle ${DAYC.every} guten Tage bekommst du einen neuen, höchstens ${DAYC.max}. Kommst du nach zwei verpassten Tagen zurück, gibt es auch einen.</p></details>`;
    return h;
  }
  let pathOpen='';
  const BLOCK=['Vergessen','Stress','Unterwegs','Eingeladen','Müde','Keine Lust','Nichts'];
  const NEXT={Vergessen:'Ich stelle mir eine tägliche Erinnerung am Handy',Stress:'An vollen Tagen reicht die Mini-Version',Unterwegs:'Ich nehme mir Wasser und einen Snack mit',Eingeladen:'Ich plane die Ausnahme vorher ein','Müde':'Ich erledige es früher am Tag','Keine Lust':'Ich fange nur 2 Minuten an',Nichts:'Ich mache genau so weiter'};
  /* ---------- Karten im Tag ---------- */
  function todayHTML(only){                // 'run' = nur der Hinweis auf ein laufendes Training, 'cards' = nur die Karten
    const d=D(),t=today(),isT=d===t,run=getRun();let h='';
    if(run)h+=`<div class="nudge next"><div class="nh"><span class="ni">${ic('dumb',18,2)}</span><b>${esc(run.n)} läuft noch</b></div><div class="na">${F('resume','Weiter trainieren','nbtn main')}</div></div>`;
    const card=(p,l)=>{
      const m=doneOf(d,p.id),e=lead(p);
      return `<div class="card fcard tcard ${m?'ok':''}"><div class="thead">${pic(e,false,'mini')}<span><small>${l}</small><b>${esc(p.n)}</b><small>${m?de(m.min)+' Min. geschafft':psub(p)}</small></span>${m?`<i class="tick">${ic('check',18,3)}</i>`:''}</div>${m?'':`<div class="frow2">${F('tdone|'+p.id,ic('check',16,2.6)+' Erledigt','btn')}${isT&&!run&&ready(p)&&p.sp!=='swim'?F('start|'+p.id,ic('play',16,2)+' Training starten','btn main'):''}</div>`}</div>`};
    if(only==='run')return h;if(only)h='';
    const pl=planned(d).filter(p=>!early(p,d));h+=pl.map(p=>card(p,isT?'Heute dran':'Geplant')).join('');
    if(isT&&!run)h+=missed().filter(p=>!pl.some(q=>q.id===p.id)&&!doneOf(d,p.id)).map(p=>card(p,'Diese Woche noch offen')).join('');
    return h;
  }
  /* Ein Tipp je Kachel. Darunter klein die Ausnahme. */
  const glass=()=>num(C.prof().glass)||250;
  function quickHTML(){
    const d0=D(),isT=d0===today(),fs=focus();
    const act={cola:['cola|0','cola','cola|+250','Doch Cola'],sweet:['sweet|0','candy','sweet|1','Genascht'],water:['water|'+glass(),'drop'],food:['open|food','plate'],move:['open|move','flame']};
    const NM={cola:'Keine Cola',sweet:'Nichts Süßes',food:'Essen eintragen',move:'Bewegen',water:'Wasser'};
    const tile2=i=>{const h=hab(i.id),st=h.s(d0),on=st==='g',a=act[i.id]||['hab|'+h.id,'star'],x=a[2]||'mini|'+i.id,slip=(i.id==='cola'||i.id==='sweet')&&st==='b',w=isT?thisWeek(i.id):0;
      return `<div class="qt fo ${on?'on':''} ${slip?'slip':''}">${F(a[0],`<span class="qi">${ic(on?'check':a[1],28,on?2.8:1.8)}</span><b>${esc(NM[i.id]||h.n)}</b><small>${i.id==='water'?de(num(day(d0).water)/1000,2)+' von '+de(C.waterGoal()/1000,2)+' l':isT?(w>=target(i)?`Wochenziel geschafft (${w})`:`${w} von ${target(i)} diese Woche`):on?'geschafft':'offen'}</small>`,'qb',`aria-pressed="${on}"`)}${a[2]||!on||mini(d0,i.id)?F(x,a[2]?(slip&&i.id==='cola'?'+250 ml':a[3]):mini(d0,i.id)?'Mini zurücknehmen':'Mini-Version','qx',`aria-pressed="${slip||mini(d0,i.id)}"`):'<span class="qx"></span>'}</div>`};
    let h='';
    if(fs.length)h+=`<div class="qgrid two2">${fs.map(tile2).join('')}</div>${isT?fs.filter(i=>cue(i)&&hab(i.id).s(d0)!=='g').slice(0,1).map(i=>`<p class="wnote">${cue(i)}</p>`).join('')+revNote():''}`;
    return h;
  }
  function restHTML(){
    const d=D(),o=day(d),g=glass(),w=num(o.water),wg=C.waterGoal();
    const tile=(a,i,n,sub,on,x,ex,slip,pct)=>`<div class="qt ${on?'on':''} ${slip?'slip':''}">${F(a,`${pct!==undefined&&!on?`<i class="qf" style="height:${pct}%"></i>`:''}<span class="qi">${ic(on?'check':i,26,on?2.8:1.8)}</span><b>${esc(n)}</b><small>${sub}</small>`,'qb',pct===undefined?`aria-pressed="${!!on}"`:'')}${x?F(x,ex,'qx',slip!==undefined&&pct===undefined?`aria-pressed="${!!slip}"`:pct!==undefined&&!w?'disabled':''):''}</div>`;
    const run=k=>{const s=statOf(k);return s.n?plural(s.n,'Tag','Tage'):'Antippen'};
    const hs=habits().filter(h=>h.h&&h.s(d)!=='off'&&!isFocus(h.k)),no=(k,x)=>isFocus(k)?'':x;
    let h=`<div class="qgrid">`+no('water',tile('water|'+g,'drop','Wasser',`${de(w/1000,2)} von ${de(wg/1000,2)} l`,w>=wg,'water|-'+g,`−${de(g)} ml`,undefined,clamp(w/wg*100,0,100)))
      +no('cola',tile('cola|0','cola','Keine Cola',num(o.cola)>0?de(o.cola)+' ml':run('cola'),o.cola===0,'cola|+250',num(o.cola)>0?'+250 ml':'Doch Cola',num(o.cola)>0))
      +no('sweet',tile('sweet|0','candy','Nichts Süßes',o.sweet>0?'Ausnahme':run('sweet'),o.sweet===0,'sweet|1','Genascht',o.sweet>0))
      +hs.map(b=>tile('hab|'+b.id,'star',b.n,run(b.k),b.s(d)==='g')).join('')+`</div>`;
    return h;
  }

  /* ---------- Geführtes Training ---------- */
  const RK=()=>'alltag.fitrun.v1|'+C.who();
  let runC=null,runK='',tick=null,ac=null;
  function getRun(){const k=RK();if(runK!==k){runK=k;runC=load(k,null)}return runC}
  function saveRun(){if(runC)put(runK,runC);else try{localStorage.removeItem(runK)}catch(e){}}
  function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
  function beep(f=880,t=.18){try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}}
  function start(id,small){                // small: Mini-Version, höchstens zwei Übungen mit je einem Satz
    const p=plans().find(x=>x.id===id);if(!p||!ready(p)||getRun())return;
    audio();if(p.segs)return startC(p);const pl=p.wl||p.list;
    runC={p:id,n:p.n,t0:Date.now(),d:today(),i:0,rest:null,hold:null,end:false,list:(small?pl.slice(0,2):pl).map(i=>runItem(i,small))};
    saveRun();go('train');
  }
  /* Ausdauereinheit: läuft nach der Uhr durch die Abschnitte. skip = übersprungene Sekunden, pz = angehalten seit */
  function startC(p,done){
    const d=done||today();runC={kind:'c',p:p.id,n:p.n,sp:p.sp,segs:p.segs,t0:Date.now(),pz:0,skip:0,at:0,d,end:!!done,min:done?pmin(p):0,list:[]};
    saveRun();go('train');
  }
  const segSum=r=>r.segs.reduce((s,x)=>s+x.s,0),elap=r=>((r.pz||Date.now())-r.t0)/1000;
  function segAt(r){let e=elap(r),i=0;while(i<r.segs.length&&e>=r.segs[i].s){e-=r.segs[i].s;i++}return{i,e,left:i<r.segs.length?r.segs[i].s-e:0}}
  function stopC(r){r.min=clamp(Math.round((Math.min(elap(r),segSum(r))-r.skip)/60),1,600);r.end=true;r.pz=r.pz||Date.now();saveRun()}
  const ZN=['','locker','ruhig','zügig'];
  const segBar=(l,i=-1)=>`<div class="sgb" aria-hidden="true">${l.map((x,k)=>`<i class="z${x.z} ${k<i?'ok':k===i?'now':''}" style="flex:${x.s}"></i>`).join('')}</div>`;
  /* gleiche Paare (Laufen/Gehen, Zügig/Locker) zusammenfassen */
  function segRows(l){
    const o=[],eq=(a,b)=>a&&b&&a.n===b.n&&a.s===b.s;
    for(let i=0;i<l.length;i++){const a=l[i],b=l[i+1];let n=0;
      if(b)while(eq(l[i+2*n],a)&&eq(l[i+2*n+1],b))n++;
      const t=n&&eq(l[i+2*n],a)?1:0;
      if(n+t>1){o.push([`${n+t} × ${a.n}, dazwischen ${b.n.toLowerCase()}`,`${secs(a.s)} / ${secs(b.s)}`,a.h,a.z]);i+=2*n+t-1}else o.push([a.n,secs(a.s),a.h,a.z])}
    return o.map(([n,t,h,z])=>`<div class="sgr"><i class="z${z}"></i><span><b>${esc(n)}</b>${h?`<small>${esc(h)}</small>`:''}</span><em>${t}</em></div>`).join('');
  }
  function renderC(r){
    const s=segAt(r);if(s.i>=r.segs.length){stopC(r);return renderRun()}
    const x=r.segs[s.i],nx=r.segs[s.i+1];
    $('view').innerHTML=`<div class="card rcard crun"><div class="fmeta" style="margin:0"><span>Abschnitt ${s.i+1} von ${r.segs.length}</span><span>noch <b id="rc-all"></b></span></div>${segBar(r.segs,s.i)}${pic(exOf(SPORT[r.sp].ex),!r.pz,'big')}<h2>${esc(x.n)}</h2><b class="cclk" id="rc-t"></b><p class="rtar">${r.pz?'Angehalten':'Tempo: '+ZN[x.z]}</p>${x.h?`<p class="rtip">${esc(x.h)}</p>`:''}${nx?`<p class="hint" style="margin:12px 0 0">Danach: ${esc(nx.n)}, ${secs(nx.s)}</p>`:''}</div>${F('cpause',r.pz?ic('play',18,2)+' Weiter':'Pause','btn main rbig')}<div class="frow2">${F('cskip',nx?'Nächster Abschnitt':'Fertig','btn')}${F('cend','Beenden','btn')}</div><p class="hint" style="margin:14px 2px 0">Der Ton beim Wechsel kommt nur, solange der Bildschirm an ist. Die Zeit läuft auch sonst richtig weiter.</p>`;
    tickC(r);
  }
  function tickC(r){
    if(r.end)return;const s=segAt(r);
    if(s.i!==r.at){r.at=s.i;if(!r.pz){beep(s.i<r.segs.length?880:660,.35);if(s.i<r.segs.length&&r.segs[s.i].z===3)setTimeout(()=>beep(1040,.3),260)}if(s.i>=r.segs.length)stopC(r);else saveRun();render();return}
    const n=Math.ceil(s.left);if(!r.pz&&n<=3&&r.b!==s.i+'|'+n){r.b=s.i+'|'+n;beep(700,.1)}
    const a=$('rc-t'),b=$('rc-all');if(a)a.textContent=clock(s.left);if(b)b.textContent=clock(segSum(r)-elap(r));
  }
  const RPE=[['1','Leicht'],['2','Genau richtig'],['3','Sehr anstrengend']];
  /* Strecke: eingegeben in km oder Metern, gespeichert immer in km */
  const toKm=(sp,v)=>{const n=num(v);return n>0?clamp(r2(SPORT[sp].u==='m'?n/1000:n),0,1000):0},r2=x=>Math.round(x*1000)/1000;
  const kmTxt=(sp,km)=>SPORT[sp]&&SPORT[sp].u==='m'?de(Math.round(km*1000))+' m':de(km,km<10?2:1)+' km';
  const paceTxt=(sp,min,km)=>{if(!km||!min)return'';if(sp==='bike'||sp==='cross')return de(km/(min/60),1)+' km/h';const f=sp==='swim'?.1:sp==='rower'?.5:1,s=Math.round(min*60/km*f);return clock(s)+(sp==='swim'?' min/100 m':sp==='rower'?' min/500 m':' min/km')};
  function endC(r){
    const m=SPORT[r.sp].u==='m';
    return `<div class="card rcard rend"><i class="tick big">${ic('check',34,2.6)}</i><h2>${esc(r.n)}</h2><p class="hint" style="margin:4px 0 0">Stark! Trag noch ein, wie es war.</p><div class="ftiles"><div class="setr"><label><input id="rr-min" data-r="min" inputmode="numeric" value="${r.min||1}" aria-label="Dauer in Minuten"><small>Minuten</small></label></div><div class="setr"><label><input id="rr-km" data-r="km" inputmode="decimal" value="${esc(r.km||'')}" placeholder="–" aria-label="Strecke in ${m?'Metern':'Kilometern'}"><small>${m?'Meter':'km'}</small></label></div></div><p class="hint" id="rr-pace" style="min-height:20px;margin:8px 0 0">${paceTxt(r.sp,num(r.min),toKm(r.sp,r.km))}</p><div class="lbl" style="text-align:left">Wie anstrengend war es?</div><div class="mpick">${RPE.map(([k,n])=>F('crpe|'+k,n,'chip'+(String(r.rpe)===k?' on':''),`aria-pressed="${String(r.rpe)===k}"`)).join('')}</div><input id="rr-note" data-r="note" type="text" maxlength="200" value="${esc(r.note||'')}" placeholder="Notiz (optional)" aria-label="Notiz zum Training" autocomplete="off"></div>${F('rsave','Training speichern','btn main rbig')}${F('rdrop','Verwerfen','btn danger')}`;
  }
  // Gewicht vom letzten Mal übernehmen
  function runItem(i,small){const l=(past(i.ex,1)[0]||{s:[]}).s;return{ex:i.ex,v:num(i.v),r:num(i.r),sets:[...Array(small?1:clamp(num(i.s,1),1,20))].map((_,j)=>({v:num(i.v),k:num((l[j]||l[l.length-1]||[])[1])||num(i.kg),ok:0}))}}
  function free(){if(getRun())return;audio();runC={p:'frei',n:'Freies Training',t0:Date.now(),d:today(),i:0,rest:null,hold:null,end:false,list:[]};saveRun();go('train')}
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
    if(runC.kind==='c')return tickC(runC);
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
    setTop(r.n,'',{back:'Training'});
    if(r.kind==='c'){if(r.end)$('view').innerHTML=endC(r);else renderC(r);return}
    if(r.end){$('view').innerHTML=endHTML(r);return}
    if(!r.list.length){$('view').innerHTML=`<div class="card rcard rend"><i class="tick big">${ic('dumb',34,2)}</i><h2>Womit fängst du an?</h2><p class="hint" style="margin:4px 0 0">Such dir eine Übung aus. Weitere fügst du einfach unterwegs hinzu.</p></div>${F('rpick|add',ic('plus',18,2.2)+' Übung wählen','btn main rbig')}${F('rdrop','Abbrechen','btn')}`;return}
    const x=r.list[r.i],e=exOf(x.ex),cur=x.sets.findIndex(s=>!s.ok),pa=past(x.ex,1)[0],mn=inMin(e),kg=hasKg(e);
    let h=`<div class="rprog">${r.list.map((y,k)=>`<i class="${full(y)?'g':''}${k===r.i?' now':''}"></i>`).join('')}</div><div class="fmeta"><span>Übung ${r.i+1} von ${r.list.length}</span><span id="rt-el">${clock((Date.now()-r.t0)/1000)}</span></div>`;
    if(r.rest)h+=`<div class="restb"><span><small>${r.rest.pz?'Pause angehalten':'Pause'}</small><b id="rt-rest">${clock((r.rest.end-(r.rest.pz||Date.now()))/1000)}</b></span><div class="bar5"><i id="rt-rbar" style="width:100%"></i></div><div class="na">${F('rplus','+15 s','nbtn')}${F('rpause',r.rest.pz?'Weiter':'Anhalten','nbtn'+(r.rest.pz?' main':''))}${F('rskip','Überspringen','nbtn')}</div></div>`;
    if(r.hold)h+=`<div class="holdb"><small id="rt-hl">Mach dich bereit</small><b id="rt-hold"></b><div class="na">${F('rhoff','Abbrechen','nbtn')}${F('rpause',r.hold.pz?'Weiter':'Anhalten','nbtn'+(r.hold.pz?' main':''))}${F('rhdone','Sofort starten','nbtn','id="rt-hd"')}</div></div>`;
    h+=`<div class="card rcard">${pic(e,true,'big')}<h2>${esc(e.n)}</h2><p class="rtar">${x.sets.length} × ${amt(e,x.v)}</p>${muTags(e)}`;
    if(e.t)h+=`<p class="rtip">${esc(e.t)}</p>`;
    if(pa){const ok=kg&&pa.s.length>=x.sets.length&&pa.s.every(q=>q[0]>=x.v),tk=Math.max(0,...pa.s.map(q=>num(q[1]))),op=x.sets.filter(q=>!q.ok);h+=`<p class="hint" style="margin:8px 0 0">Letztes Mal: ${setsTxt(e,pa.s)}.${ok?' Alles geschafft.':''}</p>`;if(ok&&op.length&&(tk?op[0].k<tk+2.5:op[0].v<x.v+1))h+=F('rinc|'+(tk?tk+2.5:0),ic('up',15,2.2)+(tk?` Heute ${de(tk+2.5,1)} kg versuchen`:` Heute ${de(x.v+1)} Wiederholungen versuchen`),'chip rinc')}
    h+=`<div class="sets">${x.sets.map((s,j)=>`<div class="setr ${s.ok?'ok':''} ${j===cur?'cur':''}"><span>Satz ${j+1}</span><label><input id="rr-v${j}" data-r="v|${j}" inputmode="decimal" value="${mn?de(s.v/60,1):s.v}" aria-label="Satz ${j+1}: ${mn?'Minuten':e.m==='t'?'Sekunden':'Wiederholungen'}"><small>${mn?'Min.':e.m==='t'?'s':'Wdh.'}</small></label>${kg?`<label><input id="rr-k${j}" data-r="k|${j}" inputmode="decimal" value="${s.k?String(s.k).replace('.',','):''}" placeholder="0" aria-label="Satz ${j+1}: Gewicht"><small>kg</small></label>`:'<label></label>'}${F('rset|'+j,ic('check',18,3),'tck',`aria-label="Satz ${j+1} geschafft" aria-pressed="${!!s.ok}"`)}</div>`).join('')}</div>${F('radd','+ Satz','link')}</div>`;
    if(!r.hold&&cur>=0)h+=F('rmain',e.m==='t'?ic('play',18,2)+` Satz ${cur+1} starten: ${amt(e,x.sets[cur].v)}`:ic('check',18,2.6)+` Satz ${cur+1} geschafft`,'btn main rbig');
    else if(!r.hold&&r.i<r.list.length-1)h+=F('rgo|1','Nächste Übung','btn main rbig');
    const nx=r.list[r.i+1];
    h+=`<div class="frow2">${F('rgo|-1','Zurück','btn',r.i?'':'disabled')}${F('rgo|1',cur>=0?'Überspringen':'Weiter','btn',nx?'':'disabled')}</div>${nx?`<p class="hint" style="margin:14px 2px 0">Als Nächstes: ${esc(exOf(nx.ex).n)}</p>`:''}<div class="frow2">${F('rpick|swap',ic('repeat',16,2)+' Tauschen','btn')}${F('rpick|add',ic('plus',16,2.2)+' Übung','btn')}</div>${F('rend','Training beenden','btn')}`;
    $('view').innerHTML=h;onTick();
  }
  function logOf(r){return r.list.map(x=>({e:x.ex,s:x.sets.filter(s=>s.ok).map(s=>[s.v,s.k||0])})).filter(x=>x.s.length)}
  function endHTML(r){
    const l=logOf(r),n=l.reduce((s,x)=>s+x.s.length,0),all=r.list.reduce((s,x)=>s+x.sets.length,0),vol=Gym.volOf(l),pr=Gym.records(l);
    return `<div class="card rcard rend"><i class="tick big">${ic(n?'check':'dumb',34,2.6)}</i><h2>${n>=all?'Stark, alles geschafft!':n?'Gut gemacht!':'Noch kein Satz abgehakt'}</h2><p class="hint" style="margin:4px 0 0">${n?'Jede Einheit zählt für deine Serie.':'Geh zurück und hake deine Sätze ab.'}</p><div class="ftiles"><div><b>${n} / ${all}</b><small>Sätze</small></div><div><b>${l.length}</b><small>Übungen</small></div>${vol?`<div><b>${de(Math.round(vol))} kg</b><small>insgesamt bewegt</small></div>`:''}<div class="setr"><label><input id="rr-min" data-r="min" inputmode="numeric" value="${r.min||1}" aria-label="Dauer in Minuten"><small>Minuten</small></label></div></div>${pr.length?`<div class="prs"><b>${ic('star',17,2)} ${pr.length===1?'Neuer Bestwert':pr.length+' neue Bestwerte'}</b>${pr.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${n?`<input id="rr-note" data-r="note" type="text" maxlength="200" value="${esc(r.note||'')}" placeholder="Notiz, z. B. Schulter zwickt" aria-label="Notiz zum Training" autocomplete="off">`:''}</div>${n?F('rsave','Training speichern','btn main rbig'):''}${F('rback','Weiter trainieren','btn'+(n?'':' main'))}${F('rdrop','Verwerfen','btn danger')}`;
  }
  const doneMsg=()=>{const w=week(monday(today()));return w.plan?`Geschafft! ${Math.min(w.done,w.plan)} von ${w.plan} Trainings diese Woche.`:'Geschafft!'};
  function finish(){
    const r=runC,l=logOf(r),c=r.kind==='c',km=c?toKm(r.sp,r.km):0;if(!l.length&&!c)return;
    const m={id:uid(),t:r.n,min:clamp(Math.round(num(r.min,1)),1,600),p:r.p,...(c?Object.assign({sp:r.sp},km?{km}:{},r.rpe?{rpe:+r.rpe}:{}):{log:l}),...((r.note||'').trim()?{note:r.note.trim()}:{})},d=r.d;
    editDay(d,o=>{o.move=(o.move||[]).concat(m)});runC=null;saveRun();C.show('train',today());toast(doneMsg(),true);
  }

  /* ---------- Fenster ---------- */
  const TITLE={wiz:'Dein Trainingsplan',ps:'Einheit',tgoal:'Ziel',rpick:'Übung wählen',plan:'Training',pick:'Übungen auswählen',lib:'Alle Übungen',exinfo:'Übung',exedit:'Übung bearbeiten',habit:'Gewohnheit',sess:'Training',focus:'Deine zwei Schwerpunkte',review:'Dein Wochenrückblick'};
  let q='',grp='',dirty=false;
  const to=(k,x)=>{Object.assign(sh(),x,{k});C.title(k);C.body();const p=document.querySelector('#sheet .panel');if(p)p.scrollTop=0};
  const dayPick=l=>`<div class="dpick">${WD.map((w,i)=>F('dtog|'+i,w,l.includes(i)?'on':'',`aria-label="${WDL[i]}" aria-pressed="${l.includes(i)}"`)).join('')}</div>`;
  const newItem=id=>{const e=exOf(id);return{ex:id,s:e.s,v:e.v,r:e.r,kg:0}};
  function exList(){
    const s=nutNorm(q),mode=sh().k,P=sh().p;
    const l=allEx().filter(e=>wxIn(e,grp)&&(!s||nutNorm(e.n).includes(s)));
    return (l.map(e=>{const n=mode==='pick'?P.list.filter(i=>i.ex===e.id).length:0;return `<div class="ffood ${n?'in':''}">${F((mode==='pick'?'padd|':mode==='rpick'?'rput|':'exinfo|')+e.id,`${pic(e,false,'mini')}<span class="st"><b>${esc(e.n)}</b><small>${esc(e.g||'Eigene')} · ${e.s} × ${amt(e,e.v)}</small></span>${mode==='pick'?`<i class="addi">${ic(n?'check':'plus',16,2.6)}</i>`:ic('chevR',18,2)}`,'srow',mode==='pick'?`aria-pressed="${n>0}"`:'')}${mode==='pick'?F('exinfo|'+e.id,'Info','link'):''}</div>`}).join('')||`<p class="hint" style="margin-top:12px">Dazu finde ich keine Übung. Leg sie einfach selbst an.</p>`);
  }
  function body(k){
    const s=sh();
    if(k==='plan'){
      const p=s.p;
      return `<div class="lbl" style="margin-top:4px">Name</div><input id="fw-n" type="text" maxlength="60" value="${esc(p.n)}" placeholder="z. B. Stretching" aria-label="Name des Trainings" autocomplete="off"><div class="lbl">An welchen Tagen?</div>${dayPick(p.days)}<p class="hint" style="margin:8px 0 0">Ohne feste Tage startest du es, wann du magst.</p><div class="lbl">Übungen${p.list.length?` · ca. ${est(p.list)} Min.`:''}</div>${p.list.map((i,j)=>{const e=exOf(i.ex),o=s.open===j,mn=inMin(e);return `<div class="pitem ${o?'open':''}">${F('pit|'+j,`${pic(e,false,'mini')}<span class="st"><b>${esc(e.n)}</b><small>${itTxt(i)}${num(i.r)?` · ${de(i.r)} s Pause`:''}</small></span>${ic(o?'x':'sliders',18,2)}`,'srow',`aria-expanded="${o}"`)}${o?`<div class="${hasKg(e)?'four':'three'}">${[['s','Sätze',i.s],['v',mn?'Minuten':e.m==='t'?'Sekunden':'Wdh.',mn?r1(i.v/60):i.v],['r','Pause s',i.r]].concat(hasKg(e)?[['kg','kg',num(i.kg)||'']]:[]).map(([f,l,v])=>`<div><div class="lbl">${l}</div><input type="text" data-pi="${f}" inputmode="decimal" value="${esc(String(v).replace('.',','))}" placeholder="0" aria-label="${l}"></div>`).join('')}</div><div class="pacts">${F('pmv|-1','Nach oben','chip',j?'':'disabled')}${F('pmv|1','Nach unten','chip',j<p.list.length-1?'':'disabled')}${F('prm','Entfernen','chip red')}</div>`:''}</div>`}).join('')}${F('ppick',ic('plus',18,2.2)+' Übungen hinzufügen','btn'+(p.list.length?'':' main'))}<div class="acts">${p.id?F('pdel','Löschen','del'):''}<button type="submit" class="ok">Speichern</button></div>`;
    }
    if(k==='pick'||k==='lib'||k==='rpick')return `<input id="fit-xq" class="xq" type="search" value="${esc(q)}" placeholder="Übung suchen" aria-label="Übung suchen" autocomplete="off" enterkeyhint="search"><div class="frow" style="margin-top:10px">${[''].concat(WX_FIL).map(g=>F('grp|'+g,g||'Alle','chip'+(grp===g?' on':''))).join('')}</div><div id="fit-xl">${exList()}</div>${k==='rpick'?'':F('exnew',ic('plus',18,2.2)+' Eigene Übung anlegen','btn')}${k==='pick'?`<div class="acts sticky">${F('pback',`Fertig${s.p.list.length?` (${s.p.list.length})`:''}`,'ok')}</div>`:''}`;
    if(k==='exinfo'){
      const e=exOf(s.x),l=past(s.x);
      return `${pic(e,true,'big')}<b class="fname" style="margin-top:12px">${esc(e.n)}</b><p class="hint" style="margin:2px 0 0">${esc(e.g||'Eigene Übung')} · Vorschlag ${e.s} × ${amt(e,e.v)}</p>${e.t?`<p class="rtip">${esc(e.t)}</p>`:''}${muCard(e)}${Gym.exStats(s.x)}${l.length?`<div class="lbl">Letzte Einheiten</div>${l.map(h=>`<div class="rrow"><span class="rn">${setsTxt(e,h.s)}</span><span class="ra">${new Date(h.d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'})}</span></div>`).join('')}`:''}<div class="acts">${s.from?F('xback','Zurück'):''}${F('exedit|'+s.x,'Bearbeiten oder Foto','ok')}</div>`;
    }
    if(k==='exedit'){
      const e=s.e,mn=inMin(e),b=WX_MAP.has(e.id);
      return `<div id="fx-prev">${pic(e,false,'big')}</div><div class="acts" style="margin-top:10px">${F('xpic',okImg(e.img)?'Anderes Foto':'Foto wählen')}${okImg(e.img)?F('xpicrm','Foto entfernen'):''}</div><input type="file" id="fx-file" accept="image/*" hidden aria-label="Foto der Übung"><div class="lbl">Name</div><input id="fx-n" type="text" maxlength="60" value="${esc(e.n||'')}" placeholder="z. B. Beinpresse" aria-label="Name der Übung" autocomplete="off"><div class="two"><div><div class="lbl">Bereich</div><select id="fx-g" aria-label="Bereich">${opts(WX_GROUPS.map(g=>[g,g]),e.g||'Beine')}</select></div><div><div class="lbl">Gezählt wird</div><select id="fx-m" aria-label="Gezählt wird">${opts([['r','Wiederholungen'],['t','Zeit']],e.m||'r')}</select></div></div><div class="three"><div>${inp('fx-s','Sätze',e.s||3)}</div><div>${inp('fx-v',e.m==='t'?(mn?'Minuten':'Sekunden'):'Wdh.',mn?r1(e.v/60):e.v||10)}</div><div>${inp('fx-r','Pause s',num(e.r))}</div></div><div class="lbl">Ausführung (optional)</div><textarea id="fx-t" class="ta" rows="4" maxlength="600" placeholder="Worauf willst du achten?" aria-label="Ausführung">${esc(e.t||'')}</textarea><div class="acts">${s.isNew||(b&&(!rec('ex:'+e.id).n||rec('ex:'+e.id).del))?F('xback','Abbrechen'):F('xdel|'+e.id,b?'Zurücksetzen':'Löschen','del')}<button type="submit" class="ok">Speichern</button></div>`;
    }
    if(k==='habit')return `<div class="lbl" style="margin-top:4px">Was möchtest du dir angewöhnen?</div><input id="fw-n" type="text" maxlength="60" value="${esc(s.p.n)}" placeholder="z. B. 10 Minuten lesen" aria-label="Gewohnheit" autocomplete="off">${s.p.id?'':`<div class="mpick">${['Meditieren','Früh ins Bett','Gemüse gegessen','Kein Handy im Bett','Treppe statt Aufzug'].map(n=>F('hname|'+n,n,'chip')).join('')}</div>`}<div class="lbl">An welchen Tagen?</div>${dayPick(s.p.days)}<div class="acts">${s.p.id?F('hdel','Löschen','del'):''}<button type="submit" class="ok">Speichern</button></div>`;
    if(k==='focus'){
      const all=habits().filter(h=>h.k!=='open');
      return `<p class="hint" style="margin:0">Je kleiner der Anfang, desto eher bleibst du dran. Eine genaue Situation als Auslöser hilft mehr als ein guter Vorsatz.</p>${s.p.items.map((i,j)=>`<div class="fslot"><div class="lbl">${j?'Zweiter Schwerpunkt':'Erster Schwerpunkt'}</div><select data-fo="${j}|id" aria-label="Schwerpunkt ${j+1}">${opts((j?[['','Nur einer reicht']]:[]).concat(all.map(h=>[h.k,h.n]).map(([a,b])=>[esc(a),esc(b)])),i.id)}</select>${i.id?[['when','Wenn …'],['then','… dann'],['mini','Mini-Version für schlechte Tage']].map(([f,l])=>`<div class="lbl">${l}</div><input type="text" maxlength="120" data-fo="${j}|${f}" value="${esc(i[f]||'')}" aria-label="${l}" autocomplete="off">`).join('')+`<p class="hint" style="margin:8px 0 0">Los geht es mit ${i.from?target(i):ladder(i.id)[startLvl(i.id)]} guten Tagen pro Woche.</p>`:''}</div>`).join('')}<div class="lbl">Wer willst du sein? (optional)</div><input type="text" maxlength="100" id="fo-who" value="${esc(s.p.who)}" placeholder="Ich bin jemand, der auf sich achtet" aria-label="Wer willst du sein?" autocomplete="off">${okBtn('Speichern')}`;
    }
    if(k==='wiz'||k==='ps'||k==='tgoal')return Gym.body(k,s);
    if(k==='review'){
      const w=s.w,e=addDays(w,6),tw=week(w);
      return `<div class="rvs">${focus().map(i=>{const n=goodDays(i.id,w,e);return `<div class="rrow"><span class="rn">${esc(hab(i.id).n)}</span><span class="ra">${n} von ${target(i)} Tagen${n>=target(i)?' ✓':''}</span></div>`}).join('')}${tw.plan?`<div class="rrow"><span class="rn">Training</span><span class="ra">${tw.done} von ${tw.plan}</span></div>`:''}</div><div class="lbl">Was lief gut?</div><input id="rv-good" type="text" maxlength="160" value="${esc(s.good||'')}" placeholder="Auch Kleines zählt" aria-label="Was lief gut?" autocomplete="off"><div class="lbl">Was war im Weg?</div><div class="mpick">${BLOCK.map(b=>F('rvb|'+b,b,'chip'+(s.block===b?' on':''),`aria-pressed="${s.block===b}"`)).join('')}</div><div class="lbl">Was machst du dir nächste Woche leichter?</div><input id="rv-next" type="text" maxlength="160" value="${esc(s.next||'')}" placeholder="Eine Kleinigkeit reicht" aria-label="Nächster kleiner Schritt" autocomplete="off">${okBtn('Fertig')}`;
    }
    if(k==='sess'){const m=s.m;return `<b class="fname">${esc(m.t)}</b><p class="hint" style="margin:2px 0 8px">${new Date(s.d+'T00:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})} · ${de(m.min)} Min.${Gym.volOf(m.log)?' · '+de(Math.round(Gym.volOf(m.log)))+' kg bewegt':''}</p>${m.sp?`<div class="ftiles exst">${m.km?`<div><b>${kmTxt(m.sp,m.km)}</b><small>Strecke</small></div><div><b>${paceTxt(m.sp,m.min,m.km)}</b><small>Tempo im Schnitt</small></div>`:''}${m.rpe?`<div><b>${RPE[m.rpe-1][1]}</b><small>Anstrengung</small></div>`:''}</div>`:''}${m.note?`<p class="rtip">${esc(m.note)}</p>`:''}${m.log?m.log.map(x=>{const e=exOf(x.e);return `<div class="rrow"><span class="rn">${esc(e.n)}</span><span class="ra" style="white-space:normal;text-align:right">${setsTxt(e,x.s)}</span></div>`}).join(''):m.sp?'':'<p class="hint">Ohne einzelne Sätze eingetragen.</p>'}${m.log?F('sesstpl',ic('copy',16,2)+' Als eigenes Training speichern','btn'):''}<div class="acts">${F('sessdel','Löschen','del')}${F('sessok','Schließen','ok')}</div>`}
    return '';
  }
  function readEx(){const e=sh().e;if(!$('fx-n'))return;e.n=val('fx-n');const ow=inMin(e);const v=nv('fx-v',.1,36000);e.g=val('fx-g');e.m=val('fx-m');if(v)e.v=ow?Math.round(v*60):Math.round(v);e.s=Math.round(nv('fx-s',1,20))||3;e.r=Math.round(nv('fx-r',0,900));e.t=val('fx-t')}
  function planDraft(p){return{id:p?p.id:'',n:p?p.n:'',days:p?nowDays(p).slice():[],list:p?(p.list||[]).map(i=>Object.assign({},i)):[]}}
  const shutSheet=()=>{dirty=false;closeSheet()};
  function closed(s){                                       // Fenster aus Versehen geschlossen: Entwurf nicht verlieren
    if(dirty&&s.p&&s.p.list&&['plan','pick','exinfo','exedit'].includes(s.k)){const p=s.p;setTimeout(()=>toastUndo('Änderungen nicht gespeichert',()=>{dirty=true;C.open('plan',{p})}),0)}
    if(s.k==='wiz'&&s.p&&s.p.step>1&&!s.ok){const p=s.p;setTimeout(()=>toastUndo('Plan noch nicht übernommen',()=>C.open('wiz',{p})),0)}
    dirty=false;
  }
  function submit(k){
    const s=sh();if(k==='wiz'||k==='ps'||k==='tgoal')return Gym.submit(k,s);
    if(k==='pick'||k==='lib'||k==='rpick'){const a=document.activeElement;if(a&&a.blur)a.blur()}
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
    }else if(k==='focus'){
      const it=s.p.items.filter((i,j,a)=>i.id&&a.findIndex(x=>x.id===i.id)===j),t=today(),old=focus();if(!it.length)return true;
      edit('focus',o=>{o.who=s.p.who.trim();o.items=it.map(i=>{const e=old.find(x=>x.id===i.id),b={id:i.id,when:i.when.trim(),then:i.then.trim(),mini:i.mini.trim()};return e?Object.assign({},e,b):Object.assign(b,{from:t,since:t,lvl:startLvl(i.id)})});o.done=(o.done||[]).filter(x=>!it.some(i=>i.id===x.id))});
      closeSheet();render();toast('Gespeichert. Klein anfangen, dranbleiben.',true);
    }else if(k==='review'){
      edit('rev:'+s.w,o=>{o.good=val('rv-good');o.block=s.block||'';o.next=val('rv-next');o.at=today()});
      closeSheet();render();toast('Rückblick gespeichert',true);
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
      focus:()=>{const o=FO(),f=focus(),mk=k=>{const x=hint(k);return{id:k,when:x[0],then:x[1],mini:x[2]}},l=f.length?f.map(i=>Object.assign({},i)):o.items?[]:[mk('cola'),mk('food')];while(l.length<2)l.push(l.length?{id:'',when:'',then:'',mini:''}:mk(['cola','food','sweet','move','water'].find(k=>!(o.done||[]).some(x=>x.id===k))||'food'));C.open('focus',{p:{who:o.who||'',items:l},mk})},
      snz:()=>{const i=v.lastIndexOf('|');C.snz(v.slice(0,i),addDays(today(),+v.slice(i+1)));render()},
      mini:()=>{const d=D(),old=mini(d,v);around(v,()=>editDay(d,o=>{if(v==='cola'||v==='sweet')o[v]=0;else{o.mini=o.mini||{};if(old)delete o.mini[v];else o.mini[v]=1}}))},
      lvl:()=>{const[k,n]=[v.slice(0,v.lastIndexOf('|')),+v.slice(v.lastIndexOf('|')+1)],old=focus().find(i=>i.id===k);if(!old)return;const a=lvl(old),b=old.since;setItem(k,i=>{i.lvl=a+n;i.since=today()});render();toastUndo(`Neue Stufe: ${target(focus().find(i=>i.id===k))} Tage pro Woche`,()=>setItem(k,i=>{i.lvl=a;i.since=b}))},
      grad:()=>{edit('focus',o=>{o.items=(o.items||[]).filter(i=>i.id!==v);o.done=(o.done||[]).filter(x=>x.id!==v).concat({id:v,d:today()})});render();click('focus','')},
      pcal:()=>{pathOpen=pathOpen===v?'':v;render()},
      ladd:()=>{const t=val('fw-later');if(!t)return;edit('focus',o=>{o.later=(o.later||[]).concat({id:uid(),t})});render()},
      ldel:()=>{const x=(FO().later||[]).find(q=>String(q.id)===v);edit('focus',o=>{o.later=(o.later||[]).filter(q=>String(q.id)!==v)});render();toastUndo('Entfernt',()=>edit('focus',o=>{o.later=(o.later||[]).concat(x)}))},
      review:()=>C.open('review',{w:v,block:'',good:'',next:''}),
      rvb:()=>{const o=val('rv-next');s.good=val('rv-good');s.next=!o||Object.values(NEXT).includes(o)?NEXT[v]:o;s.block=v;C.body()},
      ygood:()=>{
        const y=addDays(today(),-1),k=['cola','sweet'].filter(x=>statOf(x).mark[y]==='open');if(!k.length)return;
        editDay(y,o=>k.forEach(x=>o[x]=0));render();toastUndo('Für gestern eingetragen',()=>editDay(y,o=>k.forEach(x=>delete o[x])));
      },
      hab:()=>around('h:'+v,()=>editDay(D(),o=>{o.h=o.h||{};if(o.h[v])delete o.h[v];else o.h[v]=1})),
      habit:()=>{const h=v?rec('habit:'+v):null;C.open('habit',{p:{id:v,n:h?h.n:'',days:h?daysAt(h,today()).slice():[0,1,2,3,4,5,6]}})},
      hname:()=>{s.p.n=v;$('fw-n').value=v},
      hdel:()=>{const id=s.p.id;closeSheet();drop('habit:'+id,'Gewohnheit gelöscht');render()},
      tdone:()=>{const[pid,pd]=v.split('|'),d=pd||D(),p=planned(d).concat(plans()).find(x=>x.id===pid);if(!p)return;if(p.segs){if(getRun()){toast('Beende zuerst das laufende Training.',true);return}closeSheet();startC(p,d);return}const id=uid();if(pd)closeSheet();editDay(d,o=>{o.move=(o.move||[]).concat({id,t:p.n,min:pmin(p),p:p.id})});render();toastUndo(doneMsg(),()=>editDay(d,o=>{o.move=(o.move||[]).filter(m=>m.id!==id)}))},
      start:()=>start(v),rfree:free,
      sesstpl:()=>{const l=s.m.log.map(x=>{const b=newItem(x.e),t=x.s[0];return Object.assign(b,{s:x.s.length,v:num(t[0])||b.v,kg:Math.max(0,...x.s.map(q=>num(q[1])))})});dirty=true;C.open('plan',{p:{id:'',n:s.m.p==='frei'?'':s.m.t,days:[],list:l},open:-1})},startm:()=>start(v,true),resume:()=>{audio();go('train')},
      plan:()=>{dirty=false;C.open('plan',{p:planDraft(v?Object.assign({},rec('plan:'+v),{id:v}):null),open:-1})},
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
      rinc:()=>{const k=num(v);r.list[r.i].sets.forEach(q=>{if(!q.ok){if(k)q.k=k;else q.v=r.list[r.i].v+1}});saveRun();render()},
      rpick:()=>{q='';grp='';C.open('rpick',{m:v})},
      rput:()=>{const n=runItem(newItem(v)),x=r.list[r.i];r.hold=r.rest=null;if(s.m==='swap'&&x&&!x.sets.some(q=>q.ok))r.list[r.i]=n;else{const at=s.m==='swap'?r.i+1:r.list.length;r.list.splice(at,0,n);if(s.m==='swap'||r.list.length<2||full(x))r.i=at}r.end=false;saveRun();closeSheet();window.scrollTo(0,0);render()},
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
      cpause:()=>{if(r.pz){r.t0+=Date.now()-r.pz;r.pz=0}else r.pz=Date.now();saveRun();render()},
      cskip:()=>{const q=segAt(r);r.skip+=q.left;r.t0-=q.left*1000+5;r.at=q.i+1;if(r.at>=r.segs.length)stopC(r);else saveRun();render()},
      cend:()=>{stopC(r);window.scrollTo(0,0);render()},
      crpe:()=>{r.rpe=String(r.rpe)===v?'':v;saveRun();render()},
      rsave:finish,
      rdrop:()=>{const old=r;runC=null;saveRun();C.show('train');toastUndo('Training verworfen',()=>{runC=old;saveRun()})}
    };
    if(A[a]){A[a]();return true}
    if(R[a]){if(r){audio();R[a]()}return true}
    return false;
  }
  function input(t){
    const s=sh();if(t.dataset.tg){Gym.input(t,s);return true}
    if(t.dataset.r!==undefined){
      const r=runC;if(!r)return;const[f,j]=t.dataset.r.split('|');
      if(f==='note')r.note=t.value;else if(f==='min'||f==='km'){if(f==='km')r.km=t.value;else r.min=clamp(num(t.value),0,600);const q=$('rr-pace');if(q)q.textContent=paceTxt(r.sp,num(r.min),toKm(r.sp,r.km))}
      else{const x=r.list[r.i],z=x.sets[+j],n=clamp(num(t.value),0,f==='k'?1000:9999);if(!z)return;if(f==='k'){z.k=n;x.sets.forEach((y,k)=>{if(k>+j&&!y.ok){y.k=n;const e=document.querySelector(`[data-r="k|${k}"]`);if(e)e.value=t.value}})}else if(n>0)z.v=inMin(exOf(x.ex))?Math.round(n*60):Math.round(n)}
      saveRun();
    }else if(t.dataset.fo){const[j,f]=t.dataset.fo.split('|'),i=s.p.items[+j];if(f==='id'){if(i.id===t.value)return true;s.p.items[+j]=t.value?s.mk(t.value):{id:'',when:'',then:'',mini:''};C.body()}else i[f]=t.value
    }else if(t.id==='fo-who'){s.p.who=t.value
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
    if(/^(pz|au)-/.test(t.id))return Coins.change(t);if(/^sh-/.test(t.id))return Shots.change(t);
    if(t.id!=='fx-file')return;const f=t.files&&t.files[0];t.value='';if(!f)return;const e=sh().e;
    try{const img=await coverFromFile(f,640,.72);if(sh().e!==e)return;readEx();e.img=img;C.body()}catch(x){toast('Das Bild konnte nicht geladen werden.',true)}
  }
  return{click,input,change,submit,body,closed,TITLE,renderRun,todayHTML,quickHTML,pathHTML,X:{calendar,early,exOf,allEx,pic,amt,plural,WD,WDL,plans,week,missed,daysAt,nowDays,setDays,est,jok,past,monday,progOf,wkOf,at,pmin,ready,psub,lead,plev,segBar,segRows,toKm,kmTxt,paceTxt,secs,clock,itTxt},running:()=>view==='train',focusCard,restHTML,focus,habits,isFocus,planned,doneOf,getRun,est,around,sim,stat:statOf,weekStat};
})();
