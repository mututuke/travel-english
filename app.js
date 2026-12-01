'use strict';
const $ = s => document.querySelector(s);
const view = $('#view');
const qInput = $('#q');
const FAV_KEY = 'fav-v1';
const VOICE_KEY = 'voice-v1';
const TAG = { q: '聞かれる', w: '単語' };

const ALL = [];
SCENES.forEach(sc => sc.items.forEach(([t, ja, en, ipa]) => ALL.push({ t, ja, en, ipa, sc })));
const byKey = new Map(ALL.map(it => [it.en, it]));

let favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
const saveFavs = () => localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = en => esc(en).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = en => en.replace(/\*\*/g, '');

// ---------- 音声 ----------
const synth = window.speechSynthesis;
let voice = null;

function englishVoices() {
  return synth ? synth.getVoices().filter(v => /^en/i.test(v.lang)) : [];
}
// iOSには効果音用の英語ボイス（Bubbles等）も混ざるので除外し、高品質・米国英語を優先する
const NOVELTY = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Kathy|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Ralph|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley/i;
function score(v) {
  let s = 0;
  if (/^en[-_]US/i.test(v.lang)) s += 10;
  if (/premium|プレミアム/i.test(v.name)) s += 8;
  else if (/enhanced|拡張/i.test(v.name)) s += 5;
  if (/Siri/i.test(v.name)) s += 3;
  if (/Ava|Samantha|Zoe|Allison|Evan|Nathan|Tom/i.test(v.name)) s += 2;
  if (NOVELTY.test(v.name)) s -= 30;
  return s;
}
function pickVoice() {
  const vs = englishVoices();
  if (!vs.length) return;
  const saved = localStorage.getItem(VOICE_KEY);
  voice = vs.find(v => v.name === saved) || vs.slice().sort((a, b) => score(b) - score(a))[0];
  if (location.hash === '#/settings') render();
}
if (synth) {
  pickVoice();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice);
  else synth.onvoiceschanged = pickVoice;
}
function speak(en) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(plain(en));
  u.lang = voice ? voice.lang : 'en-US';
  if (voice) u.voice = voice;
  u.rate = 0.95;
  synth.speak(u);
}

// ---------- 表示部品 ----------
function card(it) {
  const on = favs.has(it.en);
  return `<div class="card t-${it.t}" data-k="${esc(it.en)}">
    <div class="ja">${it.t !== 's' ? `<span class="tag">${TAG[it.t]}</span>` : ''}${esc(it.ja)}</div>
    <div class="en">${fmt(it.en)}</div>
    <div class="ipa">/${esc(it.ipa)}/</div>
    <button class="fav${on ? ' on' : ''}" aria-label="お気に入り">${on ? '★' : '☆'}</button>
    <span class="play" aria-hidden="true">▶</span>
  </div>`;
}
function toggleFav(key) {
  favs.has(key) ? favs.delete(key) : favs.add(key);
  saveFavs();
}

// ---------- 画面 ----------
function home() {
  const q = qInput.value.trim().toLowerCase();
  if (q) {
    const r = ALL.filter(it => it.ja.toLowerCase().includes(q) || plain(it.en).toLowerCase().includes(q));
    view.innerHTML = r.length
      ? `<p class="note">${r.length}件</p>` + r.map(it => `<div class="from">${it.sc.icon} ${esc(it.sc.name)}</div>` + card(it)).join('')
      : `<div class="empty">見つかりませんでした</div>`;
    return;
  }
  view.innerHTML = `<div class="grid">${SCENES.map(sc =>
    `<a class="scene" href="#/s/${sc.id}"><span class="ic">${sc.icon}</span><span class="nm">${esc(sc.name)}</span><span class="ct">${sc.items.length}文</span></a>`
  ).join('')}</div>`;
}

