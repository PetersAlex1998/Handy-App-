/* Kochplan: liest Zeiten aus der Zubereitung, plant rückwärts vom gemeinsamen Fertig-Zeitpunkt und führt durchs Kochen.
   Teil  = {n, ph:[Schritt], v?: Schlüssel des Schritts, vor dem der Teil fertig sein muss, z?: 1 = erst wenn alles andere fertig ist}
   Schritt = {k, n: Kurzname, t: Text, m: Minuten, a: 1 = du bist beschäftigt / 0 = läuft allein, h?: 1 = am Herd, e?: 1 = Zeit geschätzt} */
const KochPlan=(()=>{
  const META=/^(Hinweis|Zeit|Nährwerte|Tipp|Info)\b[^:]{0,40}:/i;
  const lines=note=>{const st=[],hint=[];String(note||'').split(/\n+/).map(x=>x.trim()).filter(Boolean).forEach(x=>(META.test(x)?hint:st).push(x.replace(/^\d+[.)]\s+/,'')));return{st,hint}};
  const num=s=>{const f={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3};let m;s=s.trim();if((m=s.match(/^(\d*)\s*([½¼¾⅓⅔])$/)))return(+m[1]||0)+f[m[2]];if((m=s.match(/^(\d+) (\d)\/(\d)$/)))return+m[1]+m[2]/m[3];return parseFloat(s.replace(',','.'))};
  const N='(?:\\d+(?:[.,]\\d+)?(?: ?[½¼¾⅓⅔])?(?: \\d/\\d)?|[½¼¾])',DUR=new RegExp(`(?:(${N})\\s*(?:–|-|bis(?: zu)?)\\s*)?(${N}|einer?|halbe|eine halbe|anderthalb)\\s*(Sekunden|Sek\\.|Minuten?|Min\\b\\.?|Stunden?|Std\\b\\.?)`,'gi');
  const W={ein:1,eine:1,einer:1,halbe:.5,'eine halbe':.5,anderthalb:1.5};
  // alle Zeitangaben eines Satzes, die eine echte Dauer sind
  function times(s){
    const o=[];let m;DUR.lastIndex=0;
    while((m=DUR.exec(s))){
      const before=s.slice(Math.max(0,m.index-22),m.index),after=s.slice(m.index+m[0].length,m.index+m[0].length+28);
      const u=/^sek/i.test(m[3])?1/60:/^(st)/i.test(m[3])?60:1,hi=(W[m[2].toLowerCase()]||num(m[2]))*u,lo=m[1]?num(m[1])*u:hi;
      if(/(letzten|nach(?: etwa| ca\.)?|alle|innerhalb von|höchstens|jede)\s*$/i.test(before)){if(/letzten\s*$/i.test(before))o.push({last:1,m:lo,hi});continue}
      if(/^\s*(vor dem|vorher|länger|später)/i.test(after)&&!/wässern|einweichen/.test(after))continue;
      const two=/^\s*(pro|je|auf jeder|von jeder) Seite/i.test(after)||/(pro|je) Seite\s*(etwa|ca\.)?\s*$/i.test(before)?2:1;
      o.push({m:lo*two,hi:hi*two,i:m.index});
    }
    return o;
  }
  const CUT={test:s=>CUTR.test(s.replace(/\bge(?:hack|schnitt|rieb|würfel|schäl|rasp|press|putz|zupf|viertel)\w*|\bhalbierte\w*/gi,''))};
  const CUTR=/schneid|würfel|hack(?!fleisch|bäll)|schäl|halbier|viertel|reiben|putz|entstein|entkern|auspress|dazupress|rasp|zerkleiner|zerdrück|zupf|stampf/i;
  const HEAT=/brat|dünst|röst|schwitz|erhitz|schmelz|grill|koch|köchel|pfanne|topf|ablösch|aufkoch|karamell/i;
  const HAND=/(ständig|häufig)\w* (Rühren|Wenden)|rühren, bis|(an|krümelig |rundum |goldbraun |kräftig )brat|\bbraten\b|mitbraten|anschwitz|dünst|kneten|schlagen|mixen|pürier|anröst|massier/i;
  const ALONE=[[/überback|gratinier/i,'Überbacken'],[/back(?!papier|pulver|ofen|blech)/i,'Backen'],[/schmor/i,'Schmoren'],[/einkoch|eindick|reduzier/i,'Einkochen'],[/köchel|simmer/i,'Köcheln'],[/marinier/i,'Marinieren'],[/einweich|wässer/i,'Einweichen'],[/kalt ?stell|kühl ?stell|im Kühlschrank|durchkühl|gefrier/i,'Kühlen'],[/abkühl|auskühl/i,'Abkühlen'],[/quell/i,'Quellen'],[/ruhen|liegen lassen|stehen lassen/i,'Ruhen'],[/ziehen/i,'Ziehen'],[/gehen lassen/i,'Gehen lassen'],[/abtropf|ausdampf/i,'Abtropfen'],[/dämpf/i,'Dämpfen'],[/grill/i,'Grillen'],[/röst/i,'Rösten'],[/garen|gart|gar /i,'Garen'],[/koch/i,'Kochen']];
  const REST=/Marinieren|Einweichen|Kühlen|Ruhen|Quellen|Ziehen|Gehen lassen|Abtropfen/;
  const PASTA=/\b(Pasta|Nudeln|Spaghetti|Fettuccine|Tagliatelle|Penne|Rigatoni|Linguine|Maccheroni|Fusilli|Farfalle|Gnocchi|Spätzle|Bandnudeln|Eiernudeln|Reisnudeln|Mie-Nudeln)\b/i;
  const SIDE=/^(Inzwischen|Währenddessen|In der Zwischenzeit|Nebenbei|Parallel(?: dazu)?|Gleichzeitig|Derweil|Zwischenzeitlich)\b/i;
  const FOR=/^Für (?:den|die|das) ((?:\p{Ll}\S* )?\p{Lu}[\p{L}-]+)/u;
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  function nouns(s,ings,all){                                    // Zutaten, die im Satz vorkommen, in der Reihenfolge des Satzes
    const low=s.toLowerCase(),o=[];
    (ings||[]).forEach(i=>{const w=String(i.name||'').replace(/\(.*?\)/g,'').split(/[\s,]+/).filter(x=>x.length>3&&/^\p{Lu}/u.test(x)).pop();if(!w||/^(Salz|Pfeffer|Zucker|Wasser|Olivenöl)$/.test(w))return;const st=w.toLowerCase().replace(/(en|n|e|s)$/,''),p=low.indexOf(st);if(p>=0&&!o.some(x=>x.w===w))o.push({w,p})});
    return o.sort((a,b)=>a.p-b.p).slice(0,all?99:2).map(x=>x.w);
  }
  const title=(s,verb,ings)=>{const n=nouns(s,ings);if(verb&&!n.length){const g=s.match(/^(?:Das|Die|Den|Der) (\p{Lu}[\p{L}-]{3,})/u);if(g&&!/^(Form|Blech|Backofen|Ofen|Hitze|Deckel|Topf|Pfanne)$/.test(g[1]))n.push(g[1])}if(verb)return n.length?n.join(', ')+': '+verb:verb;
    if(/servier|anricht|garnier/i.test(s)&&!HEAT.test(s)&&!CUT.test(s))return'Anrichten';
    const v=CUT.test(s)?'vorbereiten':/brat/i.test(s)?'anbraten':/dünst|schwitz/i.test(s)?'andünsten':/röst/i.test(s)?'rösten':/misch|verrühr|vermeng|unterheb|unterrühr|verquirl/i.test(s)?'mischen':'';
    if(n.length&&v)return n.join(', ')+' '+v;
    const w=s.replace(/[.;:].*$/,'').split(' ');return w.length>6?w.slice(0,6).join(' ').replace(/,$/,'')+' …':w.join(' ')};
  // geschätzte Handarbeit in Minuten
  const guess=s=>{const n=(s.match(/,| und /g)||[]).length+1;return CUT.test(s)?Math.min(7,.8+n*.8):/servier|anricht|bestreu/i.test(s)&&!HEAT.test(s)?1:Math.min(3,.7+n*.35)};
  const split=s=>s.split(/(?<=[.!?])\s+(?=[\p{Lu}\d½¼])/u).reduce((o,x)=>{const l=o[o.length-1];if(l&&/(ca|ggf|evtl|bzw|etwa|min|max|std|bzw|z\. ?b|d\. ?h|u\. ?a|nr|s)\.$/i.test(l))o[o.length-1]=l+' '+x;else o.push(x);return o},[]);

  function parse(r){
    const {st}=lines(r.note),ings=r.ings||[],main={n:'',ph:[]},parts=[];let id=0,oven=null,carry=false;
    const K=()=>'s'+(++id),open=[];                          // open = Nebenteile, die noch wissen müssen, wovor sie fertig sein sollen
    const push=(P,o)=>{o.k=K();P.ph.push(o);if(P===main)open.splice(0).forEach(q=>{if(q.need&&(!q.need.test(o.t)||q.ov&&o.a&&!/(in den|im|in einem) (\S+ )?(Back)?ofen|unter den Grill|ofenfest|grillen/i.test(o.t))){open.push(q)}else q.v=o.k});return o};
    const act=(P,s,m,given,hi)=>{const l=P.ph[P.ph.length-1],h=HEAT.test(s)?1:0;
      if(!given&&l&&l.a&&l.e&&l.ln===ln&&!!l.h===!!h&&l.m+m<=12){l.m+=m;l.t+=' '+s;l.n=title(l.t,'',ings);return l}
      return push(P,Object.assign({n:title(s,'',ings),t:s,m,a:1,ln},h?{h:1}:{},given?(hi>m?{hi}:{}):{e:1}))};
    let ln=0;
    st.forEach((line,li)=>{
      ln=li;const S=split(line);let P=main;
      const f=line.match(FOR);
      if(f&&!/letzten|festes/i.test(f[1])){P={n:cap(f[1].split(' ').pop()),ph:[]};parts.push(P)}
      else if(carry&&!times(line).some(x=>x.last)&&!/servier|anricht|herausnehm|aus dem Ofen|auf (die |zwei |tiefe )?Teller/i.test(line)){P={n:'Nebenbei',ph:[]};parts.push(P)}
      const own=P;let water='';const flush=Q=>{if(water){push(Q,{n:'Wasser aufkochen',t:water,m:10,a:0,e:1,ln});water=''}};
      S.forEach(s=>{
        let Q=P;if(/^Zwischendurch\b/i.test(s)&&Q.ph.length){Q.ph[Q.ph.length-1].t+=' '+s;return}
        if(/^(Den |Die )?(Backofen|Ofen|Grill|Backofengrill)\b.*(vorheiz|aufheiz|Stufe)/i.test(s)&&!times(s).length&&!/legen|backen/i.test(s)){
          const c=s.match(/\d{2,3} ?°C(?: (?:Umluft|Ober-\/Unterhitze))?/);oven={n:'Ofen',ov:1,ph:[{n:/Grill/i.test(s)&&!/ofen auf/i.test(s)?'Grill vorheizen':c?'Ofen auf '+c[0]+' vorheizen':'Ofen vorheizen',t:s,m:12,a:0,e:1,ov:1,k:K()}],need:/back|ofen|röst|blech|grill|gratin|schmor/i};parts.push(oven);open.push(oven);
          const rest=s.replace(/^[^,]*,\s*/,'');if(rest!==s&&rest.length>12&&!/Umluft|Ober/.test(rest.slice(0,18)))act(main,cap(rest),1.5);return}
        if(SIDE.test(s)){if(/weitermachen|mit Schritt/i.test(s)){carry=true;return}if(P===main){Q={n:'Nebenbei',ph:[]};parts.push(Q);P=Q}}
        const ts=/^(sofort|direkt)\b.* oder /i.test(s)?[]:times(s),pv=main.ph[main.ph.length-1],last=ts.find(x=>x.last)||(pv&&!pv.a&&ts.length===1&&/\bmit(back|gar|röst|koch|schmor|köchel)/i.test(s)&&pv.m>ts[0].m?Object.assign(ts[0],{last:1}):0),T=ts.filter(x=>!x.last);
        if(last&&P===main){                                  // „die letzten 10 Minuten mitbacken“: laufende Garzeit aufteilen
          carry=false;const p=main.ph.filter(x=>!x.a).pop();if(p&&p.m>last.m){p.m-=last.m;push(main,{n:title(s,'Mitgaren',ings),t:s,m:last.m,a:0,ln});return}}
        const pm=s.match(PASTA),boil=pm&&/Salzwasser|al dente|bissfest|nach Packung|Packungsa/i.test(s)||pm&&T.length&&/koch|garen/i.test(s)&&!/pfanne|sauce|soße/i.test(s);
        if(!boil&&!T.length&&/Wasser/i.test(s)&&/aufkoch|zum Kochen|sprudelnd|Wasserkocher/i.test(s)&&!/zugeben|köchel/i.test(s)){water+=(water?' ':'')+s;return}
        if(!boil)flush(Q);
        if(boil){                                            // Nudeln: eigenes Wasser, eigene Uhr, kurz vor dem Mischen fertig
          const t=T[0],Z={n:cap(pm[1]),ph:[],need:new RegExp(pm[1].slice(0,4)+'|nudel|pasta|abgieß','i')};
          Z.ph.push({k:K(),n:'Wasser aufkochen',t:water||'Reichlich Salzwasser aufkochen.',m:10,a:0,e:1,ln},Object.assign({k:K(),n:cap(pm[1])+' kochen',t:s,m:t?t.m:10,a:0,ln},t?(t.hi>t.m?{hi:t.hi}:{}):{e:1}));
          water='';parts.push(Z);open.push(Z);const rest=s.match(/(?:abgieß\w*|abtropf\w*)[^.]*?(?:und|,) (.{12,})$/i);if(rest&&!/^dabei|auffang|beiseite|abtropf/i.test(rest[1])){Z.need=/./;const w=cap(rest[1]);push(main,{n:title(w,'',ings),t:w,m:guess(w),a:1,e:1,ln,h:HEAT.test(w)?1:0})}return}
        if(!T.length){if(s.length>3)act(Q,s,guess(s));return}
        T.forEach((t,i)=>{
          const part=T.length>1?s.slice(i?T[i-1].i+1:0,T[i+1]?T[i+1].i:s.length):s,near=s.slice(t.i),v=ALONE.find(x=>x[0].test(near))||ALONE.find(x=>x[0].test(part)),hand=t.m<1||v&&v[1]==='Rösten'&&!/ofen|blech/i.test(part)&&t.m<=8||HAND.test(part)&&!(v&&REST.test(v[1]))&&!(v&&/Backen|Köcheln|Schmoren|Überbacken/.test(v[1])&&!/(ständig|häufig)\w* (Rühren|Wenden)/i.test(part));
          const alone=!hand&&(v||t.m>=8);if(t.m<1&&t.hi<1){act(Q,part,1);return}
          if(alone)push(Q,Object.assign({n:title(part,v?v[1]:'Garen',ings),t:i&&T.length>1?part.replace(/^[^ ]* \S+[, ]*/,'').trim()||s:s,m:Math.round(t.m),a:0,ln},t.hi>t.m?{hi:Math.round(t.hi)}:{},v&&REST.test(v[1])?{rs:1}:{}));
          else act(Q,i?cap(part.replace(/^\S+ \S+[, ]*/,'').trim()||s):s,Math.max(1,Math.round(t.m)),true,Math.round(t.hi))});
      });
      flush(P);
      if(P!==main&&P.ph.length)open.push(P);if(own!==main&&own!==P&&own.ph.length)open.push(own);
    });
    // Schnippeln neuer Zutaten geht, während etwas anderes allein gart
    for(let i=1;i<main.ph.length-1;i++){
      const x=main.ph[i],q=main.ph[i-1];if(!x.a||!x.e||x.h||!CUT.test(x.t)||/ofen|blech|servier|anricht|herausnehm|abgekühlt|bestreu/i.test(x.t))continue;
      let j=i-1;while(j>=0&&main.ph[j].a)j--;if(j!==i-1||q.m<5)continue;
      const n=nouns(x.t,ings,1),pre=main.ph.slice(0,i).concat(...parts.map(p=>p.ph)).filter(y=>y!==x&&+y.k.slice(1)<+x.k.slice(1)).map(y=>y.t).join(' ');
      if(!n.length||nouns(pre,ings,1).some(w=>n.includes(w)))continue;
      main.ph.splice(i,1);parts.push({n:'Nebenbei',ph:[x],v:main.ph[i].k});i--;
    }
    // Vorheizen ohne erkannten Ofenschritt: vor den nächsten Schritt, der allein läuft, sonst vor den letzten
    parts.filter(p=>p.ov&&!p.v).forEach(p=>{const a=main.ph.filter(x=>+x.k.slice(1)>+p.ph[0].k.slice(1)),x=a.find(y=>!y.a)||a[a.length-1];if(x)p.v=x.k});
    parts.forEach(p=>{delete p.need;delete p.ov;p.ph.forEach(x=>delete x.ln)});main.ph.forEach(x=>delete x.ln);
    // Vorheizen ohne Ofenschritt: gehört vor den ersten Schritt danach
    const all=[main,...parts].filter(p=>p.ph.length);all.forEach(p=>p.ph.forEach(x=>{x.m=Math.max(1,Math.round(x.m))}));
    if(main.ph.length)main.n='Hauptteil';
    return{parts:all,timed:all.some(p=>p.ph.some(x=>!x.e))};
  }

  // Teile in einzelne Aufgaben mit Vorgängern auflösen
  function tasks(parts){
    const o=[],by={};
    parts.forEach((p,g)=>p.ph.forEach((x,i)=>{const t=Object.assign({},x,{g,dep:i?[p.ph[i-1].k]:[]});o.push(t);by[t.k]=t}));
    parts.forEach(p=>{if(!p.ph.length)return;const e=p.ph[p.ph.length-1].k;if(p.v&&by[p.v]&&!p.ph.some(x=>x.k===p.v))by[p.v].dep.push(e)});
    parts.forEach(p=>{if(p.z&&p.ph.length)parts.forEach(q=>{if(q!==p&&!q.z&&q.ph.length)by[p.ph[0].k].dep.push(q.ph[q.ph.length-1].k)})});
    // Ringe auflösen
    const seen={},go=(t,path)=>{if(seen[t.k]===2)return;path[t.k]=1;t.dep=t.dep.filter(d=>by[d]&&!path[d]);t.dep.forEach(d=>go(by[d],path));delete path[t.k];seen[t.k]=2};o.forEach(t=>go(t,{}));
    return o;
  }
  /* Rückwärts planen: Alles wird so spät wie möglich gelegt, Handarbeit nie doppelt. Gesucht ist der früheste Fertig-Zeitpunkt.
     fix: laufende Aufgaben {k: Ende}, done: {k:1}, t0: jetzt (Minuten), goal: nicht früher fertig als */
  function plan(ts,{t0=0,done={},fix={},goal=0}={}){
    const rest=ts.filter(t=>!done[t.k]&&fix[t.k]===undefined),suc={};ts.forEach(t=>t.dep.forEach(d=>(suc[d]=suc[d]||[]).push(t.k)));
    const busy=Math.max(t0,...ts.filter(t=>t.a&&fix[t.k]!==undefined&&!done[t.k]).map(t=>fix[t.k])),rel=t=>Math.max(t0,t.a?busy:t0,...t.dep.filter(d=>!done[d]&&fix[d]!==undefined).map(d=>fix[d])),fe=Math.max(t0,...Object.keys(fix).filter(k=>!done[k]).map(k=>fix[k]));
    if(!rest.length)return{T:fe,at:{}};
    const memo={},by={};ts.forEach(t=>by[t.k]=t);const ef=k=>{const t=by[k];if(done[k])return t0;if(fix[k]!==undefined)return fix[k];return memo[k]??(memo[k]=Math.max(rel(t),...t.dep.map(ef))+t.m)};
    const lb=Math.max(fe,goal,...rest.map(t=>ef(t.k)),busy+rest.filter(t=>t.a).reduce((s,t)=>s+t.m,0));
    const tryT=T=>{
      const at={},left=new Set(rest.map(t=>t.k));let free=T;
      const lf=t=>Math.min(T,...(suc[t.k]||[]).filter(k=>!done[k]&&fix[k]===undefined).map(k=>at[k]));
      while(left.size){
        const rdy=rest.filter(t=>left.has(t.k)&&(suc[t.k]||[]).every(k=>!left.has(k))),p=rdy.find(t=>!t.a)||rdy.map(t=>[t,lf(t)]).sort((a,b)=>b[1]-a[1]||b[0].m-a[0].m)[0][0];
        const e=p.a?Math.min(lf(p),free):lf(p),s=e-p.m;if(s<rel(p)-1e-6)return null;at[p.k]=s;if(p.a)free=s;left.delete(p.k);
      }
      return at};
    let T=lb,at=null;const max=lb+rest.reduce((s,t)=>s+t.m,0)+5;for(;T<=max;T+=.5)if((at=tryT(T)))break;
    if(!at){at={};T=t0;const o=[...rest];let c=busy;while(o.length){const i=o.findIndex(t=>t.dep.every(d=>done[d]||fix[d]!==undefined||at[d]!==undefined)),t=o.splice(Math.max(0,i),1)[0];at[t.k]=Math.max(c,rel(t));c=at[t.k]+t.m}T=c}
    // Schnippeln und Mischen darf früher passieren, das gibt Luft. Am Herd nicht.
    let b=busy;rest.filter(t=>t.a).sort((x,y)=>at[x.k]-at[y.k]).forEach(t=>{
      if(!t.h&&(suc[t.k]||[]).length)at[t.k]=Math.min(at[t.k],Math.max(b,rel(t),...t.dep.filter(d=>at[d]!==undefined).map(d=>at[d]+by[d].m)));b=at[t.k]+t.m});
    return{T,at};
  }
  return{lines,times,parse,tasks,plan};
})();

