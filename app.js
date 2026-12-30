'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const view = $('#view');
const main = $('main');
const stage = $('#stage');
const qInput = $('#q');
const RANK_KEY = 'rank-v1';
const MODE_KEY = 'mode-v1';
const SORT_KEY = 'sort-v1';
const TAG = { q: '聞かれる', w: '単語' };
const MODES = { travel: '旅行', expo: '出張', work: '仕事', chat: '雑談' };
const icon = (d, box = 24) => `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true">${d}</svg>`;
const IC = {
  star: icon('<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>'),
  back: icon('<path d="M15 5l-7 7 7 7"/>'),
  chev: icon('<path d="M9 5l7 7-7 7"/>'),
  down: icon('<path d="M5 9l7 7 7-7"/>'),
  x: icon('<path d="M6 6l12 12M18 6L6 18"/>'),
  search: icon('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>'),
  help: icon('<circle cx="12" cy="12" r="8.8"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.7 2.2c-.9.5-1.3 1-1.3 1.9"/><path d="M12 16.7v.01" stroke-width="2.3"/>'),
  sort: icon('<path d="M8 5v14M4.5 15.5L8 19l3.5-3.5M16 19V5M12.5 8.5L16 5l3.5 3.5"/>'),
  copy: icon('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5a2.5 2.5 0 0 0-2.5-2.5h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>'),
  check: icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  updown: '<svg viewBox="0 0 14 18" aria-hidden="true"><path d="M3 6.5L7 2.5l4 4M3 11.5l4 4 4-4"/></svg>',
  loop: icon('<path d="M17 2.5l3 3-3 3M20 5.5H9A5 5 0 0 0 4 10.5v1M7 21.5l-3-3 3-3M4 18.5h11a5 5 0 0 0 5-5v-1"/>'),
  book: icon('<path d="M12 7c-1.8-1.5-4.3-2-8-2v13c3.7 0 6.2.5 8 2 1.8-1.5 4.3-2 8-2V5c-3.7 0-6.2.5-8 2zM12 7v13"/>'),
  tri: '<svg class="tri" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.6v8.8L10 6z"/></svg>',
  pplay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  ppause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 6v12M16.5 6v12" stroke-width="4.2"/></svg>',
  pnext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6v12l9-6z"/><path d="M18.5 6v12" stroke-width="2.2"/></svg>',
  pprev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6v12l-9-6z"/><path d="M5.5 6v12" stroke-width="2.2"/></svg>',
  say: icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
  listen: icon('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.8"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.8"/>'),
  reply: icon('<path d="M13.5 4H6.5A2.5 2.5 0 0 0 4 6.5v9l3-2.5h6.5A2.5 2.5 0 0 0 16 10.5v-4A2.5 2.5 0 0 0 13.5 4z"/><path d="M19 9.5a2 2 0 0 1 1 1.7V20l-3-2.5h-5.5a2.5 2.5 0 0 1-1.8-.8"/>'),
  cards: icon('<rect x="8.5" y="3.5" width="12" height="15" rx="2.5"/><path d="M5.5 7.5l-1.3.3a2 2 0 0 0-1.5 2.4l1.9 8.3a2 2 0 0 0 2.4 1.5l6.5-1.5M11.5 14.5l2.5-3 2 2 1.5-1.5"/>'),
  speaker: icon('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),
  flow: icon('<path d="M4 10v4M8 6.5v11M12 9v6M16 4.5v15M20 10v4"/>'),
};
const RING = '<svg class="ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.8" pathLength="1"/></svg>';
const EQ = '<span class="eq"><i></i><i></i><i></i><i></i></span>';
const PLAY = `<span class="play" aria-hidden="true">${IC.tri}${EQ}${RING}</span>`;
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
const VOCAB_TABS = { travel: '旅行', expo: '出張', work: '仕事', art: 'アート', kids: 'こども' };
const VOCAB_KEY = 'vocab-v1';
let vocabTab = localStorage.getItem(VOCAB_KEY);
if (!(vocabTab in VOCAB_TABS)) vocabTab = 'travel';
const KIDS = VOCAB.filter(g => g.group === 'kids').flatMap(g => g.items.map(([en, ja, ipa, ex]) => ({ en, ja, ipa, ex, g: g.id })));
const VOC = VOCAB.flatMap(g => g.items.map(([en, ja, ipa]) => ({ t: 'w', ja, en, ipa, sc: g })));
VOC.forEach(it => { if (!byKey.has(it.en)) byKey.set(it.en, it); });
const inArea = () => area === 'all' ? UNIQ : ALL.filter(it => modeOf(it.sc) === area);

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
  .replace(/(<span class="sv[^>]*>(?:(?!<\/span>).)*<\/span>)([.,?!]+)/g, '<span class="nb">$1$2</span>')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const SVO_MAP = new Map(SVO.map(t => {
  const i = t.indexOf('|'), body = t.slice(i + 1);
  return [body.replace(SV_RE, '$2'), { kind: t.slice(0, i), body }];
}));
const enHTML = en => { const v = SVO_MAP.get(en); return v ? svo(v.body) : fmt(en); };
const kindTag = en => {
  const v = SVO_MAP.get(en);
  return v ? `<span class="kd">${v.kind.split('+').map(n => '第' + n).join('＋')}文型</span>` : '';
};

// ---------- 動き ----------
const css = getComputedStyle(document.documentElement);
const EASE = { out: css.getPropertyValue('--out').trim(), spring: css.getPropertyValue('--spring').trim(), bounce: css.getPropertyValue('--bounce').trim() };
const calm = matchMedia('(prefers-reduced-motion:reduce)');
// 指を離したときの速さを引き継ぐばね。位置を 1/60 秒ごとに計算して並べ、再生はブラウザに任せる
function springPath(from, to, v = 0, response = 0.36, damping = 1) {
  const w = 2 * Math.PI / response, h = 1 / 240, out = [from];
  let x = from - to, vel = v * 1000;
  for (let n = 0; n < 90; n++) {
    for (let k = 0; k < 4; k++) { vel += (-w * w * x - 2 * damping * w * vel) * h; x += vel * h; }
    out.push(to + x);
    if (Math.abs(x) < 0.4 && Math.abs(vel) < 12) break;
  }
  out[out.length - 1] = to;
  return out;
}
function anim(el, frames, opt) {
  if (!el) return null;
  if (calm.matches) frames = [{ opacity: 0 }, { opacity: 1 }];
  return el.animate(frames, { easing: EASE.out, fill: 'backwards', ...opt });
}
// 真っ黒な1コマを挟むとちらついて見えるので、0 からは始めない
const fadeIn = (el, ms = 200) => anim(el, [{ opacity: 0.35 }, { opacity: 1 }], { duration: ms, easing: 'ease-out' });

// 押した感じ。iOS の :active は反応が遅いので、触れた瞬間に自分で印を付ける。
// 一覧の行はスクロールの始まりと区別がつくまで少し待ち、軽く触れただけでも沈んで見えるよう最低限の長さは保つ
const PRESS = 'button,a,.srow,.card,.opt,.pa,.kpic,[data-say]';
const SLOW = '.srow,.card,.opt,.ktile,[data-say]:not(.pa,button)';
let press = null;
function pressOn(p) { p.on = performance.now(); p.el.classList.add('dn'); }
function pressOff(cancel) {
  const p = press;
  if (!p) return;
  press = null;
  clearTimeout(p.timer);
  if (cancel) { p.el.classList.remove('dn'); return; }
  if (!p.on) pressOn(p);
  if (p.el.closest('.stage') && p.el.matches('button,.kpic')) sureClick(p.el);
  setTimeout(() => p.el.classList.remove('dn'), Math.max(0, 110 - (performance.now() - p.on)));
}
// カードをはじいた直後の1押しは、ブラウザがクリックとして届けないことがある。
// 練習中のボタンだけは、届かなければ自分で押したことにし、あとから届いたら二重に数えない
let sure = null;
function sureClick(el) {
  const s = sure = { el, done: false };
  setTimeout(() => { if (!s.done) { s.done = true; s.own = performance.now(); el.click(); } }, 50);
}
document.addEventListener('click', e => {
  if (!sure || !sure.el.contains(e.target) || !e.isTrusted) return;
  if (sure.own && performance.now() - sure.own < 400) e.stopImmediatePropagation();
  sure.done = true;
}, true);
document.addEventListener('pointerdown', e => {
  dragged = false;
  pressOff(true);
  const el = e.target.closest(PRESS);
  if (!el || el.disabled || e.target.closest('.fold')) return;
  press = { el, x: e.clientX, y: e.clientY, on: 0 };
  // 指を離すまでのあいだに録音を読み込んでおく
  const key = el.dataset.say || el.dataset.k;
  if (key) loadClip(key);
  if (el.dataset.act === 'kid') loadClip(el.dataset.v);
  if (el.matches(SLOW)) press.timer = setTimeout(() => { if (press && press.el === el) pressOn(press); }, 70);
  else pressOn(press);
}, { passive: true });
document.addEventListener('pointermove', e => {
  if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) pressOff(true);
}, { passive: true });
document.addEventListener('pointerup', () => pressOff(false), { passive: true });
document.addEventListener('pointercancel', () => pressOff(true), { passive: true });

