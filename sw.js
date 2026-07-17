// Service Worker — OEE Lion Fitness PWA
const CACHE = 'oee-lion-v1';
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Instala e faz cache dos arquivos principais
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => {
      return cache.addAll(ARQUIVOS).catch(() => {
        // Ignora erros de ícones ainda não gerados
        return cache.add('./index.html');
      });
    })
  );
  self.skipWaiting();
});

// Ativa e limpa caches antigos
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Estratégia: Network first, fallback para cache
// Requisições para a API do JSONBin sempre vão para a rede
self.addEventListener('fetch', e => {
  const url = e.request.url;

  // Requisições para JSONBin: sempre rede (nunca cache)
  if(url.includes('jsonbin.io')){
    e.respondWith(fetch(e.request));
    return;
  }

  // Demais recursos: tenta rede primeiro, usa cache se offline
  e.respondWith(
    fetch(e.request)
      .then(resp => {
        // Atualiza o cache com a resposta mais recente
        if(resp && resp.status === 200 && e.request.method === 'GET'){
          const clone = resp.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});
