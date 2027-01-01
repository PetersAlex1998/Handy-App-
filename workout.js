'use strict';
/* Übungssammlung mit Haltungen und Muskeln. Reine Daten und Bilder, keine Logik der App.
   Eine Haltung besteht nur aus Winkeln in Grad (0 = rechts, 90 = unten, 180 = links, -90 = oben):
   [Rumpf, Oberarm, Unterarm, Oberschenkel, Unterschenkel, 2. Oberschenkel, 2. Unterschenkel, 2. Oberarm, 2. Unterarm]
   Aus den Haltungen sind die 3D-Bilder in img/ex und img/th gerechnet (Werkzeuge in tools/anatomie). c = Krümmung des Rückens, a = fester Punkt (F Fuß, H Hand, P Hüfte). */
const WX_GROUPS=['Beine','Brust','Rücken','Schultern','Arme','Core','Dehnen','Cardio'];
const WX=[
 {id:'squat',n:'Kniebeuge',g:'Beine',m:'r',s:3,v:12,r:60,p:[[-90,0,0,90,90],[-62,0,0,12,112]],t:'Füße schulterbreit. Po nach hinten schieben, Rücken gerade, Knie zeigen über die Zehen. Über die Fersen hochdrücken.'},
 {id:'lunge',n:'Ausfallschritt',g:'Beine',m:'r',s:3,v:10,r:60,p:[[-90,90,90,62,100,115,122],[-90,90,90,8,92,108,176]],t:'Großer Schritt nach vorn, dann senkrecht absenken. Das vordere Knie bleibt über dem Fuß. Wiederholungen je Seite.'},
 {id:'wallsit',n:'Wandsitz',g:'Beine',m:'t',s:3,v:40,r:45,prop:'wand',p:[[-90,60,20,0,90]],t:'Rücken flach an die Wand, Knie im rechten Winkel. Gleichmäßig weiteratmen.'},
 {id:'bridge',n:'Beckenheben',g:'Beine',m:'r',s:3,v:15,r:45,p:[[180,0,0,-55,55],[154,8,0,-20,82]],t:'Auf dem Rücken, Füße aufgestellt. Becken heben, bis Schultern, Hüfte und Knie eine Linie bilden. Oben kurz halten.'},
 {id:'rdl',n:'Rumänisches Kreuzheben',g:'Beine',m:'r',s:3,v:10,r:90,prop:'hantel',p:[[-90,88,88,90,90],[-18,90,90,76,98]],t:'Knie leicht gebeugt, Hüfte weit nach hinten schieben. Rücken gerade halten, Gewicht nah am Bein führen.'},
 {id:'pushup',n:'Liegestütz',g:'Brust',m:'r',s:3,v:10,r:60,p:[[-24,90,90,156,156],[-5,200,48,175,175]],t:'Hände unter den Schultern, Körper bleibt eine gerade Linie. Leichter wird es mit den Knien am Boden.'},
 {id:'bench',n:'Bankdrücken',g:'Brust',m:'r',s:3,v:10,r:90,prop:'bank',p:[[180,50,-90,8,90],[180,-90,-90,8,90]],t:'Schulterblätter zusammen, Füße fest am Boden. Kontrolliert zur Brust senken, dann hochdrücken. Schweres Gewicht nur mit Sicherung.'},
 {id:'row',n:'Rudern vorgebeugt',g:'Rücken',m:'r',s:3,v:10,r:75,prop:'hantel',p:[[-30,90,90,72,104],[-30,172,84,72,104]],t:'Oberkörper nach vorn, Rücken gerade. Ellbogen eng am Körper nach hinten ziehen, Schulterblätter zusammen.'},
 {id:'pullup',n:'Klimmzug',g:'Rücken',m:'r',s:3,v:5,r:90,a:'H',prop:'stange',p:[[-90,-90,-90,95,125],[-84,40,-80,95,125]],t:'Aus dem langen Hang hochziehen, bis das Kinn über der Stange ist. Langsam ablassen. Leichter wird es mit einem Band.'},
 {id:'superman',n:'Superman',g:'Rücken',m:'r',s:3,v:12,r:45,a:'P',p:[[0,0,0,180,180],[-18,-18,-18,193,193]],t:'Bauchlage. Arme, Brust und Beine gleichzeitig leicht anheben, Blick zum Boden. Oben zwei Sekunden halten.'},
 {id:'birddog',n:'Vierfüßler diagonal',g:'Rücken',m:'r',s:3,v:10,r:45,p:[[-18,90,90,90,180,90,180,90,90],[-18,90,90,90,180,176,176,-12,-12]],t:'Im Vierfüßlerstand Arm und gegenüberliegendes Bein strecken. Hüfte bleibt gerade. Seiten abwechseln.'},
 {id:'press',n:'Schulterdrücken',g:'Schultern',m:'r',s:3,v:10,r:75,prop:'hantel',p:[[-90,62,-84,90,90],[-90,-88,-88,90,90]],t:'Bauch fest, nicht ins Hohlkreuz gehen. Gewichte von den Schultern gerade nach oben drücken.'},
 {id:'frontraise',n:'Frontheben',g:'Schultern',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,84,84,90,90],[-90,0,0,90,90]],t:'Leichte Gewichte mit fast gestreckten Armen bis auf Schulterhöhe heben. Ohne Schwung.'},
 {id:'curl',n:'Bizepscurl',g:'Arme',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,92,86,90,90],[-90,92,-62,90,90]],t:'Ellbogen bleiben am Körper. Gewicht anheben und langsam wieder ablassen.'},
 {id:'triceps',n:'Trizepsstrecken über Kopf',g:'Arme',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,-95,130,90,90],[-90,-92,-90,90,90]],t:'Oberarme bleiben neben dem Kopf. Nur die Unterarme bewegen sich.'},
 {id:'plank',n:'Unterarmstütz',g:'Core',m:'t',s:3,v:40,r:45,p:[[-12,90,0,168,168]],t:'Ellbogen unter den Schultern, Bauch und Po fest anspannen. Die Hüfte hängt nicht durch.'},
 {id:'crunch',n:'Crunch',g:'Core',m:'r',s:3,v:15,r:45,a:'P',p:[[180,-15,-15,-55,55],[213,-12,-12,-55,55]],t:'Schulterblätter vom Boden lösen, der untere Rücken bleibt liegen. Nicht am Nacken ziehen.'},
 {id:'deadbug',n:'Käfer (Dead Bug)',g:'Core',m:'r',s:3,v:10,r:45,a:'P',p:[[180,-90,-90,-90,0,-90,0,-90,-90],[180,-90,-90,-90,0,-12,-12,200,200]],t:'Unteren Rücken in den Boden drücken. Gegenüberliegenden Arm und Bein langsam ausstrecken. Seiten abwechseln.'},
 {id:'climber',n:'Bergsteiger',g:'Core',m:'t',s:3,v:30,r:45,a:'H',p:[[-22,90,90,158,158,35,150],[-22,90,90,35,150,158,158]],t:'Aus dem hohen Stütz abwechselnd die Knie zügig zur Brust ziehen. Schultern bleiben über den Händen.'},
 {id:'bbsquat',n:'Kniebeuge mit Langhantel',g:'Beine',m:'r',s:3,v:8,r:120,prop:'lang',p:[[-90,125,-80,90,90],[-60,152,-52,10,112]],t:'Stange auf dem oberen Rücken, Bauch fest. Kontrolliert absenken, Knie folgen den Zehen. Schweres Gewicht nur mit Ablage.'},
 {id:'deadlift',n:'Kreuzheben',g:'Rücken',m:'r',s:3,v:6,r:120,prop:'lang',p:[[-36,91,91,40,112],[-90,86,86,90,90]],t:'Stange dicht am Schienbein, Rücken gerade, Brust raus. Aus den Beinen hochdrücken und die Hüfte nach vorn bringen.'},
 {id:'calfraise',n:'Wadenheben',g:'Beine',m:'r',s:3,v:15,r:45,p:[[-90,88,88,90,90],[-90,88,88,90,90]],t:'Langsam auf die Zehenspitzen, oben kurz halten, langsam absenken. Zum Halten an die Wand fassen.'},
 {id:'donkey',n:'Beinheben im Vierfüßler',g:'Beine',m:'r',s:3,v:12,r:45,p:[[-18,90,90,90,180,90,180],[-18,90,90,90,180,176,268]],t:'Knie gebeugt lassen und die Fußsohle zur Decke schieben. Po anspannen, unteren Rücken ruhig halten. Wiederholungen je Seite.'},
 {id:'dbbench',n:'Kurzhantel-Bankdrücken',g:'Brust',m:'r',s:3,v:10,r:90,prop:'bank',p:[[180,50,-90,8,90],[180,-90,-90,8,90]],t:'Hanteln seitlich der Brust absenken, dann über der Brust zusammenführen. Schulterblätter bleiben auf der Bank.'},
 {id:'fly',n:'Fliegende',g:'Brust',m:'r',s:3,v:12,r:60,prop:'bank',p:[[180,-90,-90,8,90],[180,-90,-90,8,90]],t:'Arme leicht gebeugt weit öffnen, bis die Brust gedehnt ist. Dann wie bei einer Umarmung zusammenführen.'},
 {id:'bbrow',n:'Langhantelrudern',g:'Rücken',m:'r',s:3,v:8,r:90,prop:'lang',p:[[-28,90,90,72,104],[-28,165,92,72,104]],t:'Oberkörper nach vorn, Rücken gerade. Stange zum Bauchnabel ziehen und langsam ablassen.'},
 {id:'chinup',n:'Klimmzug im Untergriff',g:'Rücken',m:'r',s:3,v:5,r:90,a:'H',prop:'stange',p:[[-90,-90,-90,95,125],[-84,30,-86,95,125]],t:'Handflächen zeigen zu dir, Hände schulterbreit. Brust zur Stange ziehen, langsam ablassen.'},
 {id:'lateral',n:'Seitheben',g:'Schultern',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,90,90,90,90],[-90,80,80,90,90]],t:'Leichte Gewichte seitlich bis auf Schulterhöhe heben, Ellbogen leicht gebeugt. Ohne Schwung arbeiten.'},
 {id:'revfly',n:'Seitheben vorgebeugt',g:'Schultern',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-18,90,90,74,104],[-18,92,92,74,104]],t:'Oberkörper fast waagerecht, Rücken gerade. Arme seitlich öffnen und die Schulterblätter zusammenziehen.'},
 {id:'shrug',n:'Schulterheben',g:'Schultern',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,90,90,90,90],[-90,90,90,90,90]],t:'Schultern gerade nach oben zu den Ohren ziehen, kurz halten, langsam senken. Nicht kreisen.'},
 {id:'hammer',n:'Hammercurl',g:'Arme',m:'r',s:3,v:12,r:60,prop:'hantel',p:[[-90,92,86,90,90],[-90,92,-62,90,90]],t:'Daumen zeigen nach oben. Ellbogen bleiben am Körper, langsam ablassen.'},
 {id:'skull',n:'Stirndrücken',g:'Arme',m:'r',s:3,v:10,r:75,prop:'bank',p:[[180,-98,-215,8,90],[180,-93,-93,8,90]],t:'Oberarme bleiben senkrecht, nur die Ellbogen bewegen sich. Stange langsam Richtung Stirn senken.'},
 {id:'kickback',n:'Trizeps-Kickback',g:'Arme',m:'r',s:3,v:12,r:45,prop:'hantel',p:[[-18,176,95,74,104],[-18,176,172,74,104]],t:'Oberarm eng am Körper und waagerecht. Unterarm nach hinten strecken, oben kurz halten.'},
 {id:'legraise',n:'Beinheben liegend',g:'Core',m:'r',s:3,v:12,r:45,a:'P',p:[[180,8,4,-6,-6],[180,8,4,-84,-82]],t:'Unterer Rücken bleibt am Boden. Beine fast gestreckt heben und langsam senken, ohne abzulegen.'},
 {id:'forward',n:'Vorbeuge im Stehen',g:'Dehnen',m:'t',s:2,v:40,r:15,p:[[-90,90,90,90,90],[48,95,150,90,90]],t:'Aus der Hüfte nach vorn beugen, Knie dürfen weich sein. Kopf und Arme locker hängen lassen.'},
 {id:'dog',n:'Herabschauender Hund',g:'Dehnen',m:'t',s:2,v:40,r:15,p:[[39,39,39,108,108]],t:'Hüfte nach oben schieben, Rücken lang. Fersen sinken Richtung Boden, Knie dürfen gebeugt bleiben.'},
 {id:'child',n:'Kindhaltung',g:'Dehnen',m:'t',s:2,v:45,r:10,p:[[8,2,0,16,180]],t:'Po zu den Fersen, Arme lang nach vorn, Stirn ablegen. Tief in den Rücken atmen.'},
 {id:'cat',n:'Katze und Kuh',g:'Dehnen',m:'r',s:2,v:10,r:15,c:[-8,7],p:[[-18,90,90,90,180],[-18,90,90,90,180]],t:'Im Vierfüßlerstand abwechselnd Rücken rund machen und sanft durchhängen lassen. Im Atemrhythmus.'},
 {id:'cobra',n:'Kobra',g:'Dehnen',m:'t',s:2,v:30,r:15,a:'F',p:[[0,140,30,180,180],[-42,128,42,180,180]],t:'Bauchlage, Hände neben der Brust. Oberkörper sanft anheben, Schultern weg von den Ohren. Nicht in den Schmerz gehen.'},
 {id:'hipflexor',n:'Hüftbeuger dehnen',g:'Dehnen',m:'t',s:2,v:40,r:10,p:[[-90,62,20,0,90,96,180],[-90,62,20,-5,102,120,180]],t:'Hinteres Knie am Boden, Becken nach vorn schieben, Oberkörper aufrecht. Satz 1 links, Satz 2 rechts.'},
 {id:'quad',n:'Oberschenkel vorn dehnen',g:'Dehnen',m:'t',s:2,v:30,r:10,p:[[-90,102,97,90,90,95,-100]],t:'Ferse zum Po ziehen, Knie bleiben nebeneinander. Bei Bedarf festhalten. Satz 1 links, Satz 2 rechts.'},
 {id:'seatfold',n:'Vorbeuge im Sitzen',g:'Dehnen',m:'t',s:2,v:40,r:15,a:'P',p:[[-90,40,10,0,0],[-38,32,8,0,0]],t:'Beine gestreckt, aus der Hüfte nach vorn beugen. Rücken lang lassen, nur bis zur leichten Spannung.'},
 {id:'kneechest',n:'Knie zur Brust',g:'Dehnen',m:'t',s:2,v:30,r:10,a:'P',p:[[180,-25,-10,0,0,-118,10]],t:'Rückenlage. Ein Knie zur Brust ziehen, das andere Bein bleibt lang. Satz 1 links, Satz 2 rechts.'},
 {id:'calf',n:'Wade dehnen',g:'Dehnen',m:'t',s:2,v:30,r:10,prop:'wandr',p:[[-72,-5,-5,58,104,112,112]],t:'Hände an die Wand, hinteres Bein gestreckt, Ferse bleibt am Boden. Satz 1 links, Satz 2 rechts.'},
 {id:'run',n:'Laufen',g:'Cardio',m:'t',s:1,v:1200,r:0,a:'P',p:[[-80,125,20,35,112,122,185,50,-35],[-80,50,-35,122,185,35,112,125,20]],t:'Locker loslaufen. Du solltest dich noch unterhalten können.'},
 {id:'walk',n:'Zügig gehen',g:'Cardio',m:'t',s:1,v:1800,r:0,a:'P',p:[[-88,112,88,70,82,108,122,70,50],[-88,70,50,108,122,70,82,112,88]],t:'Aufrecht und zügig, Arme schwingen mit.'},
 {id:'bike',n:'Radfahren',g:'Cardio',m:'t',s:1,v:1800,r:0,t:'Sattel so einstellen, dass das Knie unten fast gestreckt ist. Gleichmäßig treten, Schultern locker. Draußen oder auf dem Ergometer.'},
 {id:'rower',n:'Rudern',g:'Cardio',m:'t',s:1,v:1200,r:0,t:'Reihenfolge beim Ziehen: Beine, Rücken, Arme. Beim Vorrollen umgekehrt. Rücken gerade, Griff zu den unteren Rippen.'},
 {id:'swim',n:'Schwimmen',g:'Cardio',m:'t',s:1,v:1800,r:0,t:'Lang im Wasser liegen, ruhig ausatmen. Kraul, Brust oder Rücken, ganz wie du magst.'},
 {id:'cross',n:'Crosstrainer',g:'Cardio',m:'t',s:1,v:1500,r:0,t:'Aufrecht stehen, Fersen möglichst aufsetzen, Arme aktiv mitnehmen. Nicht auf die Griffe stützen.'}
];
const WX_MAP=new Map(WX.map(e=>[e.id,e]));
/* Muskeln je Übung: Hauptmuskeln|helfende Muskeln. Die Bilder in img/ sind aus demselben 3D-Modell gerechnet (siehe img/LIZENZ.md). */
const WX_MU={chest:'Brust',lats:'Breiter Rücken',traps:'Nacken',rhomb:'Oberer Rücken',lower:'Unterer Rücken',fdelt:'Vordere Schulter',sdelt:'Seitliche Schulter',rdelt:'Hintere Schulter',biceps:'Bizeps',triceps:'Trizeps',fore:'Unterarme',abs:'Gerader Bauch',obl:'Seitlicher Bauch',hipf:'Hüftbeuger',glute:'Gesäß',quads:'Vorderer Oberschenkel',hams:'Hinterer Oberschenkel',add:'Innerer Oberschenkel',calf:'Waden',shin:'Schienbein'};
const WX_HI={
 rower:'lats quads rhomb|glute hams lower biceps',
 bike:'quads glute|hams calf',
 swim:'lats sdelt rdelt|triceps chest abs glute',
 cross:'quads glute|hams calf lats chest',
 squat:'quads glute|hams add lower',
 lunge:'quads glute|hams calf',
 wallsit:'quads|glute',
 bridge:'glute hams|lower',
 rdl:'hams glute|lower',
 pushup:'chest|triceps fdelt abs',
 bench:'chest|triceps fdelt',
 row:'lats rhomb|traps rdelt biceps',
 pullup:'lats|biceps rhomb traps',
 superman:'lower glute|rdelt hams',
 birddog:'lower glute|abs sdelt',
 press:'sdelt fdelt|triceps traps',
 frontraise:'fdelt|sdelt chest',
 curl:'biceps|fore',
 triceps:'triceps|',
 plank:'abs obl|glute fdelt',
 crunch:'abs|obl',
 deadbug:'abs|hipf obl',
 climber:'abs hipf|fdelt quads',
 bbsquat:'quads glute|hams add lower',
 deadlift:'glute hams lower|quads traps fore',
 calfraise:'calf|',
 donkey:'glute|hams',
 dbbench:'chest|triceps fdelt',
 fly:'chest|fdelt biceps',
 bbrow:'lats rhomb|traps rdelt biceps',
 chinup:'lats biceps|rhomb',
 lateral:'sdelt|fdelt traps',
 revfly:'rdelt rhomb|traps',
 shrug:'traps|fore',
 hammer:'biceps fore|',
 skull:'triceps|',
 kickback:'triceps|rdelt',
 legraise:'abs hipf|obl',
 forward:'hams|lower calf',
 dog:'hams calf|lats fdelt',
 child:'lats|lower glute',
 cat:'lower|abs traps',
 cobra:'abs|hipf chest',
 hipflexor:'hipf|quads',
 quad:'quads|hipf',
 seatfold:'hams|lower calf',
 kneechest:'glute|lower hams',
 calf:'calf|hams',
 run:'quads hams calf|glute',
 walk:'quads calf|hams glute'
};
const WX_GM={Beine:'quads hams|glute calf',Brust:'chest|fdelt triceps','Rücken':'lats rhomb|traps lower',Schultern:'sdelt fdelt|rdelt traps',Arme:'biceps triceps|fore',Core:'abs obl|'};      // eigene Übungen: nach Bereich
const wxMus=e=>(WX_HI[e.id]||WX_GM[e.g]||'|').split('|').map(x=>x.split(' ').filter(Boolean));
const WX_FIL=['Brust','Rücken','Beine','Gesäß','Schultern','Arme','Core','Dehnen','Cardio'];
const wxIn=(e,g)=>!g||e.g===g||(g==='Gesäß'&&wxMus(e)[0].includes('glute'));
/* Körper von vorn und hinten, Muskeln je nach Stärke (0 bis 1) eingefärbt */
const WX_V={f:'hipf add hams calf shin quads obl abs lats traps chest fdelt sdelt triceps biceps fore',b:'lower add shin quads calf hams obl lats glute rhomb traps rdelt sdelt triceps fore'};
function wxBody(l,cls='',only=''){
  const nm=Object.keys(l).filter(k=>l[k]>0).sort((a,b)=>l[b]-l[a]).map(k=>WX_MU[k]);
  const see=v=>WX_V[v].split(' ').reduce((s,k)=>s+(l[k]||0),0),vs=only==='1'?[see('b')>see('f')?'b':'f']:['f','b'];
  return `<div class="bmap ${cls}" role="img" aria-label="Markierte Muskeln: ${nm.join(', ')||'keine'}">${vs.map(v=>`<span><img src="img/body/${v}.webp" alt="">${WX_V[v].split(' ').filter(k=>l[k]>0).map(k=>`<img src="img/body/${v}-${k}.webp" alt="" style="opacity:${Math.round(Math.min(1,l[k])*100)/100}">`).join('')}</span>`).join('')}</div>`;
}
const wxLev=(l)=>{const o={};l.forEach(e=>{const[a,b]=wxMus(e);a.forEach(k=>o[k]=1);b.forEach(k=>o[k]=Math.max(o[k]||0,.42))});return o};
