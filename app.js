'use strict';
const $ = s => document.querySelector(s);
const view = $('#view');
const qInput = $('#q');
const RANK_KEY = 'rank-v1';
const MODE_KEY = 'mode-v1';
const SORT_KEY = 'sort-v1';
const TAG = { q: '聞かれる', w: '単語' };
const MODES = { travel: '旅行', expo: '出張', work: '仕事', chat: '雑談' };
const IC = {
  play: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
};
const WAVE = '<span class="wave"><i></i><i></i><i></i><i></i></span>';
const modeOf = sc => sc.mode || 'travel';
let mode = localStorage.getItem(MODE_KEY);
if (!(mode in MODES)) mode = 'travel';
let sortByRank = localStorage.getItem(SORT_KEY) === '1';
const AREA_KEY = 'area-v1';
let area = localStorage.getItem(AREA_KEY) || 'all';

const ALL = [];
SCENES.forEach(sc => sc.items.forEach(([t, ja, en, ipa, a]) => ALL.push({ t, ja, en, ipa, sc, a: a === 'a' })));
// 「聞かれる」文のすぐ後に続く返答（5番目に 'a' が付いた文）を、その質問の答えとしてつなぐ
ALL.forEach((it, i) => {
  if (it.t !== 'q') return;
  it.ans = [];
  for (let j = i + 1; j < ALL.length && ALL[j].sc === it.sc && ALL[j].a; j++) it.ans.push(ALL[j]);
});
const byKey = new Map(ALL.map(it => [it.en, it]));
// 2つ以上の場面にある文は、重要度や数を数えるときは1つにまとめる
const UNIQ = ALL.filter(it => byKey.get(it.en) === it);
// 単語タブの語。重要度は単語タブでつけ、重要度の一覧には出さず、練習の範囲として選べる
const VOCAB_TABS = { travel: '旅行', expo: '出張', work: '仕事', art: 'アート' };
const VOCAB_KEY = 'vocab-v1';
let vocabTab = localStorage.getItem(VOCAB_KEY);
if (!(vocabTab in VOCAB_TABS)) vocabTab = 'travel';
const VOC = VOCAB.flatMap(g => g.items.map(([en, ja, ipa]) => ({ t: 'w', ja, en, ipa, sc: g })));
VOC.forEach(it => { if (!byKey.has(it.en)) byKey.set(it.en, it); });
const inArea = () => area === 'all' ? UNIQ : ALL.filter(it => modeOf(it.sc) === area);
const areaSeg = () => `<div class="seg">${Object.entries({ all: 'すべて', ...MODES }).map(([k, label]) =>
  `<button class="${k === area ? 'on' : ''}" data-act="area" data-a="${k}">${label}</button>`).join('')}</div>`;

