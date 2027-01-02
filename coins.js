'use strict';
/* Coins, Prämien, Streak und Auszeiten. Alles persönlich, im Speicher von Fit.core:
   act:<Tag> = Erledigtes aus den gemeinsamen Bereichen {plan,shop,rec,game}, prize:<id> = Prämie {n,eur,c,img,multi}; c = Kosten in Coins aus dem Preis, ältere Prämien haben noch kein eur,
   buy:<id> = eingelöst {n,c,d,p}, pause:<id> = Auszeit {n,f,t,tr,me}.
   Der Kontostand wird immer aus den Einträgen gerechnet, nie gespeichert. So zählt nichts doppelt, auch nicht auf zwei Geräten,
   und gelöschte Einträge nehmen ihre Coins wieder mit. Wer Werte in RULES ändert, ändert damit auch frühere Tage. */
const Coins=(()=>{
  const C=Fit.core,{num,de,rec,day,edit,list,F,bar,val,okBtn}=C;
  const START='2027-01-01',BON={3:3,7:5,14:10,21:10,30:20,50:30,75:30};
  const bonus=n=>BON[n]||(n>=100&&n%50===0?50:0);
  const act=d=>rec('act:'+d),pl=(n,a,b)=>n+' '+(n===1?a:b),cs=n=>de(n)+(n===1?' Coin':' Coins');
  const dt=(d,y)=>new Date(d+'T00:00').toLocaleDateString('de-DE',Object.assign({day:'numeric',month:'long'},y?{year:'numeric'}:{}));

  /* ---------- Auszeiten ---------- */
  let memo=null;
  const reset=()=>{memo=null};
  const pauses=()=>{if(!memo){memo=list('pause:').map(([id,p])=>Object.assign({},p,{id})).filter(p=>p.f&&p.t>=p.f).sort((a,b)=>a.f<b.f?-1:1);setTimeout(reset,0)}return memo};
  const off=d=>pauses().find(p=>d>=p.f&&d<=p.t)||null;
  const trainOff=d=>pauses().some(p=>p.tr&&d>=p.f&&d<=p.t);
  const mealOff=d=>(settings.off||[]).find(p=>d>=p.f&&d<=p.t)||null;      // gemeinsam, steht in den Einstellungen
  const offWeek=m=>{if(!pauses().some(p=>p.tr&&p.t>=m&&p.f<=addDays(m,6)))return false;let n=0;for(let i=0;i<7;i++)if(trainOff(addDays(m,i)))n++;return n>=4};
  /* Trainingsplan: Wochen mit mindestens vier freien Tagen zählen nicht mit, der Plan rückt nach hinten. */
  const shifts=()=>pauses().some(p=>p.tr);
  function wkStart(o,wk){let m=o.from;if(!shifts())return addDays(m,(wk-1)*7);for(let i=0,n=0;i<400;i++,m=addDays(m,7))if(!offWeek(m)&&++n>=wk)return m;return m}
  const endOf=o=>shifts()&&o.from&&o.weeks?addDays(wkStart(o,o.weeks),7):o.end;
  const lostWeeks=(o,mon)=>{let n=0;if(shifts())for(let m=o.from;m<=mon;m=addDays(m,7))if(offWeek(m))n++;return n};

  /* ---------- Verdienen ---------- */
  const RULES=[
    ['open','App geöffnet',1,d=>rec('opn:'+d).at],
    ['eat','Essen eingetragen',1,(d,o)=>(o.eat||[]).length],
    ['full','Tag abgeschlossen',2,(d,o)=>o.full&&(o.eat||[]).length],
    ['goal','Im Kalorienziel geblieben',2,(d,o)=>{if(!o.full||!num(o.g))return 0;const k=C.sum(d).k;return k<=o.g*1.05&&k>=o.g*.7}],
    ['cook','Geplantes Gericht gegessen',1,(d,o)=>(o.eat||[]).some(e=>e.m)],
    ['train','Training geschafft',5,(d,o)=>(o.move||[]).some(m=>m.p!==undefined||m.log)],
    ['move','Andere Bewegung ab 10 Minuten',2,(d,o)=>(o.move||[]).some(m=>m.p===undefined&&!m.log&&num(m.min)>=10)],
    ['water','1,5 Liter getrunken',1,(d,o)=>num(o.water)>=1500],
    ['cola','Keine Cola',1,(d,o)=>o.cola===0],
    ['sweet','Nichts Süßes',1,(d,o)=>o.sweet===0],
    ['hab','Eigene Gewohnheit, bis zu drei am Tag',1,(d,o)=>Math.min(3,Object.values(o.h||{}).filter(Boolean).length)],
    ['w','Gewicht eingetragen',1,(d,o)=>num(o.w)>0],
    ['sl','Schlaf eingetragen',1,(d,o)=>num(o.sl)>0],
    ['m','Körpermaße eingetragen',2,(d,o)=>Object.keys(o.m||{}).length],
    ['shot','Fortschrittsbild gemacht',2,d=>Shots.on(d)],
    ['plan','Essen geplant',2,d=>act(d).plan],
    ['shop','Einkauf abgeschlossen',2,d=>act(d).shop],
    ['rec','Neues Rezept angelegt',2,d=>act(d).rec],
    ['game','Im Gamecenter gespielt',1,d=>act(d).game]];
  const REV=['rev','Wochenrückblick gemacht',3];
  const revOn=d=>list('rev:').some(([,r])=>r.at===d);
  function got(d,o=day(d)){
    const l=RULES.map(([k,n,c,f])=>{const x=f(d,o);return[k,n,c*(k==='hab'?x:x?1:0)]}).filter(x=>x[2]>0);
    return l;
  }
  const streak=()=>Train.stat('open');
  const bonuses=s=>s.up.filter(([d,n])=>d>=START&&bonus(n)).map(([d,n])=>[d,n,bonus(n)]);
  const days=()=>{const s=new Set(),t=today();['day:','opn:','act:'].forEach(p=>list(p,true).forEach(([d])=>{if(d>=START&&d<=t)s.add(d)}));Shots.days().forEach(d=>{if(d>=START&&d<=t)s.add(d)});return[...s]};
  const sumOf=d=>got(d).reduce((s,x)=>s+x[2],0);
  const total=()=>days().reduce((s,d)=>s+sumOf(d),0)+list('rev:').filter(([,r])=>r.at>=START).length*REV[2]+bonuses(streak()).reduce((s,x)=>s+x[2],0);
  const spent=()=>list('buy:').reduce((s,[,b])=>s+num(b.c),0);
  const balance=()=>total()-spent();
  function onDay(d){                                          // alles, was an diesem Tag dazukam
    if(d<START)return[];
    return got(d).concat(revOn(d)?[REV]:[],bonuses(streak()).filter(b=>b[0]===d).map(b=>['bon',b[1]+' Tage in Folge dabei',b[2]]));
  }
  const dayN=d=>onDay(d).reduce((s,x)=>s+x[2],0);
  const did=k=>{const t=today();if(!act(t)[k])edit('act:'+t,o=>{o[k]=1})};
  function pace(){                                            // Schnitt pro Tag aus bis zu 14 Tagen, heute zählt nicht
    const t=today(),n=Math.min(14,Math.round((new Date(t+'T12:00')-new Date(START+'T12:00'))/864e5));let s=0,a=0;
    for(let i=1;i<=n;i++){const x=dayN(addDays(t,-i));if(x||a){s+=x}if(x)a=i}
    return a>=3?s/a:0;
  }
  const inTime=c=>{const p=pace();if(!(p>0))return'';const n=Math.ceil(c/p);return n<=1?'etwa einem Tag':n<14?'etwa '+n+' Tagen':n<70?'etwa '+Math.round(n/7)+' Wochen':'etwa '+Math.round(n/30)+' Monaten'};
  let fly=null,flyN=0;
  function gain(n){                                           // kurze Rückmeldung, ohne „Rückgängig“ zu verdecken
    if(n<=0)return;flyN=fly?flyN+n:n;let e=$('coinfly');
    if(!e){e=document.createElement('div');e.id='coinfly';e.setAttribute('role','status');document.body.appendChild(e)}
    e.innerHTML=ic('coin',20,2)+`<b>+${flyN}</b>`;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');
    clearTimeout(fly);fly=setTimeout(()=>{e.classList.remove('on');fly=null;flyN=0},1900);
  }

  /* ---------- Prämien ---------- */
  const FACTOR=1.5;                                           // Coins je Euro, immer aufgerundet
  const coinsFor=e=>Math.ceil(Math.round(e*100)*FACTOR/100-1e-9);
  const euro=e=>e.toLocaleString('de-DE',{minimumFractionDigits:e%1?2:0,maximumFractionDigits:2})+' €';
  function readEur(v){                                        // „1.299,90 €“, „1299.9“ und „1.299“ richtig lesen, sonst 0
    let t=String(v||'').replace(/[\s€]/g,'');if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');
    return/^\d+(\.\d*)?$/.test(t)?Math.round(+t*100)/100:0;
  }
  const okImg=s=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s||'');
  const buys=()=>list('buy:').map(([id,b])=>Object.assign({},b,{id})).sort((a,b)=>num(b.id)-num(a.id));
  const prizes=all=>{const b=new Set(buys().map(x=>String(x.p)));return list('prize:').map(([id,p])=>Object.assign({},p,{id})).filter(p=>all||p.multi||!b.has(p.id)).sort((a,b)=>num(a.c)-num(b.c)||num(a.id)-num(b.id))};
  const pic=(p,cls='')=>okImg(p.img)?`<img class="pzi ${cls}" src="${p.img}" alt="">`:`<span class="pzi none ${cls}">${ic('gift',cls==='mini'?24:38,1.5)}</span>`;
  const chips=()=>{const s=streak(),b=balance(),p=off(today());return `<span class="hchips">${F('open|streak',ic(p?'sun':'flame',16,2)+`<b>${s.n}</b>`,'hchip',`aria-label="Streak: ${pl(s.n,'Tag','Tage')} in Folge"`)}${F('seg|prize',ic('coin',16,2)+`<b>${de(b)}</b>`,'hchip coin',`aria-label="${cs(b)}, Prämien öffnen"`)}</span>`};
  const line=()=>{const t=today(),p=off(t),n=dayN(t);return p?`${p.n} bis ${dt(p.t)}. Deine Streak ist sicher.`:n?`Heute ${cs(n)} verdient`:'Schön, dass du da bist'};
  // Kleines Modul auf „Heute“: nächste Prämie, sonst Einladung, eine anzulegen
  function card(){
    const b=balance(),l=prizes(),can=l.filter(x=>num(x.c)<=b),p=l.find(x=>num(x.c)>b)||can[can.length-1];
    if(!p)return F('seg|prize',`${pic({},'mini')}<span><small>Prämien</small><b>Wofür sammelst du Coins?</b><small>Leg deine erste Prämie fest</small></span>${ic('chevR',18,2)}`,'card pzc');
    const ok=num(p.c)<=b;
    return F('seg|prize',`${pic(p,'mini')}<span><small>Prämien</small><b>${esc(p.n)}</b>${ok?'<small>Geschafft! Jetzt einlösen</small>':bar(b,p.c,'Coins für '+esc(p.n))+`<small>${de(Math.max(0,b))} von ${cs(num(p.c))}${can.length?` · ${can.length===1?esc(can[0].n):can.length+' Prämien'} einlösbar`:''}</small>`}</span>${ic('chevR',18,2)}`,'card pzc');
  }
  const top=()=>{const t=today(),mon=addDays(t,-dowIdx(t));let w=0;for(let d=mon;d<=t;d=addDays(d,1))w+=dayN(d);return[cs(balance()),`Heute +${de(dayN(t))}, diese Woche +${de(w)}`]};
  function page(){
    const b=balance(),l=prizes(),t=today(),now=onDay(t),hit=new Set(now.map(x=>x[0])),bs=buys();
    let h=l.length?`<div class="pzg">${l.map(p=>{const ok=num(p.c)<=b;return F('open|pz:'+p.id,`${pic(p)}<span><b>${esc(p.n)}</b><small>${cs(num(p.c))}</small>${ok?'<em>Einlösen</em>':bar(b,p.c,'Coins für '+esc(p.n))+`<small>noch ${de(p.c-b)}</small>`}</span>`,'pzk'+(ok?' ok':''),`aria-label="${esc(p.n)}, ${cs(num(p.c))}"`)}).join('')}</div>${F('open|pzlist','Prämien verwalten','btn')}`
      :`<section class="day0 pz0">${pic({})}<h2>Belohne dich selbst</h2><p>Leg fest, was du dir gönnen willst und was es kostet. Die Coins rechnet die App aus: Laufschuhe für 100 € sind 150 Coins.</p>${F('open|pzedit:',ic('plus',18,2.2)+' Erste Prämie anlegen','d0b')}</section>`;
    h+=`<div class="sec"><h2>Heute verdient</h2><span class="meta">${cs(dayN(t))}</span></div><div class="card rowsc">${now.length?now.map(x=>`<div class="feat"><span class="fent"><span>${esc(x[1])}</span><b>+${x[2]}</b></span></div>`).join(''):'<p class="hint" style="margin:0">Noch nichts. Trag dein Frühstück ein, das ist der erste Coin.</p>'}</div>`;
    h+=`<details class="tbl pzr"><summary>So verdienst du Coins</summary>${RULES.concat([REV]).map(([k,n,c])=>`<div class="feat"><span class="fent"><span>${n}</span><b>${hit.has(k)?ic('check',15,3)+' ':''}+${c}</b></span></div>`).join('')}<p class="hint">Jedes zählt einmal am Tag. Für deine Streak gibt es extra: nach 3 Tagen +3, nach 7 +5, nach 14 und 21 je +10, nach 30 +20, nach 50 und 75 je +30, ab 100 alle 50 Tage +50. Löschst du einen Eintrag, verschwindet auch sein Coin.</p></details>`;
    if(bs.length)h+=`<div class="sec"><h2>Eingelöst</h2></div><div class="card rowsc">${bs.slice(0,30).map(x=>{const p=rec('prize:'+x.p);return `<div class="feat pzb">${pic(p,'mini')}<span class="fent"><span>${esc(x.n)}<br><small>${dt(x.d,1)}</small></span><b>−${de(x.c)}</b></span></div>`}).join('')}</div>`;
    return h;
  }

  /* ---------- Fenster ---------- */
  const TITLE={streak:'Deine Streak',pz:'Prämie',pzlist:'Prämien verwalten',pzedit:'Prämie',auslist:'Urlaub und Auszeiten',ausedit:'Auszeit'};
  const S=()=>C.sheet();
  const go=(k,x)=>{C.open(k,x)};
  const KIND=['Urlaub','Krank','Auszeit'];
  const nDays=(f,t)=>Math.round((new Date(t+'T12:00')-new Date(f+'T12:00'))/864e5)+1;
  const hitMeals=(f,t)=>meals.filter(m=>m.date>=(f>today()?f:today())&&m.date<=t);
  const span=p=>p.f===p.t?dt(p.f,1):`${dt(p.f,p.f.slice(0,4)!==p.t.slice(0,4))} bis ${dt(p.t,1)}`;
  const what=p=>[p.tr?'Training':'',p.me?'Essensplan':''].filter(Boolean).join(' und ')||'nur Streaks';
  const sw=(a,on,t,sub)=>F(a,`<span><b>${t}</b><small>${sub}</small></span><i class="sw"></i>`,'swrow',`role="switch" aria-checked="${!!on}"`);
  function body(k){
    const s=S();
    if(k==='streak'){
      const x=streak(),p=off(today()),n=[...Array(400)].map((_,i)=>x.n+i+1).find(bonus),nx=pauses().find(q=>q.f>today());
      return `<div class="stk">${ic(p?'sun':'flame',44,1.6)}<b>${x.n}</b><span>${x.n===1?'Tag':'Tage'} in Folge dabei</span></div>${p?`<p class="wnote">${esc(p.n)} bis ${dt(p.t)}. Deine Streak pausiert so lange und geht nicht kaputt.</p>`:n?`<p class="hint" style="text-align:center;margin:0 0 6px">Noch ${pl(n-x.n,'Tag','Tage')} bis zum nächsten Bonus: +${bonus(n)} Coins</p>`:''}
        <div class="fmeta"><span>Bestmarke ${pl(x.best,'Tag','Tage')}</span>${Train.X.jok(x)}</div>${Train.X.calendar(x)}<p class="hint cleg"><i class="g"></i>dabei <i class="j"></i>Joker <i class="b"></i>verpasst <i class="off"></i>Auszeit</p>
        <p class="hint">Es reicht, die App einmal am Tag zu öffnen. Verpasst du einen Tag, rettet dich ein Joker. Einen neuen bekommst du alle sechs Tage.</p>${nx?`<p class="hint">Geplant: ${esc(nx.n)}, ${span(nx)}</p>`:''}${F('open|auslist','Urlaub oder Auszeit eintragen','btn')}`;
    }
    if(k==='pz'){
      const p=Object.assign({},rec('prize:'+s.id),{id:s.id}),b=balance(),c=num(p.c),t=inTime(c-b);
      return `${pic(p,'big')}<h3 class="pzh">${esc(p.n)}</h3><p class="pzp">${ic('coin',18,2)} ${cs(c)}${p.eur?`<small>Preis ${euro(p.eur)}</small>`:''}</p>${c<=b?F('pzbuy|'+s.id,`Für ${cs(c)} einlösen`,'d0b')+`<p class="hint" style="text-align:center">Danach hast du noch ${cs(b-c)}.</p>`:bar(b,c,'Fortschritt')+`<p class="hint" style="text-align:center">${de(Math.max(0,b))} von ${cs(c)}. Es fehlen noch ${de(c-b)}${t?`, bei deinem Tempo schaffst du das in ${t}`:''}.</p>`}${F('open|pzedit:'+s.id,'Prämie ändern','btn')}`;
    }
    if(k==='pzlist'){
      const l=prizes(true),done=new Set(buys().map(x=>String(x.p)));
      return `${l.length?`<div class="rowsc">${l.map(p=>F('open|pzedit:'+p.id,`${pic(p,'mini')}<span><b>${esc(p.n)}</b><small>${p.eur?euro(p.eur)+' = ':''}${cs(num(p.c))}${p.eur?'':', Preis fehlt noch'}${p.multi?', mehrmals einlösbar':done.has(p.id)?', eingelöst':''}</small></span>${ic('chevR',18,2)}`,'pzl')).join('')}</div>`:'<p class="hint" style="margin:0">Noch keine Prämie. Nimm etwas, worauf du dich wirklich freust, und dazu ein oder zwei kleine Belohnungen für zwischendurch.</p>'}${F('open|pzedit:',ic('plus',18,2.2)+' Neue Prämie','d0b')}`;
    }
    if(k==='pzedit'){
      const e=s.e;
      return `<div id="pz-prev">${pic(e,'big')}</div><div class="acts" style="margin-top:10px">${F('pzpic',okImg(e.img)?'Anderes Bild':'Bild wählen')}${okImg(e.img)?F('pzpicrm','Bild entfernen'):''}</div><input type="file" id="pz-file" accept="image/*" hidden aria-label="Bild der Prämie">
        <div class="lbl">Prämie</div><input id="pz-n" type="text" maxlength="60" value="${esc(e.n||'')}" placeholder="z. B. Laufschuhe kaufen" aria-label="Name der Prämie" autocomplete="off">
        <div class="lbl">Preis in Euro</div><input id="pz-c" type="text" inputmode="decimal" maxlength="12" value="${e.eur?esc(euro(e.eur).replace(' €','')):''}" placeholder="z. B. 100" aria-label="Preis in Euro" autocomplete="off"><div id="pz-t" aria-live="polite">${costTxt(e)}</div>
        ${sw('pzmulti',e.multi,'Mehrmals einlösbar','Für kleine Belohnungen wie einen Kinoabend')}<div class="acts">${s.isNew?'':F('pzdel','Löschen','del')}<button type="submit" class="ok">Speichern</button></div>`;
    }
    if(k==='auslist'){
      const t=today(),l=pauses().filter(p=>p.t>=t);
      return `<p class="hint" style="margin:0 0 10px">In einer Auszeit gehen deine Streaks nicht kaputt. Trainingsplan und Essensplan machen auf Wunsch auch Pause.</p>${l.length?`<div class="rowsc">${l.map(p=>F('open|ausedit:'+p.id,`<em>${ic('sun',22,1.8)}</em><span><b>${esc(p.n)}${p.f<=t?' <small class="pill2">läuft</small>':''}</b><small>${span(p)}</small><small>Pausiert: ${what(p)}</small></span>${ic('chevR',18,2)}`,'pzl')).join('')}</div>`:''}${F('open|ausedit:',ic('plus',18,2.2)+' Auszeit eintragen','d0b')}`;
    }
    if(k==='ausedit'){
      const e=s.e,run=!s.isNew&&e.f<=today(),n=e.me&&e.f&&e.t>=e.f?hitMeals(e.f,e.t).length:0;
      return `<div class="mpick">${KIND.map(x=>F('auskind|'+x,x,'chip'+(e.n===x?' on':''),`aria-pressed="${e.n===x}"`)).join('')}</div><div class="two"><div><div class="lbl">Erster Tag</div><input type="date" id="au-f" value="${esc(e.f)}" aria-label="Erster Tag"></div><div><div class="lbl">Letzter Tag</div><input type="date" id="au-t" value="${esc(e.t)}" aria-label="Letzter Tag"></div></div>
        ${sw('austr',e.tr,'Trainingsplan pausieren','Der Plan rückt nach hinten und geht danach an derselben Stelle weiter.')}${sw('ausme',e.me,'Essensplan pausieren','Diese Tage werden nicht verplant. Das gilt für euren gemeinsamen Plan.')}${n?sw('ausrm',e.rm,`${n===1?'Ein geplantes Gericht':n+' geplante Gerichte'} entfernen`,'Die Zutaten verschwinden auch von der Einkaufsliste.'):''}
        ${run?F('ausend','Auszeit heute beenden','btn'):''}<div class="acts">${s.isNew?'':F('ausdel','Löschen','del')}<button type="submit" class="ok">Speichern</button></div>`;
    }
    return '';
  }
  const timeTxt=c=>{const b=balance(),n=num(c);if(!(n>0))return'An einem guten Tag verdienst du etwa 10 bis 15 Coins.';if(n<=b)return'Dafür reichen deine Coins schon.';const t=inTime(n-b);return t?`Bei deinem Tempo hast du das in ${t}.`:`Das sind etwa ${pl(Math.max(1,Math.round((n-b)/12)),'guter Tag','gute Tage')}.`};
  const costTxt=e=>`${num(e.c)>0?`<p class="pzeq">${ic('coin',20,2)}<b>${cs(e.c)}</b></p>`:''}<p class="hint" style="margin:6px 0 0">${e.eur||!(num(e.c)>0)?'1 € sind 1,5 Coins, aufgerundet. ':'So hast du es früher festgelegt. Mit einem Preis wird neu gerechnet. '}${timeTxt(e.c)}</p>`;
  function setEur(e,v){if(v.trim()){e.eur=readEur(v);e.c=coinsFor(e.eur)}else if(e.eur!==undefined){e.eur=0;e.c=0}}   // leeres Feld bei einer alten Prämie lässt die Coins stehen
  const readPz=()=>{const e=S().e;e.n=val('pz-n');setEur(e,val('pz-c'))},readAu=()=>{const e=S().e;e.f=val('au-f');e.t=val('au-t')};
  const again=f=>{const p=document.querySelector('#sheet .panel'),y=p?p.scrollTop:0;f();C.body();if(p)p.scrollTop=y};
  // Gemeinsamer Teil der Auszeit: nur Zeitraum und Name, damit der Essensplan auf beiden Handys Bescheid weiß
  function share(id,p){const l=(settings.off||[]).filter(x=>x.id!==id&&x.t>=addDays(today(),-60));if(p&&p.me&&!p.del)l.push({id,f:p.f,t:p.t,n:p.n});if(l.length)settings.off=l;else delete settings.off;saveC()}
  function setPause(id,p){edit('pause:'+id,o=>{Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,p)});reset();share(id,p)}
  function click(a,v){
    const s=S();
    if(a==='open'){
      const i=v.indexOf(':'),k=i<0?v:v.slice(0,i),id=i<0?'':v.slice(i+1);if(!TITLE[k])return false;
      if(k==='pzedit')go(k,{id:id||String(uid()),isNew:!id,e:id?Object.assign({},rec('prize:'+id)):{n:'',c:0,img:'',multi:false}});
      else if(k==='ausedit')go(k,{id:id||String(uid()),isNew:!id,e:id?Object.assign({rm:true},rec('pause:'+id)):{n:'Urlaub',f:today(),t:addDays(today(),6),tr:true,me:true,rm:true}});
      else go(k,{id});
      return true;
    }
    const A={
      pzpic:()=>$('pz-file').click(),
      pzpicrm:()=>again(()=>{readPz();s.e.img=''}),
      pzmulti:()=>again(()=>{readPz();s.e.multi=!s.e.multi}),
      pzdel:()=>{const id=s.id;closeSheet();edit('prize:'+id,o=>{o.del=1});render();toastUndo('Prämie gelöscht',()=>edit('prize:'+id,o=>{delete o.del}))},
      pzbuy:()=>{const p=rec('prize:'+v),c=num(p.c);if(p.del||c>balance()||(!p.multi&&buys().some(x=>String(x.p)===v)))return;const id=uid();closeSheet();edit('buy:'+id,o=>Object.assign(o,{n:p.n,c,d:today(),p:v}));window.scrollTo(0,0);render();toastUndo(`${p.n}: eingelöst. Gönn es dir!`,()=>edit('buy:'+id,o=>{o.del=1}))},
      auskind:()=>again(()=>{readAu();s.e.n=v;if(v==='Krank'&&s.isNew)s.e.me=false;else if(s.isNew)s.e.me=true}),
      austr:()=>again(()=>{readAu();s.e.tr=!s.e.tr}),
      ausme:()=>again(()=>{readAu();s.e.me=!s.e.me}),
      ausrm:()=>again(()=>{readAu();s.e.rm=!s.e.rm}),
      ausend:()=>{const id=s.id,old=Object.assign({},rec('pause:'+id)),t=addDays(today(),-1),p=t<old.f?Object.assign({},old,{del:1}):Object.assign({},old,{t});closeSheet();setPause(id,p);render();toastUndo('Willkommen zurück! Alles läuft normal weiter.',()=>setPause(id,old))},
      ausdel:()=>{const id=s.id,old=Object.assign({},rec('pause:'+id));closeSheet();setPause(id,Object.assign({},old,{del:1}));render();toastUndo('Auszeit gelöscht',()=>setPause(id,old))}
    };
    if(!A[a])return false;A[a]();return true;
  }
  function submit(k){
    const s=S();
    if(k==='pzedit'){
      readPz();const e=s.e;if(!e.n){toast('Gib der Prämie einen Namen.',true);return true}if(!(e.c>=1&&(!e.eur||e.eur<=50000))){toast('Trag den Preis in Euro ein, höchstens 50.000 €.',true);return true}
      edit('prize:'+s.id,o=>Object.assign(o,{n:e.n.slice(0,60),c:e.c,img:okImg(e.img)?e.img:e.img==='idb'?'idb':'',multi:!!e.multi},e.eur?{eur:e.eur}:{}));closeSheet();render();toast(s.isNew?'Prämie angelegt. Viel Spaß beim Sammeln!':'Prämie gespeichert',true);return true;
    }
    if(k==='ausedit'){
      readAu();const e=s.e,id=s.id;if(!e.f||!e.t){toast('Bitte beide Tage wählen.',true);return true}if(e.t<e.f){toast('Der letzte Tag liegt vor dem ersten.',true);return true}if(nDays(e.f,e.t)>366){toast('Eine Auszeit kann höchstens ein Jahr dauern.',true);return true}
      if(pauses().some(p=>p.id!==id&&p.f<=e.t&&p.t>=e.f)){toast('In dieser Zeit gibt es schon eine Auszeit.',true);return true}
      const old=s.isNew?{del:1}:Object.assign({},rec('pause:'+id)),sn=snap(),rm=e.me&&e.rm?hitMeals(e.f,e.t):[];
      setPause(id,{n:e.n,f:e.f,t:e.t,tr:!!e.tr,me:!!e.me});
      if(rm.length){rm.forEach(m=>adjustList(m,null));meals=meals.filter(m=>!rm.includes(m));saveM()}
      closeSheet();render();
      toastUndo(`${e.n}: ${pl(nDays(e.f,e.t),'Tag','Tage')} eingetragen`+(rm.length?`, ${pl(rm.length,'Gericht','Gerichte')} entfernt`:''),()=>{if(rm.length){const o=JSON.parse(sn);meals=o.meals;shop=o.shop;saveM();saveS()}setPause(id,old)});return true;
    }
    return ['streak','pz','pzlist','auslist'].includes(k);
  }
  function input(t){
    if(t.id==='pz-c'){const e=S().e;setEur(e,t.value);$('pz-t').innerHTML=costTxt(e);return true}
    return t.id==='pz-n'||t.id==='au-f'||t.id==='au-t';
  }
  async function change(t){
    if(t.id==='au-f'||t.id==='au-t'){const e=S().e;readAu();if(t.id==='au-f'&&e.f&&e.t<e.f)e.t=e.f;C.body();return}
    if(t.id!=='pz-file')return;const f=t.files&&t.files[0];t.value='';if(!f)return;const e=S().e;
    try{const img=await coverFromFile(f,640,.74);if(S().e!==e)return;readPz();e.img=img;C.body()}catch(x){toast('Das Bild konnte nicht geladen werden.',true)}
  }
  const moreHTML=()=>{const t=today(),n=prizes(true).length,p=off(t)||pauses().find(x=>x.f>t);return `<div class="sec"><h2>Motivation</h2></div>`
    +F('open|pzlist',`<em>${ic('gift',22,1.8)}</em><span>Meine Prämien verwalten<small>${n?pl(n,'Prämie','Prämien')+', '+cs(balance())+' gesammelt':'Belohnungen und ihren Preis festlegen'}</small></span><i>${ic('chevR',18,2)}</i>`,'lqrow big')
    +F('open|auslist',`<em>${ic('sun',22,1.8)}</em><span>Urlaub und Auszeiten<small>${p?`${esc(p.n)}, ${span(p)}`:'Streaks schützen, Pläne pausieren'}</small></span><i>${ic('chevR',18,2)}</i>`,'lqrow big')};
  return{TITLE,body,click,submit,input,change,page,top,card,chips,line,moreHTML,did,gain,total,balance,reset,off,trainOff,mealOff,wkStart,endOf,lostWeeks,dt,dayN,onDay,pauses,START};
})();
