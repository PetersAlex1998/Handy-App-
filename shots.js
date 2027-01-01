'use strict';
/* Messung und Fortschrittsbilder auf der Seite „Gewicht“. Alles persönlich, im Speicher von Fit.core:
   shot:<JJJJMMTT><f|s|b> = ein Bild {d,p,img} (vorne, Seite, hinten). Das Bild selbst liegt im Browser-Speicher und in der privaten
   Tabelle des eigenen Kontos, nie in den gemeinsamen Daten. Gewicht und Maße stehen wie bisher im Tag (day:<Datum>, w und m). */
const Shots=(()=>{
  const C=Fit.core,{num,r1,de,rec,day,edit,editDay,list,dates,F,inp,okBtn}=C;
  const MEAS=[['taille','Taille','cm'],['bauch','Bauch','cm'],['huefte','Hüfte','cm'],['brust','Brust','cm'],['arm','Oberarm','cm'],['bein','Oberschenkel','cm'],['kfa','Körperfett','%']];
  const POSE=[['f','Vorne'],['s','Seite'],['b','Hinten']],PN=Object.fromEntries(POSE);
  const TITLE={body:'Messung',shot:'Fortschritt'};
  const okImg=s=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s||'');
  const key=(d,p)=>'shot:'+d.replace(/-/g,'')+p,has=v=>!v.del&&(okImg(v.img)||v.img==='idb');
  const at=(d,p)=>{const v=rec(key(d,p));return has(v)?v:null};
  const on=d=>POSE.some(([p])=>at(d,p));
  const days=p=>[...new Set(list('shot:').map(([,v])=>v).filter(v=>v.d&&has(v)&&(!p||v.p===p)).map(v=>v.d))].sort();
  const dt=(d,y=1)=>new Date(d+'T00:00').toLocaleDateString('de-DE',Object.assign({day:'numeric',month:'short'},y?{year:'numeric'}:{}));
  const gap=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
  const span=n=>n<14?n+(n===1?' Tag':' Tagen'):n<70?Math.round(n/7)+' Wochen':n<700?Math.round(n/30.4)+' Monaten':de(n/365,1)+' Jahren';
  const sgn=n=>(n>0?'+':n<0?'−':'±')+de(Math.abs(n),1);
  // Wert vom selben Tag, sonst vom nächstgelegenen Tag innerhalb einer Woche
  function near(d,f){let best=null,bg=8;dates().forEach(x=>{const v=num(f(day(x)));if(!(v>0))return;const g=Math.abs(gap(x,d));if(g<bg){bg=g;best=v}});return best}
  const wAt=d=>near(d,o=>o.w),mAt=(d,k)=>near(d,o=>(o.m||{})[k]);
  const pic=(v,l,cls='')=>v&&okImg(v.img)?`<img class="shi ${cls}" src="${v.img}" alt="${l}">`:`<span class="shi none ${cls}">${ic('cam',26,1.6)}</span>`;
  const S=()=>C.sheet();
  let pose='f',A=null,B=null;                                    // gewählte Ansicht und die zwei verglichenen Tage

  /* ---------- Abschnitt auf der Seite „Gewicht“ ---------- */
  function compare(){
    const have=POSE.filter(([p])=>days(p).length);if(!have.length)return'';
    if(!have.some(([p])=>p===pose))pose=have[0][0];
    const l=days(pose),a=l.includes(A)?A:l[0],b=l.includes(B)?B:l[l.length-1],one=l.length<2;
    const side=(d,id,t)=>`<div class="shs">${F('open|shot:'+d,pic(at(d,pose),`${PN[pose]} am ${dt(d)}`),'shb',`aria-label="Bild vom ${dt(d)} groß ansehen"`)}<select id="${id}" aria-label="${t}">${l.map(x=>`<option value="${x}" ${x===d?'selected':''}>${dt(x)}</option>`).join('')}</select><b>${wAt(d)?de(wAt(d),1)+' kg':'ohne Gewicht'}</b></div>`;
    const next=`<div class="shs">${F('open|body',`<span class="shi none">${ic('cam',30,1.6)}<small>Nächstes Bild</small></span>`,'shb')}<p class="hint">In etwa vier Wochen siehst du hier den Vergleich.</p></div>`;
    let sum='';
    if(!one&&a!==b){
      const x=[],wa=wAt(a),wb=wAt(b);if(wa&&wb)x.push(`<b>${sgn(r1(wb-wa))} kg</b>`);
      ['bauch','taille'].forEach(k=>{const p=mAt(a,k),q=mAt(b,k);if(p&&q&&x.length<2)x.push(`${k==='bauch'?'Bauch':'Taille'} <b>${sgn(r1(q-p))} cm</b>`)});
      const n=gap(a,b);sum=`<p class="shd">${x.length?x.join(', '):'Dein Vergleich'} ${n<0?'im Abstand von':'in'} ${span(Math.abs(n))}</p>`;
    }
    return (have.length>1?`<div class="mpick shp">${have.map(([p,n])=>F('shpose|'+p,n,'chip'+(p===pose?' on':''),`aria-pressed="${p===pose}"`)).join('')}</div>`:'')
      +`<div class="sh2">${side(a,'sh-a',one?'Datum':'Vorher')}${one?next:side(b,'sh-b','Nachher')}</div>${sum}`
      +(l.length>2?`<div class="shl">${l.slice().reverse().map(d=>F('open|shot:'+d,pic(at(d,pose),'','mini')+`<small>${dt(d,d.slice(0,4)!==today().slice(0,4))}</small>`,'',`aria-label="Bild vom ${dt(d)}"`)).join('')}</div>`:'');
  }
  function html(){
    const rows=MEAS.map(([k,n,u])=>{const l=dates().filter(d=>num((day(d).m||{})[k])>0).map(d=>num(day(d).m[k]));if(!l.length)return'';const d=r1(l[l.length-1]-l[0]);return `<div class="rrow"><span class="rn">${n}</span><span class="ra">${de(l[l.length-1],1)} ${u}${l.length>1?` (${sgn(d)})`:''}</span></div>`}).join('');
    const c=compare(),all=days(),ago=all.length?gap(all[all.length-1],today()):0;
    return `<div class="sec"><h2>Deine Entwicklung</h2>${ago>=28?`<span class="meta">letztes Bild vor ${span(ago)}</span>`:''}</div><div class="card shc">${c||`<div class="sh0">${ic('cam',30,1.6)}<b>Halte deine Entwicklung fest</b><p>Ein Bild im Monat reicht. Du siehst Fortschritt oft früher im Bild als auf der Waage.</p></div>`}${rows?`<div class="shm">${rows}</div>`:''}${F('open|body',c||rows?'Neue Messung':'Erste Messung','btn main')}</div>`;
  }

  /* ---------- Fenster ---------- */
  function start(s){if(!s.e)s.e={d:s.d||C.date(),v:{},img:{}};return s.e}
  function body(k){
    const s=S();
    if(k==='body'){
      const e=start(s),o=day(e.d),m=o.m||{},v=(id,x)=>e.v[id]!==undefined?e.v[id]:num(x)||'';
      return `<div class="two"><div><div class="lbl">Datum</div><input type="date" id="sh-d" value="${e.d}" max="${today()}" aria-label="Datum der Messung"></div><div>${inp('fm-w','Gewicht (kg)',v('fm-w',o.w))}</div></div>
        <div class="lbl">Bilder</div><div class="sh3">${POSE.map(([p,n])=>{const x=e.img[p]!==undefined?(e.img[p]?{img:e.img[p]}:null):at(e.d,p);return `<div>${F('shpick|'+p,pic(x,n)+`<small>${n}</small>`,'shb',`aria-label="${n}: ${x?'anderes Bild wählen':'Bild hinzufügen'}"`)}${x?F('shrm|'+p,ic('x',15,2.4),'shx',`aria-label="Bild ${n} entfernen"`):''}</div>`}).join('')}</div>
        <input type="file" id="sh-file" accept="image/*" hidden aria-label="Bild auswählen"><p class="hint" style="margin:8px 0 0">Gleicher Ort, gleiches Licht, gleicher Abstand. ${Sync.loggedIn()?'Nur du siehst die Bilder in deinem Konto.':'Die Bilder bleiben auf diesem Handy.'}</p>
        <details class="shf" ${s.mo||Object.keys(m).length?'open':''}><summary>Körpermaße</summary><div class="two fmeas">${MEAS.map(([x,n,u])=>`<div>${inp('fm-'+x,n+' ('+u+')',v('fm-'+x,m[x]))}</div>`).join('')}</div></details>`+okBtn('Speichern');
    }
    if(k==='shot'){
      const l=days(pose);let d=s.d;if(!at(d,pose)){const p=POSE.find(([p])=>at(d,p));if(!p)return'<p class="hint">Dieses Bild gibt es nicht mehr.</p>';pose=p[0];return body(k)}
      const i=l.indexOf(d),w=wAt(d),w0=wAt(l[0]),m=day(d).m||{},ms=MEAS.filter(([x])=>num(m[x])>0).map(([x,n,u])=>`${n} ${de(num(m[x]),1)} ${u}`).join(', '),ps=POSE.filter(([p])=>at(d,p));
      const go=(j,t,c)=>F('shgo|'+(l[j]||''),ic(c,20,2.2),'shn',`aria-label="${t}"${l[j]?'':' disabled'}`);
      return `<div class="shv">${pic(at(d,pose),`${PN[pose]} am ${dt(d)}`,'big')}</div><div class="shnav">${go(i-1,'Früheres Bild','chevL')}<div><b>${dt(d)}</b><small>${w?de(w,1)+' kg'+(i>0&&w0?`, ${sgn(r1(w-w0))} kg seit dem ersten Bild`:''):'ohne Gewicht'}</small></div>${go(i+1,'Späteres Bild','chevR')}</div>
        ${ps.length>1?`<div class="mpick shp">${ps.map(([p,n])=>F('shpose|'+p,n,'chip'+(p===pose?' on':''),`aria-pressed="${p===pose}"`)).join('')}</div>`:''}${ms?`<p class="hint">${ms}</p>`:''}${F('shedit|'+d,'Messung ändern','btn')}`;
    }
    return '';
  }
  const again=f=>{const p=document.querySelector('#sheet .panel'),y=p?p.scrollTop:0,q=document.querySelector('.shf');if(q)S().mo=q.open;f();C.body();if(p)p.scrollTop=y};
  function click(a,v){
    if(a==='open'&&v.startsWith('shot:')){C.open('shot',{d:v.slice(5)});return true}
    const H={
      shpose:()=>{pose=v;if($('sheet').hidden)C.render();else again(()=>{})},
      shgo:()=>{if(v)again(()=>{S().d=v})},
      shedit:()=>C.open('body',{d:v}),
      shpick:()=>{S().p=v;$('sh-file').click()},
      shrm:()=>again(()=>{S().e.img[v]=''})
    };
    if(!H[a])return false;H[a]();return true;
  }
  function submit(k){
    if(k==='shot')return true;if(k!=='body')return false;
    const e=start(S()),d=e.d,ch={};
    if(!/^\d{4}-\d\d-\d\d$/.test(d)||d>today()){toast('Bitte ein Datum bis heute wählen.',true);return true}
    for(const id of Object.keys(e.v)){
      const raw=String(e.v[id]).trim(),n=num(raw),w=id==='fm-w',x=MEAS.find(q=>'fm-'+q[0]===id);
      if(raw&&(w?n<30||n>350:!(n>=1&&n<=(x[2]==='%'?75:300)))){toast(w?'Bitte ein Gewicht zwischen 30 und 350 kg eintragen.':`Bitte ${x[1]} prüfen.`,true);return true}
      ch[w?'w':x[0]]=raw?r1(n):0;
    }
    const ps=Object.keys(e.img).filter(p=>e.img[p]||at(d,p)),gone=ps.filter(p=>!e.img[p]).map(p=>[p,rec(key(d,p)).img]);
    if(Object.keys(ch).length)editDay(d,o=>{const m=Object.assign({},o.m);Object.entries(ch).forEach(([x,n])=>{const t=x==='w'?o:m;if(n)t[x]=n;else delete t[x]});if(Object.keys(m).length)o.m=m;else delete o.m});
    ps.forEach(p=>edit(key(d,p),o=>{o.d=d;o.p=p;o.img=e.img[p];if(e.img[p])delete o.del;else o.del=1}));
    if(ps.some(p=>e.img[p])){if(!e.img[pose])pose=ps.find(p=>e.img[p]);A=B=null}
    closeSheet();C.render();
    if(gone.length)toastUndo(gone.length===1?'Bild entfernt':'Bilder entfernt',()=>gone.forEach(([p,img])=>edit(key(d,p),o=>{o.img=img;delete o.del})));
    else if(ps.length||Object.keys(ch).length)toast('Messung gespeichert',true);
    return true;
  }
  function input(t){if(!/^fm-/.test(t.id))return t.id==='sh-d';start(S()).v[t.id]=t.value;return true}
  async function change(t){
    if(t.id==='sh-a'||t.id==='sh-b'){if(t.id==='sh-a')A=t.value;else B=t.value;C.render();return}
    if(t.id==='sh-d'){if(t.value)again(()=>{start(S()).d=t.value});return}
    if(t.id!=='sh-file')return;const f=t.files&&t.files[0],s=S(),e=s.e,p=s.p;t.value='';if(!f)return;
    try{const img=await coverFromFile(f,1080,.76);if(S().e!==e)return;again(()=>{e.img[p]=img})}catch(x){toast('Das Bild konnte nicht geladen werden.',true)}
  }
  return{TITLE,html,body,click,submit,input,change,on,days};
})();
