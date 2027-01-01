'use strict';
/* Begleiter auf der Seite „Heute“: stellt immer genau eine Frage, passend zur Uhrzeit. Nach der Antwort kommt die nächste.
   Übersprungenes bleibt für den Tag still. Speichert nur über Fit.core in den persönlichen Tagesdaten:
   sl = Schlafstunden, full = Tag vollständig eingetragen, ms = ausgelassene Mahlzeiten, eat[].s = Mahlzeit (F/M/A/S). */
const Guide=(()=>{
  const C=Fit.core,{num,de,clamp,rec,day,editDay,edit,dates,F}=C;
  const hour=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};
  const phase=h=>h<11?'F':h<18?'M':'A';
  const slotNow=()=>{const h=hour();return h<11?'F':h<17?'M':'A'};
  /* Wurde aus einer Frage heraus eingetragen (a:1), gehört der Eintrag sicher zu dieser Mahlzeit.
     Sonst zählt sie erst ab 300 kcal (Frühstück 150) als gegessen, damit ein Snack die Frage nicht verschluckt. */
  let want='';
  const asked=()=>want;
  const slotFor=e=>{const s=e.s||want;want='';return s?{s,a:1}:{s:slotNow()}};
  const has=(o,s)=>{const l=(o.eat||[]).filter(e=>e.s===s);return !!(o.ms||{})[s]||l.some(e=>e.a)||l.reduce((n,e)=>n+num(e.k)*num(e.q,1),0)>=(s==='F'?150:300)};
  const hello=()=>{const h=hour();return h<4?'Hallo':h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend'};
  const hid=k=>(C.snz('q:'+k)||'')>today();
  const SL={F:'Frühstück',M:'Mittagessen',A:'Abendessen'};
  const SIZE=[[400,'Klein'],[600,'Normal'],[850,'Groß']];
  // Was du zu dieser Mahlzeit in den letzten zwei Wochen am häufigsten hattest
  function usual(s,min=1){
    const m=new Map(),t=today();
    for(let i=1;i<15;i++)(day(addDays(t,-i)).eat||[]).filter(e=>e.s===s&&(e.a||num(e.k)>=(s==='F'?150:300))).forEach(e=>{const x=m.get(e.n)||{e,c:0};x.c++;m.set(e.n,x)});
    return[...m.values()].filter(x=>x.c>=min).sort((a,b)=>b.c-a.c).slice(0,2).map(x=>x.e);
  }
  const kc=n=>de(Math.round(n/10)*10)+' kcal';
  const B=(a,l,main)=>F(a,l,'abtn'+(main?' main':''));
  function meal(s){
    const o=day(today()),t=today(),got=new Set((o.eat||[]).map(e=>e.m).filter(Boolean)),sn=(o.eat||[]).filter(e=>e.s===s).map(e=>e.n).join(', ');
    const pl=meals.filter(m=>m.date===t&&m.slot===s&&!got.has(m.id)),us=usual(s).filter(e=>!pl.some(m=>m.title===e.n));
    return{id:'m'+s,ic:'plate',t:s==='F'?'Was gab es zum Frühstück?':s==='M'?'Was gab es heute Mittag?':'Was gab es heute Abend?',p:sn?`Eingetragen ist bisher nur: ${esc(sn)}.`:'Ungefähr reicht. Ein Tipp genügt.',
      b:pl.map(m=>B('eatplan|'+m.id,esc(m.title),1)).join('')+us.map(e=>B(`guse|${s}|${e.n}`,`${esc(e.n)}<small>${kc(num(e.k))}, wie zuletzt</small>`)).join('')+`<div class="a3">${SIZE.map(([k,n])=>B(`gsize|${s}|${k}`,`${n}<small>${k} kcal</small>`)).join('')}</div>`+`<div class="a2">${B('gfood|'+s,ic('edit',16,2)+' Genau eintragen')}${B('gnone|'+s,'Nichts')}</div>`};
  }
  /* Alle offenen Fragen in sinnvoller Reihenfolge */
  function queue(){
    const t=today(),y=addDays(t,-1),h=hour(),o=day(t),q=[],late=h>=20,skip=[],add=(ok,x)=>{if(ok)(hid(x.id)?skip:q).push(x)};
    const p=C.prof(),food=!!C.goal().kcal||Train.isFocus('food'),eat=o.eat||[],ate=s=>has(o,s);
    const yo=day(y),open=['cola','sweet'].filter(k=>Train.stat(k).mark[y]==='open');
    const fc=Train.focusCard();if(fc)q.push({raw:fc});
    if(h>=4&&h<11)add(o.sl===undefined,{id:'sl',ic:'moon',t:'Wie lange hast du geschlafen?',p:'In Stunden, ungefähr.',b:`<div class="a4">${[5,6,6.5,7,7.5,8,8.5,9].map(n=>B('gsl|'+n,de(n,1)+(n===5?' <small>oder weniger</small>':n===9?' <small>oder mehr</small>':''))).join('')}</div>`});
    if(h<20){
      add(open.length,{id:'yh',ic:'cola',t:`Hattest du gestern ${open.map(k=>k==='cola'?'Cola':'etwas Süßes').join(' oder ')}?`,p:'Das ist von gestern noch offen.',b:`<div class="a2">${B('ygood','Nein',1)}${B('date|-1','Ja, eintragen')}</div>`});
      const n=C.goal().kcal||2100,r=x=>Math.round(n*x/50)*50;
      add(food&&!(yo.eat||[]).length&&!yo.full&&(dates()[0]||t)<=y,{id:'ye',ic:'plate',t:'Wie viel hast du gestern gegessen?',p:'Für gestern steht noch nichts da. Eine Schätzung reicht.',b:`<div class="a3">${[[.8,'Wenig'],[1,'Normal'],[1.25,'Viel']].map(([x,l])=>B('gest|'+r(x),`${l}<small>ca. ${de(r(x))} kcal</small>`)).join('')}</div>`+B('date|-1','Genau eintragen')});
      add(food&&(yo.eat||[]).length&&!yo.full&&!yo.est,{id:'yf',ic:'plate',t:'War das gestern alles?',p:`Eingetragen sind ${kc(C.sum(y).k)}.`,b:`<div class="a2">${B('full|'+y,'Ja, das war alles',1)}${B('date|-1','Etwas fehlt')}</div>`});
    }
    if(h>=4&&h<11){
      const w=dates().filter(d=>num(day(d).w)>0).pop();
      add(p.h&&p.goal!=='halten'&&(!w||w<=addDays(t,-3)),{id:'w',ic:'chart',t:'Kurz auf die Waage?',p:w?'Zuletzt hast du dich vor '+Math.round((new Date(t+'T12:00')-new Date(w+'T12:00'))/864e5)+' Tagen gewogen. Schwankungen sind normal, der Trend zählt.':'Zwei bis drei Mal pro Woche reicht.',b:`<div class="fw"><input id="as-w" type="text" inputmode="decimal" placeholder="${w?de(num(day(w).w),1):'z. B. 82,4'}" aria-label="Gewicht in Kilogramm"><span>kg</span>${F('gw','Speichern','btn main')}</div>`});
    }
    if(food){add(h>=8&&h<11&&!ate('F'),meal('F'));add(h>=13&&h<17&&!ate('M'),meal('M'))}
    // Woche planen und einkaufen, abends erst nach den kurzen Fragen
    const dow=dowIdx(t);
    const plan=()=>{
    if(h>=9&&h<22){
      const off=planWeekOff(),mon=monOf(off),n=new Set(meals.filter(m=>m.date>=mon&&m.date<=addDays(mon,6)&&m.slot==='A').map(m=>m.date)).size;
      add((dow===settings.planDay||dow===(settings.planDay+1)%7)&&n<3,{id:'plan',ic:'plate',t:off?'Was gibt es nächste Woche?':'Was gibt es diese Woche?',p:`${n?n+' von 7 Abenden stehen':'Noch ist kein Abend geplant'}. Fünf Minuten jetzt sparen dir die Frage jeden Tag.`,b:(recipes.length?B('gplan|1','Vorschläge ansehen',1):'')+B('gplan|0','Selbst planen',!recipes.length)});
      const must=shop.filter(x=>!x.done&&x.p!==true).length;
      add(dow===settings.shopDay&&must>0&&h<20,{id:'shop',ic:'cart',t:'Heute ist Einkaufstag',p:must===1?'Ein Artikel steht auf der Liste.':must+' Artikel stehen auf der Liste.',b:B('gshop','Liste öffnen',1)});
      add(h>=11&&h<19&&!meals.some(m=>m.date===t&&m.slot==='A'),{id:'din',ic:'plate',t:'Was gibt es heute Abend?',p:'Einmal festgelegt, musst du später nicht mehr überlegen.',b:`<button type="button" class="abtn main" data-madd="${t}|A">Abendessen wählen</button>`});
    }
    };
    if(!late)plan();
    const wa=num(o.water),wg=C.waterGoal(),gl=num(p.glass)||250;
    add(h>=12&&h<18&&wa<wg*.4,{id:'wm',ic:'drop',t:'Schon etwas getrunken?',p:`Bisher ${de(wa/1000,2)} von ${de(wg/1000,2)} l.`,b:`<div class="a2">${B('water|'+gl,'+'+de(gl)+' ml',1)}${B('water|'+gl*2,'+'+de(gl*2)+' ml')}</div>`});
    const train=()=>{if(h>=(dow>4?10:16)&&!Train.running()&&!Train.getRun())Train.planned(t).filter(x=>!x.del&&!Train.doneOf(t,x.id)).forEach(x=>add(true,{id:'t'+x.id,ic:'dumb',t:`Heute dran: ${esc(x.n)}`,...(late&&(x.list||[]).length?{t:`Noch eine kleine Runde ${esc(x.n)}?`,p:'Heute reicht die Mini-Version: höchstens zwei Übungen mit je einem Satz.',b:B('startm|'+x.id,'Mini-Version starten',1)+`<div class="a2">${B('tdone|'+x.id,'Schon erledigt')}${B('gskip|t'+x.id,'Heute nicht')}</div>`}:{p:`Etwa ${Train.est(x.list)} Min. Der Anfang ist das Schwerste.`,b:`<div class="a2">${(x.list||[]).length?B('start|'+x.id,'Jetzt starten',1):''}${B('tdone|'+x.id,'Schon erledigt')}</div>`})}))};
    if(!late)train();
    if(food)add(h>=19&&!ate('A'),meal('A'));
    if(h>=20){
      const yn=(k,t2,no,ja)=>({id:k,ic:k==='cola'?'cola':'candy',t:t2,p:'Einfach ehrlich. Ein Ausrutscher ist kein Problem.',b:`<div class="a2">${B(no,'Nein',1)}${B(ja,'Ja')}</div>`});
      add(o.cola===undefined,yn('cola','Hattest du heute Cola?','cola|0','cola|+250'));
      add(o.sweet===undefined,yn('sweet','Hattest du heute Süßes oder Snacks?','sweet|0','sweet|1'));
      add(wa<wg&&!o.wq,{id:'wa',ic:'drop',t:'Wie viel Wasser war es heute?',p:'Ungefähr, über den ganzen Tag.',b:`<div class="a4">${[.5,1,1.5,2,2.5,3].filter(n=>n*1000>=wa).slice(0,4).map(n=>B('gwa|'+n,de(n,1)+' l')).join('')}</div>`});
      Train.habits().filter(x=>x.h&&x.s(t)==='m').forEach(x=>add(true,{id:x.k,ic:'star',t:`Heute geschafft: ${esc(x.n)}?`,p:'',b:`<div class="a2">${B('hab|'+x.id,'Ja',1)}${B('gskip|'+x.k,'Heute nicht')}</div>`}));
      add(food&&eat.length&&!o.full,{id:'full',ic:'check',t:'War das heute alles?',p:`Eingetragen sind ${kc(C.sum(t).k)}. Nur vollständige Tage zählen für deinen Schnitt.`,b:`<div class="a2">${B('full|'+t,'Ja, das war alles',1)}${B('open|food','Etwas fehlt')}</div>`});
      plan();train();
    }
    add(!C.goal().kcal,{id:'kz',ic:'flame',t:'Dein Kalorienziel fehlt noch',p:'Fünf Angaben, dann rechnet die App dein persönliches Tagesziel aus.',b:B('open|profile','Ziel einrichten',1)});
    // Wer pausiert, sieht nur noch, wie viel offen ist. „Heute nicht“ ist eine Antwort und gilt nicht als übersprungen.
    q.skip=skip.filter(x=>!/^(kz|h:|t)/.test(x.id));
    if(!hid('all'+phase(h)))return q;
    const r=q.filter(x=>x.raw);r.open=q.length-r.length+q.skip.length;r.skip=[];return r;
  }
  const line=()=>{const s=Train.stat('open');return s.n>1?`Tag ${s.n} in Folge dabei`:'Schön, dass du da bist'};
  function html(){
    const q=queue(),h=hour(),x=q[0];
    const wait=(t,p,b)=>`<div class="ask fin"><span class="ni">${ic('clock',20,2)}</span><div><b>${t}</b><p>${p}</p></div>${b}</div>`,go=F('gcont','Weiter','nbtn main');
    if(!x&&q.open)return wait('Pause',q.open===1?'Eine Sache ist noch offen.':q.open+' Sachen sind noch offen.',go);
    if(!x&&q.skip.length)return wait('Fast fertig',q.skip.length===1?'Eine Frage hast du übersprungen.':q.skip.length+' Fragen hast du übersprungen.',go);
    if(!x)return `<div class="ask fin"><span class="ni">${ic('check',20,2.6)}</span><div><b>Für jetzt ist alles erledigt</b><p>${h<11?'Bis später.':h<20?'Heute Abend ab 20 Uhr frage ich kurz, wie der Tag war.':'Bis morgen früh.'}</p></div></div>`;
    const more=q.length>1?`Noch ${q.length-1} danach`:'';
    if(x.raw)return x.raw+(more?`<p class="amore">${more}</p>`:'');
    return `<div class="ask"><div class="ah"><span class="ni">${ic(x.ic,20,2)}</span><h2>${x.t}</h2></div>${x.p?`<p>${x.p}</p>`:''}<div class="ab">${x.b}</div><div class="af"><span>${more}</span>${x.b.includes('gskip|')?'':F('gskip|'+x.id,'Überspringen','link')}${q.length>2?F('gall','Genug für jetzt','link'):''}</div></div>`;
  }
  // Öffnen zählt als Grundgewohnheit. Eigener Datensatz je Tag, damit zwei Geräte sich nicht gegenseitig überschreiben.
  function seen(){const id='opn:'+today();if(!rec(id).at)edit(id,o=>{o.at=1})}
  function click(a,v){
    const t=today(),d=C.date(),skip=k=>C.snz('q:'+k,addDays(t,k==='kz'?7:1));
    const A={
      gskip:()=>{skip(v);render()},
      gcont:()=>{if(hid('all'+phase(hour())))C.snz('q:all'+phase(hour()),'2000-01-01');else queue().skip.forEach(x=>C.snz('q:'+x.id,'2000-01-01'));render()},
      gfood:()=>{want=v;C.open('food')},
      gest:()=>{const y=addDays(t,-1),id=uid();editDay(y,o=>{o.eat=(o.eat||[]).concat({id,n:'Ganzer Tag, geschätzt',k:+v,p:0,c:0,f:0,q:1});o.est=1});render();toastUndo('Für gestern eingetragen',()=>editDay(y,o=>{delete o.est;o.eat=(o.eat||[]).filter(x=>x.id!==id)}))},
      gall:()=>{skip('all'+phase(hour()));render()},
      gsl:()=>{editDay(t,o=>{o.sl=+v});render();toastUndo(`${de(+v,1)} Stunden eingetragen`,()=>editDay(t,o=>{delete o.sl}))},
      gwa:()=>{const old=day(t).water,ml=+v*1000;Train.around('water',()=>editDay(t,o=>{o.water=ml;o.wq=1}));toastUndo(`${de(+v,1)} Liter eingetragen`,()=>editDay(t,o=>{delete o.wq;if(old===undefined)delete o.water;else o.water=old}))},
      gw:()=>{const w=num(C.val('as-w'));if(w<30||w>350){toast('Bitte ein Gewicht zwischen 30 und 350 kg eintragen.',true);return}editDay(t,o=>{o.w=C.r1(w)});render();toastUndo('Gewicht gespeichert',()=>editDay(t,o=>{delete o.w}))},
      guse:()=>{const i=v.indexOf('|'),s=v.slice(0,i),e=usual(s).find(x=>x.n===v.slice(i+1));if(e)C.addEat({n:e.n,k:num(e.k),p:num(e.p),c:num(e.c),f:num(e.f),s,...(e.parts?{parts:e.parts}:{})})},
      gsize:()=>{const[s,k]=v.split('|'),z=SIZE.find(x=>x[0]===+k);C.addEat({n:`${SL[s]||'Mahlzeit'}, ${z[1].toLowerCase()}`,k:+k,s})},
      gnone:()=>{editDay(t,o=>{o.ms=Object.assign({},o.ms,{[v]:1})});render();toastUndo('Kein '+SL[v],()=>editDay(t,o=>{if(o.ms)delete o.ms[v]}))},
      full:()=>{const f=!day(v).full;editDay(v,o=>{if(f)o.full=1;else delete o.full});render();if(f)toastUndo('Tag vollständig',()=>editDay(v,o=>{delete o.full}))},
      gplan:()=>{const off=planWeekOff();mealStart=off?monOf(off):null;go('meals');if(v==='1')openSuggest()},
      gshop:()=>{shopMode='store';go('shop')}
    };
    if(a==='open')want='';                   // normal geöffnet: keine Mahlzeit vorgeben
    if(!A[a])return false;A[a]();return true;
  }
  /* Nach längerer Pause wieder bei „Heute“ anfangen, damit nie der gestrige Tag offen steht */
  let away=0,last='';
  function visible(hidden){
    if(hidden){away=Date.now();last=today();return}
    if(!away)return;
    const ms=Date.now()-away,neu=last!==today();away=0;
    if(!$('sheet').hidden||Train.running()||Train.getRun()||view==='cook'||(view==='shop'&&shopMode==='store'&&!neu))return;
    if(neu||ms>30*6e4)C.show('today',today());
    else if(view==='fit'&&Sync.viewSafe())render();
  }
  return{slotFor,asked,has,usual,html,click,hello,line,seen,visible,slotNow,queue};
})();
