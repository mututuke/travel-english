// 文を追加・修正したら VERSION を上げる（上げないと iPhone に古い内容が残る）
const VERSION = 'v9';
const CACHE = 'tabi-eigo-' + VERSION;
// audio-list.js は make-audio.js が音声と一緒に書き出す（AUDIO_FILES を定義）
importScripts('audio-list.js');
const FILES = ['./', './index.html', './app.js', './phrases.js', './grammar.js', './words.js', './vary.js', './svo.js','./manifest.webmanifest', './icon-180.png', './icon-512.png', './audio-list.js']
  .concat(self.AUDIO_FILES);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))
  );
});
