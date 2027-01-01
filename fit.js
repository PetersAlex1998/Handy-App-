'use strict';
/* Reiter „Fit“: Essen, Wasser, Cola, Süßes, Bewegung, Gewicht und Maße.
   Diese Daten sind persönlich. Sie liegen getrennt nach angemeldeter E-Mail und gehen nur in die Tabelle „fit“,
   deren Zeilenregel jede Zeile auf ihren Besitzer beschränkt, nie in die gemeinsame Tabelle „items“.
   Beim Laden wird nicht auf app.js zugegriffen, nur später beim Benutzen. */
const Fit=(()=>{
  const PRE='alltag.fit.v1|',LOCAL='lokal',T0='1970-01-01T00:00:00Z';
  let cur=null,S=null,seg='today',date='',syncing=false,timer=null,state='';
  const num=(v,d=0)=>{const n=typeof v==='number'?v:parseFloat(String(v==null?'':v).replace(',','.'));return Number.isFinite(n)?n:d};
  const r1=n=>Math.round(n*10)/10;
  const de=(n,d=0)=>num(n).toLocaleString('de-DE',{maximumFractionDigits:d,minimumFractionDigits:0});
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));

  /* ---------- Speicher, getrennt pro Konto ---------- */
  const who=()=>(Sync.mail()||'').trim().toLowerCase()||LOCAL;
  const blank=()=>({recs:{},dirty:{},seen:{},last:T0});
  const read=w=>{const o=load(PRE+w,null);return o&&o.recs?Object.assign(blank(),o):blank()};
  function st(){const w=who();if(w!==cur){cur=w;S=read(w);state='';clearTimeout(imgT);imgT=setTimeout(images,0)}return S}
  /* Fotos eigener Übungen: im Handy-Speicher steht nur „idb“, das Bild liegt in der Datenbank „alltag-images“ (Schlüssel f:Konto|id) */
  const imgOk=new Map(),lost=new Set(),hyd=new Set();let imgT=null;
  const isEx=id=>id.startsWith('ex:')||id.startsWith('prize:'),ik=(w,id)=>'f:'+w+'|'+id;
  function save(w,o){
    const recs=Object.assign({},o.recs);
    Object.keys(recs).filter(isEx).forEach(id=>{const v=recs[id].img;if(v&&v.length>20&&imgOk.get(ik(w,id))===v)recs[id]=Object.assign({},recs[id],{img:'idb'})});
    put(PRE+w,Object.assign({},o,{recs}));
  }
  const persist=()=>{save(cur,S);clearTimeout(imgT);imgT=setTimeout(images,60)};
  async function images(){                 // Platzhalter füllen, neue Fotos ablegen, entfernte löschen
    if(!idbAvail)return;st();const w=cur,o=S;let ch=false,miss=false;
    for(const id of Object.keys(o.recs).filter(isEx)){
      const k=ik(w,id),v=o.recs[id].img;
      if(v==='idb'){const d=await imgDB.get(k);if(!o.recs[id]||o.recs[id].img!=='idb')continue;if(d){imgOk.set(k,d);o.recs[id].img=d;ch=true}else if(!lost.has(k)){lost.add(k);miss=true}}
      else if(v){if(imgOk.get(k)!==v&&await imgDB.set(k,v)){imgOk.set(k,v);ch=true}}
      else if(imgOk.has(k)){await imgDB.del(k);imgOk.delete(k)}
    }
    const first=!hyd.has(w);hyd.add(w);
    if(miss){o.last=T0;touch()}
    if(ch||miss)save(w,o);
    if(first&&ch&&who()===w&&view==='fit'&&Sync.viewSafe())render();
  }
  const rec=id=>st().recs[id]||{};
  const day=d=>rec('day:'+d);
  const prof=()=>rec('profile');
  function edit(id,fn){st();const cn=/^(day|opn|act|rev):/.test(id)&&typeof Coins!=='undefined'?Coins.total():null;const o=JSON.parse(JSON.stringify(S.recs[id]||{}));fn(o);S.recs[id]=o;S.dirty[id]=Math.max(0,S.dirty[id]||0)+1;persist();touch();if(cn!==null)Coins.gain(Coins.total()-cn);else if(id.startsWith('pause:'))Coins.reset()}
  const list=(pre,all)=>Object.entries(st().recs).filter(([k,v])=>k.startsWith(pre)&&(all||!v.del)).map(([k,v])=>[k.slice(pre.length),v]);
  const editDay=(d,fn)=>edit('day:'+d,fn);
  const dates=()=>Object.keys(st().recs).filter(k=>k.startsWith('day:')).map(k=>k.slice(4)).sort();

  /* ---------- Abgleich mit der persönlichen Tabelle ---------- */
  const canon=v=>Array.isArray(v)?v.map(canon):v&&typeof v==='object'?Object.keys(v).sort().reduce((o,k)=>(o[k]=canon(v[k]),o),{}):v;
  const same=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b));
  function mergeFirst(server,local){          // beide Seiten kannten sich noch nicht: nichts verlieren
    const o=Object.assign({},server,local);
    ['eat','move','items'].forEach(k=>{if(server[k]||local[k]){const m=new Map();(server[k]||[]).concat(local[k]||[]).forEach(x=>m.set(String(x.id),x));o[k]=[...m.values()]}});
    return o;
  }
  function touch(){if(!Sync.loggedIn())return;clearTimeout(timer);timer=setTimeout(sync,1500)}
  async function sync(){
    if(!Sync.loggedIn()||syncing)return;
    syncing=true;st();const w=cur,mine=S,ep=Sync.epoch();
    const ok=()=>who()===w&&Sync.epoch()===ep;
    const before=state;let changed=false;
    try{
      let off=0,max=mine.last;const since=new Date(Date.parse(mine.last)-5000).toISOString(),rows=[];
      for(;;){
        const r=await Sync.api('/rest/v1/fit?select=id,data,updated_at&updated_at=gt.'+encodeURIComponent(since)+'&order=updated_at.asc,id.asc&limit=200&offset='+off,{},ep);
        const l=await r.json();if(!ok())return;
        rows.push(...l);if(l.length<200)break;off+=200;
      }
      rows.forEach(x=>{
        if(x.updated_at>max)max=x.updated_at;
        const id=x.id,dirt=mine.dirty[id];if(!x.data)return;
        if(dirt>0){if(mine.recs[id]&&mine.recs[id].img==='idb'&&x.data.img)mine.recs[id].img=x.data.img;if(!mine.seen[id]&&mine.recs[id]){mine.recs[id]=mergeFirst(x.data,mine.recs[id]);changed=true}}
        else{delete mine.dirty[id];if(!same(mine.recs[id],x.data)){mine.recs[id]=x.data;changed=true}}
        mine.seen[id]=1;
      });
      mine.last=max;save(w,mine);if(rows.some(x=>isEx(x.id))){clearTimeout(imgT);imgT=setTimeout(images,60)}
      const ids=Object.keys(mine.dirty);
      for(let i=0;i<ids.length;i+=40){
        const part=ids.slice(i,i+40).filter(id=>mine.recs[id]&&(mine.recs[id].img!=='idb'||lost.has(ik(w,id)))),rev=part.map(id=>mine.dirty[id]);
        if(!part.length)continue;
        await Sync.api('/rest/v1/fit?on_conflict=user_id,id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(part.map(id=>({id,data:mine.recs[id].img==='idb'?Object.assign({},mine.recs[id],{img:''}):mine.recs[id]})))},ep);
        part.forEach((id,k)=>{mine.seen[id]=1;if(mine.dirty[id]===rev[k])delete mine.dirty[id]});
        save(w,mine);if(!ok())return;
      }
      state='ok';
    }catch(e){state=e.message==='http 404'?'setup':e.message==='auth'?'auth':'offline'}
    finally{syncing=false}
    if(ok()&&(changed||before!==state)&&typeof view!=='undefined'&&(view==='fit'||view==='more'||view==='games')&&Sync.viewSafe())render();
    if(ok()&&state==='ok'&&Object.keys(mine.dirty).length)touch();
  }
  const statusTxt=()=>!Sync.loggedIn()?'Nur auf diesem Handy gespeichert. Melde dich unter „Mehr“ an, dann liegen die Daten auch in deinem Konto.'
    :state==='ok'?'In deinem Konto gespeichert. Nur du kannst diese Daten sehen.'
    :state==='setup'?'Bisher nur auf diesem Handy gespeichert: Der private Speicher in deinem Konto ist noch nicht eingerichtet.'
    :state==='auth'?'Bitte unter „Mehr“ neu anmelden. Bis dahin wird nur auf diesem Handy gespeichert.'
    :state==='offline'?'Gerade keine Verbindung zum Konto. Deine Einträge sind auf diesem Handy gespeichert und werden nachgereicht.':'Auf diesem Handy gespeichert.';

  /* Einträge aus der Zeit ohne Anmeldung oder aus einer Sicherung: nur Fehlendes ergänzen */
  function addMissing(recs){
    st();let n=0;
    Object.entries(recs||{}).forEach(([id,d])=>{if(/^(profile|favs|day:\d{4}-\d\d-\d\d|(plan|ex|habit|prog|goal|prize|buy|pause):[a-z0-9]{1,30}|focus|(rev|opn|act):\d{4}-\d\d-\d\d)$/.test(id)&&d&&typeof d==='object'&&!S.recs[id]){S.recs[id]=d;S.dirty[id]=-1;n++}});
    if(n){Object.values(S.recs).forEach(d=>{if(d.img&&d.img!=='idb'&&!d.img.startsWith('data:image/'))d.img=''});S.last=T0;persist();touch()}return n;
  }
  async function adopt(){                 // samt Fotos eigener Übungen, die unter dem Schlüssel „lokal“ liegen
    const w=who(),recs=read(LOCAL).recs,ks=[];let gap=false;
    for(const id of Object.keys(recs).filter(isEx))if(recs[id].img==='idb'){const k=ik(LOCAL,id),d=idbAvail?await imgDB.get(k):null;if(d){recs[id].img=d;ks.push([k,id])}else{recs[id].img='';gap=true}}
    if(who()!==w)return;
    const n=addMissing(recs);
    for(const [k,id] of ks){const d=S.recs[id]&&S.recs[id].img;if(d&&await imgDB.set(ik(w,id),d))await imgDB.del(k)}
    if(who()!==w)return;
    if(!storeFail)try{localStorage.removeItem(PRE+LOCAL)}catch(e){}
    render();toast(n+' '+(n===1?'Eintrag':'Einträge')+' übernommen'+(gap?', ein Foto fehlt':''),true);
  }
  const orphan=()=>who()!==LOCAL&&Object.keys(read(LOCAL).recs).length>0;
  const exportData=()=>({who:who(),recs:Object.fromEntries(Object.entries(st().recs).map(([k,v])=>[k,v.img==='idb'?Object.assign({},v,{img:''}):v]))});
  const importData=o=>!o||!o.recs?null:o.who===who()?addMissing(o.recs):-1;

  /* ---------- Rechnen ---------- */
  const ACT=[[1.3,'Kaum Bewegung, viel Sitzen'],[1.45,'Sitzend, etwas Gehen im Alltag'],[1.6,'Viel auf den Beinen oder 2–3× Sport'],[1.75,'Körperliche Arbeit oder 4–5× Sport']];
  const weights=()=>dates().filter(d=>num(day(d).w)>0).map(d=>({d,w:num(day(d).w)}));
  function trend(){                       // gleitender Mittelwert, damit Wasser und Tagesform nicht täuschen
    let t=null,p=null;
    return weights().map(x=>{if(t===null)t=x.w;else{const n=Math.max(1,Math.round((new Date(x.d)-new Date(p))/864e5));t+=(x.w-t)*(1-Math.pow(0.87,n))}p=x.d;return{d:x.d,w:x.w,t:r1(t)}});
  }
  const KG=7700;                          // kcal je kg Körpergewicht, üblicher Näherungswert
  const dist=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
  const lang=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
  /* p.from/p.w0 halten den Startpunkt des Zeitplans fest, damit das Tagesziel kurz vor dem Datum nicht springt.
     meas = aus eigenen Einträgen gemessener Verbrauch, ersetzt auf Wunsch die Formel. */
  function calc(p,w,meas){
    const h=num(p.h),y=num(p.y),age=y?new Date().getFullYear()-y:0;
    if(!(w>0)||!(h>0)||!(age>0))return null;
    const m2=Math.pow(h/100,2),act=num(p.act,1.45),bmr=10*w+6.25*h-5*age+(p.sex==='m'?5:p.sex==='w'?-161:-78);
    const useM=!!meas&&p.base==='daten',tdee=useM?meas.kcal:bmr*act,bmi=w/m2,gw=num(p.gw);
    const floor=p.sex==='m'?1500:p.sex==='w'?1200:1350,notes=[];
    const std=Math.min(500,tdee*0.2),max=Math.max(0,Math.min(1000,w*0.01*KG/7,tdee-floor));
    let def=0,plan=null;
    if(p.goal!=='halten'){
      if(age<18)notes.push('Unter 18 rechnet die App kein Defizit. Sprich zum Abnehmen mit einer Ärztin oder einem Arzt.');
      else if(bmi<20)notes.push('Dein Gewicht ist schon niedrig, deshalb rechnet die App kein Defizit.');
      else if(gw>0&&w<=gw)notes.push('Dein Zielgewicht ist erreicht. Jetzt geht es ums Halten.');
      else{
        def=Math.min(std,max);
        const low=gw>0&&gw/m2<18.5;
        if(low)notes.push('Dein Zielgewicht läge im Untergewicht. Wähle besser ein höheres Ziel.');
        if(p.by&&!(gw>0))notes.push('Für ein Zieldatum brauche ich auch dein Zielgewicht.');
        else if(p.by&&!low){
          const from=p.from||today(),w0=num(p.w0)||w,days=dist(from,p.by),left=dist(today(),p.by);
          if(left<1)notes.push('Dein Zieldatum ist vorbei. Wähle ein neues, bis dahin gilt ein moderates Defizit.');
          else if(days>0&&w0>gw){
            const need=(w0-gw)*KG/days;def=Math.min(need,max);
            plan={from,w0,gw,by:p.by,days,need,rate:def*7/KG,ok:need<=max+.5};
            if(!plan.ok){plan.real=def>0?addDays(today(),Math.ceil((w-gw)*KG/def)):'';notes.push(`Bis ${lang(p.by)} wären ${de(Math.round(need))} kcal Defizit pro Tag nötig. Das ist zu viel. Ich begrenze auf ${de(Math.round(def))} kcal${plan.real?`, damit erreichst du dein Ziel etwa am ${lang(plan.real)}`:''}.`)}
            else if(def>tdee*.25)notes.push('Das ist ein sportlicher Plan. Mit etwas mehr Zeit hältst du ihn leichter durch.');
          }
        }
      }
    }
    return{bmr:Math.round(bmr),act,useM,tdee:Math.round(tdee),def:Math.round(def),target:Math.round(tdee)-Math.round(def),floor,notes,plan,prot:Math.round(1.6*Math.min(w,25*m2)/5)*5};
  }
  const curW=()=>{const t=trend();return t.length?t[t.length-1].t:0};
  /* Echter Verbrauch der letzten 28 Tage: gegessen minus das, was der Gewichtstrend gespeichert oder abgebaut hat.
     Nur mit genug Einträgen, sonst täuscht die Zahl. Heute zählt nicht, der Tag ist noch offen. */
  function measured(p){
    const end=addDays(today(),-1),ds=last(28,end),f=ds.filter(d=>(day(d).eat||[]).length&&day(d).full),t=trend().filter(x=>x.d>=ds[0]&&x.d<=end);
    const span=t.length>1?dist(t[0].d,t[t.length-1].d):0,res={days:f.length,weighs:t.length,ok:false};
    if(f.length<21||t.length<8||span<18)return res;
    const mx=t.reduce((s,x)=>s+dist(ds[0],x.d),0)/t.length,my=t.reduce((s,x)=>s+x.w,0)/t.length;
    const sl=t.reduce((s,x)=>s+(dist(ds[0],x.d)-mx)*(x.w-my),0)/t.reduce((s,x)=>s+Math.pow(dist(ds[0],x.d)-mx,2),0);   // kg pro Tag
    const k=f.reduce((s,d)=>s+sum(d).k,0)/f.length-sl*KG,c=calc(Object.assign({},p,{base:''}),curW());
    if(!c||k<c.tdee*.65||k>c.tdee*1.4)return Object.assign(res,{odd:true});
    return Object.assign(res,{ok:true,kcal:Math.round(k)});
  }
  function goal(){const p=prof(),me=measured(p),c=calc(p,curW(),me.ok?me:null),m=num(p.man);return{kcal:m>0?Math.round(m):c?c.target:0,prot:c?c.prot:0,c,man:m>0}}
  const planW=(pl,d)=>pl.w0-(pl.w0-pl.gw)*clamp(dist(pl.from,d)/pl.days,0,1);
  const sum=d=>{
    const o=day(d),t={k:0,p:0,c:0,f:0};
    (o.eat||[]).forEach(e=>{const q=num(e.q,1);t.k+=num(e.k)*q;t.p+=num(e.p)*q;t.c+=num(e.c)*q;t.f+=num(e.f)*q});
    if(num(o.cola)>0&&prof().colaZero!==true){t.k+=num(o.cola)*.42;t.c+=num(o.cola)*.106}
    return t;
  };
  const freeDays=key=>dates().filter(d=>day(d)[key]===0).length;
  const last=(n,end)=>[...Array(n)].map((_,i)=>addDays(end||today(),i-n+1));
  const mins=d=>(day(d).move||[]).reduce((s,m)=>s+num(m.min),0);
  const weekMins=d=>{const m=addDays(d,-dowIdx(d));return [...Array(7)].reduce((s,_,i)=>s+mins(addDays(m,i)),0)};
  const waterGoal=()=>num(prof().water)||2000,moveGoal=()=>num(prof().move)||150;

  /* ---------- Nährwerte im Rezept ---------- */
  const own=()=>settings.nut||{};
  const nutOf=r=>nutRecipe(r,own());
  const kc=n=>de(Math.round(n/10)*10);
  function kcalTxt(r){const n=nutOf(r);return n.ok?(n.full?'ca. ':'mind. ')+kc(n.pp.k)+' kcal':''}
  function nutCard(r){
    const n=nutOf(r);
    if(!n.book&&(!r.ings||!r.ings.length))return `<div class="card nutc"><b>Nährwerte</b><p class="hint" style="margin:6px 0 0">Trage Zutaten mit Mengen ein, dann rechnet die App die Nährwerte aus.</p></div>`;
    const row=(l,a,b,u)=>`<tr><th scope="row">${l}</th><td>${a} ${u}</td><td>${b} ${u}</td></tr>`,g=x=>de(Math.round(x));
    const gl=goal().kcal;
    let h=`<div class="card nutc"><table><caption>${n.book?'Nährwerte laut Buch':'Nährwerte (Schätzung)'}</caption><thead><tr><td></td><th scope="col">Pro Portion</th><th scope="col">Ganzes Rezept</th></tr></thead><tbody>${row('Energie',kc(n.pp.k),kc(n.total.k),'kcal')}${row('Eiweiß',g(n.pp.p),g(n.total.p),'g')}${row('Kohlenhydrate',g(n.pp.c),g(n.total.c),'g')}${row('Fett',g(n.pp.f),g(n.total.f),'g')}</tbody></table>`;
    if(gl&&n.ok)h+=`<p class="hint" style="margin:8px 0 0">Eine Portion sind etwa ${Math.round(n.pp.k/gl*100)} % deines Tagesziels.</p>`;
    if(n.unknown.length)h+=`<div class="nutw"><b>Noch nicht eingerechnet</b><p>Diese Zutaten kenne ich nicht. Tippe eine an und trage die Werte von der Packung ein.</p><div class="mpick">${n.unknown.map(x=>`<button type="button" class="chip" data-f="own|${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
    if(n.noAmt.length)h+=`<div class="nutw"><b>Menge fehlt oder ist unklar</b><p>${n.noAmt.map(esc).join(', ')}. Trage im Rezept eine Menge ein, am besten in Gramm.</p></div>`;
    if(n.book)return h+`<p class="hint" style="margin:8px 0 0">Im Buch angegeben pro ${esc(n.book)}. Änderst du die Zutaten, passe auch die Zeile „Nährwerte laut Buch“ in der Zubereitung an oder lösche sie. Dann rechnet die App wieder selbst.</p></div>`;
    h+=`<details class="tbl"><summary>So ist gerechnet</summary><table><thead><tr><th>Zutat</th><th>Menge</th><th>kcal</th></tr></thead><tbody>${n.rows.map(x=>`<tr><td>${esc(x.name)}${x.as!==x.name?`<small>gerechnet als ${esc(x.as)}</small>`:''}</td><td>${de(Math.round(x.g))} g</td><td>${de(Math.round(x.k))}</td></tr>`).join('')}</tbody></table><p class="hint" style="margin:8px 0 0">Richtwerte für das ganze Rezept, bezogen auf rohe Zutaten. Marken und Größen weichen ab.</p></details></div>`;
    return h;
  }

  /* ---------- Seite ---------- */
  const F=(a,l,cls='',x='')=>`<button type="button" class="${cls}" data-f="${esc(a)}" ${x}>${l}</button>`;
  const bar=(v,g,l)=>`<div class="bar5" role="progressbar" aria-label="${l}" aria-valuemin="0" aria-valuemax="${Math.round(g)}" aria-valuenow="${Math.round(v)}"><i style="width:${g?clamp(v/g*100,0,100):0}%"></i></div>`;
  function banner(){
    let h='';
    if(orphan()&&!st().noAdopt)h+=`<div class="card"><b>Einträge ohne Konto gefunden</b><p class="hint" style="margin:6px 0 0">Auf diesem Handy liegen Fitnessdaten von vor der Anmeldung. Gehören sie dir (${esc(who())})?</p><div class="acts" style="margin-top:12px">${F('noadopt','Nein')}${F('adopt','Ja, übernehmen','ok')}</div></div>`;
    return h;
  }
  function renderFit(){
    if(!date||date>today())date=today();
    const t=today(),isT=date===t;
    if(isT)Guide.seen();
    const M={today:[isT?Guide.hello():'Rückblick',isT?Guide.line():'Hier kannst du nachtragen'],train:['Training',Gym.sub()],weight:['Gewicht',''],food:['Kalorien','Deine letzten zwei Wochen'],streak:['Gewohnheiten','Jeden Tag ein bisschen besser'],prize:seg==='prize'?Coins.top():0}[seg];
    setTop(M[0],M[1],seg==='today'?{}:{back:'Heute'});
    if(seg==='today')dayTop(isT);else if(seg==='weight')histTop();
    document.body.dataset.s=seg;
    let h=banner()+(seg==='today'?dayHTML(t,isT):seg==='train'?Gym.html():seg==='weight'?weightHTML():seg==='food'?foodHTML():seg==='prize'?Coins.page():habitHTML());
    h+=`<p class="hint" style="margin:22px 2px 0;text-align:center">${statusTxt()}</p>`;
    $('view').innerHTML=h;
  }
  const dinner=o=>o.full||Guide.has(o,'A')?null:meals.find(m=>m.date===date&&m.slot==='A'&&!(o.eat||[]).some(e=>e.m===m.id));
  // Überschrift als Antwort: Was geht heute noch, und passt das geplante Abendessen?
  function dayTop(isT){
    const g=goal().kcal,o=day(date);
    $('crumb').innerHTML=`<span class="cdate">${new Date(date+'T00:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}</span>${isT?Coins.chips():''}`;
    if(!isT||!g)return;
    const left=g-Math.round(sum(date).k),pm=dinner(o),r=pm&&pm.rid?recOf(pm.rid):null,n=r?nutOf(r):null,k=n&&n.ok?Math.round(n.pp.k):0;
    const sub=(t,x)=>{$('h1').textContent=t;$('sub').textContent=x;$('sub').hidden=!x};
    if(left<0)sub(`${de(-left)} kcal über dem Ziel.`,'Ein Tag entscheidet nichts. Der Wochenschnitt zählt.');
    else if(o.full)sub('Tag geschafft.'+(left<=g*.3?'\nDu bist im Ziel.':''),Guide.line());
    else sub(`Noch ${de(left)} kcal.`+(k&&n.full?k<=left?'\nDein Abendessen passt.':`\nMit Abendessen ${de(k-left)} drüber.`:''),Guide.line());
  }
  function heroHTML(s,g,link){
    const k=Math.round(s.k),C=364.4,a=g.kcal?clamp(s.k/g.kcal,0,1):0,gr=x=>de(Math.round(x))+' g';
    return `<section class="day0">${link?'<button type="button" class="d0" data-f="seg|food" aria-label="Kalorienverlauf öffnen">':'<div class="d0">'}<div class="ring" role="img" aria-label="${de(k)} ${g.kcal?'von '+de(g.kcal)+' ':''}Kilokalorien gegessen"><svg viewBox="0 0 132 132" fill="none" stroke-width="11"><circle cx="66" cy="66" r="58" class="rt"/>${a>.004?`<circle cx="66" cy="66" r="58" class="rv" stroke-dasharray="${r1(a*C)} 400" transform="rotate(-90 66 66)"/>`:''}</svg><div><b>${de(k)}</b><small>${g.kcal?'von '+de(g.kcal):'kcal'}</small></div></div>
      <div class="mac"><div><b>Eiweiß</b><span>${g.prot?de(Math.round(s.p))+' von '+g.prot+' g':gr(s.p)}</span></div>${g.prot?bar(s.p,g.prot,'Eiweiß'):''}<div><span>Kohlenhydr.</span><span>${gr(s.c)}</span></div><div><span>Fett</span><span>${gr(s.f)}</span></div></div>${link?'</button>':'</div>'}${F('open|food',ic('plus',19,2.4)+' Essen eintragen','d0b')}${g.kcal?'':F('open|profile','Kalorienziel einrichten','link d0l')}</section>`;
  }
  function weekCard(t){
    const mon=addDays(t,-dowIdx(t)),ds=[...Array(7)].map((_,i)=>addDays(mon,i)),has=d=>(day(d).eat||[]).length>0,n=ds.filter(has).length;
    return `<div class="card fcard wcard"><div class="fh"><b>Deine Woche</b><span class="pill">${n===1?'1 Tag':n+' Tage'} eingetragen</span></div><div class="d7">${ds.map((d,i)=>F('day|'+d,`<small>${['Mo','Di','Mi','Do','Fr','Sa','So'][i]}</small><i class="${has(d)?'on':''} ${d===t?'now':''}">${has(d)?ic('check',15,3):''}</i>`,'',`aria-label="${new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:'long'})}, ${has(d)?'eingetragen':'nichts eingetragen'}" ${d>t?'disabled':''}`)).join('')}</div></div>`;
  }
  function tiles(t){
    const pf=d=>Train.planned(d).filter(p=>!p.del&&!Train.X.early(p,d)),pl=pf(t),op=pl.find(p=>!Train.doneOf(t,p.id)),run=Train.getRun(),w=Train.X.week(addDays(t,-dowIdx(t)));let v,x;
    if(run)[v,x]=['Läuft',run.n];
    else if(op)[v,x]=[Train.X.pmin(op)?Train.X.pmin(op)+' Min.':'Heute','Heute: '+op.n];
    else if(pl.length)[v,x]=['Geschafft',pl[0].n];
    else if(Coins.trainOff(t))[v,x]=['Pause','bis '+Coins.dt(Coins.off(t).t)];
    else{
      const i=[1,2,3,4,5,6].find(i=>pf(addDays(t,i)).length);
      [v,x]=i?[i===1?'Morgen':new Date(addDays(t,i)+'T00:00').toLocaleDateString('de-DE',{weekday:'long'}),pf(addDays(t,i))[0].n]:w.done?[w.done+(w.done===1?' Training':' Trainings'),'diese Woche']:['Loslegen','Plan, Ziele, Entwicklung'];
    }
    const tr=trend().filter(z=>z.d>=addDays(t,-90)),l=trend().pop(),dw=week(t).dw;let sp='';
    if(tr.length>1){const a=Math.min(...tr.map(z=>z.t)),z1=Math.max(...tr.map(z=>z.t)),d0=+new Date(tr[0].d),d1=+new Date(tr[tr.length-1].d);
      sp=`<svg viewBox="0 0 140 36" fill="none" aria-hidden="true"><polyline points="${tr.map(z=>r1(4+(+new Date(z.d)-d0)/(d1-d0)*132)+','+r1(z1-a<.05?18:5+(z1-z.t)/(z1-a)*26)).join(' ')}"/></svg>`}
    return `<div class="tl2">${F('seg|train',`<b>Training</b><strong>${v}</strong><small>${esc(x)}</small><span class="wk7">${w.days.map(q=>`<i class="${q.done.length?'g':q.plan.length?'p':''}"></i>`).join('')}</span>`,'tt blue','aria-label="Training öffnen"')}${F('seg|weight',`<b>Gewicht</b><strong>${l?de(l.t,1)+' kg':'–'}</strong><small>${!l?'Noch kein Eintrag':dw===null?'Trend':(dw>0?'+':dw<0?'−':'±')+de(Math.abs(dw),1)+' kg in 7 Tagen'}</small>${sp}`,'tt green','aria-label="Gewicht öffnen"')}</div>`;
  }
  function eatCard(isT){
    const o=day(date),g=goal(),s=sum(date),p=prof(),rest=g.kcal-s.k;let h='';
    h+=`<div class="card fcard">`;
    h+=`<div class="fh"><b>Essen</b>${g.kcal?`<span>${de(Math.abs(g.kcal-Math.round(s.k)))} kcal ${rest>=0?'übrig':'über dem Ziel'}</span>`:''}</div>`;
    if(!(o.eat||[]).length)h+=`<p class="hint" style="margin:8px 0 0">Noch nichts eingetragen.</p>`;
    const eaten=new Set((o.eat||[]).map(e=>e.m).filter(Boolean));
    const pl=meals.filter(m=>m.date===date&&!eaten.has(m.id)).sort((a,b)=>'FMA'.indexOf(a.slot)-'FMA'.indexOf(b.slot));
    h+=pl.map(m=>{const r=m.rid?recOf(m.rid):null,k=r?kcalTxt(r):'';return `<div class="fplan"><span><small>${SLOTL[m.slot]} geplant</small><b>${esc(m.title)}</b><small>${k?k+' pro Portion':'Nährwerte unbekannt'}</small></span>${F('eatplan|'+m.id,ic('check',16,2.6)+' Gegessen','nbtn main')}</div>`}).join('');
    h+=(o.eat||[]).map(e=>`<div class="feat">${F('entry|'+e.id,`<span>${esc(e.n)}${num(e.q,1)!==1?` <small>${de(e.q,2)}×</small>`:''}</span><b>${de(Math.round(num(e.k)*num(e.q,1)))}</b>`,'fent')}</div>`).join('');
    if(num(o.cola)>0&&p.colaZero!==true)h+=`<div class="feat"><span class="fent"><span>Cola, ${de(o.cola)} ml</span><b>${de(Math.round(num(o.cola)*.42))}</b></span></div>`;
    if(isT&&new Date().getHours()<20&&!Guide.has(o,'A')&&!meals.some(m=>m.date===date&&m.slot==='A'))h+=`<button type="button" class="link" data-madd="${date}|A" style="margin-top:12px">Abendessen für heute planen</button>`;
    h+=((o.eat||[]).length?F('full|'+date,o.full?ic('check',16,2.6)+' Tag vollständig':'Das war alles','btn',`aria-pressed="${!!o.full}"`):'')+`</div>`;
    return h;
  }
  /* Die Mahlzeiten von heute: Gegessenes, Geplantes und was es zu dieser Zeit sonst oft gibt. Alles mit einem Tipp. */
  function mealCard(o){
    const h=new Date().getHours(),eat=o.eat||[],got=new Set(eat.map(e=>e.m).filter(Boolean)),NM={F:'Frühstück',M:'Mittagessen',A:'Abendessen'};
    const line=e=>F('entry|'+e.id,`<span>${esc(e.n)}${SN[e.s]?`<small>${SN[e.s]}</small>`:''}</span><b>${de(Math.round(num(e.k)*num(e.q,1)))}</b><i>${ic('edit',16,2)}</i>`,'eline',`aria-label="${esc(e.n)} ändern"`);
    const row=(body,act)=>`<div class="mrow">${body}${act}</div>`,plus=(a,l)=>F(a,ic('plus',20,2.4),'mplus',`aria-label="${l}"`);
    let x='';
    ['F','M','A'].forEach(s=>{
      x+=eat.filter(e=>e.s===s).map(line).join('');
      if(o.full)return;
      const pl=meals.filter(m=>m.date===date&&m.slot===s&&!got.has(m.id)),done=Guide.has(o,s),now=h>={F:0,M:11,A:16}[s];
      if(done)return;
      if(pl.length){x+=pl.map(m=>{const r=m.rid?recOf(m.rid):null,k=r?kcalTxt(r):'';return row(`<button type="button" class="mgo" data-mact="${m.id}"><small>${NM[s]}, geplant</small><b>${esc(r?r.name:m.title)}</b>${k?`<small>${k}</small>`:''}</button>`,now?F('eatplan|'+m.id,'Gegessen','mdo',`aria-label="${esc(r?r.name:m.title)} gegessen"`):`<i>${ic('chevR',18,2)}</i>`)}).join('');return}
      if(s==='A'&&h<20&&!Coins.mealOff(date)){x+=row(`<button type="button" class="mgo" data-madd="${date}|A"><small>${NM.A}</small><b>Noch nicht geplant</b></button>`,`<button type="button" class="mdo" data-madd="${date}|A">Planen</button>`);return}
      if(!now)return;
      const u=Guide.usual(s,2)[0];
      x+=u?row(F('gfood|'+s,`<small>${NM[s]} wie üblich?</small><b>${esc(u.n)}</b><small>${de(Math.round(num(u.k)))} kcal</small>`,'mgo',`aria-label="${NM[s]}: etwas anderes eintragen"`),F(`guse|${s}|${u.n}`,'Gegessen','mdo',`aria-label="${esc(u.n)} gegessen"`))
        :row(F('gfood|'+s,`<small>${NM[s]}</small><b>Noch offen</b>`,'mgo'),plus('gfood|'+s,NM[s]+' eintragen'));
    });
    x+=eat.filter(e=>!NM[e.s]).map(line).join('');
    if(num(o.cola)>0&&prof().colaZero!==true)x+=`<div class="eline"><span>Cola<small>${de(o.cola)} ml</small></span><b>${de(Math.round(num(o.cola)*.42))}</b><i></i></div>`;
    const end=eat.length&&(o.full||h>=18||Guide.has(o,'A'))?F('full|'+date,o.full?ic('check',16,2.6)+' Tag vollständig':'Das war alles für heute','btn',`aria-pressed="${!!o.full}"`):'';
    return x?`<div class="card fcard elist"><div class="fh"><b>Deine Mahlzeiten</b></div>${x}${end}</div>`:'';
  }
  const habitLine=o=>[`Wasser ${de(num(o.water)/1000,2)} von ${de(waterGoal()/1000,2)} l`,o.cola===0?'keine Cola':'',o.sweet===0?'nichts Süßes':''].filter(Boolean).join(' · ');
  function dayHTML(t,isT){
    const o=day(date),g=goal(),s=sum(date);
    const lbl=date===addDays(t,-1)?'Gestern':new Date(date+'T00:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});
    const back=F('date|-1',ic('chevL',20,2),'','aria-label="Tag zurück"');
    let h=isT?'':`<div class="wk-nav">${back}<b>${lbl}</b>${F('date|1',ic('chevR',20,2),'','aria-label="Tag vor"')}</div>`;
    h+=heroHTML(s,g,isT);
    if(isT){
      h+=mealCard(o)+Coins.card()+weekCard(t)+tiles(t)+F('seg|streak',`<span>Gewohnheiten<small>${habitLine(o)}</small></span><i>${ic('chevR',18,2)}</i>`,'lqrow')+Learn.row();
      h+=F('date|-1',ic('chevL',16,2)+' Gestern nachtragen','link yback');
      return h;
    }
    h+=Train.quickHTML()+Train.restHTML();
    if(!g.kcal&&!isT)h+=`<div class="nudge next"><div class="nh"><span class="ni">${ic('flame',18,2)}</span><b>Dein Kalorienziel fehlt noch</b></div><p>Fünf Angaben, dann rechnet die App dein persönliches Tagesziel aus.</p><div class="na">${F('open|profile','Ziel einrichten','nbtn main')}</div></div>`;
    h+=eatCard(isT);
    h+=Train.todayHTML('cards');
    // Bewegung
    const wm=weekMins(date),mg=moveGoal();
    h+=`<div class="card fcard"><div class="fh"><b>Bewegung</b><span>${de(wm)} von ${de(mg)} Min. diese Woche${wm>=mg?' '+ic('check',15,3):''}</span></div>${bar(wm,mg,'Bewegung')}${(o.move||[]).map(m=>`<div class="feat"><span class="fent"><span>${esc(m.t)}</span><b>${de(m.min)} Min.</b></span>${F('movedel|'+m.id,ic('x',16,2),'fx',`aria-label="${esc(m.t)} entfernen"`)}</div>`).join('')}<div class="frow2">${F('movequick|Spaziergang|30','Spaziergang 30','btn')}${F('open|move',ic('plus',16,2.2)+' Aktivität','btn main')}</div></div>`;
    // Gewicht
    const tr=trend(),l=tr[tr.length-1];
    h+=`<div class="card fcard"><div class="fh"><b>Gewicht</b><span>${l?'Trend '+de(l.t,1)+' kg':'Noch kein Eintrag'}</span></div><div class="fw"><input id="fit-w" type="text" inputmode="decimal" placeholder="${l?de(l.w,1):'z. B. 82,4'}" value="${num(o.w)?de(o.w,1):''}" aria-label="Gewicht in Kilogramm"><span>kg</span>${F('weight','Speichern','btn main')}</div>${F('open|body','Körpermaße eintragen','link')}</div>`;
    return h;
  }
  
  const SN={F:'Frühstück',M:'Mittag',A:'Abend',S:'Snack'};
  const MEAS=[['taille','Taille','cm'],['bauch','Bauch','cm'],['huefte','Hüfte','cm'],['brust','Brust','cm'],['arm','Oberarm','cm'],['bein','Oberschenkel','cm'],['kfa','Körperfett','%']];
  function chart(){
    const all=trend(),from=addDays(today(),-90),l=all.filter(x=>x.d>=from);
    if(l.length<2)return `<div class="empty" style="padding:16px 8px"><b>Noch keine Kurve</b>Ab zwei Wiegetagen siehst du hier deinen Verlauf. Am besten morgens und immer unter gleichen Bedingungen.</div>`;
    const W=340,H=170,L=34,R=44,T=12,B=22,vs=l.flatMap(x=>[x.w,x.t]);
    let lo=Math.floor(Math.min(...vs)-.5),hi=Math.ceil(Math.max(...vs)+.5);
    const t0=+new Date(l[0].d),t1=+new Date(l[l.length-1].d),X=d=>L+(+new Date(d)-t0)/(t1-t0)*(W-L-R),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
    const sd=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'}),e=l[l.length-1];
    return `<div class="fchart" data-chart="${esc(JSON.stringify(l.map(x=>[r1(X(x.d)),r1(Y(x.t)),`${sd(x.d)}: Trend ${de(x.t,1)} kg, gewogen ${de(x.w,1)} kg`])))}"><p class="fcap" aria-live="polite">Linie: Trend. Punkte: einzelne Messungen.</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gewichtstrend von ${de(l[0].t,1)} auf ${de(e.t,1)} Kilogramm">
      ${[lo,(lo+hi)/2,hi].map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${de(v,1)}</text>`).join('')}
      <text x="${L}" y="${H-4}">${sd(l[0].d)}</text><text x="${W-R}" y="${H-4}" text-anchor="end">${sd(e.d)}</text>
      ${l.map(x=>`<circle cx="${r1(X(x.d))}" cy="${r1(Y(x.w))}" r="2.5" class="raw"/>`).join('')}
      <polyline points="${l.map(x=>r1(X(x.d))+','+r1(Y(x.t))).join(' ')}" class="tl"/>
      <circle cx="${r1(X(e.d))}" cy="${r1(Y(e.t))}" r="4" class="end"/><text x="${W-R+8}" y="${Y(e.t)+4}" class="lab">${de(e.t,1)}</text>
      <line class="xh" y1="${T}" y2="${H-B}" x1="0" x2="0" visibility="hidden"/></svg></div>
      <details class="tbl"><summary>Als Tabelle</summary><table><thead><tr><th>Tag</th><th>Gewogen</th><th>Trend</th></tr></thead><tbody>${l.slice().reverse().map(x=>`<tr><td>${sd(x.d)}</td><td>${de(x.w,1)} kg</td><td>${de(x.t,1)} kg</td></tr>`).join('')}</tbody></table></details>`;
  }
  function week(end){
    const ds=last(7,end),g=goal().kcal,f=ds.filter(d=>(day(d).eat||[]).length);
    const fu=f.filter(d=>day(d).full),ks=fu.map(d=>sum(d).k),sl=ds.map(d=>num(day(d).sl)).filter(x=>x>0),tr=trend().filter(x=>x.d<=end),old=tr.filter(x=>x.d<=addDays(end,-7)).pop(),nw=tr[tr.length-1];
    return{full:fu.length,sleep:sl.length?sl.reduce((a,b)=>a+b,0)/sl.length:0,food:f.length,avg:ks.length?ks.reduce((a,b)=>a+b,0)/ks.length:0,inGoal:g?fu.filter(d=>sum(d).k<=(num(day(d).g)||g)*1.05).length:0,water:ds.filter(d=>num(day(d).water)>=waterGoal()).length,cola:ds.filter(d=>day(d).cola===0).length,sweet:ds.filter(d=>day(d).sweet===0).length,move:ds.reduce((s,d)=>s+mins(d),0),dw:old&&nw&&nw.d>addDays(end,-7)?r1(nw.t-old.t):null};
  }
  // Balken mit Ziellinie. rows = [Achsentext, Wert, hell, Text beim Antippen, Tabellenzeile]
  function bars(rows,goalV,cap,lab,head){
    const W=340,H=176,L=36,R=4,T=14,B=22,mx=Math.max(goalV||0,...rows.map(x=>x[1]))*1.08||1,st=(W-L-R)/rows.length,bw=Math.min(24,st*.66),Y=v=>T+(1-v/mx)*(H-T-B),X=i=>L+st*(i+.5);
    const col=(x,i)=>{const h=H-B-Y(x[1]),q=Math.min(4,h),a=r1(X(i)-bw/2),b=r1(X(i)+bw/2),y=r1(Y(x[1]));return x[1]>0?`<path class="${x[2]?'bl':'bd'}" d="M${a} ${H-B}V${r1(y+q)}Q${a} ${y} ${r1(a+q)} ${y}H${r1(b-q)}Q${b} ${y} ${b} ${r1(y+q)}V${H-B}Z"/>`:''};
    return `<div class="fchart" data-chart="${esc(JSON.stringify(rows.map((x,i)=>[r1(X(i)),0,x[3]])))}"><p class="fcap" aria-live="polite">${cap}</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}"><line x1="${L}" x2="${W-R}" y1="${H-B}" y2="${H-B}" class="gl"/><text x="${L-6}" y="${H-B+4}" text-anchor="end">0</text>${rows.map(col).join('')}${goalV?`<line x1="${L}" x2="${W-R}" y1="${r1(Y(goalV))}" y2="${r1(Y(goalV))}" class="zl"/><text x="${L-6}" y="${r1(Y(goalV)+4)}" text-anchor="end" class="zt">${de(goalV)}</text>`:`<line x1="${L}" x2="${W-R}" y1="${r1(Y(mx/1.08))}" y2="${r1(Y(mx/1.08))}" class="gl"/><text x="${L-6}" y="${r1(Y(mx/1.08)+4)}" text-anchor="end">${de(r1(mx/1.08),1)}</text>`}${rows.map((x,i)=>`<text x="${r1(X(i))}" y="${H-5}" text-anchor="middle">${x[0]}</text>`).join('')}<line class="xh" y1="${T}" y2="${H-B}" x1="0" x2="0" visibility="hidden"/></svg></div>
      <details class="tbl"><summary>Als Tabelle</summary><table><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.slice().reverse().map(x=>`<tr>${x[4].map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
  }
  const big=(v,l,sub)=>`<div class="hbig"><b>${v}</b><span>${l}</span></div>${sub?`<p class="hsub">${sub}</p>`:''}`;
  const planDiff=(g,tr)=>{const l=tr[tr.length-1];return g.c&&g.c.plan&&l?r1(l.t-planW(g.c.plan,l.d)):null};
  // Überschrift: Veränderung im Gewichtstrend der letzten vier Wochen
  function histTop(){
    const tr=trend(),l=tr[tr.length-1],g=goal(),p=prof(),set=(a,b)=>{$('h1').textContent=a;$('sub').textContent=b;$('sub').hidden=!b};
    if(tr.length<2){set('Dein Verlauf','Ab zwei Wiegetagen siehst du hier, wohin es geht.');return}
    const ago=dist(l.d,today());if(ago>14){set('Zeit für die Waage.',`Zuletzt gewogen hast du dich vor ${ago} Tagen.`);return}
    const o=tr.filter(x=>x.d<=addDays(l.d,-28)).pop()||tr[0],span=dist(o.d,l.d),d=r1(l.t-o.t),w=Math.round(span/7);
    const time=span<12?span===1?'einem Tag':span+' Tagen':w<=12?['zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'][w-2]+' Wochen':w+' Wochen';
    const di=planDiff(g,tr),left=r1(l.t-num(p.gw)),lose=p.goal!=='halten';
    const sub=!lose?'Dein Ziel ist, das Gewicht zu halten.':num(p.gw)>0&&left<=0?'Dein Zielgewicht ist erreicht.':di!==null&&di<=.3?'Du bist auf Kurs für dein Ziel.':di!==null?`Dein Plan ist dir gerade ${de(di,1)} kg voraus.`:num(p.gw)>0?`Noch ${de(left,1)} kg bis zum Ziel.`:'Gerechnet mit dem Trend, nicht mit einzelnen Tagen.';
    set(Math.abs(d)<.2?`Stabil seit ${time}.`:`${de(Math.abs(d),1)} kg ${d<0?'weniger':'mehr'}\nin ${time}.`,sub);
  }
  function foodChart(g){
    const wd=d=>['Mo','Di','Mi','Do','Fr','Sa','So'][dowIdx(d)],sd=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});
    const ds=last(14),k=d=>Math.round(sum(d).k),has=d=>(day(d).eat||[]).length>0,fu=ds.filter(d=>has(d)&&day(d).full);
    if(!ds.some(has))return `<div class="empty" style="padding:16px 8px"><b>Noch keine Kalorien</b>Trag ein, was du isst. Dann siehst du hier deine letzten zwei Wochen.</div>`;
    return big(fu.length?de(Math.round(fu.reduce((a,d)=>a+k(d),0)/fu.length)):'–','kcal im Schnitt',fu.length?`an ${fu.length} ${fu.length===1?'vollständigen Tag':'vollständigen Tagen'} der letzten zwei Wochen`:'noch kein vollständiger Tag in den letzten zwei Wochen')
      +bars(ds.map(d=>{const f=!!day(d).full,z=!has(d)?'nichts eingetragen':de(k(d))+' kcal'+(f?'':', noch offen');return[wd(d),has(d)?k(d):0,!f,`${sd(d)}: ${z}`,[sd(d),has(d)?de(k(d))+' kcal':'–',!has(d)?'':f?'ja':'nein']]}),g.kcal,(g.kcal?'Gestrichelt: dein Ziel. ':'')+'Hell: Tag noch nicht abgeschlossen.','Kalorien pro Tag in den letzten zwei Wochen',['Tag','Gegessen','Vollständig']);
  }
  function weightChart(p,g,tr){
    let h=(tr.length?big(de(tr[tr.length-1].t,1),'kg im Trend'):'')+chart();
    if(tr.length>1){const d=r1(tr[tr.length-1].t-tr[0].t),gw=num(p.gw),left=r1(tr[tr.length-1].t-gw);h+=`<p class="fnote">Seit dem Start: <b>${d>0?'+':d<0?'−':'±'}${de(Math.abs(d),1)} kg</b>${gw>0&&p.goal!=='halten'?left>0?`, noch ${de(left,1)} kg bis zum Ziel`:', Ziel erreicht':''}.</p>`}
    const di=planDiff(g,tr);
    if(di!==null){const pl=g.c.plan;h+=`<p class="fnote"><b>Dein Plan:</b> ${de(pl.gw,1)} kg bis ${lang(pl.by)}. ${Math.abs(di)<=.3?'Du liegst genau im Plan.':di<0?`Du bist dem Plan ${de(-di,1)} kg voraus.`:`Der Plan ist dir gerade ${de(di,1)} kg voraus. Das ist kein Rückschritt: Rechne ihn einfach neu und mach in deinem Tempo weiter.`}</p>${di>.5?F('replan','Plan ab heute neu berechnen','btn'):''}`}
    return h;
  }
  // Ein einziger Rat, der wichtigste zuerst
  function nextStep(a,g){
    if(a.food<4)return['Trag an mindestens vier Tagen dein Essen ein. Das ist der größte Hebel.'];
    if(a.full<4)return['Bestätige abends mit einem Tipp, ob alles eingetragen ist. Erst dann stimmt dein Schnitt.'];
    if(g.kcal){
      const fu=last(28,addDays(today(),-1)).filter(d=>(day(d).eat||[]).length&&day(d).full),av=l=>l.reduce((s,d)=>s+sum(d).k,0)/l.length,we=fu.filter(d=>dowIdx(d)>4),wo=fu.filter(d=>dowIdx(d)<5);
      if(we.length>2&&wo.length>4&&av(we)>g.kcal*1.08&&av(wo)<=g.kcal*1.05)return[`Am Wochenende liegst du im Schnitt ${kc(av(we)-g.kcal)} kcal über dem Ziel, unter der Woche passt es. Plane Samstag und Sonntag am besten vorher.`,F('gplan|0','Wochenende planen','d0b')];
      if(a.avg>g.kcal*1.05)return[`Du liegst in den letzten 7 Tagen im Schnitt ${kc(a.avg-g.kcal)} kcal über dem Ziel. Schau zuerst auf Getränke und Snacks.`];
    }
    return[a.cola<5?'Ersetze Cola an einem Tag mehr durch Wasser.':a.move<moveGoal()?'Noch ein Spaziergang mehr bringt dich näher ans Bewegungsziel.':a.water<5?'Stell dir morgens eine volle Wasserflasche hin.':'Weiter so. Halte diese Woche einfach das Tempo.'];
  }
  const tile=(v,l)=>`<div><b>${v}</b><small>${l}</small></div>`;
  function foodHTML(){
    const g=goal(),a=week(today()),fu=last(14).filter(d=>(day(d).eat||[]).length&&day(d).full),av=k=>fu.length?de(Math.round(fu.reduce((s,d)=>s+sum(d)[k],0)/fu.length))+' g':'–',[tx,bt]=nextStep(a,g);
    return eatCard(true)+`<div class="card fcard">${foodChart(g)}</div><div class="tl2"><div class="tt green"><b>Im Kalorienziel</b><strong>${g.kcal&&a.full?`${a.inGoal} von ${a.full}`:'–'}</strong><small>${!g.kcal?'Noch kein Ziel eingerichtet':a.full?(a.full===1?'vollständigem Tag':'vollständigen Tagen')+', letzte 7 Tage':'Noch kein vollständiger Tag'}</small></div>${F('open|profile',`<b>Dein Ziel</b><strong>${g.kcal?de(g.kcal):'Einrichten'}</strong><small>${g.kcal?'kcal pro Tag, antippen zum Ändern':'Fünf Angaben genügen'}</small>`,'tt rose')}</div>
      <div class="pmeal nstep"><b>Dein nächster Schritt</b><p>${tx}</p>${bt||''}</div><div class="sec"><h2>Nährstoffe im Schnitt</h2><span class="meta">vollständige Tage</span></div><div class="card"><div class="ftiles">${tile(av('p'),'Eiweiß'+(g.prot?', Ziel '+g.prot+' g':''))+tile(av('c'),'Kohlenhydrate')+tile(av('f'),'Fett')}</div></div>`;
  }
  function measHTML(){
    const rows=MEAS.map(([k,n,u])=>{const l=dates().filter(d=>num((day(d).m||{})[k])>0).map(d=>num(day(d).m[k]));if(!l.length)return'';const d=r1(l[l.length-1]-l[0]);return `<div class="rrow"><span class="rn">${n}</span><span class="ra">${de(l[l.length-1],1)} ${u}${l.length>1?` (${d>0?'+':d<0?'−':'±'}${de(Math.abs(d),1)})`:''}</span></div>`}).join('');
    return `<div class="sec"><h2>Körpermaße</h2></div><div class="card">${rows||`<p class="hint" style="margin:0">Einmal im Monat messen reicht. Maße zeigen Fortschritt auch dann, wenn die Waage stillsteht.</p>`}${F('open|body',rows?'Neu messen':'Körpermaße eintragen','btn')}</div>`;
  }
  const weighCard=(o,l)=>`<div class="card fcard"><div class="fh"><b>Gewicht eintragen</b><span>${num(o.w)?'heute schon gewogen':l?'Trend '+de(l.t,1)+' kg':''}</span></div><div class="fw"><input id="fit-w" type="text" inputmode="decimal" placeholder="${l?de(l.w,1):'z. B. 82,4'}" value="${num(o.w)?de(o.w,1):''}" aria-label="Gewicht in Kilogramm"><span>kg</span>${F('weight','Speichern','btn main')}</div></div>`;
  function weightHTML(){
    const p=prof(),g=goal(),tr=trend(),l=tr[tr.length-1],a=week(today()),gw=num(p.gw),left=l?r1(l.t-gw):0;
    return weighCard(day(date),l)+`<div class="card fcard">${weightChart(p,g,tr)}</div><div class="tl2"><div class="tt green"><b>Letzte 7 Tage</b><strong>${a.dw===null?'–':(a.dw>0?'+':a.dw<0?'−':'±')+de(Math.abs(a.dw),1)+' kg'}</strong><small>im Trend</small></div>${F('open|profile',`<b>Zielgewicht</b><strong>${gw?de(gw,1)+' kg':'Festlegen'}</strong><small>${gw&&l&&p.goal!=='halten'?left>0?`noch ${de(left,1)} kg`:'erreicht':'antippen zum Ändern'}</small>`,'tt blue')}</div>`+measHTML();
  }
  function habitHTML(){
    const p=prof(),a=week(today());
    let h=Guide.html()+Train.quickHTML()+Train.restHTML()+`<div class="sec"><h2>Letzte 7 Tage</h2></div><div class="card"><div class="ftiles">${tile(a.cola+' / 7','Tage ohne Cola')+tile(a.sweet+' / 7','Tage ohne Süßes')+tile(a.water+' / 7','Tage Wasserziel')+(a.sleep?tile(de(a.sleep,1)+' h','Schlaf im Schnitt'):'')}</div></div>`;
    const usual=num(p.colaMl);
    h+=`<div class="sec"><h2>Nicht getrunkene Cola</h2></div><div class="card fcard">`;
    if(usual>0){const ds=dates().filter(d=>day(d).cola!==undefined),ml=ds.reduce((s,d)=>s+Math.max(0,usual-num(day(d).cola)),0);
      h+=`<div class="fbig">${de(ml/1000,1)}<small>Liter gespart</small></div><p class="fnote">${p.colaZero===true?'Gerechnet':`Das sind rund <b>${de(Math.round(ml*.42/10)*10)} kcal</b> und <b>${de(Math.round(ml*.106))} g Zucker</b>. Gerechnet`} mit früher ${de(usual)} ml pro Tag über ${ds.length} ${ds.length===1?'eingetragenen Tag':'eingetragene Tage'}.</p>`}
    else h+=`<p class="hint" style="margin:0">Trag ein, wie viel Cola du früher am Tag getrunken hast. Dann siehst du hier, wie viel du schon weggelassen hast.</p>${F('open|profile','Menge eintragen','btn')}`;
    h+=`</div>`+Train.pathHTML();
    return h;
  }
  function moreHTML(){
    const g=goal(),w=who();
    return `<div class="sec" style="margin-top:6px"><h2>Mein Kalorienbedarf</h2></div><div class="card"><b>${g.kcal?de(g.kcal)+' kcal pro Tag':'Noch nicht eingerichtet'}</b><p class="hint" style="margin:4px 0 0">${g.kcal?(g.man?'Von dir selbst festgelegt.':(g.c.useM?'Berechnet aus deinem gemessenen Verbrauch.':'Berechnet aus deinen Angaben und deinem Gewichtstrend.')+(g.c.plan?` Dein Ziel: ${de(g.c.plan.gw,1)} kg bis ${lang(g.c.plan.by)}.`:''))+(g.c?` Zum Halten bräuchtest du etwa ${de(g.c.tdee)} kcal.`:''):'Die App rechnet ihn aus Größe, Gewicht, Alter und Aktivität. Du kannst den Wert jederzeit ändern.'}</p><p class="hint" style="margin:6px 0 0">${w===LOCAL?'Du bist nicht angemeldet. Der Wert gilt nur auf diesem Handy.':`Gilt nur für ${esc(w)}.`}</p>${F('open|profile',g.kcal?'Ziel und Angaben ändern':'Kalorienbedarf berechnen','btn main')}</div>`;
  }

  /* ---------- Fenster ---------- */
  let sh={},q='';
  const TITLE={mix:'Mahlzeit',food:'Essen eintragen',amount:'Wie viel?',free:'Kalorien eintragen',entry:'Eintrag ändern',move:'Aktivität eintragen',body:'Körpermaße',profile:'Mein Kalorienbedarf',nut:'Nährwerte',own:'Nährwert ergänzen',learn:'Wissensrunde'};
  function open(k,x){sh=Object.assign({k},x);if(k==='food')q='';openSheet('fit');$('sh-title').textContent=TITLE[k]||Coins.TITLE[k]||Games.TITLE[k]||Train.TITLE[k];body();const p=document.querySelector('#sheet .panel');if(p)p.scrollTop=0}
  const inp=(id,l,v,ph='',x='')=>`<div class="lbl">${l}</div><input id="${id}" type="text" inputmode="decimal" autocomplete="off" value="${v===undefined||v===null||v===0?'':esc(typeof v==='number'?String(v).replace('.',','):v)}" placeholder="${ph}" aria-label="${l}" ${x}>`;
  const opts=(l,v)=>l.map(([k,n])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${n}</option>`).join('');
  const favs=()=>rec('favs').items||[];
  const dishOf=i=>{const x=DISHES[i];return x&&{n:x[0].split('~')[0],k:x[2],p:x[3],c:x[4],f:x[5]}};
  const isFav=n=>favs().some(f=>f.n===n);
  function recent(){const m=new Map();last(30).reverse().forEach(d=>(day(d).eat||[]).slice().reverse().forEach(e=>{if(!m.has(e.n))m.set(e.n,e)}));return[...m.values()]}
  const perGram=e=>({k:e.k/100,p:e.p/100,c:e.c/100,f:e.f/100});
  // Was in den letzten 30 Tagen mindestens zweimal vorkam. Reine Schätzungen nach Größe zählen nicht.
  function often(){
    const m=new Map();last(30).forEach(d=>(day(d).eat||[]).forEach(e=>{if(!/^(Ganzer Tag, geschätzt|(Frühstück|Mittagessen|Abendessen|Mahlzeit), (klein|normal|groß))$/.test(e.n))m.set(e.n,(m.get(e.n)||0)+1)}));
    return recent().filter(e=>m.get(e.n)>1&&!isFav(e.n)).sort((a,b)=>m.get(b.n)-m.get(a.n)).slice(0,4);
  }
  function plannedHTML(){
    const got=new Set((day(date).eat||[]).map(e=>e.m).filter(Boolean));
    return meals.filter(m=>m.date===date&&!got.has(m.id)).sort((a,b)=>'FMA'.indexOf(a.slot)-'FMA'.indexOf(b.slot)).map(m=>{const r=m.rid?recOf(m.rid):null,n=r?nutOf(r):null;
      return `<div class="pmeal"><small>${{F:'Frühstück',M:'Mittagessen',A:'Abendessen'}[m.slot]} geplant</small><b>${esc(m.title)}</b><small>${n&&n.ok?`1 Portion · ${kcalTxt(r)} · ${de(Math.round(n.pp.p))} g Eiweiß`:'Nährwerte unbekannt, du trägst nur die Kalorien ein'}</small>${F('eatplan|'+m.id,ic('check',18,2.6)+' Gegessen','d0b')}</div>`}).join('');
  }
  function foodList(){
    const s=nutNorm(q),hit=n=>nutNorm(n).includes(s);
    const row=(a,n,sub,k,fav)=>`<div class="ffood">${F(a,`<span class="st"><b>${esc(n)}</b><small>${sub}</small></span><span class="stag">${k}</span>`,'srow')}${fav===undefined?'':F('fav|'+n,ic('star',20,isFav(n)?2.6:1.6),'fstar'+(isFav(n)?' on':''),`aria-label="Favorit" aria-pressed="${isFav(n)}"`)}</div>`;
    const fv=favs().filter(f=>!s||hit(f.n)),of=s?[]:often(),rc=recent().filter(e=>!isFav(e.n)&&!of.includes(e)&&(!s||hit(e.n))).slice(0,s?5:8);
    let h=s?Mix.preview(q):plannedHTML()+(of.length?`<div class="lbl">Isst du oft</div><div class="often">${of.map(e=>F('log|rec|'+e.n,`${ic('plus',14,2.4)}<span>${esc(e.n)}<small>${kc(num(e.k))} kcal</small></span>`)).join('')}</div>`:'');
    const ds=s?DISHES.map((x,i)=>[x,i]).filter(([x])=>s.split(' ').filter(w=>w.length>2||w===s).every(w=>nutNorm(x[0]).includes(w))).slice(0,6):[];
    if(!s)h+=`<div class="lbl">Schnell nach Größe</div><div class="a3">${[[400,'Klein'],[600,'Normal'],[850,'Groß']].map(([k,n])=>F(`gsize|${date===today()?Guide.asked()||Guide.slotNow():''}|${k}`,`${n}<small>${k} kcal</small>`,'abtn')).join('')}</div>`+F('mix|',ic('plus',18,2.2)+' Aus Zutaten zusammenstellen','btn');
    if(ds.length)h+=`<div class="lbl">Fertige Gerichte</div>`+ds.map(([x,i])=>row('log|dish|'+i,x[0].split('~')[0],x[1],kc(x[2])+' kcal')).join('');
    if(fv.length)h+=`<div class="lbl">Favoriten</div>`+fv.map(f=>row('log|fav|'+f.id,f.n,'Ein Tipp trägt es ein',kc(f.k)+' kcal',1)).join('');
    if(rc.length)h+=`<div class="lbl">Zuletzt gegessen</div>`+rc.map(e=>row('log|rec|'+e.n,e.n,'Ein Tipp trägt es ein',kc(e.k)+' kcal',1)).join('');
    if(s){
      const rs=recipes.filter(r=>hit(r.name)).slice(0,8);
      if(rs.length)h+=`<div class="lbl">Rezepte</div>`+rs.map(r=>row('pick|r|'+r.id,r.name,'pro Portion',(kcalTxt(r)||'offen').replace(' kcal',''))).join('');
      const ow=Object.keys(own()).filter(hit).map(n=>({n:cap(n),e:nutFind(n,own())})),fs=ow.concat(nutSuggest(q,10)).slice(0,10);
      if(fs.length)h+=`<div class="lbl">Lebensmittel</div>`+fs.map(x=>row('pick|f|'+x.n,x.n,'pro 100 g',de(Math.round(x.e.k))+' kcal')).join('');
      if(h&&!ds.length&&!fv.length&&!rc.length&&!rs.length&&!fs.length)return h;
      if(!ds.length&&!fv.length&&!rc.length&&!rs.length&&!fs.length)h+=`<p class="hint" style="margin-top:12px">Dazu finde ich nichts. Trag einfach die Kalorien ein.</p>`;
    }else if(!fv.length&&!rc.length&&!of.length)h+=`<p class="hint" style="margin-top:12px">Tippe oben ein, was du gegessen hast, zum Beispiel „Banane“ oder den Namen eines Rezepts. Was du öfter isst, steht danach direkt hier.</p>`;
    return h+F('free',s?`Nur Kalorien für „${esc(q.trim())}“`:'Nur Kalorien eintragen','btn');
  }
  function amount(){
    if(sh.t==='r'){const n=nutOf(sh.r);return{n:sh.r.name,k:n.pp.k,p:n.pp.p,c:n.pp.c,f:n.pp.f,q:sh.q}}
    const g=nutGrams(sh.e,num(sh.a),sh.u)||0,p=perGram(sh.e);
    return{n:`${sh.n}, ${de(num(sh.a),2)} ${sh.u}`,k:p.k*g,p:p.p*g,c:p.c*g,f:p.f*g,q:1,parts:[{n:sh.n,a:num(sh.a),u:sh.u}]};
  }
  const amtTxt=()=>{const a=amount();return `${kc(a.k*a.q)} kcal · Eiweiß ${de(Math.round(a.p*a.q))} g · KH ${de(Math.round(a.c*a.q))} g · Fett ${de(Math.round(a.f*a.q))} g`};
  const portions=v=>`<div class="stepper"><button type="button" data-f="q|-0.5" aria-label="Weniger">${ic('chevL',20,2)}</button><b>${de(v,2)} ${v===1?'Portion':'Portionen'}</b><button type="button" data-f="q|0.5" aria-label="Mehr">${ic('chevR',20,2)}</button></div>`;
  const okBtn=l=>`<div class="acts"><button type="submit" class="ok">${l}</button></div>`;
  function body(){
    const k=sh.k,B=$('fit-body');let h='';
    if(k==='food')h=`<input id="fit-q" type="search" value="${esc(q)}" placeholder="z. B. 2 Scheiben Brot mit Käse und Ei" aria-label="Essen suchen" autocomplete="off" enterkeyhint="search"><div id="fit-l">${foodList()}</div>`;
    else if(k==='amount'){
      h=`<b class="fname">${esc(sh.t==='r'?sh.r.name:sh.n)}</b>`;
      if(sh.t==='r')h+=portions(sh.q);
      else h+=`<div class="two" style="margin-top:10px"><input id="fit-a" type="text" inputmode="decimal" value="${esc(String(sh.a).replace('.',','))}" aria-label="Menge"><select id="fit-u" aria-label="Einheit">${opts(sh.us.map(u=>[u,u]),sh.u)}</select></div>`;
      h+=`<p class="fsum" id="fit-sum">${amtTxt()}</p>`;
      if(sh.t==='r'&&!nutOf(sh.r).full)h+=`<p class="hint">Einige Zutaten sind noch nicht eingerechnet. Der echte Wert liegt höher.</p>`;
      h+=okBtn('Eintragen');
    }else if(k==='free')h=`<div class="lbl" style="margin-top:4px">Was war es?</div><input id="fit-n" type="text" value="${esc(sh.n||'')}" placeholder="z. B. Kantine" aria-label="Was war es?" autocomplete="off">`+inp('fit-k','Kalorien','','z. B. 650')+`<div class="mpick">${[200,400,600,800,1000].map(n=>F('setk|'+n,n,'chip')).join('')}</div><p class="hint" style="margin:10px 0 0">Grobe Hilfe: Snack 200, kleine Mahlzeit 400, normale 600, große 800 bis 1000.</p>`+okBtn('Eintragen');
    else if(k==='move')h=`<div class="mpick" style="margin-top:4px">${['Krafttraining','Laufen','Radfahren','Rudern','Schwimmen','Crosstrainer','Spaziergang','Yoga','Fußball'].map(n=>F('movet|'+n,n,'chip'+(sh.t===n?' on':''))).join('')}</div><div class="lbl">Oder eigene Aktivität</div><input id="fit-n" type="text" value="${esc(sh.t||'')}" aria-label="Aktivität" autocomplete="off">`+`<div class="${Coach.spOf(sh.t)?'two':''}"><div>${inp('fit-min','Minuten',sh.min||45)}</div>${Coach.spOf(sh.t)?`<div>${inp('fit-km',`Strecke in ${SPORT[Coach.spOf(sh.t)].u==='m'?'Metern':'km'} (optional)`,sh.km)}</div>`:''}</div>`+`<p class="hint" style="margin:10px 0 0">Bewegung erhöht dein Kalorienziel nicht zusätzlich. Sie steckt schon in deiner Aktivitätsstufe.</p>`+okBtn('Eintragen');
    else if(k==='body'){const m=day(date).m||{};h=`<p class="hint" style="margin:0">Fülle nur aus, was du messen möchtest.</p><div class="two fmeas">${MEAS.map(([x,n,u])=>`<div>${inp('fm-'+x,n+' ('+u+')',num(m[x])||'')}</div>`).join('')}</div>`+okBtn('Speichern')}
    else if(k==='nut')h=`<b class="fname">${esc(sh.r.name)}</b>${nutCard(sh.r)}`;
    else if(k==='own'){const o=own()[nutNorm(sh.n)]||[];h=`<b class="fname">${esc(sh.n)}</b><p class="hint" style="margin:4px 0 0">Die Werte stehen auf der Packung unter „Nährwerte pro 100 g“. Sie gelten für alle Rezepte und auch für deinen Haushalt.</p>`+inp('fo-k','kcal pro 100 g',o[0])+`<div class="three"><div>${inp('fo-p','Eiweiß g',o[1])}</div><div>${inp('fo-c','Kohlenh. g',o[2])}</div><div>${inp('fo-f','Fett g',o[3])}</div></div>`+inp('fo-g','Gramm pro Stück oder Packung (optional)',o[4])+okBtn('Speichern')}
    else if(k==='profile'){
      const p=prof(),w=curW();
      h=`<p class="hint" style="margin:0">Nur für dich${who()===LOCAL?'':' ('+esc(who())+')'}. Andere sehen diese Angaben nicht.</p>
      <div class="lbl">Ziel</div><select id="fp-goal" aria-label="Ziel">${opts([['abnehmen','Abnehmen'],['halten','Gewicht halten']],p.goal||'abnehmen')}</select>
      <div class="two"><div><div class="lbl">Geschlecht</div><select id="fp-sex" aria-label="Geschlecht">${opts([['','Keine Angabe'],['m','Männlich'],['w','Weiblich']],p.sex||'')}</select></div><div>${inp('fp-y','Geburtsjahr',p.y?String(p.y):'','z. B. 1990')}</div><div>${inp('fp-h','Größe in cm',num(p.h)||'')}</div><div>${inp('fp-w','Gewicht in kg',w||'')}</div></div>
      <div class="two"><div>${inp('fp-gw','Zielgewicht in kg',num(p.gw)||'')}</div><div><div class="lbl">Erreichen bis</div><input id="fp-by" type="date" value="${esc(p.by||'')}" min="${addDays(today(),7)}" aria-label="Zielgewicht erreichen bis"></div></div>
      <div class="mpick">${[[8,'8 Wochen'],[12,'12 Wochen'],[26,'6 Monate'],[52,'1 Jahr'],[0,'Ohne Datum']].map(([w,n])=>F('by|'+w,n,'chip')).join('')}</div>
      <div class="lbl">Aktivität</div><select id="fp-act" aria-label="Aktivität">${opts(ACT,p.act||1.45)}</select>
      ${baseHTML(p)}
      <div id="fp-calc" class="fcalc"></div>
      ${inp('fp-man','Eigener Wert in kcal (optional)',num(p.man)||'','leer = berechneter Wert')}
      <p class="hint" style="margin:8px 0 0">Schätzung für gesunde Erwachsene. In Schwangerschaft und Stillzeit, bei Diabetes, Essstörungen oder anderen Erkrankungen kläre dein Ziel bitte ärztlich.</p>
      <div class="two"><div>${inp('fp-water','Wasserziel in Liter',waterGoal()/1000)}</div><div>${inp('fp-move','Bewegung Min./Woche',moveGoal())}</div></div>
      <div class="lbl">Wasser pro Tipp</div><select id="fp-glass" aria-label="Wasser pro Tipp">${opts([[250,'Glas, 250 ml'],[330,'Flasche, 330 ml'],[500,'Flasche, 500 ml'],[750,'Flasche, 750 ml'],[1000,'Flasche, 1 Liter']],num(p.glass)||250)}</select>
      <div class="two"><div>${inp('fp-cola','Cola früher, ml/Tag',num(p.colaMl)||'','z. B. 1000')}</div><div><div class="lbl">Sorte</div><select id="fp-zero" aria-label="Cola-Sorte">${opts([['0','Mit Zucker'],['1','Zero oder Light']],p.colaZero===true?'1':'0')}</select></div></div>`+okBtn('Speichern');
    }
    else h=Coins.body(k)||Learn.body(k)||Games.body(k)||Mix.body(k)||Train.body(k);
    B.innerHTML=h;if(k==='profile')calcView();
  }
  function baseHTML(p){
    const m=measured(p);
    if(m.ok)return `<div class="lbl">Verbrauch</div><select id="fp-base" aria-label="Grundlage für den Verbrauch">${opts([['','Formel (Schätzung)'],['daten','Gemessen: '+de(m.kcal)+' kcal']],p.base||'')}</select><p class="hint" style="margin:6px 0 0">Gemessen aus ${m.days} vollständigen Tagen und ${m.weighs} Wiegungen. Das ist genauer als die Formel, wenn du alles eingetragen hast.</p>`;
    return `<p class="hint" style="margin:10px 0 0">${m.odd?'Deine Einträge passen noch nicht zu deinem Gewichtsverlauf. Vermutlich fehlt Essen. Deshalb rechne ich mit der Formel.':`Noch genauer: Nach etwa 4 Wochen kann die App deinen echten Verbrauch messen. In den letzten 28 Tagen gibt es ${m.days} von mindestens 21 vollständigen Tagen und ${m.weighs} von mindestens 8 Wiegungen.`}</p>`;
  }
  const val=id=>{const e=$(id);return e?e.value.trim():''},nv=(id,a,b)=>{const n=num(val(id));return n>=a&&n<=b?n:0};
  const formProf=()=>({goal:val('fp-goal'),sex:val('fp-sex'),y:nv('fp-y',1900,new Date().getFullYear()-10),h:nv('fp-h',120,230),gw:nv('fp-gw',35,300),act:num(val('fp-act'),1.45),man:nv('fp-man',500,8000),by:/^\d{4}-\d\d-\d\d$/.test(val('fp-by'))?val('fp-by'):'',base:$('fp-base')?val('fp-base'):prof().base||''});
  // Startpunkt des Zeitplans: nur bei neuem Ziel neu setzen
  function anchor(p,w){const o=prof(),keep=p.by&&o.by===p.by&&num(o.gw)===p.gw&&o.goal===p.goal&&o.from&&num(o.w0)>0;return Object.assign(p,keep?{from:o.from,w0:o.w0}:p.by&&p.gw?{from:today(),w0:w}:{from:'',w0:0})}
  function calcView(){
    const w=nv('fp-w',30,350),p=anchor(formProf(),w),me=measured(p),c=calc(p,w,me.ok?me:null),e=$('fp-calc');if(!e)return;
    if(!c){e.innerHTML='<small>Mit Geburtsjahr, Größe und Gewicht rechne ich dein Ziel aus.</small>';return}
    const row=(l,v,x='')=>`<div class="fcr ${x}"><span>${l}</span><b>${v}</b></div>`;
    e.innerHTML=`<small>${p.man?'Dein eigener Wert':'So viel darfst du am Tag essen'}</small><b>${de(p.man||c.target)} kcal</b>
      <div class="fcrs">${c.useM?row('Verbrauch, aus deinen Daten gemessen',de(c.tdee)):row('Grundumsatz (Mifflin-St Jeor)',de(c.bmr))+row('Aktivität','× '+de(c.act,2))+row('Verbrauch am Tag',de(c.tdee))}${row('Defizit',(c.def?'− ':'')+de(c.def))}${row(p.man?'Berechnetes Ziel':'Tagesziel',de(c.target)+' kcal','sum')}</div>
      ${c.plan&&!p.man?`<small>Das sind etwa ${de(c.plan.rate,2)} kg pro Woche${c.plan.ok?`, Ziel am ${lang(c.plan.by)}`:''}.</small>`:''}${p.man&&c.tdee>p.man?`<small>Mit deinem Wert nimmst du rechnerisch etwa ${de((c.tdee-p.man)*7/KG,2)} kg pro Woche ab${p.gw&&w>p.gw?` und bist etwa am ${lang(addDays(today(),Math.ceil((w-p.gw)*KG/(c.tdee-p.man))))} am Ziel`:''}.</small>`:''}
      ${c.notes.concat(p.man&&p.man<c.floor?[`${de(p.man)} kcal sind sehr wenig. Unter ${de(c.floor)} kcal bitte nur mit ärztlicher Begleitung.`]:[]).map(n=>`<p>${n}</p>`).join('')}`;
  }

  /* ---------- Aktionen ---------- */
  function addEat(e,msg){
    const g=goal().kcal,id=uid(),d=date;if(d===today())e=Object.assign({},e,Guide.slotFor(e));
    editDay(d,o=>{o.eat=(o.eat||[]).concat(Object.assign({id,q:1},e,{k:r1(e.k),p:r1(num(e.p)),c:r1(num(e.c)),f:r1(num(e.f))}));if(g)o.g=g});
    if(!$('sheet').hidden)closeSheet();
    render();toastUndo((msg||e.n)+' eingetragen',()=>editDay(d,o=>{o.eat=(o.eat||[]).filter(x=>x.id!==id)}));
  }
  function addMove(t,min,km){const d=date,id=uid(),sp=Coach.spOf(t);editDay(d,o=>{o.move=(o.move||[]).concat(Object.assign({id,t,min},sp?{sp}:{},sp&&km>0?{km}:{}))});if(!$('sheet').hidden)closeSheet();render();toastUndo(t+' eingetragen',()=>editDay(d,o=>{o.move=(o.move||[]).filter(x=>x.id!==id)}))}
  function toggleFav(n){
    const e=(day(date).eat||[]).concat(recent()).find(x=>x.n===n),has=isFav(n);if(!has&&!e)return;
    edit('favs',o=>{o.items=has?(o.items||[]).filter(f=>f.n!==n):(o.items||[]).concat({id:uid(),n,k:num(e.k),p:num(e.p),c:num(e.c),f:num(e.f),...(e.parts?{parts:e.parts}:{})})});
  }
  function click(arg){
    const i=arg.indexOf('|'),a=i<0?arg:arg.slice(0,i),v=i<0?'':arg.slice(i+1);
    if(Coins.click(a,v)||Gym.click(a,v)||Learn.click(a,v)||Games.click(a,v)||Mix.click(a,v)||Guide.click(a,v)||Train.click(a,v))return;
    if(a==='seg'){seg=v;if(v!=='today')date=today();if(v==='train')Gym.reset();window.scrollTo(0,0);render()}
    else if(a==='date'){date=addDays(date,+v);if(date>today())date=today();render()}
    else if(a==='day'){if(v<=today()){date=v;window.scrollTo(0,0);render()}}
    else if(a==='by'){$('fp-by').value=+v?addDays(today(),+v*7):'';calcView()}
    else if(a==='replan'){const w=curW();if(w)edit('profile',o=>{o.from=today();o.w0=w});render();toast('Plan ab heute neu berechnet',true)}
    else if(a==='open')open(v,v==='move'?{t:'Krafttraining'}:{});
    else if(a==='movequick'){const[t,m]=v.split('|');addMove(t,+m)}
    else if(a==='movedel'){const d=date,old=(day(d).move||[]).find(x=>String(x.id)===v);if(!old)return;editDay(d,o=>{o.move=o.move.filter(x=>String(x.id)!==v)});render();toastUndo('Entfernt',()=>editDay(d,o=>{o.move=(o.move||[]).concat(old)}))}
    else if(a==='movet'){sh.min=val('fit-min');sh.km=val('fit-km');sh.t=v;body()}
    else if(a==='weight'){
      const raw=val('fit-w'),w=num(raw);if(raw&&(w<30||w>350)){toast('Bitte ein Gewicht zwischen 30 und 350 kg eintragen.',true);return}
      editDay(date,o=>{if(raw)o.w=r1(w);else delete o.w});render();toast(raw?'Gewicht gespeichert':'Gewicht entfernt',true);
    }
    else if(a==='eatplan'){
      const m=meals.find(x=>String(x.id)===v);if(!m)return;const r=m.rid?recOf(m.rid):null,n=r?nutOf(r):null;
      if(n&&n.ok)addEat({n:r.name,k:n.pp.k,p:n.pp.p,c:n.pp.c,f:n.pp.f,m:m.id,s:m.slot});else open('free',{n:m.title,m:m.id,s:m.slot});
    }
    else if(a==='entry'){const e=(day(date).eat||[]).find(x=>String(x.id)===v);if(e)Mix.edit(e)}
    else if(a==='entrydel'){const d=date,e=(day(d).eat||[]).find(x=>String(x.id)===v);if(!e)return;editDay(d,o=>{o.eat=o.eat.filter(x=>String(x.id)!==v)});closeSheet();render();toastUndo('Eintrag gelöscht',()=>editDay(d,o=>{o.eat=(o.eat||[]).concat(e)}))}
    else if(a==='q'){sh.q=clamp(num(sh.q,1)+(+v),.5,10);body()}
    else if(a==='log'){const j=v.indexOf('|'),x=v.slice(0,j),y=v.slice(j+1),e=x==='dish'?dishOf(+y):x==='fav'?favs().find(f=>String(f.id)===y):recent().find(z=>z.n===y);if(e)addEat({n:e.n,k:num(e.k),p:num(e.p),c:num(e.c),f:num(e.f),...(e.parts?{parts:e.parts}:{})})}
    else if(a==='pick'){
      const j=v.indexOf('|'),x=v.slice(0,j),y=v.slice(j+1);
      if(x==='r'){const r=recOf(+y);if(!r)return;if(nutOf(r).ok)open('amount',{t:'r',r,q:1});else open('free',{n:r.name})}
      else{const e=nutFind(y,own());if(!e)return;const us=Object.keys(e.u).filter(u=>u!=='ml'&&u!=='Prise'),b=['Stk','Glas','Scheibe'].find(u=>us.includes(u));open('amount',{t:'f',n:y,e,us:us.concat(['EL','TL'].filter(u=>!us.includes(u)),['g','ml']),u:b||'g',a:b?1:100})}
    }
    else if(a==='free')open('free',{n:q.trim()});
    else if(a==='setk')$('fit-k').value=v;
    else if(a==='fav'){toggleFav(v);if(sh.k==='food')$('fit-l').innerHTML=foodList();else body()}
    else if(a==='nut'){const r=recOf(+v);if(r)open('nut',{r})}
    else if(a==='own')open('own',{n:v});
    else if(a==='adopt')adopt();
    else if(a==='noadopt'){st().noAdopt=true;persist();render()}
  }
  function submit(){
    const k=sh.k;if(k==='learn'||Coins.submit(k)||Train.submit(k))return;
    if(Mix.submit(k))return;
    if(k==='food'){if(Mix.preview(q)){Mix.click('mix','q');return}const a=document.activeElement;if(a&&a.blur)a.blur();return}
    if(k==='amount'){const a=amount();if(!(a.k*a.q>=0)||(sh.t==='f'&&!(num(sh.a)>0))){toast('Bitte eine Menge eintragen.',true);return}addEat(a);return}
    if(k==='free'){const n=val('fit-n')||'Mahlzeit',c=num(val('fit-k'));if(!(c>0&&c<=10000)){toast('Bitte die Kalorien eintragen.',true);return}addEat(Object.assign({n,k:c},sh.m?{m:sh.m,s:sh.s}:{}));return}
    if(k==='move'){const t=val('fit-n')||'Training',m=Math.round(num(val('fit-min')));if(!(m>0&&m<=1440)){toast('Bitte die Minuten eintragen.',true);return}const sp=Coach.spOf(t),km=sp?Train.X.toKm(sp,val('fit-km')):0;addMove(t.slice(0,60),m,km);return}
    else if(k==='body'){const m={};MEAS.forEach(([x])=>{const v=nv('fm-'+x,1,300);if(v)m[x]=r1(v)});editDay(date,o=>{if(Object.keys(m).length)o.m=m;else delete o.m})}
    else if(k==='own'){const c=num(val('fo-k'),-1);if(!(c>=0&&c<=950)){toast('Bitte die Kalorien pro 100 g eintragen (0 bis 950).',true);return}settings.nut=cleanNut(Object.assign({},own(),{[nutNorm(sh.n)]:[c,nv('fo-p',0,100),nv('fo-c',0,100),nv('fo-f',0,100),nv('fo-g',0,5000)]}));saveC()}
    else if(k==='profile'){
      const w=nv('fp-w',30,350),p=anchor(formProf(),w);
      if(p.by&&p.by<=today()){toast('Das Zieldatum muss in der Zukunft liegen.',true);return}
      if(!p.man&&!calc(p,w)){toast('Bitte Geburtsjahr, Größe und Gewicht prüfen.',true);return}
      const extra={glass:num(val('fp-glass'),250),water:Math.round(nv('fp-water',.5,8)*1000)||2000,move:Math.round(nv('fp-move',10,3000))||150,colaMl:Math.round(nv('fp-cola',1,10000)),colaZero:val('fp-zero')==='1'};
      const old=curW();edit('profile',o=>Object.assign(o,p,extra));
      if(w&&w!==old)editDay(today(),o=>{o.w=r1(w)});
    }
    closeSheet();render();toast('Gespeichert',true);
  }
  function input(t){
    if(Coins.input(t)||Mix.input(t)||Train.input(t))return;
    if(t.id==='fit-q'){q=t.value;$('fit-l').innerHTML=foodList()}
    else if(t.id==='fit-a'||t.id==='fit-u'){if(t.id==='fit-a')sh.a=t.value;else{const o=sh.u;sh.u=t.value;if((sh.u==='g'||sh.u==='ml')!==(o==='g'||o==='ml')){sh.a=sh.u==='g'||sh.u==='ml'?100:1;$('fit-a').value=sh.a}}$('fit-sum').textContent=amtTxt()}
    else if(t.id==='fit-n'&&sh.k==='move')sh.t=t.value;
    else if(/^fp-/.test(t.id))calcView();
  }
  function hover(e){
    const c=e.target.closest&&e.target.closest('.fchart');if(!c)return;
    const svg=c.querySelector('svg'),b=svg.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*340,l=JSON.parse(c.dataset.chart);
    const p=l.reduce((a,z)=>Math.abs(z[0]-x)<Math.abs(a[0]-x)?z:a),h=svg.querySelector('.xh');
    h.setAttribute('x1',p[0]);h.setAttribute('x2',p[0]);h.setAttribute('visibility','visible');
    c.querySelector('.fcap').textContent=p[2];
  }
  const core={curW,bars,big,moveGoal,query:()=>q,goal,sum,addEat,snz:(k,v)=>{const s=st();if(v){s.snz=Object.assign({},s.snz,{[k]:v});persist()}return(s.snz||{})[k]},prof,num,r1,de,clamp,who,rec,day,edit,editDay,list,dates,F,bar,opts,inp,val,nv,okBtn,waterGoal,open,body,render:()=>render(),sheet:()=>sh,date:()=>date||today(),
    title:k=>{$('sh-title').textContent=TITLE[k]||Train.TITLE[k]},show:(s,d)=>{seg=s;if(d)date=d;go('fit')}};
  return{core,home:()=>{if(view==='train')seg='train';else{seg='today';date=today()}go('fit')},images,closed:()=>{const s=sh;sh={};Train.closed(s);if(s.k==='learn')Learn.closed();else Games.closed(s.k)},render:renderFit,click,submit,input,hover,sync,moreHTML,nutCard,kcalTxt,exportData,importData,calc};
})();