// 切り替えのつまみ。描き直しても、前の位置から滑らせる
const segLast = {};
function segHTML(id, act, opts, cur, cls = '') {
  const i = Math.max(0, opts.findIndex(([v]) => String(v) === String(cur)));
  return `<div class="seg ${cls}" data-seg="${id}" style="--n:${opts.length};--i:${i}"><span class="th"></span>${opts.map(([v, label], n) =>
    `<button class="${n === i ? 'on' : ''}" data-act="${act}" data-v="${v}" aria-pressed="${n === i}">${label}</button>`).join('')}</div>`;
}
function slideSegs(root) {
  $$('.seg', root).forEach(seg => {
    const id = seg.dataset.seg, i = Number(seg.style.getPropertyValue('--i')), from = segLast[id];
    segLast[id] = i;
    if (from === undefined || from === i || calm.matches) return;
    $('.th', seg).animate([{ transform: `translateX(${from * 100}%)` }, { transform: `translateX(${i * 100}%)` }], { duration: 420, easing: EASE.spring });
  });
}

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
const LOOP_KEY = 'loop-v1';
let loopOn = localStorage.getItem(LOOP_KEY) === '1';
let nowKey = null;
let gapTimer = 0;
let endTimer = 0;
// 状態は3つ：play（鳴っている）・gap（くり返しの間。まねして言う時間）・null（止まっている）
function mark(phase, ms) {
  const same = c => (c.dataset.k || c.dataset.say) === nowKey;
  $$('.playing[data-k],.playing[data-say]').forEach(c => {
    $$('.ring circle', c).forEach(r => r.getAnimations().forEach(a => a.cancel()));
    if (phase !== 'play' || !same(c)) c.classList.remove('playing');
  });
  if (phase === 'play') $$('.card,[data-say]').filter(same).forEach(c => {
    c.classList.add('playing');
    const ring = $('.ring circle', c);
    if (ring && ms) ring.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: ms, fill: 'forwards' });
  });
  if (P) markPractice(phase, ms);
}
// 録音を先に読み込み、声が始まるところと終わるところを調べておく（波形と、再生中の表示に使う）
const clips = new Map();
const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
function loadClip(en) {
  const name = audioName(en);
  if (!clips.has(name)) clips.set(name, { ready: readClip(name).then(c => Object.assign(clips.get(name), c), () => clips.delete(name)) });
  return clips.get(name).ready;
}
async function readClip(name) {
  const res = await fetch('audio/' + name + '.mp3');
  if (!res.ok || !Offline) throw new Error(name);
  const buf = await res.arrayBuffer(), url = URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' }));
  const data = (await new Offline(1, 1, 24000).decodeAudioData(buf)).getChannelData(0), STEP = 240, rms = [];
  for (let i = 0; i + STEP <= data.length; i += STEP) {
    let sum = 0;
    for (let j = i; j < i + STEP; j++) sum += data[j] * data[j];
    rms.push(Math.sqrt(sum / STEP));
  }
  const floor = Math.max(...rms) * 0.012, len = rms.length;
  let s = rms.findIndex(v => v > floor), e = len - 1;
  while (e > s && rms[e] <= floor) e--;
  s = Math.max(0, s - 7);
  e = Math.min(len, e + 13);
  return { url, start: s / 100, end: e / 100, rms: rms.slice(s, e) };
}
const clipOf = en => { const c = clips.get(audioName(en)); return c && c.url ? c : null; };
function ttsSpeak(en, done) {
  if (!synth) { done(); return; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(plain(en));
  u.lang = 'en-US';
  u.onend = u.onerror = done;
  synth.speak(u);
}
function cutSound() {
  clearTimeout(gapTimer);
  gapTimer = 0;
  clearTimeout(endTimer);
  if (synth) synth.cancel();
  player.onended = player.onerror = player.onplaying = null;
  player.pause();
}
function hush() {
  cutSound();
  nowKey = null;
  mark(null);
}
function speak(en) {
  cutSound();
  nowKey = en;
  mark('play');
  const clip = clipOf(en);
  if (!clip) loadClip(en);
  const done = () => {
    clearTimeout(endTimer);
    player.onended = null;
    if (nowKey !== en) return;
    if (loopOn && P && !stage.hidden) {
      const gap = Math.round((clip ? clip.end - clip.start : player.duration || 1.5) * 1250 + 900);
      mark('gap', gap);
      gapTimer = setTimeout(() => speak(en), gap);
      return;
    }
    nowKey = null;
    mark(null);
  };
  player.onended = done;
  player.onplaying = () => {
    const left = ((clip ? clip.end : player.duration) - player.currentTime) * 1000;
    mark('play', left);
    clearTimeout(endTimer);
    // 表示だけを声の終わりに合わせる。音はイヤホンなどで遅れて届くので、ここで止めると語尾が切れる
    if (clip) endTimer = setTimeout(done, left);
  };
  player.onerror = () => ttsSpeak(en, done);
  // 同じ録音でも入れ直して頭から鳴らす。currentTime で移動すると、iPhone は移動が終わる前に鳴り始めて途中からになる。
  // 頭の無音（約0.27秒）も、音が出るまでの遅れで最初の音が欠けないように残す
  player.src = clip ? clip.url : 'audio/' + audioName(en) + '.mp3';
  player.play().catch(e => { if (e.name !== 'AbortError') ttsSpeak(en, done); });
}
// 声の強さを波形として見せる。強く読むところが目でもわかる
async function drawWave(el, en) {
  await loadClip(en);
  if (!el.isConnected || el.dataset.w !== en) return;
  const c = clipOf(en), w = el.clientWidth, h = el.clientHeight, n = Math.floor(w / 6), max = c ? Math.max(...c.rms) : 1;
  let d = '';
  for (let i = 0; i < n; i++) {
    let v = 0;
    if (c) {
      const a = Math.floor(i * c.rms.length / n), b = Math.max(a + 1, Math.floor((i + 1) * c.rms.length / n));
      for (let j = a; j < b; j++) v = Math.max(v, c.rms[j] || 0);
      v = Math.pow(v / max, 0.75);
    }
    const y = Math.max(0.2, v * (h - 4) / 2), x = (i + 0.5) * w / n;
    d += `M${x.toFixed(1)} ${(h / 2 - y).toFixed(1)}V${(h / 2 + y).toFixed(1)}`;
  }
  const g = `<path d="${d}"/>`;
  el.innerHTML = `<svg class="b" viewBox="0 0 ${w} ${h}">${g}</svg><svg class="p" viewBox="0 0 ${w} ${h}">${g}</svg>`;
  anim(el, [{ transform: 'scaleY(.1)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: EASE.spring });
  if (c && nowKey === en && !player.paused) waveRun(el, c);
}
function waveRun(el, c) {
  const p = $('.p', el);
  if (!p) return;
  p.getAnimations().forEach(a => a.cancel());
  if (!c) return;
  const at = player.currentTime, from = Math.max(at, c.start), ms = (c.end - from) * 1000;
  if (ms > 0) p.animate([{ clipPath: `inset(-4px ${100 - (from - c.start) / (c.end - c.start) * 100}% -4px -4px)` }, { clipPath: 'inset(-4px 0% -4px -4px)' }], { duration: ms, delay: (from - at) * 1000, fill: 'both' });
}

// ---------- 表示部品 ----------
function rankRow(it) {
  const r = rankOf(it);
  let stars = '';
  for (let n = 1; n <= 5; n++) stars += `<button data-r="${n}" class="${n <= r ? 'on' : ''}" aria-label="重要度${n}">${IC.star}</button>`;
  return `<div class="rank" data-k="${esc(it.en)}" role="group" aria-label="重要度">${stars}${r ? '' : '<span>★0</span>'}</div>`;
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
  return `<div class="fold"><div class="gloss"><div class="gh">単語</div>${words}${vary}</div></div>`;
}
function toggleGloss(btn, host, it, scroller) {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', open);
  btn.classList.toggle('on', open);
  let box = $('.fold', host);
  const from = box ? box.offsetHeight : 0;
  if (!box) { host.insertAdjacentHTML('beforeend', glossHTML(it)); box = $('.fold', host); }
  box.getAnimations().forEach(a => a.cancel());
  const full = box.offsetHeight;
  if (calm.matches) { if (!open) box.remove(); return; }
  const a = box.animate([{ height: from + 'px', opacity: from / full }, { height: (open ? full : 0) + 'px', opacity: open ? 1 : 0 }], { duration: open ? 460 : 340, easing: EASE.out, fill: 'forwards' });
  a.onfinish = () => { if (open) a.cancel(); else box.remove(); };
  if (!open) return;
  // 英文は見えたままにする。小さい画面で単語が隠れるときだけ、顔を出すぶんだけ送る
  if (scroller) setTimeout(() => {
    const over = box.getBoundingClientRect().top - scroller.getBoundingClientRect().top - scroller.clientHeight * 0.68;
    if (over > 0) scroller.scrollBy({ top: over, behavior: 'smooth' });
  }, 200);
}
const moreBtn = it => it.t === 'w' ? '' : `<button class="more" data-act="words" aria-expanded="false">詳細${IC.down}</button>`;
const ipaLine = it => `/${esc(it.ipa)}/${kindTag(it.en)}`;

function card(it) {
  return `<div class="card t-${it.t}" data-k="${esc(it.en)}">
    <div class="ja">${it.t !== 's' ? `<span class="tag">${TAG[it.t]}</span>` : ''}${esc(it.ja)}</div>
    <div class="en">${enHTML(it.en)}</div>
    <div class="ipa">${ipaLine(it)}</div>
    <div class="foot">${rankRow(it)}${moreBtn(it)}</div>
    ${PLAY}
  </div>`;
}
// こどもの単語の絵。1枚ずつ別の画像にして、切り抜きの指定がほかの絵と混ざらないようにする
const kidPic = en => KID_ART[en] ? `<img class="pic" alt="" decoding="sync" draggable="false" src="data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400" fill="none" stroke="#5a4334" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><style>.n{stroke:none}</style>${KID_ART[en]}</svg>`)}">` : '';
const sceneNo = sc => String(SCENES.filter(s => modeOf(s) === modeOf(sc)).indexOf(sc) + 1).padStart(2, '0');
function refreshRank(key, from, to) {
  const it = byKey.get(key);
  $$('.rank').forEach(row => {
    if (row.dataset.k !== key) return;
    row.outerHTML = rankRow(it);
  });
  // 増えた星だけを左から順にはずませる。減らしたときは押した星だけ
  $$('.rank').forEach(row => {
    if (row.dataset.k !== key) return;
    const first = to > from ? from + 1 : Math.max(1, to);
    for (let n = first; n <= Math.max(1, to); n++) {
      const b = $(`[data-r="${n}"]`, row);
      b.style.setProperty('--d', (n - first) * 45 + 'ms');
      b.classList.add('pop');
    }
  });
}
const sortButton = () =>
  `<button class="pill tap${sortByRank ? ' on' : ''}" data-act="sort">${IC.sort}${sortByRank ? '重要度順' : '元の順'}</button>`;
const listHead = text => `<div class="rankhead"><span>${text}</span>${sortButton()}</div>`;
const searchBtn = `<button class="ib tap" data-act="find" aria-label="検索">${IC.search}</button>`;

// ---------- 画面 ----------
// どの画面も「大きな見出し → 本文」の形にそろえる。スクロールすると見出しは上のバーに移る
function page({ title, no = '', back = '', right = '', search = false, html }) {
  $('#title').innerHTML = (no ? `<span class="no">${no}</span>` : '') + esc(title);
  $('#hdT').textContent = title;
  $('#hdL').innerHTML = back ? `<a href="${back[0]}" class="back tap">${IC.back}${esc(back[1])}</a>` : '';
  $('#hdR').innerHTML = right;
  $('.search').hidden = !search;
  view.innerHTML = html;
  slideSegs(view);
  fit($$('.en', view));
}
// 1つのまとまりが画面の幅より長いときだけ、入る大きさまで文字を縮める
function fit(els) {
  els = els.filter(el => $$('.sv', el).some(s => s.textContent.length > 20));
  els.map(el => [el, el.scrollWidth, el.clientWidth]).forEach(([el, need, has]) => {
    if (has && need > has + 1) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * has / need * 10) / 10 + 'px';
  });
}
const MODE_OPTS = Object.entries(MODES);
const AREA_OPTS = [['all', 'すべて'], ...MODE_OPTS];
const areaSeg = () => segHTML('area', 'area', AREA_OPTS, area);
const helpBtn = `<a class="ib tap" href="#/settings" aria-label="使い方">${IC.help}</a>`;

function home() {
  const q = qInput.value.trim().toLowerCase();
  if (q) {
    let r = inArea().filter(it => it.ja.toLowerCase().includes(q) || plain(it.en).toLowerCase().includes(q));
    if (sortByRank) r = byRank(r);
    page({ title: 'シーン', right: helpBtn, search: true, html: areaSeg() + (r.length
      ? `${listHead(r.length + '件')}<div class="cards">${byScene(r)}</div>`
      : `<div class="empty">「${esc(qInput.value.trim())}」は見つかりませんでした</div>`) });
    return;
  }
  page({ title: 'シーン', right: helpBtn, search: true, html: segHTML('mode', 'mode', MODE_OPTS, mode)
    + `<div class="group" id="list">${SCENES.filter(sc => modeOf(sc) === mode).map(sc =>
      `<a class="srow" href="#/s/${sc.id}"><span class="no">${sceneNo(sc)}</span><span class="nm">${esc(sc.name)}</span><span class="ct">${sc.items.length}</span>${IC.chev}</a>`
    ).join('')}</div>` });
}

function scene(id) {
  const sc = SCENES.find(s => s.id === id);
  if (!sc) { location.hash = '#/'; return; }
  let list = ALL.filter(it => it.sc === sc);
  if (sortByRank) list = byRank(list);
  page({ title: sc.name, no: sceneNo(sc), back: ['#/', MODES[modeOf(sc)]], right: searchBtn,
    html: (sc.note ? `<p class="note">${esc(sc.note)}</p>` : '') + SV_LEGEND + listHead(`${list.length}文`) + `<div class="cards">${list.map(card).join('')}</div>` });
}

// 場面の名前は、前の文と場面が替わったところにだけ出す
const byScene = list => list.map((it, i) =>
  (i && list[i - 1].sc === it.sc ? '' : `<div class="from">${esc(it.sc.name)}</div>`) + card(it)).join('');
let rankTab = null;
const RANK_NOTE = {
  0: '消す候補です。「コピー」してチャットに貼ってください。',
  1: '最初はどの文も★1です。★1をもう一度押すと★0になります。',
};
const rankCount = n => inArea().filter(it => rankOf(it) === n).length;
function rankView() {
  if (rankTab === null) rankTab = rankCount(0) ? 0 : 1;
  const list = inArea().filter(it => rankOf(it) === rankTab);
  const cards = byScene(list);
  page({ title: '重要度', html: areaSeg()
    + segHTML('rank', 'rtab', [0, 1, 2, 3, 4, 5].map(n => [n, `★${n}<small>${rankCount(n)}</small>`]), rankTab, 'lv')
    + `<div id="list"><div class="rankhead"><b>★${rankTab}</b><span>${list.length}文</span>`
    + (list.length ? `<button class="pill tap" data-act="copy" data-n="${rankTab}">${IC.copy}<span>コピー</span></button>` : '') + `</div>`
    + (RANK_NOTE[rankTab] ? `<p class="note">${RANK_NOTE[rankTab]}</p>` : '')
    + (cards ? `<div class="cards${list.length > 40 ? ' long' : ''}">${cards}</div>` : `<div class="empty">この重要度の文はありません</div>`) + `</div>` });
}
// 星を押すたびに一覧を描き直すと文が消えて位置がずれるので、その場に残して薄くするだけにする
function refreshRankView(key) {
  $$('.seg.lv button').forEach(b => { $('small', b).textContent = rankCount(Number(b.dataset.v)); });
  const it = byKey.get(key);
  $$('.card').forEach(c => { if (c.dataset.k === key) c.classList.toggle('off', rankOf(it) !== rankTab); });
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

const SV_LEGEND = `<p class="svleg">${[['S', '主語'], ['V', '動詞'], ['O', '目的語'], ['C', '補語'], ['M', '修飾語']]
  .map(([r, n]) => `<span class="sv-${r}"><b>${r}</b>${n}</span>`).join('')}</p>`;
function grammarView() {
  const q = qInput.value.trim().toLowerCase();
  const hit = it => !q || it.join(' ').replace(/\*\*/g, '').replace(SV_RE, '$2').toLowerCase().includes(q);
  const secs = GRAMMAR.map(sec => ({ ...sec, items: sec.items.filter(hit) })).filter(sec => sec.items.length);
  const chips = q ? '' : `<div class="gnav">${GRAMMAR.map(sec => `<button data-act="jump" data-id="${sec.id}">${esc(sec.name)}</button>`).join('')}</div>`;
  page({ title: '文法用語', search: true, html: chips + (secs.length
    ? secs.map(sec => `<h3 id="g-${sec.id}">${esc(sec.name)}</h3>` + (sec.legend ? SV_LEGEND : '') + sec.items.map(([term, alias, mean, ex, exJa]) =>
      `<div class="gcard"><div class="gterm">${esc(term)}${alias ? `<span>${esc(alias)}</span>` : ''}</div>
        <div class="gmean">${esc(mean)}</div>
        <div class="gex"><span class="en">${ex.includes('{') ? svo(ex) : fmt(ex)}</span>${exJa ? `<small>${esc(exJa)}</small>` : ''}</div></div>`).join('')).join('')
    : `<div class="empty">見つかりませんでした</div>`) });
  markSection();
}

let jumping = 0;
function markSection() {
  const nav = $('.gnav');
  if (!nav || performance.now() < jumping) return;
  const line = nav.getBoundingClientRect().bottom + 16;
  let cur = null;
  for (const h of $$('h3[id^="g-"]', view)) {
    if (cur && h.getBoundingClientRect().top > line) break;
    cur = h.id.slice(2);
  }
  pickChip(nav, cur);
}
function pickChip(nav, id) {
  for (const b of nav.children) {
    const on = b.dataset.id === id;
    if (on && !b.classList.contains('on')) nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    b.classList.toggle('on', on);
  }
}

function wordsView() {
  const q = qInput.value.trim().toLowerCase();
  const hit = ([en, ja, , ex, exJa]) => !q || [en, ja, plain(ex), exJa].join(' ').toLowerCase().includes(q);
  // 検索のときは、どの分類の単語かを気にせず全部から探す
  const sorted = items => sortByRank ? items.slice().sort((a, b) => rankOf({ en: b[0] }) - rankOf({ en: a[0] })) : items;
  const groups = VOCAB.filter(g => q || g.group === vocabTab).map(g => ({ ...g, items: sorted(g.items.filter(hit)) })).filter(g => g.items.length);
  const seg = q ? '' : segHTML('vocab', 'vocab', Object.entries(VOCAB_TABS), vocabTab);
  const chips = q || groups.length < 2 ? '' : `<div class="gnav">${groups.map(g => `<button data-act="jump" data-id="${g.id}">${esc(g.name)}</button>`).join('')}</div>`;
  if (vocabTab === 'kids' && !q) {
    page({ title: '単語', search: true, html: seg + `<div id="list"><button class="mode tap" data-act="kidall"><span class="ic">${IC.cards}</span><span class="tx"><span class="mt">絵カードであそぶ</span><small>絵を見せて、押すと英語が流れる</small></span><span class="n">${KIDS.length}枚</span></button>`
      + chips + groups.map(g => `<h3 id="g-${g.id}" class="kh">${esc(g.name)}<button class="pill tap" data-act="kidall" data-v="${g.id}">${IC.cards}${g.items.length}枚であそぶ</button></h3><div class="kgrid">${g.items.map(([en, ja, ipa]) =>
        `<button class="ktile tap" data-act="kid" data-v="${esc(en)}">${kidPic(en)}<b>${esc(en)}</b><span class="kipa">/${esc(ipa)}/</span><small>${esc(ja)}</small></button>`).join('')}</div>`).join('') + '</div>' });
    markSection();
    return;
  }
  page({ title: '単語', search: true, html: seg + `<div id="list">` + (groups.length ? listHead(`${groups.reduce((n, g) => n + g.items.length, 0)}語`) : '') + chips + (groups.length
    ? groups.map(g => `<h3 id="g-${g.id}">${esc(g.name)}</h3>` + g.items.map(([en, ja, ipa, ex, exJa]) =>
      `<div class="acard" data-id="${esc(en)}">${kidPic(en) && `<div class="apic">${kidPic(en)}</div>`}<div class="aw" data-say="${esc(en)}"><span class="awen">${esc(en)}</span><span class="ipa">/${esc(ipa)}/</span><span class="awja">${esc(ja)}</span>${PLAY}</div>
        <div class="gex" data-say="${esc(ex)}"><span class="en">${fmt(ex)}</span><small>${esc(exJa)}</small>${PLAY}</div>
        <div class="foot">${rankRow({ en })}</div></div>`).join('')).join('')
    : `<div class="empty">見つかりませんでした</div>`) + `</div>` });
  markSection();
}

function settings() {
  const row = (k, v, sub) => `<div class="lr"><div class="lk">${k}</div><div class="lv">${v}${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  page({ title: '使い方', back: ['#/', 'シーン'], html: `
    <h3>音声</h3><div class="group">
    <div class="lr"><div class="lv">録音した男性の声<small>ネットなしでも再生できます</small></div><button class="pill tap" data-act="vtest">試しに聞く</button></div>
    ${row('日本語の声', 'VOICEVOX Nemo')}
    ${row('声が出ない', '消音スイッチと音量を確認')}</div>
    <h3>英文の見方</h3><div class="group">
    <div class="lsample en">${svo('{S|I} {V|have} {O|a **reservation**}.')}</div>
    ${row('下の線', '文の中での役割', 'S\u00a0主語・V\u00a0動詞・O\u00a0目的語・C\u00a0補語・M\u00a0修飾語<br>明るい線が動詞、点線が修飾語')}
    ${row('線なし', '主語や動詞を省いた短い言い方')}
    ${row('<span class="en"><b>太字</b></span>', '強く読む単語')}
    ${row('<span class="tag">聞かれる</span>', '相手に言われる文')}
    ${row('<span class="tag tag-w">単語</span>', '聞き取り用の単語')}</div>
    <h3>重要度</h3><div class="group">
    ${row('★1', '最初の状態', 'どの文も★1から始まります')}
    ${row('★0', '消す候補', '★1をもう一度押すと★0。練習と聞き流しに出ません')}
    ${row('★2〜5', '大事な文', '練習で「★3以上」などの範囲に選べます')}</div>
    <h3>このアプリ</h3><div class="group">
    ${row('文の数', `${UNIQ.length}文`)}
    ${row('オフライン', '一度開けばネットなしで使えます')}
    ${row('版', '<span id="ver">―</span>')}</div>` });
  if (window.caches) caches.keys().then(keys => {
    const v = keys.filter(k => k.startsWith('tabi-eigo-')).map(k => k.slice(10)).join(' / ');
    if (v && $('#ver')) $('#ver').textContent = v;
  });
}

// ---------- 練習カードの束 ----------
// 上の1枚を指で動かすと、下の1枚がそのぶんせり上がる。html(i) が null の番号にはカードが無い
let D = null;
const UNDER = 'translateY(13px) scale(.945)', LAST = 'translateY(26px) scale(.89)';
function newCard(i) {
  const html = D.html(i);
  if (html == null) return null;
  const c = document.createElement('article');
  c.className = 'pcard';
  c.innerHTML = html + '<span class="veil"></span>';
  return c;
}
function toUnder(c) { c.classList.add('under'); c.inert = true; }
function deckMount(host, html, i) {
  host.innerHTML = '<div class="pcard last"></div>';
  D = { host, html, i, last: host.firstChild };
  D.top = newCard(i);
  D.next = newCard(i + 1);
  if (D.next) { toUnder(D.next); host.append(D.next); }
  host.append(D.top);
  deckRest();
}
function deckRest() {
  fit([D.top, D.next].flatMap(c => c ? $$('.pen', c) : [])); D.last.style.visibility = D.html(D.i + 2) == null ? 'hidden' : ''; }
const xOf = el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
const topAt = (x, W) => `translateX(${x}px) rotate(${x / W * 4}deg)`;
function follow(el, path, frame, done) {
  el.getAnimations().forEach(a => a.cancel());
  if (calm.matches) { el.style.transform = frame(path[path.length - 1]); if (done) done(); return; }
  const a = el.animate(path.map(x => ({ transform: frame(x) })), { duration: (path.length - 1) * 1000 / 60, fill: 'forwards' });
  a.onfinish = () => { el.style.transform = frame(path[path.length - 1]); a.cancel(); if (done) done(); };
}
// 今見えている形から次の形へ動かす。動いている途中で呼ばれてもつながる
function settle(el, to, veil, ms = 460) {
  const from = getComputedStyle(el).transform, v = $('.veil', el), fromV = v ? getComputedStyle(v).opacity : 0;
  el.getAnimations().forEach(a => a.cancel());
  el.style.transform = to;
  if (v) v.style.opacity = veil;
  if (calm.matches) return;
  el.animate([{ transform: from }, { transform: to || 'none' }], { duration: ms, easing: EASE.out });
  if (v) v.animate([{ opacity: fromV }, { opacity: veil }], { duration: ms, easing: EASE.out });
}
function deckNext(v = 0) {
  const W = D.host.clientWidth, out = D.top;
  out.inert = true;
  follow(out, springPath(xOf(out), -W * 1.2, v, 0.46), x => topAt(x, W), () => out.remove());
  if (D.prev) { D.prev.remove(); D.prev = null; }
  D.i++;
  D.top = D.next;
  settle(D.top, 'none', 0);
  D.top.classList.remove('under');
  D.top.inert = false;
  D.next = newCard(D.i + 1);
  if (D.next) {
    toUnder(D.next);
    D.host.insertBefore(D.next, D.top);
    anim(D.next, [{ transform: LAST }, { transform: UNDER }], { duration: 460 });
  }
  deckRest();
}
function deckPrev(v = 0) {
  const W = D.host.clientWidth, old = D.top;
  D.i--;
  // 2枚目だったカードは、束のいちばん下へ下がって消える
  if (D.next) { const c = D.next; settle(c, LAST, 0.7); setTimeout(() => c.remove(), 460); }
  if (!D.prev) { D.prev = newCard(D.i); D.prev.style.transform = topAt(-W * 1.1, W); D.host.append(D.prev); }
  D.top = D.prev;
  D.prev = null;
  D.next = old;
  toUnder(old);
  settle(old, UNDER, 0.3);
  const reset = () => { if (D && D.next === old) old.innerHTML = D.html(D.i + 1) + '<span class="veil" style="opacity:.3"></span>'; };
  follow(D.top, springPath(xOf(D.top), 0, v, 0.42), x => topAt(x, W), reset);
  deckRest();
}
let drag = null, dragged = false;
function dragTo(x) {
  const W = D.host.clientWidth, base = D.top;
  drag.x = x;
  if (x <= 0 && D.prev) { D.prev.remove(); D.prev = null; }
  if (x < 0 && D.next) {
    const t = Math.min(1, -x / (W * 0.85));
    base.style.transform = topAt(x, W);
    D.next.style.transform = `translateY(${13 * (1 - t)}px) scale(${0.945 + 0.055 * t})`;
    $('.veil', D.next).style.opacity = 0.3 * (1 - t);
  } else if (x > 0 && D.canPrev()) {
    if (!D.prev) { D.prev = newCard(D.i - 1); D.host.append(D.prev); }
    const t = Math.min(1, x / W);
    D.prev.style.transform = topAt(Math.min(0, x - W * 1.06), W);
    base.style.transform = `translateY(${13 * t}px) scale(${1 - 0.055 * t})`;
    $('.veil', base).style.opacity = 0.3 * t;
  } else {
    base.style.transform = topAt(Math.sign(x) * (1 - 1 / (Math.abs(x) * 0.5 / W + 1)) * W * 0.6, W);
  }
}
stage.addEventListener('pointerdown', e => {
  if (!D || !e.isPrimary || drag || !D.top.contains(e.target)) return;
  drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, on: false, x: 0, log: [] };
});
stage.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
  if (!drag.on) {
    if (Math.hypot(dx, dy) < 9) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.15) { drag = null; return; }
    drag.on = true;
    drag.x0 = e.clientX - xOf(D.top);
    D.top.style.transform = getComputedStyle(D.top).transform;
    [D.top, D.next].forEach(c => c && c.getAnimations().forEach(a => a.cancel()));
    try { D.top.setPointerCapture(e.pointerId); } catch (err) { /* 指が離れた直後は取れないことがある */ }
    pressOff(true);
  }
  drag.log.push([performance.now(), e.clientX]);
  if (drag.log.length > 6) drag.log.shift();
  dragTo(e.clientX - drag.x0);
});
function dropDrag(e, cancelled) {
  if (!drag || e.pointerId !== drag.id) return;
  const g = drag;
  drag = null;
  if (!g.on || !D) return;
  dragged = true;
  const W = D.host.clientWidth, a = g.log[0], b = g.log[g.log.length - 1];
  const v = performance.now() - b[0] > 80 || b[0] === a[0] ? 0 : (b[1] - a[1]) / (b[0] - a[0]);
  const aim = cancelled ? 0 : g.x + v * 160;
  // 小さい子の指は押すつもりでもすべるので、少しのずれは押したことにする
  if (K && !cancelled && Math.abs(g.x) < 26 && Math.abs(v) < 0.5) setTimeout(() => { if (K) kidSay(); });
  if (g.x < 0 && aim < -W * 0.33 && D.next) { D.go(1, v); return; }
  if (g.x > 0 && aim > W * 0.33 && D.prev) { D.go(-1, v); return; }
  follow(D.top, springPath(xOf(D.top), 0, g.x < 0 ? v : 0, 0.36, 0.86), x => topAt(x, W), () => { if (D) D.top.style.transform = ''; });
  $('.veil', D.top).style.opacity = 0;
  if (D.next) settle(D.next, UNDER, 0.3);
  if (D.prev) {
    const p = D.prev;
    D.prev = null;
    follow(p, springPath(xOf(p), -W * 1.1, v, 0.36), x => topAt(x, W), () => p.remove());
  }
}
stage.addEventListener('pointerup', e => dropDrag(e, false));
stage.addEventListener('pointercancel', e => dropDrag(e, true));

// ---------- 練習中の画面の開け閉め ----------
function stageOpen(bottom) {
  stage.innerHTML = `<div class="sbar"><button class="ib tap" data-act="end" aria-label="やめる">${IC.x}</button>
    <div class="sprog"><i style="--p:0"></i></div><div class="scount"></div></div><div class="deck"></div>${bottom}`;
  stage.hidden = false;
  stage.classList.remove('kid');
  document.body.classList.add('lock');
  stageMove(true, 560, EASE.out);
}
function stageClose(now) {
  D = null;
  drag = null;
  if (stage.hidden) return;
  document.body.classList.remove('lock');
  const end = () => { if (!P && !F && !K) { stage.hidden = true; stage.innerHTML = ''; } };
  if (now || calm.matches) { end(); return; }
  stageMove(false, 340, 'cubic-bezier(.4,0,.75,.7)', end);
}
function stageMove(open, ms, easing, done) {
  [stage, $('.shade')].forEach(el => el.getAnimations().forEach(a => a.cancel()));
  if (calm.matches) { if (open) fadeIn(stage); return; }
  const y = [{ transform: 'translateY(100%)' }, { transform: 'none' }], o = [{ opacity: 0 }, { opacity: 0.6 }], opt = { duration: ms, easing, fill: 'both' };
  stage.classList.add('moving');
  const s = $('.shade').animate(open ? o : o.reverse(), opt), a = stage.animate(open ? y : y.reverse(), opt);
  a.onfinish = () => { stage.classList.remove('moving'); if (done) done(); a.cancel(); s.cancel(); };
}
function stageCount(i, n) {
  $('.sprog i', stage).style.setProperty('--p', n ? Math.min(1, i / n) : 0);
  $('.scount', stage).innerHTML = `<b>${Math.min(i, n)}</b> / ${n}`;
}

// ---------- 練習 ----------
let P = null;
let lastScope = null;
let lastRank = '1';
const PMODES = {
  say: { name: '言う練習', sub: '日本語を見て、英語を声に出す', ask: '英語で言う' },
  listen: { name: '聞く練習', sub: '英語を聞いて、意味を考える', ask: '意味を考える' },
  reply: { name: '受け答え', sub: '聞かれたことに、英語で答える', ask: '英語で答える' },
  flow: { name: '聞き流し', sub: '英語と日本語を自動で流し続ける' },
};
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function scopeList(pmode) {
  const scope = lastScope;
  let list = scope === 'all' ? UNIQ
    : scope.startsWith('all-') ? ALL.filter(it => modeOf(it.sc) === scope.slice(4))
    : scope.startsWith('voc-') ? VOC.filter(it => it.sc.group === scope.slice(4))
    : ALL.filter(it => it.sc.id === scope);
  list = list.filter(it => rankOf(it) >= Math.max(1, Number(lastRank)));
  // 「聞かれる」文は自分が言う文ではないので、言う練習からは外す
  if (pmode === 'say') list = list.filter(it => it.t !== 'q');
  if (pmode === 'reply') list = list.filter(it => it.ans && it.ans.length);
  return list;
}
// 途中でやめた練習は、同じ順番のまま続きから始められるように残す
const RESUME_KEY = 'resume-v1';
function resumeSave() {
  if (P.i > 0 && P.i < P.list.length) localStorage.setItem(RESUME_KEY, JSON.stringify({ mode: P.mode, i: P.i, scope: P.scope, keys: P.list.map(it => it.en) }));
  else if (P.i) localStorage.removeItem(RESUME_KEY);
}
function resumeLoad() {
  const r = JSON.parse(localStorage.getItem(RESUME_KEY) || 'null');
  if (!r || !PMODES[r.mode]) return null;
  // 残したあとで消えた文は飛ばす
  const find = k => r.mode === 'reply' ? ALL.find(it => it.en === k && it.ans && it.ans.length) : byKey.get(k);
  const list = r.keys.map(find), i = list.slice(0, r.i).filter(Boolean).length, left = list.filter(Boolean);
  return i < left.length ? { mode: r.mode, scope: r.scope, list: left, i } : null;
}
function practiceMenu() {
  if (!lastScope) lastScope = 'all-' + mode;
  const group = m => `<optgroup label="${MODES[m]}"><option value="all-${m}">${MODES[m]}：すべて</option>`
    + SCENES.filter(sc => modeOf(sc) === m).map(sc => `<option value="${sc.id}">${sceneNo(sc)} ${esc(sc.name)}</option>`).join('')
    + `</optgroup>`;
  const rankOpts = [[1, 'すべて'], [2, '★2 以上'], [3, '★3 以上'], [4, '★4 以上'], [5, '★5 だけ']]
    .map(([n, label]) => `<option value="${n}">${label}</option>`).join('');
  const r = resumeLoad();
  page({ title: '練習', html: (r ? `<button class="mode tap resume" data-act="resume"><span class="ic">${IC[r.mode]}</span><span class="tx"><span class="mt">つづきから</span><small>${PMODES[r.mode].name}（${esc(r.scope)}）</small></span><span class="n">${r.i + 1} / ${r.list.length}</span></button>` : '') + `<div class="group">
      <label class="opt"><span>範囲</span><output></output>${IC.updown}<select id="pScope" aria-label="練習する範囲"><option value="all">すべてのカテゴリー</option>${Object.keys(MODES).map(group).join('')}<optgroup label="単語">${Object.entries(VOCAB_TABS).map(([k, label]) => `<option value="voc-${k}">単語：${label}</option>`).join('')}</optgroup></select></label>
      <label class="opt"><span>重要度</span><output></output>${IC.updown}<select id="pRank" aria-label="重要度">${rankOpts}</select></label></div>
    <div class="modes">${Object.entries(PMODES).map(([k, m]) =>
      `<button class="mode tap" data-act="${k}"><span class="ic">${IC[k]}</span><span class="tx"><span class="mt">${m.name}</span><small>${m.sub}</small></span><span class="n"></span></button>`).join('')}</div>` });
  $('#pScope').value = lastScope;
  $('#pRank').value = lastRank;
  menuSync();
}
function menuSync() {
  $$('.opt', view).forEach(o => { const s = $('select', o); $('output', o).textContent = s.selectedOptions[0].textContent; });
  $$('.modes .mode', view).forEach(b => {
    const n = scopeList(b.dataset.act).length;
    b.disabled = !n;
    $('.n', b).textContent = n ? n + (lastScope.startsWith('voc-') ? '語' : '文') : 'なし';
  });
}
view.addEventListener('change', e => {
  if (e.target.id === 'pScope') lastScope = e.target.value;
  if (e.target.id === 'pRank') lastRank = e.target.value;
  menuSync();
});

const cardLabel = it => (it.t === 'q' ? `<span class="tag">${TAG.q}</span>` : '') + kindTag(it.en) || PMODES[P ? P.mode : 'flow'].name;
const jaHTML = ja => esc(ja).replace(/（[^）]*）/g, m => `<small>${m}</small>`);
function practiceCard(i) {
  const n = P.list.length;
  if (i < 0 || i > n) return null;
  if (i === n) return `<div class="done"><svg viewBox="0 0 48 48" aria-hidden="true"><circle class="c1" cx="24" cy="24" r="21" pathLength="1"/><path class="c2" d="M15 24.500l6.500 6.500L34 18" pathLength="1"/></svg><p class="t">おつかれさまでした</p><p class="d">${PMODES[P.mode].name}　${n}文</p></div>`;
  const it = P.list[i], shown = P.shown && i === P.i, m = P.mode;
  const big = `<div class="pen">${enHTML(it.en)}</div>`, ipa = `<div class="pipa">/${esc(it.ipa)}/</div>`;
  // こどもの単語は絵で出題する。聞く練習では、答えを見るまで絵を隠す
  const pic = shown || m === 'say' ? kidPic(it.en) : '';
  let mid;
  if (!shown) mid = `<div class="pja">${m === 'say' ? jaHTML(it.ja) : m === 'listen' ? '何と言っていますか？' : 'どう答えますか？'}</div>`;
  else if (m === 'say') mid = `<div class="pja s">${jaHTML(it.ja)}</div>${big}${ipa}`;
  else if (m === 'listen') mid = `${big}${ipa}<div class="psub">${esc(it.ja)}</div>`;
  else mid = `<div class="pq" data-say="${esc(it.en)}"><div class="pen">${enHTML(it.en)}</div><div class="psub">${esc(it.ja)}</div>${PLAY}</div><div class="pans">${it.ans.map(a =>
    `<div class="pa" data-say="${esc(a.en)}"><div class="pen">${enHTML(a.en)}</div><div class="psub">${esc(a.ja)}</div>${PLAY}</div>`).join('')}</div>`;
  const key = shown && m === 'reply' ? it.ans[0].en : it.en;
  const ctl = m === 'say' && !shown ? '' : `<div class="pctl"><div class="wf" data-w="${esc(key)}"></div><div class="pbtns">
    <button class="cb${loopOn ? ' on' : ''}" data-act="loop" aria-pressed="${loopOn}"><span class="o">${IC.loop}</span>くり返し</button>
    <button class="cb main${shown ? '' : ' soft'}" data-act="replay"><span class="o">${IC.tri}${EQ}${RING}</span><span class="cap">もう一度聞く</span></button>
    ${shown && it.t !== 'w' ? `<button class="cb" data-act="words" aria-expanded="false"><span class="o">${IC.book}</span>詳細</button>` : ''}</div></div>`;
  return `<div class="ph"><span>${shown ? cardLabel(it) : PMODES[m].ask}</span>${rankRow(it)}</div><div class="pmid t-${it.t}"><div class="in">${pic && `<div class="ppic">${pic}</div>`}${mid}</div></div>${ctl}`;
}
function practiceDock() {
  const el = $('.dock', stage), done = P.i >= P.list.length, was = el.dataset.st;
  const st = done ? 'done' : P.shown ? 'next' : 'show';
  el.dataset.st = st;
  if (done || !was || was === 'done') {
    el.innerHTML = done
      ? `<button class="btn tap" data-act="end">範囲を選ぶ</button><button class="btn primary tap" data-act="again">もう一度</button>`
      : `<button class="rb tap" data-act="prev" aria-label="前へ">${IC.back}</button><button class="btn tap" data-act="show"></button>`;
    if (was) fadeIn(el, 260);
  }
  if (done) return;
  $('.rb', el).disabled = P.i === 0;
  const b = $('.btn', el), label = P.shown ? '次へ' : '答えを見る';
  b.dataset.act = P.shown ? 'next' : 'show';
  b.classList.toggle('primary', !P.shown);
  if (b.textContent !== label) {
    b.innerHTML = `<span>${label}</span>`;
    if (was) anim(b.firstChild, [{ opacity: 0.2, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260 });
  }
}
function practiceSync() {
  stageCount(Math.min(P.i + 1, P.list.length), P.list.length);
  practiceDock();
  const wf = $('.wf', D.top);
  if (wf) drawWave(wf, wf.dataset.w);
  [P.list[P.i], P.list[P.i + 1]].forEach(it => it && [it, ...(P.mode === 'reply' ? it.ans : [])].forEach(x => loadClip(x.en)));
  if (P.i >= P.list.length) requestAnimationFrame(() => $('.done', D.top)?.classList.add('go'));
}
function practiceOpen() {
  stageOpen('<div class="dock"></div>');
  deckMount($('.deck', stage), practiceCard, P.i);
  D.canPrev = () => P.i > 0;
  D.go = practiceGo;
  practiceSync();
  if (loopOn) requestWake();
}
function startPractice(pmode) {
  const list = scopeList(pmode);
  if (!list.length) return;
  P = { mode: pmode, list: shuffle(list.slice()), i: 0, shown: false, scope: $('.opt output', view).textContent };
  practiceOpen();
  practiceAsk();
}
// 聞く練習と受け答えは、カードが替わるたびに問題の音声を流す
function practiceAsk() {
  if (P.mode !== 'say' && P.i < P.list.length) practiceSay(P.list[P.i].en);
}
function practiceSay(en) {
  const was = P.cur;
  P.cur = en;
  $$('.pa,.pq', D.top).forEach(a => a.classList.toggle('cur', a.dataset.say === en));
  // 受け答えでは、選んでいる文に合わせて文型と詳細も差し替える
  if (P.mode === 'reply' && P.shown) {
    $('.ph>span', D.top).innerHTML = cardLabel(byKey.get(en));
    const fold = $('.fold', D.top);
    if (fold && was !== en) fold.outerHTML = glossHTML(byKey.get(en));
  }
  const wf = $('.wf', D.top);
  if (wf && wf.dataset.w !== en) { wf.dataset.w = en; drawWave(wf, en); }
  speak(en);
}
function markPractice(phase, ms) {
  if (!D || !D.top) return;
  const b = $('.cb.main', D.top), wf = $('.wf', D.top);
  if (!b) return;
  b.classList.toggle('playing', phase === 'play');
  b.classList.toggle('gap', phase === 'gap');
  const cap = phase === 'gap' ? (P.shown ? 'まねして言う' : 'もう一度流れます') : phase === 'play' ? '再生中' : 'もう一度聞く';
  if ($('.cap', b).textContent !== cap) $('.cap', b).textContent = cap;
  const ring = $('.ring circle', b);
  ring.getAnimations().forEach(a => a.cancel());
  if (phase === 'gap') ring.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: ms, fill: 'forwards' });
  if (wf) waveRun(wf, phase === 'play' && ms ? clipOf(nowKey) : null);
}
function practiceShow() {
  const top = D.top, it = P.list[P.i], ja = $('.pja', top), ctl = $('.pctl', top);
  const a = P.mode === 'say' && ja ? { r: ja.getBoundingClientRect(), f: parseFloat(getComputedStyle(ja).fontSize) } : null;
  P.shown = true;
  P.shownAt = performance.now();
  top.innerHTML = practiceCard(P.i) + '<span class="veil"></span>';
  practiceDock();
  fit($$('.pen', top));
  const b = $('.pja', top);
  if (a && b) {
    const r = b.getBoundingClientRect(), k = a.f / parseFloat(getComputedStyle(b).fontSize);
    anim(b, [{ transform: `translate(${a.r.x - r.x}px,${a.r.y - r.y}px) scale(${k})`, color: css.getPropertyValue('--ink') }, { transform: 'none' }], { duration: 430 });
  }
  const pop = (el, delay, y = 14) => anim(el, [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: 460, delay });
  $$('.pen', top).forEach((pen, n) => {
    pop(P.mode === 'reply' ? pen.parentNode : pen, (a ? 170 : 40) + n * 70);
    if (calm.matches) return;
    // アイコンと同じ色の線が、左から順に引かれる
    $$('.sv', pen).forEach((s, k) => {
      const delay = (a ? 330 : 200) + n * 70 + k * 70;
      s.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 420, delay, easing: EASE.out, fill: 'backwards', pseudoElement: '::after' });
      $('i', s).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: delay + 140, fill: 'backwards' });
    });
  });
  if (P.mode !== 'reply') { pop($('.pipa', top), a ? 240 : 110, 8); pop($('.psub', top), 160, 8); }
  if (!ctl) pop($('.pctl', top), 90, 36);
  else fadeIn($('.cb[data-act=words] .o', top), 300);
  drawWave($('.wf', top), $('.wf', top).dataset.w);
  practiceSay(P.mode === 'reply' ? it.ans[0].en : it.en);
}
function practiceGo(step, v = 0) {
  if (step > 0 ? P.i >= P.list.length : P.i <= 0) return;
  hush();
  P.i += step;
  P.shown = false;
  P.cur = null;
  if (step > 0) deckNext(v); else deckPrev(v);
  practiceSync();
  practiceAsk();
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
  flowSync();
  if (F.marks) { track.play().catch(() => {}); return; }
  // iOS はタップの中で鳴らし始めた音声しか流せないので、つないでいる間は無音を流しておく
  track.muted = false;
  track.src = SILENT_URL;
  track.play().catch(() => {});
  const made = await buildTrack(F.list, flowOpt);
  if (!F || F.token !== token) { URL.revokeObjectURL(made.url); return; }
  F.url = made.url;
  track.src = made.url;
  track.addEventListener('loadedmetadata', () => {
    if (!F || F.url !== made.url) return;
    F.marks = made.marks;
    if (!F.marks[F.i]) return;
    // 目当ての文へ移るまでのあいだ、1文目が聞こえないようにする
    track.muted = true;
    track.addEventListener('seeked', () => { track.muted = false; }, { once: true });
    track.currentTime = F.marks[F.i];
  }, { once: true });
  track.play().catch(() => {});
  flowMeta();
}
function flowStop() {
  if (!F) return;
  F.playing = false;
  F.token++;
  track.pause();
  // 次に再生したとき、文の途中からにならないよう頭へ戻しておく
  if (F.marks) track.currentTime = F.marks[F.i];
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
// カードの束は番号が増え続けるので、文の番号へは余りで直す
const flowAt = i => ((i % F.list.length) + F.list.length) % F.list.length;
function flowShow(i, v = 0) {
  const n = F.list.length;
  let step = i - F.i;
  if (Math.abs(step) === n - 1 && n > 2) step = -Math.sign(step);
  F.i = i;
  if (!D) return;
  // 画面が見えていない間に進んだ分は、動かさずに合わせるだけにする
  if (document.hidden || Math.abs(step) !== 1) deckMount($('.deck', stage), flowCard, i);
  else if (step > 0) deckNext(v);
  else deckPrev(v);
  flowDeck();
  flowSync();
}
function flowDeck() { D.canPrev = () => true; D.go = flowGo; }
function flowGo(step, v = 0) {
  const i = flowAt(F.i + step);
  if (F.marks) track.currentTime = F.marks[i];
  flowShow(i, v);
  flowMeta();
}
track.addEventListener('timeupdate', () => {
  if (!F || !F.marks || track.seeking) return;
  let i = F.marks.length - 1;
  while (i > 0 && F.marks[i] > track.currentTime + 0.05) i--;
  if (i === F.i) return;
  flowShow(i);
  flowMeta();
});
// 電話やイヤホンの操作など、アプリの外から止められたときに表示を合わせる
track.addEventListener('pause', () => {
  if (F && F.marks && F.playing && track.paused) { flowStop(); flowSync(); }
});
if (navigator.mediaSession) {
  const on = (name, fn) => { try { navigator.mediaSession.setActionHandler(name, () => { if (F) fn(); }); } catch (e) { /* 未対応の操作は無視 */ } };
  on('play', () => flowPlay());
  on('pause', () => { flowStop(); flowSync(); });
  on('nexttrack', () => flowGo(1));
  on('previoustrack', () => flowGo(-1));
}
function flowCard(i) {
  const it = F.list[flowAt(i)], pic = kidPic(it.en);
  return `<div class="ph"><span>${cardLabel(it)}</span><span class="live">${EQ}</span></div>
    <div class="pmid t-${it.t}"><div class="in">${pic && `<div class="ppic">${pic}</div>`}<div class="pja s">${jaHTML(it.ja)}</div><div class="pen">${enHTML(it.en)}</div><div class="pipa">/${esc(it.ipa)}/</div></div></div>`;
}
const flowOpts = () => segHTML('forder', 'forder', Object.entries(ORDERS), flowOpt.order)
  + segHTML('freps', 'freps', [[1, '英語 1回'], [2, '2回'], [3, '3回']], flowOpt.reps) + '<p>画面を消しても、ほかのアプリに切り替えても流れ続けます</p>';
function flowOpen() {
  stageOpen(`<div class="dock flow"><button class="rb tap" data-act="fprev" aria-label="前へ">${IC.pprev}</button>
    <button class="rb big tap" data-act="fplay"></button><button class="rb tap" data-act="fnext" aria-label="次へ">${IC.pnext}</button></div><div class="fopts">${flowOpts()}</div>`);
  slideSegs(stage);
  deckMount($('.deck', stage), flowCard, F.i);
  flowDeck();
  flowSync();
}
function flowSync() {
  if (!F || stage.hidden) return;
  stageCount(F.i + 1, F.list.length);
  $$('.live .eq', stage).forEach(q => q.classList.toggle('live', F.playing && D.top.contains(q)));
  const b = $('.rb.big', stage), st = F.playing ? 'pause' : 'play';
  if (b.dataset.st === st) return;
  const first = !b.dataset.st;
  b.dataset.st = st;
  b.setAttribute('aria-label', F.playing ? '止める' : '再生');
  b.innerHTML = F.playing ? IC.ppause : IC.pplay;
  if (!first) anim(b.firstChild, [{ transform: 'scale(.55)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: EASE.bounce });
}
function practice() {
  practiceMenu();
  // ほかの画面へ移って戻ってきたときは、続きから出す
  if (P && stage.hidden) practiceOpen();
}
// ---------- 絵カード（こども） ----------
// 字が読めなくても遊べるように、絵を押すと英語が流れ、横になぞると次の絵が出るだけにする。最後まで行くと最初に戻る
let K = null;
const kidAt = i => K.list[((i % K.list.length) + K.list.length) % K.list.length];
const kidWord = it => `<b>${esc(it.en)}</b><span class="kipa">/${esc(it.ipa)}/</span><small>${esc(it.ja)}</small><button class="ksen tap" data-act="kidsen" data-say="${esc(it.ex)}">${IC.speaker}<span>${fmt(it.ex)}</span></button>`;
const kidAsk = it => KID_ASK[it.ex.startsWith('They') ? 1 : 0];
function kidCard(i) {
  const it = kidAt(i);
  return `<div class="kpic">${kidPic(it.en)}</div><div class="kw">${K.shown && i === K.i ? kidWord(it) : `<button class="kq tap" data-act="kidsen" data-say="${kidAsk(it)}">${IC.speaker}${kidAsk(it)}</button>`}</div>`;
}
function kidOpen(list, i, shown) {
  K = { list, i, shown };
  stageOpen(`<div class="dock flow"><button class="rb tap" data-act="kidprev" aria-label="前の絵">${IC.back}</button>
    <button class="rb big tap" data-act="kidsay" aria-label="英語を聞く">${IC.speaker}${EQ}</button><button class="rb tap" data-act="kidnext" aria-label="次の絵">${IC.chev}</button></div>`);
  stage.classList.add('kid');
  deckMount($('.deck', stage), kidCard, i);
  D.canPrev = () => true;
  D.go = kidGo;
  requestWake();
  kidSync();
  if (shown) speak(kidAt(i).en);
}
function kidSync() {
  const n = K.list.length;
  stageCount(K.list.indexOf(kidAt(K.i)) + 1, n);
  $('.rb.big', stage).dataset.say = kidAt(K.i).en;
  [0, 1, -1].forEach(d => { const it = kidAt(K.i + d); [it.en, it.ex, kidAsk(it)].forEach(loadClip); });
}
function kidGo(step, v = 0) {
  hush();
  K.i += step;
  K.shown = false;
  if (step > 0) deckNext(v); else deckPrev(v);
  kidSync();
}
function kidSay() {
  const it = kidAt(K.i), kw = $('.kw', D.top);
  if (!K.shown) {
    K.shown = true;
    kw.innerHTML = kidWord(it);
    anim($('b', kw), [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: EASE.bounce });
    $$('.kipa,small,.ksen', kw).forEach((el, n) => anim(el, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 120 + n * 80 }));
  }
  if (!calm.matches) $('.pic', D.top).animate([{ transform: 'scale(.94)' }, { transform: 'scale(1.07) rotate(-2deg)', offset: 0.35 }, { transform: 'scale(.99) rotate(1deg)', offset: 0.7 }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
  speak(it.en);
}

function stageEnd() {
  hush();
  K = null;
  releaseWake();
  flowEnd();
  if (P) resumeSave();
  P = null;
  stageClose();
  if (here === '#/practice') practiceMenu();
}

// ---------- 画面の移り変わり ----------
function render() {
  const h = location.hash || '#/';
  if (h !== '#/practice') { flowEnd(); hush(); K = null; releaseWake(); stageClose(true); stage.hidden = true; }
  let tab = 'home';
  if (h.startsWith('#/s/')) scene(h.slice(4));
  else if (h === '#/rank' || h === '#/fav') { tab = 'rank'; rankView(); }
  else if (h === '#/practice') { tab = 'practice'; practice(); }
  else if (h === '#/settings') settings();
  else if (h === '#/grammar') { tab = 'grammar'; grammarView(); }
  else if (h === '#/words' || h === '#/art') { tab = 'words'; wordsView(); }
  else home();
  $$('nav a').forEach((a, i) => {
    a.classList.toggle('on', a.dataset.tab === tab);
    if (a.dataset.tab === tab) $('nav').style.setProperty('--i', i);
  });
}
const depthOf = h => h.startsWith('#/s/') || h === '#/settings' ? 1 : 0;
let here = location.hash || '#/';
const scrolls = {}, queries = {};
let swiped = false;
history.scrollRestoration = 'manual';
// 出ていく画面の写し。前後の画面を同時に動かすために使う
function makeGhost() {
  const g = document.createElement('div'), c = main.cloneNode(true), top = $('#hd').offsetHeight;
  $$('[id]', c).forEach(e => e.removeAttribute('id'));
  g.className = 'ghost';
  g.style.cssText = `top:${top}px;height:${innerHeight - top}px`;
  c.style.marginTop = main.getBoundingClientRect().top - top + 'px';
  g.append(c);
  document.body.append(g);
  return g;
}
function route() {
  const to = location.hash || '#/', from = here;
  const step = depthOf(to) - depthOf(from), ua = swiped;
  swiped = false;
  scrolls[from] = window.scrollY;
  $$('.ghost').forEach(g => g.remove());
  // 横に動かすのはシーンの出入りだけ。タブの切り替えは待たせず、すぐに出す
  const move = step !== 0 && (to === '#/' || from === '#/') && !ua && !calm.matches;
  const ghost = move ? makeGhost() : null;
  here = to;
  queries[from] = qInput.value;
  qInput.value = queries[to] || '';
  qx();
  render();
  window.scrollTo(0, step > 0 ? 0 : scrolls[to] || 0);
  onScroll();
  const row = step < 0 && $(`.srow[href="${CSS.escape ? from.replace(/"/g, '') : from}"]`, view);
  if (row) row.classList.add('sel');
  main.getAnimations().forEach(a => a.cancel());
  $('#hd').classList.add('snap');
  requestAnimationFrame(() => requestAnimationFrame(() => $('#hd').classList.remove('snap')));
  if (!ghost) return;
  const fwd = step > 0, opt = { duration: 480 };
  main.style.zIndex = fwd ? 4 : '';
  ghost.style.zIndex = fwd ? 3 : 4;
  const front = [{ transform: 'translateX(100%)' }, { transform: 'none' }], behind = [{ transform: 'translateX(-26%)', opacity: 0.35 }, { transform: 'none', opacity: 1 }];
  const a = main.animate(fwd ? front : behind, { ...opt, easing: EASE.out });
  const b = ghost.firstChild.animate((fwd ? behind : front).slice().reverse(), { ...opt, easing: EASE.out, fill: 'forwards' });
  b.onfinish = () => ghost.remove();
  a.onfinish = () => { main.style.zIndex = ''; };
  ['#hdL', '#hdR'].forEach(s => fadeIn($(s), 260));
}
// iPhone の画面端スワイプで戻ったときは Safari が動きを付けるので、二重に動かさない
window.addEventListener('popstate', e => { swiped = !!e.hasUAVisualTransition; });
window.addEventListener('hashchange', () => { if ((location.hash || '#/') !== here) route(); });
function onScroll() {
  const hd = $('#hd');
  hd.classList.toggle('scrolled', window.scrollY > 6);
  hd.classList.toggle('titled', $('#title').getBoundingClientRect().bottom < hd.offsetHeight + 4);
  markSection();
}
window.addEventListener('scroll', onScroll, { passive: true });

function qx() { $('#qx').classList.toggle('on', !!qInput.value); }
qInput.addEventListener('input', () => {
  qx();
  if (location.hash === '#/grammar') grammarView();
  else if (location.hash === '#/words' || location.hash === '#/art') wordsView();
  else home();
});
qInput.addEventListener('keydown', e => { if (e.key === 'Enter') qInput.blur(); });
$('#qx').addEventListener('click', () => { qInput.value = ''; qInput.dispatchEvent(new Event('input')); qInput.focus(); });
$('nav').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a && a.getAttribute('href') === here) { e.preventDefault(); window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); }
});

