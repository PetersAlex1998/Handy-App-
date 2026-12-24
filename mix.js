'use strict';
/* Mahlzeit zusammenstellen und jeden Eintrag nachträglich ändern.
   Eintrag: {n,k,p,c,f,q,s,parts?}, parts = [{n,a,u,k?}] mit Menge a in Einheit u; k nur bei unbekannten Zutaten (kcal von Hand). */
const Mix=(()=>{
  const C=Fit.core,{num,de,clamp,r1,day,editDay,F,opts}=C,sh=()=>C.sheet();
  const own=()=>settings.nut||{};
  const SYN={obst:'Apfel',gemüse:'TK-Gemüse',wurst:'Aufschnitt',ei:'Eier',rührei:'Eier',spiegelei:'Eier',spiegeleier:'Eier',nutella:'Nuss-Nougat-Creme',toast:'Toastbrot',sauerteigbrot:'Weißbrot',nussmus:'Erdnussbutter',latte:'Milch',tofu:'Tofu'};
  const COOKED=['Nudeln','Eiernudeln','Reisnudeln','Reis','Couscous','Bulgur','Quinoa','Hirse','Linsen'],GK='g gekocht';
  const BREAD=['Brot','Weißbrot','Toastbrot','Knäckebrot','Baguette'],ROLL=['Brötchen','Burgerbrötchen','Brezel','Croissant','Pita','Fladenbrot'];
  const SPREAD=['Butter','Margarine','Frischkäse','Marmelade','Honig','Nuss-Nougat-Creme','Erdnussbutter','Hummus','Senf','Mayonnaise','Ketchup','Pesto','Tahini'];
  // Übliche Menge, wenn keine genannt ist
  const USUAL={Butter:[1,'TL'],Margarine:[1,'TL'],Honig:[1,'TL'],Senf:[1,'TL'],Avocado:[.5,'Stk'],Milch:[1,'Glas'],Öl:[1,'EL'],Reis:[180,GK],Nudeln:[200,GK],Kartoffel:[2,'Stk'],Schokolade:[25,'g'],Zartbitterschokolade:[25,'g'],Chips:[30,'g'],Kekse:[3,'Stk'],Pommes:[150,'g'],Haferflocken:[50,'g'],Müsli:[60,'g'],Cornflakes:[40,'g'],Skyr:[150,'g'],Quark:[200,'g'],Feta:[50,'g'],Halloumi:[80,'g'],Mozzarella:[60,'g'],Camembert:[40,'g'],Ziegenkäse:[40,'g'],Lachs:[125,'g'],Hähnchen:[150,'g'],Tomate:[1,'Stk'],Kirschtomaten:[5,'Stk'],Erdbeeren:[8,'Stk']};
  const NUTS=/nüsse|mandeln|cashews|pistazien|kerne$/i;
  const find=n=>{
    const s=nutNorm(n);if(own()[s])return nutFind(n,own());
    const e=SYN[s]?nutFind(SYN[s],own()):null;if(e)return e;
    const d=DISHES.find(x=>nutNorm(x[0].split('~')[0])===s),x=nutFind(n,own());
    if(x&&!(d&&nutNorm(x.n)!==s))return x;
    return d?{n:d[0].split('~')[0],k:d[2],p:d[3],c:d[4],f:d[5],u:{Portion:100},dish:1}:null;
  };
  const units=(e,u)=>{
    if(!e)return[];if(e.dish)return['Portion'];
    const l=Object.keys(e.u).filter(x=>x!=='ml'&&x!=='Prise');
    if(COOKED.includes(e.n))l.unshift(GK);
    ['EL','TL','g','ml'].forEach(x=>{if(!l.includes(x))l.push(x)});if(u&&!l.includes(u))l.push(u);return l;
  };
  const grams=(e,a,u)=>e.dish?a*100:u===GK?a*.4:nutGrams(e,a,u)||0;
  function val1(p){
    const e=p.k===undefined?find(p.n):null;
    if(!e)return{k:num(p.k),p:0,c:0,f:0};
    const g=grams(e,num(p.a),p.u)/100;return{k:e.k*g,p:e.p*g,c:e.c*g,f:e.f*g};
  }
  const sum=l=>l.map(val1).reduce((t,x)=>({k:t.k+x.k,p:t.p+x.p,c:t.c+x.c,f:t.f+x.f}),{k:0,p:0,c:0,f:0});

  /* ---------- Freitext verstehen: „2 Scheiben Brot mit Käse und Ei. Darunter ein bisschen Butter“ ---------- */
  const NUMW={ein:1,eine:1,einen:1,einem:1,einer:1,zwei:2,drei:3,vier:4,fünf:5,sechs:6,halbe:.5,halber:.5,halbes:.5,halben:.5,anderthalb:1.5};
  const FILL=/^(ich|hatte|habe|hab|gab|es|da|dazu|darunter|dadrunter|drunter|darauf|dadrauf|drauf|obendrauf|noch|auch|und|mit|jeweils|je|heute|gestern|zum|frühstück|mittag|mittagessen|abendessen|abends|morgens|außerdem|sowie|belegt|von|dem|der|das|den|die)(?=\s|$)[:\s]*/i;
  const TAIL=/\s+(gegessen|gehabt|drauf|darauf|dadrauf|obendrauf|drunter|darunter|dadrunter|dazu|drin|darin)$/i;
  function parse(text){
    const raw=String(text||'').replace(/(\d),(\d)/g,'$1#$2').split(/[\n;+&]|,|\.(?=\s|$)|\s+(?:und|mit|sowie|plus|dazu|darunter|dadrunter|darauf|obendrauf)(?=\s)/i);
    const out=[];
    raw.forEach(t=>{
      t=t.replace(/#/g,'.').replace(/[„“”"!?]/g,'').replace(/\s+/g,' ').trim();
      let f=1,x;
      for(let i=0;i<9;i++){
        x=t.replace(FILL,'').replace(TAIL,'').trim();
        x=x.replace(/^(ein bisschen|bisschen|ein wenig|wenig|etwas|einen klecks|ein klecks)\s+/i,()=>{f=.5;return''}).replace(/^(viel|reichlich)\s+/i,()=>{f=1.5;return''});
        if(x===t)break;t=x;
      }
      t=t.replace(/^(eine[nr]?|ein)\s+(halbe[nrs]?)\s+/i,'0.5 ').replace(/^(\d)\s*\/\s*(\d)(?=\s)/,(m,a,b)=>+b?String(Math.round(a/b*100)/100):m).replace(/^([½¼¾])\s*/,(m,c)=>({'½':'0.5 ','¼':'0.25 ','¾':'0.75 '})[c]);
      t=t.replace(/^([a-zäöü]+)\s+(?=\S)/i,(m,w)=>NUMW[w.toLowerCase()]?NUMW[w.toLowerCase()]+' ':m);
      if(!t||FILL.test(t+' ')&&!t.replace(FILL,'').trim())return;
      const hand=/^(\d+(?:\.\d+)?)?\s*(handvoll|hand voll)\s+/i.exec(t);let q=null,u='',n=t;
      if(hand){q=30*num(hand[1],1);u='g';n=t.slice(hand[0].length)}
      else{const s=parseShopText(t);q=s.q;u=s.u;n=s.name}
      n=n.replace(/^(frische[rsn]?|große[rsn]?|kleine[rsn]?)\s+/i,'').trim();if(!n)return;
      out.push({n:cap(n),q,u,f});
    });
    // Belag richtet sich nach der Zahl der Brote
    let base=0;const coffee=out.some(x=>/kaffee|espresso|tee$/i.test(x.n));
    return out.map(x=>{
      const e=find(x.n);
      if(!e)return{n:x.n,k:0,est:1};
      let a=x.q,u=x.u,est=0;
      const has=k=>e.u[k]!==undefined,bread=BREAD.includes(e.n),roll=ROLL.includes(e.n);
      if(a!==null&&!u)u=e.dish?'Portion':bread?'Scheibe':e.small&&has('Glas')?'Glas':['Stk','Scheibe','Glas','Becher','Dose','Flasche'].find(has)||(a>=10?'g':'EL');
      if(a===null){
        est=1;
        if(e.dish)[a,u]=[1,'Portion'];
        else if(e.n==='Milch'&&coffee)[a,u]=[30,'ml'];
        else if(bread)[a,u]=[1,'Scheibe'];
        else if(/^rührei/i.test(x.n))[a,u]=[2,'Stk'];
        else if(USUAL[e.n])[a,u]=USUAL[e.n];
        else if(COOKED.includes(e.n))[a,u]=[180,GK];
        else if(NUTS.test(e.n))[a,u]=[30,'g'];
        else if(e.small)[a,u]=has('Glas')?[1,'Glas']:[1,'g'];
        else if(has('Glas')&&e.k<100)[a,u]=[1,'Glas'];
        else if(has('Scheibe'))[a,u]=[1,'Scheibe'];
        else if(SPREAD.includes(e.n))[a,u]=[1,'EL'];
        else if(has('Stk')&&e.u.Stk<=200)[a,u]=[1,'Stk'];
        else if(has('Becher')&&e.k<150)[a,u]=[1,'Becher'];
        else if(e.k<=50)[a,u]=[base?30:100,'g'];
        else if(has('EL'))[a,u]=[1,'EL'];
        else [a,u]=[100,'g'];
        if(base>1&&(SPREAD.includes(e.n)||u==='Scheibe'&&!bread))a*=base;
        a=Math.round(a*x.f*100)/100;
      }
      if((bread&&u==='Scheibe')||(roll&&u==='Stk'))base=base||a;
      return Object.assign({n:x.n,a,u},est?{est:1}:{});
    });
  }
  const amt=p=>`${de(num(p.a),2)} ${p.u}`;
  const autoName=l=>!l.length?'':l.length===1?(l[0].k===undefined?`${l[0].n}, ${amt(l[0])}`:l[0].n):`${l[0].n} mit ${l.slice(1).map(p=>p.n).join(', ')}`;
  // Vorschau in der Suche: nur, wenn es nach mehr als einem einfachen Suchwort aussieht
  function preview(q){
    const l=parse(q);if(!l.length||(l.length<2&&!(l[0].a!==undefined&&!l[0].est)))return'';
    if(!l.some(p=>p.k===undefined))return'';
    const open=l.filter(p=>p.k!==undefined).length;
    return F('mix|q',`Eintragen: ${esc(l.map(p=>p.n).join(', '))}<small>ca. ${de(Math.round(sum(l).k/10)*10)} kcal${open?`, ${open} noch offen`:''}. Mengen prüfst du im nächsten Schritt.</small>`,'btn main mixgo');
  }

  /* ---------- Fenster ---------- */
  const SLOTS=[['F','Frühstück'],['M','Mittag'],['A','Abend'],['S','Snack']];
  const total=s=>s.parts.length?sum(s.parts):{k:num(s.kcal)*s.q,p:s.p0*s.q,c:s.c0*s.q,f:s.f0*s.q};
  const slotOf=s=>s.s||(s.id||C.date()!==today()?'':total(s).k<(Guide.slotNow()==='F'?150:300)?'S':Guide.slotNow());
  function start(text){C.open('mix',{parts:parse(text||''),name:'',auto:true,s:C.date()===today()?Guide.asked():'',q:1,kcal:'',p0:0,c0:0,f0:0,add:''})}
  function edit(e){
    const parts=JSON.parse(JSON.stringify(e.parts||[])),q=num(e.q,1);
    if(parts.length&&q!==1)parts.forEach(p=>{if(p.k!==undefined)p.k=r1(p.k*q);else p.a=Math.round(num(p.a)*q*100)/100});
    C.open('mix',{id:e.id,parts,name:e.n,auto:!!parts.length&&e.n===autoName(e.parts),s:e.s||'',q:parts.length?1:q,kcal:String(Math.round(num(e.k))),k0:num(e.k),p0:num(e.p),c0:num(e.c),f0:num(e.f),add:''});
  }
  const sumTxt=t=>`<b>${de(Math.round(t.k))} kcal</b>`+(t.p+t.c+t.f<.5?'':`<br>Eiweiß ${de(Math.round(t.p))} g · KH ${de(Math.round(t.c))} g · Fett ${de(Math.round(t.f))} g`);
  const chips=s=>{const x=slotOf(s);return SLOTS.map(([k,n])=>F('mslot|'+k,n,'chip'+(x===k?' on':''),`aria-pressed="${x===k}"`)).join('')};
  const sug=t=>{const w=String(t||'').split(/[\n;,+]|\s(?:und|mit)\s/i).pop().trim().replace(/^\d+(?:[.,]\d+)?\s*/,'').replace(/^(\S+)\s+(?=\S)/,(m,x)=>UNIT_ALIAS[x.toLowerCase()]?'':m);return w.length<2?'':nutSuggest(w,5).map(x=>F('msug|'+x.n,esc(x.n),'chip')).join('')};
  function row(p,i){
    const e=p.k===undefined?find(p.n):null;
    return `<div class="mxr"><div class="mxh"><b>${esc(p.n)}</b><span id="mxk-${i}">${e?de(Math.round(val1(p).k))+' kcal':''}</span>${F('mdel|'+i,ic('x',16,2),'fx',`aria-label="${esc(p.n)} entfernen"`)}</div>`
      +(e?`<div class="mxa">${F(`mstep|${i}|-1`,'−','mxb','aria-label="Weniger"')}<input type="text" inputmode="decimal" data-mx="${i}|a" value="${de(num(p.a),2)}" aria-label="Menge ${esc(p.n)}">${F(`mstep|${i}|1`,'+','mxb','aria-label="Mehr"')}<select data-mx="${i}|u" aria-label="Einheit ${esc(p.n)}">${opts(units(e,p.u).map(u=>[u,u]),p.u)}</select></div>`
        :`<div class="mxa"><input type="text" inputmode="numeric" data-mx="${i}|k" value="${p.k||''}" placeholder="kcal schätzen" aria-label="Kalorien ${esc(p.n)}"><span class="hint" style="margin:0">Kenne ich nicht. Trag die Kalorien selbst ein.</span></div>`)+`</div>`;
  }
  function body(k){
    if(k!=='mix')return'';const s=sh(),has=s.parts.length;
    return (has?`${s.parts.some(p=>p.est)?'<p class="hint" style="margin:0 0 4px">Fehlende Mengen habe ich geschätzt. Bitte kurz prüfen.</p>':''}${s.parts.map(row).join('')}`
        :s.id?`<div class="two"><div><div class="lbl" style="margin-top:4px">Kalorien</div><input id="mx-kcal" type="text" inputmode="numeric" value="${esc(s.kcal)}" aria-label="Kalorien pro Portion"></div><div><div class="lbl" style="margin-top:4px">Portionen</div><div class="mxa">${F('mq|-0.5','−','mxb','aria-label="Weniger"')}<b class="mxq">${de(s.q,2)}</b>${F('mq|0.5','+','mxb','aria-label="Mehr"')}</div></div></div>`:'')
      +`<div class="lbl">${has?'Noch etwas dazu?':s.id?'Oder genauer: Was war es?':'Was hast du gegessen?'}</div><textarea id="mx-add" rows="${has?1:3}" placeholder="${has?'z. B. Butter':'z. B. 2 Scheiben Brot mit Käse, Schinken und Ei'}" aria-label="Zutaten hinzufügen" autocomplete="off">${esc(s.add)}</textarea><div class="mpick" id="mx-sug">${sug(s.add)}</div>${F('madd',ic('plus',16,2.2)+(has?' Dazu':' Übernehmen'),'btn')}`
      +(has||s.id?`<p class="fsum" id="mx-sum">${sumTxt(total(s))}</p><div class="lbl">Name</div><input id="mx-name" type="text" maxlength="120" value="${esc(s.auto?autoName(s.parts):s.name)}" aria-label="Name" autocomplete="off"><div class="lbl">Mahlzeit</div><div class="mpick" id="mx-slot" style="margin-top:0">${chips(s)}</div>${s.id?F('fav|'+s.name,(C.rec('favs').items||[]).some(f=>f.n===s.name)?'Aus Favoriten entfernen':'Als Favorit merken','link'):''}<div class="acts">${s.id?F('entrydel|'+s.id,'Löschen','del'):''}<button type="submit" class="ok">${s.id?'Speichern':'Eintragen'}</button></div>`:'');
  }
  function live(){                                          // Summen ändern, ohne das Tastaturfeld zu verlieren
    const s=sh();s.parts.forEach((p,i)=>{const x=$('mxk-'+i);if(x&&p.k===undefined)x.textContent=de(Math.round(val1(p).k))+' kcal'});
    if($('mx-sum'))$('mx-sum').innerHTML=sumTxt(total(s));if($('mx-slot'))$('mx-slot').innerHTML=chips(s);if(s.auto&&s.parts.length&&$('mx-name'))$('mx-name').value=autoName(s.parts);
  }
  function add(text){
    const s=sh(),l=parse(text);if(!l.length)return false;
    // Belag passt sich auch dann an, wenn das Brot schon dasteht
    const b=s.parts.find(p=>p.k===undefined&&(BREAD.includes((find(p.n)||{}).n)&&p.u==='Scheibe'));
    if(b&&num(b.a)>1)l.forEach(p=>{const e=p.est&&p.k===undefined?find(p.n):null;if(e&&!BREAD.includes(e.n)&&(SPREAD.includes(e.n)||p.u==='Scheibe')&&!l.some(x=>BREAD.includes((find(x.n)||{}).n)))p.a=Math.round(p.a*num(b.a)*100)/100});
    if(!s.parts.length&&s.id&&/^(Frühstück|Mittagessen|Abendessen|Mahlzeit|Ganzer Tag)(,|$)/.test(s.name))s.auto=true;
    s.parts=s.parts.concat(l);s.add='';C.body();return true;
  }
  function click(a,v){
    const s=sh();
    if(a==='mix'){start(v==='q'?C.query():'');return true}
    if(s.k!=='mix')return false;
    const A={
      madd:()=>{if(!add(s.add))toast('Schreib zuerst, was dabei war.',true)},
      msug:()=>{const i=Math.max(...[...s.add.matchAll(/[\n;,+]|\s(?:und|mit)\s/gi)].map(m=>m.index+m[0].length),0),last=s.add.slice(i).trim(),n=/^(\d+(?:[.,]\d+)?)\s*(?:([a-zäöü]+)\s+(?=\S))?/i.exec(last),un=n&&n[2]&&UNIT_ALIAS[n[2].toLowerCase()]?n[2]+' ':'';add(s.add.slice(0,i)+(n?n[1]+' '+un:'')+v)},
      mdel:()=>{const x=s.parts.splice(+v,1)[0];if(!s.parts.length&&s.auto)s.name=x.n;C.body()},
      mslot:()=>{s.s=v;live()},
      mq:()=>{s.q=clamp(s.q+(+v),.5,20);C.body()},
      mstep:()=>{const[i,d]=v.split('|').map(Number),p=s.parts[i],st=p.u==='ml'?50:p.u==='g'||p.u===GK?(num(p.a)+(d<0?-1:0)>=100?25:5):['EL','TL','Stk','Scheibe','Portion'].includes(p.u)?.5:1;p.a=Math.max(0,Math.round((num(p.a)+d*st)*100)/100);delete p.est;C.body()}
    };
    if(!A[a])return false;A[a]();return true;
  }
  function input(t){
    const s=sh();if(s.k!=='mix')return false;
    if(t.dataset.mx){
      const[i,f]=t.dataset.mx.split('|'),p=s.parts[+i];
      if(f==='u'){                                          // Einheit wechseln: Gramm bleiben gleich, die Zahl wird umgerechnet
        const e=find(p.n),g=grams(e,num(p.a),p.u),w=grams(e,1,t.value);p.u=t.value;
        if(w>0&&g>0){const n=g/w;p.a=n>=20?Math.round(n):Math.max(.5,Math.round(n*2)/2)}const x=document.querySelector(`[data-mx="${i}|a"]`);if(x)x.value=de(p.a,2);
      }else p[f]=Math.min(10000,Math.max(0,num(t.value)));
      delete p.est;live();
    }else if(t.id==='mx-add'){s.add=t.value;$('mx-sug').innerHTML=sug(s.add)}
    else if(t.id==='mx-name'){s.name=t.value;s.auto=false}
    else if(t.id==='mx-kcal'){s.kcal=t.value;const k=num(t.value),b=s.k0||0;if(b>0&&k>0){const e=s.orig||(s.orig=[s.p0,s.c0,s.f0]);[s.p0,s.c0,s.f0]=e.map(x=>x*k/b)}live()}
    else return false;
    return true;
  }
  function submit(k){
    if(k!=='mix')return false;const s=sh(),d=C.date();
    if(s.add.trim()&&add(s.add))return true;                // erst übernehmen, dann in Ruhe prüfen
    if(!s.parts.length&&!s.id){toast('Schreib zuerst, was dabei war.',true);return true}
    if(s.parts.some(p=>p.k!==undefined&&!(p.k>0))){toast('Bei einer Zutat fehlen noch die Kalorien.',true);return true}
    const t=total(s);if(!(t.k>=0&&t.k<=15000)||(!s.parts.length&&!(num(s.kcal)>0))){toast('Bitte die Kalorien prüfen.',true);return true}
    const parts=s.parts.map(p=>p.k!==undefined?{n:p.n,k:p.k}:{n:p.n,a:num(p.a),u:p.u}),n=((s.auto?autoName(s.parts):s.name).trim()||autoName(s.parts)||'Mahlzeit').slice(0,160),sl=slotOf(s);
    const e=parts.length?{n,k:r1(t.k),p:r1(t.p),c:r1(t.c),f:r1(t.f),q:1,parts}:{n,k:num(s.kcal),p:r1(s.p0),c:r1(s.c0),f:r1(s.f0),q:s.q};
    if(!s.id){C.addEat(Object.assign(e,sl?{s:sl}:{}));return true}
    const id=s.id,old=JSON.parse(JSON.stringify((day(d).eat||[]).find(x=>x.id===id)||null));if(!old){closeSheet();render();return true}
    editDay(d,o=>{const x=o.eat.find(y=>y.id===id);if(!x)return;delete x.parts;Object.assign(x,e);if(s.s&&s.s!==old.s){x.s=s.s;x.a=1}});
    closeSheet();render();toastUndo('Eintrag geändert',()=>editDay(d,o=>{o.eat=(o.eat||[]).map(x=>x.id===id?old:x)}));return true;
  }
  return{parse,sum,preview,edit,body,click,input,submit};
})();
