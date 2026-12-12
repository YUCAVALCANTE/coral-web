// O Coral Web virou Silk.web (https://yucavalcante.com/silk-web/). Este service worker substitui o antigo:
// apaga a cópia offline do Coral Web, sai do caminho e manda as páginas abertas para o Silk.web.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.startsWith('coral-web')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(c => c.navigate('/silk-web/' + c.url.split('/coral-web/')[1]).catch(() => {}));
  })());
});