function scene(id) {
  const sc = SCENES.find(s => s.id === id);
  if (!sc) { location.hash = '#/'; return; }
  view.innerHTML = `<div class="bar"><a href="#/" class="back">‹ 戻る</a><h2>${sc.icon} ${esc(sc.name)}</h2></div>`
    + (sc.note ? `<p class="note">${esc(sc.note)}</p>` : '')
    + ALL.filter(it => it.sc === sc).map(card).join('');
}

function favView() {
  const list = ALL.filter(it => favs.has(it.en));
  view.innerHTML = `<div class="bar"><h2>★ お気に入り</h2></div>` + (list.length
    ? list.map(it => `<div class="from">${it.sc.icon} ${esc(it.sc.name)}</div>` + card(it)).join('')
    : `<div class="empty">まだありません。<br>文の右上の ☆ を押すと、ここに集まります。</div>`);
}

// 練習
let P = null;
let lastScope = 'all';
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function startPractice(mode) {
  const scope = $('#pScope').value;
  lastScope = scope;
  let list = scope === 'all' ? ALL : scope === 'fav' ? ALL.filter(it => favs.has(it.en)) : ALL.filter(it => it.sc.id === scope);
  // 「聞かれる」文は自分が言う文ではないので、言う練習からは外す
  if (mode === 'say') list = list.filter(it => it.t !== 'q');
  if (!list.length) { $('#pMsg').textContent = '練習する文がありません'; return; }
  P = { mode, list: shuffle(list.slice()), i: 0, shown: false };
  practice();
}
function practice() {
  if (!P) {
    const opts = [`<option value="all">すべてのシーン</option>`, `<option value="fav">★ お気に入り</option>`]
      .concat(SCENES.map(sc => `<option value="${sc.id}">${sc.icon} ${esc(sc.name)}</option>`)).join('');
    view.innerHTML = `<div class="bar"><h2>🎯 練習</h2></div>
      <label class="field"><span>練習する範囲</span><select id="pScope">${opts}</select></label>
      <button class="btn primary" data-act="say">言う練習<small>日本語を見て、英語を声に出す</small></button>
      <button class="btn" data-act="listen">聞く練習<small>英語を聞いて、意味を考える</small></button>
      <p class="note" id="pMsg"></p>`;
    $('#pScope').value = lastScope;
    return;
  }
  if (P.i >= P.list.length) {
    view.innerHTML = `<div class="bar"><h2>おわり</h2></div>
      <div class="pcard"><div class="pja">${P.list.length}文、おつかれさまでした</div></div>
      <button class="btn primary" data-act="again">もう一度</button>
      <button class="btn" data-act="end">範囲を選び直す</button>`;
    return;
  }
  const it = P.list[P.i];
  const on = favs.has(it.en);
  const title = P.mode === 'say' ? '言う練習' : '聞く練習';
  let body;
  if (P.mode === 'say') {
    body = `<div class="pja">${esc(it.ja)}</div>` + (P.shown
      ? `<div class="pen">${fmt(it.en)}</div><div class="pipa">/${esc(it.ipa)}/</div>`
      : `<div class="hint">英語で言ってから、答えを見る</div>`);
  } else {
    body = `<button class="bigplay" data-act="replay" aria-label="もう一度聞く">▶</button>` + (P.shown
      ? `<div class="pen">${fmt(it.en)}</div><div class="pipa">/${esc(it.ipa)}/</div><div class="psub">${esc(it.ja)}</div>`
      : `<div class="hint" style="text-align:center">意味を考えてから、答えを見る</div>`);
  }
  view.innerHTML = `<div class="bar"><button class="back" data-act="end">‹ やめる</button><h2>${title}　${P.i + 1} / ${P.list.length}</h2></div>
    <div class="pcard">${body}
      <button class="fav${on ? ' on' : ''}" data-act="pfav" aria-label="お気に入り">${on ? '★' : '☆'}</button></div>
    ${P.shown
      ? `<div class="row"><button class="btn" data-act="prev">前へ</button><button class="btn primary" data-act="next">次へ</button></div>`
      : `<button class="btn primary" data-act="show">答えを見る</button>`}`;
}

