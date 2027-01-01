'use strict';
/* Weitere Spiele im Gamecenter: Worträtsel, Sudoku, Kopfrechnen auf Zeit, Zeitstrahl.
   Jedes Spiel läuft im Fenster (Fit.core.open) und speichert privat:
   game:wort = {d,w,g:[Versuche],n,ok,s,b}, game:sudoku = {cur,won}, game:rechnen = {b,n}, game:zeit = {s,b,n}. */
const WORDS=`ABEND ACKER ADLER AFFEN AHORN AKTIE ALARM ALBUM ALLEE ALPEN ALTAR AMPEL AMSEL ANGEL ANGST ANKER APFEL APRIL ARENA ARMEE ASCHE ASTER ATLAS AUGEN AUTOR BANDE BASIS BAUCH BAUER BEERE BEIGE BERUF BESEN BESTE BETON BEUTE BIBER BIENE BIRKE BIRNE BITTE BLASE BLATT BLICK BLIND BLITZ BLOCK BLUME BLUSE BODEN BOGEN BOHNE BOOTE BRAND BRAUN BRAUT BREIT BRIEF BRISE BRUCH BRUST BUCHE BUCHT BUSCH CHAOS CHLOR CLOWN COUCH CREME DAMPF DATEN DATUM DAUER DECKE DEICH DICHT DOLCH DOSEN DRAHT DRAMA DRUCK DUNST DURCH DURST EBENE EICHE EIMER EISEN ENGEL ENKEL ENTEN ERBSE ERNTE ERNST ESSEN ESSIG ETAGE EULEN FADEN FAHNE FAHRT FALKE FALLE FALTE FARBE FASAN FAUST FEDER FEIGE FEILE FEIND FERNE FERSE FEUER FIGUR FISCH FLACH FLECK FLINK FLOTT FLUCH FLUSS FOLGE FORST FRACK FRAGE FRECH FREMD FRIST FROMM FRONT FROST FRUST FUCHS FUNKE GABEL GASSE GEBET GEIGE GEIST GELEE GENAU GERNE GESTE GLANZ GLATT GLEIS GNADE GREIS GRIFF GRILL GROLL GRUBE GRUND GUNST GURKE HAFEN HAFER HAGEL HAKEN HALLE HAUBE HAUPT HEBEL HECHT HECKE HEFTE HEIDE HEUTE HILFE HIRSE HITZE HOBEL HONIG HOSEN HOTEL HUMOR HUMUS HUNDE IDEAL IMKER INSEL JACKE JAGEN JUBEL JUNGE JUWEL KABEL KAMEL KAMIN KAMPF KANAL KANNE KANTE KARTE KASSE KATZE KEHLE KELCH KERZE KETTE KEULE KIOSK KISTE KLAGE KLANG KLEID KLEIN KLIMA KNABE KNALL KNAPP KNICK KNOPF KOHLE KOMMA KOPIE KRAFT KRAKE KRANK KRANZ KRAUT KREBS KREIS KREUZ KRIMI KRONE KUGEL KUNDE KUNST KURVE LACHS LADEN LAMPE LANZE LASER LAUNE LEBEN LEBER LEDER LEERE LEHRE LEINE LEISE LESEN LICHT LIEBE LILIE LINIE LINKS LINSE LIPPE LISTE LITER LOCKE LUNGE MACHT MAGEN MAGMA MALER MAPPE MARKE MARKT MASKE MASSE MAUER MEISE MENGE METER MIETE MILCH MINZE MITTE MONAT MOTOR MUSIK MUTIG NACHT NADEL NAGEL NARBE NEBEL NEFFE NELKE NICHT NOTEN NUDEL ONKEL OPFER ORDEN ORGEL OSTEN OTTER PAKET PALME PANDA PANNE PAPST PARTY PASTA PAUKE PAUSE PEDAL PERLE PFAND PFEIL PFERD PFLUG PFOTE PIANO PILOT PISTE PIZZA PLAGE PLATZ POKAL PREIS PRINZ PROBE PUDEL PULLI PUMPE PUNKT PUPPE QUARK QUARZ QUOTE RADIO RAMPE RASEN RATTE RAUCH RAUPE RECHT REGAL REGEL REGEN REICH REIFE REIHE REISE RIESE RINDE RINGE ROLLE ROMAN ROSEN RUDER RUINE RUNDE SACHE SAHNE SALAT SALBE SALTO SAMEN SAUNA SCHAF SCHAL SCHAR SCHAU SCHUH SEGEL SEIDE SEIFE SEITE SENSE SERIE SESAM SOCKE SOHLE SONNE SORGE SORTE SPALT SPATZ SPECK SPEER SPIEL SPORT SPOTT STAAT STADT STAHL STALL STAMM STAND STARK STAUB STEIN STERN STIEL STIER STIFT STILL STIRN STOCK STOFF STOLZ STUFE STUHL STURM SUCHE SUMME SUPPE TAFEL TANNE TANTE TASSE TASTE TAUBE TEICH TEMPO THEMA TIGER TINTE TISCH TITEL TOAST TONNE TORTE TRAUM TREUE TRICK TROST TRUHE TULPE UMWEG UNFUG UNTEN VATER VIDEO VILLA VOGEL WACHE WAFFE WAGEN WALZE WANGE WANNE WATTE WEBER WEIDE WEISE WELLE WERFT WESPE WESTE WETTE WIESE WINDE WITWE WITZE WOCHE WOLKE WOLLE WUNDE WURST ZANGE ZEBRA ZEILE ZELLE ZELTE ZIEGE ZITAT ZUNGE ZWANG ZWECK ZWEIG ZWERG`.split(' ');
const Games=(()=>{
  const C=Fit.core,{num,de,rec,edit,F}=C;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=l=>l[rnd(0,l.length-1)];
  const mix=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=rnd(0,i);[l[i],l[j]]=[l[j],l[i]]}return l};
  const top=()=>{const p=document.querySelector('#sheet .panel');if(p)p.scrollTop=0};
  const end=(t,p)=>`<div class="lqe" role="status"><b>${t}</b><p>${p}</p></div>`;

  /* ---------- Worträtsel ---------- */
  let W=null;
  const wday=d=>{const n=WORDS.length,i=Math.round((Date.parse(d+'T12:00:00Z')-Date.parse('2026-01-01T12:00:00Z'))/864e5);return WORDS[((i*211)%n+n)%n]};   // 211 ist eine Primzahl: erst nach allen Wörtern wiederholt sich eins
  const wrec=()=>{const o=rec('game:wort'),d=today();return o.d===d&&o.w?{d,w:o.w,g:o.g||[]}:{d,w:wday(d),g:[]}};
  function marks(g,w){                       // 2 = richtige Stelle, 1 = kommt vor, 0 = nicht (weiter) enthalten
    const r=[0,0,0,0,0],left={};
    for(let i=0;i<5;i++)if(g[i]===w[i])r[i]=2;else left[w[i]]=(left[w[i]]||0)+1;
    for(let i=0;i<5;i++)if(!r[i]&&left[g[i]]){r[i]=1;left[g[i]]--}
    return r;
  }
  const wdone=o=>o.g.includes(o.w)||o.g.length>=6;
  function wopen(free){W=free?{free:1,w:pick(WORDS.filter(x=>x!==wday(today())&&(!W||x!==W.w))),g:[]}:wrec();W.cur=''}
  function wkey(k){
    if(!W||wdone(W))return;
    if(k==='del')W.cur=W.cur.slice(0,-1);
    else if(k==='ok'){
      if(W.cur.length<5){toast('Es fehlen noch Buchstaben.',true);return}
      if(W.g.includes(W.cur)){toast('Das hattest du schon.',true);return}
      if(!GUESS.has(W.cur)&&W.cur!==W.w){toast(`„${W.cur}“ kenne ich nicht. Das kostet keinen Versuch.`,true);return}
      W.g.push(W.cur);W.cur='';const won=W.g.includes(W.w),fin=wdone(W);
      if(!W.free)edit('game:wort',o=>{o.d=W.d;o.w=W.w;o.g=W.g.slice();if(fin){o.n=num(o.n)+1;if(won){o.ok=num(o.ok)+1;o.s=o.l===addDays(W.d,-1)?num(o.s)+1:1;o.l=W.d;o.b=Math.max(num(o.b),o.s)}else o.s=0}});
      if(fin)Learn.count();
    }else if(W.cur.length<5&&/^[A-Z]$/.test(k))W.cur+=k;
    C.body();if(wdone(W))top();
  }
  const ST=['kommt nicht vor','an anderer Stelle','richtig'];
  function wbody(){
    const fin=wdone(W),won=W.g.includes(W.w),best={};let h='';
    for(let r=0;r<(fin?W.g.length:6);r++){
      const g=W.g[r],m=g&&marks(g,W.w),t=g||(r===W.g.length&&!fin?W.cur:'');
      if(m)m.forEach((x,i)=>best[g[i]]=Math.max(best[g[i]]===undefined?-1:best[g[i]],x));
      h+=`<div class="gwr" role="img" aria-label="${m?m.map((x,i)=>g[i]+' '+ST[x]).join(', '):t?'Eingabe '+t.split('').join(' '):'leer'}">${[0,1,2,3,4].map(i=>`<i class="${m?'m'+m[i]:t[i]?'t':''}">${t[i]||''}</i>`).join('')}</div>`;
    }
    const o=rec('game:wort');
    const key=(k,t,c='',l='')=>F('gwk|'+k,t,'gk'+c,l?`aria-label="${l}"`:'');
    return (fin?end(won?(W.g.length===1?'Im ersten Versuch':`Gelöst in ${W.g.length}`):`Es war ${W.w}`,W.free?'Das war ein Übungswort.':(won&&num(o.s)>1?`${num(o.s)} Tage in Folge gelöst. `:'')+'Das Wort ist heute auf jedem Handy gleich. Morgen kommt ein neues.'):`<p class="hint" style="margin:0 0 10px">${W.g.length?'':W.free?'Übungswort: ':'Wort des Tages: '}${W.g.length?'<span class="gl m2"></span>richtig <span class="gl m1"></span>andere Stelle <span class="gl m0"></span>kommt nicht vor':'fünf Buchstaben, keine Umlaute.'}</p>`)
      +`<div class="gw">${h}</div>`
      +(fin?F('gend','Fertig','btn main')+F('gwfree','Übungswort spielen','btn')
      :`<div class="gkb">${['QWERTZUIOP','ASDFGHJKL','YXCVBNM'].map((r,i)=>`<div>${i===2?key('del',ic('x',18,2.2),' w','Buchstabe löschen'):''}${r.split('').map(k=>key(k,k,best[k]===undefined?'':' m'+best[k],best[k]===undefined?'':k+', '+ST[best[k]])).join('')}${i===2?key('ok',ic('check',18,2.4),' w go','Wort prüfen'):''}</div>`).join('')}</div>`);
  }

  /* ---------- Sudoku ---------- */
  const PEER=[...Array(81)].map((_,i)=>{const r=i/9|0,c=i%9,s=new Set();for(let k=0;k<9;k++){s.add(r*9+k);s.add(k*9+c);s.add(((r/3|0)*3+(k/3|0))*9+(c/3|0)*3+k%3)}s.delete(i);return[...s]});
  const UNIT=[];for(let k=0;k<9;k++){const r=[],c=[],b=[];for(let j=0;j<9;j++){r.push(k*9+j);c.push(j*9+k);b.push(((k/3|0)*3+(j/3|0))*9+(k%3)*3+j%3)}UNIT.push(r,c,b)}
  const cand=(g,i)=>{let m=1022;for(const p of PEER[i])m&=~(1<<g[p]);return m};
  const bits=m=>{let n=0;while(m){m&=m-1;n++}return n};
  function solve(g,max,rand){                // zählt Lösungen bis max, die erste bleibt in solve.out
    let n=0;const go=()=>{
      let bi=-1,bm=0,bc=10;for(let i=0;i<81;i++)if(!g[i]){const m=cand(g,i),c=bits(m);if(c<bc){bi=i;bm=m;bc=c;if(c<2)break}}
      if(bi<0){if(!n)solve.out=g.slice();return ++n>=max}
      let l=[];for(let d=1;d<10;d++)if(bm>>d&1)l.push(d);if(rand)l=mix(l);
      for(const d of l){g[bi]=d;if(go()){g[bi]=0;return true}}g[bi]=0;return false;
    };go();return n;
  }
  function singles(g){                       // nur mit einfachen Schlüssen lösbar? Dann ist die Lösung auch eindeutig.
    g=g.slice();let open=g.filter(x=>!x).length,ch=true;
    while(open&&ch){ch=false;
      for(let i=0;i<81;i++)if(!g[i]){const m=cand(g,i);if(!m)return false;if(bits(m)===1){g[i]=31-Math.clz32(m);open--;ch=true}}
      for(const u of UNIT)for(let d=1;d<10;d++){let w=-1,c=0;for(const i of u){if(g[i]===d){c=9;break}if(!g[i]&&cand(g,i)>>d&1){w=i;c++}}if(c===1){g[w]=d;open--;ch=true}}
    }return !open;
  }
  const LV=[['Leicht',42],['Mittel',34],['Schwer',28]];
  function make(l){
    solve(Array(81).fill(0),1,true);const s=solve.out.slice(),p=s.slice();let n=81;
    for(const i of mix([...Array(81).keys()])){if(n<=LV[l][1])break;const x=p[i];p[i]=0;if(l<2?singles(p):solve(p.slice(),2)===1)n--;else p[i]=x}
    return{l,p:p.join(''),s:s.join(''),v:p.join(''),n:{},h:0};
  }
  let sel=-1,note=false;
  const scur=()=>rec('game:sudoku').cur;
  const smove=fn=>{
    const c=scur();if(!c||c.v===c.s)return;let fin=false;
    edit('game:sudoku',o=>{fn(o.cur);if(o.cur.v===o.cur.s){fin=true;o.won=Object.assign({},o.won);o.won[o.cur.l]=num(o.won[o.cur.l])+1}});
    if(fin){sel=-1;Learn.count()}C.body();if(fin)top();
  };
  const put=(c,i,d)=>{c.v=c.v.slice(0,i)+d+c.v.slice(i+1);delete c.n[i];if(+d)PEER[i].forEach(p=>{if(c.n[p]){c.n[p]=c.n[p].replace(d,'');if(!c.n[p])delete c.n[p]}})};
  function skey(d){
    const c=scur();if(!c)return;if(sel<0||c.p[sel]!=='0'){toast('Tippe zuerst auf ein leeres Feld.',true);return}
    if(note&&d!=='0'){if(c.v[sel]!=='0')return;smove(c=>{const o=c.n[sel]||'',x=o.includes(d)?o.replace(d,''):(o+d).split('').sort().join('');if(x)c.n[sel]=x;else delete c.n[sel]});return}
    smove(c=>put(c,sel,c.v[sel]===d?'0':d));
  }
  function shint(){
    const c=scur();if(!c)return;let i=sel>=0&&c.v[sel]!==c.s[sel]?sel:-1;
    if(i<0){const l=[...Array(81).keys()].filter(k=>c.v[k]!==c.s[k]);if(!l.length)return;i=pick(l)}
    sel=i;smove(c=>{put(c,i,c.s[i]);c.h=num(c.h)+1});
  }
  function sbody(){
    const c=scur(),won=rec('game:sudoku').won||{};
    if(!c)return `<p class="hint" style="margin:0 0 12px">Jede Zahl von 1 bis 9 kommt in jeder Zeile, jeder Spalte und jedem Neunerblock genau einmal vor. Dein Stand bleibt gespeichert, du kannst jederzeit aufhören.</p><div class="lqa">${LV.map(([n],l)=>F('gsnew|'+l,`<span>${n}</span>${num(won[l])?`<small>${num(won[l])} gelöst</small>`:''}`,'lqo')).join('')}</div>`;
    const fin=c.v===c.s,sv=sel>=0?c.v[sel]:'0',pe=sel>=0?new Set(PEER[sel]):new Set(),left=c.v.split('').filter(x=>x==='0').length;
    const cells=c.v.split('').map((x,i)=>{
      const fix=c.p[i]!=='0',bad=x!=='0'&&PEER[i].some(p=>c.v[p]===x),r=i/9|0,k=i%9;
      return F('gsc|'+i,x!=='0'?x:c.n[i]?`<small>${[1,2,3,4,5,6,7,8,9].map(d=>`<u>${c.n[i].includes(d)?d:''}</u>`).join('')}</small>`:'',(fix?'fx':'')+(i===sel?' se':x!=='0'&&x===sv?' eq':pe.has(i)?' pe':'')+(bad?' bad':'')+(k%3===2&&k<8?' br':'')+(r%3===2&&r<8?' bb':''),
        `aria-label="Zeile ${r+1}, Spalte ${k+1}: ${x!=='0'?x+(fix?', vorgegeben':'')+(bad?', doppelt':''):c.n[i]?'Notizen '+c.n[i].split('').join(' '):'leer'}"`)}).join('');
    return (fin?end('Gelöst',`${LV[c.l][0]}${num(c.h)?`, mit ${c.h===1?'einem Tipp':c.h+' Tipps'}`:', ganz ohne Tipps'}.`):`<p class="hint" style="margin:0 0 10px">${LV[c.l][0]}, noch ${left} ${left===1?'Feld':'Felder'}. Doppelte werden rot.</p>`)
      +`<div class="gs">${cells}</div>`
      +(fin?F('gend','Fertig','btn main')+F('gsquit','Neues Sudoku','btn')
      :`<div class="gsp">${[1,2,3,4,5,6,7,8,9].map(d=>F('gsk|'+d,d,c.v.split(d).length>9?'full':'')).join('')}</div><div class="gst">${F('gsnote','Notizen','chip'+(note?' on':''),`aria-pressed="${note}"`)}${F('gsk|0','Löschen','chip')}${F('gshint','Tipp','chip')}${F('gsquit','Neu','chip')}</div>`);
  }

  /* ---------- Kopfrechnen auf Zeit ---------- */
  const SEC=60;let K=null,tick=0;
  const MATH=[
    [()=>{const a=rnd(11,69),b=rnd(5,29);return[`${a} + ${b}`,a+b]},()=>{const b=rnd(4,29),a=b+rnd(5,60);return[`${a} − ${b}`,a-b]},()=>{const a=rnd(3,9),b=rnd(3,9);return[`${a} × ${b}`,a*b]}],
    [()=>{const a=rnd(45,190),b=rnd(26,99);return[`${a} + ${b}`,a+b]},()=>{const b=rnd(26,89),a=b+rnd(15,110);return[`${a} − ${b}`,a-b]},()=>{const a=rnd(3,9),b=rnd(12,25);return[`${a} × ${b}`,a*b]},()=>{const a=rnd(3,9),b=rnd(6,19);return[`${a*b} ÷ ${a}`,b]},()=>{const p=pick([10,20,25,50]),g=rnd(2,15)*20;return[`${p} % von ${g}`,g*p/100]}],
    [()=>{const a=rnd(11,19),b=rnd(11,19);return[`${a} × ${b}`,a*b]},()=>{const a=rnd(120,680),b=rnd(120,310);return[`${a} + ${b}`,a+b]},()=>{const b=rnd(76,289),a=b+rnd(80,400);return[`${a} − ${b}`,a-b]},()=>{const a=rnd(4,9),b=rnd(21,69);return[`${a} × ${b}`,a*b]},()=>{const p=pick([5,15,30,40,75]),g=rnd(2,15)*20;return[`${p} % von ${g}`,g*p/100]}]
  ];
  const mnext=()=>{let q;do q=pick(MATH[K.ok<6?0:K.ok<14?1:2])();while(K.q&&q[0]===K.q[0]);K.q=q;K.in='';K.miss=false};
  const kfail=()=>{if(!K.miss){K.miss=true;K.bad.push(K.q)}};
  function kstart(){K={ok:0,bad:[],end:Date.now()+SEC*1e3};mnext();clearInterval(tick);tick=setInterval(ktick,200);C.body();top()}
  function ktick(){
    if(!K||K.fin){clearInterval(tick);return}
    const l=Math.max(0,K.end-Date.now()),t=$('gk-t'),b=$('gk-b');
    if(l<=0){clearInterval(tick);K.fin=true;const old=num(rec('game:rechnen').b);K.new=K.ok>old;K.old=old;if(K.ok){edit('game:rechnen',o=>{o.b=Math.max(num(o.b),K.ok);o.n=num(o.n)+1});Learn.count()}C.body();top();return}
    if(t)t.textContent=Math.ceil(l/1e3)+' s';if(b)b.style.width=l/SEC/10+'%';
  }
  function kshow(){$('gk-q').textContent=K.q[0];$('gk-i').textContent=K.in||'?';$('gk-n').textContent=K.ok+' richtig'}
  function kkey(d){
    if(!K||K.fin)return;if(Date.now()>=K.end){ktick();return}
    const e=$('gk-i');e.classList.remove('no');
    if(d==='del')K.in=K.in.slice(0,-1);
    else if(d==='skip'){kfail();mnext()}
    else{K.in+=d;const a=String(K.q[1]);
      if(K.in===a){K.ok++;mnext()}
      else if(K.in.length>=a.length){kfail();K.in='';void e.offsetWidth;e.classList.add('no')}}
    kshow();
  }
  function kbody(){
    const b=num(rec('game:rechnen').b);
    if(!K)return end(b?'Bestwert '+b:'60 Sekunden','Löse so viele Aufgaben, wie du schaffst. Sie werden nach und nach schwerer. Die richtige Zahl wird sofort erkannt.')+F('gkgo','Los geht’s','btn main');
    if(K.fin)return end(`${K.ok} richtig`,K.new?(K.old?`Neuer Bestwert, vorher waren es ${K.old}.`:'Dein erster Bestwert.'):K.ok&&K.ok===K.old?'Bestwert eingestellt.':b?`Dein Bestwert ist ${b}.`:'Beim nächsten Mal klappt es.')
      +(K.bad.length?`<div class="lbl">Zum Merken</div>`+K.bad.slice(0,5).map(q=>`<div class="lqm"><span>${q[0]}</span><b>${de(q[1])}</b></div>`).join(''):'')+F('gkgo','Noch einmal','btn main')+F('gend','Fertig','btn');
    return `<div class="gkh"><b id="gk-t">${Math.max(0,Math.ceil((K.end-Date.now())/1e3))} s</b><span id="gk-n">${K.ok} richtig</span></div><div class="gkp"><i id="gk-b" style="width:${Math.max(0,K.end-Date.now())/SEC/10}%"></i></div>
      <div class="gkq"><span id="gk-q">${K.q[0]}</span><b id="gk-i">${K.in||'?'}</b></div>
      <div class="gkk">${[1,2,3,4,5,6,7,8,9].map(d=>F('gkk|'+d,d)).join('')}${F('gkk|del','Löschen','s')}${F('gkk|0',0)}${F('gkk|skip','Weiter','s')}</div>`;
  }

  /* ---------- Zeitstrahl ---------- */
  const EV=[];{const seen=new Set();FACTS.filter(f=>f.y).forEach(f=>f.d.split(/[;\n]/).forEach(z=>{const [n,y,x]=z.split('=');if(!seen.has(n)){seen.add(n);EV.push({n,y:+y,x})}}));EV.sort((a,b)=>a.y-b.y)}
  let Z=null;
  function zstart(){
    const s=num(rec('game:zeit').s),w=Math.min(EV.length,s<2?60:s<5?28:16);let l=[];   // je länger die Serie, desto näher liegen die Ereignisse beieinander
    while(l.length<5){const a=rnd(0,EV.length-w);l=[];for(const e of mix(EV.slice(a,a+w)))if(l.length<5&&!l.some(x=>x.y===e.y))l.push(e)}
    Z={l,done:[],err:0,bad:-1};
  }
  function ztap(i){
    if(!Z||!Z.l[i]||Z.done.includes(i))return;
    const rest=Z.l.map((_,k)=>k).filter(k=>!Z.done.includes(k)),min=rest.reduce((a,k)=>Z.l[k].y<Z.l[a].y?k:a,rest[0]);
    if(i!==min){Z.err++;Z.bad=i}else{Z.bad=-1;Z.done.push(i);if(Z.done.length===4)Z.done.push(rest.find(k=>k!==i));
      if(Z.done.length===5){edit('game:zeit',o=>{o.n=num(o.n)+1;o.s=Z.err?0:num(o.s)+1;o.b=Math.max(num(o.b),o.s)});Learn.count()}}
    C.body();if(Z.done.length===5)top();
  }
  function zbody(){
    const fin=Z.done.length===5,o=rec('game:zeit');
    return (fin?end(Z.err?(Z.err===1?'Ein Fehler':Z.err+' Fehler'):'Fehlerfrei',Z.err?'So ist die richtige Reihenfolge:':`Serie: ${num(o.s)} ohne Fehler, Bestwert ${num(o.b)}.`):`<p class="hint" style="margin:0 0 12px" role="status">${Z.bad>=0?'<b class="gzn">Davor kam noch etwas anderes.</b>':Z.done.length?'Was kam als Nächstes?':'Was war zuerst? Tippe die Ereignisse vom ältesten zum jüngsten an.'}</p>`)
      +`<div class="gz">${Z.done.map(i=>`<div><b>${Z.l[i].y}</b><span>${esc(Z.l[i].n)}${fin&&Z.l[i].x?`<small>${esc(Z.l[i].x)}</small>`:''}</span></div>`).join('')}</div>`
      +(fin?F('gzgo','Nächste Runde','btn main')+F('gend','Fertig','btn'):`<div class="lqa">${Z.l.map((e,i)=>Z.done.includes(i)?'':F('gzt|'+i,`<span>${esc(e.n)}</span>`,'lqo'+(Z.bad===i?' f':''))).join('')}</div>`);
  }

  /* ---------- Einbindung ---------- */
  const dayOpen=()=>!wdone(wrec());
  function tiles(){
    const w=wrec(),s=scur(),k=num(rec('game:rechnen').b),z=num(rec('game:zeit').b);
    const run=s&&s.v!==s.s,wd=wdone(w);
    return [['gwort','abc','Worträtsel',wd?(w.g.includes(w.w)?`Heute in ${w.g.length} gelöst`:'Morgen neues Wort'):w.g.length?`${w.g.length} von 6 Versuchen`:'Wort des Tages',wd?'Ansehen':w.g.length?'Weiter':'Spielen'],
      ['gsudo','grid','Sudoku',run?`Noch ${s.v.split('0').length-1} Felder`:'Leicht bis schwer',run?'Weiter':'Spielen'],
      ['grech','clock','Kopfrechnen',k?'Bestwert '+k:'60 Sekunden Zeit','Spielen'],
      ['gzeit','line','Zeitstrahl',z?'Beste Serie '+z:'Was war zuerst?','Spielen']]
      .map(([a,i,n,t,b])=>`<div class="ask slim"><span class="ni">${ic(i,22,1.8)}</span><div><h2>${n}</h2><p>${t}</p></div>${F('gopen|'+a,b,'abtn main',`aria-label="${n}: ${b}"`)}</div>`).join('');
  }
  const B={gwort:wbody,gsudo:sbody,grech:kbody,gzeit:zbody};
  const body=k=>B[k]?B[k]():'';
  function click(a,v){
    const A={
      gopen:()=>{if(!B[v])return;if(v==='gwort')wopen();else if(v==='gsudo'){sel=-1;note=false;const c=scur();if(c&&c.v===c.s)edit('game:sudoku',o=>{o.cur=null})}else if(v==='grech')K=null;else zstart();C.open(v)},
      gwk:()=>wkey(v),gwfree:()=>{wopen(true);C.body();top()},
      gsnew:()=>{const c=make(Math.min(2,Math.max(0,+v)));sel=-1;edit('game:sudoku',o=>{o.cur=c});C.body();top()},
      gsc:()=>{sel=sel===+v?-1:+v;C.body()},gsk:()=>skey(v),gsnote:()=>{note=!note;C.body()},gshint:shint,
      gsquit:()=>{const old=scur(),un=old&&old.v!==old.s&&old.v!==old.p;sel=-1;edit('game:sudoku',o=>{o.cur=null});C.body();if(un)toastUndo('Sudoku beendet',()=>{edit('game:sudoku',o=>{o.cur=old});if(!$('sheet').hidden&&C.sheet().k==='gsudo')C.body()})},
      gkgo:kstart,gkk:()=>kkey(v),
      gzt:()=>ztap(+v),gzgo:()=>{zstart();C.body();top()},
      gend:()=>closeSheet()
    };
    if(!A[a])return false;A[a]();return true;
  }
  const closed=k=>{if(!B[k])return;clearInterval(tick);K=Z=W=null;if(view==='games')render()};
  return{click,body,tiles,dayOpen,closed,TITLE:{gwort:'Worträtsel',gsudo:'Sudoku',grech:'Kopfrechnen',gzeit:'Zeitstrahl'},_:{marks,wday,make,solve,singles,MATH,EV,get:()=>({W,K,Z,sel})}};
})();
