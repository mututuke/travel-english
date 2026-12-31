// 文を追加・修正したら VERSION を上げる（上げないと iPhone に古い内容が残る）
const VERSION = 'v45';
const PREFIX = 'tabi-eigo-';
const CACHE = PREFIX + VERSION;
// 同じ英文のまま声だけ録り直した音声。前の版から写すと古い声が残るので、これだけはサーバーから取り直す
const REDONE = new Set(['./audio/0eafcf72.mp3', './audio/16b214be.mp3', './audio/2995bea2.mp3', './audio/39c617c5.mp3', './audio/3fcc30f5.mp3', './audio/449fcf12.mp3', './audio/60e272e4.mp3', './audio/77a5020f.mp3', './audio/87312f68.mp3', './audio/95a28b88.mp3', './audio/980d7b8c.mp3', './audio/9d7c11c7.mp3', './audio/a5a93d2e.mp3', './audio/a8feb80e.mp3', './audio/ad232bb1.mp3', './audio/b4f8950c.mp3', './audio/bd2c7893.mp3', './audio/d1364000.mp3', './audio/d385a7ac.mp3', './audio/e7809a89.mp3', './audio/f6062cee.mp3']);
// audio-list.js は make-audio.js が音声と一緒に書き出す（AUDIO_FILES を定義）
importScripts('audio-list.js');
const FILES = ['./', './index.html', './app.js', './phrases.js', './grammar.js', './words.js', './vary.js', './svo.js', './vocab.js', './kids-art.js', './manifest.webmanifest', './icon-180.png', './icon-512.png', './rain-far.png', './rain-near.webp', './rain-drop.webp', './frost.png', './audio-list.js']
  .concat(self.AUDIO_FILES);

// iPhone はアプリを閉じると取り込みが止まり、1件でも失敗すると古い版のまま残る。
// 音声はファイル名が英文のハッシュで中身が変わらないので前の版から写し、取り直すのは文や画面のファイルだけにする
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(FILES.map(async f => {
      if (f.startsWith('./audio/') && !REDONE.has(f)) {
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
      // 同じ mututuke.github.io に置いたほかのアプリのキャッシュも見えるので、このアプリの古い版だけを消す
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))
  );
});
