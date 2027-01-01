# Mein Alltag – Essen & Einkauf

Persönliche Handy-App (PWA) nur für das Thema Ernährung: Wochenplan mit Vorschlägen (Bücher und Rezepte lassen sich ausnehmen), Rezepte, Einkaufsliste (unbedingt kaufen / wahrscheinlich vorrätig, gleiche Zutaten werden zusammengerechnet) und Einkaufsmodus im Laden.

## Dateien
- `index.html` – Gerüst, `style.css` – Design, `app.js` – Logik, `nutrition.js` – Nährwerte (Richtwerte) und Zuordnung der Zutaten, `fit.js` – Reiter „Fit“ (persönlich), `train.js` – Trainingsplan, geführtes Training, Gewohnheiten, Schwerpunkte mit Stufen, Wochenrückblick und Serien, `guide.js` – Begleiter auf der Startseite (eine Frage nach der anderen, passend zur Uhrzeit), `mix.js` – Mahlzeiten aus Zutaten zusammenstellen und Einträge ändern, `coach.js` – Trainingsplaner (baut Pläne aus Ziel, Sportarten und Tagen), `workout.js` – Übungssammlung mit gezeichneten Figuren, `sync.js` – Abgleich, `games.js` – weitere Spiele (Worträtsel, Sudoku, Kopfrechnen, Zeitstrahl), `learn.js`, `quiz.js`, `quiz2.js`, `quiz3.js` – Gamecenter mit Wissensrunden, `catalog2.js` – großes Sortiment für den Einkauf, `catalog.js` – Zutatenkatalog und Rezeptvorlagen
- `sw.js`, `manifest.json`, `icons/` – Offline und Installation auf dem Handy

## Gemeinsame Sicht
Mit einem gemeinsamen Zugang (Supabase, Server in der EU (Paris)) sehen mehrere Handys dieselben Daten. Die App gleicht Änderungen pro Eintrag ab, funktioniert offline weiter und holt Änderungen beim Öffnen und alle 30 Sekunden. Einrichtung: `supabase/setup.sql` und `supabase/fit.sql` ausführen, Registrierung abschalten, Benutzer anlegen. Die Schrift Poppins liegt lokal in `fonts/`. Die Fitnessdaten liegen getrennt in der Tabelle `fit`; dort sieht jede Person nur ihre eigenen Zeilen.

## Daten
Alles liegt nur im Browser des Handys (localStorage), nichts wird gesendet. Unter „Mehr“ gibt es die Datensicherung. Frühere Daten (Aufgaben, Gewohnheiten, Notizen …) bleiben unangetastet gespeichert und sind in der Sicherung enthalten.

## Hinweis
Private Familien-App für Essensplanung. Die Daten liegen nicht in diesem Repository.