// 重要度（0〜5）。何もつけていない文は1、0は消す候補。旧バージョンのお気に入りは重要度3として引き継ぐ
let ranks = JSON.parse(localStorage.getItem(RANK_KEY) || 'null');
if (!ranks) {
  ranks = {};
  JSON.parse(localStorage.getItem('fav-v1') || '[]').forEach(k => { ranks[k] = 3; });
  localStorage.setItem(RANK_KEY, JSON.stringify(ranks));
}
// 1語違いの文を1つにまとめたので、消した文の重要度はまとめ先へ移す（高い方を残す）
const MERGED = {
  "What do you eat for Christmas in **Italy**?": "What do you do for Christmas in **Italy**?",
  "I'm gonna visit my **parents**.": "I'm gonna visit my **wife's** parents.",
  "Can I have an **aisle** seat?": "Can I have a **window** seat?",
  "Where is gate **twenty-five**?": "Where is **baggage claim**?",
  "Where is an **ATM**?": "Where is **baggage claim**?",
  "**Fish**, please.": "**Chicken**, please.",
  "Can I have a **blanket**?": "Can I have some **water**?",
  "To the **convention center**, please.": "To this **hotel**, please.",
  "Where is Hall **five**?": "Where is the **restroom**?",
  "Where is the **loading** area?": "Where is the **restroom**?",
  "Can I take a **look**?": "Can I take a **picture**?",
  "Can I take a **video**?": "Can I take a **picture**?",
  "Can I have the **bill**?": "Can I have the **menu**?",
  "**Still** water, please.": "A **beer**, please.",
  "I lost my **wallet**.": "I lost my **passport**.",
  "Thirteen **euros** fifty.": "Twenty-five **euros**.",
  "Nine fif**teen**.": "Ten **thirty**.",
  "This isn't **urgent**.": "This is **urgent**.",
  "Can you make it a little **darker**?": "Can you make it a little **brighter**?",
  "Can you make it a little **softer**?": "Can you make it a little **brighter**?",
  "Can you make the color a little **warmer**?": "Can you make it a little **brighter**?",
  "Can you make it a little **bigger**?": "Can you make it a little **brighter**?",
  "Can you make it a little **smaller**?": "Can you make it a little **brighter**?",
  "I think the shadows are too **strong**.": "I think it's too **bright**.",
  "Give me five **minutes**.": "Just a **moment**, please.",
  "I think that's a **great** idea.": "I think that's a **great** idea. Let me check.",
  "Good point. I'm gonna **think** about it.": "I think that's a **great** idea. Let me check.",
  "I'll write it **down** in the chat.": "I'm gonna send you what we **talked** about on chat.",
  "I'll send it on chat, **just in case**.": "I'll send it on **chat** later.",
  "I'll send you a **list** on chat.": "I'll send it on **chat** later.",
  "I sent you the **link**.": "I just **sent** it on chat.",
  "Can you check the **chat**?": "Did you see my **message**?",
  "Let me share my **screen**.": "Can you share your **screen**?",
  "I'll **reply** later.": "Let me check, and I'll get **back** to you.",
  "Can you finish it **today**?": "Can you get it done by **Friday**?",
  "Also, can you check **this**?": "Also, can you update the **document**?",
  "It's too **dark**, so can you make it brighter?": "This part doesn't look **right**. Can you fix it?",
  "It looks a little **unnatural**.": "I think it should be more **natural**.",
  "This part is too **thin**.": "I think it's too **bright**.",
  "It's **better** than before.": "It's way **better** now.",
  "I'm with my **coworkers**.": "I'm here with my **team**.",
  "How **much** is it?": "How **much** is this?",
  "Where is the **station**?": "Where is the **restroom**?",
  "Where is a **pharmacy**?": "Where is the **restroom**?",
  "Where can I buy a **ticket**?": "**Two** tickets, please.",
  "Can I have the **menu**?": "Do you have an **English** menu?",
  "A **beer**, please.": "**Chicken**, please.",
  "Can I have a **bag**?": "Can I have some **water**?",
  "I have a **headache**.": "I don't feel **well**.",
  "Give me a **second**.": "Just a **moment**, please.",
  "I work for a **CG** company.": "I work for a CG and **AI** company.",
  "We make **avatars**.": "We make avatars and AI for **robots**.",
  "Nice to **meet** you.": "Nice to **talk** to you.",
  "I'll check it **right away**.": "I'll check it **now**.",
  "This part is a little **off**. Can you fix it?": "This part doesn't look **right**. Can you fix it?",
  "I think it's a little too **bright**.": "I think it's too **bright**.",
  "This part looks a little **off**, so can you fix it?": "This part doesn't look **right**. Can you fix it?",
  "How **much** will it be?": "How **much** is this?",
  "Wanna go get a **drink**?": "Do you wanna go get a **drink**?",
  "Wanna get **lunch** together?": "Do you wanna get **lunch** together?",
  "I'm gonna send what we **talked** about on chat.": "I'm gonna send you what we **talked** about on chat.",
  "This part **bothers** me, so can you fix it?": "This part doesn't look **right**. Can you fix it?",
  "The **same**, please.": "Can I have the **same** as that?",
  "It's **under** …": "It's under **Tanaka**.",
  "It looks **strange**, so can you fix it?": "This part doesn't look **right**. Can you fix it?",
};
// 視察の単語はシーンから単語タブへ移し、太字の印が無くなった
VOCAB.find(g => g.id === 'v-booth').items.forEach(([en]) => { MERGED[`**${en}**`] = en; });
if (Object.keys(MERGED).some(k => k in ranks)) {
  for (const [from, to] of Object.entries(MERGED)) {
    if (!(from in ranks)) continue;
    const n = Math.max(ranks[to] ?? 1, ranks[from]);
    if (n === 1) delete ranks[to]; else ranks[to] = n;
    delete ranks[from];
  }
  localStorage.setItem(RANK_KEY, JSON.stringify(ranks));
}
const rankOf = it => ranks[it.en] ?? 1;
function setRank(key, n) {
  if (n === 1) delete ranks[key]; else ranks[key] = n;
  localStorage.setItem(RANK_KEY, JSON.stringify(ranks));
}
// 並び替えは安定ソートなので、同じ重要度の中では元の順が保たれる
const byRank = list => list.slice().sort((a, b) => rankOf(b) - rankOf(a));

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = en => esc(en).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = en => en.replace(/\*\*/g, '');
// 文型の印は {S|I} のように役割を書き、役割ごとに色を付ける（例文は svo.js、文法タブは grammar.js）
const SV_RE = /\{([SVOCM])\|([^}]+)\}/g;
const svo = ex => esc(ex).replace(SV_RE, (_, r, t) => `<span class="sv sv-${r}">${t}<i>${r}</i></span>`)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const SVO_MAP = new Map(SVO.map(t => {
  const i = t.indexOf('|'), body = t.slice(i + 1);
  return [body.replace(SV_RE, '$2'), { kind: t.slice(0, i), body }];
}));
const enHTML = en => { const v = SVO_MAP.get(en); return v ? svo(v.body) : fmt(en); };
const kindTag = en => {
  const v = SVO_MAP.get(en);
  return v ? `<span class="bk">${v.kind.split('+').map(n => '第' + n).join('＋')}文型</span>` : '';
};

