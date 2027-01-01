# Bilder der Übungen neu rechnen

Die App braucht diese Werkzeuge nicht. Sie erzeugen die Bilder in `img/` aus dem 3D-Modell (Lizenz: `img/LIZENZ.md`).

1. Datenpaket `@authorod/svitylo-3d-anatomy-data` 1.2.0 und `three` 0.170 in einen Arbeitsordner entpacken
   (`_authorod_svitylo-3d-anatomy-data/`, `nm/package/`), diese Dateien nach `work/` kopieren.
2. Im Arbeitsordner `node work/dec.mjs`, dann in `work/`: `prep.py`, `rig.py`, `cut.py` (braucht numpy, scipy, Pillow).
3. Server auf Port 8781 im Arbeitsordner starten, dann `node ex.js "" 1120 8 fr` (Ordner `fr` anlegen), `node body.js t|f|b` (Ordner `bd`), `node cardio.js "" 1120 10 fr` (Rudern, Rad, Schwimmen, Crosstrainer), `body.py`, `enc.py`.

Neue Übung: Haltung in `workout.js` (Feld `p`), Feinheiten und Muskeln in `poses.js`, danach `WX_HI` in `workout.js` ergänzen.
