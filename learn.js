'use strict';
/* Gamecenter (Unterseite von „Mehr“) mit der Wissensrunde: sieben Fragen in einem Fenster, mit klarem Ende.
   Speichert privat über Fit.core: learn = {off, hide, r:{Datum:Runden}}, learn:<Thema> = {q:{Frage:[Stufe,fällig]}, l:Schwierigkeit, s:Serie, a:richtig, n:beantwortet}.
   Neues geht immer vor. Je Runde kommt höchstens eine zuletzt falsche Frage wieder, frühestens nach drei Tagen.
   Richtig beantwortete Fragen kommen erst wieder, wenn im Thema nichts Neues mehr übrig ist. */
const Learn=(()=>{
  const C=Fit.core,{num,de,rec,edit,F}=C,N=7,GAP=[3,30,60,120,240];
  const TOP=[['ge','Geschichte'],['po','Politik'],['ek','Erdkunde'],['na','Natur & Mensch'],['er','Erfindungen & Technik'],['li','Literatur'],['ku','Kunst, Musik & Religion'],['sp','Sprache'],['al','Alltag, Film & Sport'],['wi','Wirtschaft'],['ma','Mathe'],['co','Controlling']];
  // Vor Version 57 lagen diese Themen in einem anderen; der alte Lernstand wird dort mitgelesen
  const OLD={li:'ku',sp:'ku',po:'wi',er:'na'},qOf=t=>Object.assign({},OLD[t]?rec('learn:'+OLD[t]).q:null,rec('learn:'+t).q);
  const NAME=Object.fromEntries(TOP);
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=l=>l[rnd(0,l.length-1)];
  const mix=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=rnd(0,i);[l[i],l[j]]=[l[j],l[i]]}return l};
  const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
  let R=null;                                                    // laufende Runde {l:[Fragen],i,sel,res:[]}

  /* ---------- Fester Fragenbestand ---------- */
  const POOL={};
  const add=(t,q)=>{q.t=t;(POOL[t]=POOL[t]||[]).push(q)},big=x=>x.charAt(0).toUpperCase()+x.slice(1);
  [QUIZ,QUIZ_MORE].forEach(Q=>Object.keys(Q).forEach(t=>Q[t].split('\n').forEach(z=>{const p=z.split('|');add(t,{id:hash(p[0]+p[1]),g:'',q:p[0],a:p[1],w:p.slice(2,5),e:p[5]})})));
  CAPS.forEach((g,i)=>{const l=g.split(';').map(x=>x.split(',')),de0=i===CAPS.length-1;l.forEach(([land,st])=>{
    const e=`${st} ist die Hauptstadt von ${land}.`;
    add('ek',{id:'c'+hash(land),g:'cap',q:de0?`Wie heißt die Landeshauptstadt von ${land}?`:`Hauptstadt gesucht: ${land}`,a:st,pool:l.map(x=>x[1]).filter(x=>x!==st),e});
    if(!de0)add('ek',{id:'d'+hash(land),g:'cap',q:`Zu welchem Land gehört die Hauptstadt ${st}?`,a:land,pool:l.map(x=>x[0]).filter(x=>x!==land),e})})});
  // Faktentabellen: jede Zeile ist eine Gruppe, aus der auch die falschen Antworten kommen
  FACTS.forEach((f,n)=>f.d.split('\n').forEach(z=>{
    const l=z.split(';').map(x=>x.split('=')),all=[...new Set(l.map(x=>x[1]))],g=f.q.startsWith('Hauptstadt')?'cap':'f'+n;
    l.forEach(([k,a,x])=>{
      const e=big(f.e.replace('{0}',k).replace('{1}',a)).replace(/([.?!])\.$/,'$1')+(x?' '+x:'');
      add(f.t,Object.assign({id:'f'+hash(f.q+k),g,q:f.q.replace('{}',k),a,e},f.y?{yr:1}:{pool:all.filter(y=>y!==a)}));
      if(f.r)add(f.t,{id:'r'+hash(f.q+k),g:g==='cap'?g:g+'r',q:f.r.replace('{}',a),a:k,e,pool:l.filter(y=>y[1]!==a).map(y=>y[0])});
    })}));
  // Falsche Jahreszahlen liegen umso näher, je jünger das Ereignis ist
  function years(a){
    const age=2026-a,st=age<60?[1,2,3,4,5,6]:age<160?[2,3,4,6,8,10,12]:age<600?[5,8,10,15,20,30]:[15,20,30,40,60,80];
    return mix(st.flatMap(x=>[a-x,a+x])).filter(y=>y>0&&y<2026).slice(0,3).map(String);
  }

  /* ---------- Rechenaufgaben: jedes Mal neue Zahlen ---------- */
  const eur=n=>de(n)+' €',pc=n=>de(n,1)+' %';
  // Drei verschiedene falsche Zahlen, zuerst typische Denkfehler, dann Werte in der Nähe
  function near(a,f,l=[],step){
    const o=[],seen=new Set([f(a)]),add=x=>{if(o.length<3&&Number.isFinite(x)&&(a<0||x>=0)&&!seen.has(f(x))){seen.add(f(x));o.push(f(x))}};
    mix(l).forEach(add);const s=step||Math.max(1,Math.round(Math.abs(a)*.1));
    mix([1,-1,2,-2]).forEach(k=>add(a+k*s));for(let k=3;o.length<3;k++)add(a+k*s);
    return o;
  }
  const T=(q,a,f,l,e,step)=>({q,a:f(a),w:near(a,f,l,step),e});
  const MA=[
    [()=>{const a=rnd(12,29),b=rnd(3,9);return T(`${a} × ${b}`,a*b,de,[a*b+b,a*b-a,a*b+10],`${a-a%10} × ${b} = ${(a-a%10)*b}, dazu ${a%10} × ${b} = ${a%10*b}.`)},
     ()=>{const p=pick([10,20,25,50]),g=rnd(2,20)*20;return T(`Wie viel sind ${p} % von ${g}?`,g*p/100,x=>de(x,1),[g*p/1000,g*p/50],p===10?'Durch 10 teilen.':p===20?'Ein Fünftel.':p===25?'Ein Viertel.':'Die Hälfte.')},
     ()=>{const a=rnd(120,480),b=rnd(35,99);return T(`${a} + ${b}`,a+b,de,[a+b+10,a+b-10,a+b+1],`${a} + 100 = ${a+100}, dann ${100-b} abziehen.`)},
     ()=>{const b=rnd(3,9),c=rnd(12,25);return T(`${b*c} ÷ ${b}`,c,de,[c+1,c-1,c+2],`Probe: ${c} × ${b} = ${b*c}.`)}],
    [()=>{const a=rnd(12,25),b=rnd(11,19);return T(`${a} × ${b}`,a*b,de,[a*b+a,a*b-b,a*b+10],`${a} × 10 = ${a*10}, dazu ${a} × ${b-10} = ${a*(b-10)}.`)},
     ()=>{const p=pick([15,5,30,40,75]),g=rnd(3,20)*20;return T(`Wie viel sind ${p} % von ${g}?`,g*p/100,x=>de(x,1),[g*(p+5)/100,g*(p-5)/100+g*.01],`10 % sind ${g/10}, das Ergebnis ist das ${de(p/10,1)}-Fache davon.`)},
     ()=>{const p=pick([10,20,25,30,50]),g=rnd(2,15)*20;return T(`Ein Artikel für ${g} € wird um ${p} % reduziert. Neuer Preis?`,g*(1-p/100),x=>de(x,2)+' €',[g*p/100,g-p],`${100-p} % von ${g} €.`)},
     ()=>{const x=rnd(3,15),a=rnd(2,9),b=rnd(4,30);return T(`${a}x + ${b} = ${a*x+b}. Wie groß ist x?`,x,de,[x+1,x-1,x+b],`Erst ${b} abziehen: ${a}x = ${a*x}. Dann durch ${a} teilen.`)},
     ()=>{const a=rnd(11,20);return T(`${a}²`,a*a,de,[a*a+a,a*2,(a+1)*(a+1)],`${a} × ${a} = ${a*a}.`)}],
    [()=>{const p=pick([10,20,25,50]);return T(`Ein Kurs fällt um ${p} % und steigt dann um ${p} %. Wie viel Prozent vom Startwert sind das?`,100-p*p/100,x=>de(x,2)+' %',[100,100+p*p/100,100-p],`${de(1-p/100,2)} × ${de(1+p/100,2)} = ${de(1-p*p/1e4,4)}. Der Anstieg wirkt auf den kleineren Wert.`)},
     ()=>{const v=pick([60,80,90,120]),m=pick([20,30,40,45]);return T(`Du fährst ${m} Minuten mit ${v} km/h. Wie weit kommst du?`,v*m/60,x=>de(x,1)+' km',[v/m*10,v*m/100],`${m} Minuten sind ${m===20?'ein Drittel':m===30?'eine halbe':m===40?'zwei Drittel':'drei Viertel'} ${m===30?'Stunde':'einer Stunde'}.`)},
     ()=>{const a=rnd(21,49),b=rnd(21,39);return T(`${a} × ${b}`,a*b,de,[a*b+a,a*b-b,a*b+100],`${a} × ${b-b%10} = ${a*(b-b%10)}, dazu ${a} × ${b%10} = ${a*(b%10)}.`)},
     ()=>{const n=rnd(2,3),a=6**n;return T(`Wie groß ist die Chance, mit ${n===2?'zwei':'drei'} Würfeln nur Sechsen zu werfen?`,a,x=>'1/'+de(x),[6*n,6**(n-1),a*2],`${n===2?'1/6 × 1/6':'1/6 × 1/6 × 1/6'} = 1/${a}.`)},
     ()=>{const g=rnd(3,12)*100,p=19,b=g*1.19;return T(`${de(b,2)} € brutto bei ${p} % Mehrwertsteuer. Wie viel ist netto?`,g,x=>de(x,2)+' €',[b*.81,b-19,b/1.09],`Durch 1,19 teilen, nicht 19 % abziehen.`)}]
  ];
  const CO=[
    [()=>{const p=rnd(4,20)*5,v=Math.round(p*pick([.4,.5,.6])),m=rnd(2,20)*100;return T(`Preis ${p} €, variable Kosten ${v} €, Absatz ${de(m)} Stück. Wie hoch ist der Deckungsbeitrag?`,(p-v)*m,eur,[p*m,v*m],`(${p} − ${v}) × ${de(m)} = ${eur((p-v)*m)}.`)},
     ()=>{const u=rnd(2,20)*100,m=rnd(4,18);return T(`Umsatz ${de(u)} T€, EBIT ${de(u*m/100)} T€. Wie hoch ist die EBIT-Marge?`,m,pc,[m+2,100/m],`${de(u*m/100)} ÷ ${de(u)} = ${pc(m)}.`,1)},
     ()=>{const pl=rnd(4,30)*50,a=pick([-20,-10,-8,-4,4,6,10,12,20]),i=pl*(1+a/100),s=x=>(x>0?'+':x<0?'−':'')+de(Math.abs(x),1)+' %';return{q:`Plan ${de(pl)} T€, Ist ${de(i,1)} T€. Wie groß ist die Abweichung zum Plan?`,a:s(a),w:[s(-a),s(a>0?a+3:a-3),s(a>0?a+6:a-6)],e:`(${de(i,1)} − ${de(pl)}) ÷ ${de(pl)} = ${s(a)}.`}},
     ()=>{const n=rnd(4,10),r=rnd(2,12)*5,a=n*r;return T(`Eine Maschine kostet ${de(a)} T€ und wird linear über ${n} Jahre abgeschrieben. Wie hoch ist die jährliche Abschreibung?`,r,x=>de(x,1)+' T€',[a/(n+1),a/(n-1)],`${de(a)} ÷ ${n} = ${de(r)} T€.`)}],
    [()=>{const d=rnd(2,12)*5,v=rnd(2,10)*5,m=rnd(3,30)*100;return T(`Fixkosten ${eur(d*m)}, Preis ${v+d} €, variable Stückkosten ${v} €. Ab welcher Menge ist der Break-even erreicht?`,m,x=>de(x)+' Stück',[d*m/(v+d),d*m/v],`${eur(d*m)} ÷ (${v+d} − ${v}) = ${de(m)} Stück.`)},
     ()=>{const k=rnd(4,30)*100,r=rnd(4,20);return T(`EBIT ${de(k*r/100)} T€, gebundenes Kapital ${de(k)} T€. Wie hoch ist der ROCE?`,r,pc,[r+3,r/2],`EBIT ÷ Capital Employed = ${pc(r)}.`,1)},
     ()=>{const u=rnd(2,20)*360,t=rnd(3,12)*5;return T(`Umsatz ${de(u)} T€ im Jahr, Forderungen ${de(u*t/360)} T€. Wie hoch ist die DSO bei 360 Tagen?`,t,x=>de(x)+' Tage',[t+15,360/t],`Forderungen ÷ Umsatz × 360 = ${t} Tage.`,5)},
     ()=>{const b=rnd(4,20)*100,q=rnd(3,12)*5;return T(`Bilanzsumme ${de(b)} T€, Eigenkapital ${de(b*q/100)} T€. Wie hoch ist die Eigenkapitalquote?`,q,pc,[100-q,q+5],`${de(b*q/100)} ÷ ${de(b)} = ${pc(q)}.`,5)},
     ()=>{const w=rnd(4,12),l=rnd(3,15)*10;return T(`Wareneinsatz ${de(w*l)} T€, durchschnittlicher Lagerbestand ${de(l)} T€. Wie oft schlägt sich das Lager um?`,w,x=>de(x,1)+' Mal',[360/w,w+2],`${de(w*l)} ÷ ${de(l)} = ${w} Mal im Jahr.`,1)}],
    [()=>{const pp=rnd(4,12)*5,dp=pick([-3,-2,2,3]),pm=rnd(5,20)*100,dm=pick([-100,100,200]),s=x=>(x>0?'+':x<0?'−':'')+eur(Math.abs(x)),a=dp*(pm+dm),l=[dm*pp,dp*pm,-a,a*2,a*3,a*4],w=[];l.forEach(x=>{if(w.length<3&&x!==a&&!w.includes(s(x)))w.push(s(x))});return{q:`Plan: ${de(pm)} Stück zu ${pp} €. Ist: ${de(pm+dm)} Stück zu ${pp+dp} €. Wie groß ist der Preiseffekt auf Basis der Ist-Menge?`,a:s(a),w,e:`Preisänderung ${s(dp)} × Ist-Menge ${de(pm+dm)} = ${s(a)}. Der Mengeneffekt zum Planpreis wäre ${s(dm*pp)}.`}},
     ()=>{const i=rnd(6,14)*5,o=rnd(5,12)*5,p=rnd(4,10)*5;return T(`DIO ${i} Tage, DSO ${o} Tage, DPO ${p} Tage. Wie lang ist der Cash Conversion Cycle?`,i+o-p,x=>de(x)+' Tage',[i+o+p,Math.abs(i-o)+p],`${i} + ${o} − ${p} = ${i+o-p} Tage.`,5)},
     ()=>{const b=rnd(2,20)*100,z=pick([5,8,10]);return T(`Du bekommst in zwei Jahren ${eur(Math.round(b*(1+z/100)**2*100)/100)}. Wie viel ist das heute wert, bei ${z} % Zins?`,b,eur,[Math.round(b*(1+z/100)),Math.round(b*(1+z/100)**2*(1-2*z/100))],`Zweimal durch ${de(1+z/100,2)} teilen, ergibt ${eur(b)}.`)},
     ()=>{const m=pick([3,4,5,6,8]),t=pick([1.5,2,2.5,3]);return T(`Umsatzrendite ${m} %, Kapitalumschlag ${de(t,1)}. Wie hoch ist der ROI?`,m*t,pc,[m/t,m+t],`DuPont: ${m} % × ${de(t,1)} = ${pc(m*t)}.`,1)},
     ()=>{const w=rnd(4,9)*10,g=rnd(2,6)*5,f=w*(1+g/100);return T(`Einkauf ${w} €, Verkauf ${de(f,2)} €. Wie hoch ist der Aufschlag auf den Einkaufspreis?`,g,pc,[Math.round((f-w)/f*1000)/10,g+5],`(${de(f,2)} − ${w}) ÷ ${w} = ${pc(g)}. Bezogen auf den Verkaufspreis wäre es die Marge, ${pc((f-w)/f*100)}.`)}]
  ];
  const calc=t=>{const l=Math.min(2,num(rec('learn:'+t).l));return Object.assign({id:'',t},pick((t==='ma'?MA:CO)[l])())};

  /* ---------- Runde zusammenstellen ---------- */
  const active=()=>{const off=rec('learn').off||[];const l=TOP.map(x=>x[0]).filter(k=>!off.includes(k));return l.length?l:TOP.map(x=>x[0])};
  const wrong=(t,o=qOf(t))=>{const td=today(),hid=rec('learn').hide||[];return(POOL[t]||[]).filter(q=>o[q.id]&&o[q.id][0]===0&&o[q.id][1]<=td&&!hid.includes(q.id))};
  const TWIN={c:'d',d:'c',f:'r',r:'f'},twin=q=>q.g?TWIN[q.id[0]]+q.id.slice(1):'';   // dieselbe Tatsache andersherum gefragt
  function choose(t,used,gs=new Set()){
    if(t==='ma'||t==='co'&&Math.random()<.4)return calc(t);
    const o=qOf(t),hid=rec('learn').hide||[],l=mix((POOL[t]||[]).filter(q=>!used.has(q.id)&&!used.has(twin(q))&&!hid.includes(q.id)));
    const or=(a,f)=>{const b=a.filter(f);return b.length?b:a};
    const neu=or(or(l.filter(q=>!o[q.id]),q=>!o[twin(q)]),q=>!q.g||!gs.has(q.g));   // möglichst keine Gegenfrage zu Bekanntem, jede Frageart nur einmal je Runde
    if(neu.length){                                              // erst die Art der Frage ziehen, damit große Tabellen nicht alles bestimmen
      const m=new Map();neu.forEach(q=>m.set(q.g,(m.get(q.g)||[]).concat(q)));
      const w=[...m.values()].map(x=>[x,Math.sqrt(x.length)*(x[0].g===''?1.5:1)]);let r=Math.random()*w.reduce((n,x)=>n+x[1],0);
      for(const[x,k]of w){r-=k;if(r<=0)return x[0]}return neu[0];
    }
    if(t==='co')return calc(t);
    return l.sort((a,b)=>o[a.id][1]<o[b.id][1]?-1:1)[0]||null;
  }
  function start(only){
    const a=NAME[only]?[only]:active(),used=new Set(),gs=new Set(),l=[];
    const put=q=>{if(q.id)used.add(q.id);if(q.g)gs.add(q.g);l.push(Object.assign({},q,{o:mix([q.a].concat(q.yr?years(+q.a):q.pool?mix(q.pool).slice(0,3):q.w))}))};
    const old=a.flatMap(t=>wrong(t)),one=old.length?pick(old):null;if(one)put(Object.assign({},one,{again:1}));
    let order=mix(a.length>1&&one?a.filter(t=>t!==one.t):a);
    for(let g=0;l.length<N&&g<60;g++){
      if(!order.length)order=mix(a);
      const q=choose(order.pop(),used,gs);if(!q||l.some(x=>x.q===q.q))continue;
      put(q);
    }
    if($('sheet').hidden)C.open('learn');R={l:mix(l),i:0,sel:null,res:[],only};C.body();C.title('learn');top();
  }
  function answer(k){
    if(!R||R.sel!==null)return;const q=R.l[R.i],ok=q.o[k]===q.a;if(q.o[k]===undefined)return;
    R.sel=k;R.res.push(ok);const old=qOf(q.t);
    edit('learn:'+q.t,o=>{
      o.n=num(o.n)+1;if(ok)o.a=num(o.a)+1;
      if(q.id){o.q=o.q||{};const b=ok?Math.min(GAP.length-1,(old[q.id]?old[q.id][0]:0)+1):0;o.q[q.id]=[b,addDays(today(),GAP[b])]}
      else{o.s=ok?Math.max(0,num(o.s))+1:Math.min(0,num(o.s))-1;if(o.s>=3){o.l=Math.min(2,num(o.l)+1);o.s=0}else if(o.s<=-2){o.l=Math.max(0,num(o.l)-1);o.s=0}}
    });
    if(R.res.length===R.l.length)count();
    C.body();const n=$('lq-next');if(n)n.scrollIntoView({block:'nearest'});
  }
  const count=()=>{Coins.did('game');edit('learn',o=>{const t=today(),r=Object.assign({},o.r);r[t]=num(r[t])+1;Object.keys(r).forEach(d=>{if(d<addDays(t,-60))delete r[d]});o.r=r})};   // zählt Runden aller Spiele
  const top=()=>{const p=document.querySelector('#sheet .panel');if(p)p.scrollTop=0};

  /* ---------- Anzeige ---------- */
  const rounds=n=>{const r=rec('learn').r||{};let s=0;for(let i=0;i<n;i++)s+=num(r[addDays(today(),-i)]);return s};
  const dueN=a=>a.reduce((n,t)=>n+wrong(t).length,0);
  const topicsHTML=()=>{const a=active();return `<p class="hint" style="margin:0 0 12px">Diese Themen kommen in der gemischten Runde vor.</p><div class="lqt">${TOP.map(([k,n])=>{const on=a.includes(k);return F('lqt|'+k,n,'chip'+(on?' on':''),`aria-pressed="${on}"`)}).join('')}</div>${F('lqend','Fertig','btn main')}`};
  const roundsTxt=n=>n===1?'eine Runde':n+' Runden';
  /* Gamecenter: Unterseite von „Mehr“. Weitere Spiele kommen als eigene Karte dazu. */
  let from='more';
  function page(){
    const h1=rounds(1),w=rounds(14),due=dueN(active());
    setTop('Gamecenter',h1?`Heute ${roundsTxt(h1)} gespielt`:'Heute noch nicht gespielt',{back:from==='fit'?'Heute':'Mehr'});
    $('view').innerHTML=`<div class="ask"><div class="ah"><span class="ni">${ic('game',22,1.8)}</span><h2>Wissensrunde</h2></div><p>Sieben Fragen quer durch deine Themen, etwa zwei Minuten.${due?' Eine davon hattest du zuletzt falsch.':''}</p><div class="ab">${F('lqgo|','Runde starten','abtn main')}${F('lqtop','Themen wählen','abtn')}</div></div>
      ${Games.tiles()}
      <details class="lqd"><summary>Wissensrunde zu nur einem Thema</summary><div class="lqg">${TOP.map(([k,n])=>{const o=rec('learn:'+k);return F('lqgo|'+k,`<b>${n}</b><small>${num(o.n)>=5?Math.round(num(o.a)/num(o.n)*100)+' % richtig':k==='ma'?'Immer neue Aufgaben':de(POOL[k].length)+' Fragen'}</small>`,'lqc')}).join('')}</div></details>
      <p class="hint" style="margin:18px 2px 0;text-align:center">${w?`In den letzten 14 Tagen: ${roundsTxt(w)}. `:''}Deine Ergebnisse siehst nur du.</p>`;
  }
  const moreRow=()=>{const n=rounds(1);return F('lqpage|more',`<em>${ic('game',22,1.8)}</em><span>Gamecenter<small>${n?`Heute ${roundsTxt(n)} gespielt`:'Kurze Spiele für zwischendurch'}</small></span><i>${ic('chevR',18,2)}</i>`,'lqrow big')};
  function body(k){
    if(k!=='learn')return '';
    if(!R)return topicsHTML();
    if(R.i>=R.l.length){
      const ok=R.res.filter(Boolean).length,bad=R.l.filter((q,i)=>!R.res[i]);
      return `<div class="lqe"><b>${ok} von ${R.l.length}</b><p>${ok===R.l.length?'Alles richtig.':ok>=5?'Starke Runde.':ok>=3?'Solide. Der Rest bleibt mit der Zeit hängen.':'Schwere Runde. Genau daraus lernst du am meisten.'}</p></div>
        ${bad.length?`<div class="lbl">Zum Merken</div>`+bad.map(q=>`<div class="lqm"><span>${esc(q.q)}</span><b>${esc(q.a)}</b></div>`).join(''):''}
        ${F('lqend','Fertig','btn main')}${F('lqgo|'+(R.only||''),'Noch eine Runde','btn')}`;
    }
    const q=R.l[R.i],s=R.sel,done=s!==null,ok=done&&R.res[R.i];
    return `<div class="lqb" role="img" aria-label="Frage ${R.i+1} von ${R.l.length}">${R.l.map((_,i)=>`<i class="${i<R.res.length?R.res[i]?'r':'f':i===R.i?'n':''}"></i>`).join('')}</div>
      <small class="lqk">${NAME[q.t]}${q.again?' · noch einmal, zuletzt falsch':''}</small><h3 class="lqq">${esc(q.q)}</h3>
      <div class="lqa">${q.o.map((x,i)=>{const r=x===q.a,c=!done?'':r?' r':i===s?' f':' x';return F('lqa|'+i,`<span>${esc(x)}</span>${done&&(r||i===s)?ic(r?'check':'x',20,2.4):''}`,'lqo'+c,done?`aria-disabled="true"${r?' aria-label="Richtig: '+esc(x)+'"':i===s?' aria-label="Falsch: '+esc(x)+'"':''}`:'')}).join('')}</div>
      ${done?`<div class="lqx" role="status"><b>${ok?'Richtig':'Leider falsch'}</b><p>${esc(q.e)}</p></div><div id="lq-next">${F('lqn',R.i+1<R.l.length?'Weiter':'Ergebnis zeigen','btn main')}</div>${q.id?F('lqh','Diese Frage nicht mehr zeigen','link lqh'):''}`:''}`;
  }
  const row=()=>{const n=rounds(1);return F('lqpage|fit',`<span>${n?'Heute schon gespielt':'Heute schon gespielt?'}<small>${n?roundsTxt(n).replace('eine','Eine')+', zum Gamecenter':Games.dayOpen()?'Das Wort des Tages wartet':'Zwei Minuten im Gamecenter'}</small></span><i>${ic(n?'check':'chevR',18,2)}</i>`,'lqrow')};
  function click(a,v){
    const next=()=>{R.i++;R.sel=null;C.body();top()};
    const A={
      lqgo:()=>start(v),
      lqpage:()=>{from=v;go('games')},
      lqtop:()=>{R=null;C.open('learn');$('sh-title').textContent='Themen'},
      lqt:()=>{const on=active();if(on.length===1&&on[0]===v){toast('Mindestens ein Thema bleibt an.',true);return}edit('learn',o=>{o.off=TOP.map(x=>x[0]).filter(k=>k===v?on.includes(k):!on.includes(k))});C.body()},
      lqa:()=>answer(+v),
      lqn:()=>{if(R&&R.sel!==null)next()},
      lqh:()=>{if(!R||R.sel===null)return;const id=R.l[R.i].id;edit('learn',o=>{o.hide=(o.hide||[]).filter(x=>x!==id).concat(id)});next();toast('Frage ausgeblendet',true)},
      lqend:()=>closeSheet()
    };
    if(!A[a])return false;A[a]();return true;
  }
  return{click,body,row,count,page,moreRow,from:()=>from,closed:()=>{R=null;if(view==='games')render()},_:{POOL,MA,CO,TOP,years,choose}};
})();