// ---------- 音声 ----------
// 録音済みの音声ファイルを優先し、無いときだけ端末の読み上げを使う
// ファイル名は英文のFNV-1aハッシュ。tools/make-audio.js と同じ計算にそろえること
function audioName(en) {
  const s = plain(en);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
const player = new Audio();
const synth = window.speechSynthesis;
function markPlaying(key) {
  document.querySelectorAll('.card, [data-say]').forEach(c => c.classList.toggle('playing', (c.dataset.k || c.dataset.say) === key));
}
function ttsSpeak(en, done) {
  if (!synth) { if (done) done(); return; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(plain(en));
  u.lang = 'en-US';
  if (done) u.onend = u.onerror = done;
  synth.speak(u);
}
function speak(en) {
  if (synth) synth.cancel();
  player.pause();
  markPlaying(en);
  const done = () => markPlaying(null);
  player.onended = done;
  player.onerror = () => ttsSpeak(en, done);
  player.src = 'audio/' + audioName(en) + '.mp3';
  player.play().catch(e => { if (e.name !== 'AbortError') ttsSpeak(en, done); });
}

// ---------- 表示部品 ----------
function rankRow(it) {
  const r = rankOf(it);
  let stars = '';
  for (let n = 1; n <= 5; n++) stars += `<button data-r="${n}" class="${n <= r ? 'on' : ''}" aria-label="重要度${n}">${IC.star}</button>`;
  return `<div class="rank${r ? '' : ' zero'}" data-k="${esc(it.en)}"><span>${r ? '重要度' : '★0'}</span>${stars}</div>`;
}
// 文を単語に分け、LEX の「ひとまとまり」（最長5語）を優先して意味を当てる
function glossList(en) {
  const toks = plain(en).match(/[A-Za-z0-9'-]+/g) || [];
  const low = toks.map(t => t.toLowerCase());
  const out = [], seen = new Set();
  for (let i = 0; i < toks.length;) {
    let hit = null;
    for (let n = Math.min(5, toks.length - i); n >= 2 && !hit; n--) {
      const k = low.slice(i, i + n).join(' ');
      if (LEX[k]) { hit = [toks.slice(i, i + n).join(' '), LEX[k]]; i += n; }
    }
    if (!hit) { hit = [toks[i], LEX[low[i]] || '']; i++; }
    const key = hit[0].toLowerCase();
    if (!seen.has(key)) { seen.add(key); out.push(hit); }
  }
  return out;
}
function glossHTML(it) {
  const words = glossList(it.en).map(([w, m]) =>
    `<div class="gw"><b>${esc(w)}</b><span>${esc(m)}</span></div>`).join('');
  const v = VARY[plain(it.en)];
  const vary = v ? `<div class="gh">入れ替え例<span>${esc(v[0])}</span></div>` + v[1].map(([en, ja]) =>
    `<div class="gv"><div class="gven">${fmt(en)}</div><div class="gvja">${esc(ja)}</div></div>`).join('') : '';
  return `<div class="gloss"><div class="gh">単語</div>${words}${vary}</div>`;
}
const wordsBtn = it => it.t === 'w' ? '' : `<button class="wbtn" data-act="words">詳細 ▾</button>`;

function card(it) {
  return `<div class="card t-${it.t}" data-k="${esc(it.en)}">
    <div class="ja">${it.t !== 's' ? `<span class="tag">${TAG[it.t]}</span>` : ''}${esc(it.ja)}</div>
    <div class="en">${enHTML(it.en)}</div>
    <div class="ipa">/${esc(it.ipa)}/${kindTag(it.en)}</div>
    <div class="foot">${rankRow(it)}${wordsBtn(it)}</div>
    <span class="play" aria-hidden="true">${IC.play}${WAVE}</span>
  </div>`;
}
const sceneNo = sc => String(SCENES.filter(s => modeOf(s) === modeOf(sc)).indexOf(sc) + 1).padStart(2, '0');
function refreshRank(key) {
  const it = byKey.get(key);
  document.querySelectorAll('.rank').forEach(row => {
    if (row.dataset.k === key) row.outerHTML = rankRow(it);
  });
}
const sortButton = () =>
  `<button class="sortbtn" data-act="sort">${sortByRank ? '重要度順' : '元の順'}</button>`;

// ---------- 画面 ----------
function home() {
  const q = qInput.value.trim().toLowerCase();
  if (q) {
    let r = inArea().filter(it => it.ja.toLowerCase().includes(q) || plain(it.en).toLowerCase().includes(q));
    if (sortByRank) r = byRank(r);
    view.innerHTML = areaSeg() + (r.length
      ? `<div class="bar"><p class="note" style="flex:1;margin:0">${r.length}件</p>${sortButton()}</div>`
        + r.map(it => `<div class="from">${esc(it.sc.name)}</div>` + card(it)).join('')
      : `<div class="empty">見つかりませんでした</div>`);
    return;
  }
  const seg = Object.entries(MODES).map(([k, label]) =>
    `<button class="${k === mode ? 'on' : ''}" data-act="mode" data-m="${k}">${label}</button>`).join('');
  view.innerHTML = `<div class="seg">${seg}</div><div class="slist">${SCENES.filter(sc => modeOf(sc) === mode).map(sc =>
    `<a class="srow" href="#/s/${sc.id}"><span class="no">${sceneNo(sc)}</span><span class="nm">${esc(sc.name)}</span><span class="ct">${sc.items.length}文</span>${IC.chev}</a>`
  ).join('')}</div>`;
}

function scene(id) {
  const sc = SCENES.find(s => s.id === id);
  if (!sc) { location.hash = '#/'; return; }
  let list = ALL.filter(it => it.sc === sc);
  if (sortByRank) list = byRank(list);
  view.innerHTML = `<div class="bar"><a href="#/" class="back">${IC.back}戻る</a><span style="flex:1"></span>${sortButton()}</div>`
    + `<div class="bar"><h2><span class="no">${sceneNo(sc)}</span>${esc(sc.name)}</h2></div>`
    + (sc.note ? `<p class="note">${esc(sc.note)}</p>` : '') + SV_LEGEND
    + list.map(card).join('');
}

let rankTab = null;
const RANK_NOTE = {
  0: '消す候補です。「コピー」してチャットに貼ってください。',
  1: '最初はどの文も★1です。★1をもう一度押すと★0になります。',
};
const rankCount = n => inArea().filter(it => rankOf(it) === n).length;
function rankView() {
  if (rankTab === null) rankTab = rankCount(0) ? 0 : 1;
  const seg = [0, 1, 2, 3, 4, 5].map(n =>
    `<button class="${n === rankTab ? 'on' : ''}" data-act="rtab" data-n="${n}">★${n}<small>${rankCount(n)}</small></button>`).join('');
  const list = inArea().filter(it => rankOf(it) === rankTab);
  let lastSc = null;
  const cards = list.map(it => {
    const head = it.sc === lastSc ? '' : `<div class="from">${esc(it.sc.name)}</div>`;
    lastSc = it.sc;
    return head + card(it);
  }).join('');
  view.innerHTML = `<div class="bar"><h2>重要度</h2></div>${areaSeg()}<div class="seg rseg">${seg}</div>`
    + `<h3 class="rankhead">★${rankTab}<span>${list.length}文</span>`
    + (list.length ? `<button class="sortbtn" data-act="copy" data-n="${rankTab}">コピー</button>` : '') + `</h3>`
    + (RANK_NOTE[rankTab] ? `<p class="note">${RANK_NOTE[rankTab]}</p>` : '')
    + (cards || `<div class="empty">この重要度の文はありません</div>`);
}
// 星を押すたびに一覧を描き直すと文が消えて位置がずれるので、その場に残して薄くするだけにする
function refreshRankView(key) {
  document.querySelectorAll('.rseg button').forEach(b => { b.querySelector('small').textContent = rankCount(Number(b.dataset.n)); });
  const it = byKey.get(key);
  document.querySelectorAll('.card').forEach(c => { if (c.dataset.k === key) c.classList.toggle('off', rankOf(it) !== rankTab); });
}
// iOS の古い版では clipboard API が無いことがあるので、選択してコピーする方法も用意する
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  const ok = document.execCommand('copy');
  ta.remove();
  return ok ? Promise.resolve() : Promise.reject();
}

// 練習
let P = null;
let lastScope = null;
let lastRank = '1';
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function scopeList() {
  const scope = $('#pScope').value;
  lastScope = scope;
  lastRank = $('#pRank').value;
  const list = scope === 'all' ? UNIQ
    : scope.startsWith('all-') ? ALL.filter(it => modeOf(it.sc) === scope.slice(4))
    : scope.startsWith('voc-') ? VOC.filter(it => it.sc.group === scope.slice(4))
    : ALL.filter(it => it.sc.id === scope);
  return list.filter(it => rankOf(it) >= Math.max(1, Number(lastRank)));
}
function startPractice(pmode) {
  let list = scopeList();
  // 「聞かれる」文は自分が言う文ではないので、言う練習からは外す
  if (pmode === 'say') list = list.filter(it => it.t !== 'q');
  if (pmode === 'reply') list = list.filter(it => it.ans && it.ans.length);
  if (!list.length) { $('#pMsg').textContent = pmode === 'reply' ? '受け答えの文がありません（旅行か出張の範囲を選んでください）' : '練習する文がありません'; return; }
  P = { mode: pmode, list: shuffle(list.slice()), i: 0, shown: false };
  practice();
}
// 聞き流し：iPhone は画面を消すと JS のタイマーと端末の読み上げが止まるので、
// 録音した英語・日本語と無音を先に1本の音声につないでから流す
const FLOW_KEY = 'flow-v1';
const ORDERS = { ej: '英→日', je: '日→英', e: '英語だけ' };
let flowOpt = Object.assign({ order: 'ej', reps: 2 }, JSON.parse(localStorage.getItem(FLOW_KEY) || '{}'));
let F = null;
let wakeLock = null;
const track = new Audio();
track.loop = true;

// make-audio.js の音声は全部 24kHz・48kbps の MP3 で、1フレームが 144 バイト＝24ms。
// だからそのままつなげられ、バイト数から時刻が正確に出る。中身が 0 のフレームは無音になる
const MP3_FRAME = 144, MP3_MS = 24;
const silence = ms => {
  const buf = new Uint8Array(Math.round(ms / MP3_MS) * MP3_FRAME);
  for (let i = 0; i < buf.length; i += MP3_FRAME) buf.set([0xff, 0xf3, 0x64, 0xc4], i);
  return buf;
};
const mp3Url = parts => URL.createObjectURL(new Blob(parts, { type: 'audio/mpeg' }));
const SILENT_URL = mp3Url([silence(2000)]);
const jaAudio = ja => 'jv-' + audioName(ja.replace(/（[^）]*）/g, ''));

async function buildTrack(list, { order, reps }) {
  const files = new Map();
  const load = name => {
    if (!files.has(name)) files.set(name, fetch('audio/' + name + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
    return files.get(name);
  };
  const clips = await Promise.all(list.map(it => Promise.all([load(audioName(it.en)), order === 'e' ? null : load(jaAudio(it.ja))])));
  const parts = [], marks = [];
  let bytes = 0;
  const add = buf => { if (buf) { parts.push(buf); bytes += buf.byteLength; } };
  for (const [en, ja] of clips) {
    marks.push(bytes / MP3_FRAME * MP3_MS / 1000);
    if (order === 'je') { add(ja); add(silence(2500)); }
    for (let r = 0; r < reps; r++) { add(en); add(silence(900)); }
    if (order === 'ej') add(ja);
    add(silence(1200));
  }
  return { url: mp3Url(parts), marks };
}
function dropTrack() {
  if (F && F.url) URL.revokeObjectURL(F.url);
  if (F) F.url = F.marks = null;
}
function flowMeta() {
  if (!navigator.mediaSession || !window.MediaMetadata) return;
  const it = F.list[F.i];
  navigator.mediaSession.metadata = new MediaMetadata({
    title: plain(it.en), artist: it.ja, album: '聞き流し', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }],
  });
}
async function requestWake() {
  try { if (navigator.wakeLock) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { wakeLock = null; }
}
function releaseWake() {
  if (wakeLock) wakeLock.release().catch(() => {});
  wakeLock = null;
}
async function flowPlay() {
  F.playing = true;
  const token = ++F.token;
  requestWake();
  if (F.marks) { track.play().catch(() => {}); flowView(); return; }
  // iOS はタップの中で鳴らし始めた音声しか流せないので、つないでいる間は無音を流しておく
  track.src = SILENT_URL;
  track.play().catch(() => {});
  flowView();
  const made = await buildTrack(F.list, flowOpt);
  if (!F || F.token !== token) { URL.revokeObjectURL(made.url); return; }
  F.url = made.url;
  track.src = made.url;
  track.addEventListener('loadedmetadata', () => {
    if (!F || F.url !== made.url) return;
    track.currentTime = made.marks[F.i];
    F.marks = made.marks;
  }, { once: true });
  track.play().catch(() => {});
  flowMeta();
}
function flowStop() {
  if (!F) return;
  F.playing = false;
  F.token++;
  track.pause();
  releaseWake();
}
function flowEnd() {
  if (!F) return;
  flowStop();
  track.removeAttribute('src');
  track.load();
  dropTrack();
  F = null;
  if (navigator.mediaSession) navigator.mediaSession.metadata = null;
}
function flowGo(step) {
  F.i = (F.i + step + F.list.length) % F.list.length;
  if (F.marks) track.currentTime = F.marks[F.i];
  flowMeta();
  flowView();
}
track.addEventListener('timeupdate', () => {
  if (!F || !F.marks || track.seeking) return;
  let i = F.marks.length - 1;
  while (i > 0 && F.marks[i] > track.currentTime + 0.05) i--;
  if (i === F.i) return;
  F.i = i;
  flowMeta();
  flowView();
});
// 電話やイヤホンの操作など、アプリの外から止められたときに表示を合わせる
track.addEventListener('pause', () => {
  if (F && F.marks && F.playing && track.paused) { flowStop(); flowView(); }
});
if (navigator.mediaSession) {
  const on = (name, fn) => { try { navigator.mediaSession.setActionHandler(name, () => { if (F) fn(); }); } catch (e) { /* 未対応の操作は無視 */ } };
  on('play', () => flowPlay());
  on('pause', () => { flowStop(); flowView(); });
  on('nexttrack', () => flowGo(1));
  on('previoustrack', () => flowGo(-1));
}
function flowView() {
  const it = F.list[F.i];
  const seg = (act, opts, cur) => `<div class="seg">${opts.map(([v, label]) =>
    `<button class="${String(v) === String(cur) ? 'on' : ''}" data-act="${act}" data-v="${v}">${label}</button>`).join('')}</div>`;
  // 同じ文のまま描き直すとき（順番の切り替えなど）は動かさない
  const moved = F.shownI !== F.i;
  F.shownI = F.i;
  view.innerHTML = `<div class="bar"><button class="back" data-act="end">${IC.back}やめる</button><h2 style="text-align:right;font-size:15px;color:var(--sub);font-weight:500">聞き流し　${F.i + 1} / ${F.list.length}</h2></div>
    <div class="pcard${moved ? ' enter-next' : ''}">${F.playing ? WAVE.replace('wave', 'wave big') : ''}<div class="pja">${esc(it.ja)}</div><div class="pen">${enHTML(it.en)}</div><div class="pipa">/${esc(it.ipa)}/${kindTag(it.en)}</div></div>
    <div class="row"><button class="btn" data-act="fprev">前へ</button>
      <button class="btn primary" data-act="fplay">${F.playing ? '止める' : '再生'}</button>
      <button class="btn" data-act="fnext">次へ</button></div>
    <div class="field"><span>順番</span>${seg('forder', Object.entries(ORDERS), flowOpt.order)}</div>
    <div class="field"><span>英語をくり返す回数</span>${seg('freps', [[1, '1回'], [2, '2回'], [3, '3回']], flowOpt.reps)}</div>
    <p class="note">最後まで行くと最初に戻って続きます。画面を消しても、ほかのアプリに切り替えても流れ続けます。ロック画面から止める・次へ進むこともできます。</p>`;
}

function practice() {
  if (F) { flowView(); return; }
  if (!P) {
    const group = m => `<optgroup label="${MODES[m]}"><option value="all-${m}">${MODES[m]}：すべて</option>`
      + SCENES.filter(sc => modeOf(sc) === m).map(sc => `<option value="${sc.id}">${sceneNo(sc)}　${esc(sc.name)}</option>`).join('')
      + `</optgroup>`;
    const rankOpts = [[1, 'すべて'], [2, '★2 以上'], [3, '★3 以上'], [4, '★4 以上'], [5, '★5 だけ']]
      .map(([n, label]) => `<option value="${n}">${label}</option>`).join('');
    view.innerHTML = `<div class="bar"><h2>練習</h2></div>
      <label class="field"><span>練習する範囲</span><select id="pScope"><option value="all">すべてのカテゴリー</option>${Object.keys(MODES).map(group).join('')}<optgroup label="単語">${Object.entries(VOCAB_TABS).map(([k, label]) => `<option value="voc-${k}">単語：${label}</option>`).join('')}</optgroup></select></label>
      <label class="field"><span>重要度</span><select id="pRank">${rankOpts}</select></label>
      <button class="btn primary" data-act="say">言う練習<small>日本語を見て、英語を声に出す</small></button>
      <button class="btn" data-act="listen">聞く練習<small>英語を聞いて、意味を考える</small></button>
      <button class="btn" data-act="reply">受け答え<small>聞かれたことを聞いて、英語で答える（旅行・出張）</small></button>
      <button class="btn" data-act="flow">聞き流し<small>手がふさがっていてもOK。英語と日本語を自動で流す</small></button>
      <p class="note" id="pMsg"></p>`;
    $('#pScope').value = lastScope || 'all-' + mode;
    $('#pRank').value = lastRank;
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
  const title = { say: '言う練習', listen: '聞く練習', reply: '受け答え' }[P.mode];
  let body;
  if (P.mode === 'say') {
    body = `<div class="pja">${esc(it.ja)}</div>` + (P.shown
      ? `<div class="pen">${enHTML(it.en)}</div><div class="pipa">/${esc(it.ipa)}/${kindTag(it.en)}</div>`
      : '');
  } else if (P.mode === 'reply') {
    body = `<button class="bigplay" data-act="replay" aria-label="もう一度聞く">${IC.play}</button>` + (P.shown
      ? `<div class="pen">${enHTML(it.en)}</div><div class="psub">${esc(it.ja)}</div><div class="pans">${it.ans.map(a =>
        `<div class="pa" data-say="${esc(a.en)}"><span class="tag">答え</span><div class="pen">${enHTML(a.en)}</div><div class="psub">${esc(a.ja)}</div></div>`).join('')}</div>`
      : `<div class="hint" style="text-align:center">聞かれたことに、英語で答えてから答えを見る</div>`);
  } else {
    body = `<button class="bigplay" data-act="replay" aria-label="もう一度聞く">${IC.play}</button>` + (P.shown
      ? `<div class="pen">${enHTML(it.en)}</div><div class="pipa">/${esc(it.ipa)}/${kindTag(it.en)}</div><div class="psub">${esc(it.ja)}</div>`
      : `<div class="hint" style="text-align:center">意味を考えてから、答えを見る</div>`);
  }
  view.innerHTML = `<div class="bar"><button class="back" data-act="end">${IC.back}やめる</button><h2 style="text-align:right;font-size:15px;color:var(--sub);font-weight:500">${title}　${P.i + 1} / ${P.list.length}</h2></div>
    <div class="pcard${P.shown ? ' reveal' : ''}" data-k="${esc(it.en)}">${body}<div class="foot">${rankRow(it)}${P.shown ? wordsBtn(it) : ''}</div></div>
    ${P.shown
      ? `<div class="row"><button class="btn" data-act="prev">前へ</button><button class="btn primary" data-act="next">次へ</button></div>`
      : `<button class="btn primary" data-act="show">答えを見る</button>`}`;
}

const SV_LEGEND = `<p class="svleg">${[['S', '主語'], ['V', '動詞'], ['O', '目的語'], ['C', '補語'], ['M', '修飾語']]
  .map(([r, n]) => `<span class="sv sv-${r}">${r}<small>${n}</small></span>`).join('')}</p>`;
function grammarView() {
  const q = qInput.value.trim().toLowerCase();
  const hit = it => !q || it.join(' ').replace(/\*\*/g, '').replace(SV_RE, '$2').toLowerCase().includes(q);
  const secs = GRAMMAR.map(sec => ({ ...sec, items: sec.items.filter(hit) })).filter(sec => sec.items.length);
  const chips = q ? '' : `<div class="chips gnav">${GRAMMAR.map(sec => `<button data-act="jump" data-id="${sec.id}">${esc(sec.name)}</button>`).join('')}</div>`;
  view.innerHTML = `<div class="bar"><h2>文法用語</h2></div>` + chips + (secs.length
    ? secs.map(sec => `<h3 id="g-${sec.id}">${esc(sec.name)}</h3>` + (sec.legend ? SV_LEGEND : '') + sec.items.map(([term, alias, mean, ex, exJa]) =>
      `<div class="gcard"><div class="gterm">${esc(term)}${alias ? `<span>${esc(alias)}</span>` : ''}</div>
        <div class="gmean">${esc(mean)}</div>
        <div class="gex"><span class="en">${ex.includes('{') ? svo(ex) : fmt(ex)}</span>${exJa ? `<small>${esc(exJa)}</small>` : ''}</div></div>`).join('')).join('')
    : `<div class="empty">見つかりませんでした</div>`);
  markSection();
}

function markSection() {
  const nav = $('.gnav');
  if (!nav) return;
  const line = $('header').offsetHeight + nav.offsetHeight + 16;
  let cur = null;
  for (const h of view.querySelectorAll('h3[id^="g-"]')) {
    if (h.getBoundingClientRect().top > line) break;
    cur = h.id.slice(2);
  }
  for (const b of nav.children) {
    const on = b.dataset.id === cur;
    if (on && !b.classList.contains('on')) nav.scrollTo({ left: b.offsetLeft - 16, behavior: 'smooth' });
    b.classList.toggle('on', on);
  }
}

function wordsView() {
  const q = qInput.value.trim().toLowerCase();
  const hit = ([en, ja, , ex, exJa]) => !q || [en, ja, plain(ex), exJa].join(' ').toLowerCase().includes(q);
  // 検索のときは、どの分類の単語かを気にせず全部から探す
  const sorted = items => sortByRank ? items.slice().sort((a, b) => rankOf({ en: b[0] }) - rankOf({ en: a[0] })) : items;
  const groups = VOCAB.filter(g => q || g.group === vocabTab).map(g => ({ ...g, items: sorted(g.items.filter(hit)) })).filter(g => g.items.length);
  const seg = q ? '' : `<div class="seg">${Object.entries(VOCAB_TABS).map(([k, label]) =>
    `<button class="${k === vocabTab ? 'on' : ''}" data-act="vocab" data-v="${k}">${label}</button>`).join('')}</div>`;
  const chips = q ? '' : `<div class="chips">${groups.map(g => `<button data-act="jump" data-id="${g.id}">${esc(g.name)}</button>`).join('')}</div>`;
  view.innerHTML = `<div class="bar"><h2>単語</h2>${sortButton()}</div>` + seg + `<p class="note">▶ の付いた行を押すと読み上げます。</p>` + chips + (groups.length
    ? groups.map(g => `<h3 id="g-${g.id}">${esc(g.name)}</h3>` + g.items.map(([en, ja, ipa, ex, exJa]) =>
      `<div class="acard"><div class="aw" data-say="${esc(en)}"><span class="awen">${esc(en)}</span><span class="awja">${esc(ja)}</span><span class="ipa">/${esc(ipa)}/</span><span class="play" aria-hidden="true">${IC.play}${WAVE}</span></div>
        <div class="gex" data-say="${esc(ex)}"><span class="en">${fmt(ex)}</span><small>${esc(exJa)}</small><span class="play" aria-hidden="true">${IC.play}${WAVE}</span></div>
        <div class="foot">${rankRow({ en })}</div></div>`).join('')).join('')
    : `<div class="empty">見つかりませんでした</div>`);
}

function settings() {
  const row = (k, v, sub) => `<div class="lr"><div class="lk">${k}</div><div class="lv">${v}${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  view.innerHTML = `<div class="bar"><h2>設定</h2></div>
    <h3>音声</h3>
    <div class="lr"><div class="lv">録音した男性の声<small>ネットなしでも再生できます</small></div><button class="sortbtn" data-act="vtest">試しに聞く</button></div>
    ${row('日本語の声', 'VOICEVOX Nemo')}
    ${row('声が出ない', '消音スイッチと音量を確認')}
    <h3>英文の見方</h3>
    <div class="lsample en">${svo('{S|I} {V|have} {O|a **reservation**}.')}</div>
    ${row('下線の色', '文の中での役割', 'S 主語 ・ V 動詞 ・ O 目的語 ・ C 補語 ・ M 修飾語')}
    ${row('下線なし', '主語や動詞を省いた短い言い方')}
    ${row('<span class="en"><b>太字</b></span>', '強く読む単語')}
    ${row('<span class="tag">聞かれる</span>', '相手に言われる文')}
    ${row('<span class="tag tag-w">単語</span>', '聞き取り用の単語')}
    <h3>重要度</h3>
    ${row('★1', '最初の状態', 'どの文も★1から始まります')}
    ${row('★0', '消す候補', '★1をもう一度押すと★0。練習と聞き流しに出ません')}
    ${row('★2〜5', '大事な文', '練習で「★3以上」などの範囲に選べます')}
    <h3>このアプリ</h3>
    ${row('文の数', `${UNIQ.length}文`)}
    ${row('オフライン', '一度開けばネットなしで使えます')}
    ${row('版', '<span id="ver">―</span>')}`;
  if (window.caches) caches.keys().then(keys => {
    const v = keys.filter(k => k.startsWith('tabi-eigo-')).map(k => k.slice(10)).join(' / ');
    if (v && $('#ver')) $('#ver').textContent = v;
  });
}

// ---------- ルーティング ----------
function render() {
  const h = location.hash || '#/';
  if (F && h !== '#/practice') flowEnd();
  let tab = 'home';
  if (h.startsWith('#/s/')) scene(h.slice(4));
  else if (h === '#/rank' || h === '#/fav') { tab = 'rank'; rankView(); }
  else if (h === '#/practice') { tab = 'practice'; practice(); }
  else if (h === '#/settings') { tab = 'settings'; settings(); }
  else if (h === '#/grammar') { tab = 'grammar'; grammarView(); }
  else if (h === '#/words' || h === '#/art') { tab = 'words'; wordsView(); }
  else home();
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
}
// シーンの中へ進むときは右から、戻るときは左から、タブの切り替えは下から出す
const depthOf = h => (h || '').startsWith('#/s/') ? 1 : 0;
let lastDepth = depthOf(location.hash);
function animate(el, cls) {
  if (!el) return;
  el.classList.remove('v-fwd', 'v-back', 'v-fade', 'enter-next', 'enter-prev', 'fade-in');
  void el.offsetWidth;
  el.classList.add(cls);
}
view.addEventListener('animationend', e => { if (e.target === view) view.className = ''; });
window.addEventListener('hashchange', () => {
  if (location.hash && location.hash !== '#/') qInput.value = '';
  render();
  window.scrollTo(0, 0);
  const d = depthOf(location.hash);
  animate(view, d > lastDepth ? 'v-fwd' : d < lastDepth ? 'v-back' : 'v-fade');
  lastDepth = d;
});
window.addEventListener('scroll', () => {
  $('header').classList.toggle('scrolled', window.scrollY > 4);
  markSection();
}, { passive: true });
// 目次を固定する位置。ヘッダーの高さはノッチの有無で変わる
const setHeaderH = () => document.documentElement.style.setProperty('--hh', $('header').offsetHeight + 'px');
setHeaderH();
window.addEventListener('resize', setHeaderH);

qInput.addEventListener('input', () => {
  if (location.hash === '#/grammar') grammarView();
  else if (location.hash === '#/words' || location.hash === '#/art') wordsView();
  else if (location.hash && location.hash !== '#/') location.hash = '#/';
  else home();
});

view.addEventListener('click', e => {
  const star = e.target.closest('[data-r]');
  if (star) {
    const key = star.closest('.rank').dataset.k;
    const n = Number(star.dataset.r);
    setRank(key, n === 1 && rankOf(byKey.get(key)) === 1 ? 0 : n);
    refreshRank(key);
    if (location.hash === '#/rank' || location.hash === '#/fav') refreshRankView(key);
    document.querySelectorAll('.rank').forEach(row => {
      if (row.dataset.k === key) row.querySelector(`[data-r="${n}"]`).classList.add('pop');
    });
    return;
  }
  const actEl = e.target.closest('[data-act]');
  if (actEl) {
    const act = actEl.dataset.act;
    if (act === 'words') {
      const box = actEl.closest('.card, .pcard');
      const open = box.querySelector('.gloss');
      if (open) open.remove();
      else box.insertAdjacentHTML('beforeend', glossHTML(byKey.get(box.dataset.k)));
      actEl.textContent = open ? '詳細 ▾' : '詳細 ▴';
    } else if (act === 'jump') {
      const target = document.getElementById('g-' + actEl.dataset.id);
      const nav = $('.gnav');
      if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - $('header').offsetHeight - (nav ? nav.offsetHeight : 0) - 8);
    } else if (act === 'sort') {
      sortByRank = !sortByRank;
      localStorage.setItem(SORT_KEY, sortByRank ? '1' : '0');
      render();
    } else if (act === 'mode') {
      mode = actEl.dataset.m;
      localStorage.setItem(MODE_KEY, mode);
      lastScope = null;
      home();
      animate($('.slist'), 'fade-in');
    } else if (act === 'say' || act === 'listen' || act === 'reply') {
      startPractice(act);
      if (P) animate(view, 'v-fwd');
      if (P && act !== 'say') speak(P.list[0].en);
    } else if (act === 'show') {
      P.shown = true; practice();
      speak(P.mode === 'reply' ? P.list[P.i].ans[0].en : P.list[P.i].en);
    } else if (act === 'next' || act === 'prev') {
      P.i = act === 'next' ? P.i + 1 : Math.max(0, P.i - 1);
      P.shown = false; practice();
      animate($('.pcard'), act === 'next' ? 'enter-next' : 'enter-prev');
      if (P.mode !== 'say' && P.i < P.list.length) speak(P.list[P.i].en);
    } else if (act === 'replay') {
      speak(P.list[P.i].en);
    } else if (act === 'again') {
      P = { ...P, list: shuffle(P.list.slice()), i: 0, shown: false }; practice();
      animate(view, 'v-fade');
      if (P.mode !== 'say') speak(P.list[0].en);
    } else if (act === 'flow') {
      const list = scopeList();
      if (!list.length) { $('#pMsg').textContent = '流す文がありません'; return; }
      F = { list, i: 0, playing: false, token: 0 };
      flowPlay();
    } else if (act === 'fplay') {
      if (F.playing) { flowStop(); flowView(); } else flowPlay();
    } else if (act === 'fnext' || act === 'fprev') {
      flowGo(act === 'fnext' ? 1 : -1);
    } else if (act === 'forder' || act === 'freps') {
      if (act === 'forder') flowOpt.order = actEl.dataset.v; else flowOpt.reps = Number(actEl.dataset.v);
      localStorage.setItem(FLOW_KEY, JSON.stringify(flowOpt));
      dropTrack();
      if (F.playing) flowPlay(); else flowView();
    } else if (act === 'end') {
      flowEnd();
      P = null; practice();
      animate(view, 'v-back');
    } else if (act === 'vocab') {
      vocabTab = actEl.dataset.v;
      localStorage.setItem(VOCAB_KEY, vocabTab);
      wordsView();
      animate(view, 'v-fade');
    } else if (act === 'area') {
      area = actEl.dataset.a;
      localStorage.setItem(AREA_KEY, area);
      render();
      animate(view, 'v-fade');
    } else if (act === 'rtab') {
      rankTab = Number(actEl.dataset.n);
      rankView();
      animate(view, 'v-fade');
    } else if (act === 'copy') {
      const n = Number(actEl.dataset.n);
      const lines = inArea().filter(it => rankOf(it) === n).map(it => `${plain(it.en)}（${it.ja}）`);
      copyText(`★${n}\n` + lines.join('\n'))
        .then(() => { actEl.textContent = 'コピーしました'; })
        .catch(() => { actEl.textContent = 'コピーできませんでした'; });
    } else if (act === 'vtest') {
      speak('Nice to **meet** you.');
    }
    return;
  }
  const sayEl = e.target.closest('[data-say]');
  if (sayEl) { speak(sayEl.dataset.say); return; }
  const cardEl = e.target.closest('.card');
  if (!cardEl || e.target.closest('.gloss')) return;
  const it = byKey.get(cardEl.dataset.k);
  if (it) speak(it.en);
});

// 画面の常時点灯は、アプリを裏に回すと解除されるので戻ったときに取り直す
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && F && F.playing) requestWake();
});

render();