// 一覧の中身だけを、選んだ方向から入れ替える
function swapList(dir) {
  if (!calm.matches) anim($('#list'), [{ transform: `translateX(${dir * 20}px)` }, { transform: 'none' }], { duration: 400 });
}
const dirOf = (opts, from, to) => { const k = opts.map(o => String(o[0] ?? o)); return Math.sign(k.indexOf(String(to)) - k.indexOf(String(from))); };
// 並べ替え：前の位置から新しい位置へ動かす。画面の外のものは動かさない
function reorder(sel, keyOf, fn) {
  const old = new Map($$(sel, view).map(el => [keyOf(el), el.getBoundingClientRect().top]));
  fn();
  if (calm.matches) return;
  $$(sel, view).forEach(el => {
    const r = el.getBoundingClientRect(), y = old.get(keyOf(el));
    const seen = t => t > -r.height && t < innerHeight;
    if (y === undefined || (!seen(r.top) && !seen(y)) || Math.abs(y - r.top) < 1) return;
    const d = Math.max(-innerHeight, Math.min(innerHeight, y - r.top));
    // 背景を塗って、すれ違う文どうしが透けて重ならないようにする。上へ行く文を手前に出す
    el.style.cssText = `background:var(--bg);transition:none;z-index:${d > 0 ? 2 : 1}`;
    el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 520, easing: EASE.out }).onfinish = () => { el.style.cssText = ''; };
  });
}

