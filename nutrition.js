'use strict';
/* Nährwerte: Richtwerte je 100 g (bei Getränken je 100 ml) und Umrechnung von Stück, Löffel, Bund usw. in Gramm.
   Zeile: Name~Alias1,Alias2|kcal|Eiweiß|Kohlenhydrate|Fett|Einheit=Gramm,…
   Ein * am Ende heißt: ohne Mengenangabe vernachlässigbar (Gewürze, Salz, Kräuter, Wasser).
   Bei Dosen und Gläsern zählt das Abtropfgewicht. Diese Datei greift beim Laden nicht auf app.js zu. */
const NUT_DATA=`Tomate~Tomaten,Fleischtomate,Fleischtomaten,Strauchtomate|18|0.9|3.5|0.2|Stk=100,Scheibe=20
Kirschtomaten~Cherrytomaten,Cocktailtomaten,Kirschtomate,Datteltomaten|20|0.9|3.7|0.2|Stk=12
Gurke~Gurken,Salatgurke,Salatgurken,Minigurke|14|0.7|2.2|0.1|Stk=400
Paprika~Paprikaschote,Paprikaschoten,Spitzpaprika|30|1|5.5|0.3|Stk=160
Gegrillte Paprikaschoten~Geröstete Paprika,Eingelegte Paprika|45|1|6|1.5|Glas=250
Zucchini~Zucchinis|19|1.4|2.3|0.3|Stk=250
Aubergine~Auberginen|24|1.1|3.5|0.2|Stk=300
Karotte~Karotten,Möhre,Möhren,Mohrrübe,Mohrrüben|39|0.9|7|0.2|Stk=80,Bund=500
Kartoffel~Kartoffeln,Speisekartoffeln,Drillinge|76|2|16|0.1|Stk=120
Süßkartoffel~Süßkartoffeln|86|1.6|18|0.1|Stk=250
Zwiebel~Zwiebeln,Speisezwiebel,Gemüsezwiebel|38|1.1|7.5|0.1|Stk=90
Schalotte~Schalotten|60|2|12|0.1|Stk=30
Röstzwiebeln|590|6|40|44|EL=6,Pck=150
Knoblauch~Knoblauchzehe,Knoblauchzehen|140|6|28|0.4|Zehe=4,Stk=40,TL=5
Knoblauchpaste|125|5|25|0.4|TL=5
Frühlingszwiebel~Frühlingszwiebeln,Lauchzwiebel,Lauchzwiebeln|32|1.8|5|0.2|Stk=20,Bund=120
Lauch~Porree|31|1.5|5|0.3|Stk=200
Brokkoli~Broccoli,Brokkolini,Bimi|34|3|3.5|0.4|Stk=400
Blumenkohl~Blumenkohlröschen|25|2|3|0.3|Stk=700
Rosenkohl|43|3.5|5.5|0.3|
Grünkohl|45|4|3.5|0.9|Bund=200
Spinat~Blattspinat,Babyspinat,TK-Spinat,Tiefkühlspinat|23|2.7|1.4|0.4|Pck=400
Rahmspinat|60|3|3.5|3.6|Pck=450
Mangold|22|2|2.5|0.2|Bund=400
Pak Choi~Pak Choy|14|1.4|1.4|0.2|Stk=200
Salat~Kopfsalat,Eisbergsalat,Römersalat,Blattsalat,Radicchio,Salatmischung,Salatherzen|15|1.2|2|0.2|Stk=300,Pck=150
Feldsalat|18|1.8|1|0.4|Pck=100
Rucola~Rauke,Brunnenkresse|24|2.5|2|0.6|Bund=50,Pck=100
Champignons~Champignon,Pilze,Pilz,Shimeji-Pilze,Kräuterseitlinge,Shiitake,Pfifferlinge,Austernpilze|22|3|1.2|0.3|Stk=20
Portobello~Portobello-Pilz,Portobello-Pilze,Portobellopilz|22|2.2|2.5|0.3|Stk=80
Getrocknete Steinpilze~Getrocknete Pilze|280|25|25|3|EL=4
Fenchel~Fenchelknolle|31|1.2|5|0.2|Stk=250
Staudensellerie~Stangensellerie|16|0.7|2.2|0.2|Stk=40,Bund=400
Sellerie~Knollensellerie|34|1.5|4|0.3|Stk=600
Suppengrün~Suppengemüse|33|1.3|5|0.3|Bund=400
Kürbis~Hokkaido,Hokkaidokürbis,Butternut,Butternutkürbis|45|1.2|8.5|0.2|Stk=900
Rote Bete~Rote Beete,Rote Rüben|43|1.6|8.5|0.1|Stk=130,Pck=500
Kohlrabi|27|1.8|4|0.1|Stk=250
Rotkohl~Blaukraut|29|1.4|5|0.2|Stk=1200,Glas=650
Weißkohl~Weisskohl,Weißkraut,Spitzkohl,Chinakohl,Wirsing,Kohl|25|1.3|4.3|0.1|Stk=1200
Coleslaw~Coleslaw-Mix|30|1.3|5|0.2|Pck=200
Spargel~Grüner Spargel|20|2|2|0.2|Stk=60
Erbsen~TK-Erbsen,Tiefkühlerbsen|81|5.5|11|0.6|Dose=280,Pck=450
Zuckerschoten~Zuckererbsen|42|2.8|6|0.2|
Edamame|121|11|7|5|
Grüne Bohnen~Brechbohnen,Buschbohnen|31|1.9|4.5|0.2|Dose=220
Radieschen|16|0.8|2.2|0.1|Stk=10,Bund=150
Ingwer|70|1.5|12|0.7|Stk=20,EL=8,TL=3*
Ingwerpaste|65|1.4|11|0.7|TL=5
Zitronengras|99|1.8|22|0.5|Stk=15*
Chili~Chilischote,Chilischoten,Peperoni,Jalapeño,Jalapeños|35|1.8|6|0.4|Stk=10*
Getrocknete Chilis~Getrocknete rote Chilis,Ancho-Chilischote,Getrocknete Chilischoten|300|11|45|7|Stk=4*
TK-Gemüse~Tiefkühlgemüse,Gemüsemischung,Ofengemüse|45|2.5|6|0.5|Pck=600
Jackfruit|35|1|4|0.3|Dose=225
Petersilie|36|3|4|0.8|Bund=30,EL=4,Stk=1*
Basilikum~Basilikumblätter|25|3|2|0.6|Bund=25,EL=3,Stk=0.5*
Schnittlauch|30|3.3|2.5|0.7|Bund=25,EL=4*
Dill|43|3.5|5|1.1|Bund=25,EL=3*
Koriander~Korianderblätter,Koriandergrün,Korianderstängel,Korianderzweige|30|2.2|2|0.6|Bund=30,EL=4,Stk=1*
Minze~Pfefferminze,Minzeblätter|45|3.7|5|0.9|Bund=25,EL=3,Stk=0.3*
Kräuter~Thymian,Rosmarin,Salbei,Estragon,Majoran,Oregano,Kerbel,Zitronenthymian,Italienische Kräuter,Kräuter der Provence|80|4|10|2|Bund=20,EL=3,TL=1,Stk=1*
Zitrone~Zitronen|29|0.8|4|0.3|Stk=80
Limette~Limetten,Zitronenspalten,Limettenspalten|30|0.6|4|0.2|Stk=60*
Zitronensaft~Limettensaft|24|0.4|4|0.2|*
Eingelegte Zitrone~Salzzitrone|30|0.8|4|0.3|Stk=60
Orange~Orangen,Apfelsine,Apfelsinen,Mandarine,Clementine|47|0.9|9.5|0.1|Stk=160
Grapefruit~Pomelo|38|0.7|8|0.1|Stk=300
Apfel~Äpfel|52|0.3|12|0.2|Stk=150
Birne~Birnen|57|0.4|13|0.1|Stk=160
Banane~Bananen|89|1.1|20|0.3|Stk=120
Erdbeeren~Erdbeere|32|0.7|5.7|0.3|Stk=15
Himbeeren~Himbeere,Brombeeren|40|1.2|5.5|0.6|
Blaubeeren~Heidelbeeren,Johannisbeeren|50|0.7|10|0.4|
TK-Beeren~Tiefkühlbeeren,Beeren,Beerenmischung|45|1|8|0.4|Pck=300
Kirschen~TK-Kirschen,Sauerkirschen|58|1|12|0.3|Glas=350
Weintrauben~Trauben|69|0.7|16|0.2|
Mango|62|0.7|13.5|0.4|Stk=250
Papaya|43|0.5|9|0.2|Stk=300
Papayapaste|43|0.5|9|0.2|TL=5
Ananas|52|0.5|12|0.1|Stk=900,Dose=340,Scheibe=60
Avocado~Avocados|160|2|2|15|Stk=150
Kiwi~Kiwis|61|1.1|11|0.5|Stk=75
Pfirsich~Pfirsiche,Nektarine,Nektarinen,Aprikosen|40|0.9|8.5|0.2|Stk=130
Pflaumen~Pflaume,Zwetschgen|47|0.6|10|0.2|Stk=35
Melone~Wassermelone,Honigmelone|32|0.6|7|0.1|Stk=2500
Granatapfel~Granatapfelkerne|78|1.5|15|1.1|Stk=150,EL=12
Rhabarber|15|0.8|2|0.2|
Feigen~Feige|70|0.8|16|0.3|Stk=45
Rosinen~Sultaninen,Cranberries,Getrocknete Cranberries|305|2.5|72|0.8|EL=12,TL=4
Datteln~Medjool-Datteln|280|2.2|66|0.3|Stk=15
Getrocknete Aprikosen|240|3.4|53|0.5|Stk=8
Milch~Vollmilch,Frischmilch|65|3.4|4.8|3.6|Glas=200
Fettarme Milch|47|3.4|4.9|1.5|Glas=200
Sahne~Schlagsahne,Schlagrahm|300|2.3|3.2|31|Becher=200,Pck=200
Kochsahne~Kochsahne (leicht),Cuisine|160|2.8|4|15|Becher=200,Pck=200
Schmand|240|2.6|3.5|24|Becher=200,EL=20
Saure Sahne~Sauerrahm|117|3|3.6|10|Becher=200,EL=20
Crème fraîche~Creme fraiche,Crème fraiche,Crème double|300|2.3|2.6|31|Becher=200,EL=20
Joghurt~Naturjoghurt,Jogurt|65|3.7|4.6|3.6|Becher=150,EL=20
Griechischer Joghurt~Sahnejoghurt|125|4.5|4|10|Becher=150,EL=20
Skyr|63|11|4|0.2|Becher=150,EL=20
Quark~Magerquark,Speisequark|67|12|4|0.2|Becher=250,Pck=500,EL=25
Frischkäse~Doppelrahmfrischkäse,Doppelrahm-Frischkäse|255|6|3.5|24|Pck=200,EL=20,TL=8
Hüttenkäse~Körniger Frischkäse|98|12|3|4|Becher=200,EL=20
Butter|741|0.7|0.6|82|EL=14,TL=5,Stk=250
Butterschmalz~Ghee,Schmalz|890|0.2|0|99|EL=13,TL=4.5
Margarine|710|0.2|0.4|80|EL=14,TL=5
Eier~Ei,Hühnerei,Hühnereier|145|12.5|0.7|10.3|Stk=55
Eigelb|340|16|0.6|31|Stk=19
Eiweiß~Eiklar|49|11|0.7|0.2|Stk=33
Mozzarella~Mini-Mozzarella|255|18|1|20|Stk=125,Pck=125,Scheibe=20
Burrata|280|14|1.5|24|Stk=125
Parmesan~Grana Padano,Pecorino,Hartkäse|400|33|0.5|30|EL=8,TL=3
Käse~Gouda,Edamer,Emmentaler,Bergkäse,Gruyère,Scheibenkäse,Reibekäse,Geriebener Käse,Butterkäse,Tilsiter,Raclettekäse|365|26|0.5|29|Scheibe=25,Stk=25,Pck=200,EL=8
Cheddar|400|25|0.5|33|Scheibe=25,Stk=25,EL=8
Schmelzkäse~Schmelzkäse-Scheiben,Schmelzkäsescheiben|290|16|7|22|Scheibe=20,Stk=20,EL=20
Feta~Schafskäse,Hirtenkäse|270|16|1|22|Pck=200,Stk=200
Ziegenkäse~Ziegenfrischkäse|290|18|1|24|Stk=100,Pck=150
Camembert~Brie|300|20|0.5|24|Stk=250
Gorgonzola~Blauschimmelkäse|355|20|0.5|30|
Halloumi~Grillkäse|320|22|2|25|Pck=200,Scheibe=30,Stk=200
Paneer|300|19|3|24|Pck=225
Mascarpone|400|4.5|4|41|Becher=250,EL=25
Ricotta|160|9|3.5|12|Becher=250,EL=25
Buttermilch|37|3.3|4|0.5|
Kondensmilch|135|6.5|10|7.5|EL=15,Dose=340
Hafermilch~Haferdrink|45|0.8|7|1.4|
Sojamilch~Sojadrink|40|3.3|2.5|1.8|
Mandelmilch~Mandeldrink|20|0.5|2|1.1|
Proteinpulver~Whey,Eiweißpulver|380|78|7|5|EL=10,Stk=30
Hackfleisch~Hack,Gehacktes,Gemischtes Hackfleisch,Hackfleisch gemischt|240|18.5|0.2|18|
Rinderhackfleisch~Rinderhack|215|20|0|15|
Lammhackfleisch|260|17.5|0|21|
Mageres Lammhackfleisch|180|20|0|11|
Hähnchenbrust~Hühnerbrust,Hähnchenbrustfilet,Hähnchenbrustfilets,Hühnchenbrust,Hähncheninnenbrustfilet,Hähnchengeschnetzeltes,Hähnchenfilet,Hähnchenfleisch|108|23|0|1.6|Stk=160
Hähnchenschenkel~Hühnerschenkel,Hähnchenkeule,Hähnchenoberschenkel,Hähnchenkeulen|175|18.5|0|11|Stk=180
Hähnchenschenkel ohne Haut~Hähnchenschenkel ohne Knochen und Haut|125|19.5|0|5|Stk=110
Hähnchen~Brathähnchen,Huhn,Suppenhuhn,Hühnerfleisch|180|19|0|11.5|Stk=850
Hähnchenflügel~Chicken Wings|205|18|0|15|Stk=50
Putenbrust~Putenfleisch,Putenschnitzel,Pute|108|24|0|1|Stk=150,Scheibe=20
Ente~Entenbrust|210|18|0|15|Stk=300
Schweinefilet|108|22|0|2|Stk=450
Schweinefleisch~Schwein,Schweinegulasch,Schweinebraten|160|20|0|9|
Schweinebauch|330|16|0|29|Scheibe=100
Schnitzel~Schweineschnitzel|115|22|0|3|Stk=150
Kalbsschnitzel~Kalbfleisch|108|21.5|0|2.2|Stk=140
Kotelett~Nackensteak,Schweinenacken|195|19|0|13|Stk=180
Bratwurst~Würstchen,Wurst,Wiener Würstchen,Wiener,Grillwurst|280|13|1|25|Stk=80
Speck~Frühstücksspeck,Speckwürfel,Bacon,Räucherspeck|330|15|0.7|30|Scheibe=12,Stk=12,Pck=125
Schinken~Kochschinken,Rohschinken,Serranoschinken,Parmaschinken|145|21|1|6.5|Scheibe=20,Pck=100
Salami|390|20|1|34|Scheibe=8,Stk=8,Pck=100
Chorizo|430|22|2|37|Stk=100
Aufschnitt~Fleischwurst,Mortadella|230|15|1|18|Pck=150,Scheibe=15
Leberkäse~Fleischkäse|290|12.5|1.5|26|Scheibe=120
Lachs~Lachsfilet|205|20|0|13.5|Stk=125
Räucherlachs|180|22|0.5|10|Scheibe=25,Pck=100
Garnelen~Shrimps,Scampi,Garnele|85|19|0.5|0.8|Stk=12
Forelle~Forellenfilet|115|20|0|3.7|Stk=250
Kabeljau~Dorsch,Seelachs,Fischfilet,Weißes Fischfilet,Seezunge,Scholle,Zander,Rotbarsch|82|18|0|0.8|Stk=150
Fischstäbchen|200|12.5|18|8.5|Stk=30,Pck=450
Sardellenfilets~Sardellen,Anchovis|190|25|0|10|Stk=4,Glas=50
Thunfisch|115|26|0|1|Dose=140,Stk=150
Matjes~Hering|230|16|0|18|Stk=80
Rindfleisch~Gulasch,Rindergulasch,Rinderbraten,Suppenfleisch|150|21|0|7.5|
Rinderrouladen~Rinderroulade,Rouladen|130|22|0|4.5|Stk=160
Steak~Rindersteak,Roastbeef,Roastbeef-Steaks,Rumpsteak,Hüftsteak|145|22|0|6|Stk=220
Rinderfilet|121|21|0|4|Stk=180
Lammfleisch~Lammkeule,Lammkeulensteaks,Lammlachse|170|20|0|10|Stk=150
Lammkoteletts|250|18|0|20|Stk=80
Knochen~Lammknochen,Suppenknochen,Rinderknochen|0|0|0|0|Stk=300
Tofu~Räuchertofu|130|14|1.5|7.5|Pck=200
Tempeh|190|19|8|11|
Falafel|280|9|28|14|Stk=20
Veggie-Hack~Vegetarisches Hack,Sojagranulat|150|18|6|5|Pck=200
Brot~Vollkornbrot,Bauernbrot,Mischbrot,Roggenbrot,Graubrot|225|7.5|43|1.5|Scheibe=50
Weißbrot~Ciabatta,Sauerteigbrot,Landbrot|255|8.5|50|1.8|Scheibe=40,Stk=300
Brötchen~Semmeln,Semmel,Weckle,Pav,Weiche weiße Brötchen|270|9|53|2|Stk=60
Toastbrot~Toast,Toastie|265|8|48|4|Scheibe=28,Pck=500
Wraps~Tortilla,Tortillas,Tortillawraps,Weizentortillas,Weizentortilla|310|8|51|7.5|Stk=62,Pck=370
Baguette|265|8.8|54|1.4|Stk=250,Scheibe=20
Fladenbrot~Mini-Fladenbrot,Pide|260|8.5|50|2|Stk=400
Pita~Pitabrot,Pitabrötchen|265|9|52|1.5|Stk=75
Naan~Naanbrot|300|9|49|7|Stk=100
Chapatis~Chapati,Roti|280|8.5|48|5|Stk=45
Pizzateig|265|7|46|5|Pck=400
Blätterteig~Frühlingsrollenteig|380|5.5|34|24|Pck=275
Burgerbrötchen~Hamburgerbrötchen,Burger Buns,Brioche-Brötchen|290|9|49|5.5|Stk=60,Pck=300
Croissant~Croissants|410|8|43|23|Stk=60
Knäckebrot|340|10|64|2|Scheibe=11,Stk=11,Pck=250
Brezel~Laugenbrezel|290|8.5|55|3.5|Stk=85
Tacoschalen~Taco Shells|480|7|58|23|Stk=12,Pck=135
Nudeln~Pasta,Teigwaren,Spaghetti,Penne,Fusilli,Farfalle,Rigatoni,Lasagneplatten,Lasagne,Fettuccine,Tagliatelle,Linguine,Makkaroni,Orzo,Bandnudeln,Conchiglie|355|12.5|71|1.6|Pck=500
Eiernudeln~Mie-Nudeln,Ramennudeln,Spätzle|360|13|69|3|Pck=250
Reisnudeln~Glasnudeln|355|6.5|80|0.6|Pck=250
Tortellini~Ravioli,Tortelli,Maxi-Tortelli|255|10|37|7|Pck=250
Gnocchi|165|4|35|0.5|Pck=500
Maultaschen|205|8.5|24|8|Stk=60,Pck=360
Reis~Langkornreis,Basmatireis,Jasminreis,Risottoreis,Arborio,Milchreis,Sushireis,Wildreis|350|7|78|0.7|EL=14,Pck=500
Puffreis~Mamra|385|6.5|86|0.6|EL=2
Couscous|360|12|71|1.5|EL=12
Bulgur~Weizenschrot|350|11.5|70|1.5|EL=12
Quinoa|368|14|60|6|EL=12
Perlgraupen~Graupen|345|10|71|1.4|EL=12
Hirse|360|11|69|4|EL=12
Haferflocken|370|13.5|59|7|EL=8
Müsli|370|10|62|7|EL=12
Cornflakes|378|7.5|84|0.9|EL=4
Mehl~Weizenmehl,Maida,Maida-Mehl,Dinkelmehl|343|10|72|1|EL=10,TL=3.5*
Vollkornmehl~Atta,Weizenvollkornmehl|330|12|61|2|EL=10,TL=3.5*
Kichererbsenmehl~Besan|355|21|50|6|EL=8,TL=3
Zucker~Haushaltszucker,Puderzucker,Staubzucker,Brauner Zucker,Rohrzucker,Demerara-Zucker,Jaggery,Palmzucker,Kokosblütenzucker|400|0|100|0|EL=12,TL=4,Prise=0.5*
Vanillezucker|395|0|98|0|Pck=8,TL=4
Backpulver~Natron|100|0|25|0|Pck=16,TL=3*
Trockenhefe|325|40|20|6|Pck=7,TL=3
Hefe~Frischhefe|105|12|7|1.5|Stk=42,Pck=7
Speisestärke~Stärke,Maisstärke|350|0.4|86|0.1|EL=9,TL=3
Grieß~Weichweizengrieß,Hartweizengrieß,Polenta,Maisgrieß|350|10|71|1.2|EL=11
Semmelbrösel~Paniermehl,Panko,Pankomehl,Weißbrotbrösel,Croutons|360|11|72|2.5|EL=8
Linsen~Rote Linsen,Berglinsen,Tellerlinsen,Puy-Linsen,Belugalinsen|335|24|50|1.5|EL=12,Dose=265
Urid-Dal~Schwarze Urid-Dal,Dal,Mungbohnen,Chana Dal|335|24|50|1.5|EL=12
Honig~Agavendicksaft|305|0.4|75|0|EL=20,TL=7
Ahornsirup|265|0|67|0|EL=20,TL=7
Zuckerrübensirup~Sirup,Melasse|290|1|69|0|EL=20,TL=7
Granatapfelsirup|280|0.3|68|0.1|EL=18,TL=6
Marmelade~Konfitüre,Gelee,Tomaten-Chilli-Marmelade|250|0.4|60|0.1|EL=20,TL=8,Glas=340
Nuss-Nougat-Creme~Nutella|540|6|57|31|EL=20,TL=10,Glas=400
Kakaopulver~Kakao,Backkakao|350|20|11|21|EL=7,TL=3
Schokolade~Vollmilchschokolade,Kuvertüre,Schokotropfen|535|7|57|31|Stk=100,EL=12
Zartbitterschokolade~Bitterschokolade,Dunkle Schokolade|560|8|41|38|Stk=100
Gelatine|340|84|0|0.1|Pck=9,Stk=2
Puddingpulver~Vanillepudding,Vanillepuddingpulver|350|0.5|86|0.2|Pck=37
Kokosraspeln~Kokosflocken|640|6|7|63|EL=6
Sesam~Sesamsamen,Schwarzer Sesam|590|19|10|50|EL=9,TL=3
Mohn~Mohnsamen|520|20|12|42|EL=9,TL=3
Leinsamen|490|23|3|37|EL=10,TL=4
Chiasamen~Chia|445|20|5|31|EL=12,TL=4
Dosentomaten~Gehackte Tomaten,Stückige Tomaten,Geschälte Tomaten,Tomaten aus der Dose|22|1.1|3.6|0.2|Dose=400
Passierte Tomaten~Passata|32|1.4|5|0.2|Pck=500,Glas=700,Dose=400
Tomatenmark|95|4.5|16|0.5|EL=17,TL=6,Dose=70
Tomatensauce~Pastasauce|50|1.5|7|1.7|Glas=400
Makhani-Sauce|150|2.5|7|12|
Kokosmilch|185|1.8|3|18.5|Dose=400,EL=15
Kichererbsen|125|7|17|2.5|Dose=240,Pck=240,Glas=240
Kidneybohnen~Kidney-Bohnen,Schwarze Bohnen|110|8|15|0.6|Dose=250
Weiße Bohnen~Cannellini,Weisse Bohnen,Riesenbohnen,Baked Beans|100|7|14|0.5|Dose=250
Mais~Dosenmais,Gemüsemais,Maiskörner,Maiskolben|88|3|16|1.3|Dose=285,Stk=200
Pesto~Basilikumpesto,Pesto Rosso|450|5|6|45|Glas=190,EL=15,TL=6
Senf~Dijonsenf,Mittelscharfer Senf|90|6|5|5|EL=15,TL=6*
Ketchup|105|1.2|24|0.1|EL=17,TL=6
Mayonnaise~Mayo,Aioli,Remoulade|680|1.2|2.5|74|EL=14,TL=5
BBQ-Sauce~BBQ-Soße,Barbecuesauce|155|1|36|0.3|EL=17
Dressing~Western Dressing,Salatdressing|260|0.8|12|23|EL=14
Sojasauce~Sojasoße,Soja Sauce,Teriyakisauce|65|8|7|0|EL=15*
Worcestersauce~Fischsauce,Austernsauce|80|3|16|0.1|EL=15*
Sambal Oelek~Harissa,Tabasco|60|1.5|8|1.5|EL=15,TL=5*
Rosen-Harissa|180|3|10|13|EL=15,TL=5
Sriracha~Sriracha-Sauce,Chilisauce,Chilli Drizzle,Sweet Chili Sauce|130|1.5|28|0.8|EL=15,TL=5
Currypaste~Rote Currypaste,Grüne Currypaste|120|2.5|12|6|EL=15,TL=6
Tamarindenpaste|180|2|42|0.4|EL=15,TL=5
Chutney~Tamarinden-Chutney,Tamarinden-Drizzle,Mango-Chutney,Aprikosenchutney|200|0.8|48|0.3|EL=18,TL=6
Koriander-Minze-Chutney|60|2|7|2|EL=15,TL=5*
Pickles~Gemischte Pickles|130|1.5|7|10|EL=15
Gemüsebrühe~Brühe,Hühnerbrühe,Rinderbrühe,Fleischbrühe,Fond,Gemüsefond|5|0.4|0.5|0.2|TL=5,EL=15,Stk=10*
Brühepulver~Brühwürfel,Gemüsebrühwürfel,Hühnerbrühwürfel,Rinderbrühwürfel|230|9|25|10|TL=5,Stk=10
Oliven~Schwarze Oliven,Grüne Oliven|155|1.2|1.5|16|Glas=180,Stk=4,EL=15
Kapern|25|2.4|2|0.9|Glas=60,EL=10,TL=4*
Gewürzgurken~Essiggurken,Cornichons,Saure Gurken|20|0.6|3.5|0.2|Glas=360,Stk=40
Kachumber|25|1|4|0.2|EL=15
Chapati-Teig|230|7|42|3|
Sauerkraut|19|1|2|0.2|Dose=500,Pck=500
Apfelmus|70|0.3|16|0.1|Glas=360,EL=20
Ajvar|75|1.3|7|4.5|Glas=330,EL=17,TL=6
Tahini~Sesampaste|630|20|12|56|EL=15,TL=6
Erdnussbutter~Erdnussmus,Mandelmus|610|25|14|50|EL=16,TL=7
Hummus|270|7.5|13|20|Becher=200,EL=20
Getrocknete Tomaten~Sonnengetrocknete Tomaten|200|5|14|13|Glas=180,Stk=5
Meerrettich|110|2.5|10|6|Glas=140,EL=15,TL=6
Salz~Meersalz,Speisesalz,Flockensalz,Steinsalz|0|0|0|0|EL=18,TL=6,Prise=0.4*
Pfeffer~Schwarzer Pfeffer,Weißer Pfeffer,Pfefferkörner,Schwarze Pfefferkörner,Kampot-Pfeffer|280|10|45|3.3|TL=2.5,EL=7,Prise=0.2*
Öl~Olivenöl,Pflanzenöl,Sonnenblumenöl,Rapsöl,Speiseöl,Sesamöl,Erdnussöl,Senföl,Kokosöl,Bratöl,Frittieröl|884|0|0|100|EL=12,TL=4,ml=0.92
Essig~Weißweinessig,Rotweinessig,Apfelessig,Malzessig,Reisessig,Sherryessig,Sherry-Essig,Destillationsessig|20|0.1|0.8|0|*
Balsamico~Balsamicoessig,Balsamessig|95|0.5|20|0|*
Balsamicocreme|180|0.5|43|0|EL=18
Gewürz~Paprikapulver,Paprika edelsüß,Geräuchertes Paprikapulver,Chilipulver,Chiliflocken,Cayennepfeffer,Curry,Currypulver,Kurkuma,Gelbwurz,Garam Masala,Kabab Masala,Chaat Masala,Pav-Bhaji-Masala,Masala,Ras el-Hanout,Gewürzmischung,Würzmischung,Umami,Sumach,Fünf-Gewürze-Pulver,Lebkuchengewürz,Knoblauchpulver,Zwiebelpulver,Ingwerpulver,Amchur,Isot Biber,Pul Biber,Zatar,Senfpulver,Bockshornkleeblätter,Bockshornklee,Kardamom|300|11|38|9|TL=2.5,EL=7,Prise=0.3,Stk=0.3*
Samengewürz~Kreuzkümmel,Koriandersamen,Korianderpulver,Kumin,Cumin,Kreuzkümmelsamen,Kümmel,Fenchelsamen,Senfkörner,Senfsamen,Zwiebelsamen,Schwarzkümmel,Bockshornkleesamen,Koriander gemahlen|400|18|30|22|TL=2.5,EL=7,Prise=0.3*
Gewürz ganz~Zimt,Zimtstange,Zimtstangen,Muskat,Muskatnuss,Nelken,Gewürznelken,Piment,Pimentkörner,Macis,Macisblüte,Sternanis,Kardamomkapseln,Lorbeerblatt,Lorbeer,Lorbeerblätter,Safran,Safranwasser,Vanilleschote,Vanille,Vanilleextrakt,Wacholderbeeren,Curryblätter,Rosenblätter|280|5|45|8|TL=2.5,EL=7,Prise=0.2,Stk=0.5*
Wasser~Mineralwasser,Leitungswasser,Eiswürfel|0|0|0|0|Glas=200,Flasche=1000,Stk=20*
Orangensaft~Saft,Apfelsaft,Multivitaminsaft,Traubensaft|45|0.5|10|0.1|Glas=200,Flasche=1000
Apfelschorle~Schorle|25|0.1|6|0|Glas=200,Flasche=500
Cola~Limonade,Limo,Fanta,Sprite|42|0|10.6|0|Glas=250,Dose=330,Flasche=1000
Cola Zero~Cola Light|0.3|0|0|0|Glas=250,Dose=330,Flasche=1000
Bier|42|0.5|3|0|Glas=300,Flasche=500,Dose=500
Alkoholfreies Bier|26|0.4|5.5|0|Glas=300,Flasche=500
Wein~Weißwein,Rotwein,Sekt,Prosecco,Portwein|80|0.1|2|0|Glas=200,Flasche=750
Rum~Weinbrand,Cognac,Wodka,Schnaps|235|0|0|0|EL=14
Kaffee~Kaffeebohnen,Kaffeepulver,Espresso|2|0.1|0.3|0|Stk=150,Glas=200*
Cappuccino~Latte Macchiato,Milchkaffee,Cafe Latte|45|2.4|3.6|2.4|Stk=200,Glas=250
Tee~Teebeutel|1|0|0.2|0|Stk=250,Glas=250,Pck=0*
Pizza~TK-Pizza,Tiefkühlpizza|245|10|29|9.5|Stk=350,Pck=350
Pommes~Pommes frites,Kroketten,Kartoffelecken|160|2.4|25|5|Pck=750
Döner~Dönerkebab|215|12|20|10|Stk=350
Eis~Eiscreme,Vanilleeis|205|3.5|24|11|Pck=500,Stk=70
Nüsse~Nussmischung,Studentenfutter|580|18|18|48|EL=12
Mandeln~Mandelstifte,Gemahlene Mandeln,Mandelblättchen|600|21|6|52|EL=10,Stk=1.2
Walnüsse~Walnuss,Walnusskerne,Pekannüsse|690|15|7|65|EL=8,Stk=5
Haselnüsse~Haselnuss,Gemahlene Haselnüsse,Haselnusskerne|650|14|7|62|EL=10
Cashews~Cashewkerne|570|18|27|44|EL=11
Erdnüsse~Erdnusskerne,Erdnuss|590|26|10|49|EL=11
Pistazien~Pistazienkerne|590|21|17|46|EL=10
Pinienkerne|680|14|8|66|EL=10
Sonnenblumenkerne|590|21|13|50|EL=10
Kürbiskerne|570|30|6|47|EL=10
Bombay Mix~Sev,Feine Sev,Salli,Kartoffelstroh,Papdi|530|13|45|33|EL=6,TL=2,Stk=5
Chips~Kartoffelchips,Nachos,Tortillachips|530|6|52|33|Pck=175
Kekse~Butterkekse,Vollkornkekse,Plätzchen,Löffelbiskuits|455|7|68|16|Pck=200,Stk=8
Kuchen~Muffin,Torte|370|5|47|18|Stk=110
Gummibärchen~Süßigkeiten,Fruchtgummi|340|6|77|0.2|Pck=200,Stk=2.3
Salzstangen|385|10|75|4|Pck=250
Müsliriegel~Proteinriegel|420|9|58|16|Pck=150,Stk=25`;

