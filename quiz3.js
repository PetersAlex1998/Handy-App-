'use strict';
/* Weitere Einzelfragen fürs Gamecenter. Zeile wie in quiz.js: Frage|Richtig|Falsch|Falsch|Falsch|Erklärung */
const QUIZ_MORE={
po:`Welches dieser Bundesländer ist ein Stadtstaat?|Bremen|Saarland|Hessen|Thüringen|Die beiden anderen sind Berlin und Hamburg.
Welches ist das flächengrößte Bundesland?|Bayern|Niedersachsen|Baden-Württemberg|Nordrhein-Westfalen|Die meisten Menschen leben dagegen in Nordrhein-Westfalen.
Wie viele Kantone hat die Schweiz?|26|16|20|23|Jeder Kanton hat eine eigene Verfassung und ein eigenes Parlament.
Wie viele Bundesländer hat Österreich?|9|7|12|16|Das größte nach Fläche ist Niederösterreich.
Wie lange dauert eine reguläre Amtszeit des US-Präsidenten?|4 Jahre|5 Jahre|6 Jahre|7 Jahre|Gewählt wird im November, die Amtseinführung ist am 20. Januar.
Wie lange dauert eine Amtszeit im US-Senat?|6 Jahre|2 Jahre|4 Jahre|8 Jahre|Im Repräsentantenhaus sind es nur zwei Jahre.
Wie viele Mitglieder hat der Supreme Court der USA?|9|7|11|12|Sie werden auf Lebenszeit ernannt.
In welchem Gebäude tagt der US-Kongress?|Kapitol|Weißes Haus|Pentagon|Lincoln Memorial|Im Pentagon sitzt das Verteidigungsministerium.
Was ist ein Volksentscheid?|Das Volk stimmt direkt über eine Sachfrage ab|Das Volk wählt den Kanzler|Das Parlament löst sich auf|Ein Gericht hebt ein Gesetz auf|In den Bundesländern gibt es ihn, auf Bundesebene nur in engen Ausnahmefällen.
Was sind Überhangmandate?|Mehr Direktmandate, als einer Partei nach Zweitstimmen zustehen|Sitze für Nachrücker|Stimmen aus der Briefwahl|Mandate für fraktionslose Abgeordnete|Mit der Wahlrechtsreform von 2023 wurden sie für den Bundestag abgeschafft.
Was ist ein Veto?|Ein Einspruch, der einen Beschluss verhindert|Eine Stimmenthaltung|Eine Mehrheit von zwei Dritteln|Ein Antrag auf Vertagung|Lateinisch für: ich verbiete.
Welche Mehrheit braucht eine Änderung des Grundgesetzes?|Zwei Drittel in Bundestag und Bundesrat|Einfache Mehrheit im Bundestag|Drei Viertel im Bundestag|Zwei Drittel der Bundesländer|Die Grundsätze aus Artikel 1 und 20 dürfen gar nicht geändert werden.
Was schützt das Briefgeheimnis aus Artikel 10 auch?|Telefonate|Testamente|Steuererklärungen|Geschäftsideen|Artikel 10 schützt das Brief-, Post- und Fernmeldegeheimnis.
Wer leitet die Sitzungen des Bundestags?|Der Bundestagspräsident|Der Bundeskanzler|Der Bundespräsident|Der Fraktionschef der größten Partei|Protokollarisch ist es das zweithöchste Amt im Staat.
Welches Land hat kein einheitliches Verfassungsdokument?|Vereinigtes Königreich|Frankreich|Italien|Spanien|Die britische Verfassung besteht aus vielen Gesetzen, Urteilen und Gewohnheiten.
In welcher Stadt hat das Europäische Parlament seinen offiziellen Sitz?|Straßburg|Brüssel|Luxemburg|Den Haag|Viele Sitzungen finden trotzdem in Brüssel statt.
Mit welchem Vertrag wurde 1992 die Europäische Union beschlossen?|Vertrag von Maastricht|Vertrag von Lissabon|Römische Verträge|Vertrag von Nizza|In Kraft trat er am 1. November 1993.
Was macht der Bundesrechnungshof?|Er prüft, wie der Bund mit Geld umgeht|Er legt die Steuersätze fest|Er druckt Banknoten|Er zahlt Renten aus|Seine Mitglieder sind unabhängig wie Richter.
Wie oft wird der Bundestag regulär gewählt?|Alle 4 Jahre|Alle 3 Jahre|Alle 5 Jahre|Alle 6 Jahre|Vorgezogene Wahlen sind nur unter engen Bedingungen möglich.
Wie oft wird das Europäische Parlament gewählt?|Alle 5 Jahre|Alle 4 Jahre|Alle 6 Jahre|Alle 7 Jahre|Die erste Direktwahl war 1979.
Wer wählt den Bundespräsidenten?|Die Bundesversammlung|Der Bundestag allein|Das Volk direkt|Der Bundesrat|Sie besteht aus dem Bundestag und gleich vielen Mitgliedern, die die Länder bestimmen.
Wie lange dauert eine Amtszeit des Bundespräsidenten?|5 Jahre|4 Jahre|6 Jahre|7 Jahre|Eine direkte Wiederwahl ist nur einmal möglich.
Wer schlägt die Bundesminister vor?|Der Bundeskanzler|Der Bundesrat|Der Bundestagspräsident|Das Volk|Ernannt werden sie vom Bundespräsidenten.
Welche Stimme entscheidet bei der Bundestagswahl über die Sitzverteilung?|Die Zweitstimme|Die Erststimme|Beide zu gleichen Teilen|Keine von beiden|Mit der Erststimme wählt man eine Person im Wahlkreis.
Was steht in Artikel 1 des Grundgesetzes am Anfang?|Die Würde des Menschen ist unantastbar|Alle Menschen sind vor dem Gesetz gleich|Eigentum verpflichtet|Die Wohnung ist unverletzlich|Die Gleichheit steht in Artikel 3, das Eigentum in Artikel 14.
Wie viele ständige Mitglieder hat der UN-Sicherheitsrat?|5|7|10|15|USA, Russland, China, Frankreich und Großbritannien. Dazu kommen zehn wechselnde Mitglieder.
Welches Land ist kein ständiges Mitglied im UN-Sicherheitsrat?|Deutschland|Frankreich|China|Russland|Deutschland war aber mehrmals für zwei Jahre gewählt.
Wie viele Sterne hat die Europaflagge?|12|15|27|10|Die Zahl hat nichts mit der Zahl der Mitglieder zu tun.
Welches Land trat 2020 aus der EU aus?|Vereinigtes Königreich|Norwegen|Schweiz|Island|Norwegen, die Schweiz und Island waren nie Mitglied.
Welches dieser Länder ist kein EU-Mitglied?|Norwegen|Schweden|Finnland|Dänemark|Norwegen gehört aber zum Europäischen Wirtschaftsraum.
Was regelt das Schengener Abkommen vor allem?|Wegfall von Grenzkontrollen|Gemeinsame Währung|Gemeinsame Armee|Einheitliche Steuern|Auch Nicht-EU-Länder wie die Schweiz sind dabei.
Welche Länder gründeten 1951 die Montanunion mit?|Frankreich, Deutschland, Italien und Benelux|Deutschland, Österreich und Schweiz|Großbritannien, Spanien und Portugal|Polen, Ungarn und Tschechien|Sie war ein Vorläufer der heutigen EU.
Was besagt Artikel 5 des NATO-Vertrags?|Ein Angriff auf einen gilt als Angriff auf alle|Alle zahlen gleich viel|Jeder darf austreten|Atomwaffen sind verboten|Er wurde bisher einmal ausgerufen, nach dem 11. September 2001.
In welchem Jahr trat die Bundesrepublik der NATO bei?|1955|1949|1961|1973|Die NATO selbst wurde 1949 gegründet.
Wie viele Kammern hat der US-Kongress?|2|1|3|4|Senat und Repräsentantenhaus.
Wie viele Senatoren entsendet jeder US-Bundesstaat?|2|1|4|Je nach Einwohnerzahl|Bei 50 Staaten sind das 100 Senatoren.
Wie oft kann man in den USA höchstens zum Präsidenten gewählt werden?|Zweimal|Einmal|Dreimal|Unbegrenzt|Das regelt der 22. Zusatzartikel. Roosevelt wurde vorher viermal gewählt.
Welches Tier steht für die Demokraten in den USA?|Esel|Elefant|Adler|Bär|Der Elefant steht für die Republikaner.
Wie heißt das Parlament in Israel?|Knesset|Sejm|Duma|Riksdag|Es hat 120 Sitze.
Wie heißt das Unterhaus im polnischen Parlament?|Sejm|Knesset|Storting|Cortes|Die zweite Kammer ist der Senat.
Wie heißt das Parlament von Norwegen?|Storting|Riksdag|Folketing|Althing|Riksdag heißt es in Schweden, Folketing in Dänemark, Althing in Island.
Wo sitzt der Premierminister des Vereinigten Königreichs?|10 Downing Street|Buckingham Palace|Westminster Abbey|Scotland Yard|Im Buckingham Palace residiert der König.
In welchem Palast residiert der französische Präsident?|Élysée-Palast|Schloss Versailles|Louvre|Palais Bourbon|Im Palais Bourbon tagt die Nationalversammlung.
Was ist eine Minderheitsregierung?|Eine Regierung ohne eigene Mehrheit im Parlament|Eine Regierung von Minderheiten|Eine Regierung mit nur einem Minister|Eine Regierung auf Probe|Sie braucht für jedes Gesetz Stimmen von anderen.
Wozu dient ein Untersuchungsausschuss?|Missstände aufklären|Wahlen auszählen|Gesetze unterschreiben|Richter ausbilden|Er kann Zeugen vernehmen und Akten anfordern.
Was ist das konstruktive Misstrauensvotum?|Abwahl nur mit gleichzeitiger Wahl eines Nachfolgers|Abstimmung über ein Gesetz|Rücktritt eines Ministers|Volksabstimmung über die Regierung|1982 löste Helmut Kohl so Helmut Schmidt ab.
Ab welchem Alter darf man den Bundestag wählen?|18|16|17|21|Bei einigen Landtagswahlen und bei der Europawahl geht es ab 16.
Wer muss Bundesgesetze am Ende unterschreiben?|Der Bundespräsident|Der Bundestagspräsident|Der Innenminister|Der Bundesratspräsident|Danach werden sie im Bundesgesetzblatt verkündet.
Welche Farben hat die deutsche Flagge von oben nach unten?|Schwarz, Rot, Gold|Schwarz, Gold, Rot|Rot, Schwarz, Gold|Gold, Rot, Schwarz|Die Farben wurden schon 1832 beim Hambacher Fest getragen.
Welche Strophe des Deutschlandlieds ist die Nationalhymne?|Die dritte|Die erste|Die zweite|Alle drei|Sie beginnt mit „Einigkeit und Recht und Freiheit“.
Wer schrieb den Text des Deutschlandlieds?|Hoffmann von Fallersleben|Friedrich Schiller|Ernst Moritz Arndt|Joseph Haydn|Er entstand 1841 auf Helgoland. Die Melodie ist von Haydn.
Welche Versicherung gehört nicht zur gesetzlichen Sozialversicherung?|Haftpflichtversicherung|Krankenversicherung|Rentenversicherung|Unfallversicherung|Dazu gehören auch Pflege- und Arbeitslosenversicherung.
Was bedeutet das Umlageverfahren der Rente?|Heutige Beiträge zahlen heutige Renten|Jeder spart für sich selbst|Der Staat legt alles in Aktien an|Renten werden ausgelost|Dazu kommt ein Zuschuss aus Steuern.
Was bedeutet Subsidiarität?|Aufgaben erledigt möglichst die kleinste zuständige Ebene|Alles wird zentral entschieden|Jeder erhält gleich viel Geld|Gerichte entscheiden über Gesetze|Das ist auch ein Grundsatz der EU.
Wer hat in Friedenszeiten die Befehlsgewalt über die Bundeswehr?|Der Verteidigungsminister|Der Bundespräsident|Der Bundestagspräsident|Der Generalinspekteur|Im Verteidigungsfall geht die Befehlsgewalt auf den Bundeskanzler über.
Was entscheidet der Europäische Rat?|Die politischen Leitlinien der EU|Einzelne Strafprozesse|Den Leitzins|Die Preise für Strom|Dort treffen sich die Staats- und Regierungschefs.
Welches dieser Länder hat die älteste noch gültige Verfassung?|USA|Frankreich|Deutschland|Italien|Sie trat 1789 in Kraft.
Was ist ein Doppelpass im politischen Sinn?|Doppelte Staatsangehörigkeit|Ein Pass für zwei Personen|Ein Ersatzpass|Ein Diplomatenvisum|In Deutschland ist sie seit 2024 allgemein möglich.`,
ge:`Welche Schrift benutzten die Sumerer?|Keilschrift|Hieroglyphen|Runen|Lateinische Schrift|Sie wurde mit einem Griffel in Ton gedrückt.
Wie hieß der Handelsweg zwischen China und dem Mittelmeer?|Seidenstraße|Bernsteinstraße|Via Appia|Salzstraße|Die Bernsteinstraße verband Ostsee und Mittelmeer.
Was war der Limes?|Grenzanlage der Römer|Römische Münze|Römischer Tempel|Germanischer Stamm|In Deutschland ist er etwa 550 km lang und Welterbe.
Welches Volk gründete Karthago?|Phönizier|Griechen|Ägypter|Perser|Die Stadt lag im heutigen Tunesien.
Wie hießen die Kriege zwischen Rom und Karthago?|Punische Kriege|Perserkriege|Gallische Kriege|Peloponnesischer Krieg|Karthago wurde 146 v. Chr. zerstört.
Wer kämpfte im Peloponnesischen Krieg gegeneinander?|Athen und Sparta|Rom und Karthago|Griechen und Perser|Troja und Mykene|Sparta gewann 404 v. Chr.
Aus welcher Region kamen die Wikinger?|Skandinavien|Balkan|Iberische Halbinsel|Kaukasus|Sie erreichten um das Jahr 1000 sogar Nordamerika.
Wer erreichte rund 500 Jahre vor Kolumbus Amerika?|Leif Eriksson|Marco Polo|Amerigo Vespucci|James Cook|Reste einer Siedlung fand man in Neufundland.
Nach wem ist Amerika benannt?|Amerigo Vespucci|Christoph Kolumbus|Hernán Cortés|Francisco Pizarro|Der Name erschien 1507 auf einer Karte von Martin Waldseemüller.
Welches Volk baute Machu Picchu?|Inka|Maya|Azteken|Olmeken|Wahrscheinlich im 15. Jahrhundert.
Wie hieß die Hauptstadt der Azteken?|Tenochtitlán|Cusco|Tikal|Teotihuacán|Auf ihren Ruinen entstand Mexiko-Stadt.
Was war der Auslöser des Trojanischen Krieges in der Sage?|Der Raub der Helena|Ein gestohlenes Pferd|Ein Streit um Gold|Eine Sonnenfinsternis|Paris brachte sie nach Troja.
Was ist ein Lehen im Mittelalter?|Land, das gegen Treue und Dienst verliehen wurde|Eine Steuer an die Kirche|Eine Art Rüstung|Ein Markttag|Der Empfänger war der Vasall.
Was war der „Zehnt“?|Abgabe an die Kirche|Zehntes Gebot|Zehntägiger Dienst|Kupfermünze|Ein Zehntel der Erträge.
Wer durfte den deutschen König im Spätmittelalter wählen?|Die Kurfürsten|Der Papst allein|Alle Bürger|Die Hansestädte|Zunächst waren es sieben.
Was verkündete die Kopernikanische Wende?|Die Erde kreist um die Sonne|Die Erde ist eine Scheibe|Der Mond ist ein Planet|Die Sterne sind Löcher im Himmel|Kopernikus veröffentlichte sein Werk 1543.
Was wollten die Hugenotten?|Protestantischen Glauben in Frankreich leben|Die Monarchie abschaffen|Amerika besiedeln|Den Papst wählen|Viele flohen nach 1685, auch nach Preußen.
Mit welchem Satz verbindet man Ludwig XIV.?|Der Staat bin ich|Sollen sie doch Kuchen essen|Hier stehe ich, ich kann nicht anders|Ich kam, sah und siegte|Ob er ihn wirklich sagte, ist nicht belegt.
Was forderten die Revolutionäre in Frankreich 1789 als Losung?|Freiheit, Gleichheit, Brüderlichkeit|Brot, Land, Frieden|Einigkeit, Recht, Freiheit|Gott, Kaiser, Vaterland|„Brot, Land, Frieden“ stammt aus der Russischen Revolution.
Auf welche Insel wurde Napoleon zuerst verbannt?|Elba|Korsika|St. Helena|Malta|Von dort kehrte er 1815 noch einmal zurück.
Auf welcher Insel wurde Napoleon geboren?|Korsika|Sardinien|Elba|Sizilien|1769 in Ajaccio.
Welche Stadt war 1848/49 Sitz der ersten deutschen Nationalversammlung?|Frankfurt|Weimar|Berlin|Köln|Sie tagte in der Paulskirche.
Welches Land verkaufte Alaska 1867 an die USA?|Russland|Kanada|Großbritannien|Japan|Für 7,2 Millionen Dollar.
Was wurde auf der Berliner Konferenz 1884/85 verhandelt?|Aufteilung Afrikas unter Kolonialmächten|Ende des Ersten Weltkriegs|Teilung Berlins|Gründung der EU|Afrikaner waren nicht vertreten.
Welche Mächte bildeten vor dem Ersten Weltkrieg die Triple Entente?|Frankreich, Großbritannien, Russland|Deutschland, Österreich-Ungarn, Italien|USA, Japan, China|Spanien, Portugal, Belgien|Die zweite Gruppe war der Dreibund.
Welche Schlacht von 1916 steht besonders für den Stellungskrieg?|Verdun|Waterloo|Stalingrad|Tannenberg|Sie dauerte rund zehn Monate.
Wer wurde 1919 erster Reichspräsident?|Friedrich Ebert|Paul von Hindenburg|Gustav Stresemann|Philipp Scheidemann|Scheidemann rief 1918 die Republik aus.
Wie hieß das Gesetz, mit dem Hitler 1933 das Parlament entmachtete?|Ermächtigungsgesetz|Notstandsgesetz|Sozialistengesetz|Reichsgesetz|Nur die SPD stimmte dagegen, die KPD war schon ausgeschaltet.
Welche Schlacht gilt 1942/43 als Wendepunkt an der Ostfront?|Stalingrad|Leningrad|Kursk|Minsk|Die 6. Armee kapitulierte Anfang 1943.
Wo trafen sich 1945 Truman, Stalin und Churchill nach Kriegsende in Europa?|Potsdam|Jalta|Teheran|Casablanca|In Jalta war Roosevelt dabei, im Februar 1945. Churchill wurde während der Konferenz abgelöst.
An welchem Tag endete der Zweite Weltkrieg in Europa?|8. Mai 1945|1. September 1945|20. April 1945|6. Juni 1944|In Asien endete er am 2. September 1945.
Wie hieß das US-Hilfsprogramm für Europa nach dem Krieg?|Marshallplan|Morgenthau-Plan|New Deal|Dawes-Plan|Es lief von 1948 bis 1952.
Welche Besatzungszonen gab es in Deutschland nach 1945?|Amerikanische, britische, französische, sowjetische|Nur amerikanische und sowjetische|Amerikanische, britische, polnische|Britische, französische, italienische|Aus den drei Westzonen wurde die Bundesrepublik.
Wie hieß der Geheimdienst der DDR kurz?|Stasi|KGB|Gestapo|CIA|Offiziell: Ministerium für Staatssicherheit.
Wer führte die DDR von 1971 bis 1989?|Erich Honecker|Walter Ulbricht|Egon Krenz|Hans Modrow|Krenz folgte ihm nur für wenige Wochen.
Was waren die Montagsdemonstrationen 1989?|Friedlicher Protest in der DDR|Streiks der Bergleute|Feiern zum 40. Jahrestag|Fußballkrawalle|Bekannt ist vor allem Leipzig.
Welche Politik trennte in Südafrika Menschen nach Hautfarbe?|Apartheid|Prohibition|Kolonialismus|Perestroika|Sie endete Anfang der 1990er-Jahre.
Was war in den USA während der Prohibition verboten?|Herstellung und Verkauf von Alkohol|Glücksspiel|Tabak|Kino am Sonntag|Von 1920 bis 1933.
Welches Schiff brachte 1620 die Pilgerväter nach Amerika?|Mayflower|Santa María|Victoria|Bounty|Die Santa María war ein Schiff von Kolumbus.
Welche Mauer ließ Kaiser Hadrian bauen?|Einen Grenzwall in Nordengland|Die Stadtmauer von Rom|Eine Mauer in Ägypten|Die Chinesische Mauer|Der Hadrianswall ist rund 117 km lang.`,
ek:`Welches Land hat neben Russland die meisten Nachbarstaaten?|China|Brasilien|Indien|Deutschland|Beide haben je 14 Nachbarn an Land.
Wie viele Zeitzonen nutzt China offiziell?|1|3|5|2|Trotz der Größe gilt überall die Zeit von Peking.
Welcher Kontinent ist der flächenmäßig kleinste?|Australien|Europa|Antarktika|Südamerika|Asien ist der größte.
In welchem Meer liegt Malta?|Mittelmeer|Schwarzes Meer|Rotes Meer|Atlantik|Es liegt südlich von Sizilien.
Welches Meer liegt zwischen Italien und Kroatien?|Adria|Ägäis|Ionisches Meer|Tyrrhenisches Meer|Die Ägäis liegt zwischen Griechenland und der Türkei.
Welche Meerenge trennt England und Frankreich?|Ärmelkanal|Skagerrak|Bosporus|Bering-Straße|An der engsten Stelle sind es etwa 34 km.
Welche Meerenge trennt Asien und Nordamerika?|Beringstraße|Magellanstraße|Straße von Hormus|Straße von Malakka|Sie liegt zwischen Russland und Alaska.
Durch welche Meerenge läuft ein großer Teil des weltweiten Öltransports?|Straße von Hormus|Beringstraße|Straße von Messina|Öresund|Sie verbindet den Persischen Golf mit dem Golf von Oman.
Welche Meere verbindet der Nord-Ostsee-Kanal?|Nordsee und Ostsee|Nordsee und Mittelmeer|Ostsee und Schwarzes Meer|Nordsee und Rhein|Er führt von Brunsbüttel nach Kiel.
Welche Ozeane verbindet der Panamakanal?|Atlantik und Pazifik|Atlantik und Indischer Ozean|Pazifik und Arktischer Ozean|Indischer Ozean und Pazifik|Schiffe werden durch Schleusen rund 26 m angehoben.
Welcher ist der höchste Berg der Welt, vom Meeresspiegel gemessen?|Mount Everest|K2|Kangchendzönga|Mont Blanc|Rund 8.849 m. Der K2 ist der zweithöchste.
Wo liegt der tiefste bekannte Punkt der Meere?|Marianengraben|Sundagraben|Bermudadreieck|Nordsee|Er liegt im Pazifik und ist rund 11.000 m tief.
Welcher See ist nach Fläche der größte der Erde?|Kaspisches Meer|Oberer See|Victoriasee|Baikalsee|Es ist ein Salzsee ohne Verbindung zum Ozean.
Welches Gewässer liegt am tiefsten unter dem Meeresspiegel an Land?|Totes Meer|Kaspisches Meer|Bodensee|Tschadsee|Sein Ufer liegt mehr als 400 m unter dem Meeresspiegel.
Welche Länder teilen sich den Bodensee?|Deutschland, Österreich, Schweiz|Deutschland, Frankreich, Schweiz|Österreich, Italien, Schweiz|Deutschland, Österreich, Liechtenstein|Der Rhein fließt durch ihn hindurch.
Welcher Berg ist der höchste im Harz?|Brocken|Feldberg|Fichtelberg|Kahler Asten|Er ist 1.141 m hoch.
In welchem Mittelgebirge liegt der Feldberg mit 1.493 m?|Schwarzwald|Taunus|Bayerischer Wald|Eifel|Auch im Taunus gibt es einen Großen Feldberg, er ist aber niedriger.
Welche ist die größte deutsche Insel?|Rügen|Usedom|Fehmarn|Sylt|Usedom gehört zu einem kleinen Teil zu Polen.
Welche Insel gehört zu den Nordfriesischen Inseln?|Sylt|Borkum|Norderney|Rügen|Borkum und Norderney sind Ostfriesische Inseln.
Welche deutsche Stadt hat die meisten Einwohner nach Berlin?|Hamburg|München|Köln|Frankfurt am Main|Danach folgen München und Köln.
Welches Bundesland hat die meisten Einwohner?|Nordrhein-Westfalen|Bayern|Baden-Württemberg|Niedersachsen|Rund 18 Millionen Menschen leben dort.
Welches Bundesland ist nach Fläche das kleinste?|Bremen|Hamburg|Saarland|Berlin|Das kleinste Flächenland ist das Saarland.
Welche Flüsse bilden bei Hann. Münden die Weser?|Werra und Fulda|Main und Neckar|Saale und Unstrut|Brigach und Breg|Brigach und Breg bilden die Donau.
Welche drei Flüsse treffen sich in Passau?|Donau, Inn, Ilz|Donau, Isar, Lech|Rhein, Mosel, Lahn|Inn, Salzach, Isar|Deshalb heißt Passau Dreiflüssestadt.
Welcher Fluss mündet am Deutschen Eck in den Rhein?|Mosel|Main|Neckar|Lahn|Das Deutsche Eck liegt in Koblenz.
Was ist ein Atoll?|Ringförmiges Korallenriff|Vulkankrater an Land|Unterirdischer See|Sandbank in einem Fluss|Es umschließt eine Lagune.
Was ist ein Delta?|Verzweigte Flussmündung|Enge Schlucht|Hochgebirgspass|Salzwüste|Das Nildelta ist ein bekanntes Beispiel.
Was ist eine Tundra?|Baumlose Kältesteppe|Tropischer Regenwald|Sandwüste|Moor in Irland|Der Boden ist dort oft dauerhaft gefroren.
Wie heißen die Nadelwälder im Norden Russlands und Kanadas?|Taiga|Savanne|Pampa|Macchia|Die Pampa ist eine Grassteppe in Südamerika.
Welcher Regenwald ist der größte der Erde?|Amazonas-Regenwald|Kongobecken|Daintree|Borneo|Er liegt überwiegend in Brasilien.
Wie viele Staaten haben die USA?|50|48|51|52|Alaska und Hawaii kamen 1959 dazu.
Welcher US-Bundesstaat ist der größte?|Alaska|Texas|Kalifornien|Montana|Texas ist der zweitgrößte.
Welches Land liegt vollständig innerhalb von Südafrika?|Lesotho|Eswatini|Botsuana|Namibia|Eswatini grenzt auch an Mosambik.
Welche beiden Länder teilen sich die Insel Hispaniola?|Haiti und Dominikanische Republik|Kuba und Jamaika|Puerto Rico und Bahamas|Trinidad und Tobago|Kolumbus landete dort 1492.
Zu welchem Land gehört Kaliningrad?|Russland|Litauen|Polen|Lettland|Früher hieß die Stadt Königsberg.
Welches sind die drei baltischen Staaten?|Estland, Lettland, Litauen|Estland, Finnland, Lettland|Polen, Litauen, Belarus|Lettland, Litauen, Moldau|Merkhilfe von Nord nach Süd: alphabetisch.
Welche Länder gehören zu Benelux?|Belgien, Niederlande, Luxemburg|Belgien, Norwegen, Luxemburg|Belgien, Neuseeland, Litauen|Bulgarien, Niederlande, Luxemburg|Der Name besteht aus den Anfangsbuchstaben.
Welche Linie liegt auf 0 Grad Länge?|Nullmeridian|Äquator|Datumsgrenze|Wendekreis|Er läuft durch Greenwich in London.
Wie heißt die Hauptinsel Japans, auf der Tokio liegt?|Honshū|Hokkaidō|Kyūshū|Okinawa|Japan besteht aus Tausenden Inseln.
Was ist die Hauptursache von Erdbeben?|Bewegung der Erdplatten|Ebbe und Flut|Gewitter|Erdrotation|Besonders häufig sind sie rund um den Pazifik.`,
na:`Wie viele Zähne hat ein vollständiges Erwachsenengebiss mit Weisheitszähnen?|32|28|30|36|Das Milchgebiss hat 20 Zähne.
Welches ist der größte Muskel des Menschen?|Großer Gesäßmuskel|Bizeps|Zwerchfell|Herz|Er hilft beim Aufstehen und Treppensteigen.
Welcher Muskel ist der wichtigste beim Atmen?|Zwerchfell|Bauchmuskel|Brustmuskel|Herzmuskel|Es trennt Brust- und Bauchraum.
Welches Organ filtert das Blut und bildet Urin?|Niere|Leber|Milz|Blase|Die meisten Menschen haben zwei davon.
Wie viele Chromosomen hat eine menschliche Körperzelle?|46|23|48|44|Es sind 23 Paare.
Wie oft schlägt das Herz eines Erwachsenen in Ruhe pro Minute meist?|60 bis 100 Mal|20 bis 40 Mal|120 bis 150 Mal|160 bis 200 Mal|Gut Trainierte liegen oft darunter.
Welcher Knochen ist der längste im Körper?|Oberschenkelknochen|Schienbein|Oberarmknochen|Wirbelsäule|Der kleinste ist der Steigbügel im Ohr.
Was produziert die Leber?|Gallenflüssigkeit|Insulin|Adrenalin|Speichel|Sie hilft bei der Verdauung von Fett.
Wogegen helfen Antibiotika?|Bakterien|Viren|Alle Krankheiten|Allergien|Gegen eine Erkältung durch Viren wirken sie nicht.
Welches Tier ist das schnellste an Land?|Gepard|Löwe|Antilope|Windhund|Er schafft kurzzeitig gut 100 km/h.
Welcher Vogel kann rückwärts fliegen?|Kolibri|Schwalbe|Falke|Mauersegler|Er kann auch auf der Stelle schweben.
Welcher ist der größte lebende Vogel?|Strauß|Emu|Kondor|Albatros|Fliegen kann er nicht. Der Albatros hat die größte Spannweite.
Welches Tier hat den höchsten Blutdruck, wegen seines langen Halses?|Giraffe|Elefant|Pferd|Strauß|Das Herz muss das Blut bis zum Kopf pumpen.
Wie viele Beine hat eine Spinne?|8|6|10|12|Insekten haben sechs Beine.
Wie viele Mägen beziehungsweise Magenkammern hat eine Kuh?|4|1|2|3|Pansen, Netzmagen, Blättermagen und Labmagen.
Wo leben Pinguine in freier Natur fast ausschließlich?|Auf der Südhalbkugel|In der Arktis|In Grönland|In Sibirien|Eisbären leben im Norden, sie begegnen sich nie.
Welches Säugetier kann aktiv fliegen?|Fledermaus|Flughörnchen|Koboldmaki|Gleitbeutler|Flughörnchen gleiten nur.
Was ist ein Wirbeltier?|Tier mit Wirbelsäule|Tier mit Schneckenhaus|Tier mit Flügeln|Tier ohne Knochen|Dazu gehören Fische, Amphibien, Reptilien, Vögel und Säugetiere.
Wie nennt man Tiere, die Pflanzen und Fleisch fressen?|Allesfresser|Pflanzenfresser|Fleischfresser|Aasfresser|Schweine und Menschen gehören dazu.
Welcher Baum trägt Eicheln?|Eiche|Buche|Kastanie|Ahorn|Die Früchte der Buche heißen Bucheckern.
Welcher heimische Nadelbaum verliert im Winter seine Nadeln?|Lärche|Fichte|Tanne|Kiefer|Im Herbst werden sie goldgelb.
Woran erkennt man das Alter eines gefällten Baums?|Jahresringe|Blattform|Rindenfarbe|Wurzellänge|Pro Jahr entsteht meist ein Ring.
Welches Pigment macht Blätter grün?|Chlorophyll|Karotin|Melanin|Hämoglobin|Im Herbst wird es abgebaut, dann sieht man andere Farben.
Botanisch gesehen: Was ist die Erdbeere?|Eine Sammelnussfrucht|Eine Beere|Eine Steinfrucht|Eine Kernfrucht|Die kleinen Körner außen sind die Nüsschen. Die Banane ist dagegen eine Beere.
Wie nennt man den Übergang von fest direkt zu gasförmig?|Sublimieren|Kondensieren|Schmelzen|Verdampfen|Trockeneis macht das bei Zimmerbedingungen.
Wie nennt man den Übergang von gasförmig zu flüssig?|Kondensieren|Sublimieren|Erstarren|Schmelzen|Zum Beispiel an einer beschlagenen Scheibe.
Wo liegt der absolute Nullpunkt?|−273,15 °C|−100 °C|0 °C|−459 °C|Das sind 0 Kelvin, kälter geht es nicht.
Wie schnell ist Licht im Vakuum ungefähr?|300.000 km/s|300.000 km/h|30.000 km/s|3.000 km/s|In einer Sekunde käme es mehr als siebenmal um die Erde.
Welche Farbe entsteht, wenn man rotes, grünes und blaues Licht gleich stark mischt?|Weiß|Schwarz|Braun|Violett|So arbeiten Bildschirme.
Warum ist der Himmel blau?|Blaues Licht wird stärker gestreut|Das Meer spiegelt sich|Sauerstoff ist blau|Der Weltraum ist blau|Fachlich: Rayleigh-Streuung.
Welches bekannte Mineral ist das härteste?|Diamant|Quarz|Topas|Korund|Er hat auf der Mohs-Skala den Wert 10.
Welches Gestein entsteht aus abgekühltem Magma oder Lava?|Magmatisches Gestein|Sedimentgestein|Metamorphes Gestein|Kalkstein|Beispiele sind Granit und Basalt.
Aus welchem Gestein wird durch Druck und Hitze Marmor?|Kalkstein|Granit|Sandstein|Basalt|Marmor ist ein metamorphes Gestein.
Welche Schicht der Atmosphäre enthält die Ozonschicht?|Stratosphäre|Troposphäre|Mesosphäre|Exosphäre|Unser Wetter spielt sich in der Troposphäre ab.
Welcher Stern ist der Erde am nächsten?|Die Sonne|Sirius|Polarstern|Proxima Centauri|Nach der Sonne folgt Proxima Centauri mit gut 4 Lichtjahren.
In welcher Galaxie leben wir?|Milchstraße|Andromeda|Magellansche Wolke|Sombrero|Andromeda ist die nächste große Nachbargalaxie.
Was misst ein Lichtjahr?|Entfernung|Zeit|Helligkeit|Geschwindigkeit|Rund 9,5 Billionen Kilometer.
Wie lange braucht der Mond von Vollmond zu Vollmond?|Rund 29,5 Tage|Genau 7 Tage|Rund 24 Tage|Genau 31 Tage|Um die Erde selbst kreist er in rund 27,3 Tagen.
Was passiert bei einer Sonnenfinsternis?|Der Mond steht zwischen Sonne und Erde|Die Erde steht zwischen Sonne und Mond|Die Sonne erlischt kurz|Die Venus verdeckt die Sonne|Steht die Erde dazwischen, ist es eine Mondfinsternis.
Wie viele Planeten hat unser Sonnensystem?|8|7|9|10|Pluto gilt seit 2006 als Zwergplanet.
Welches Gas atmen wir verstärkt aus?|Kohlendioxid|Helium|Wasserstoff|Methan|Ausgeatmete Luft enthält aber auch noch viel Sauerstoff.
Welche Skala gibt die Stärke von Hurrikans an?|Saffir-Simpson-Skala|Richterskala|Mohs-Skala|Beaufort-Skala|Sie reicht von 1 bis 5.
Wovon sprechen wir bei DNA-Bausteinen A, T, G und C?|Basen|Eiweißen|Fetten|Vitaminen|Adenin, Thymin, Guanin und Cytosin.
Was ist ein Isotop?|Atomsorte mit anderer Neutronenzahl|Atom ohne Elektronen|Verbindung zweier Metalle|Geladenes Molekül|Das Element bleibt gleich, weil die Protonenzahl gleich ist.
Welche Ladung hat ein Elektron?|Negativ|Positiv|Keine|Wechselnd|Protonen sind positiv, Neutronen neutral.
Aus welchen Metallen besteht Bronze hauptsächlich?|Kupfer und Zinn|Kupfer und Zink|Eisen und Kohlenstoff|Gold und Silber|Kupfer und Zink ergeben Messing.
Was besagt Newtons drittes Gesetz?|Kraft gleich Gegenkraft|Energie geht verloren|Schwere Dinge fallen schneller|Licht ist langsam|Im Vakuum fallen eine Feder und ein Hammer gleich schnell.
Was entsteht beim Rosten von Eisen?|Eisenoxid|Eisenchlorid|Stahl|Kohle|Dafür braucht es Sauerstoff und Wasser.`,
er:`Wofür steht „Bit“ in der Informatik?|Binary Digit|Basic Information Table|Byte in Transfer|Built-in Text|Ein Bit kann genau zwei Zustände haben: 0 oder 1.
Was misst die Einheit Watt?|Leistung|Spannung|Stromstärke|Widerstand|1.000 Watt über eine Stunde ergeben eine Kilowattstunde.
Was macht ein Katalysator im Auto?|Er wandelt giftige Abgase um|Er erhöht die Leistung|Er kühlt den Motor|Er filtert das Öl|Aus Kohlenmonoxid wird zum Beispiel Kohlendioxid.
Woraus besteht Messing?|Kupfer und Zink|Kupfer und Zinn|Eisen und Nickel|Aluminium und Kupfer|Kupfer und Zinn ergeben Bronze.
Warum rostet Edelstahl kaum?|Chrom bildet eine schützende Schicht|Er enthält kein Eisen|Er ist mit Lack überzogen|Er ist magnetisch|Die hauchdünne Oxidschicht erneuert sich bei Kratzern von selbst.
Was nutzt ein Mikrowellenherd, um Essen zu erhitzen?|Elektromagnetische Wellen|Ultraschall|Infrarotlampen|Radioaktive Strahlung|Sie bringen vor allem die Wassermoleküle in Bewegung.
Wie orten Radargeräte ein Objekt?|Mit reflektierten Funkwellen|Mit Schallwellen im Wasser|Mit Wärmebildern|Mit Magnetfeldern|Mit Schall unter Wasser arbeitet dagegen das Sonar.
Welches Metall steckt in den meisten Handy-Akkus?|Lithium|Blei|Quecksilber|Zink|Blei steckt in der klassischen Starterbatterie im Auto.
Was ist ein Algorithmus?|Eine eindeutige Schritt-für-Schritt-Anleitung|Ein Speicherbaustein|Ein Computervirus|Eine Programmiersprache|Auch ein Kochrezept ist im Grunde einer.
Nach wem ist das Wort Algorithmus benannt?|Al-Chwarizmi|Archimedes|Algernon Blackwood|Aristoteles|Der persische Gelehrte lebte im 9. Jahrhundert.
Was macht eine Firewall?|Sie kontrolliert den Datenverkehr im Netzwerk|Sie kühlt den Prozessor|Sie sichert Dateien|Sie beschleunigt das WLAN|Sie lässt nur erlaubte Verbindungen durch.
Was ist Zwei-Faktor-Authentifizierung?|Anmeldung mit zwei verschiedenen Nachweisen|Zwei gleiche Passwörter|Anmeldung auf zwei Geräten zugleich|Ein doppelt so langes Passwort|Zum Beispiel Passwort und ein Code auf dem Handy.
Was nutzt eine Wärmepumpe zum Heizen vor allem?|Wärme aus Luft, Erde oder Wasser|Verbrennung von Holz|Abwärme des Fernsehers|Reine Sonnenstrahlung|Sie arbeitet wie ein Kühlschrank in umgekehrter Richtung.
Welche Geschwindigkeit entspricht ungefähr Mach 1 am Boden?|1.235 km/h|340 km/h|800 km/h|3.000 km/h|Das sind etwa 343 Meter pro Sekunde bei 20 Grad.
Warum fliegt ein Heißluftballon?|Warme Luft ist leichter als kalte|Warme Luft ist schwerer als kalte|Der Brenner drückt ihn hoch|Der Wind hebt ihn an|Das erste Modell mit Menschen an Bord bauten 1783 die Brüder Montgolfier.
Was ist ein 3D-Druck?|Aufbau eines Objekts Schicht für Schicht|Ausfräsen aus einem Block|Druck auf Hochglanzpapier|Ein Film mit Spezialbrille|Man nennt das auch additive Fertigung.
Wie heißt das Verfahren, mit dem Milch kurz erhitzt und haltbar wird?|Pasteurisieren|Galvanisieren|Vulkanisieren|Destillieren|Es ist nach dem Chemiker Louis Pasteur benannt.
Was entsteht beim Vulkanisieren aus Kautschuk?|Gummi|Glas|Porzellan|Nylon|Charles Goodyear entdeckte das Verfahren um 1839.
Woraus wird Glas hauptsächlich hergestellt?|Quarzsand|Kalkstein allein|Kunststoff|Salz|Dazu kommen Soda und Kalk.
Woraus wurde Papyrus hergestellt?|Einer Schilfpflanze|Schafshaut|Seide|Baumrinde der Birke|Pergament bestand aus Tierhaut.
Wo wurde das Papier erfunden?|China|Ägypten|Griechenland|Indien|Vor rund 2.000 Jahren. Nach Europa kam es über die arabische Welt.
Welche Erfindung stammt ebenfalls aus China?|Schwarzpulver|Dampfmaschine|Brille|Dynamit|Auch Kompass und Porzellan kommen von dort.
Womit fährt ein Brennstoffzellenauto?|Wasserstoff|Diesel|Erdgas|Benzin|Die Zelle erzeugt daraus Strom, übrig bleibt Wasser.
Was wandelt eine Solarzelle um?|Licht in Strom|Wärme in Licht|Strom in Licht|Wind in Strom|Fachlich: Photovoltaik.
Was macht ein Transformator?|Er ändert die elektrische Spannung|Er speichert Strom|Er misst Strom|Er erzeugt Licht|Das klappt nur mit Wechselstrom.
Mit welcher Frequenz arbeitet das europäische Stromnetz?|50 Hertz|60 Hertz|100 Hertz|230 Hertz|In den USA sind es 60 Hertz.
Welche Spannung hat eine Haushaltssteckdose in Deutschland?|230 Volt|110 Volt|400 Volt|12 Volt|Ein Herdanschluss nutzt meist 400 Volt.
Was bedeutet „Open Source“?|Der Quellcode ist öffentlich|Das Programm ist werbefrei|Das Programm läuft nur online|Der Preis ist verhandelbar|Linux und Firefox sind Beispiele.
Was ist Phishing?|Betrug mit gefälschten Nachrichten|Ein Angelspiel|Datenkompression|Ein Suchverfahren|Ziel sind meist Passwörter oder Zahlungsdaten.
Was macht ein Betriebssystem?|Es verwaltet Hardware und Programme|Es löscht nur Viren|Es druckt Dokumente|Es ersetzt das Internet|Beispiele: Windows, macOS, Linux, iOS, Android.
Welches ist die größte dieser Datenmengen?|Terabyte|Gigabyte|Megabyte|Kilobyte|Ein Terabyte sind rund 1.000 Gigabyte.
Welche Programmiersprache ist nach einer Komikertruppe benannt?|Python|Java|Ruby|Swift|Namensgeber ist Monty Python.
Wer gilt als erste Programmiererin der Welt?|Ada Lovelace|Marie Curie|Grace Kelly|Hedy Lamarr|Sie schrieb im 19. Jahrhundert ein Programm für eine geplante Rechenmaschine.
Wer entschlüsselte im Zweiten Weltkrieg mit anderen die Enigma?|Alan Turing|Konrad Zuse|John von Neumann|Steve Jobs|In Bletchley Park. Wichtige Vorarbeit kam aus Polen.
Wer gründete Apple gemeinsam mit Steve Wozniak und Ronald Wayne?|Steve Jobs|Bill Gates|Tim Cook|Paul Allen|Gates und Allen gründeten Microsoft.
Wie hieß das erste Tier in der Erdumlaufbahn?|Laika|Dolly|Ham|Belka|Die Hündin flog 1957 mit Sputnik 2.
Wie hieß die Mission der ersten Mondlandung?|Apollo 11|Apollo 13|Gemini 4|Sojus 1|Apollo 13 musste nach einer Explosion umkehren.
Wer war 1978 der erste Deutsche im All?|Sigmund Jähn|Ulf Merbold|Alexander Gerst|Thomas Reiter|Er flog für die DDR, Merbold folgte 1983.
Wer war die erste Frau im All?|Walentina Tereschkowa|Sally Ride|Swetlana Sawizkaja|Samantha Cristoforetti|Sie flog 1963.
Wer überquerte 1927 allein und ohne Zwischenstopp den Atlantik im Flugzeug?|Charles Lindbergh|Amelia Earhart|Louis Blériot|Brüder Wright|Blériot flog 1909 über den Ärmelkanal.
Wer fuhr 1888 als Erste eine Fernfahrt mit dem Automobil?|Bertha Benz|Clara Schumann|Emmy Noether|Käthe Kruse|Von Mannheim nach Pforzheim, Treibstoff kaufte sie in der Apotheke.
Welches Luftschiff verunglückte 1937 in Lakehurst?|Hindenburg|Graf Zeppelin|Norge|Bodensee|Es war mit brennbarem Wasserstoff gefüllt.
Was ist Beton?|Zement, Wasser, Sand und Kies|Gebrannter Ton|Geschmolzener Stein|Gepresste Asche|Schon die Römer nutzten eine Form davon.
Was ist Stahl?|Eisen mit wenig Kohlenstoff|Reines Eisen|Kupfer mit Zinn|Aluminium mit Zink|Höchstens etwa 2 % Kohlenstoff, sonst ist es Gusseisen.
Wofür steht das „E“ in E = mc²?|Energie|Elektrizität|Entfernung|Entropie|m ist die Masse, c die Lichtgeschwindigkeit.
Was macht ein Bimetall bei Wärme?|Es verbiegt sich|Es leuchtet|Es schrumpft gleichmäßig|Es wird magnetisch|Zwei Metalle dehnen sich verschieden stark aus. So schalten einfache Thermostate.
Welche Farben hat der Schutzleiter in Elektrokabeln?|Grün-gelb|Blau|Braun|Schwarz|Blau ist der Neutralleiter.`,
sp:`Wie viele Buchstaben hat das deutsche Alphabet ohne Umlaute und ß?|26|24|28|30|Dazu kommen ä, ö, ü und ß.
Was ist ein Palindrom?|Wort, das rückwärts gleich ist|Wort ohne Vokale|Wort mit zwei Bedeutungen|Sehr langes Wort|Beispiele: Rentner, Lagerregal, Otto.
Was ist ein Teekesselchen?|Wort mit mehreren Bedeutungen|Wort ohne Mehrzahl|Altes Kinderlied|Falsch geschriebenes Wort|Beispiel: Bank oder Schloss.
Was ist ein Anagramm?|Wort aus umgestellten Buchstaben|Abkürzung aus Anfangsbuchstaben|Gegenteil eines Wortes|Reimform|Aus „Lampe“ wird „Palme“.
Was ist eine Alliteration?|Gleicher Anfangslaut mehrerer Wörter|Reim am Zeilenende|Übertreibung|Vergleich mit „wie“|Beispiel: Milch macht müde Männer munter.
Was ist ein Pleonasmus?|Doppelt gemoppelter Ausdruck|Ein Reim|Ein Widerspruch|Eine Verkürzung|Beispiel: weißer Schimmel.
Was ist eine rhetorische Frage?|Frage, auf die keine Antwort erwartet wird|Frage vor Gericht|Frage mit Ja oder Nein|Frage ohne Fragezeichen|Beispiel: „Wer ist schon perfekt?“
Wie viele Fälle hat die deutsche Sprache?|4|3|5|6|Nominativ, Genitiv, Dativ und Akkusativ.
Mit welcher Frage findet man den Dativ?|Wem?|Wen?|Wessen?|Wer?|Wen oder was: Akkusativ. Wessen: Genitiv.
Wie lautet der Komparativ von „gut“?|besser|guter|am besten|mehr gut|„Am besten“ ist der Superlativ.
Welche Form ist richtig?|Er ist größer als ich.|Er ist größer wie ich.|Er ist größer als wie ich.|Er ist mehr groß als ich.|Bei Gleichheit heißt es „so groß wie“.
Wie schreibt man es richtig?|nämlich|nähmlich|nämmlich|nehmlich|Es kommt von „Name“, nicht von „nehmen“.
Wie schreibt man es richtig?|Reparatur|Reperatur|Repparatur|Reperartur|Es kommt von „reparieren“.
Wie schreibt man es richtig?|widerspiegeln|wiederspiegeln|wieder spiegeln|widderspiegeln|„wider“ heißt „gegen“ oder „zurück“.
Wie schreibt man es richtig?|Portemonnaie|Portmonaie|Portemonnai|Portemonaie|Auch die Schreibung „Portmonee“ ist erlaubt.
Wie schreibt man es richtig?|Voraussetzung|Vorraussetzung|Vorausetzung|Vorrausetzung|„voraus“ hat nur ein r.
Wie schreibt man es richtig?|seit gestern|seid gestern|sait gestern|seiht gestern|„seid“ ist eine Form von „sein“: Ihr seid da.
Wie schreibt man es richtig?|Entgelt|Entgeld|Endgelt|Endgeld|Es kommt von „entgelten“, nicht von „Geld“.
Wie schreibt man es richtig?|aufgrund|aufgrundt|auf Grunt|aufgrundes|Auch „auf Grund“ ist erlaubt.
Wie schreibt man es richtig?|Gelatine|Gellatine|Gelantine|Gelatiene|Das n wird oft fälschlich eingeschoben.
Wie heißt die Mehrzahl von „Praktikum“?|Praktika|Praktikas|Praktiken|Praktikums|„Praktiken“ gehört zu „Praktik“.
Wie heißt die Mehrzahl von „Status“?|Status|Statusse|Stati|Statuten|Gesprochen mit langem u. Statuten sind Satzungen.
Welches Geschlecht hat „Joghurt“ im Standarddeutschen meistens?|der|die|den|dem|Regional sagt man auch „das“ und selten „die“.
Welche Sprache ist mit dem Deutschen am engsten verwandt?|Niederländisch|Französisch|Finnisch|Polnisch|Beide sind westgermanische Sprachen.
Welche dieser Sprachen ist keine indogermanische?|Ungarisch|Persisch|Russisch|Griechisch|Es ist mit Finnisch und Estnisch verwandt.
Zu welcher Sprachfamilie gehört Rumänisch?|Romanische Sprachen|Slawische Sprachen|Germanische Sprachen|Turksprachen|Wie Italienisch, Spanisch und Französisch.
Welche Sprache hat die meisten Muttersprachler?|Mandarin-Chinesisch|Englisch|Spanisch|Hindi|Zählt man Zweitsprachler mit, liegt Englisch vorn.
Mit welchem Alphabet schreibt man Russisch?|Kyrillisch|Lateinisch|Griechisch|Arabisch|Es ist nach Kyrill benannt, einem Missionar des 9. Jahrhunderts.
Was ist Esperanto?|Eine geplante Weltsprache|Ein spanischer Dialekt|Eine Schriftart|Ein Kaffeegetränk|Ludwik Zamenhof stellte sie 1887 vor.
Was ist ein Kofferwort?|Verschmelzung zweier Wörter|Wort für Reisen|Sehr langes Wort|Fremdwort aus dem Englischen|Beispiele: Brunch, Smog, Denglisch.`,
li:`Welche Gattung gehört nicht zu den drei klassischen der Literatur?|Reportage|Epik|Lyrik|Dramatik|Epik erzählt, Lyrik dichtet, Dramatik ist für die Bühne.
Wie viele Verse hat ein Sonett?|14|10|12|16|Meist zwei Vierzeiler und zwei Dreizeiler.
Wie viele Silben hat ein klassisches Haiku im Deutschen?|17|12|14|21|Verteilt auf 5, 7 und 5.
Wer sammelte „Kinder- und Hausmärchen“?|Brüder Grimm|Brüder Schlegel|Wilhelm Hauff|Ludwig Bechstein|Der erste Band erschien 1812.
Welches Märchen stammt von Hans Christian Andersen?|Die Prinzessin auf der Erbse|Dornröschen|Rapunzel|Der Froschkönig|Die anderen stehen bei den Brüdern Grimm.
Welches Tier überlistet die Großmutter und Rotkäppchen?|Wolf|Fuchs|Bär|Löwe|Der Jäger rettet beide.
Welche Epoche verbindet man mit Goethes „Werther“?|Sturm und Drang|Barock|Naturalismus|Expressionismus|Gefühl ging über Regeln, der Roman erschien 1774.
Welche beiden Dichter prägten die Weimarer Klassik?|Goethe und Schiller|Heine und Börne|Mann und Hesse|Kleist und Büchner|Ihr Doppeldenkmal steht vor dem Theater in Weimar.
Wer war 1929 Literaturnobelpreisträger, vor allem für „Buddenbrooks“?|Thomas Mann|Hermann Hesse|Heinrich Böll|Gerhart Hauptmann|Hesse folgte 1946, Böll 1972. Hauptmann bekam ihn 1912.
Welche deutschsprachige Autorin erhielt 2009 den Literaturnobelpreis?|Herta Müller|Elfriede Jelinek|Christa Wolf|Juli Zeh|Jelinek aus Österreich bekam ihn 2004.
Was ist ein Protagonist?|Hauptfigur|Erzähler|Gegenspieler|Autor|Der Gegenspieler heißt Antagonist.
Was ist eine Fabel?|Kurze Tiergeschichte mit Lehre|Langes Heldengedicht|Trauriges Theaterstück|Briefroman|Berühmt sind Äsop, La Fontaine und Lessing.
Was ist eine Tetralogie?|Werk aus vier Teilen|Werk aus drei Teilen|Werk ohne Ende|Werk in Versen|Drei Teile sind eine Trilogie.
Wie beginnt Kafkas „Die Verwandlung“ sinngemäß?|Ein Mann erwacht als Ungeziefer|Ein Mann wird verhaftet|Ein Kind verirrt sich im Wald|Ein Schiff geht unter|Verhaftet wird Josef K. in „Der Prozess“.
Welche Stadt ist Schauplatz von „Romeo und Julia“?|Verona|Venedig|Florenz|Rom|„Der Kaufmann von Venedig“ ist auch von Shakespeare.
„Sein oder Nichtsein“: Aus welchem Stück stammt das?|Hamlet|Macbeth|Othello|König Lear|Hamlet ist Prinz von Dänemark.
Wie heißt Harry Potters Schule?|Hogwarts|Durmstrang|Narnia|Camelot|Durmstrang ist eine andere Schule in den Büchern.
In welchen zwei Schriftfarben ist „Die unendliche Geschichte“ klassisch gedruckt?|Rot und Grün|Blau und Gelb|Schwarz und Gold|Weiß und Silber|Eine Farbe steht für die Menschenwelt, eine für Phantásien.
Wer schrieb unter dem Pseudonym Mark Twain?|Samuel Clemens|Charles Dodgson|Eric Blair|Emil Hansen|Dodgson war Lewis Carroll, Blair war George Orwell.
Was erzählt die Ilias?|Vom Trojanischen Krieg|Von der Heimfahrt des Odysseus|Von der Gründung Roms|Von den Göttern des Nordens|Die Heimfahrt steht in der Odyssee.`,
ku:`Welche Farbe mischt man mit Gelb, um Grün zu erhalten?|Blau|Rot|Weiß|Schwarz|Gelb und Rot ergeben Orange.
Welche Epoche kommt zuerst?|Romanik|Gotik|Renaissance|Barock|Rundbögen sind typisch, in der Gotik sind es Spitzbögen.
Welcher Baustil hat Spitzbögen und hohe Fenster?|Gotik|Romanik|Klassizismus|Bauhaus|Der Kölner Dom ist ein Beispiel.
Welche Kirche hat den höchsten fertigen Kirchturm in Deutschland?|Ulmer Münster|Kölner Dom|Frauenkirche in Dresden|Hamburger Michel|Er ist 161,5 m hoch.
Wie viele Linien haben Notenzeilen?|5|4|6|7|Der Violinschlüssel umkreist die Linie des g.
Wie viele Saiten hat eine normale Gitarre?|6|4|5|12|Geige und E-Bass haben meist vier.
Wie viele Halbtonschritte hat eine Oktave?|12|7|8|10|Die Tonleiter hat sieben Stammtöne.
Welches Instrument ist das größte der üblichen Streichinstrumente?|Kontrabass|Cello|Bratsche|Violine|Er wird meist im Stehen gespielt.
Wie viele Musiker hat ein Quartett?|4|3|5|8|Drei sind ein Trio, fünf ein Quintett.
Wer dirigiert ein Orchester mit einem Stab?|Dirigent|Intendant|Solist|Regisseur|Der Intendant leitet das Haus.
Welcher Komponist wurde im Alter taub?|Ludwig van Beethoven|Johann Sebastian Bach|Joseph Haydn|Franz Schubert|Die 9. Sinfonie schrieb er fast ohne Gehör.
In welcher Stadt wurde Mozart geboren?|Salzburg|Wien|Bonn|Prag|Beethoven kam aus Bonn.
In welcher Stadt finden die Richard-Wagner-Festspiele statt?|Bayreuth|Salzburg|Bregenz|Leipzig|Wagner gründete sie 1876.
In welcher Stadt findet alle fünf Jahre die documenta statt?|Kassel|Köln|Berlin|Weimar|Sie ist eine Weltausstellung moderner Kunst.
Aus welchem Land kam ABBA?|Schweden|Norwegen|Dänemark|Finnland|Sie gewannen 1974 den Eurovision Song Contest mit „Waterloo“.
Wer war der „King of Rock ’n’ Roll“?|Elvis Presley|Michael Jackson|Chuck Berry|Buddy Holly|Jackson nennt man „King of Pop“.
In welcher Stadt entstand Techno in den 1980ern maßgeblich?|Detroit|Berlin|London|New York|Berlin wurde in den 1990ern ein Zentrum.
Aus welchem Land kommt der Tango?|Argentinien|Spanien|Kuba|Brasilien|Er entstand um Buenos Aires und Montevideo.
Welcher Tanz kommt aus Brasilien?|Samba|Flamenco|Walzer|Polka|Der Flamenco kommt aus Andalusien.
In welchem Takt steht der Wiener Walzer?|Dreivierteltakt|Viervierteltakt|Zweivierteltakt|Fünfvierteltakt|Eins, zwei, drei.
Was ist ein Fresko?|Malerei auf frischem Putz|Malerei auf Leinwand|Mosaik aus Glas|Relief aus Holz|Die Farbe verbindet sich mit dem Kalk.
Was ist ein Triptychon?|Dreiteiliges Bild|Dreieckiger Rahmen|Skulptur mit drei Köpfen|Drei Kopien|Oft als Altarbild.
Welcher Künstler schnitt sich einen Teil des Ohrs ab?|Vincent van Gogh|Paul Gauguin|Claude Monet|Edvard Munch|1888 in Arles.
In welcher Stadt steht das Guggenheim-Museum von Frank Gehry?|Bilbao|Barcelona|Madrid|Valencia|Das ältere Guggenheim in New York stammt von Frank Lloyd Wright.
Welche Religion hat den Koran als heilige Schrift?|Islam|Judentum|Hinduismus|Buddhismus|Im Judentum ist es die Tora.
Wie viele Säulen hat der Islam?|5|3|7|10|Bekenntnis, Gebet, Almosen, Fasten und Pilgerfahrt.
Wer gründete den Buddhismus?|Siddhartha Gautama|Konfuzius|Laotse|Mahavira|Er lebte im heutigen Nepal und Indien.
Welches Fest feiert im Christentum die Auferstehung?|Ostern|Pfingsten|Weihnachten|Christi Himmelfahrt|Pfingsten folgt sieben Wochen nach Ostern.
Wie viele Evangelien stehen im Neuen Testament?|4|3|5|12|Matthäus, Markus, Lukas und Johannes.
Welcher Philosoph war Lehrer Alexanders des Großen?|Aristoteles|Platon|Sokrates|Epikur|Aristoteles war Schüler Platons, Platon Schüler von Sokrates.
Von wem stammt das Höhlengleichnis?|Platon|Aristoteles|Diogenes|Heraklit|Menschen halten Schatten für die Wirklichkeit.
Welchem Philosophen schreibt man „Ich weiß, dass ich nichts weiß“ zu?|Sokrates|Kant|Hegel|Nietzsche|Er selbst hinterließ keine Schriften.
Wer schrieb „Also sprach Zarathustra“?|Friedrich Nietzsche|Arthur Schopenhauer|Karl Marx|Martin Heidegger|Von ihm stammt auch der Satz „Gott ist tot“.`,
al:`Wie viele Karten hat ein Skatspiel?|32|36|52|55|Drei Personen spielen, zwei Karten liegen im Skat.
Wie viele Felder hat ein Schachbrett?|64|36|81|100|Acht mal acht.
Welche Figur zieht beim Schach in L-Form?|Springer|Läufer|Turm|Dame|Er darf als Einziger andere Figuren überspringen.
Wie viele Punkte zählt ein Bullseye in der Mitte beim Dart?|50|25|60|100|Der äußere Ring zählt 25.
Wie viele Punkte haben alle Augen auf einem Würfel zusammen?|21|18|20|24|Gegenüberliegende Seiten ergeben immer 7.
Wie lang ist ein Marathon?|42,195 km|40 km|41,5 km|45 km|Der Halbmarathon ist 21,0975 km lang.
Wie lang ist eine Runde auf der Leichtathletikbahn innen?|400 m|300 m|500 m|250 m|Für 10.000 m läuft man 25 Runden.
Wie viele Disziplinen hat der Zehnkampf der Männer?|10|7|8|12|Der Siebenkampf der Frauen hat sieben.
Welche drei Sportarten gehören zum Triathlon in der richtigen Reihenfolge?|Schwimmen, Radfahren, Laufen|Laufen, Radfahren, Schwimmen|Radfahren, Schwimmen, Laufen|Schwimmen, Laufen, Radfahren|Beim Ironman sind es 3,86 km, 180 km und ein Marathon.
Wie viele Ringe hat das olympische Symbol?|5|4|6|7|Sie stehen für die Kontinente.
Wie oft finden Olympische Sommerspiele statt?|Alle 4 Jahre|Alle 2 Jahre|Alle 3 Jahre|Alle 5 Jahre|Dazwischen liegen um zwei Jahre versetzt die Winterspiele.
Welches Grand-Slam-Turnier wird auf Rasen gespielt?|Wimbledon|French Open|US Open|Australian Open|In Paris spielt man auf Sand.
In welchen Jahren wurde Deutschland Fußball-Weltmeister der Männer?|1954, 1974, 1990, 2014|1954, 1972, 1990, 2006|1966, 1974, 1990, 2014|1954, 1974, 1996, 2014|1972 und 1996 waren Titel bei der Europameisterschaft.
Wie lange dauert ein Fußballspiel ohne Nachspielzeit?|90 Minuten|80 Minuten|60 Minuten|100 Minuten|Zwei Halbzeiten zu 45 Minuten.
Wie weit ist der Elfmeterpunkt etwa vom Tor entfernt?|11 m|9 m|12,5 m|16 m|Der Strafraum ist 16,5 m tief.
Welche Farbe trägt der Führende der Tour de France?|Gelb|Grün|Weiß|Rosa|Rosa trägt der Führende beim Giro d’Italia.
Welche Temperatur ist die übliche Körpertemperatur?|Rund 37 °C|Rund 35 °C|Rund 39 °C|Rund 40 °C|Ab etwa 38 °C spricht man von Fieber.
Wie lautet die Notrufnummer für Feuerwehr und Rettungsdienst in der EU?|112|110|911|115|110 ist in Deutschland die Polizei.
Welche Nummer erreicht den ärztlichen Bereitschaftsdienst in Deutschland?|116 117|112|115|110|Für lebensbedrohliche Notfälle gilt immer die 112.
Wie oft drückt man bei der Wiederbelebung pro Minute?|100 bis 120 Mal|40 bis 60 Mal|60 bis 80 Mal|150 bis 180 Mal|Fest und schnell in der Mitte der Brust, vorher 112 rufen.
Welche Höchstgeschwindigkeit gilt innerorts in Deutschland normalerweise?|50 km/h|30 km/h|60 km/h|70 km/h|Schilder können etwas anderes festlegen.
Welche Geschwindigkeit wird auf deutschen Autobahnen empfohlen?|130 km/h|100 km/h|120 km/h|150 km/h|Sie heißt Richtgeschwindigkeit.
Was gilt an einer Kreuzung ohne Schilder und Ampeln?|Rechts vor links|Links vor rechts|Der Schnellere zuerst|Der Größere zuerst|Wer von rechts kommt, hat Vorfahrt.
Wie lang ist nach der Faustformel der Reaktionsweg bei 50 km/h?|15 m|5 m|25 m|50 m|Geschwindigkeit geteilt durch 10, mal 3.
Welcher Wein wird meist aus roten Trauben ohne lange Maischegärung gemacht?|Rosé|Rotwein|Portwein|Glühwein|Die Farbe steckt in den Schalen.
Welches Gewürz ist nach Gewicht meist das teuerste?|Safran|Vanille|Zimt|Kardamom|Es sind die Narben einer Krokusart, von Hand geerntet.
Aus welcher Pflanze gewinnt man Vanille?|Orchidee|Palme|Kakaobaum|Zuckerrohr|Es sind die fermentierten Schoten.
Aus welchem Land kommt die meiste Kaffeeernte?|Brasilien|Kolumbien|Italien|Äthiopien|Ursprünglich stammt Arabica-Kaffee aus Äthiopien.
Welche Nudeln sind klein und wie Reiskörner geformt?|Orzo|Penne|Farfalle|Fusilli|In Griechenland heißen sie Kritharaki.
Was bedeutet „al dente“?|Bissfest|Sehr weich|Scharf gewürzt|Mit Käse|Wörtlich: für den Zahn.
Was lässt klassischen Sauerteig aufgehen?|Milchsäurebakterien und Hefen|Backpulver|Natron allein|Gelatine|Darum schmeckt er leicht säuerlich.
Wie viel Gramm hat ein Pfund in Deutschland?|500|450|400|1.000|Das englische Pfund hat rund 454 Gramm.
Wie viele Zentimeter hat ein Zoll?|2,54|1,54|3|2|Ein Fuß hat 12 Zoll, also rund 30,5 cm.
Wie lang ist eine Meile ungefähr?|1,6 km|1 km|1,2 km|2 km|Die Seemeile misst 1,852 km.
Wie viele Tage hat ein Schaltjahr?|366|365|364|367|Der 29. Februar kommt dazu.
Welche Monate haben 30 Tage?|April, Juni, September, November|April, Juli, September, November|März, Juni, August, November|April, Juni, Oktober, Dezember|Die Knöchel der Faust helfen beim Merken.
Welcher Film gewann als erster nicht englischsprachiger den Oscar als bester Film?|Parasite|Das Leben der Anderen|Amélie|Roma|Das war 2020, der Film kommt aus Südkorea.
Wer spielte James Bond im ersten Kinofilm 1962?|Sean Connery|Roger Moore|George Lazenby|Pierce Brosnan|Der Film heißt „James Bond – 007 jagt Dr. No“.
Wie heißt der Roboter mit Piepstönen in „Star Wars“?|R2-D2|C-3PO|HAL 9000|WALL·E|C-3PO ist sein goldener Begleiter.
In welcher Stadt leben die Simpsons?|Springfield|South Park|Quahog|Bikini Bottom|In Quahog lebt die Familie aus „Family Guy“.
Wie heißt der Clownfisch, der im Film gesucht wird?|Nemo|Dorie|Arielle|Marlin|Marlin ist sein Vater, der Film kam 2003.
In welcher Stadt gibt es die Goldenen Bären?|Berlin|Cannes|Venedig|Locarno|In Cannes ist es die Goldene Palme, in Venedig der Goldene Löwe.
Aus welchem Land kommt der Comicheld Tim mit Hund Struppi?|Belgien|Frankreich|Schweiz|Niederlande|Zeichner war Hergé.
Wer erfand Asterix gemeinsam mit Albert Uderzo?|René Goscinny|Hergé|Morris|Walt Disney|Morris zeichnete Lucky Luke.
Wie heißt die Heimatstadt von Donald Duck?|Entenhausen|Gansdorf|Metropolis|Gotham|Gotham City gehört zu Batman.`,
wi:`Was ist Brutto im Vergleich zu Netto beim Gewicht?|Ware mit Verpackung|Ware ohne Verpackung|Nur die Verpackung|Gewicht nach dem Trocknen|Die Verpackung allein heißt Tara.
Was ist ein Oligopol?|Ein Markt mit wenigen großen Anbietern|Ein Markt mit einem Anbieter|Ein Markt mit sehr vielen Anbietern|Ein Markt ohne Nachfrage|Ein Beispiel ist der Markt für große Verkehrsflugzeuge.
Was ist Shrinkflation?|Weniger Inhalt zum gleichen Preis|Fallende Löhne|Sinkende Aktienkurse|Kleinere Banknoten|Das Wort verbindet das englische „shrink“ mit Inflation.
Was bedeutet IPO?|Börsengang eines Unternehmens|Insolvenz eines Unternehmens|Rückkauf eigener Aktien|Fusion zweier Banken|Die Abkürzung steht für Initial Public Offering.
Was ist Factoring?|Verkauf von Forderungen|Bau einer Fabrik|Miete von Maschinen|Tausch von Aktien|Das Unternehmen bekommt sein Geld so früher.
Was macht eine Genossenschaft aus?|Sie gehört ihren Mitgliedern|Sie gehört dem Staat|Sie darf keinen Gewinn machen|Sie hat nur einen Eigentümer|Meist hat jedes Mitglied eine Stimme, egal wie viele Anteile es hat.
Welches Mindestkapital braucht eine GmbH?|25.000 €|1 €|10.000 €|50.000 €|Eine UG lässt sich schon ab 1 € gründen, eine AG braucht 50.000 €.
Was bedeutet B2B?|Geschäfte zwischen Unternehmen|Geschäfte mit Privatkunden|Zurück zum Ausgangspunkt|Bezahlung auf Raten|Geschäfte mit Privatkunden heißen B2C.
Was ist Quantitative Easing?|Anleihekäufe durch die Zentralbank|Senkung der Mehrwertsteuer|Kürzung von Staatsausgaben|Abwertung durch den Finanzminister|So kommt zusätzliches Geld in den Markt.
Was passiert mit deutschen Exporten meist, wenn der Euro stärker wird?|Sie werden im Ausland teurer|Sie werden im Ausland billiger|Sie werden verboten|Der Preis ändert sich nie|Importe werden dafür günstiger.
Was ist ein Trittbrettfahrer in der Wirtschaft?|Jemand, der nutzt, ohne mitzuzahlen|Jemand, der früh investiert|Ein Kleinaktionär|Ein Händler ohne Laden|Das Problem tritt besonders bei öffentlichen Gütern auf.
Was ist die Sparquote?|Anteil des Einkommens, der gespart wird|Zinssatz auf dem Sparbuch|Zahl der Sparkonten|Rabatt beim Einkauf|Sie bezieht sich auf das verfügbare Einkommen.
Was besagt das Gesetz vom abnehmenden Grenznutzen?|Jede weitere Einheit bringt weniger Zusatznutzen|Jede weitere Einheit kostet mehr|Nutzen wächst immer gleich|Nutzen hängt nur vom Preis ab|Das erste Glas Wasser ist bei Durst mehr wert als das fünfte.
Was sind Blue Chips?|Aktien großer, etablierter Unternehmen|Aktien junger Start-ups|Anleihen von Staaten|Aktien ohne Stimmrecht|Der Begriff stammt von den wertvollen blauen Chips beim Poker.
Welcher Börsentag ging 1929 als Beginn des großen Crashs ein?|Schwarzer Donnerstag|Schwarzer Montag|Grauer Mittwoch|Blutiger Sonntag|Am 24. Oktober 1929 brachen die Kurse in New York ein, in Europa spricht man vom Schwarzen Freitag.
Was ist der Unterschied zwischen Aktie und Anleihe?|Aktie ist Eigentum, Anleihe ein Kredit|Beides ist dasselbe|Anleihe ist Eigentum, Aktie ein Kredit|Aktien gibt es nur vom Staat|Anleihen zahlen meist feste Zinsen.
Was zeigt das Kurs-Gewinn-Verhältnis?|Preis der Aktie im Verhältnis zum Gewinn je Aktie|Gewinn im Verhältnis zum Umsatz|Schulden je Aktie|Anzahl der Aktionäre|Ein hoher Wert steht oft für hohe Wachstumserwartungen.
Was sind Bullen und Bären an der Börse?|Steigende und fallende Kurse|Große und kleine Anleger|Käufer und Makler|Aktien und Anleihen|Der Bulle stößt nach oben, der Bär schlägt nach unten.
Was ist ein Freistellungsauftrag?|Zinsen und Gewinne bis zu einer Grenze ohne Steuerabzug|Urlaub ohne Bezahlung|Befreiung von der Krankenkasse|Kreditkündigung|Man erteilt ihn der eigenen Bank.
Wie hoch ist die Abgeltungsteuer auf Kapitalerträge ohne Zuschläge?|25 %|19 %|30 %|42 %|Dazu kommen gegebenenfalls Soli und Kirchensteuer.
Bis zu welchem Betrag sind Einlagen pro Bank und Person in der EU gesetzlich gesichert?|100.000 €|20.000 €|50.000 €|1 Mio. €|Wertpapiere im Depot gehören dir und sind davon nicht betroffen.
Was ist der effektive Jahreszins?|Zins einschließlich der meisten Kosten|Zins ohne Kosten|Zins im ersten Monat|Zins der Zentralbank|Mit ihm lassen sich Kredite besser vergleichen.
Was ist eine progressive Steuer?|Der Satz steigt mit dem Einkommen|Alle zahlen gleich viel|Der Satz sinkt mit dem Einkommen|Nur Firmen zahlen|Ein Beispiel ist die deutsche Einkommensteuer.
Was bedeutet Freihandel?|Handel ohne Zölle und Mengengrenzen|Handel ohne Geld|Kostenlose Waren|Handel nur im Inland|Das Gegenteil ist Protektionismus.
Was ist ein Zoll?|Abgabe auf Waren beim Grenzübertritt|Rabatt für Exporte|Lohnsteuer|Gebühr für Autobahnen|Er macht Importe teurer.
Was ist ein Warenkorb bei der Inflationsmessung?|Auswahl typischer Güter und Dienste|Einkauf einer Testperson|Lager der Bundesbank|Liste verbotener Waren|Das Statistische Bundesamt verfolgt ihre Preise.
Was besagt das Pareto-Prinzip?|Oft bringen 20 % des Aufwands 80 % des Ergebnisses|Alle Ursachen wirken gleich|Arbeit dehnt sich aus|Preise schwanken zufällig|Es ist eine Faustregel, kein Naturgesetz.
Was besagt das Parkinsonsche Gesetz?|Arbeit dehnt sich aus, bis die Zeit gefüllt ist|Was schiefgehen kann, geht schief|Jeder steigt bis zur Unfähigkeit auf|Teure Dinge sind besser|Das zweite ist Murphys Gesetz, das dritte das Peter-Prinzip.
Was ist ein öffentliches Gut?|Niemand wird ausgeschlossen und Nutzung verbraucht es nicht|Alles, was der Staat verkauft|Kostenlose Werbung|Waren im Schaufenster|Beispiele: Deich, Straßenbeleuchtung.
Was ist eine Externalität?|Wirkung auf Unbeteiligte ohne Ausgleich|Verkauf ins Ausland|Externe Beratung|Zinsen im Ausland|Beispiel: Abgase. Ein CO₂-Preis soll das einrechnen.
Was ist Elastizität der Nachfrage?|Wie stark Käufer auf Preisänderungen reagieren|Wie haltbar ein Produkt ist|Wie schnell geliefert wird|Wie hoch der Gewinn ist|Bei Benzin ist sie kurzfristig gering.
Wer schrieb „Das Kapital“?|Karl Marx|Adam Smith|Max Weber|Milton Friedman|Der erste Band erschien 1867. Smith schrieb „Der Wohlstand der Nationen“.
Wer gilt als Vater der Sozialen Marktwirtschaft in der Politik?|Ludwig Erhard|Konrad Adenauer|Karl Schiller|Helmut Schmidt|Sein Motto war „Wohlstand für alle“.
Was war die Tulpenmanie?|Spekulationsblase in den Niederlanden|Blumenkrankheit|Modewelle der 1970er|Bauernaufstand|Sie platzte 1637.
Was war die Agenda 2010 vor allem?|Reform von Arbeitsmarkt und Sozialsystem|Klimaschutzplan|Steuerreform der EU|Rentengesetz von 1957|Dazu gehörte Hartz IV.`,
co:`Was ist der Unterschied zwischen Aufwand und Auszahlung?|Aufwand mindert den Erfolg, Auszahlung den Geldbestand|Beides ist dasselbe|Aufwand gibt es nur bei Steuern|Auszahlung gibt es nur bei Löhnen|Eine Abschreibung ist Aufwand, aber keine Auszahlung.
Was ist eine Kostenstelle?|Ort, an dem Kosten entstehen|Produkt, das Kosten trägt|Konto bei der Bank|Liste aller Lieferanten|Das kann zum Beispiel die IT-Abteilung sein.
Was ist ein Kostenträger?|Produkt oder Auftrag, dem Kosten zugeordnet werden|Die Person, die zahlt|Der Lieferant|Die Abteilung Einkauf|Die Kostenträgerrechnung fragt: wofür sind Kosten angefallen?
Worin unterscheiden sich Voll- und Teilkostenrechnung?|In der Zuordnung der Fixkosten|In der Währung|In der Zahl der Produkte|In der Steuerlast|Die Teilkostenrechnung gibt dem Produkt nur die variablen Kosten.
Was ist EBT?|Ergebnis vor Steuern|Ergebnis vor Zinsen|Ergebnis nach Steuern|Umsatz vor Rabatten|Earnings before Taxes: Die Zinsen sind hier schon abgezogen.
Was zeigt die Liquidität 1. Grades?|Flüssige Mittel im Verhältnis zu kurzfristigen Schulden|Gewinn im Verhältnis zum Umsatz|Lagerbestand im Verhältnis zum Umsatz|Eigenkapital im Verhältnis zur Bilanzsumme|Im Englischen heißt sie Cash Ratio.
Was bedeutet DPO?|Tage, bis man Lieferanten bezahlt|Tage, bis Kunden bezahlen|Tage, die Ware im Lager liegt|Tage bis zum Monatsabschluss|Days Payables Outstanding: ein höherer Wert schont die eigene Liquidität.
Was ist ein Mengeneffekt im Umsatzvergleich?|Umsatzänderung durch andere Stückzahl|Umsatzänderung durch andere Preise|Umsatzänderung durch Wechselkurse|Umsatzänderung durch Steuern|Er wird meist mit dem Planpreis bewertet.
Was beschreibt der Mixeffekt?|Wirkung einer anderen Zusammensetzung der verkauften Produkte|Wirkung höherer Löhne|Wirkung von Mehrarbeit|Wirkung neuer Steuersätze|Mehr margenschwache Produkte drücken die Marge auch bei gleicher Gesamtmenge.
Was bedeutet OPEX?|Laufende Betriebsausgaben|Ausgaben für Investitionen|Offene Posten|Optionen auf Aktien|Operating Expenditures, im Gegensatz zu CAPEX.
Was ist ein KPI?|Wichtige Steuerungskennzahl|Jahresabschluss|Internes Konto|Prüfbericht|Die Abkürzung steht für Key Performance Indicator.
Was sind stille Reserven?|Nicht in der Bilanz sichtbare Werte|Bargeld im Tresor|Nicht genehmigte Budgets|Rückstellungen für Steuern|Sie entstehen zum Beispiel, wenn ein Grundstück unter Marktwert in der Bilanz steht.
Was ist eine aktive Rechnungsabgrenzung?|Zahlung jetzt, Aufwand erst im nächsten Jahr|Aufwand jetzt, Zahlung erst im nächsten Jahr|Ertrag ohne Rechnung|Eine stornierte Rechnung|Typisch ist eine im Voraus bezahlte Versicherung.
Was macht die Konsolidierung im Konzern?|Sie rechnet interne Geschäfte heraus|Sie addiert nur alle Gewinne|Sie verkauft Töchter|Sie kürzt Budgets|Der Konzern wird so dargestellt, als wäre er ein einziges Unternehmen.
Was heißt „Management by Exception“?|Eingreifen nur bei Abweichungen|Jeden Schritt selbst prüfen|Ziele gemeinsam vereinbaren|Führen ohne Kennzahlen|Im Rahmen der Toleranz entscheidet das Team selbst.
Was ist Overhead im Unternehmen?|Kosten, die nicht direkt am Produkt hängen|Gewinn über Plan|Überstunden der Produktion|Zu hoher Lagerbestand|Dazu zählen zum Beispiel Verwaltung und Geschäftsführung.
Was ist eine Kontierung?|Zuordnung eines Belegs zu Konten|Eröffnung eines Bankkontos|Prüfung durch das Finanzamt|Zählung des Lagers|Dabei wird oft auch die Kostenstelle angegeben.
Was ist eine Inventur?|Bestandsaufnahme von Vermögen und Schulden|Verkauf von Anlagen|Planung des Budgets|Liste der Mitarbeitenden|Das Ergebnis der Inventur ist das Inventar.
Was prüft ein Soll-Ist-Vergleich?|Abweichung zwischen Vorgabe und Ergebnis|Unterschied zwischen zwei Banken|Höhe der Steuern|Alter der Forderungen|Spannend ist danach die Frage nach der Ursache.
Was ist die Hurdle Rate?|Mindestrendite, die eine Investition bringen muss|Höchster erlaubter Rabatt|Zinssatz der EZB|Grenze für Überstunden|Oft orientiert sie sich am WACC plus einem Risikoaufschlag.
Was gehört zu den Einzelkosten?|Fertigungsmaterial für ein Produkt|Miete der Verwaltung|Gehalt der Geschäftsführung|Versicherung des Gebäudes|Sie lassen sich dem Produkt direkt zurechnen.
Was sind sprungfixe Kosten?|Fixkosten, die ab einer Menge stufenweise steigen|Kosten, die täglich schwanken|Kosten ohne Beleg|Einmalige Strafzahlungen|Beispiel: eine zusätzliche Schicht oder Halle.
Was ist Fixkostendegression?|Fixkosten je Stück sinken mit der Menge|Fixkosten steigen mit der Menge|Fixkosten entfallen im Winter|Variable Kosten sinken auf null|Die gesamten Fixkosten bleiben gleich.
Wie heißt der Unterschied zwischen Sollkosten und Istkosten in der flexiblen Plankostenrechnung?|Verbrauchsabweichung|Beschäftigungsabweichung|Preisabweichung|Mengenrabatt|Die Beschäftigungsabweichung zeigt nicht gedeckte Fixkosten.
Was sind Sollkosten?|Plankosten, umgerechnet auf die Ist-Beschäftigung|Kosten des Vorjahres|Gewünschte Kosten der Leitung|Nur die Fixkosten|Erst damit ist ein fairer Vergleich mit dem Ist möglich.
Was ist ein Profitcenter?|Bereich mit Verantwortung für Erlöse und Kosten|Bereich nur mit Kosten|Bank im Konzern|Gewinnkonto|Ein Investmentcenter verantwortet zusätzlich das Kapital.
Was sind Verrechnungspreise?|Preise zwischen Bereichen eines Unternehmens|Preise für Endkunden|Preise nach Rabatt|Börsenpreise|Im internationalen Konzern müssen sie wie unter Fremden sein.
Was meint „Arm’s Length Principle“?|Konzernpreise wie zwischen fremden Dritten|Abstand zwischen Büros|Maximale Rabatthöhe|Kreditlinie der Bank|Es ist zentral für steuerliche Verrechnungspreise.
Was zeigt die Bilanz auf der Aktivseite?|Mittelverwendung|Mittelherkunft|Umsätze|Gewinnverteilung|Die Passivseite zeigt die Herkunft: Eigen- und Fremdkapital.
Was zeigt die Gewinn- und Verlustrechnung?|Erträge und Aufwendungen eines Zeitraums|Vermögen an einem Stichtag|Nur Zahlungen|Bestellungen|Die Bilanz dagegen gilt für einen Stichtag.
Wie viele Blöcke hat eine übliche Kapitalflussrechnung?|3|2|4|5|Operativ, Investition und Finanzierung.
Wohin gehört der Kauf einer Maschine in der Kapitalflussrechnung?|Investitionstätigkeit|Laufende Geschäftstätigkeit|Finanzierungstätigkeit|Gar nicht|Ein Kredit dafür zählt zur Finanzierung.
Was passiert mit dem operativen Cashflow, wenn die Vorräte steigen?|Er sinkt|Er steigt|Er bleibt gleich|Er wird zu Umsatz|Geld steckt dann im Lager.
Was ist der Goodwill?|Kaufpreis über dem Zeitwert des Nettovermögens|Kundenrabatt|Spende|Steuerbonus|Nach IFRS wird er nicht planmäßig abgeschrieben, sondern auf Wertminderung geprüft.
Was prüft ein Impairment-Test?|Ob ein Vermögenswert zu hoch bewertet ist|Ob ein Kunde zahlt|Ob Budget übrig ist|Ob ein Bericht vollständig ist|Bei Bedarf folgt eine Abschreibung.
Was bedeutet CAPEX?|Investitionsausgaben|Laufende Betriebsausgaben|Kapitalertragsteuer|Exportquote|Laufende Ausgaben heißen OPEX.
Was bedeutet Net Debt?|Finanzschulden minus flüssige Mittel|Schulden plus Eigenkapital|Schulden nach Steuern|Offene Kundenrechnungen|Oft ins Verhältnis zum EBITDA gesetzt.
Was sagt die Kennzahl Net Debt / EBITDA?|Wie viele Jahre EBITDA zur Tilgung nötig wären|Wie hoch die Marge ist|Wie schnell Kunden zahlen|Wie viel Lager gebunden ist|Vereinfacht, denn Steuern und Investitionen fehlen.
Was ist ein Covenant?|Vereinbarte Bedingung im Kreditvertrag|Jahresabschlussprüfer|Lieferrabatt|Aktienart|Oft geht es um Grenzwerte für Kennzahlen.
Wann entsteht der Leverage-Effekt positiv?|Gesamtkapitalrendite liegt über dem Fremdkapitalzins|Zins liegt über der Rendite|Schulden sind null|Umsatz sinkt|Dann hebt Fremdkapital die Eigenkapitalrendite, aber auch das Risiko.
Was berechnet die Annuitätenmethode?|Gleichmäßigen jährlichen Überschuss einer Investition|Kürzeste Rückzahlung|Höchsten Verkaufspreis|Steuerlast|Sie verteilt den Kapitalwert auf die Laufzeit.
Was ist eine Schwäche der Amortisationsrechnung?|Sie ignoriert Zahlungen nach der Rückzahlung|Sie braucht zu viele Daten|Sie gilt nur für Banken|Sie nutzt nur Steuern|Sie misst eher Risiko als Rentabilität.
Was ist eine Sensitivitätsanalyse?|Wirkung einzelner Annahmen auf das Ergebnis prüfen|Mitarbeiter befragen|Kosten schätzen ohne Daten|Rechnungen kontrollieren|Zum Beispiel: Was passiert bei 5 % weniger Absatz?
Was ist der Unterschied zwischen Szenario und Sensitivität?|Szenario ändert mehrere Annahmen zugleich|Es gibt keinen|Sensitivität ändert alles zugleich|Szenario ändert nie etwas|Typisch sind Basis-, Best- und Worst-Case.
Was bedeutet „Top-down“ in der Planung?|Ziele kommen von der Leitung|Bereiche planen zuerst|Nur Fixkosten werden geplant|Planung ohne Ziele|Bottom-up geht umgekehrt, das Gegenstromverfahren verbindet beides.
Was bedeutet das S in SMART-Zielen?|Spezifisch|Schnell|Strategisch|Sparsam|Dazu messbar, attraktiv oder akzeptiert, realistisch und terminiert.
Was ist eine Red-Flag-Kennzahl im Bericht am ehesten?|Wert, der früh vor Problemen warnt|Wert ohne Bedeutung|Größter Umsatz|Farbe des Diagramms|Zum Beispiel stark steigende Überfälligkeiten.
Was ist Materialaufwandsquote?|Materialaufwand geteilt durch Umsatz oder Gesamtleistung|Umsatz geteilt durch Material|Lagerdauer|Ausschuss je Schicht|Wichtig ist, immer dieselbe Bezugsgröße zu nutzen.
Was misst die OEE in der Produktion?|Verfügbarkeit mal Leistung mal Qualität|Umsatz mal Marge|Kosten je Mitarbeiter|Lagerreichweite|Overall Equipment Effectiveness.
Welche Bewertung unterstellt, dass zuerst Gekauftes zuerst verbraucht wird?|FIFO|LIFO|HIFO|LOFO|First in, first out. LIFO ist nach IFRS nicht erlaubt.
Was passiert bei steigenden Preisen mit FIFO?|Der Lagerbestand ist eher hoch bewertet|Der Gewinn ist immer null|Der Bestand ist eher niedrig bewertet|Es ändert sich nichts|Verbraucht werden rechnerisch die alten, günstigeren Einkäufe.
Was ist ein One-off im Ergebnis?|Einmaleffekt|Monatlicher Aufwand|Abschreibung|Mindestumsatz|Man bereinigt ihn oft, um das normale Geschäft zu sehen.
Was bedeutet YTD?|Seit Jahresbeginn|Letztes Quartal|Pro Tag|Nächstes Jahr|Year to date.
Was ist die CAGR?|Durchschnittliche jährliche Wachstumsrate|Kapitalrendite|Kundenabwanderung|Kostenquote|Sie rechnet mit Zinseszins, nicht mit dem einfachen Durchschnitt.
Was ist Benchmarking?|Vergleich mit den Besten oder anderen Einheiten|Bestellung auf Vorrat|Bewertung von Bänken|Prüfung durch das Finanzamt|Hilft, Lücken und Ideen zu finden.`
};
