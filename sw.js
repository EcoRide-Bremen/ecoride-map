// EcoRide Service Worker: network-only, kein Cache, keine Speicherung von Antworten.
// Einziger Eingriff: Navigation auf die exakte App-Basis (./ bzw. ./index.html, ohne Query)
// bekommt bei Netzwerkfehler eine synthetische Offline-Seite. Alles andere bleibt unberührt.
const BASE_PATH = new URL("./", self.registration.scope).pathname;
const INDEX_PATH = BASE_PATH + "index.html";

const OFFLINE_HTML = `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>EcoRide – Offline</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0f14;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
main{max-width:360px}
button{margin-top:16px;padding:12px 20px;border:0;border-radius:10px;background:#c7d92c;color:#0b0f14;font:inherit;font-weight:600;cursor:pointer}
</style></head><body><main role="alert">
<h1>Keine Verbindung</h1>
<p>EcoRide benötigt eine Internetverbindung für die Live-Karte. Es werden keine Fahrtdaten offline gespeichert.</p>
<button type="button" onclick="location.reload()">Erneut versuchen</button>
</main></body></html>`;

self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (event) => { event.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.mode !== "navigate") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.search !== "") return;
  if (url.pathname !== BASE_PATH && url.pathname !== INDEX_PATH) return;
  event.respondWith(
    fetch(req, { cache: "no-store" }).catch(() => new Response(OFFLINE_HTML, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
    }))
  );
});
