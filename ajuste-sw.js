/* 02/12/2026: só para o Chrome deixar instalar o "Ajuste de Assinatura" na tela inicial. Não guarda nada; tudo vai direto à internet. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
