# ecoride-map
EcoRide Live-Karte

## Auth-V1-Teststand

Testprojekt: `bkzokvzynuksylugovks`. Für Cloudflare Pages `./build.sh` mit Node.js ausführen und den Repository-Stamm als Ausgabe verwenden.

Build-Variablen: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` und `MAPBOX_TOKEN`. Alle drei sind erforderlich. Der Build erzeugt die nicht versionierte `config.js`; `config.js.example` dokumentiert das Format. Die Werte werden im Browser geladen; keine privaten oder Server-Schlüssel verwenden.

Die HTML-Datei registriert optional bei der Push-Einrichtung `./eco-checkin-sw.js`. Die Datei liegt diesem Stand nicht bei; kein Manifest und kein Offline-Nachweis.

Merge nach main = Go-Live