const NUT_MAP=new Map(),NUT_LIST=[];
const nutNorm=s=>String(s||'').toLowerCase().replace(/[„“”"’']/g,'').replace(/\s+/g,' ').trim();
NUT_DATA.split('\n').forEach(line=>{
  const [nm,k,p,c,f,u]=line.split('|'),[n,al]=nm.split('~'),units={};
  const star=u.endsWith('*');
  u.replace('*','').split(',').filter(Boolean).forEach(x=>{const[a,b]=x.split('=');units[a]=+b});
  const e={n,k:+k,p:+p,c:+c,f:+f,u:units,small:star};
  NUT_LIST.push(e);
  [n].concat(al?al.split(','):[]).forEach(a=>{const key=nutNorm(a);if(!NUT_MAP.has(key))NUT_MAP.set(key,e)});
});
const NUT_KEYS=[...NUT_MAP.keys()].filter(k=>k.length>=4).sort((a,b)=>b.length-a.length);
const NUT_DEF={EL:15,TL:5,Prise:0.5,Bund:30,Zehe:4,ml:1};
const NUT_FILL=/^(frisch|klein|gro(ß|ss)|mittelgro(ß|ss)|rot|grün|gelb|orange|wei(ß|ss)|schwarz|braun|gehackt|gemahlen|gerieben|getrocknet|geröstet|reif|fein|grob|festkochend|mehligkochend|vorwiegend|neu|glatt|kraus|jung|bio|mild|scharf|mittelscharf|edelsüß|italienisch|griechisch|deutsch|lauwarm|warm|kalt|heiß|weich|flüssig|geschält|entkernt|abgetropft|stark|selbst|gemacht|vegan|vegetarisch|ganz|dunkel|hell|gewürfelt|tk|optional|sehr|leicht|fettarm|gekocht|roh|unbehandelt|dick|dünn|zart)(e|er|es|en|em)?$/;
const nutCache=new Map();
const nutStem=w=>[w].concat([1,2].filter(c=>w.length>c+3&&/(en|n|e|s|er)$/.test(w)).map(c=>w.slice(0,-c)));
function nutExact(s){for(const w of nutStem(s)){if(NUT_MAP.has(w))return NUT_MAP.get(w)}return null}
/* Zuordnung vom Genauen zum Ungefähren. In deutschen Zusammensetzungen trägt das letzte Wort die Bedeutung
   (Erdbeermarmelade ist Marmelade), deshalb wird nur am Wortende verglichen. */
function nutLookup(name){
  const full=nutNorm(name);if(!full)return null;
  if(/brühe.*(pulver|körn|würfel)/.test(full))return NUT_MAP.get('brühepulver');
  if(/(kartoffel|nudel|fleisch|reis|eier|wurst|fisch|geflügel)salat$/.test(full))return null;   // Fertigsalate sind kein Blattsalat
  let e=nutExact(full);if(e)return e;
  const s=full.replace(/\([^)]*\)/g,' ').replace(/\d+([.,]\d+)?\s*%/g,' ').replace(/\s+/g,' ').trim();
  e=nutExact(s);if(e)return e;
  if(/hackfleisch/.test(s)&&/lamm/.test(s)&&/mager/.test(s))return NUT_MAP.get('mageres lammhackfleisch');
  const head=s.split(/\s+(?:oder|zum|zur|ohne|mit|in|aus|vom|von|nach|für|und)\s+|,/)[0].trim();
  e=nutExact(head);if(e)return e;
  const words=head.split(' ').filter(w=>!NUT_FILL.test(w)),core=words.join(' ');
  if(core&&core!==head){e=nutExact(core);if(e)return e}
  for(let i=0;i<words.length;i++)for(let j=words.length;j>i;j--){e=nutExact(words.slice(i,j).join(' '));if(e)return e}
  for(let i=words.length-1;i>=0;i--)for(const w of nutStem(words[i])){
    const k=NUT_KEYS.find(x=>w.length>x.length&&w.endsWith(x));if(k)return NUT_MAP.get(k);
    if(/öl$/.test(w))return NUT_MAP.get('öl');
  }
  return null;
}
/* Von Hand ergänzte Werte (gemeinsam für den Haushalt) gehen vor: own = {name:[kcal,Eiweiß,KH,Fett,Gramm je Stück]} */
function nutFind(name,own){
  const k=nutNorm(name),o=own&&own[k];
  if(o)return{n:name,k:o[0],p:o[1],c:o[2],f:o[3],u:o[4]?{Stk:o[4],Pck:o[4],Dose:o[4],Glas:o[4],Becher:o[4],Flasche:o[4],Scheibe:o[4]}:{},own:true};
  if(!nutCache.has(k))nutCache.set(k,nutLookup(name));
  return nutCache.get(k);
}
function nutGrams(e,q,u){
  if(q==null)return null;
  if(u==='g')return q;if(u==='kg')return q*1000;
  if(u==='ml'||u==='l')return q*(u==='l'?1000:1)*(e.u.ml||1);
  const w=e.u[u||'Stk']!==undefined?e.u[u||'Stk']:NUT_DEF[u];
  return w===undefined?null:q*w;
}
/* Steht in der Notiz „Nährwerte laut Buch pro Portion: ca. 660 kcal, 52 g Eiweiß, …“, gelten diese Werte statt der Schätzung */
function nutBook(r){
  const m=/Nährwerte laut Buch pro ([^:\n]+):([^\n]*)/.exec(r.note||'');if(!m)return null;
  const v=u=>{const x=new RegExp('(\\d[\\d.]*(?:,\\d+)?)\\s*'+u).exec(m[2]);return x?+x[1].replace(/\.(?=\d{3}(?!\d))/g,'').replace(',','.'):0};
  const k=v('kcal');return k>0&&k<5000?{per:m[1].trim(),pp:{k,p:v('g Eiweiß'),c:v('g Kohlenhydrate'),f:v('g Fett')}}:null;
}
/* Ganzes Rezept: Summe, je Portion, dazu alles, was nicht oder nur ohne Menge zählt */
function nutRecipe(r,own){
  const t={k:0,p:0,c:0,f:0},rows=[],unknown=[],noAmt=[];
  (r.ings||[]).forEach(i=>{
    const e=nutFind(i.name,own);
    if(!e){unknown.push(i.name);return}
    const g=nutGrams(e,i.q,i.u);
    if(g===null){if(i.q==null&&(e.small||e.k<=50))return;noAmt.push(i.name);return}
    const x={name:i.name,as:e.n,g,k:e.k*g/100};
    t.k+=x.k;t.p+=e.p*g/100;t.c+=e.c*g/100;t.f+=e.f*g/100;rows.push(x);
  });
  const n=Math.max(1,r.portions||1),pp={k:t.k/n,p:t.p/n,c:t.c/n,f:t.f/n};
  const b=nutBook(r);
  if(b)return{total:{k:b.pp.k*n,p:b.pp.p*n,c:b.pp.c*n,f:b.pp.f*n},pp:b.pp,rows,unknown:[],noAmt:[],ok:true,full:true,book:b.per};
  return{total:t,pp,rows,unknown,noAmt,ok:rows.some(x=>x.k>0),full:!unknown.length&&!noAmt.length};
}
function nutSuggest(q,limit){
  const t=nutNorm(q);if(!t)return[];
  const out=[],seen=new Set();
  const add=(key,e)=>{if(!seen.has(e)&&out.length<limit){seen.add(e);out.push({n:key===nutNorm(e.n)?e.n:key.replace(/(^|[\s-])\S/g,m=>m.toUpperCase()),e})}};
  for(const [k,e] of NUT_MAP)if(k.startsWith(t))add(k,e);
  for(const [k,e] of NUT_MAP)if(k.includes(t))add(k,e);
  return out;
}

/* Fertige Alltagsgerichte, nur zum schnellen Eintragen (nicht für die Rezeptberechnung).
   [Name~weitere Suchwörter, Menge, kcal, Eiweiß, Kohlenhydrate, Fett] je Portion, grobe Richtwerte. */
const DISHES=[
['Käsebrot~Brot mit Käse Butter Scheibe','1 Scheibe mit Butter',260,10,24,13],['Wurstbrot~Brot mit Wurst Salami Butter','1 Scheibe mit Butter',250,9,24,13],['Schinkenbrot~Brot mit Schinken Butter','1 Scheibe mit Butter',210,10,24,8],['Butterbrot~Brot mit Butter','1 Scheibe',180,4,24,8],['Marmeladenbrot~Brot mit Marmelade Honig Butter','1 Scheibe mit Butter',240,4,39,8],['Nutellabrot~Brot mit Nutella Schokocreme','1 Scheibe',240,5,36,8],['Avocadobrot~Brot mit Avocado','1 Scheibe',240,5,25,13],
['Belegtes Brötchen mit Käse~Käsebrötchen','1 Brötchen',330,13,32,16],['Belegtes Brötchen mit Wurst~Wurstbrötchen Schinkenbrötchen Salamibrötchen','1 Brötchen',320,12,32,15],['Leberkäsbrötchen~Leberkässemmel Fleischkäsebrötchen','1 Stück',520,18,33,34],['Mettbrötchen','1 Brötchen',330,15,30,16],['Croissant~Hörnchen','1 Stück',270,5,30,14],['Laugenbrezel~Brezel Breze','1 Stück',240,8,46,3],['Butterbrezel~Brezel mit Butter','1 Stück',350,8,46,15],
['Müsli mit Milch~Müsli Cornflakes','1 Schale',350,12,55,9],['Porridge~Haferbrei Haferflocken Overnight Oats','1 Schale',350,13,52,9],['Joghurt mit Obst~Joghurt mit Früchten','1 Schale',200,8,27,6],['Skyr mit Obst~Skyr mit Früchten','1 Schale',190,20,24,1],['Rührei~Rührei mit Brot','2 Eier, 1 Scheibe Brot',340,18,24,19],['Spiegelei~Spiegeleier mit Brot','2 Eier, 1 Scheibe Brot',340,17,24,19],['Pfannkuchen~Pancakes Eierkuchen','2 Stück',450,15,58,17],
['Spaghetti Bolognese~Nudeln mit Hackfleischsoße Pasta','1 Teller',700,34,82,25],['Nudeln mit Tomatensoße~Pasta Spaghetti Napoli','1 Teller',550,18,92,11],['Spaghetti Carbonara~Nudeln Pasta','1 Teller',800,31,80,38],['Nudeln mit Pesto~Pasta Spaghetti','1 Teller',680,19,82,30],['Lasagne','1 Stück',650,33,50,35],['Nudelsalat~Pastasalat','1 Portion',400,10,42,21],['Käsespätzle~Spätzle mit Käse','1 Teller',750,31,70,38],
['Schnitzel mit Pommes~Schnitzel Pommes','1 Teller',950,42,85,48],['Currywurst mit Pommes~Currywurst Pommes','1 Portion',950,27,80,57],['Bratwurst im Brötchen~Bratwurst Brötchen','1 Stück',480,18,32,31],['Burger mit Pommes~Hamburger Cheeseburger Burger','1 Menü',1000,36,100,50],['Döner im Brot~Döner Kebab','1 Stück',750,38,70,34],['Dönerteller~Döner Teller Pommes Reis','1 Teller',950,48,80,48],['Dürüm~Döner Wrap Yufka','1 Stück',800,38,78,36],['Lahmacun~türkische Pizza','1 Stück',550,23,65,21],['Falafel im Brot~Falafel Wrap','1 Stück',650,21,80,27],['Pizza Margherita~Pizza','1 ganze',850,35,110,30],['Pizza Salami~Pizza','1 ganze',1000,42,110,43],['Flammkuchen','1 ganzer',750,24,75,38],['Wrap mit Hähnchen~Hähnchenwrap Chicken Wrap','1 Stück',550,30,52,24],
['Sushi~Maki Nigiri','10 Stück',450,17,75,8],['Gebratene Nudeln~Asia Nudeln China Bami','1 Portion',700,25,90,26],['Gebratener Reis~Asia Reis Nasi','1 Portion',650,20,95,20],['Curry mit Reis~Hähnchencurry Thaicurry','1 Teller',700,32,80,27],['Chili con Carne~Chili','1 Teller',500,33,45,20],['Gulasch mit Nudeln~Gulasch Kartoffeln Knödel','1 Teller',650,42,62,24],['Bowl mit Reis~Poke Bowl Buddha Bowl','1 Bowl',600,28,72,21],
['Hähnchen mit Reis und Gemüse~Reis mit Hähnchen Pute','1 Teller',550,42,62,13],['Lachs mit Kartoffeln~Fisch mit Kartoffeln Gemüse','1 Teller',600,37,45,29],['Fischstäbchen mit Kartoffelpüree~Fischstäbchen Kartoffeln','1 Teller',600,24,68,25],['Kartoffelsalat','1 Portion',300,5,35,15],['Suppe~Gemüsesuppe','1 Teller',200,7,24,8],['Linsensuppe~Linseneintopf Erbsensuppe Eintopf','1 Teller',400,22,50,12],
['Gemischter Salat~Beilagensalat','1 kleine Schale',120,3,8,9],['Salat mit Hähnchen~Caesar Salad großer Salat','1 große Schale',450,36,18,26],['Salat mit Feta~griechischer Salat Bauernsalat','1 große Schale',400,15,14,32],
['Kuchen~Stück Kuchen','1 Stück',350,5,45,17],['Torte~Sahnetorte','1 Stück',420,6,42,26],['Muffin','1 Stück',380,6,48,18],['Berliner~Krapfen Pfannkuchen Donut','1 Stück',300,6,40,13],['Kugel Eis~Eis Eiscreme Eisdiele','1 Kugel',110,2,15,5],['Chips~Kartoffelchips','1 Handvoll, 30 g',160,2,15,10],['Schokoriegel~Snickers Mars Twix Riegel','1 Riegel',245,4,31,12]
];
