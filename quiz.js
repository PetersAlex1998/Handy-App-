'use strict';
/* Fragen für das Gamecenter (reine Daten). Zeile: Frage|Richtig|Falsch|Falsch|Falsch|Erklärung
   Keine Fragen, deren Antwort sich laufend ändert (Amtsinhaber, Rekorde, Einwohnerzahlen). */
const QUIZ={
ge:`In welchem Jahr fiel die Berliner Mauer?|1989|1987|1990|1991|Am 9. November 1989. Die Wiedervereinigung folgte am 3. Oktober 1990.
In welchem Jahr begann der Bau der Berliner Mauer?|1961|1949|1953|1968|Am 13. August 1961 riegelte die DDR die Grenze in Berlin ab.
Wann wurde die Bundesrepublik Deutschland gegründet?|1949|1945|1955|1961|Das Grundgesetz trat im Mai 1949 in Kraft, die DDR folgte im Oktober 1949.
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Theodor Heuss|Adenauer regierte von 1949 bis 1963. Theodor Heuss war der erste Bundespräsident.
In welchem Jahr begann der Erste Weltkrieg?|1914|1912|1916|1918|Auslöser war das Attentat von Sarajevo am 28. Juni 1914.
Womit begann der Zweite Weltkrieg in Europa?|Überfall auf Polen|Angriff auf Frankreich|Angriff auf die Sowjetunion|Luftschlacht um England|Am 1. September 1939 griff Deutschland Polen an.
Welcher Vertrag beendete den Dreißigjährigen Krieg?|Westfälischer Friede|Vertrag von Versailles|Wiener Kongress|Augsburger Religionsfriede|Er wurde 1648 in Münster und Osnabrück geschlossen.
In welchem Jahr begann die Französische Revolution?|1789|1776|1804|1815|Am 14. Juli 1789 wurde die Bastille gestürmt.
Wo wurde Napoleon 1815 endgültig besiegt?|Waterloo|Austerlitz|Leipzig|Borodino|Danach wurde er auf die Insel St. Helena verbannt.
Wer schlug der Überlieferung nach 1517 seine 95 Thesen an?|Martin Luther|Johannes Calvin|Thomas Müntzer|Huldrych Zwingli|Der Thesenanschlag in Wittenberg gilt als Beginn der Reformation.
Wer erfand in Europa den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg|Leonardo da Vinci|Albrecht Dürer|Erasmus von Rotterdam|Um 1450 in Mainz. Dadurch wurden Bücher viel günstiger.
In welchem Jahr erreichte Kolumbus Amerika?|1492|1453|1519|1609|Er suchte eigentlich den Seeweg nach Indien.
Welches Reich endete 1453 mit dem Fall Konstantinopels?|Byzantinisches Reich|Osmanisches Reich|Persisches Reich|Heiliges Römisches Reich|Die Osmanen eroberten die Stadt, das heutige Istanbul.
Wer wurde im Jahr 800 in Rom zum Kaiser gekrönt?|Karl der Große|Otto der Große|Friedrich Barbarossa|Julius Caesar|Papst Leo III. krönte ihn am Weihnachtstag.
In welchem Jahr wurde Caesar ermordet?|44 v. Chr.|100 v. Chr.|27 v. Chr.|14 n. Chr.|An den Iden des März, dem 15. März.
Wer war der erste römische Kaiser?|Augustus|Julius Caesar|Nero|Marc Aurel|Er hieß ursprünglich Octavian und regierte ab 27 v. Chr. Caesar war Diktator, nicht Kaiser.
Welche Stadt wurde 79 n. Chr. durch den Vesuv verschüttet?|Pompeji|Karthago|Syrakus|Ostia|Auch Herculaneum wurde begraben und blieb dadurch gut erhalten.
Wo entstand im 5. Jahrhundert v. Chr. eine frühe Form der Demokratie?|Athen|Sparta|Rom|Troja|Mitbestimmen durften allerdings nur freie männliche Bürger.
Für wen wurden die Pyramiden von Gizeh gebaut?|Pharaonen|Priester|Feldherren|Götterstatuen|Sie sind Königsgräber. Die größte gehörte Cheops.
Womit gelang ab 1822 die Entzifferung der Hieroglyphen?|Stein von Rosette|Codex Hammurapi|Papyrus Ebers|Totenmaske des Tutanchamun|Derselbe Text steht darauf in drei Schriften, darunter Griechisch.
In welchem Jahr erklärten die USA ihre Unabhängigkeit?|1776|1789|1812|1754|Am 4. Juli, deshalb ist das der Nationalfeiertag.
Welcher US-Präsident führte die Nordstaaten im Bürgerkrieg?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses S. Grant|Der Krieg dauerte von 1861 bis 1865. Grant war damals General und später Präsident.
Wer wurde 1871 der erste Reichskanzler?|Otto von Bismarck|Wilhelm I.|Paul von Hindenburg|Friedrich Ebert|Wilhelm I. wurde Deutscher Kaiser, Bismarck sein Kanzler.
Wo wurde 1871 das Deutsche Kaiserreich ausgerufen?|Versailles|Berlin|Frankfurt|Potsdam|Im Spiegelsaal des Schlosses, während des Krieges gegen Frankreich.
Wie heißt die deutsche Republik von 1918 bis 1933?|Weimarer Republik|Bonner Republik|Frankfurter Republik|Berliner Republik|Die Nationalversammlung tagte 1919 in Weimar.
Wann erreichte die Hyperinflation in Deutschland ihren Höhepunkt?|1923|1918|1929|1933|Ein US-Dollar kostete zuletzt 4,2 Billionen Mark. Danach kam die Rentenmark.
Seit wann dürfen Frauen in Deutschland national wählen?|1918/19|1871|1933|1949|Eingeführt im November 1918, erstmals genutzt im Januar 1919.
In welcher Stadt stand 1945/46 das Kriegsverbrechertribunal?|Nürnberg|Den Haag|Berlin|München|Die Nürnberger Prozesse prägten das heutige Völkerstrafrecht.
Womit wurde West-Berlin 1948/49 versorgt?|Luftbrücke|Marshallplan|Transitautobahn|U-Boote|Die Flugzeuge nannte man Rosinenbomber.
Wer war 1969 der erste Mensch auf dem Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Michael Collins|Aldrin folgte kurz danach, Collins blieb in der Umlaufbahn.
Wer flog 1961 als erster Mensch ins All?|Juri Gagarin|Alan Shepard|Neil Armstrong|Sigmund Jähn|Der sowjetische Kosmonaut umkreiste die Erde einmal.
In welchem Jahr war die Kubakrise?|1962|1956|1968|1973|Die Welt stand damals kurz vor einem Atomkrieg.
Welcher Politiker stand für Glasnost und Perestroika?|Michail Gorbatschow|Leonid Breschnew|Boris Jelzin|Nikita Chruschtschow|Die Begriffe stehen für Offenheit und Umbau.
Wer war der erste schwarze Präsident Südafrikas?|Nelson Mandela|Desmond Tutu|Thabo Mbeki|Jacob Zuma|Er wurde 1994 gewählt, nach 27 Jahren Haft.
Wofür setzte sich Mahatma Gandhi vor allem ein?|Indiens Unabhängigkeit|Chinas Revolution|Pakistans Industrialisierung|Südafrikas Goldhandel|Indien wurde 1947 unabhängig, Gandhis Mittel war gewaltloser Widerstand.
In welchem Jahrhundert wütete der Schwarze Tod in Europa am schlimmsten?|14. Jahrhundert|10. Jahrhundert|17. Jahrhundert|19. Jahrhundert|Von 1347 bis etwa 1351 starb wohl rund ein Drittel der Bevölkerung.
Was war die Hanse?|Ein Bund von Kaufleuten und Städten|Ein Ritterorden|Ein Königshaus|Eine Steuer|Sie prägte den Handel in Nord- und Ostsee. Lübeck galt als ihr Zentrum.
Welches Land schenkte den USA die Freiheitsstatue?|Frankreich|Großbritannien|Italien|Spanien|Sie wurde 1886 in New York eingeweiht.
In welchem Jahr sank die Titanic?|1912|1905|1918|1923|Auf der ersten Fahrt, nach dem Zusammenstoß mit einem Eisberg.
In welchem Land begann die Industrielle Revolution?|Großbritannien|Deutschland|USA|Frankreich|Ab dem späten 18. Jahrhundert, zuerst in der Textilherstellung.`,
ek:`Welcher Fluss ist der längste, der durch Deutschland fließt?|Donau|Rhein|Elbe|Weser|Die Donau ist rund 2.850 km lang. In Deutschland selbst hat der Rhein die längste Strecke.
Welcher ist der höchste Berg Deutschlands?|Zugspitze|Watzmann|Feldberg|Brocken|Sie ist 2.962 m hoch.
Welcher ist der höchste Berg der Alpen?|Mont Blanc|Matterhorn|Großglockner|Zugspitze|Gut 4.800 m hoch, an der Grenze von Frankreich und Italien.
Welcher Ozean ist der größte?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean|Er bedeckt etwa ein Drittel der Erdoberfläche.
Welcher Staat hat die größte Fläche?|Russland|Kanada|China|USA|Russland ist mit rund 17 Mio. km² fast doppelt so groß wie Kanada.
Welcher Staat ist der kleinste der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein|Er ist weniger als einen halben Quadratkilometer groß.
Wie viele Bundesländer hat Deutschland?|16|14|15|18|Darunter sind drei Stadtstaaten: Berlin, Hamburg und Bremen.
Welches Bundesland hat die größte Fläche?|Bayern|Niedersachsen|Nordrhein-Westfalen|Baden-Württemberg|Die meisten Einwohner hat aber Nordrhein-Westfalen.
Wie viele Nachbarstaaten hat Deutschland?|9|7|8|10|Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien und Niederlande.
Welcher See ist nach Fläche der größte ganz in Deutschland?|Müritz|Chiemsee|Starnberger See|Schweriner See|Der Bodensee ist größer, gehört aber auch zu Österreich und der Schweiz.
An welchem Fluss liegt Dresden?|Elbe|Oder|Spree|Saale|Die Elbe fließt weiter über Magdeburg nach Hamburg.
An welchem Fluss liegt Frankfurt, die Bankenstadt?|Main|Rhein|Neckar|Oder|Frankfurt (Oder) ist eine andere Stadt an der Grenze zu Polen.
In welches Meer mündet der Rhein?|Nordsee|Ostsee|Mittelmeer|Adria|Die Mündung liegt in den Niederlanden.
In welches Meer mündet die Donau?|Schwarzes Meer|Mittelmeer|Adria|Kaspisches Meer|Sie fließt durch zehn Länder, mehr als jeder andere Fluss.
Welche Wüste ist die größte heiße Wüste der Erde?|Sahara|Gobi|Kalahari|Atacama|Rechnet man Kältewüsten mit, ist die Antarktis größer.
In welchem Gebirge liegt der Mount Everest?|Himalaya|Karakorum|Anden|Kaukasus|Er steht an der Grenze von Nepal und China.
Welches Gebirge ist die längste Bergkette an Land?|Anden|Rocky Mountains|Himalaya|Ural|Sie zieht sich rund 7.000 km durch Südamerika.
Welche Länder trennt die Straße von Gibraltar?|Spanien und Marokko|Italien und Tunesien|Türkei und Griechenland|Frankreich und Algerien|An der schmalsten Stelle ist sie etwa 14 km breit.
Welche Meere verbindet der Suezkanal?|Mittelmeer und Rotes Meer|Schwarzes Meer und Mittelmeer|Atlantik und Pazifik|Rotes Meer und Kaspisches Meer|Schiffe sparen sich damit den Weg um Afrika.
Welche Stadt liegt auf zwei Kontinenten?|Istanbul|Kairo|Athen|Moskau|Der Bosporus trennt dort Europa und Asien.
Zu welchem Staat gehört Grönland?|Dänemark|Norwegen|Island|Kanada|Es ist weitgehend selbstverwaltet und die größte Insel der Erde.
Welcher ist der tiefste See der Welt?|Baikalsee|Kaspisches Meer|Tanganjikasee|Oberer See|Er ist gut 1.600 m tief und liegt in Sibirien.
Welches Land hat eine Landgrenze zu Portugal?|Spanien|Frankreich|Marokko|Andorra|Spanien ist der einzige Nachbar an Land.
Welcher Breitenkreis teilt die Erde in Nord und Süd?|Äquator|Nullmeridian|Wendekreis des Krebses|Polarkreis|Der Nullmeridian verläuft von Pol zu Pol, durch Greenwich.
Auf welchem Kontinent liegt Ägypten zum größten Teil?|Afrika|Asien|Europa|Australien|Nur die Halbinsel Sinai gehört zu Asien.
Welches Land hat die Form eines Stiefels?|Italien|Griechenland|Kroatien|Portugal|Die Stiefelspitze ist Kalabrien.
Welches dieser Länder liegt nicht am Meer?|Österreich|Slowenien|Belgien|Polen|Slowenien hat einen kurzen Küstenstreifen an der Adria.
Zu welchem Land gehören die Azoren?|Portugal|Spanien|Frankreich|Italien|Die Kanaren dagegen gehören zu Spanien.
Wie heißt der Vulkan auf Sizilien?|Ätna|Vesuv|Stromboli|Hekla|Der Vesuv liegt bei Neapel, der Stromboli auf einer eigenen Insel.
Durch welche Stadt fließt die Themse?|London|Dublin|Edinburgh|Manchester|Sie mündet östlich von London in die Nordsee.`,
na:`Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde|Am heißesten ist trotzdem die Venus, wegen ihrer dichten Atmosphäre.
Welcher Planet ist der größte im Sonnensystem?|Jupiter|Saturn|Neptun|Uranus|Er hat mehr als doppelt so viel Masse wie alle anderen Planeten zusammen.
Wie lange braucht Sonnenlicht ungefähr bis zur Erde?|8 Minuten|8 Sekunden|1 Stunde|1 Tag|Es legt rund 150 Mio. km zurück.
Welches Gas ist in der Luft am häufigsten?|Stickstoff|Sauerstoff|Kohlendioxid|Argon|Rund 78 % Stickstoff und 21 % Sauerstoff.
Wofür steht das chemische Zeichen Fe?|Eisen|Fluor|Francium|Blei|Vom lateinischen ferrum.
Wofür steht das chemische Zeichen Au?|Gold|Silber|Aluminium|Kupfer|Vom lateinischen aurum. Silber ist Ag.
Welches Element hat die Ordnungszahl 1?|Wasserstoff|Helium|Sauerstoff|Kohlenstoff|Es ist das häufigste Element im Universum.
Was misst man in Ampere?|Stromstärke|Spannung|Leistung|Widerstand|Spannung in Volt, Leistung in Watt, Widerstand in Ohm.
Was ergibt Volt mal Ampere?|Watt|Ohm|Joule|Hertz|230 V mal 10 A sind 2.300 W.
Wie viele Kilometer pro Stunde schafft Schall in Luft ungefähr?|1.200|300|3.000|12.000|Rund 343 m pro Sekunde. Drei Sekunden zwischen Blitz und Donner sind etwa 1 km.
Welches ist das größte Organ des Menschen?|Haut|Leber|Lunge|Darm|Bei Erwachsenen misst sie bis zu 2 m².
Wie viele Knochen hat ein erwachsener Mensch ungefähr?|206|106|306|406|Babys haben mehr, einige wachsen später zusammen.
Welche Zellen transportieren den Sauerstoff im Blut?|Rote Blutkörperchen|Weiße Blutkörperchen|Blutplättchen|Nervenzellen|Sie enthalten Hämoglobin, das den Sauerstoff bindet.
Wo wird Insulin gebildet?|Bauchspeicheldrüse|Leber|Niere|Schilddrüse|Es hilft, Zucker aus dem Blut in die Zellen zu bringen.
Welches Vitamin bildet die Haut mit Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin B12|Es ist wichtig für die Knochen.
Womit atmen Fische?|Kiemen|Lungen|Haut|Schuppen|Kiemen nehmen den im Wasser gelösten Sauerstoff auf.
Welches Tier ist das größte, das je bekannt wurde?|Blauwal|Afrikanischer Elefant|Tyrannosaurus|Pottwal|Er wird bis zu etwa 30 m lang.
Wie viele Herzen hat ein Oktopus?|3|1|2|8|Zwei pumpen Blut durch die Kiemen, eines durch den Körper.
Was brauchen Pflanzen für die Photosynthese?|Licht, Wasser und CO₂|Licht, Sauerstoff und Stickstoff|Wärme, Erde und Zucker|Wasser, Stickstoff und Salz|Daraus entstehen Zucker und Sauerstoff.
Bei welcher Temperatur hat Wasser seine größte Dichte?|4 °C|0 °C|−4 °C|20 °C|Deshalb frieren Seen von oben zu.
Warum kocht Wasser auf hohen Bergen früher?|Der Luftdruck ist niedriger|Die Luft ist kälter|Es enthält mehr Sauerstoff|Die Schwerkraft fehlt|Auf dem Everest siedet es schon bei etwa 70 °C.
Wer entwickelte die Relativitätstheorie?|Albert Einstein|Isaac Newton|Max Planck|Niels Bohr|Die spezielle 1905, die allgemeine 1915.
Wer entdeckte 1928 das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch|Marie Curie|Ein Schimmelpilz hatte seine Bakterienkultur verunreinigt.
Wer entwickelte die Theorie der natürlichen Auslese?|Charles Darwin|Gregor Mendel|Alexander von Humboldt|Carl von Linné|„Über die Entstehung der Arten“ erschien 1859.
Was macht ein Katalysator in der Chemie?|Er beschleunigt eine Reaktion|Er kühlt eine Reaktion|Er wird zum Endprodukt|Er stoppt jede Reaktion|Er wird dabei selbst nicht verbraucht.
Was entsteht, wenn ein Atomkern gespalten wird, neben Bruchstücken?|Energie und Neutronen|Nur Licht|Wasser|Sauerstoff|Die Neutronen können weitere Kerne spalten, das ist die Kettenreaktion.
Was verursacht hauptsächlich Ebbe und Flut?|Anziehungskraft des Mondes|Wind|Erdwärme|Meeresströmungen|Die Sonne wirkt mit, aber schwächer.
Warum gibt es Jahreszeiten?|Die Erdachse ist geneigt|Der Abstand zur Sonne ändert sich|Der Mond verdeckt die Sonne|Die Sonne strahlt schwankend|Im Januar ist die Erde der Sonne sogar am nächsten.
Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber|Blei|Zinn|Zink|Es wurde früher in Thermometern benutzt.
Woraus besteht ein Diamant?|Kohlenstoff|Silizium|Quarz|Kalk|Graphit im Bleistift besteht aus demselben Element.
Was zeigt der pH-Wert 7?|Neutral|Sauer|Basisch|Salzig|Kleiner als 7 ist sauer, größer ist basisch.
Welche Blutgruppe gilt bei roten Blutkörperchen als Universalspender?|0 negativ|AB positiv|A positiv|B negativ|AB positiv kann dafür von allen empfangen.
Was speichert die Erbinformation?|DNA|Insulin|Hämoglobin|Keratin|Beim Menschen liegt sie auf 46 Chromosomen.`,
ku:`Wer malte die „Mona Lisa“?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt|Sie hängt im Louvre in Paris.
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo|Leonardo da Vinci|Botticelli|Caravaggio|Von 1508 bis 1512, im Auftrag von Papst Julius II.
Wer malte „Sternennacht“?|Vincent van Gogh|Claude Monet|Paul Cézanne|Gustav Klimt|Das Bild entstand 1889 in Saint-Rémy.
Wer malte „Der Schrei“?|Edvard Munch|Pablo Picasso|Salvador Dalí|Ernst Ludwig Kirchner|Munch war Norweger.
Welchen Stil verbindet man mit Pablo Picasso und Georges Braque?|Kubismus|Impressionismus|Barock|Romantik|Gegenstände werden in geometrische Formen zerlegt.
Wer komponierte die „Ode an die Freude“ in der 9. Sinfonie?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Richard Wagner|Der Text stammt von Schiller. Die Melodie ist heute Europahymne.
Wer komponierte „Die Zauberflöte“?|Wolfgang Amadeus Mozart|Joseph Haydn|Giuseppe Verdi|Franz Schubert|Uraufgeführt 1791 in Wien, kurz vor Mozarts Tod.
Wer komponierte „Die vier Jahreszeiten“?|Antonio Vivaldi|Johann Sebastian Bach|Georg Friedrich Händel|Frédéric Chopin|Vier Violinkonzerte aus dem Barock.
Wie viele Tasten hat ein übliches Klavier?|88|76|92|100|52 weiße und 36 schwarze.
Aus welcher Stadt kamen die Beatles?|Liverpool|London|Manchester|Birmingham|Früh spielten sie auch lange in Hamburg.
Wie heißt der Göttervater in der griechischen Mythologie?|Zeus|Poseidon|Hades|Apollon|Bei den Römern heißt er Jupiter.
Wer ist in der griechischen Sage für seine verwundbare Ferse bekannt?|Achilles|Odysseus|Herakles|Hektor|Daher kommt der Ausdruck Achillesferse.
Von wem stammt „Ich denke, also bin ich“?|René Descartes|Immanuel Kant|Sokrates|Friedrich Nietzsche|Lateinisch: cogito, ergo sum.
Wer formulierte den kategorischen Imperativ?|Immanuel Kant|Arthur Schopenhauer|Karl Marx|Platon|Sinngemäß: Handle so, dass deine Regel für alle gelten könnte.
In welchem Museum hängt die „Mona Lisa“?|Louvre|Prado|Uffizien|British Museum|Seit der Französischen Revolution ist der Louvre ein öffentliches Museum.
Wer entwarf die Sagrada Família in Barcelona?|Antoni Gaudí|Le Corbusier|Gustave Eiffel|Walter Gropius|Der Bau begann 1882.
Wer gründete 1919 das Bauhaus in Weimar?|Walter Gropius|Ludwig Mies van der Rohe|Karl Friedrich Schinkel|Otto Wagner|Später zog die Schule nach Dessau und Berlin.`,
wi:`Was misst das Bruttoinlandsprodukt?|Wert aller im Land erzeugten Endprodukte|Summe aller Steuern|Vermögen aller Bürger|Wert aller Exporte|Gezählt werden Waren und Dienstleistungen eines Zeitraums.
Was ist Inflation?|Allgemeiner Anstieg der Preise|Sinken der Löhne|Wachstum der Exporte|Anstieg der Arbeitslosigkeit|Für das gleiche Geld bekommt man weniger.
Welche Inflationsrate strebt die EZB mittelfristig an?|2 %|0 %|1 %|4 %|So bleibt Abstand zur Deflation.
Wo hat die Europäische Zentralbank ihren Sitz?|Frankfurt am Main|Brüssel|Luxemburg|Paris|Auch die Bundesbank sitzt in Frankfurt.
Was passiert meist, wenn die Zentralbank den Leitzins erhöht?|Kredite werden teurer|Kredite werden billiger|Steuern steigen automatisch|Löhne verdoppeln sich|Das bremst die Nachfrage und so die Inflation.
Was passiert mit dem Kurs alter Anleihen, wenn die Marktzinsen steigen?|Er sinkt|Er steigt|Er bleibt immer gleich|Er wird auf null gesetzt|Neue Anleihen bringen mehr Zinsen, alte werden weniger wert.
Was ist eine Aktie?|Ein Anteil an einem Unternehmen|Ein Kredit an ein Unternehmen|Eine Versicherung|Ein Sparbuch|Wer Kredit gibt, hält eine Anleihe.
Wie viele Unternehmen sind im DAX?|40|30|50|100|Bis 2021 waren es 30.
Was ist ein ETF?|Ein börsengehandelter Fonds|Eine einzelne Aktie|Ein Festgeldkonto|Eine Steuerart|Viele ETFs bilden einen Index nach.
Was ist eine Dividende?|Gewinnausschüttung an Aktionäre|Zinsen auf ein Sparbuch|Gebühr beim Aktienkauf|Steuer auf Kursgewinne|Am Tag der Ausschüttung fällt der Kurs meist etwa um diesen Betrag.
Was bedeutet Diversifikation bei der Geldanlage?|Risiko auf viele Anlagen verteilen|Alles in eine Aktie stecken|Nur kurz anlegen|Kredit aufnehmen|So wiegt ein einzelner Verlust weniger.
Was ist der Zinseszins?|Zinsen auf bereits erhaltene Zinsen|Doppelter Zinssatz|Strafzins|Zins ohne Laufzeit|Er lässt Beträge exponentiell wachsen.
Wie lange dauert eine Verdopplung bei 6 % im Jahr ungefähr?|12 Jahre|6 Jahre|17 Jahre|24 Jahre|72er-Regel: 72 geteilt durch 6 sind 12.
Was ist ein Monopol?|Ein Markt mit nur einem Anbieter|Ein Markt mit wenigen Anbietern|Ein staatlicher Zuschuss|Ein Preisverfall|Bei wenigen Anbietern spricht man von einem Oligopol.
Was sind Opportunitätskosten?|Entgangener Nutzen der besten Alternative|Einmalige Gebühren|Kosten der Werbung|Versteckte Steuern|Wer Geld bindet, verzichtet auf andere Erträge.
Was passiert meist, wenn das Angebot sinkt und die Nachfrage gleich bleibt?|Der Preis steigt|Der Preis sinkt|Der Preis bleibt gleich|Die Nachfrage verdoppelt sich|Weniger Ware trifft auf gleich viele Käufer.
Welche Steuer steckt im Preis der meisten Einkäufe?|Umsatzsteuer|Einkommensteuer|Körperschaftsteuer|Grundsteuer|Im Alltag heißt sie Mehrwertsteuer.
Welcher ist der reguläre Mehrwertsteuersatz in Deutschland?|19 %|16 %|20 %|21 %|Für viele Lebensmittel und Bücher gelten 7 %.
Wer erhält in Deutschland die Gewerbesteuer vor allem?|Die Gemeinden|Der Bund|Die Krankenkassen|Die EU|Die Gemeinde bestimmt den Hebesatz selbst.
Welche Haftung hat eine GmbH grundsätzlich?|Beschränkt auf das Gesellschaftsvermögen|Unbeschränkt privat|Nur der Geschäftsführer haftet|Der Staat haftet|Das Mindeststammkapital beträgt 25.000 Euro.
Seit wann gibt es Euro-Bargeld?|2002|1999|2000|2004|Als Buchgeld gab es den Euro schon ab 1999.
Welche dieser Währungen gehört zur Schweiz?|Franken|Krone|Euro|Gulden|Auch Liechtenstein benutzt den Franken.
Was ist eine Rezession nach der üblichen Faustregel?|Zwei Quartale in Folge sinkt das BIP|Ein Monat mit Inflation|Ein Jahr ohne Export|Ein Tag mit Kursverlust|Man spricht dann von einer technischen Rezession.
Was beschreibt Adam Smiths „unsichtbare Hand“?|Eigennutz kann dem Gemeinwohl dienen|Der Staat lenkt heimlich|Schwarzmärkte sind besser|Preise sind immer fair|Das Bild steht für die Selbststeuerung des Marktes.
Wofür steht der Name John Maynard Keynes?|Staat stützt in Krisen die Nachfrage|Vollständiger Rückzug des Staates|Abschaffung des Geldes|Planwirtschaft|In guten Zeiten soll der Staat die Schulden wieder senken.`,
co:`Was ist der Deckungsbeitrag?|Erlös minus variable Kosten|Erlös minus Fixkosten|Gewinn plus Steuern|Umsatz minus Abschreibung|Er deckt zuerst die Fixkosten, danach entsteht Gewinn.
Was sagt der Break-even-Punkt?|Ab hier deckt der Erlös alle Kosten|Hier ist der Gewinn am höchsten|Hier sind die Stückkosten null|Ab hier fallen Steuern an|Menge = Fixkosten geteilt durch Deckungsbeitrag pro Stück.
Wofür steht EBIT?|Ergebnis vor Zinsen und Steuern|Ergebnis nach Steuern|Ergebnis vor Abschreibungen|Umsatz nach Rabatten|Earnings Before Interest and Taxes.
Was unterscheidet EBITDA von EBIT?|Abschreibungen sind nicht abgezogen|Steuern sind schon abgezogen|Zinsen sind schon abgezogen|Umsatz ist netto|D und A stehen für Depreciation und Amortization.
Warum ist EBITDA kein echter Cashflow?|Working Capital, Investitionen, Steuern und Zinsen fehlen|Es enthält keine Personalkosten|Es wird nur jährlich berechnet|Es enthält nur Barverkäufe|Ein Unternehmen mit gutem EBITDA kann trotzdem Geld verlieren.
Wie ist der ROI im DuPont-Schema aufgebaut?|Umsatzrendite mal Kapitalumschlag|Umsatz mal Gewinn|Eigenkapital durch Umsatz|Cashflow mal Zinssatz|So sieht man, ob Marge oder Kapitalbindung das Problem ist.
Was gehört zum Working Capital?|Umlaufvermögen minus kurzfristige Verbindlichkeiten|Anlagevermögen minus Eigenkapital|Umsatz minus Kosten|Alle langfristigen Kredite|Hohe Vorräte und Forderungen binden Geld.
Was misst DSO?|Tage, bis Kunden im Schnitt zahlen|Tage, bis Lieferanten bezahlt werden|Tage der Lagerung|Tage bis zum Monatsabschluss|Days Sales Outstanding. Weniger Tage heißt: Geld kommt schneller.
Wie berechnet man den Cash Conversion Cycle?|DIO + DSO − DPO|DSO + DPO − DIO|DIO − DSO − DPO|DPO + DIO − DSO|Lagerdauer plus Kundenziel minus Lieferantenziel.
Was ist ein Forecast im Unterschied zum Budget?|Aktuelle Erwartung statt festes Ziel|Er ist immer höher|Er gilt nur für Kosten|Er ersetzt den Abschluss|Ein Forecast sollte ehrlich sein, auch wenn er das Budget verfehlt.
Was ist ein Rolling Forecast?|Vorschau mit gleich langem, mitlaufendem Zeitraum|Ein einmaliger Jahresplan|Eine Prognose ohne Zahlen|Die Summe aller Budgets|Zum Beispiel immer die nächsten 12 bis 18 Monate.
Was bedeutet Zero-Based Budgeting?|Jede Ausgabe wird neu begründet|Das Budget ist null|Vorjahr plus 2 %|Nur Fixkosten werden geplant|Das Vorjahr gilt nicht automatisch als Grundlage.
Was sind Gemeinkosten?|Kosten, die einem Produkt nicht direkt zurechenbar sind|Alle variablen Kosten|Kosten der Gemeinde|Nur Personalkosten|Beispiele: Miete, IT, Verwaltung. Man verteilt sie über Schlüssel.
Was sind Sunk Costs?|Bereits angefallene, nicht rückholbare Kosten|Künftige Fixkosten|Gesunkene Einkaufspreise|Kosten der Entsorgung|Für neue Entscheidungen sollten sie keine Rolle spielen.
Was sind kalkulatorische Kosten?|Kosten ohne gleich hohen Aufwand in der Buchhaltung|Geschätzte Steuern|Kosten der Kalkulationssoftware|Rundungsdifferenzen|Zum Beispiel kalkulatorischer Unternehmerlohn oder Eigenkapitalzinsen.
Was zeigt ein BAB?|Verteilung der Gemeinkosten auf Kostenstellen|Alle offenen Rechnungen|Den Bestand an Bargeld|Die Bewertung von Aktien|BAB steht für Betriebsabrechnungsbogen.
Welche Frage beantwortet die Kostenstellenrechnung?|Wo sind Kosten angefallen?|Welche Kosten sind angefallen?|Wofür sind Kosten angefallen?|Wann werden Kosten bezahlt?|Kostenarten: welche. Kostenträger: wofür.
Was bedeutet ein positiver Kapitalwert (NPV)?|Die Investition bringt mehr als den geforderten Zins|Die Investition ist steuerfrei|Die Investition zahlt sich sofort zurück|Der Zins ist negativ|Er rechnet alle Zahlungen auf heute um.
Was ist der interne Zinsfuß (IRR)?|Zinssatz, bei dem der Kapitalwert null ist|Zinssatz der Hausbank|Durchschnittliche Inflationsrate|Zins für Kredite im Konzern|Bei wechselnden Vorzeichen kann es mehrere Lösungen geben.
Was beschreibt der WACC?|Gewichtete durchschnittliche Kapitalkosten|Wachstum der Kosten|Wert aller Aktiva|Wöchentliche Abweichung|Eigen- und Fremdkapitalkosten nach ihrem Anteil.
Was zeigt der Economic Value Added (EVA)?|Gewinn nach Abzug der Kapitalkosten|Umsatz nach Rabatten|Aktienkurs mal Anzahl|Cashflow vor Investitionen|Positiv heißt: Es wurde mehr verdient als das Kapital kostet.
Was ist der Free Cashflow vereinfacht?|Operativer Cashflow minus Investitionen|Umsatz minus Steuern|Gewinn plus Dividende|Bankguthaben plus Kredite|Er steht für Tilgung, Dividenden oder Zukäufe bereit.
Ein Lieferant wird später bezahlt. Was passiert mit dem operativen Cashflow?|Er steigt vorerst|Er sinkt|Er bleibt gleich|Er wird zur Abschreibung|Der Gewinn ändert sich dadurch nicht.
Wie wirkt eine Abschreibung direkt auf das Bankkonto?|Gar nicht|Sie senkt es|Sie erhöht es|Sie sperrt es|Sie senkt den Gewinn, aber es fließt kein Geld.
Was ist eine Rückstellung?|Verpflichtung mit unsicherer Höhe oder Fälligkeit|Rücklage aus Gewinnen|Geld auf einem Sperrkonto|Vorauszahlung eines Kunden|Rückstellungen sind Fremdkapital, Rücklagen Eigenkapital.
Welche Grundidee hat das Vorsichtsprinzip im HGB?|Verluste früh, Gewinne erst bei Realisierung zeigen|Gewinne möglichst früh zeigen|Alle Werte zu Marktpreisen ansetzen|Nur Bargeld zählt|Fachlich: Imparitäts- und Realisationsprinzip.
Was bedeutet Accrual oder Abgrenzung im Monatsabschluss?|Aufwand gehört in den Monat der Leistung|Aufwand gehört in den Monat der Zahlung|Aufwand wird nie gebucht|Nur Umsätze werden gebucht|Die Rechnung kann später kommen.
Was zeigt ein Wasserfalldiagramm am besten?|Schritte von einem Wert zum anderen|Anteile an einem Ganzen|Zusammenhang zweier Größen|Verteilung von Messwerten|Typisch: vom Budget-EBIT zum Ist-EBIT.
Was ist ein Leading Indicator?|Kennzahl, die künftige Entwicklung andeutet|Kennzahl des Marktführers|Größte Kennzahl im Bericht|Kennzahl aus dem Vorjahr|Beispiel: Auftragseingang vor dem Umsatz.
Welche vier Perspektiven hat die klassische Balanced Scorecard?|Finanzen, Kunden, Prozesse, Lernen und Entwicklung|Umsatz, Kosten, Gewinn, Steuern|Einkauf, Produktion, Vertrieb, IT|Markt, Politik, Technik, Umwelt|Sie stammt von Kaplan und Norton.
Was bedeutet Target Costing?|Vom erlaubten Preis zu den Zielkosten rechnen|Kosten plus Aufschlag ergibt den Preis|Kosten zufällig verteilen|Nur Zielkunden beliefern|Marktpreis minus Zielgewinn ergibt die erlaubten Kosten.
Was macht die Prozesskostenrechnung (ABC)?|Verteilt Gemeinkosten nach Aktivitäten|Verteilt Kosten nach dem Alphabet|Erfasst nur Materialkosten|Berechnet nur Steuern|ABC steht für Activity-Based Costing.
Was besagt eine ABC-Analyse im Lager oft?|Wenige Artikel machen den größten Wert aus|Alle Artikel sind gleich wichtig|Alte Artikel sind wertlos|C-Artikel bringen den meisten Umsatz|A-Artikel verdienen deshalb die meiste Aufmerksamkeit.
Welche Preisuntergrenze gilt kurzfristig bei freier Kapazität?|Variable Stückkosten|Volle Stückkosten|Fixkosten pro Stück|Marktpreis plus Marge|Jeder Preis darüber bringt einen positiven Deckungsbeitrag. Auf Dauer müssen alle Kosten gedeckt sein.
Wonach plant man bei einem Engpass das Produktprogramm?|Deckungsbeitrag pro Engpasseinheit|Höchster Verkaufspreis|Höchster Stückgewinn|Geringste Fixkosten|Zum Beispiel Euro pro Maschinenstunde.
Was ist operativer Leverage?|Hohe Fixkosten verstärken Gewinnschwankungen|Mehr Schulden senken das Risiko|Rabatte steigern die Marge|Mehr Personal erhöht die Leistung|Steigt der Umsatz, wächst der Gewinn überproportional, und umgekehrt.
Was unterscheidet IFRS 16 bei den meisten Mietverträgen vom früheren Standard?|Leasing steht beim Mieter in der Bilanz|Leasing ist verboten|Miete ist immer Umsatz|Leasing senkt immer das EBITDA|Das EBITDA steigt dadurch meist, weil Miete zu Abschreibung und Zins wird.
Welche Excel-Funktion ersetzt SVERWEIS flexibler?|XVERWEIS|SUMMEWENN|RUNDEN|TEILERGEBNIS|Sie sucht in jede Richtung und standardmäßig nach genauer Übereinstimmung.
Was macht SUMMEWENNS?|Summiert nach mehreren Bedingungen|Zählt alle Zellen|Sucht den größten Wert|Rundet eine Summe|Zuerst kommt der Summenbereich, danach Bereich und Kriterium im Wechsel.
Marge oder Aufschlag: Einkauf 80 €, Verkauf 100 €. Wie hoch ist die Marge?|20 %|25 %|80 %|15 %|20 von 100 sind 20 % Marge. Der Aufschlag auf 80 € wären 25 %.`,
li:`Wer schrieb „Faust“?|Johann Wolfgang von Goethe|Friedrich Schiller|Heinrich Heine|Thomas Mann|Der erste Teil erschien 1808.
Wer schrieb „Die Räuber“?|Friedrich Schiller|Johann Wolfgang von Goethe|Gotthold Ephraim Lessing|Georg Büchner|Uraufgeführt 1782 in Mannheim.
Wer schrieb „Die Verwandlung“?|Franz Kafka|Hermann Hesse|Bertolt Brecht|Max Frisch|Gregor Samsa erwacht als Ungeziefer.
Wer schrieb „Romeo und Julia“?|William Shakespeare|Charles Dickens|Oscar Wilde|Dante Alighieri|Die Geschichte spielt in Verona.
Wer schrieb den Roman „1984“?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells|Von Huxley stammt „Schöne neue Welt“.
Wer schrieb „Buddenbrooks“?|Thomas Mann|Theodor Fontane|Günter Grass|Heinrich Böll|Der Roman erzählt vom Niedergang einer Lübecker Kaufmannsfamilie.`,
sp:`Was bedeutet „Quintessenz“ heute?|Das Wesentliche|Eine Übertreibung|Ein Widerspruch|Die fünfte Wiederholung|Wörtlich: das fünfte Seiende, neben Feuer, Wasser, Luft und Erde.
Was ist ein Euphemismus?|Eine beschönigende Umschreibung|Eine Übertreibung|Ein Gegensatz|Ein Wortspiel mit Reim|Beispiel: „freisetzen“ statt „entlassen“.
Was ist ein Oxymoron?|Verbindung widersprüchlicher Begriffe|Eine Frage ohne Antwort|Eine Lautmalerei|Ein veraltetes Wort|Beispiel: „bittersüß“ oder „beredtes Schweigen“.
Was bedeutet „ambivalent“?|Zwiespältig|Beidhändig|Eindeutig|Gleichgültig|Man sieht zugleich Gutes und Schlechtes.
Was bedeutet „obsolet“?|Überflüssig, veraltet|Unverschämt|Verpflichtend|Verborgen|Vom lateinischen obsolescere, sich abnutzen.
Welcher Satz ist richtig geschrieben?|Ich weiß, dass er kommt.|Ich weiß, das er kommt.|Ich weiss das, er kommt dass.|Ich weiß dass, er kommt.|„das“ steht, wenn man „welches“ oder „dieses“ einsetzen kann.
Wie schreibt man es richtig?|Rhythmus|Rythmus|Rhytmus|Rythmuss|Aus dem Griechischen, mit zweimal h.
Wie schreibt man es richtig?|Standard|Standart|Standarrt|Standdard|Die Standarte mit t ist eine Fahne.
Wie lautet die Mehrzahl von „Atlas“?|Atlanten|Atlen|Atlässe|Atli|Auch „Atlasse“ ist erlaubt.
Welcher Fall folgt auf „wegen“ in der Standardsprache?|Genitiv|Akkusativ|Nominativ|Kein Fall|„wegen des Wetters“. Mit Dativ gilt es als umgangssprachlich.
Aus welcher Sprache stammt das Wort „Algebra“?|Arabisch|Griechisch|Latein|Persisch|Von al-dschabr, etwa: das Zusammenfügen.
Was heißt „carpe diem“?|Nutze den Tag|Ich kam, sah, siegte|Im Wein liegt Wahrheit|Der Würfel ist gefallen|Der Ausspruch stammt von Horaz.`,
po:`Wer wählt den Bundeskanzler?|Der Bundestag|Das Volk direkt|Der Bundesrat|Die Bundesversammlung|Die Bundesversammlung wählt den Bundespräsidenten.
Welche Vertretung haben die Länder auf Bundesebene?|Bundesrat|Bundestag|Bundesversammlung|Bundeskartellamt|Er wirkt an vielen Gesetzen mit.
Mit wie viel Prozent der Zweitstimmen gilt bei der Bundestagswahl die Sperrklausel?|5 %|3 %|4 %|10 %|Es gibt Ausnahmen, etwa für nationale Minderheiten.
Welches Gericht prüft Gesetze am Grundgesetz?|Bundesverfassungsgericht|Bundesgerichtshof|Bundesfinanzhof|Europäischer Gerichtshof|Es sitzt in Karlsruhe, der Bundesgerichtshof auch.
Was heißt Gewaltenteilung?|Trennung von Gesetzgebung, Regierung und Rechtsprechung|Trennung von Staat und Kirche|Aufteilung in Bundesländer|Trennung von Polizei und Militär|Die drei Gewalten sollen sich gegenseitig kontrollieren.`,
er:`Wie viele Bit hat ein Byte?|8|4|10|16|Ein Byte kann damit 256 verschiedene Werte darstellen.
Welche Zahl ist 1010 im Binärsystem?|10|8|12|20|8 + 0 + 2 + 0 = 10.
Welcher Teil eines Autos mit Verbrennungsmotor lädt im Betrieb die Batterie?|Lichtmaschine|Anlasser|Zündkerze|Vergaser|Der Anlasser verbraucht Strom, um den Motor zu starten.`
};
/* Hauptstädte: Land,Hauptstadt je Region. Falsche Antworten kommen aus derselben Region. */
const CAPS=[
'Frankreich,Paris;Spanien,Madrid;Portugal,Lissabon;Italien,Rom;Belgien,Brüssel;Niederlande,Amsterdam;Dänemark,Kopenhagen;Schweden,Stockholm;Norwegen,Oslo;Finnland,Helsinki;Island,Reykjavík;Irland,Dublin;Österreich,Wien;Polen,Warschau;Tschechien,Prag;Griechenland,Athen',
'Slowakei,Bratislava;Ungarn,Budapest;Rumänien,Bukarest;Bulgarien,Sofia;Serbien,Belgrad;Kroatien,Zagreb;Slowenien,Ljubljana;Albanien,Tirana;Nordmazedonien,Skopje;Montenegro,Podgorica;Estland,Tallinn;Lettland,Riga;Litauen,Vilnius;Ukraine,Kyjiw;Moldau,Chișinău;Belarus,Minsk',
'Japan,Tokio;China,Peking;Südkorea,Seoul;Thailand,Bangkok;Vietnam,Hanoi;Indien,Neu-Delhi;Pakistan,Islamabad;Philippinen,Manila;Mongolei,Ulaanbaatar;Nepal,Kathmandu;Kambodscha,Phnom Penh;Bangladesch,Dhaka;Iran,Teheran;Irak,Bagdad;Saudi-Arabien,Riad;Türkei,Ankara;Jordanien,Amman;Georgien,Tiflis;Usbekistan,Taschkent;Kasachstan,Astana',
'Ägypten,Kairo;Marokko,Rabat;Tunesien,Tunis;Algerien,Algier;Kenia,Nairobi;Äthiopien,Addis Abeba;Ghana,Accra;Nigeria,Abuja;Senegal,Dakar;Namibia,Windhoek;Angola,Luanda;Uganda,Kampala;Ruanda,Kigali;Madagaskar,Antananarivo;Simbabwe,Harare;Mosambik,Maputo',
'USA,Washington D.C.;Kanada,Ottawa;Mexiko,Mexiko-Stadt;Kuba,Havanna;Brasilien,Brasília;Argentinien,Buenos Aires;Peru,Lima;Kolumbien,Bogotá;Venezuela,Caracas;Ecuador,Quito;Uruguay,Montevideo;Paraguay,Asunción;Chile,Santiago de Chile;Costa Rica,San José;Jamaika,Kingston;Australien,Canberra;Neuseeland,Wellington',
'Bayern,München;Baden-Württemberg,Stuttgart;Hessen,Wiesbaden;Rheinland-Pfalz,Mainz;Saarland,Saarbrücken;Nordrhein-Westfalen,Düsseldorf;Niedersachsen,Hannover;Schleswig-Holstein,Kiel;Mecklenburg-Vorpommern,Schwerin;Brandenburg,Potsdam;Sachsen-Anhalt,Magdeburg;Sachsen,Dresden;Thüringen,Erfurt'];