const Koch=(()=>{
  const KEY='alltag.koch.v1',COL=['peach','olive','blue','rose'],now=()=>Date.now();
  let R=null,ed=null,edId=null,goal='',skip=false,opn={},tick=0,sig='',ac=null,last=null;
  try{R=JSON.parse(localStorage.getItem(KEY)||'null');if(R&&(!R.ts||now()-R.t0>36*36e5))R=null}catch(e){R=null}
  const save=()=>{try{R?localStorage.setItem(KEY,JSON.stringify(R)):localStorage.removeItem(KEY)}catch(e){}};
  const B=(a,l,c='btn',x='')=>`<button type="button" class="${c}" data-ko="${a}" ${x}>${l}</button>`;
  const hm=ms=>new Date(ms).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}),dur=m=>{m=Math.max(1,Math.round(m));return m<60?m+' Min.':Math.floor(m/60)+' Std.'+(m%60?' '+m%60+' Min.':'')};
  const cd=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
  const hash=t=>{let h=0;for(const c of String(t||''))h=(h*31+c.charCodeAt(0))|0;return h};

  /* ---------- Ton: läuft nur, solange die App offen ist ---------- */
  function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
  function tone(f,at,t){try{const o=ac.createOscillator(),g=ac.createGain(),c=ac.currentTime+at;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,c);g.gain.linearRampToValueAtTime(.5,c+.02);g.gain.exponentialRampToValueAtTime(.001,c+t);o.connect(g).connect(ac.destination);o.start(c);o.stop(c+t+.05)}catch(e){}}
  function ring(big){
    if(!ac)return;const as=navigator.audioSession;try{if(as)as.type='playback'}catch(e){}     // auch bei Stummschaltung hörbar, wo das iPhone es zulässt
    if(big)[0,.22,.44,1,1.22,1.44].forEach((t,i)=>tone(i%3===2?1320:990,t,.2));else{tone(780,0,.25);tone(1040,.22,.35)}
    try{navigator.vibrate&&navigator.vibrate(big?[300,120,300,120,300]:200)}catch(e){}
    setTimeout(()=>{try{if(as)as.type='auto'}catch(e){}},2600);
  }

  /* ---------- Plan eines Rezepts ---------- */
  const key=k=>String(k||'').replace(/[^a-z0-9]/gi,'');
  function partsOf(r){                                       // gespeicherte Zeiten kommen auch aus Sync und Sicherung: nur Brauchbares übernehmen
    if(r.cook&&Array.isArray(r.cook.parts)){const parts=r.cook.parts.filter(p=>p&&Array.isArray(p.ph)).map(p=>Object.assign({},p,{n:String(p.n||'Teil'),ph:p.ph.filter(x=>x&&key(x.k)&&x.m>0&&x.m<=1440).map(x=>Object.assign({},x,{k:key(x.k),n:String(x.n||'Schritt'),t:String(x.t||''),m:+x.m}))})).filter(p=>p.ph.length);if(parts.length)return{parts,timed:true,own:true}}
    return KochPlan.parse(r);
  }
  const copy=x=>JSON.parse(JSON.stringify(x));
  // langes Warten (Marinieren, Einweichen …), das oft schon am Vortag passiert
  const restOf=ts=>ts.filter(t=>t.rs&&t.m>=120).pop();
  function cut(ts){const w=restOf(ts);if(!w||!skip)return ts;const gone=new Set(),by={};ts.forEach(t=>by[t.k]=t);const go=k=>{if(gone.has(k))return;gone.add(k);by[k].dep.forEach(go)};go(w.k);return ts.filter(t=>!gone.has(t.k)).map(t=>Object.assign({},t,{dep:t.dep.filter(d=>!gone.has(d))}))}
  const goalMin=()=>{if(!goal)return 0;const[h,m]=goal.split(':').map(Number),d=new Date();d.setHours(h,m,0,0);let t=d.getTime();if(t<now()-6e4)t+=864e5;return(t-now())/6e4};

  const mins=()=>(now()-R.t0)/6e4;
  function state(){
    const n=mins(),done={},fix={},by={};R.ts.forEach(t=>{by[t.k]=t;const s=R.st[t.k];if(!s)return;if(s.e!==undefined){done[t.k]=1;return}const e=s.s+t.m+(s.x||0);fix[t.k]=Math.max(e,t.a?n+.5:n)});
    const p=KochPlan.plan(R.ts,{t0:n,done,fix,goal:R.goal||0}),free=t=>t.dep.every(d=>done[d]);
    const left=R.ts.filter(t=>!done[t.k]),run=left.filter(t=>R.st[t.k]),wait=left.filter(t=>!R.st[t.k]).sort((a,b)=>p.at[a.k]-p.at[b.k]||a.a-b.a);
    return{n,p,by,done,fix,left,run,wait,due:wait.filter(t=>free(t)&&p.at[t.k]<=n+.05),free,
      rem:t=>{const s=R.st[t.k];return(s.s+t.m+(s.x||0)-n)*60}};
  }
  // geschätzte Handarbeit startet von selbst, sobald sie dran ist
  function auto(){let S=state();if(!S.run.some(t=>t.a)){const t=S.due.find(t=>t.a&&t.e);if(t){R.st[t.k]={s:S.n};save();S=state()}}return S}

  const gantt=(names,ts,at,T,n)=>{const W=Math.max(T,1);return `<div class="kgt" aria-hidden="true">${names.map((g,i)=>{const l=ts.filter(t=>t.g===i);return l.length?`<div><small>${esc(g)}</small><span>${l.map(t=>{const[a,m]=at(t);return `<i class="c${i%4}${t.a?' me':''}" style="left:${Math.max(0,a/W*100).toFixed(2)}%;width:${Math.max(1.2,m/W*100).toFixed(2)}%"></i>`}).join('')}${n!==undefined?`<u style="left:${Math.min(100,n/W*100).toFixed(2)}%"></u>`:''}</span></div>`:''}).join('')}</div>`};
  const legend='<p class="kleg"><i class="me"></i> Du bist dran <i class="all"></i> Läuft allein</p>';
  const nm=(g,names)=>names[g]&&!/^(Hauptteil|Nebenbei)$/.test(names[g])?esc(names[g]):'';

  /* ---------- Vor dem Start ---------- */
  function before(r){
    if(ed&&edId===r.id)return editor(r);
    const q=partsOf(r);
    if(!q.timed)return `<div class="card kcard"><b>Kochplan mit Timern</b><p class="hint">${r.note?'In der Zubereitung stehen keine Zeiten.':'Die Zubereitung steht nicht in der App.'} Trag einmal ein, was wie lange braucht. Dann sage ich dir, wann du womit anfängst, damit alles zusammen fertig wird.</p>${B('edit','Zeiten eintragen','btn main')}</div>`;
    const all=KochPlan.tasks(q.parts),w=restOf(all),ts=cut(all),g=goalMin(),p0=KochPlan.plan(ts),late=g>p0.T+1,base=now()+(late?(g-p0.T)*6e4:0),names=q.parts.map(p=>p.n),hand=ts.filter(t=>t.a).reduce((s,t)=>s+t.m,0);
    const l=ts.slice().sort((a,b)=>p0.at[a.k]-p0.at[b.k]||a.a-b.a),old=r.cook&&r.cook.src!==undefined&&r.cook.src!==hash(r.note);
    return `<section class="rday kplan"><div class="rdt"><small>Kochplan</small><b>${late?`Um ${hm(base)} Uhr anfangen`:`Fertig in ${dur(p0.T)}`}</b><small>${late?`Dann ist alles um ${esc(goal)} Uhr fertig, Dauer ${dur(p0.T)}`:`um ${hm(now()+p0.T*6e4)} Uhr`}, davon ${dur(hand)} Handarbeit</small></div>${gantt(names,ts,t=>[p0.at[t.k],t.m],p0.T)}${legend}
      ${w?`<button type="button" class="kskip" role="switch" aria-checked="${skip}" data-ko="skip"><span><b>${esc(w.n.replace(/^.*: /,''))} schon erledigt</b><small>${dur(w.m)} Wartezeit überspringen</small></span><i class="tg ${skip?'on':''}"></i></button>`:''}
      <label class="kgoal"><span>Essen soll fertig sein um</span><input type="time" data-kg="1" value="${esc(goal)}" aria-label="Gewünschte Essenszeit"></label>${goal&&!late?`<p class="hint" style="margin:0 8px">Das schaffst du nicht ganz, frühestens um ${hm(now()+p0.T*6e4)} Uhr.</p>`:''}
      <div class="rda">${B('start',ic('play',18,2)+' Kochen starten','d0b')}</div></section>
      <details class="kdet card" data-kd="plan" ${opn.plan?'open':''}><summary>Ablauf ansehen</summary>${l.map(t=>`<div class="kst"><time>${hm(base+p0.at[t.k]*6e4)}</time><span><b>${esc(t.n)}</b><small>${[nm(t.g,names),(t.e?'ca. ':'')+dur(t.m)+(t.a?'':', läuft allein')].filter(Boolean).join(' · ')}</small></span></div>`).join('')}</details>
      <div class="knote"><p class="hint">${q.own?(old?'Die Zubereitung wurde geändert. Prüfe, ob deine Zeiten noch passen.':'Mit deinen gespeicherten Zeiten.'):'Die Zeiten lese ich aus der Zubereitung, Handarbeit ist geschätzt. Schau den Ablauf beim ersten Mal kurz durch.'}</p>${B('edit','Zeiten anpassen','link')}</div>`;
  }

  /* ---------- Zeiten anpassen ---------- */
  const PRE={Nudeln:[['Wasser aufkochen',10,0],['Nudeln kochen',10,0],['Abgießen',1,1]],Reis:[['Reis waschen und aufkochen',5,1],['Reis quellen lassen',15,0]],Kartoffeln:[['Kartoffeln schälen',8,1],['Kartoffeln kochen',25,0]],'Ofengemüse':[['Gemüse schneiden',10,1],['Im Ofen backen',25,0]],Sauce:[['Sauce vorbereiten',5,1],['Sauce köcheln',20,0]],Fleisch:[['Fleisch braten',10,1]],Salat:[['Salat vorbereiten',8,1]],Eigenes:[['',10,1]]};
  const nk=()=>'u'+uid().toString(36);
  function addPart(n){const ph=PRE[n].map(([t,m,a])=>({k:nk(),n:t,t:'',m,a}));if(n==='Fleisch')ph[0].h=1;ed.push({n:n==='Eigenes'?'':n,ph});if(n==='Ofengemüse'&&!ed.some(p=>p.ph.some(x=>x.ov)))ed.push({n:'Ofen',ph:[{k:nk(),n:'Ofen vorheizen',t:'',m:12,a:0,ov:1}],v:ph[1].k})}
  function editor(r){
    return `<div class="sec"><h2>Zeiten anpassen</h2></div><p class="hint" style="margin:0 2px 4px">Teile laufen gleichzeitig, die Schritte in einem Teil nacheinander. Alles wird so gelegt, dass es zusammen fertig ist.</p>${ed.map((p,i)=>`<div class="card kpart"><div class="kph"><input data-kf="${i}||n" value="${esc(p.n)}" placeholder="Name, z. B. Sauce" aria-label="Name des Teils" autocomplete="off">${B('pdel|'+i,ic('x',18,2),'kx',`aria-label="Teil ${esc(p.n)} entfernen"`)}</div>${p.ph.map((x,j)=>`<div class="krow"><input data-kf="${i}|${j}|n" value="${esc(x.n)}" placeholder="Was ist zu tun?" aria-label="Schritt" autocomplete="off"><div><label><input type="text" inputmode="numeric" data-kf="${i}|${j}|m" value="${x.m}" aria-label="Minuten"> Min.</label>${B(`kind|${i}|${j}`,x.a?'Du bist dran':'Läuft allein','chip'+(x.a?' me':''),`aria-label="${x.a?'Du bist dran':'Läuft allein'}, umschalten"`)}${B(`sdel|${i}|${j}`,ic('x',16,2),'kx','aria-label="Schritt entfernen"')}</div></div>`).join('')}<div class="kpf">${B('sadd|'+i,'+ Schritt','link')}${ed.length>1?B('last|'+i,(p.z?ic('check',14,3)+' ':'')+'Erst ganz zum Schluss','chip'+(p.z?' on':''),`aria-pressed="${!!p.z}"`):''}</div></div>`).join('')}
      <div class="lbl">Teil hinzufügen</div><div class="mpick">${Object.keys(PRE).map(n=>B('padd|'+n,'+ '+n,'chip')).join('')}</div>
      <div class="acts">${B('ecancel','Abbrechen','')}${B('esave','Speichern','ok')}</div>${r.cook&&KochPlan.parse(r).timed?B('ereset','Neu aus der Zubereitung lesen','btn'):''}`;
  }

  /* ---------- Während des Kochens ---------- */
  function guide(){
    const S=auto(),{p,n}=S,over=S.run.filter(t=>S.rem(t)<=0&&!(t.a&&t.e)),doing=S.run.filter(t=>t.a&&!over.includes(t)),going=S.run.filter(t=>!t.a&&!over.includes(t)).sort((a,b)=>S.rem(a)-S.rem(b)),due=S.due;
    if(!S.left.length)return `<section class="rday kplan"><div class="rdt"><small>Kochplan</small><b>Alles fertig. Guten Appetit!</b><small>${dur(n)} gekocht</small></div><div class="rda">${B('end','Kochplan schließen','d0b')}</div></section>`;
    const card=(t,kind)=>{const nx=S.left.find(x=>!R.st[x.k]&&!x.a&&!t.a&&x.g===t.g&&x.dep.includes(t.k)&&x.dep.every(d=>d===t.k||S.done[d])),g=nm(t.g,R.names);
      const txt=t.t&&t.t.replace(/\.$/,'')!==t.n?`<p>${esc(t.t)}</p>`:'',time=(t.e?'ca. ':'')+dur(t.m)+(t.hi?` bis ${dur(t.hi)}`:'');
      if(kind==='over')return `<section class="know alarm" role="alert"><small>Zeit ist um${g?' · '+g:''}</small><h3>${t.ov?(/Grill/.test(t.n)?'Der Grill ist heiß':'Der Ofen ist heiß'):esc(t.n)}</h3>${t.hi?`<p>Jetzt prüfen, das Rezept sagt bis ${dur(t.hi)}.</p>`:txt}<div class="kbt">${B('done|'+t.k,nx?'Weiter: '+esc(nx.n):'Fertig','d0b')}${B('more|'+t.k,'+2 Min.','rdn')}</div></section>`;
      if(kind==='doing')return `<section class="know"><small>Jetzt${g?' · '+g:''}</small><h3>${esc(t.n)}</h3>${txt}${t.e?`<p class="kt">${time}</p>`:`<div class="kclk" data-kt="${t.k}">${cd(S.rem(t))}</div>`}<div class="kbt">${B('done|'+t.k,ic('check',18,2.6)+' Erledigt','d0b')}</div></section>`;
      return `<section class="know"><small>Jetzt${g?' · '+g:''}</small><h3>${esc(t.n)}</h3>${txt}<div class="kbt">${B('go|'+t.k,`${ic('play',17,2)} ${time.replace('ca. ','')} starten`,'d0b')}</div></section>`};
    const later=S.wait.filter(t=>!due.includes(t)),nxt=later[0],cards=over.map(t=>card(t,'over')).join('')+due.filter(t=>!t.a).map(t=>card(t,'due')).join('')+doing.map(t=>card(t,'doing')).join('')+due.filter(t=>t.a&&!doing.length&&!t.e).map(t=>card(t,'due')).join('');
    const at=t=>{const s=R.st[t.k];return s?[s.s,(s.e!==undefined?s.e:S.fix[t.k])-s.s]:[p.at[t.k],t.m]};
    return `<div class="khead"><span><small>Fertig um</small><b data-kend="1">${hm(R.t0+p.T*6e4)}</b></span><span><small>noch</small><b data-kleft="1">${dur(p.T-n)}</b></span></div>
      ${cards||`<section class="know calm"><small>Gerade nichts zu tun</small><h3>${nxt?'Weiter um '+hm(R.t0+p.at[nxt.k]*6e4)+' Uhr':'Gleich ist alles fertig'}</h3>${nxt?`<p>${esc(nxt.n)}</p>`:''}</section>`}
      ${going.length?`<div class="sec"><h2>Läuft gerade</h2></div><div class="card krun">${going.map(t=>{const s=R.st[t.k],d=(t.m+(s.x||0))*60;return `<div><span><b>${esc(t.n)}</b><i class="kbar"><i data-kb="${t.k}" style="width:${Math.min(100,100-S.rem(t)/d*100).toFixed(1)}%"></i></i></span><em data-kt="${t.k}">${cd(S.rem(t))}</em>${B('done|'+t.k,ic('check',17,2.6),'kok',`aria-label="${esc(t.n)} ist fertig"`)}</div>`}).join('')}</div>`:''}
      ${later.length?`<div class="sec"><h2>Danach</h2></div><div class="card">${later.slice(0,opn.more?99:4).map(t=>`<div class="kst"><time>${hm(R.t0+p.at[t.k]*6e4)}</time><span><b>${esc(t.n)}</b><small>${[nm(t.g,R.names),(t.e?'ca. ':'')+dur(t.m)].filter(Boolean).join(' · ')}</small></span>${S.free(t)?B('go|'+t.k,'Schon jetzt','kearly'):''}</div>`).join('')}${later.length>4?B('more0',opn.more?'Weniger zeigen':`Alle ${later.length} zeigen`,'link kmore'):''}</div>`:''}
      <div class="card" style="margin-top:12px">${gantt(R.names,R.ts,at,Math.max(p.T,n),n)}${legend}</div>
      <div class="kfoot">${last?B('undo','Letzten Tipp zurücknehmen','link'):'<span></span>'}${B('end','Kochplan beenden','link')}</div><p class="hint" style="margin:0 2px">Der Ton kommt, solange die App offen ist. Der Bildschirm bleibt dafür an.</p>`;
  }
  const on=()=>!!R,mine=r=>!!R&&R.rid===r.id;
  function html(r){return `<div id="kg">${mine(r)?guide():(R?`<p class="hint" style="margin:10px 2px 0">Gerade läuft der Kochplan für „${esc(R.n)}“. Ein neuer Start ersetzt ihn.</p>`:'')+before(r)}</div>`}
  const banner=()=>!R||view==='train'||view==='cook'&&cookId===R.rid?'':`<button type="button" class="kban" data-ko="open">${ic('clock',20,2)}<span><small>Kochplan läuft</small><b id="kban">${esc(bantxt())}</b></span>${ic('chevR',18,2)}</button>`;
  function bantxt(){const S=state(),o=S.run.find(t=>S.rem(t)<=0&&!(t.a&&t.e));if(!S.left.length)return'Alles fertig';if(o)return o.n+' ist fertig';const g=S.run.filter(t=>!t.a).sort((a,b)=>S.rem(a)-S.rem(b))[0];return g?g.n+', noch '+cd(S.rem(g)):(S.run[0]||S.due[0]||S.wait[0]).n}
  const redraw=()=>{const e=$('kg'),r=recOf(cookId);if(e&&view==='cook'&&r)e.innerHTML=mine(r)?guide():before(r)};

  function beat(){
    if(!R)return;
    const S=auto(),over=S.run.filter(t=>S.rem(t)<=0&&!(t.a&&t.e)),due=S.due;let big=0,small=0;
    over.forEach(t=>{const a=R.al[t.k]||(R.al[t.k]={c:0,l:0});if(a.c<20&&now()-a.l>=7000){a.c++;a.l=now();big=1}});
    due.concat(S.run.filter(t=>t.a&&t.e)).forEach(t=>{if(!R.al['d'+t.k]){R.al['d'+t.k]=1;small=1}});
    if(big)ring(1);else if(small&&S.n>.1)ring(0);if(big||small)save();
    const q=[over,due,S.run].map(l=>l.map(t=>t.k).join()).join('/')+'/'+S.left.length+'/'+Math.round(S.p.T);
    const here=view==='cook'&&cookId===R.rid;
    if(here){if(q!==sig){sig=q;redraw()}else{
      document.querySelectorAll('#kg [data-kt]').forEach(e=>{const t=S.by[e.dataset.kt];if(t&&R.st[t.k])e.textContent=cd(S.rem(t))});
      document.querySelectorAll('#kg [data-kb]').forEach(e=>{const t=S.by[e.dataset.kb],s=t&&R.st[t.k];if(s)e.style.width=Math.min(100,100-S.rem(t)/((t.m+(s.x||0))*60)*100).toFixed(1)+'%'});
      const l=document.querySelector('#kg [data-kleft]');if(l)l.textContent=dur(S.p.T-S.n)}}
    else{const e=$('kban');if(e)e.textContent=bantxt()}
  }
  const clock=()=>{clearInterval(tick);tick=0;if(R)tick=setInterval(beat,1000)};
  const visible=()=>{if(R&&!document.hidden){if(ac)audio();sig='';beat()}};

  function click(v){
    const[a,i,j]=v.split('|'),r=recOf(cookId);audio();
    const snap=()=>{last=JSON.stringify({st:R.st,al:R.al})},end=(k,n)=>{const t=R.ts.find(x=>x.k===k);if(!R.st[k])R.st[k]={s:n};R.st[k].e=n;return t};
    const A={
      start:()=>{const go=()=>{const q=partsOf(r),ts=cut(KochPlan.tasks(q.parts)),g=goalMin();last=null;opn={};
        R={rid:r.id,n:r.name,port:cookPort,t0:now(),ts:ts.map(t=>Object.assign({},t)),names:q.parts.map(p=>p.n),st:{},al:{},goal:g>1?g:0};sig='';save();clock();wakeLock(true);render();window.scrollTo(0,0)};go()},
      end:()=>{const old=JSON.stringify(R),fin=!state().left.length;R=null;last=null;save();clock();render();wakeLock(needLock());if(!fin){undoBar(()=>{R=JSON.parse(old);save();clock();render()})}},
      go:()=>{snap();R.st[i]={s:mins()};save();sig='';redraw()},
      done:()=>{snap();const n=mins(),t=end(i,n),nx=t.a?null:R.ts.find(x=>!R.st[x.k]&&!x.a&&x.g===t.g&&x.dep.includes(i)&&x.dep.every(d=>R.st[d]&&R.st[d].e!==undefined));if(nx)R.st[nx.k]={s:n};save();sig='';redraw()},
      more:()=>{snap();const t=R.ts.find(x=>x.k===i),s=R.st[i];s.x=mins()-s.s-t.m+2;delete R.al[i];save();sig='';redraw()},
      undo:()=>{if(last){Object.assign(R,JSON.parse(last));last=null;save();sig='';redraw()}},
      more0:()=>{opn.more=!opn.more;redraw()},
      open:()=>{cookId=R.rid;cookPort=R.port;cookFrom='recipe';recId=R.rid;cookDone=new Set();go('cook')},
      skip:()=>{skip=!skip;redraw()},
      edit:()=>{const q=partsOf(r);ed=q.timed?copy(q.parts).map(p=>Object.assign(p,{n:p.n==='Hauptteil'?'Hauptteil':p.n})):[];edId=r.id;redraw()},
      ecancel:()=>{ed=null;redraw()},
      ereset:()=>{const o=copy(r.cook);delete r.cook;saveX();ed=null;redraw();undoBar(()=>{r.cook=o;saveX();redraw()},'Zeiten neu gelesen')},
      esave:()=>{const l=ed.map(p=>Object.assign(p,{n:p.n.trim()||'Teil',ph:p.ph.filter(x=>x.n.trim()&&x.m>0).map(x=>Object.assign(x,{n:x.n.trim(),m:Math.max(1,Math.min(1440,Math.round(x.m)))}))})).filter(p=>p.ph.length);if(!l.length){toast('Trag mindestens einen Schritt mit Minuten ein.',true);return}r.cook={parts:l,src:hash(r.note)};saveX();ed=null;redraw();toast('Zeiten gespeichert',true)},
      padd:()=>{addPart(i);redraw()},pdel:()=>{ed.splice(+i,1);redraw()},
      sadd:()=>{ed[+i].ph.push({k:nk(),n:'',t:'',m:5,a:1});redraw()},sdel:()=>{ed[+i].ph.splice(+j,1);redraw()},
      kind:()=>{const x=ed[+i].ph[+j];x.a=x.a?0:1;delete x.h;redraw()},
      last:()=>{const p=ed[+i];if(p.z)delete p.z;else{p.z=1;delete p.v}redraw()}
    };
    if(A[a])A[a]();
  }
  function undoBar(fn,msg){toastUndo(msg||'Kochplan beendet',fn)}
  function input(t){if(t.dataset.kg){return}const[i,j,f]=t.dataset.kf.split('|');if(!ed)return;if(j==='')ed[+i].n=t.value;else{const x=ed[+i].ph[+j];if(f==='m'){x.m=parseInt(t.value,10)||0;delete x.e;delete x.hi}else{x.n=t.value}}}
  const change=t=>{if(t.dataset.kg){goal=t.value;redraw()}};
  document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.kd;if(k)opn[k]=e.target.open},true);
  const enter=()=>{ed=null;goal='';skip=false;opn={};sig=''};
  setTimeout(clock,0);
  return{op:k=>opn[k]?'open':'',on,html,mine,banner,click,input,change,visible,enter,lines:KochPlan.lines,_:{state,get R(){return R},beat}};
})();
