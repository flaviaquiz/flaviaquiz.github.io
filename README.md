# Flavia-Quiz

Ein pinkes, animiertes Freundinnen-Quiz mit 20 Runden, Namenseingabe und gemeinsamer Rangliste.

## Funktionen

- Vor dem Start: Name eingeben und wählen, ob der Versuch **gewertet** (Rangliste) oder nur **geübt** wird.
- Am Ende: Ergebnis plus Rangliste (Top 5 und der eigene Platz), dazu eine eigene Ranglisten-Seite mit Siegertreppchen.
- Gezählt wird der beste gewertete Versuch pro Name. Bei Gleichstand gewinnt, wer schneller war.
- Design-Mix "Swiss Sticker-Chaos" (Tag) und "Zürich bei Nacht" (Party-Fragen und Ergebnis):
  jede Frage hat eigene Hintergrundfarbe, Sticker und einen eigenen Effekt (`scene` und `fx` in `script.js`).
- Tiere aus Antworten oder dem Namen laufen über den Bildschirm, die Sticker auf der Startseite lassen sich antippen.
- Antworten werden bei jedem Spiel neu gemischt.
- Spielgefühl: Combo-Aura (3/5/10/15/20), Herzschlag beim letzten Leben, Finale-Modus, Flavia-Stimmungen, Trommelwirbel vor dem Urteil, Tasten 1-4 und Enter.
- Klang: eigene Web-Audio-Engine (keine Dateien), Ton an/aus wird gemerkt.
- Teilen: Story-Bild 1080x1920 mit Safe-Zones, Teilen-Fenster mit Vorschau, Speichern und Kopieren.
- Spielstand überlebt einen Reload (Weiterspielen-Banner).
- Konfetti-Effekte mit [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC-Lizenz, liegt in `vendor/`).

## Lokal starten

```bash
python3 -m http.server 4173
```

Die Seite ist anschliessend unter <http://localhost:4173> erreichbar.

## Online-Rangliste (Supabase, kostenlos)

Ohne Einrichtung speichert das Quiz die Rangliste nur im jeweiligen Browser. Damit alle
dieselbe Rangliste sehen, einmalig Supabase verbinden:

1. Auf <https://supabase.com> kostenlos registrieren und ein neues Projekt anlegen
   (Region z. B. Frankfurt).
2. Im Projekt links auf **SQL Editor**, den Inhalt von `supabase/setup.sql` einfügen und **Run** klicken.
3. Unter **Project Settings → API Keys** (bzw. **Data API**) die **Project URL** und den
   **Publishable key** (oder den alten `anon`-Key) kopieren.
4. Beide Werte in `config.js` eintragen und auf `main` pushen.
5. Zusätzliche Absicherung: auch `supabase/hardening.sql` im SQL Editor ausführen
   (Plausibilitätsprüfung der Zeit, keine Links im Namen, Spam-Bremse, Zeitstempel nur vom Server).

Der Publishable/anon-Key darf öffentlich im Code stehen, die Tabelle erlaubt per Row Level
Security nur Lesen und Eintragen, kein Ändern oder Löschen. Einträge löschen (z. B. Spassnamen)
geht im Supabase-Dashboard unter **Table Editor → leaderboard**.

## Link ohne GitHub-Benutzernamen (flaviaquiz.github.io)

1. Auf <https://github.com/organizations/plan> eine kostenlose Organisation (Plan **Free**)
   mit dem Namen `flaviaquiz` anlegen.
2. In diesem Repo: **Settings → General → Danger Zone → Transfer ownership** und die
   Organisation `flaviaquiz` als neuen Besitzer wählen.
3. Im übertragenen Repo unter **Settings → General** den Repo-Namen in
   `flaviaquiz.github.io` ändern.
4. Unter **Actions** den Workflow **Deploy Flavia Quiz** einmal mit **Run workflow** starten.
   Danach ist das Quiz unter <https://flaviaquiz.github.io> erreichbar.

Alte Links auf das Repo leitet GitHub automatisch weiter, die alte Pages-Adresse
`flaviaquiz.github.io` aber nicht.

## Veröffentlichung

Die App wird über GitHub Pages veröffentlicht. Nach einem Push auf `main` läuft der
Workflow `.github/workflows/deploy-pages.yml` automatisch.
