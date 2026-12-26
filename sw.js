/* Flash Studio : service worker minimal (installation sur l'écran d'accueil). Aucun cache : toujours la dernière version. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  /* jamais la copie gardée par le téléphone : après une coupure, iOS rouvrait une version vieille de plusieurs jours */
  e.respondWith(fetch(e.request.url, {cache: 'no-store', credentials: 'same-origin'}).catch(() => fetch(e.request)).catch(() => new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#07070A;color:#F4F2EC;font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0;text-align:center;padding:24px"><div><h2>Pas de connexion</h2><p>Vérifie ta connexion internet, puis rouvre Flash Studio.</p></div>', {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
});