function settings() {
  const vs = englishVoices();
  const opts = vs.map(v => `<option value="${esc(v.name)}"${voice && v.name === voice.name ? ' selected' : ''}>${esc(v.name)}（${esc(v.lang)}）</option>`).join('');
  view.innerHTML = `<div class="bar"><h2>⚙️ 設定</h2></div>
    <h3>読み上げの声</h3>
    ${vs.length
      ? `<label class="field"><select id="voiceSel">${opts}</select></label>
         <button class="btn" data-act="vtest">▶ 試しに聞く</button>`
      : `<p class="note">英語の声が見つかりません。少し待ってから開き直してください。</p>`}
    <p class="note">もっと自然な声にしたいとき：iPhoneの「設定」→「アクセシビリティ」→「読み上げコンテンツ」→「声」→「英語」で、「Ava（プレミアム）」などをダウンロードしてから、ここで選び直してください。</p>
    <p class="note">声が出ないときは、iPhoneの消音スイッチと音量を確認してください。</p>
    <h3>表示の見方</h3>
    <p class="note"><b style="color:var(--accent)">太字</b>は強く読む単語。<span class="tag">聞かれる</span>は相手に言われる文、<span class="tag" style="background:#eceae4;color:var(--sub)">単語</span>は聞き取り用の単語です。</p>
    <p class="note">全${ALL.length}文 ・ 一度開けばネットなしで使えます</p>`;
}

// ---------- ルーティング ----------
function render() {
  const h = location.hash || '#/';
  let tab = 'home';
  if (h.startsWith('#/s/')) scene(h.slice(4));
  else if (h === '#/fav') { tab = 'fav'; favView(); }
  else if (h === '#/practice') { tab = 'practice'; practice(); }
  else if (h === '#/settings') { tab = 'settings'; settings(); }
  else home();
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
}
window.addEventListener('hashchange', () => {
  if (location.hash && location.hash !== '#/') qInput.value = '';
  render();
  window.scrollTo(0, 0);
});

qInput.addEventListener('input', () => {
  if (location.hash && location.hash !== '#/') location.hash = '#/';
  else home();
});

view.addEventListener('change', e => {
  if (e.target.id === 'voiceSel') {
    localStorage.setItem(VOICE_KEY, e.target.value);
    pickVoice();
    speak('Hi, nice to meet you.');
  }
});

view.addEventListener('click', e => {
  const actEl = e.target.closest('[data-act]');
  if (actEl) {
    const act = actEl.dataset.act;
    if (act === 'say' || act === 'listen') {
      startPractice(act);
      if (P && act === 'listen') speak(P.list[0].en);
    } else if (act === 'show') {
      P.shown = true; practice(); speak(P.list[P.i].en);
    } else if (act === 'next' || act === 'prev') {
      P.i = act === 'next' ? P.i + 1 : Math.max(0, P.i - 1);
      P.shown = false; practice();
      if (P.mode === 'listen' && P.i < P.list.length) speak(P.list[P.i].en);
    } else if (act === 'replay') {
      speak(P.list[P.i].en);
    } else if (act === 'pfav') {
      toggleFav(P.list[P.i].en); practice();
    } else if (act === 'again') {
      P = { ...P, list: shuffle(P.list.slice()), i: 0, shown: false }; practice();
      if (P.mode === 'listen') speak(P.list[0].en);
    } else if (act === 'end') {
      P = null; practice();
    } else if (act === 'vtest') {
      speak('Hi, nice to meet you.');
    }
    return;
  }
  const cardEl = e.target.closest('.card');
  if (!cardEl) return;
  const key = cardEl.dataset.k;
  if (e.target.closest('.fav')) {
    toggleFav(key);
    const on = favs.has(key);
    const b = cardEl.querySelector('.fav');
    b.classList.toggle('on', on);
    b.textContent = on ? '★' : '☆';
    if (location.hash === '#/fav' && !on) favView();
    return;
  }
  const it = byKey.get(key);
  if (it) speak(it.en);
});

render();
