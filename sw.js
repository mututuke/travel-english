// 文を追加・修正したら VERSION を上げる（上げないと iPhone に古い内容が残る）
const VERSION = 'v13';
const CACHE = 'tabi-eigo-' + VERSION;
// audio-list.js は make-audio.js が音声と一緒に書き出す（AUDIO_FILES を定義）
importScripts('audio-list.js');
const FILES = ['./', './index.html', './app.js', './phrases.js', './grammar.js', './words.js', './vary.js', './svo.js','./manifest.webmanifest', './icon-180.png', './icon-512.png', './audio-list.js']
  .concat(self.AUDIO_FILES);

// iPhone はアプリを閉じると取り込みが止まり、1件でも失敗すると古い版のまま残る。
// 音声はファイル名が英文のハッシュで中身が変わらないので前の版から写し、取り直すのは文や画面のファイルだけにする
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(FILES.map(async f => {
      if (f.startsWith('./audio/')) {
        const old = await caches.match(f);
        if (old) return cache.put(f, old);
      }
      // 端末の HTTP キャッシュに残った古いファイルを拾わないよう、サーバーから取り直す
      const res = await fetch(f, { cache: 'reload' });
      if (!res.ok) throw new Error(f + ' ' + res.status);
      await cache.put(f, res);
    }));
    await self.skipWaiting();
  })());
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
