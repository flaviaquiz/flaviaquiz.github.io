# Flavia-Quiz

Ein pinkes, animiertes Freundinnen-Quiz mit 20 Runden, Namenseingabe und gemeinsamer Rangliste.

## Funktionen

- Vor dem Start: Name eingeben und wählen, ob der Versuch **gewertet** (Rangliste) oder nur **geübt** wird.
- Am Ende: Ergebnis plus Rangliste (Top 5 und der eigene Platz), dazu eine eigene Ranglisten-Seite mit Siegertreppchen.
- Gezählt wird der beste gewertete Versuch pro Name. Bei Gleichstand gewinnt, wer schneller war.

## Lokal starten

```bash
python3 -m http.server 4173
```

Die Seite ist anschließend unter <http://localhost:4173> erreichbar.

## Online-Rangliste (Supabase, kostenlos)

Ohne Einrichtung speichert das Quiz die Rangliste nur im jeweiligen Browser. Damit alle
dieselbe Rangliste sehen, einmalig Supabase verbinden:

1. Auf <https://supabase.com> kostenlos registrieren und ein neues Projekt anlegen
   (Region z. B. Frankfurt).
2. Im Projekt links auf **SQL Editor**, den Inhalt von `supabase/setup.sql` einfügen und **Run** klicken.
3. Unter **Project Settings → API Keys** (bzw. **Data API**) die **Project URL** und den
   **Publishable key** (oder den alten `anon`-Key) kopieren.
4. Beide Werte in `config.js` eintragen und auf `main` pushen.

Der Publishable/anon-Key darf öffentlich im Code stehen, die Tabelle erlaubt per Row Level
Security nur Lesen und Eintragen, kein Ändern oder Löschen. Einträge löschen (z. B. Spaßnamen)
geht im Supabase-Dashboard unter **Table Editor → leaderboard**.

## Veröffentlichung

Die App wird über GitHub Pages veröffentlicht. Nach einem Push auf `main` läuft der
Workflow `.github/workflows/deploy-pages.yml` automatisch.