const ACTS = {
  words(b) {
    if (P && D) toggleGloss(b, $('.in', D.top), byKey.get(P.cur) || P.list[P.i], $('.pmid', D.top));
    else { const c = b.closest('.card'); toggleGloss(b, c, byKey.get(c.dataset.k)); }
  },
  jump(b) {
    const target = document.getElementById('g-' + b.dataset.id), nav = $('.gnav');
    pickChip(nav, b.dataset.id);
    jumping = performance.now() + 700;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - $('#hd').offsetHeight - nav.offsetHeight - 4, behavior: calm.matches ? 'auto' : 'smooth' });
  },
  find() {
    if (here !== '#/') { queries['#/'] = ''; history.pushState(null, '', '#/'); route(); }
    window.scrollTo(0, 0);
    qInput.focus({ preventScroll: true });
  },
  sort() {
    reorder('.card,.acard', el => el.dataset.k || el.dataset.id, () => {
      sortByRank = !sortByRank;
      localStorage.setItem(SORT_KEY, sortByRank ? '1' : '0');
      render();
    });
  },
  mode(b) {
    const dir = dirOf(MODE_OPTS, mode, b.dataset.v);
    if (!dir) return;
    mode = b.dataset.v;
    localStorage.setItem(MODE_KEY, mode);
    lastScope = null;
    home();
    swapList(dir);
  },
  area(b) {
    if (b.dataset.v === area) return;
    area = b.dataset.v;
    localStorage.setItem(AREA_KEY, area);
    render();
  },
  rtab(b) {
    const dir = Math.sign(Number(b.dataset.v) - rankTab);
    if (!dir) return;
    rankTab = Number(b.dataset.v);
    rankView();
    swapList(dir);
  },
  vocab(b) {
    const dir = dirOf(Object.entries(VOCAB_TABS), vocabTab, b.dataset.v);
    if (!dir) return;
    vocabTab = b.dataset.v;
    localStorage.setItem(VOCAB_KEY, vocabTab);
    wordsView();
    swapList(dir);
  },
  copy(b) {
    const n = Number(b.dataset.n);
    const lines = inArea().filter(it => rankOf(it) === n).map(it => `${plain(it.en)}（${it.ja}）`);
    const say = (ic, text, on) => {
      b.innerHTML = `${ic}<span>${text}</span>`;
      b.classList.toggle('on', on);
      anim(b.firstChild, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: EASE.bounce });
    };
    copyText(`★${n}\n` + lines.join('\n'))
      .then(() => say(IC.check, 'コピーしました', true))
      .catch(() => say(IC.x, 'コピーできませんでした', false))
      .then(() => setTimeout(() => { if (b.isConnected) say(IC.copy, 'コピー', false); }, 2200));
  },
  vtest() { speak('Nice to **meet** you.'); },

  say() { startPractice('say'); },
  listen() { startPractice('listen'); },
  reply() { startPractice('reply'); },
  show() { practiceShow(); },
  // 「答えを見る」を続けて2回押したとき、答えを見ないまま進まないようにする
  next() { if (!P.shown || performance.now() - P.shownAt > 400) practiceGo(1); },
  prev() { practiceGo(-1); },
  replay() { practiceSay(P.cur || P.list[P.i].en); },
  loop(b) {
    loopOn = !loopOn;
    localStorage.setItem(LOOP_KEY, loopOn ? '1' : '0');
    b.classList.toggle('on', loopOn);
    b.setAttribute('aria-pressed', loopOn);
    anim($('svg', b), [{ transform: `rotate(${loopOn ? -180 : 180}deg)` }, { transform: 'none' }], { duration: 520, easing: EASE.spring });
    if (loopOn) { requestWake(); if (!nowKey) practiceSay(P.cur || P.list[P.i].en); }
    else { releaseWake(); if (gapTimer) hush(); }
  },
  resume() {
    P = { ...resumeLoad(), shown: false };
    practiceOpen();
    practiceAsk();
  },
  again() {
    P = { ...P, list: shuffle(P.list.slice()), i: 0, shown: false, cur: null };
    deckMount($('.deck', stage), practiceCard, 0);
    D.canPrev = () => P.i > 0;
    D.go = practiceGo;
    anim(D.top, [{ transform: UNDER, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460 });
    practiceSync();
    practiceAsk();
  },
  end: stageEnd,

  kid(b) { kidOpen(KIDS, KIDS.findIndex(it => it.en === b.dataset.v), true); },
  kidall(b) { kidOpen(shuffle(KIDS.filter(it => !b.dataset.v || it.g === b.dataset.v)), 0, false); },
  kidsay() { kidSay(); },
  kidsen(b) { speak(b.dataset.say); },
  kidnext() { kidGo(1); },
  kidprev() { kidGo(-1); },

  flow() {
    F = { list: scopeList('flow'), i: 0, playing: false, token: 0 };
    flowOpen();
    flowPlay();
  },
  fplay() { if (F.playing) { flowStop(); flowSync(); } else flowPlay(); },
  fnext() { flowGo(1); },
  fprev() { flowGo(-1); },
  forder(b) { flowOpt.order = b.dataset.v; ACTS.fopt(); },
  freps(b) { flowOpt.reps = Number(b.dataset.v); ACTS.fopt(); },
  fopt() {
    localStorage.setItem(FLOW_KEY, JSON.stringify(flowOpt));
    $('.fopts', stage).innerHTML = flowOpts();
    slideSegs(stage);
    dropTrack();
    if (F.playing) flowPlay();
  },
};
let lastStar = {};
document.addEventListener('click', e => {
  // カードを指で動かしたあとに届くクリックは、押したことにしない。次に指を置いたら元に戻す
  if (dragged && D && D.host.contains(e.target)) { dragged = false; return; }
  const star = e.target.closest('[data-r]');
  if (star) {
    const key = star.closest('.rank').dataset.k, was = rankOf(byKey.get(key)), n = Number(star.dataset.r);
    // ★1に下げたつもりの2度押しで、★0（消す候補）まで落とさない
    const again = lastStar.key === key && performance.now() - lastStar.t < 500;
    lastStar = { key, t: performance.now() };
    if (n === 1 && was === 1 && again) return;
    setRank(key, n === 1 && was === 1 ? 0 : n);
    refreshRank(key, was, rankOf(byKey.get(key)));
    if (here === '#/rank' || here === '#/fav') refreshRankView(key);
    return;
  }
  const b = e.target.closest('[data-act]');
  if (b) { if (!b.disabled) ACTS[b.dataset.act](b); return; }
  if (e.target.closest('.fold')) return;
  const say = e.target.closest('[data-say]');
  if (say) { if (P && D) practiceSay(say.dataset.say); else speak(say.dataset.say); return; }
  if (K && D && D.top.contains(e.target)) { kidSay(); return; }
  if (P && D && D.top.contains(e.target)) {
    if (P.i >= P.list.length) return;
    if (P.shown) ACTS.replay(); else practiceShow();
    return;
  }
  const c = e.target.closest('.card');
  if (c && byKey.has(c.dataset.k)) speak(c.dataset.k);
});

// 画面の常時点灯は、アプリを裏に回すと解除されるので戻ったときに取り直す
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if ((F && F.playing) || K || (P && loopOn && !stage.hidden)) requestWake();
});

render();
onScroll();
