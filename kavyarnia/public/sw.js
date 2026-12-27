self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { /* порожнє сповіщення */ }
  e.waitUntil(self.registration.showNotification(d.title || 'Новина від кав\'ярні', { body: d.body || '', tag: d.tag, icon: '/icon-192.png', lang: 'uk' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => { const w = l.find(c => new URL(c.url).pathname === '/'); return w ? w.focus() : self.clients.openWindow('/'); }));
});
