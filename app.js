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
  // 星だけだと「お気に入りに入れる」に見えるので、星の付いた一覧の形にする
  ranks: icon('<path fill="currentColor" stroke-width="1" d="M6.4 2.6l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z"/><path d="M14.4 6.6h6.400M3.600 13.400h17.200M3.600 19.400h17.200"/>'),
  star: icon('<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>'),
  back: icon('<path d="M14.8 4.5L7.3 12l7.5 7.5"/>'),
  chev: icon('<path d="M9 5l7 7-7 7"/>'),
  down: icon('<path d="M5 9l7 7 7-7"/>'),
  x: icon('<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>'),
  // 1本の線で描く。輪と柄を分けると、薄い色のとき重なりだけ明るく見える
  search: icon('<path d="M17.3 10.5a6.8 6.8 0 1 1-13.6 0 6.8 6.8 0 0 1 13.6 0zM20 20l-4.6-4.6"/>'),
  help: icon('<path d="M8.3 8.2a3.8 3.8 0 1 1 5.7 3.3c-1.4.8-2 1.6-2 3.2"/><path d="M12 19v.01" stroke-width="2.8"/>'),
  sort: icon('<path d="M7.5 19V5M3.8 8.7L7.5 5l3.7 3.7M16.5 5v14M12.8 15.3l3.7 3.7 3.7-3.7"/>'),
  copy: icon('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5a2.5 2.5 0 0 0-2.5-2.5h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>'),
  check: icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  updown: '<svg viewBox="0 0 14 18" aria-hidden="true"><path d="M3 6.5L7 2.5l4 4M3 11.5l4 4 4-4"/></svg>',
  loop: icon('<path d="M17 2.5l3 3-3 3M20 5.5H9A5 5 0 0 0 4 10.5v1M7 21.5l-3-3 3-3M4 18.5h11a5 5 0 0 0 5-5v-1"/>'),
  book: icon('<path d="M12 7c-1.8-1.5-4.3-2-8-2v13c3.7 0 6.2.5 8 2 1.8-1.5 4.3-2 8-2V5c-3.7 0-6.2.5-8 2zM12 7v13"/>'),
  tri: '<svg class="tri" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.6v8.8L10 6z"/></svg>',
  pplay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  ppause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 6v12M16.5 6v12" stroke-width="4.2"/></svg>',
  pnext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.8 6.6v10.8L11 12zM12.6 6.6v10.8L20.8 12z"/></svg>',
  pprev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.2 6.6v10.8L13 12zM11.4 6.6v10.8L3.2 12z"/></svg>',
  say: icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
  listen: icon('<path d="M4 14.2V12a8 8 0 0 1 16 0v2.2"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.8"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.8"/>'),
  reply: icon('<path d="M13.5 4H6.5A2.5 2.5 0 0 0 4 6.5v9l3-2.5h6.5A2.5 2.5 0 0 0 16 10.5v-4A2.5 2.5 0 0 0 13.5 4z"/><path d="M19 9.5a2 2 0 0 1 1 1.7V20l-3-2.5h-5.5a2.5 2.5 0 0 1-1.8-.8"/>'),
  cards: icon('<rect x="8.5" y="3.5" width="12" height="15" rx="2.5"/><path d="M5.5 7.5l-1.3.3a2 2 0 0 0-1.5 2.4l1.9 8.3a2 2 0 0 0 2.4 1.5l6.5-1.5M11.5 14.5l2.5-3 2 2 1.5-1.5"/>'),
  speaker: icon('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),
  flow: icon('<path d="M4 10v4M8 6.5v11M12 9v6M16 4.5v15M20 10v4"/>'),
};
// シーンの絵柄。線の太さと角の丸みをそろえた自作（iOS の記号は Web のアプリには使えない）
const PASSPORT = '<rect x="4.5" y="2.8" width="15" height="18.4" rx="2.9"/><circle cx="12" cy="10.2" r="4.1"/><path stroke-width="1.15" d="M8 10.2h8M12 6.2c2.3 2.5 2.3 5.5 0 8-2.3-2.5-2.3-5.5 0-8z"/><path d="M9.6 17.7h4.8"/>';
const BUBBLES = '<path d="M13.3 3.5H6.2A2.7 2.7 0 0 0 3.5 6.2v8.9c0 .6.6.9 1.1.5l2.6-2.2h6.1A2.7 2.7 0 0 0 16 10.7V6.2a2.7 2.7 0 0 0-2.7-2.7z"/><path d="M18.9 9.1a2.7 2.7 0 0 1 1.6 2.5v8.1c0 .6-.6.9-1.1.5l-2.4-2h-5.3a2.7 2.7 0 0 1-2.3-1.3"/>';
const SCENE_IC = {
  basic: '<path d="M12 3.8c-4.8 0-8.6 3.2-8.6 7.2 0 2.2 1.2 4.2 3 5.5-.1 1.2-.6 2.4-1.3 3.3-.2.3 0 .7.4.7 1.6-.2 3.2-.8 4.5-1.7.7.1 1.3.2 2 .2 4.8 0 8.6-3.2 8.6-7.2S16.8 3.8 12 3.8z"/><path d="M10 9.1a2 2 0 1 1 3 1.8c-.7.4-1 .8-1 1.5"/><path d="M12 14.8v.01" stroke-width="2.1"/>',
  airport: '<path transform="rotate(45 12 12)" d="M12 1.300c1.200 0 1.900 1.500 1.900 3v4.500l7.700 5.300v2.300l-7.700-2.200v4.100l2.400 1.900v1.700L12 20.800l-4.300 1.100v-1.700l2.400-1.900v-4.100l-7.700 2.200v-2.300l7.700-5.300V4.300c0-1.500.7-3 1.900-3z"/>',
  plane: '<rect x="5" y="2.8" width="14" height="18.4" rx="6.2"/><path d="M9.3 16.3h5.6a2 2 0 0 0 .3-4 3 3 0 0 0-5.7-.7 2.4 2.4 0 0 0-.2 4.7z"/><path d="M5.2 7.6h13.6"/>',
  immigration: PASSPORT,
  move: '<path d="M5.4 11l1.5-4.2a2.4 2.4 0 0 1 2.3-1.6h5.6a2.4 2.4 0 0 1 2.3 1.6L18.6 11"/><path d="M3.6 13.4A2.4 2.4 0 0 1 6 11h12a2.4 2.4 0 0 1 2.4 2.4v3.8H3.6zM5.2 17.2v1.4c0 .5.4.9.9.9h1.1c.5 0 .9-.4.9-.9v-1.4M15.9 17.2v1.4c0 .5.4.9.9.9h1.1c.5 0 .9-.4.9-.9v-1.4"/><path d="M7.2 14.2h.01M16.8 14.2h.01" stroke-width="2.1"/>',
  hotel: '<path d="M3 19.2v-5.7a2.3 2.3 0 0 1 2.3-2.3h13.4a2.3 2.3 0 0 1 2.3 2.3v5.7M3 16.5h18"/><path d="M5.2 11.2V7a2.3 2.3 0 0 1 2.3-2.3h9A2.3 2.3 0 0 1 18.8 7v4.2"/><path d="M8.2 11.2V9.8c0-.7.5-1.2 1.2-1.2h5.2c.7 0 1.2.5 1.2 1.2v1.4"/>',
  food: '<path d="M5 3.3v4.6a2.7 2.7 0 0 0 5.4 0V3.3M7.7 3.3v17.4"/><path d="M17.6 20.7V3.3c-2.3 1.2-3.5 4-3.5 7.3 0 1.9.3 2.9.9 3.5h2.6"/>',
  shop: '<path d="M6.1 7.7h11.8c.7 0 1.2.5 1.3 1.2l.9 9.7a2 2 0 0 1-2 2.2H5.9a2 2 0 0 1-2-2.2l.9-9.7c.1-.7.6-1.2 1.3-1.2z"/><path d="M8.6 10.7V6.6a3.4 3.4 0 0 1 6.8 0v4.1"/>',
  sightseeing: '<path d="M11.4 3.5L4.2 7.6c-.8.5-.5 1.7.4 1.7h14.8c.9 0 1.2-1.2.4-1.7l-7.2-4.1a1.2 1.2 0 0 0-1.2 0z"/><path d="M6.2 9.5v7.6M10.1 9.5v7.6M13.9 9.5v7.6M17.8 9.5v7.6M4.3 17.3h15.4M3.2 20.5h17.6"/>',
  trouble: '<path d="M10.5 4.4L3 17.5A1.75 1.75 0 0 0 4.5 20.1h15a1.75 1.75 0 0 0 1.5-2.6L13.5 4.4a1.75 1.75 0 0 0-3 0z"/><path d="M12 9.3v4.5"/><path d="M12 16.7v.01" stroke-width="2.2"/>',
  numbers: '<circle cx="12" cy="12" r="8.8"/><path d="M12 6.9V12l3.3 2.2"/>',
  'x-talk': '<path d="M6.2 3.2h11.6M6.2 20.8h11.6M7.7 3.2v2.9c0 2.9 4.3 3.9 4.3 5.9s-4.3 3-4.3 5.9v2.9M16.3 3.2v2.9c0 2.9-4.3 3.9-4.3 5.9s4.3 3 4.3 5.9v2.9"/>',
  'x-immigration': PASSPORT,
  intro: '<rect x="2.8" y="5" width="18.4" height="14" rx="2.8"/><circle cx="8.4" cy="10.1" r="1.9"/><path d="M5.5 15.5c.3-1.7 1.5-2.7 2.9-2.7s2.6 1 2.9 2.7M14.6 10h3.6M14.6 14h3.6"/>',
  venue: '<path d="M12 21.2c4.3-4.5 6.8-7.9 6.8-11.4a6.8 6.8 0 0 0-13.6 0c0 3.5 2.5 6.9 6.8 11.4z"/><circle cx="12" cy="9.8" r="2.5"/>',
  booth: '<path d="M5.7 3.7h12.6c.5 0 .9.3 1.1.8l1.6 4.3a2.5 2.5 0 0 1-4.6 1.5 2.5 2.5 0 0 1-4.4 0 2.5 2.5 0 0 1-4.4 0A2.5 2.5 0 0 1 3 8.8l1.6-4.3c.2-.5.6-.8 1.1-.8z"/><path d="M5 11.7v7a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6v-7M9.6 20.3v-4.2c0-.6.5-1.1 1.1-1.1h2.6c.6 0 1.1.5 1.1 1.1v4.2"/>',
  'w-direct': '<path d="M3.6 10.3v3.2c0 .8.6 1.4 1.4 1.4h2.7l7.7 3.8c.7.3 1.4-.1 1.4-.8V5.9c0-.7-.7-1.1-1.4-.8L7.7 8.9H5c-.8 0-1.4.6-1.4 1.4zM7.7 14.9l.9 4.2c.1.6.6 1 1.2 1 .8 0 1.4-.7 1.2-1.5l-.5-2.3M20.1 9.7c.5 1.4.5 3 0 4.4"/>',
  'w-fix': '<path d="M3.5 7.2h8.3M17.2 7.2h3.3M3.5 16.8h3.3M12.2 16.8h8.3"/><circle cx="14.5" cy="7.2" r="2.6"/><circle cx="9.5" cy="16.8" r="2.6"/>',
  'w-opinion': '<path d="M9.2 16.4c0-1.5-.8-2.4-1.6-3.4a5.7 5.7 0 1 1 8.8 0c-.8 1-1.6 1.9-1.6 3.4zM9.8 19h4.4M10.8 21.3h2.4"/>',
  'w-ok': '<path d="M8.1 10.6l2.9-6.2c.3-.7 1-1.1 1.7-1.1 1.1 0 2 .9 2 2v3.5h3.7a2.3 2.3 0 0 1 2.3 2.7l-1 6.6a2.3 2.3 0 0 1-2.3 1.9H8.1z"/><path d="M8.1 10.6H5.2c-.8 0-1.4.6-1.4 1.4v6.6c0 .8.6 1.4 1.4 1.4h2.9"/>',
  'w-check': '<rect x="3.5" y="12.6" width="4.3" height="7.7" rx="1.4"/><rect x="9.85" y="8.2" width="4.3" height="12.1" rx="1.4"/><rect x="16.2" y="3.7" width="4.3" height="16.6" rx="1.4"/>',
  'w-list': '<path d="M9.3 6.2h11M9.3 12h11M9.3 17.8h11"/><path d="M4.5 6.2h.01M4.5 12h.01M4.5 17.8h.01" stroke-width="2.9"/>',
  'w-meeting': '<circle cx="12" cy="8.2" r="2.8"/><path d="M6.9 18.3c0-3 2.2-5 5.1-5s5.1 2 5.1 5c0 .4-.3.7-.7.7H7.6c-.4 0-.7-.3-.7-.7z"/><circle cx="4.9" cy="10" r="1.8"/><circle cx="19.1" cy="10" r="1.8"/><path d="M4.5 14.1c-1.5.4-2.5 1.6-2.5 3.3M19.5 14.1c1.5.4 2.5 1.6 2.5 3.3"/>',
  'w-1on1': '<circle cx="8.3" cy="8" r="3"/><path d="M2.8 18.3c0-3.2 2.4-5.4 5.5-5.4s5.5 2.2 5.5 5.4c0 .4-.3.7-.7.7H3.5c-.4 0-.7-.3-.7-.7z"/><circle cx="16.7" cy="8.8" r="2.4"/><path d="M15.9 13.7c3-.4 5.3 1.6 5.3 4.6 0 .4-.3.7-.7.7h-3.6"/>',
  'w-care': '<path d="M12 20.1c-5-3.5-8.6-6.8-8.6-10.8a4.7 4.7 0 0 1 4.7-4.8c1.6 0 3 .8 3.9 2.2.9-1.4 2.3-2.2 3.9-2.2a4.7 4.7 0 0 1 4.7 4.8c0 4-3.6 7.3-8.6 10.8z"/>',
  'w-chat': BUBBLES,
  'w-off': '<rect x="3.3" y="4.7" width="17.4" height="16" rx="3.2"/><path d="M3.5 9.7h17M8 2.9v3.5M16 2.9v3.5"/><path d="M8 13.3h.01M12 13.3h.01M16 13.3h.01M8 17h.01M12 17h.01" stroke-width="2.1"/>',
  'w-admin': '<path d="M5.7 4.9a1.7 1.7 0 0 1 1.7-1.7h9.2a1.7 1.7 0 0 1 1.7 1.7v15.2c0 .5-.5.7-.9.5l-1.7-1-1.7 1.1a.9.9 0 0 1-1 0L12 20l-1.3.7a.9.9 0 0 1-1 0L8 19.6l-1.4 1c-.4.2-.9 0-.9-.5z"/><path d="M9.5 6.9l2.5 3.5 2.5-3.5M12 10.4v5M9.7 12.1h4.6"/>',
  'w-team': '<circle cx="10" cy="7.7" r="3.3"/><path d="M3.7 18.9c0-3.5 2.7-5.9 6.3-5.9 1.2 0 2.3.3 3.2.7M17.3 14.2v6.2M14.2 17.3h6.2"/>',
  'c-office': '<path d="M5 20.5V5.4a2 2 0 0 1 2-2h5.6a2 2 0 0 1 2 2v15.1M14.6 9.7h2.7a2 2 0 0 1 2 2v8.8M3 20.5h18"/><path d="M8.3 7.4h.01M11.4 7.4h.01M8.3 11h.01M11.4 11h.01M8.3 14.6h.01M11.4 14.6h.01" stroke-width="2.1"/>',
  'c-lunch': '<path d="M3.9 11.8h16.2c.5 0 .8.4.7.9-.5 3.1-2.5 5.7-5.3 6.9v.5c0 .5-.3.8-.8.8H9.3c-.5 0-.8-.3-.8-.8v-.5c-2.8-1.2-4.8-3.8-5.3-6.9-.1-.5.2-.9.7-.9zM5.5 11.6c.4-2.7 2.9-4.5 5.9-4.5.7 0 1.3.1 1.9.3M12.9 11.6l7.1-8.3M16.2 11.6l5.1-5.9"/>',
  'c-dinner': '<path d="M5.6 9v10a1.8 1.8 0 0 0 1.8 1.8h6.8A1.8 1.8 0 0 0 16 19V9M16 11.3h1.6a2.4 2.4 0 0 1 2.4 2.4v1.6a2.4 2.4 0 0 1-2.4 2.4H16"/><path d="M6.1 9.1a2.5 2.5 0 0 1 .7-4.8 3.5 3.5 0 0 1 6-.4 2.7 2.7 0 0 1 3.8 2.5c0 1.5-1.2 2.7-2.7 2.7zM9.2 12.5v4.8M12.4 12.5v4.8"/>',
  'c-family': '<path d="M3.2 11.2l7.5-6.7a2 2 0 0 1 2.6 0l7.5 6.7"/><path d="M5.3 9.6v8.9a2 2 0 0 0 2 2h9.4a2 2 0 0 0 2-2V9.6"/><path d="M12 17.1c-2-1.4-3.1-2.5-3.1-3.8a1.65 1.65 0 0 1 3.1-.9 1.65 1.65 0 0 1 3.1.9c0 1.3-1.1 2.4-3.1 3.8z"/>',
  'c-hobby': '<path d="M7.6 6.8h8.8a4.7 4.7 0 0 1 4.6 3.9l.8 4.9a2.5 2.5 0 0 1-4.4 2.1l-1.7-2.1H8.3l-1.7 2.1a2.5 2.5 0 0 1-4.4-2.1l.8-4.9a4.7 4.7 0 0 1 4.6-3.9z"/><path d="M8.3 9.6v3.4M6.6 11.3H10"/><path d="M14.7 10.2h.01M16.9 12.4h.01" stroke-width="2.2"/>',
  'c-holiday': '<circle cx="12" cy="12" r="4.1"/><path d="M12 2.9v2M12 19.1v2M2.9 12h2M19.1 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
  'c-xmas': '<path d="M11.3 3.1L7.4 8.2c-.3.4 0 1 .5 1H9L5.9 13c-.3.4 0 1 .5 1h1.4l-3.1 3.7c-.3.4 0 1 .5 1h13.6c.5 0 .8-.6.5-1L16.2 14h1.4c.5 0 .8-.6.5-1L15 9.2h1.1c.5 0 .8-.6.5-1l-3.9-5.1a.9.9 0 0 0-1.4 0zM12 18.7v2.5"/>',
  'c-newyear': '<path d="M2.9 16.9h18.2M6.3 20.4h11.4M7.2 16.7a4.8 4.8 0 0 1 9.6 0M12 6.3v2.4M4.3 9.8l1.8 1.5M19.7 9.8l-1.8 1.5"/>',
  'c-english': '<path d="M2.7 18.2L7.4 5.7l4.7 12.5M4.2 14.3h6.4"/><circle cx="17.3" cy="14.6" r="3.5"/><path d="M20.8 11v7.2"/>',
};
const RING = '<svg class="ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.8" pathLength="1"/></svg>';
const EQ = '<span class="eq"><i></i><i></i><i></i><i></i></span>';
const GO = `<span class="go">${IC.tri}</span>`;
const PLAY = `<span class="play" role="button" aria-label="再生">${IC.tri}${EQ}${RING}</span>`;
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
function mergeRanks(r) {
  for (const [from, to] of Object.entries(MERGED)) {
    if (!(from in r)) continue;
    const n = Math.max(r[to] ?? 1, r[from]);
    if (n === 1) delete r[to]; else r[to] = n;
    delete r[from];
  }
  return r;
}
if (Object.keys(MERGED).some(k => k in ranks)) localStorage.setItem(RANK_KEY, JSON.stringify(mergeRanks(ranks)));
const rankOf = it => ranks[it.en] ?? 1;
function setRank(key, n) {
  if (n === 1) delete ranks[key]; else ranks[key] = n;
  localStorage.setItem(RANK_KEY, JSON.stringify(ranks));
}
// 並び替えは安定ソートなので、同じ重要度の中では元の順が保たれる
const byRank = list => list.slice().sort((a, b) => rankOf(b) - rankOf(a));

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 日本語は放っておくと「パスワー/ド」のように語の途中で行が変わる。文節のあたりにだけ、改行できる印を入れる
const cutter = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
const cuts = new Map();
// 新しいまとまりを始める語。前の語に付けて長くすると「どうや／って」のように切れる
const HEAD = /^(ど[うこのれ]|どちら|どんな|いつも?|いく[らつ]|な[にぜ]|もう|まだ|もっと|とても|ちょっと|すぐ|[こそあ][このれ]|あそこ|[こそ]ちら|[こそ]んな)$/;
// 前の語にくっつく語。長くなっても「もらえ／ますか」「わから／ない」のようには分けない
const TAIL = /^(ま[すしせ]|せん|です|でし|ない|なかっ|たい|いい|いよ|かっ|くださ|について)/;
// 1字の漢字のあとに助詞が来れば名詞の続き（受取／所は）、送りがなが来れば動詞の始まり（もう一度／言って）
const NOUN = /^([はがをにのでともへやだな]|じゃ|なら|なので|[でにと]は|[でに]も|まで|から|です|でし|だっ|[^ぁ-ん].*)$/;
function newPart(last, w) {
  // 「くまだよ」を「く／まだよ」としないよう、助詞や読点のあとだけにする
  if (HEAD.test(w)) return /[はがをにへでともてばら、。／]$|[^ぁ-ん]$/.test(last);
  if (/(は|あとで)$/.test(last) && w.length > 1 && !TAIL.test(w)) return true;
  if (/少し$/.test(last) && !/^[はものでだずしくば]/.test(w)) return true;
  return w.length > 2 && w !== 'くらい' && /^(ど[のれ]くらい|とても|もっと|ちょっと|(ど[これ]|どちら|いつ|[こそあ][これ])[をにへでも])$/.test(last);
}
function cut(text) {
  if (!cutter) return esc(text);
  if (!cuts.has(text)) {
    const out = [];
    [...cutter.segment(text)].forEach(({ segment: w }, i, all) => {
      const last = out[out.length - 1], next = all[i + 1] ? all[i + 1].segment : 'は';
      const joined = last !== undefined && (/^[、。，．！？!?…）〕」』・：ー～〜％%／]/.test(w) || /[（〔〕「『・]$/.test(last) || (/[!-~]$/.test(last) && /^[!-~]/.test(w))
        || (/^[ぁ-ん]+$/.test(w) && !/を$/.test(last) && !newPart(last, w) && !(/^[おご]$/.test(w) && /^[^ぁ-ん]/.test(next)) && (w.length === 1 || last.length + w.length <= (TAIL.test(w) ? 13 : 9)))
        // 「お／名前」「受取／所」「試／作品」「受け／取る」「第／5」「5／文型」のようには分けない
        || (/^[一-龠々]$/.test(w) && /[一-龠々]$/.test(last) && (NOUN.test(next) || /[書者所口品券]/.test(w)))
        || (/^[ァ-ヶー]+$/.test(w) && /[ァ-ヶー]$/.test(last) && (w.length < 3 || /^(アウト|イン)$/.test(w))) || (/^[一-龠々]/.test(w) && /^[一-龠々][りきしちみけえれめせびぎじ]?$/.test(last) && last !== '少し') || (w === '目' && /つ$/.test(last)) || /(\d|第|^[おご])$/.test(last));
      if (joined) out[out.length - 1] += w; else out.push(w);
    });
    // 「-ing」の「-」の後ろや「／」の前で折れないよう、見えない「つなぎ」を入れる
    cuts.set(text, out.map(esc).join('<wbr>').replace(/-(?=[a-z])/g, '-\u2060').replace(/／/g, '\u2060／'));
  }
  return cuts.get(text);
}
const fmt = en => esc(en).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = en => en.replace(/\*\*/g, '');
// 発音記号の例。その音の所だけ色を変える
const lit = s => esc(s).replace(/\*\*(.+?)\*\*|\[(.+?)\]/g, '<i>$1$2</i>');
// 文の終わりのカッコ書きは、途中で折らずに、まとめて次の行へ送る
const jaCut = t => {
  const m = t.match(/^(.+?)(（[^）]{3,}）)$/);
  return m ? `${cut(m[1])}<wbr><span class="par">${cut(m[2])}</span>` : cut(t);
};
// 文型の印は {S|I} のように役割を書き、役割ごとに色を付ける（例文は svo.js、文法タブは grammar.js）
const SV_RE = /\{([SVOCM])\|([^}]+)\}/g;
const svo = ex => esc(ex).replace(SV_RE, (_, r, t) => `<span class="sv sv-${r}">${t}<i aria-hidden="true">${r}</i></span>`)
  // it's のように続く2つの区切りと、後ろの句読点は、同じ行に置く
  .replace(/((?:<span class="sv[^>]*>(?:(?!<\/span>).)*<\/span>)+[.,?!]*)/g, '<span class="nb">$1</span>')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const SVO_MAP = new Map(SVO.map(t => {
  const i = t.indexOf('|'), body = t.slice(i + 1);
  return [body.replace(SV_RE, '$2'), { kind: t.slice(0, i), body }];
}));
const enHTML = en => { const v = SVO_MAP.get(en); return v ? svo(v.body) : fmt(en); };
const kindTag = en => {
  const v = SVO_MAP.get(en);
  // 間隔は余白でなく空白の字で空ける。折り返したときに行の頭がそろう
  return v ? `\u2003<span class="kd">${v.kind.split('+').map(n => '第' + n).join('＋')}文型</span>` : '';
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
const PRESS = 'button,a,.gb,.srow,.card,.opt,.pa,.kpic,[data-say]';
const SLOW = '.srow,.card,.opt,.mode,.ktile,.sk,.gnav>button,[data-say]:not(.pa,button)';
let press = null;
function pressOn(p) { p.on = performance.now(); p.el.classList.add('dn'); }
function pressOff(cancel) {
  const p = press;
  if (!p) return;
  press = null;
  clearTimeout(p.timer);
  if (cancel) { p.el.classList.remove('dn'); return; }
  if (!p.on) pressOn(p);
  if (p.el.closest('.stage') ? p.el.matches('button,.kpic') : p.el.matches('button,a') && performance.now() - closedAt < 2500) sureClick(p.el);
  setTimeout(() => p.el.classList.remove('dn'), Math.max(0, 110 - (performance.now() - p.on)));
}
// カードをはじいた直後や、練習を下へはじいて閉じた直後の1押しは、ブラウザがクリックとして届けないことがある。
// そのときのボタンだけは、届かなければ自分で押したことにし、あとから届いたら二重に数えない
let sure = null, closedAt = -9999;
function sureClick(el) {
  const s = sure = { el, done: false };
  setTimeout(() => { if (!s.done) { s.done = true; s.own = performance.now(); el.click(); } }, 50);
}
document.addEventListener('click', e => {
  if (!sure || !sure.el.contains(e.target) || !e.isTrusted) return;
  if (sure.own && performance.now() - sure.own < 400) e.stopImmediatePropagation();
  sure.done = true;
}, true);
// 画面が替わった直後に同じ所へ届いた押しは、1回のつもりの2度押しとみて、行った先の物を押したことにしない。
// 英語が急に鳴ったり、「おつかれさまでした」を見ないまま最初に戻ったりするのを防ぐ
let tapAt = [-99, -99], swapAt = null, echo = false;
const swapped = () => { swapAt = { t: performance.now(), x: tapAt[0], y: tapAt[1] }; };
const again2 = e => !!swapAt && performance.now() - swapAt.t < 600 && Math.hypot(e.clientX - swapAt.x, e.clientY - swapAt.y) < 32 && !e.target.closest('nav,#hd');
document.addEventListener('pointerdown', e => {
  echo = again2(e);
  if (!echo) tapAt = [e.clientX, e.clientY];
}, { passive: true, capture: true });
document.addEventListener('click', e => {
  // 端末が忙しいと、2回目の指が、1回目のクリックより先に届くことがある
  if (!echo && !(e.isTrusted && again2(e))) return;
  echo = false;
  e.preventDefault();
  e.stopImmediatePropagation();
}, true);
document.addEventListener('pointerdown', e => {
  dragged = false;
  pressOff(true);
  const el = e.target.closest(PRESS);
  if (echo || !el || el.disabled || e.target.closest('.fold')) return;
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
    const held = from % 1 ? { scale: '1.03 1.08' } : {};
    $('.th', seg).animate([{ transform: `translateX(${from * 100}%)`, ...held }, { transform: `translateX(${i * 100}%)` }], { duration: 420, easing: EASE.spring });
  });
}
// 切り替えと下のタブは、選んでいるところを指でつかんで横に滑らせても選べる
let grip = null;
document.addEventListener('pointerdown', e => {
  const cur = e.isPrimary && e.target.closest('.seg button.on,.tabs a.on');
  if (!cur) return;
  const host = cur.parentNode, items = $$('button,a', host), i = items.indexOf(cur);
  grip = { host, items, i, at: i, th: $('.th', host), id: e.pointerId, x: e.clientX, y: e.clientY, w: cur.offsetWidth, on: false };
  host.classList.add('hold');
}, { passive: true });
document.addEventListener('pointermove', e => {
  if (!grip || e.pointerId !== grip.id) return;
  const dx = e.clientX - grip.x, g = grip;
  if (!g.on) {
    if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
    g.on = true;
    g.host.classList.add('drag');
    g.th.getAnimations().forEach(a => a.cancel());
    g.th.style.transition = 'scale .3s';
    try { g.host.setPointerCapture(g.id); } catch (err) { /* 指が離れた直後は取れないことがある */ }
    pressOff(true);
  }
  const end = g.items.length - 1, at = g.i + dx / g.w;
  // 端より先へは、帯の内側で少しだけ伸びて止まる
  g.at = at < 0 ? at / (1 - at * 70) : at > end ? end + (at - end) / (1 + (at - end) * 70) : at;
  g.th.style.transform = `translateX(${g.at * 100}%)`;
  g.items.forEach((b, n) => b.classList.toggle('on', n === Math.round(g.at)));
}, { passive: true });
function dropGrip(e, cancelled) {
  if (!grip || e.pointerId !== grip.id) return;
  const g = grip, to = cancelled ? g.i : Math.round(g.at), seg = g.host.dataset.seg;
  grip = null;
  g.host.classList.remove('hold', 'drag');
  if (!g.on) return;
  g.items.forEach((b, n) => b.classList.toggle('on', n === to));
  g.th.style.transition = g.th.style.transform = '';
  g.host.style.setProperty('--i', to);
  if (seg) {
    segLast[seg] = g.at;
    if (to === g.i) slideSegs(g.host.parentNode);
  }
  if (to !== g.i) g.items[to].click();
}
document.addEventListener('pointerup', e => dropGrip(e, false), { passive: true });
document.addEventListener('pointercancel', e => dropGrip(e, true), { passive: true });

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
    ending(c);
    if (phase !== 'play' || !same(c)) c.classList.remove('playing');
  });
  if (phase === 'play') $$('.card,[data-say]').filter(same).forEach(c => {
    c.classList.add('playing');
    const ring = $('.ring circle', c);
    if (ring && ms) ring.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: ms, fill: 'forwards' });
  });
  if (P) markPractice(phase, ms);
}
// 止めた瞬間に輪と棒が初めの形へ跳ねないよう、消えきるまでそのまま動かしておく
function ending(el) {
  const old = $$('.ring circle', el).flatMap(r => r.getAnimations());
  el.classList.add('ending');
  setTimeout(() => { el.classList.remove('ending'); old.forEach(a => a.cancel()); }, 220);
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
  // 端末の読み上げは、発音記号を読めない
  if (!synth || en[0] === '[') { done(); return; }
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
  halo.forEach(a => { if (a.currentTime < a.effect.getTiming().delay) a.cancel(); });
  halo = [];
}
// 大きいキーの光の輪。1音は短いので、録音の頭の無音（0.27秒）が終わって、音が出る瞬間に広げる
let halo = [];
function spread(en) {
  if (calm.matches) return;
  halo = $$('.sh').filter(c => c.dataset.say === en).map(c => $('.bk', c).animate([{ opacity: .75, transform: 'none' }, { opacity: 0, transform: 'scale(1.24)' }], { duration: 900, delay: 270 - player.currentTime * 1000, easing: 'cubic-bezier(.16,.7,.3,1)', pseudoElement: '::after' }));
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
    if (en[0] === '[') spread(en);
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
  el.innerHTML = `<svg class="b" aria-hidden="true" viewBox="0 0 ${w} ${h}">${g}</svg><svg class="p" aria-hidden="true" viewBox="0 0 ${w} ${h}">${g}</svg>`;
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
// 品詞ごとに行を分ける。「・」の後ろでは改行してよい
const meanHTML = m => m.split(/ (?=〔)/).map(x => `<i>${cut(x).replace(/・/g, '・<wbr>')}</i>`).join('');
function glossHTML(it) {
  const words = glossList(it.en).map(([w, m]) =>
    `<div class="gw"><b>${esc(w)}</b><span>${meanHTML(m)}</span></div>`).join('');
  const v = VARY[plain(it.en)];
  const vary = v ? `<div class="gh">入れ替え例<span>${esc(v[0])}</span></div>` + v[1].map(([en, ja]) =>
    `<div class="gv"><div class="gven">${fmt(en)}</div><div class="gvja">${cut(ja)}</div></div>`).join('') : '';
  return `<div class="fold"><div class="gloss"><div class="gh">単語</div>${words}${vary}</div></div>`;
}
const below = el => el.classList.toggle('below', el.scrollHeight - el.clientHeight - el.scrollTop > 14);
stage.addEventListener('scroll', e => { if (e.target.matches?.('.pmid')) below(e.target); }, { capture: true, passive: true });
function toggleGloss(btn, host, it, scroller) {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', open);
  btn.classList.toggle('on', open);
  let box = $('.fold', host);
  const from = box ? box.offsetHeight : 0;
  if (!box) { host.insertAdjacentHTML('beforeend', glossHTML(it)); box = $('.fold', host); }
  if (scroller) scroller.parentNode.classList.toggle('free', !open && !scroller.parentNode.classList.contains('t3'));
  box.getAnimations().forEach(a => a.cancel());
  const full = box.offsetHeight;
  if (scroller && open) below(scroller);
  if (calm.matches) { if (!open) { box.remove(); if (scroller) below(scroller); } return; }
  const a = box.animate([{ height: from + 'px', opacity: from / full }, { height: (open ? full : 0) + 'px', opacity: open ? 1 : 0 }], { duration: open ? 460 : 340, easing: EASE.out, fill: 'forwards' });
  a.onfinish = () => { if (open) a.cancel(); else box.remove(); if (scroller) below(scroller); };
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
    <div class="ja">${it.t !== 's' ? `<span class="tag">${TAG[it.t]}</span><wbr>` : ''}${jaCut(it.ja)}</div>
    <div class="en">${enHTML(it.en)}</div>
    <div class="ipa">${ipaLine(it)}</div>
    <div class="foot">${rankRow(it)}${moreBtn(it)}</div>
    ${PLAY}
  </div>`;
}
// こどもの単語の絵。1枚ずつ別の画像にして、切り抜きの指定がほかの絵と混ざらないようにする
const kidPic = en => KID_ART[en] ? `<img class="pic" alt="" decoding="sync" draggable="false" src="data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400" fill="none" stroke="#5a4334" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><style>.n{stroke:none}</style>${KID_ART[en]}</svg>`)}">` : '';
// 相手に言われる文とその返事は1つの箱に、自分から言う文は続けて1つの箱にまとめる
function boxes(list) {
  const out = [];
  let talk = false;
  list.forEach((it, i) => {
    const q = it.t === 'q', reply = it.a && talk;
    if (!i || q || (talk && !reply)) out.push([]);
    talk = q || reply;
    out[out.length - 1].push(it);
  });
  return out.map(box).join('');
}
const box = list => `<div class="box">${list.map(card).join('')}</div>`;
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
const barLink = (href, label, ic, cls = '') => `<a class="gb ${cls}" href="${href}" aria-label="${label}">${ic}</a>`;
const sortBtn = () => `<button class="gb${sortByRank ? ' on' : ''}" data-act="sort" aria-pressed="${sortByRank}" aria-label="重要度順に並べる">${IC.sort}</button>`;
// 絵だけのボタンで何が変わったかを、すぐ下に一言だけ出す
function tip(el, text) {
  $$('.tip').forEach(t => t.remove());
  const r = el.getBoundingClientRect(), t = document.createElement('div');
  t.className = 'tip';
  t.setAttribute('role', 'status');
  t.textContent = text;
  t.style.cssText = `top:${r.bottom + 10}px;right:${innerWidth - r.right}px`;
  document.body.append(t);
  const show = { opacity: 1, transform: 'none' };
  t.animate(calm.matches ? [{ opacity: 1 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(-8px) scale(.94)' }, { ...show, offset: 0.13 }, { ...show, offset: 0.84 }, { opacity: 0, transform: 'none' }], { duration: 1700, easing: 'ease-out' }).onfinish = () => t.remove();
}

// ---------- 画面 ----------
// どの画面も「大きな見出し → 本文」の形にそろえる。スクロールすると見出しは上のバーに移る
function page({ title, sub = '', back = '', right = '', search = false, mini = '', html }) {
  main.classList.toggle('root', !back);
  main.classList.toggle('finding', search);
  $('#title').innerHTML = esc(title) + (sub ? `<small>${sub}</small>` : '');
  $('#hdT').innerHTML = search ? '' : mini || esc(title);
  $('#hd').classList.toggle('sw', !!mini);
  // 戻るボタンが続けて出るときは、押した感じが途切れないように同じものを使う
  const was = $('#hdL a');
  if (was && back) { was.setAttribute('href', back[0]); was.setAttribute('aria-label', back[1] + 'へ戻る'); }
  else bar('#hdL', back ? barLink(back[0], back[1] + 'へ戻る', IC.back, 'glass') : '');
  bar('#hdR', right);
  $('.search').hidden = !search;
  view.innerHTML = html;
  const nav = $('.gnav', view);
  if (nav) { moreChips(nav); nav.addEventListener('scroll', () => moreChips(nav), { passive: true }); nav.classList.add('snap'); requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove('snap'))); }
  slideSegs($('#hdT'));
  slideSegs(view);
  fitView();
}
const moreChips = nav => nav.classList.toggle('melt', nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 6);
window.addEventListener('resize', () => { const nav = $('.gnav', view); if (nav) moreChips(nav); fitBoards(); });
// 中身が同じなら作り直さない。押している途中のボタンが入れ替わって、ちらつくのを防ぐ
const bars = {};
function bar(id, html) {
  if (bars[id] !== html) $(id).innerHTML = bars[id] = html;
}
// 1つのまとまりが画面の幅より長いときだけ、入る大きさまで文字を縮める
function fit(els) {
  els.map(el => [el, el.scrollWidth, el.clientWidth]).forEach(([el, need, has]) => {
    if (has && need > has + 1) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * has / need * 10) / 10 + 'px';
  });
}
// 長い一覧（300文）を一度に測ると0.1秒ほど固まる。最初の画面の分だけすぐに測り、残りは画面の動きが終わってから少しずつ測る
let rest = [], restTimer = 0;
function fitView() {
  rest = $$('.en', view);
  clearTimeout(restTimer);
  if (!$('.long', view)) return fitSome(rest.length);
  fitSome(12);
  restTimer = setTimeout(fitRest, 600);
}
function fitSome(n = 24) {
  const part = rest.splice(0, n);
  part.forEach(el => { const card = el.closest('.long .card'); if (card) card.classList.add('set'); });
  fit(part);
}
function fitRest() {
  fitSome();
  if (rest.length) restTimer = setTimeout(fitRest, 24);
}
// 前に見ていた位置へ戻す。そこまでの高さを先に決めないと、違う文の所に戻る
function backTo(y) {
  while (rest.length && rest[0].getBoundingClientRect().top + window.scrollY < y + innerHeight) fitSome();
  window.scrollTo(0, y);
}
const MODE_OPTS = Object.entries(MODES);
const AREA_OPTS = [['all', 'すべて'], ...MODE_OPTS];
const areaSeg = () => segHTML('area', 'area', AREA_OPTS, area);
const rankLink = barLink('#/rank', '重要度の一覧', IC.ranks);
// ★の一覧は、どの画面の右上からでも開けるようにする。★0をまとめて写すまでの手間を増やさない
const rankBar = (more = '', link = rankLink) => `<div class="gbs glass${more ? '' : ' one'}">${link}${more}</div>`;

// 紫陽花の花びらのように、水色から青紫、藤色へ少しずつ移る色
const PETALS = [[165, 218, 245], [180, 196, 253], [192, 191, 254], [214, 189, 248]];
const petal = (i, n) => {
  const x = n > 1 ? i / (n - 1) * (PETALS.length - 1) : 1, k = Math.min(PETALS.length - 2, Math.floor(x));
  return `rgb(${PETALS[k].map((c, j) => Math.round(c + (PETALS[k + 1][j] - c) * (x - k)))})`;
};
function home() {
  page({ title: 'シーン', right: rankBar(barLink('#/settings', '使い方', IC.help), `<a class="gb tx" href="#/rank">${IC.ranks}重要度</a>`), html: segHTML('mode', 'mode', MODE_OPTS, mode)
    + `<div class="group" id="list">${SCENES.filter(sc => modeOf(sc) === mode).map((sc, i, all) =>
      `<a class="srow" href="#/s/${sc.id}"><span class="si" style="color:${petal(i, all.length)}">${icon(SCENE_IC[sc.id] || SCENE_IC.basic)}</span><span class="nm">${esc(sc.name)}</span><span class="ct">${sc.items.length}</span>${IC.chev}</a>`
    ).join('')}</div>` });
}

function scene(id) {
  const sc = SCENES.find(s => s.id === id);
  if (!sc) { location.hash = '#/'; return; }
  const list = ALL.filter(it => it.sc === sc);
  page({ title: sc.name, sub: `${list.length}文${sortByRank ? '・重要度順' : ''}`, back: ['#/', 'シーン'], right: rankBar(sortBtn()),
    html: (sc.note ? `<p class="note">${cut(sc.note)}</p>` : '') + SV_LEGEND + (sortByRank ? box(byRank(list)) : boxes(list)) });
}

// ---------- 検索。文、単語、文法をまとめて探す ----------
const HINTS = ['予約', 'トイレ', 'いくら', 'おすすめ', '確認', 'later'];
const FEW = 12;
let find = { from: '', scope: 'all', all: '' };
// ★0の文をまとめて写すまでの手間を、どの画面からでも同じにする
const RANK_ROW = `<div class="group more-ways"><a class="srow" href="#/rank"><span class="si">${IC.ranks}</span><span class="nm">重要度の一覧</span>${IC.chev}</a></div>`;
function searchView() {
  const word = qInput.value.trim(), q = word.toLowerCase();
  if (!q) {
    page({ title: '検索', search: true, html: `<h3 class="from">たとえば</h3><div class="group">${HINTS.map(h =>
      `<button class="srow hint" data-act="hint" data-v="${h}"><span class="si">${IC.search}</span><span class="nm">${h}</span></button>`).join('')}</div>
      ${RANK_ROW}` });
    return;
  }
  const got = findAll(q, find.scope), n = got.reduce((sum, g) => sum + g.list.length, 0);
  const wide = n || find.scope === 'all' ? 0 : findAll(q, 'all').reduce((sum, g) => sum + g.list.length, 0);
  page({ title: '検索', search: true, html: segHTML('scope', 'scope', AREA_OPTS, find.scope)
    + (n ? `<div class="gnavs"><div class="gnav">${got.map(g => `<button data-act="jump" data-id="${g.id}">${g.name}<span class="n">${g.list.length}</span></button>`).join('')}</div>${rankBar(sortBtn())}</div>` : '')
    + (n ? got.map((g, i) => {
      const few = g.list.length > FEW + 3 && find.all !== g.id + q ? g.list.slice(0, FEW) : g.list;
      return `<section id="g-${g.id}">${i ? `<h3>${g.name}</h3>` : ''}${g.html(few)}${few === g.list ? '' :
        `<button class="srow rest" data-act="all" data-v="${g.id}">残りの${g.list.length - FEW}件を見る</button>`}</section>`;
    }).join('') : `<div class="empty">${IC.search}「${esc(word)}」は<wbr>見つかりませんでした${wide
      ? `<small>「${MODES[find.scope]}」の中だけを探しました</small><button class="btn primary tap" data-act="scope" data-v="all">すべてから探す（${wide}件）</button>`
      : `<small>${/^[ぁ-んー]+$/.test(word) ? '漢字にするか、英語でも探せます' : 'ほかの言葉や、英語でも探せます'}</small>`}</div>` + RANK_ROW) });
  markSection();
}
function findAll(q, scope) {
  const has = t => t.toLowerCase().includes(q);
  const order = list => sortByRank ? byRank(list) : list;
  // 記号で探したら、その記号を先頭に出す。発音記号の ɡ は、キーボードの g と別の字
  const exact = ([sym]) => sym === q || (sym === 'ɡ' && q === 'g');
  const got = [
    { id: 's', name: '文', html: byScene, list: order((scope === 'all' ? UNIQ : ALL.filter(it => modeOf(it.sc) === scope)).filter(it => has(it.ja) || has(plain(it.en)))) },
    { id: 'w', name: '単語', html: wordRows, list: order(VOCAB.filter(g => scope === 'all' || g.group === scope).flatMap(g => g.items)
      .filter(([en, ja, , ex, exJa]) => has([en, ja, plain(ex), exJa].join(' '))).map(v => ({ en: v[0], v }))).map(x => x.v) },
    { id: 'g', name: '文法', html: termRows, list: scope === 'all' ? GRAMMAR.flatMap(sec => sec.items).filter(it => has(it.join(' ').replace(/\*\*/g, '').replace(SV_RE, '$2'))) : [] },
    { id: 'p', name: '発音記号', html: soundRows, list: scope === 'all' ? SOUNDS.flatMap(sec => q === 'ipa' || '発音記号'.includes(q) ? sec.items : sec.items.filter(([sym, , ...words]) => has([sec.name, sec.find, sym, ...words.flat()].join(' ').replace(/\*\*|[[\]]/g, '')))).sort((a, b) => exact(b) - exact(a)) : [] },
  ].filter(g => g.list.length);
  // 単語や文法の画面から来たときは、その種類を先に出す
  const first = { '#/words': 'w', '#/grammar': gramTab === 'sound' ? 'p' : 'g' }[find.from];
  return got.sort((a, b) => (b.id === first) - (a.id === first));
}

// 場面の名前は、前の文と場面が替わったところにだけ出す
const byScene = list => list.reduce((out, it, i) => {
  if (i && list[i - 1].sc === it.sc) out[out.length - 1].push(it); else out.push([it]);
  return out;
}, []).map(part => `<h4 class="from">${esc(part[0].sc.name)}</h4>${box(part)}`).join('');
let rankTab = null;
// 重要度は、どの画面からでも開ける。戻る先は開いた場所
let rankFrom = '#/', rankNext = '';
const RANK_NOTE = {
  0: '消す候補です。右上のボタンでまとめて写せます。',
  1: '最初はどの文も★1です。★1をもう一度押すと★0になります。',
};
const rankCount = n => inArea().filter(it => rankOf(it) === n).length;
// 何文を写すのかをボタンに書く。絞り込みに気づかずに、違う一覧を写すのを防ぐ
let copied = 0;
const copyBtn = () => {
  const n = rankCount(rankTab);
  return `<button class="gb glass tx${rankTab ? '' : ' pri'}" data-act="copy"${n ? '' : ' disabled'}><span>${n}文をコピー</span></button>`;
};
function rankView() {
  if (rankTab === null) {
    // ★0があるときは写しに来たとみて、前の絞り込みに関係なく全部を出す
    rankTab = UNIQ.some(it => !rankOf(it)) ? 0 : 1;
    if (!rankTab) area = 'all';
  }
  const list = inArea().filter(it => rankOf(it) === rankTab);
  page({ title: '重要度', back: [rankFrom, '前の画面'],
    right: list.length ? copyBtn() : '',
    html: areaSeg() + segHTML('rank', 'rtab', [0, 1, 2, 3, 4, 5].map(n => [n, `★${n}<small>${rankCount(n)}文</small>`]), rankTab, 'lv')
    + `<div id="list">` + (list.length && RANK_NOTE[rankTab] ? `<p class="note">${cut(RANK_NOTE[rankTab])}</p>` : '')
    + (list.length ? `<div class="${list.length > 40 ? 'long' : ''}">${byScene(list)}</div>` : `<div class="empty">${IC.star}★${rankTab}の文はありません<small>${cut(rankTab ? '文の下の★を押すと付けられます' : '★1をもう一度押すと★0になります')}</small></div>`) + `</div>` });
}
// 星を押すたびに一覧を描き直すと文が消えて位置がずれるので、その場に残して薄くするだけにする
function refreshRankView(key) {
  $$('.seg.lv button').forEach(b => { $('small', b).textContent = rankCount(Number(b.dataset.v)) + '文'; });
  if (bars['#hdR']) bar('#hdR', copyBtn());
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

const SV_KEYS = [['S', '主語'], ['V', '動詞'], ['O', '目的語'], ['C', '補語'], ['M', '修飾語']]
  .map(([r, n]) => `<span class="sv-${r}"><b>${r}</b>${n}</span>`).join('');
const SV_LEGEND = `<p class="svleg">${SV_KEYS}</p>`;
const termRows = list => `<div class="group">${list.map(([term, alias, mean, ex, exJa]) =>
  `<div class="gcard"><div class="gterm">${esc(term)}${alias ? `<span>${esc(alias)}</span>` : ''}</div>
    <div class="gmean">${cut(mean)}</div>
    <div class="gex"><span class="en">${ex.includes('{') ? svo(ex) : fmt(ex)}</span>${exJa ? `<small>${cut(exJa)}</small>` : ''}</div></div>`).join('')}</div>`;
// 帯は9つを見渡せるように短い名前にする。元の名前は見出しに出る
const GRAM_CHIP = { parts: '部品', patterns: '5文型', svoc: 'SVOC', pos: '品詞', forms: '動詞の形', modal: '助動詞', tense: '時制', diff: '似た表現', more: 'その他',
  rvowel: 'r の母音', pair: '子音の組', other: 'ほかの子音', marks: '<b>ˈ ː</b>の印' };
// 強さと長さの印は、付く場所がわかるように、うすい a を添える。1音だけの録音は無い
const isMark = s => /^[ˈˌː]$/.test(s);
const symbol = s => s.replace(/^[ˈˌ]$/, '$&<s>a</s>').replace(/^ː$/, '<s>a</s>$&');
// 説明は、読点と句点のところで先に折り返す。「え」の、のように続く所では折らない
const soundCard = ([sym, tip, ...words], on) => `<div class="sd${on ? ' on' : ''}"><div class="sh" data-say="${isMark(sym) ? plain(words[0][0]) : `[${sym}]`}">${isMark(sym) ? `<b class="sy">${symbol(sym)}</b>` : `<span class="bk"><b class="sy">${sym}</b>${PLAY}</span>`}<p class="how">${tip.match(/[^。、]+[。、]?/g).map(t => `<span>${cut(t).replace(/」(?=[ぁ-ん])/g, '」\u2060')}</span>`).join('')}</p></div><div class="ws">${words.map(([en, ipa, ja]) =>
  `<div class="gex sw" data-say="${plain(en)}"><span class="en">${lit(en)}</span><span class="ipa">/${lit(ipa)}/</span><small>${cut(ja)}</small>${PLAY}</div>`).join('')}</div></div>`;
const soundRows = list => `<div class="group">${list.map(it => soundCard(it)).join('')}</div>`;
// 記号を並べた台。押した記号の出し方が、上に出る
const soundAt = {};
// 記号と単語の枠は台に1組だけ敷き、記号を替えても消さない。字と一緒に薄くすると、枠がちらつく
const BED = `<div class="bed" aria-hidden="true"><span class="bk"></span><div class="ws">${'<div class="gex sw"><span class="en">a</span><span class="ipa">a</span><small>a</small></div>'.repeat(2)}</div></div>`;
const soundBoard = ({ id, items }) => {
  const at = soundAt[id] || 0, c = items.length === 5 ? 5 : 4;
  return `<div class="group snd"><div class="sds">${BED}${items.map((it, i) => soundCard(it, i === at)).join('')}</div>
    <div class="sks ${id}" data-id="${id}" style="--c:${c};--r:${Math.ceil(items.length / c)};--x:${at % c};--y:${Math.floor(at / c)}"><span class="th"></span>${items.map(([sym, , [en]], i) =>
      `<button class="sk${i === at ? ' on' : ''}" data-act="snd" data-say="[${sym}]" aria-pressed="${i === at}"><b class="sy">${sym}</b> <span class="en">${lit(en)}</span></button>`).join('')}</div></div>`;
};
// 説明と台が、上の帯と下のタブのあいだに入るまで、台を縮める。押した記号と説明を、一度に見られるように
function fitBoards() {
  const all = $$('.snd', view), room = $('nav').getBoundingClientRect().top - $('#hd').offsetHeight - 51;
  for (const low of [0, 1, 2]) {
    all.forEach(d => { d.dataset.low = low; });
    if (all.every(d => d.offsetHeight <= room)) return;
  }
}
const GRAM_KEY = 'gram-v1', GRAM_OPTS = [['term', '文法'], ['sound', '発音記号']], gramY = {};
let gramTab = localStorage.getItem(GRAM_KEY) || 'term';
function grammarView() {
  const sound = gramTab === 'sound', secs = sound ? SOUNDS : GRAMMAR;
  page({ title: '文法', mini: segHTML('mini', 'gram', GRAM_OPTS, gramTab, 'glass'), right: rankBar(), html: segHTML('gram', 'gram', GRAM_OPTS, gramTab) + `<div class="gnav">${secs.map(sec => `<button data-act="jump" data-id="${sec.id}" aria-label="${esc(sec.name)}">${GRAM_CHIP[sec.id] || esc(sec.name)}</button>`).join('')}</div>`
    + secs.map(sec => `<section id="g-${sec.id}"><h3>${esc(sec.name)}</h3>${sec.note ? `<p class="note">${cut(sec.note)}</p>` : ''}${sec.legend ? SV_LEGEND : ''}${(sound ? sec.id === 'marks' ? soundRows(sec.items) : soundBoard(sec) : termRows(sec.items))}</section>`).join('') });
  fitBoards();
  markSection();
}

// 帯のボタンで飛んでいるあいだは、選び直さない。途中で帯を動かすと、本体の動きがそこで止まる
let jumping = 0;
const freeJump = () => { clearTimeout(jumping); jumping = 0; };
const holdJump = ms => { clearTimeout(jumping); jumping = setTimeout(freeJump, ms); };
window.addEventListener('touchstart', freeJump, { passive: true });
function markSection() {
  const nav = $('.gnav');
  if (jumping) holdJump(160);
  if (!nav || jumping) return;
  const line = nav.getBoundingClientRect().bottom + 44;
  let cur = null;
  for (const h of $$('section[id^="g-"]', view)) {
    if (cur && h.getBoundingClientRect().top > line) break;
    cur = h.id.slice(2);
  }
  pickChip(nav, cur);
}
function pickChip(nav, id) {
  // 検索の帯には並べ替えのボタンも並ぶ。その印まで外さないよう、飛び先のある札だけを見る
  for (const b of $$('[data-id]', nav)) {
    const on = b.dataset.id === id;
    if (on && !b.classList.contains('on')) nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: nav.classList.contains('snap') || calm.matches ? 'auto' : 'smooth' });
    b.classList.toggle('on', on);
  }
}

const wordRows = list => `<div class="group">${list.map(([en, ja, ipa, ex, exJa]) =>
  `<div class="acard" data-id="${esc(en)}">${kidPic(en) && `<div class="apic">${kidPic(en)}</div>`}<div class="aw" data-say="${esc(en)}"><span class="awen">${esc(en)}</span>\u2003<span class="ipa">/${esc(ipa)}/</span><span class="awja">${cut(ja)}</span>${PLAY}</div>
    <div class="gex" data-say="${esc(ex)}"><span class="en">${fmt(ex)}</span><small>${cut(exJa)}</small>${PLAY}</div>
    <div class="foot">${rankRow({ en })}</div></div>`).join('')}</div>`;
function wordsView() {
  const kids = vocabTab === 'kids';
  const groups = VOCAB.filter(g => g.group === vocabTab);
  const sorted = items => sortByRank ? items.slice().sort((a, b) => rankOf({ en: b[0] }) - rankOf({ en: a[0] })) : items;
  const chips = groups.length < 2 ? '' : `<div class="gnav">${groups.map(g => `<button data-act="jump" data-id="${g.id}">${esc(g.name)}</button>`).join('')}</div>`;
  page({ title: '単語', right: rankBar(kids ? '' : sortBtn()), html: segHTML('vocab', 'vocab', Object.entries(VOCAB_TABS), vocabTab) + `<div id="list">`
    + (kids ? `<button class="mode tap" data-act="kidall"><span class="ic">${IC.cards}</span><span class="tx"><span class="mt">絵カード<span class="n">${KIDS.length}枚</span></span><small>${cut('絵を見せて、押すと英語が流れる')}</small></span>${GO}</button>` : '')
    + chips + groups.map(g => `<section id="g-${g.id}"><h3 class="kh">${esc(g.name)}${kids ? `<button class="pill tap" data-act="kidall" data-v="${g.id}">${IC.cards}${g.items.length}枚であそぶ</button>` : `<span class="ct">${g.items.length}語</span>`}</h3>`
      + (kids ? `<div class="kgrid">${g.items.map(([en, ja, ipa]) =>
        `<button class="ktile tap" data-act="kid" data-v="${esc(en)}">${kidPic(en)}<b>${esc(en)}</b><span class="kipa">/${esc(ipa)}/</span><small>${esc(ja)}</small></button>`).join('')}</div>` : wordRows(sorted(g.items))) + '</section>').join('') + '</div>' });
  fit($$('.ktile b,.ktile .kipa', view));
  markSection();
}

function settings() {
  const wrap = t => t[0] === '<' ? t : t.split('<br>').map(cut).join('<br>');
  const row = (k, v, sub) => `<div class="lr"><div class="lk">${k}</div><div class="lv0">${wrap(v)}${sub ? `<small>${wrap(sub)}</small>` : ''}</div></div>`;
  page({ title: '使い方', back: ['#/', 'シーン'], right: rankBar(), html: `
    <h3>音声</h3><div class="group">
    <div class="lr"><div class="lv0">録音した男性の声<small>${cut('ネットなしでも再生できます')}</small></div><button class="pill tap" data-act="vtest">${IC.tri}聞いてみる</button></div>
    ${row('日本語の声', 'VOICEVOX Nemo')}
    ${row('声が出ない', '消音スイッチと音量を確認')}</div>
    <h3>英文の見方</h3><div class="group">
    <div class="lsample en">${svo('{S|I} {V|have} {O|a **reservation**}.')}</div>
    ${row('下の線', '文の中での役割', `<span class="svk">${SV_KEYS}</span>`)}
    ${row('線なし', '主語や動詞を省いた短い言い方')}
    ${row('<b>色つきの語</b>', '強く読む単語')}
    ${row('/ / の中', '発音記号（アメリカ英語）', '「文法」の「発音記号」で、音を聞けます')}
    ${row('<span class="tag">聞かれる</span>', '相手に言われる文')}
    ${row('<span class="tag tag-w">単語</span>', '聞き取り用の単語')}</div>
    <h3>重要度</h3><div class="group">
    ${row('一覧', `<span class="ex">${cut('右上の')}${IC.ranks}${cut('で開く')}</span>`, '練習中のほかは、どの画面からでも開けます')}
    ${row('並べ替え', `<span class="ex lead">${IC.sort}${cut('を押すたびに替わる')}</span>`, '元の順と、重要度が高い順')}
    ${row('★1', '最初の状態', 'どの文も★1から始まります')}
    ${row('★0', '消す候補', '★1をもう一度押すと★0。練習と聞き流しに出ません')}
    ${row('★2〜5', '大事な文', '練習で「★3以上」などの範囲に選べます')}</div>
    <h3>★を新しいアイコンへ写す</h3><p class="note">${cut('★の記録は、アイコンごとに別です。写し終わるまで、前のアイコンは消さないでください。')}</p><div class="group">
    ${row('今の★', `<span id="starN">${rated().length}件</span>`, '★1から変えた文と単語の数')}
    ${starRow('give', '前のアイコンで', '今の★をコピーする', 'コピー', !rated().length)}
    ${starRow('take', '新しいアイコンで', 'コピーした★を入れる', '入れる')}</div>
    <h3>このアプリ</h3><div class="group">
    ${row('文の数', `${UNIQ.length}文`)}
    ${row('オフライン', '一度開けばネットなしで使えます')}
    ${row('版', '<span id="ver">―</span>')}</div>` });
  if (window.caches) caches.keys().then(keys => {
    const v = keys.filter(k => k.startsWith('tabi-eigo-')).map(k => k.slice(10)).join(' / ');
    if (v && $('#ver')) $('#ver').textContent = v;
  });
}

// ---------- ★をほかのアイコンへ写す ----------
// ホーム画面のアイコンは1つずつ別の記録を持ち、じかには渡せないので、コピーと貼り付けで写す
const OWN_KEY = 'own-v1', TOOK_KEY = 'took-v1';
const rated = () => Object.entries(ranks).filter(([k]) => byKey.has(k));
const starRow = (act, where, what, label, off) => `<div class="lr copy"><div class="lv0">${cut(where)}<small role="status">${cut(what)}</small></div><button class="pill tk tap" data-act="${act}"${off ? ' disabled' : ''}><span>${label}</span>${IC.check}</button></div>`;
// 貼られる字は何でもありうるので、このアプリの文と単語、0〜5の数だけを受け取る
function starsIn(text) {
  try {
    const { from, stars } = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    const all = Object.entries(mergeRanks(stars)), list = all.filter(([k, n]) => byKey.has(k) && [0, 2, 3, 4, 5].includes(n));
    return list.length && typeof from === 'string' ? { from, stars: Object.fromEntries(list), lost: all.length - list.length } : null;
  } catch (e) { return null; }
}
// 結果は、押した行の小さい字で伝える。続きの操作がいるときだけ、行の下に html を開く
function starShow(b, text, ok, html = '') {
  // 高さは小数まで測る。整数に丸めると、動き始めと終わりで少しはねる
  const tall = el => el.getBoundingClientRect().height, row = b.closest('.lr'), s = $('small', row), was = tall(s), old = $('.put:not(.bye)', row);
  const same = old && old.html === html, out = same ? null : old, nav = $('nav').getBoundingClientRect().top;
  s.innerHTML = cut(text);
  if (out) out.classList.add('bye');
  if (html && !same) row.insertAdjacentHTML('beforeend', `<div class="put">${html}</div>`);
  const box = html && !same ? row.lastElementChild : null, r = row.getBoundingClientRect();
  if (box) box.html = html;
  // 下のタブに隠れるときは、隠れる分だけ送る
  const over = Math.min(r.bottom - (out ? tall(out) : 0) + 12 - nav, r.top - $('#hd').offsetHeight - 8);
  if (over > 0) window.scrollBy({ top: over, behavior: calm.matches ? 'auto' : 'smooth' });
  // 送ったあと、指の下に「合わせる」が来ることがある。2度押しの2回目を、そこへ届かせない
  swapped();
  anim(s, [{ height: was + 'px', opacity: 0.35 }, { height: tall(s) + 'px', opacity: 1 }], { duration: 360 });
  const fold = (el, open) => {
    const f = [{ height: 0, opacity: 0 }, { height: tall(el) + 'px', opacity: 1 }];
    return el.animate(open ? f : f.reverse(), { duration: calm.matches ? 0 : open ? 420 : 320, easing: EASE.out });
  };
  if (box) fold(box, true);
  if (out) fold(out).onfinish = () => out.remove();
  clearTimeout(b.wait);
  b.classList.toggle('ok', !!ok);
  if (!ok) return;
  anim($('svg', b), [{ transform: 'scale(.4)' }, { transform: 'none' }], { duration: 460, easing: EASE.bounce });
  b.wait = setTimeout(() => b.classList.remove('ok'), 2200);
}
function starPut(list) {
  list.forEach(([k, n]) => { if (n === 1) delete ranks[k]; else ranks[k] = n; });
  localStorage.setItem(RANK_KEY, JSON.stringify(ranks));
  const c = $('#starN'), n = rated().length;
  $('[data-act=give]').disabled = !n;
  if (c.textContent === n + '件') return;
  c.textContent = n + '件';
  anim(c, [{ transform: 'translateY(7px)', opacity: 0.35 }, { transform: 'none', opacity: 1 }], { duration: 460 });
}
// 写した★は、相手のアイコンごとに覚えておく。次に写すとき、どちらで変えた★なのかが、これで分かる
const took = () => JSON.parse(localStorage.getItem(TOOK_KEY) || '{}');
const tookPut = (from, stars) => localStorage.setItem(TOOK_KEY, JSON.stringify({ ...took(), [from]: stars }));
// 読めない文があるうちは「写し終わり」と言わない。前のアイコンを消してよいと思わせてしまう
const starEnd = lost => lost ? `${lost}件は読み取れませんでした。前のアイコンで、もう一度コピーしてください` : '写し終わりです';
let apart = null;
function starTake(b, text) {
  if (!b.isConnected) return;
  const got = starsIn(text), box = $('.put:not(.bye) textarea', b.closest('.lr'));
  // 貼った物がちがったときは、貼り直せるように枠を残す
  const no = why => starShow(b, why, false, box ? box.parentNode.html : '');
  if (!got) { no('コピーした★がありません。前のアイコンのこの画面で、コピーしてください'); return; }
  // 自分でコピーした物に「もう入っています」と返すと、写し終わったと思って前のアイコンを消してしまう
  if (got.from === localStorage.getItem(OWN_KEY)) { no('これは、このアイコンの★です。前のアイコンでコピーしてから、新しいアイコンで入れてください'); return; }
  // 前に写したときの★とくらべて、前のアイコンで変わった文だけを入れる。★1に戻した文も、これで分かる。
  // こちらでも変えていた文は、だまって書きかえずに、合わせるかどうかを選んでもらう
  const base = took()[got.from] || {}, star = (r, k) => r[k] ?? 1, fresh = [], rest = [];
  // 読めなかった文は、前から変わっていないとみなす。★1に戻したと数えると、ここの★が消えてしまう
  const done = { ...(got.lost ? base : {}), ...got.stars };
  new Set([...Object.keys(done), ...Object.keys(base)]).forEach(k => {
    const n = star(done, k), here = star(ranks, k), was = star(base, k);
    if (!byKey.has(k) || n === here || n === was) return;
    if (here === was) { fresh.push([k, n]); return; }
    rest.push([k, n]);
    done[k] = was;
  });
  if (fresh.length) starPut(fresh);
  tookPut(got.from, done);
  apart = { from: got.from, list: rest, lost: got.lost };
  const say = [];
  if (fresh.length) say.push(`${fresh.length}件を入れました`);
  else if (!rest.length && !got.lost) say.push(`前のアイコンの${Object.keys(got.stars).length}件は、写してあります`);
  say.push(starEnd(got.lost));
  if (rest.length) say.push(`${rest.length}件は、ここで変えた★のままです`);
  starShow(b, say.join('。'), !got.lost, rest.length ? `<button class="pill tap" data-act="same"><span>${cut('前のアイコンに合わせる')}</span></button>` : '');
}
// 「ペースト」の確認を押さなかったときや、読み取れない iPhone のときは、枠に貼ってもらう
function starBox(b) {
  if (!b.isConnected) return;
  starShow(b, 'もう一度押して、ペーストを許可してください。確認が出ないときは、下の枠を長押しして貼ってください', false,
    '<textarea rows="1" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="コピーした★を貼る枠" placeholder="ここにペースト"></textarea>');
  const box = $('.put:not(.bye) textarea', b.closest('.lr'));
  let wait = 0;
  // 貼った字は、何回かに分かれて届くことがある
  box.oninput = () => {
    clearTimeout(wait);
    wait = setTimeout(() => { const text = box.value; box.value = ''; starTake(b, text); }, 80);
  };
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
  [D.top, D.next].forEach(room);
  D.last.style.visibility = D.html(D.i + 2) == null ? 'hidden' : '';
}
// 小さい画面や大きい文字で答えが入りきらないときは、文字の大きさ、波形、余白の順に場所を譲る
function room(card) {
  const mid = card && $('.pmid', card);
  if (!mid) return;
  const pens = $$('.pen', card), asks = $$('.pja:not(.s)', card), full = () => mid.scrollHeight > mid.clientHeight + 1;
  card.classList.remove('t1', 't2', 't3');
  for (const step of ['', 't1', 't2', 't3']) {
    if (step) card.classList.add(step);
    pens.forEach(oneLine);
    asks.forEach(el => { el.style.fontSize = ''; });
    fit(pens.concat(asks));
    if (!full()) break;
  }
  card.classList.toggle('free', !full());
}
// 「I」だけが1行目に残るような折れ方をするくらいなら、少し小さくして1行に収める
function oneLine(pen) {
  pen.style.cssText = 'white-space:nowrap';
  const need = pen.scrollWidth, has = pen.clientWidth, size = parseFloat(getComputedStyle(pen).fontSize);
  pen.style.cssText = need > has && has / need > 0.84 ? `font-size:${Math.floor(size * has / need * 10) / 10}px` : '';
}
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
// ガラスごしに2枚の字が重ならないよう、下のカードの字は消しておき、上に来たら出す
function ink(card, on, ms = 320) {
  const items = $$(':scope>*:not(.veil)', card), from = items[0] ? getComputedStyle(items[0]).opacity : 0;
  card.style.removeProperty('--t');
  items.forEach(el => anim(el, [{ opacity: from }, { opacity: on ? 1 : 0 }], { duration: ms, easing: 'ease-out' }));
}
function deckNext(v = 0) {
  const W = D.host.clientWidth, out = D.top;
  out.inert = true;
  follow(out, springPath(xOf(out), -W * 1.2, v, 0.46), x => topAt(x, W), () => out.remove());
  if (D.prev) { D.prev.remove(); D.prev = null; }
  D.i++;
  D.top = D.next;
  settle(D.top, 'none', 0);
  ink(D.top, true);
  D.top.classList.remove('under');
  D.top.inert = false;
  D.next = newCard(D.i + 1);
  if (D.next) {
    toUnder(D.next);
    D.host.insertBefore(D.next, D.top);
    anim(D.next, [{ transform: LAST, opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: UNDER, opacity: 1 }], { duration: 460 });
  }
  deckRest();
}
function deckPrev(v = 0) {
  const W = D.host.clientWidth, old = D.top;
  D.i--;
  // 2枚目だったカードは、束のいちばん下へ下がって消える
  if (D.next) { const c = D.next; settle(c, LAST, 0.3); c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 460, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => c.remove(), 460); }
  if (!D.prev) { D.prev = newCard(D.i); D.prev.style.transform = topAt(-W * 1.1, W); D.host.append(D.prev); }
  D.top = D.prev;
  D.prev = null;
  D.next = old;
  ink(old, false, 200);
  toUnder(old);
  settle(old, UNDER, 0.3);
  const reset = () => { if (D && D.next === old) old.innerHTML = D.html(D.i + 1) + '<span class="veil" style="opacity:.3"></span>'; room(old); };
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
    D.next.style.setProperty('--t', t);
  } else if (x > 0 && D.canPrev()) {
    if (!D.prev) { D.prev = newCard(D.i - 1); D.host.append(D.prev); }
    const t = Math.min(1, x / W);
    D.prev.style.transform = topAt(Math.min(0, x - W * 1.06), W);
    base.style.transform = `translateY(${13 * t}px) scale(${1 - 0.055 * t})`;
    $('.veil', base).style.opacity = 0.3 * t;
    base.style.setProperty('--t', 1 - t);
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
    if (Math.abs(dx) < Math.abs(dy) * 1.15) {
      drag = null;
      // 絵カードは小さい子が触るので、まちがって閉じないよう、上の帯と✕だけにする
      if (dy > 0 && !K && (D.top.classList.contains('free') || !e.target.closest('.pmid'))) pullFrom(e);
      return;
    }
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
  ink(D.top, true);
  if (D.next) { settle(D.next, UNDER, 0.3); ink(D.next, false, 200); }
  if (D.prev) {
    const p = D.prev;
    D.prev = null;
    follow(p, springPath(xOf(p), -W * 1.1, v, 0.36), x => topAt(x, W), () => p.remove());
  }
}
stage.addEventListener('pointerup', e => dropDrag(e, false));
stage.addEventListener('pointercancel', e => dropDrag(e, true));

// ---------- 練習中の画面の開け閉め ----------
// 開いている間は後ろの画面を止める（読み上げの対象からも外す）
const lock = on => { document.body.classList.toggle('lock', on); $$('#hd,#pages,nav').forEach(el => { el.inert = on; }); };
const fog = document.createElement('div'), pane = document.body.firstElementChild.cloneNode(true);
fog.className = 'fog';
fog.append(pane);
function stageOpen(bottom) {
  stage.innerHTML = `<div class="sbar"><button class="gb glass" data-act="end" aria-label="やめる">${IC.x}</button>
    <div class="sprog"><i style="--p:0"></i></div><div class="scount"></div></div><div class="deck"></div>${bottom}`;
  stage.prepend(fog);
  swapped();
  stage.hidden = false;
  stage.classList.remove('kid');
  lock(true);
  stageMove(true, 560, EASE.out);
}
function stageClose(now) {
  D = null;
  drag = null;
  pull = null;
  if (stage.hidden) return;
  lock(false);
  const end = () => { if (!P && !F && !K) { stage.hidden = true; stage.innerHTML = ''; } };
  if (now || calm.matches) { end(); return; }
  stageMove(false, 340, 'cubic-bezier(.4,0,.75,.7)', end);
}
// 上の帯やカードを下へ引いても閉じられる。引いた深さからそのまま続けて動かす
let pull = null, pulled = null;
const pullFrom = e => { pull = { id: e.pointerId, y0: e.clientY, y: 0, on: false, log: [] }; };
stage.addEventListener('pointerdown', e => {
  if (e.isPrimary && e.target.closest('.sbar') && !e.target.closest('button')) pullFrom(e);
});
stage.addEventListener('pointermove', e => {
  if (!pull || e.pointerId !== pull.id) return;
  if (!pull.on) {
    if (e.clientY - pull.y0 < 6) return;
    pull.on = dragged = true;
    pull.y0 = e.clientY;
    pressOff(true);
    [stage, pane].forEach(el => el.getAnimations().forEach(a => a.cancel()));
    // 後ろの一覧は、まだ隠れているうちに直す。離してから直すと、見えている行が下へ飛ぶ
    menuFresh();
    stage.classList.add('moving');
    try { stage.setPointerCapture(e.pointerId); } catch (err) { /* 指が離れた直後は取れないことがある */ }
  }
  pull.log.push([performance.now(), e.clientY]);
  if (pull.log.length > 6) pull.log.shift();
  const dy = e.clientY - pull.y0;
  pull.y = dy > 0 ? dy : 0;
  stage.style.transform = `translateY(${pull.y}px)`;
  pane.style.transform = `translateY(${-pull.y}px)`;
});
function dropPull(e, cancelled) {
  if (!pull || e.pointerId !== pull.id) return;
  const p = pull, a = p.log[0], b = p.log[p.log.length - 1];
  pull = null;
  if (!p.on) return;
  const v = !a || performance.now() - b[0] > 80 || b[0] === a[0] ? 0 : (b[1] - a[1]) / (b[0] - a[0]);
  stage.style.transform = pane.style.transform = '';
  pulled = p.y;
  if (!cancelled && p.y + v * 230 > innerHeight * 0.3) { closedAt = performance.now(); stageEnd(); }
  else stageMove(true, 420, EASE.out);
}
stage.addEventListener('pointerup', e => dropPull(e, false));
stage.addEventListener('pointercancel', e => dropPull(e, true));
function stageMove(open, ms, easing, done) {
  const from = pulled;
  pulled = null;
  [stage, pane].forEach(el => el.getAnimations().forEach(a => a.cancel()));
  if (calm.matches) { stage.classList.remove('moving'); if (open) fadeIn(stage); return; }
  const opt = { duration: ms, easing, fill: 'both' };
  // 引いた手を離したあとは、すでに動いているので出だしをゆっくりにしない
  if (from && !open) Object.assign(opt, { duration: 260, easing: 'cubic-bezier(.2,.6,.4,1)' });
  const low = innerHeight + 96, y = open ? [from ?? low, 0] : [from ?? 0, low];
  stage.classList.add('moving');
  // 下じきの絵は逆へ同じだけ動かし、窓が止まって見えるようにする
  const go = (el, k) => el.animate(y.map(v => ({ transform: `translateY(${v * k}px)` })), opt), s = go(pane, -1), a = go(stage, 1);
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
  say: { name: '言う練習', sub: '日本語を見て、英語を声に出す' },
  listen: { name: '聞く練習', sub: '英語を聞いて、意味を考える' },
  reply: { name: '受け答え', sub: '聞かれたことに、英語で答える' },
  flow: { name: '聞き流し', sub: '英語と日本語を流し続ける' },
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
    + SCENES.filter(sc => modeOf(sc) === m).map(sc => `<option value="${sc.id}">${esc(sc.name)}</option>`).join('')
    + `</optgroup>`;
  const rankOpts = [[1, 'すべて'], [2, '★2 以上'], [3, '★3 以上'], [4, '★4 以上'], [5, '★5 だけ']]
    .map(([n, label]) => `<option value="${n}">${label}</option>`).join('');
  const r = resumeLoad();
  menuOf = localStorage.getItem(RESUME_KEY);
  page({ title: '練習', right: rankBar(), html: (r ? `<button class="mode tap resume" data-act="resume"><span class="ic">${IC[r.mode]}</span><span class="tx"><span class="mt">つづきから<span class="n">${r.i + 1} / ${r.list.length}</span></span><small>${PMODES[r.mode].name}（${esc(r.scope)}）</small></span>${GO}</button>` : '') + `<div class="group">
      <label class="opt"><span>範囲</span><output></output>${IC.updown}<select id="pScope" aria-label="練習する範囲"><option value="all">すべてのカテゴリー</option>${Object.keys(MODES).map(group).join('')}<optgroup label="単語">${Object.entries(VOCAB_TABS).map(([k, label]) => `<option value="voc-${k}">単語：${label}</option>`).join('')}</optgroup></select></label>
      <label class="opt"><span>重要度</span><output></output>${IC.updown}<select id="pRank" aria-label="重要度">${rankOpts}</select></label></div>
    <div class="group modes">${Object.entries(PMODES).map(([k, m]) =>
      `<button class="srow" data-act="${k}"><span class="si">${IC[k]}</span><span class="nm">${m.name}<small>${cut(m.sub)}</small></span><span class="ct"></span>${IC.tri}</button>`).join('')}</div>` });
  $('#pScope').value = lastScope;
  $('#pRank').value = lastRank;
  menuSync();
}
// 練習をやめたとき。「つづきから」が変わったときだけ作り直し、★を変えただけなら数だけ直す
let menuOf = null;
function menuFresh() {
  if (P) resumeSave();
  if (here !== '#/practice') return;
  if (localStorage.getItem(RESUME_KEY) === menuOf) menuSync(); else practiceMenu();
}
function menuSync() {
  $$('.opt', view).forEach(o => { const s = $('select', o); $('output', o).textContent = s.selectedOptions[0].textContent; });
  $$('.modes .srow', view).forEach(b => {
    const n = scopeList(b.dataset.act).length;
    b.disabled = !n;
    $('.ct', b).textContent = n ? n + (lastScope.startsWith('voc-') ? '語' : '文') : 'なし';
  });
}
document.addEventListener('change', e => {
  if (e.target.id === 'pScope') lastScope = e.target.value;
  else if (e.target.id === 'pRank') lastRank = e.target.value;
  else return;
  menuSync();
});

const askedTag = it => it.t === 'q' ? `<span class="tag">${TAG.q}</span><wbr>` : '';
const jaHTML = text => text.split(/(（[^）]*）)/).filter(Boolean).map(t => t[0] === '（' ? `<small>${cut(t)}</small>` : cut(t)).join('');
function practiceCard(i) {
  const n = P.list.length;
  if (i < 0 || i > n) return null;
  if (i === n) return `<div class="done"><svg viewBox="0 0 48 48" aria-hidden="true"><circle class="c1" cx="24" cy="24" r="21" pathLength="1"/><path class="c2" d="M15 24.500l6.500 6.500L34 18" pathLength="1"/></svg><p class="t">おつかれさまでした</p><p class="d">${PMODES[P.mode].name}　${n}文</p></div>`;
  const it = P.list[i], shown = P.shown && i === P.i, m = P.mode;
  const big = `<div class="pen">${enHTML(it.en)}</div>`, ipa = `<div class="pipa">${ipaLine(it)}</div>`;
  // こどもの単語は絵で出題する。聞く練習では、答えを見るまで絵を隠す
  const pic = shown || m === 'say' ? kidPic(it.en) : '';
  let mid;
  if (!shown) mid = `<div class="pja">${m === 'say' ? jaHTML(it.ja) : m === 'listen' ? '何と言っていますか？' : 'どう答えますか？'}</div>`;
  else if (m === 'say') mid = `<div class="pja s">${jaHTML(it.ja)}</div>${big}${ipa}`;
  else if (m === 'listen') mid = `${big}${ipa}<div class="psub">${askedTag(it)}${jaCut(it.ja)}</div>`;
  else mid = `<div class="pq" data-say="${esc(it.en)}"><div class="pen">${enHTML(it.en)}</div><div class="psub">${jaCut(it.ja)}${kindTag(it.en)}</div>${PLAY}</div><div class="pans">${it.ans.map(a =>
    `<div class="pa" data-say="${esc(a.en)}"><div class="pen">${enHTML(a.en)}</div><div class="psub">${jaCut(a.ja)}${kindTag(a.en)}</div>${PLAY}</div>`).join('')}</div>`;
  const key = shown && m === 'reply' ? it.ans[0].en : it.en;
  const ctl = m === 'say' && !shown ? '' : `<div class="pctl"><div class="wf" data-w="${esc(key)}"></div><div class="pbtns">
    <button class="cb${loopOn ? ' on' : ''}" data-act="loop" aria-pressed="${loopOn}"><span class="o">${IC.loop}</span>くり返し</button>
    <button class="cb main${shown ? '' : ' soft'}" data-act="replay"><span class="o">${IC.tri}${EQ}${RING}</span><span class="cap">もう一度聞く</span></button>
    ${it.t !== 'w' ? `<button class="cb" data-act="words" aria-expanded="false"${shown ? '' : ' disabled'}><span class="o">${IC.book}</span>詳細</button>` : ''}</div></div>`;
  return `<div class="ph"><span>${PMODES[m].name}</span>${rankRow(it)}</div><div class="pmid t-${it.t}"><div class="in">${pic && `<div class="ppic">${pic}</div>`}${mid}</div></div>${ctl}`;
}
function practiceDock() {
  const el = $('.dock', stage), done = P.i >= P.list.length, was = el.dataset.st;
  const st = done ? 'done' : P.shown ? 'next' : 'show';
  el.dataset.st = st;
  if (done || !was || was === 'done') {
    el.innerHTML = done
      ? `<button class="btn tap" data-act="end">範囲を選ぶ</button><button class="btn primary tap" data-act="again">もう一度</button>`
      : `<button class="rb tap" data-act="prev" aria-label="前へ">${IC.back}</button><button class="btn tap" data-act="show"></button>`;
    if (was) { fadeIn(el, 260); swapped(); }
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
  // 受け答えでは、選んでいる文に合わせて詳細も差し替える
  const fold = P.mode === 'reply' && P.shown && was !== en && $('.fold', D.top);
  if (fold) fold.outerHTML = glossHTML(byKey.get(en));
  const wf = $('.wf', D.top);
  if (wf && wf.dataset.w !== en) { wf.dataset.w = en; drawWave(wf, en); }
  speak(en);
}
function markPractice(phase, ms) {
  if (!D || !D.top) return;
  const b = $('.cb.main', D.top), wf = $('.wf', D.top);
  if (!b) return;
  ending(b);
  b.classList.toggle('playing', phase === 'play');
  b.classList.toggle('gap', phase === 'gap');
  const cap = phase === 'gap' ? (P.shown ? 'まねして言う' : 'もう一度流れます') : phase === 'play' ? '再生中' : 'もう一度聞く';
  if ($('.cap', b).textContent !== cap) $('.cap', b).textContent = cap;
  const ring = $('.ring circle', b);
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
  const b = $('.pja', top), k = a && b ? a.f / parseFloat(getComputedStyle(b).fontSize) : 1;
  // 縮めたあとも同じ所で改行させ、1つの文字のかたまりがそのまま動いて見えるようにする
  if (a && b) b.style.width = Math.ceil(a.r.width / k) + 1 + 'px';
  room(top);
  if (a && b) {
    const r = b.getBoundingClientRect();
    anim(b, [{ transform: `translate(${a.r.x - r.x}px,${a.r.y - r.y}px) scale(${k})`, color: css.getPropertyValue('--ink') }, { transform: 'none' }], { duration: 460 });
  }
  // それでも入りきらない受け答えは、1つ目の答えが見える所まで先に送っておく
  const mid = $('.pmid', top), first = $('.pa', top);
  if (first && !top.classList.contains('free')) mid.scrollTop = first.getBoundingClientRect().bottom - mid.getBoundingClientRect().bottom + 24;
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
  else fadeIn($('.cb[data-act=words]', top), 300);
  drawWave($('.wf', top), $('.wf', top).dataset.w);
  practiceSay(P.mode === 'reply' ? it.ans[0].en : it.en);
}
function practiceGo(step, v = 0) {
  if (step > 0 ? P.i >= P.list.length : P.i <= 0) return;
  hush();
  P.i += step;
  resumeSave();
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
  return `<div class="ph"><span>${PMODES.flow.name}</span><span class="live">${EQ}</span></div>
    <div class="pmid t-${it.t}"><div class="in">${pic && `<div class="ppic">${pic}</div>`}<div class="pja s">${askedTag(it)}${jaHTML(it.ja)}</div><div class="pen">${enHTML(it.en)}</div><div class="pipa">${ipaLine(it)}</div></div></div>`;
}
const flowOpts = () => [['流す順', segHTML('forder', 'forder', Object.entries(ORDERS), flowOpt.order)], ['英語の回数', segHTML('freps', 'freps', [[1, '1回'], [2, '2回'], [3, '3回']], flowOpt.reps)]]
  .map(([name, seg]) => `<div class="fo"><span>${name}</span>${seg}</div>`).join('') + '<p>画面を消しても、ほかのアプリに切り替えても流れ続けます</p>';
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
  menuFresh();
  P = null;
  stageClose();
}

// ---------- 画面の移り変わり ----------
function render() {
  const h = location.hash || '#/';
  if (h !== '#/practice') { flowEnd(); hush(); K = null; releaseWake(); stageClose(true); stage.hidden = true; }
  const tab = tabOf(h);
  if (h.startsWith('#/s/')) scene(h.slice(4));
  else if (h === '#/rank' || h === '#/fav') rankView();
  else if (h === '#/search') searchView();
  else if (h === '#/practice') practice();
  else if (h === '#/settings') settings();
  else if (h === '#/grammar') grammarView();
  else if (h === '#/words' || h === '#/art') wordsView();
  else home();
  $$('nav [data-tab]').forEach((a, i) => {
    a.classList.toggle('on', a.dataset.tab === tab);
    if (a.dataset.tab === tab && tab !== 'search') $('.tabs').style.setProperty('--i', i);
  });
  $('.tabs').classList.toggle('none', tab === 'search');
  document.documentElement.style.setProperty('--k', { home: 0.08, practice: 0.36, grammar: 0.64, words: 0.92 }[tab] || 0.5);
}
const isRank = h => h === '#/rank' || h === '#/fav';
const tabOf = h => isRank(h) ? tabOf(rankFrom) : { '#/practice': 'practice', '#/grammar': 'grammar', '#/words': 'words', '#/art': 'words', '#/search': 'search' }[h] || 'home';
const depthOf = h => isRank(h) ? depthOf(rankFrom) + 1 : h.startsWith('#/s/') || h === '#/settings' ? 1 : 0;
let here = location.hash || '#/';
const scrolls = {}, queries = {}, last = {};
let swiped = false;
history.scrollRestoration = 'manual';
// 出ていく画面の写し。前後の画面を同時に動かすために使う
function makeGhost() {
  const g = document.createElement('div'), c = main.cloneNode(true), e = $('#edge').cloneNode(true);
  $$('[id]', c).forEach(el => el.removeAttribute('id'));
  e.removeAttribute('id');
  // 長い一覧では、見えていない文の中身を組まない。300文を組み直すと0.1秒ほど固まる
  const real = $$('.long .card', main);
  $$('.long .card', c).forEach((el, i) => {
    const r = real[i].getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) el.style.cssText = `height:${r.height}px;content-visibility:hidden`;
  });
  g.className = 'ghost';
  g.innerHTML = '<div></div>';
  g.firstChild.append(c, e);
  document.body.append(g);
  // 見出しの余白の重なり方が元の場所と変わるので、置いてから測って元の位置に合わせる
  c.style.top = main.getBoundingClientRect().top - c.getBoundingClientRect().top + 'px';
  const nav = $('.gnav', c);
  if (nav) nav.scrollLeft = $('.gnav', main).scrollLeft;
  return g;
}
// 上の帯。画面を横に送るあいだ、ガラスの台は消さずに幅だけ変え、中の絵を溶かし替える。
// 台ごと薄くしてから出すと、出入りのたびに帯が光って見える
const spot = el => el && { el, x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
const parts = el => el.matches('.gbs') ? [...el.children] : [];
function barBefore() {
  const r = spot($('#hdR').firstElementChild), t = $('#hdT');
  if (r) {
    r.color = getComputedStyle(r.el).backgroundColor;
    r.icons = new Map(parts(r.el).map(p => [p.outerHTML.replace(' dn', ''), p.offsetLeft]));
  }
  let title = null;
  if ($('#hd').classList.contains('titled') && t.textContent) { title = spot(t); title.el = t.cloneNode(true); title.el.removeAttribute('id'); }
  return { l: spot($('#hdL').firstElementChild), r, title };
}
function barLeave(host, { el, x, y, w, h }, frames, ms) {
  el.classList.add('was');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `${x === null ? 'right:0' : `left:${x}px`};top:${y}px;width:${w}px;height:${h}px`;
  host.append(el);
  el.animate(frames, { duration: ms, easing: 'ease-out', fill: 'forwards' }).onfinish = () => el.remove();
}
function barAfter({ l, r, title }) {
  const row = $('.hd-r'), back = $('#hdL').firstElementChild, now = $('#hdR').firstElementChild, t = $('#hdT');
  const out = [{ opacity: 1 }, { opacity: 0 }], into = [{ opacity: 0 }, { opacity: 1 }];
  if (l && !back) barLeave(row, l, [{ opacity: 1, transform: 'scale(1.12)' }, { opacity: 0, transform: 'scale(.7)' }], 180);
  // 出ていく画面の大きな見出しが下を通るので、抜けるころに出す
  if (!l && back) anim(back, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: 120 });
  if (title) barLeave(row, title, out, 150);
  if ($('#hd').classList.contains('titled')) anim(t, into, { duration: 260, delay: 90, easing: 'ease-out' });
  if (r && !now) barLeave(row, r, out, 160);
  if (now && !r) anim(now, into, { duration: 260 });
  if (!r || !now || r.el === now) return;
  const w = now.offsetWidth, color = getComputedStyle(now).backgroundColor;
  // 幅を動かし始めると中の位置も変わるので、先に測る
  const inner = (parts(now).length ? parts(now) : [now.firstElementChild]).map(p => [p, p.offsetLeft]);
  if (w !== r.w || color !== r.color) {
    // 残る絵は枠の左端に付けたまま、枠と一緒に動かす。別々に動かすと、端末が忙しい瞬間に枠とずれる
    now.style.overflow = 'hidden';
    now.style.justifyContent = parts(now).length && !inner.some(([p]) => r.icons.has(p.outerHTML)) ? 'flex-end' : '';
    now.animate([{ width: r.w + 'px', backgroundColor: r.color }, { width: w + 'px', backgroundColor: color }], { duration: 380, easing: EASE.out })
      .onfinish = () => { now.style.overflow = now.style.justifyContent = ''; };
  }
  const same = new Set();
  for (const [p, to] of inner) {
    const from = r.icons.get(p.outerHTML);
    if (from === undefined) { anim(p, into, { duration: 260, delay: 90, easing: 'ease-out' }); continue; }
    same.add(p.outerHTML);
    if (from !== to) anim(p, [{ transform: `translateX(${from - to}px)` }, { transform: 'none' }], { duration: 380 });
  }
  parts(r.el).forEach(p => { if (same.has(p.outerHTML.replace(' dn', ''))) p.style.visibility = 'hidden'; });
  const pri = r.el.matches('.pri');
  if (!pri && now.matches('.pri')) anim(now, into, { duration: 300, pseudoElement: '::after', easing: 'ease-out' });
  r.el.classList.remove('glass');
  barLeave(now, { ...r, x: null, y: 0 }, out, pri ? 240 : 130);
}
function route() {
  const to = location.hash || '#/', from = here;
  const tab0 = tabOf(from);
  scrolls[from] = window.scrollY;
  last[tab0] = [from, rankFrom];
  const back = history.state;
  if (isRank(to) && !isRank(from)) {
    if (!rankNext && !back) rankTab = null;
    rankFrom = rankNext || (back ? back.rank : from);
  }
  rankNext = '';
  if (!back) history.replaceState({ from, rank: rankFrom }, '');
  const step = depthOf(to) - depthOf(from), ua = swiped;
  swiped = false;
  $$('.ghost,.hd-r .was,main>.edge').forEach(g => g.remove());
  edge.style.visibility = '';
  // 横に動かすのは同じタブの中の出入りだけ。タブの切り替えは待たせず、すぐに出す
  const move = step !== 0 && tabOf(to) === tab0 && !ua && !calm.matches;
  const ghost = move ? makeGhost() : null, bar0 = move && barBefore();
  here = to;
  swapped();
  queries[from] = qInput.value;
  qInput.value = queries[to] || '';
  qx();
  render();
  backTo(step > 0 && tabOf(to) === tab0 ? 0 : scrolls[to] || 0);
  onScroll();
  const row = step < 0 && tabOf(to) === tab0 && $(`.srow[href="${CSS.escape ? from.replace(/"/g, '') : from}"]`, view);
  if (row) row.classList.add('sel');
  main.getAnimations().forEach(a => a.cancel());
  $('#hd').classList.add('snap');
  requestAnimationFrame(() => requestAnimationFrame(() => $('#hd').classList.remove('snap')));
  if (!ghost) return;
  // 窓は動かさず、ガラスの板だけを横へ送る。前後の画面は透けるので、重ねずに並べて動かす
  const x = step > 0 ? 100 : -100, opt = { duration: 520, easing: EASE.out, fill: 'both' };
  const slide = (from, to) => [{ transform: `translateX(${from}vw)` }, { transform: `translateX(${to}vw)` }];
  // 動いているあいだ本体は1枚の重なりになり、上に貼り付く検索欄や帯が、窓の絵の下に隠れてしまう。
  // そのあいだだけ、窓の写しを本体の中に置く。写しの絵は逆へ同じだけ動かし、止まって見えるようにする
  const cover = edge.cloneNode(true);
  cover.removeAttribute('id');
  cover.style.top = -main.getBoundingClientRect().top + 'px';
  main.append(cover);
  edge.style.visibility = 'hidden';
  $('.sky', cover).animate(slide(-x, 0), opt);
  $('.sky', ghost).animate(slide(0, x), opt);
  const a = main.animate(slide(x, 0), opt), b = ghost.firstChild.animate(slide(0, -x), opt);
  b.onfinish = () => ghost.remove();
  a.onfinish = () => { a.cancel(); edge.style.visibility = ''; cover.remove(); };
  barAfter(bar0);
}
// どの画面から来たかを履歴に残しておき、戻るときは履歴も1つ戻す。
// 進めてしまうと、画面の端からなぞって戻ったときに、いま閉じた画面がまた出る
function goBack(to) {
  if (history.state && history.state.from === to) history.back(); else location.hash = to;
}
$('#hdL').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a) { e.preventDefault(); goBack(a.getAttribute('href')); }
});
// iPhone の画面端スワイプで戻ったときは Safari が動きを付けるので、二重に動かさない
window.addEventListener('popstate', e => { swiped = !!e.hasUAVisualTransition; });
window.addEventListener('hashchange', () => { if ((location.hash || '#/') !== here) route(); });
const edge = $('#edge');
function onScroll() {
  const hd = $('#hd');
  // 見出し（文法では切り替え）が上の端に溶けきったら、小さいものに替える
  const mini = hd.classList.contains('sw');
  hd.classList.toggle('titled', (mini ? $('.seg', view) : $('#title')).getBoundingClientRect().bottom < hd.offsetHeight - (mini ? -4 : main.classList.contains('root') ? 36 : 8));
  edge.style.setProperty('--o', Math.max(0, Math.min(1, window.scrollY / 40)));
  const nav = $('.gnav');
  edge.classList.toggle('tall', !!nav && nav.getBoundingClientRect().top < hd.offsetHeight);
  markSection();
}
window.addEventListener('scroll', onScroll, { passive: true });

function qx() { $('#qx').classList.toggle('on', !!qInput.value); }
// 変換の途中（「よやく」→「予約」）で「見つかりませんでした」を出さない。前の結果を残し、変換が決まるか手が止まったら出す
let noneTimer = 0;
const findNow = () => { clearTimeout(noneTimer); noneTimer = 0; if (here === '#/search') searchView(); };
qInput.addEventListener('input', e => {
  const q = qInput.value.trim().toLowerCase();
  qx();
  find.all = '';
  clearTimeout(noneTimer);
  if (e.isComposing && q && !findAll(q, find.scope).length) noneTimer = setTimeout(findNow, 900);
  else findNow();
});
qInput.addEventListener('compositionend', () => { if (noneTimer) findNow(); });
// 結果をなぞり始めたら、キーボードをどかして見える所を広くする
view.addEventListener('touchmove', () => { if (document.activeElement === qInput) qInput.blur(); }, { passive: true });
qInput.addEventListener('keydown', e => { if (e.key === 'Enter') qInput.blur(); });
$('#qx').addEventListener('click', () => { qInput.value = ''; qInput.dispatchEvent(new Event('input')); qInput.focus(); });
$('nav').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || !e.isTrusted) return;
  const root = a.getAttribute('href'), tab = a.dataset.tab;
  if (root === here) { e.preventDefault(); window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); }
  // ほかのタブから来たときは、そのタブで最後に見ていた画面に戻す。同じタブをもう一度押すと、いちばん上の一覧に戻る
  else if (tab !== tabOf(here) && last[tab]) {
    const [seen, from] = last[tab];
    e.preventDefault();
    rankNext = from;
    location.hash = seen === here ? from : seen;
  }
});

// 並べ替え。ガラスは透けるので、行をすべらせると、すれ違う字が重なったり、板のふちをまたいだりして読めなくなる。
// 先に字を消して、板のすき間をつめ、消えているあいだに並べ直してから字を出す
let sorting = 0;
const inSight = () => $$('.card,.acard,.gcard,.from,.rest,h3:not(.kh)', view).filter(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
function resort(fn) {
  const at = here;
  clearTimeout(sorting);
  if (calm.matches) return fn();
  inSight().forEach(el => el.animate({ opacity: 0 }, { duration: 120, easing: 'ease-in', fill: 'forwards' }));
  gather();
  sorting = setTimeout(() => {
    if (here !== at) return;
    fn();
    gather(true);
    inSight().forEach((el, i) => anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: i * 24, easing: 'ease-out' }));
  }, 130);
}
// シーンの板は、重要度順では1枚、元の順では何枚かに分かれる。離れた板どうしがくっつくようにつなげ、戻すとき（open）は1枚から離す
function gather(open) {
  const panes = here.startsWith('#/s/') ? $$('.box', view) : [], n = panes.length;
  if (n < 2) return;
  const r = panes.map(el => el.getBoundingClientRect()), gap = parseFloat(getComputedStyle(panes[0]).marginBottom), top = r.findIndex(b => b.bottom > 0);
  panes.forEach((el, i) => {
    const y = (top - i) * gap, a = i ? 0 : 26, b = i < n - 1 ? 0 : 26;
    if (r[i].bottom + y < 0 || r[i].top + y > innerHeight) return;
    const tight = { transform: `translateY(${y}px)`, borderRadius: `${a}px ${a}px ${b}px ${b}px` }, loose = { transform: 'none', borderRadius: '26px' };
    el.animate(open ? [tight, loose] : [tight], open ? { duration: 440, easing: EASE.out, fill: 'backwards' } : { duration: 130, easing: 'ease-in', fill: 'forwards' });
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
    holdJump(300);
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - $('#hd').offsetHeight - nav.offsetHeight - 20, behavior: calm.matches ? 'auto' : 'smooth' });
  },
  // iPhone は押した流れの中で直接 focus しないとキーボードを出さないので、画面の切り替えを待たずにここで行う
  find() {
    if (here !== '#/search') {
      // 検索から開いた重要度の一覧で押したときは、さっきの検索に戻る
      if (tabOf(here) !== 'search') {
        find.from = here;
        find.scope = 'all';
        queries['#/search'] = '';
      }
      history.pushState(null, '', '#/search');
      route();
    }
    window.scrollTo(0, 0);
    qInput.focus({ preventScroll: true });
  },
  unfind() { goBack(find.from || '#/'); },
  hint(b) { qInput.value = b.dataset.v; qInput.dispatchEvent(new Event('input')); },
  scope(b) { if (b.dataset.v !== find.scope) { find.scope = b.dataset.v; searchView(); } },
  all(b) { find.all = b.dataset.v + qInput.value.trim().toLowerCase(); searchView(); },
  sort(b) {
    const on = sortByRank = !sortByRank;
    localStorage.setItem(SORT_KEY, on ? '1' : '0');
    // ボタンの色は、一覧が並び直るのを待たずに替える
    if (b.closest('#hdR')) bar('#hdR', rankBar(sortBtn())); else b.outerHTML = sortBtn();
    const hop = t => {
      const el = on && $('[data-act=sort] svg'), a = el && anim(el, [{ transform: 'scale(.6)' }, { transform: 'none' }], { duration: 460, easing: EASE.bounce });
      if (a) a.currentTime = t;
    };
    b = $('[data-act=sort]');
    hop(0);
    tip(b, on ? '重要度が高い順' : '元の順');
    resort(() => { render(); if (!b.isConnected) hop(130); });
  },
  mode(b) {
    if (b.dataset.v === mode) return;
    mode = b.dataset.v;
    localStorage.setItem(MODE_KEY, mode);
    lastScope = null;
    home();
  },
  area(b) {
    if (b.dataset.v === area) return;
    area = b.dataset.v;
    localStorage.setItem(AREA_KEY, area);
    render();
  },
  rtab(b) {
    if (Number(b.dataset.v) === rankTab) return;
    rankTab = Number(b.dataset.v);
    rankView();
  },
  vocab(b) {
    if (b.dataset.v === vocabTab) return;
    vocabTab = b.dataset.v;
    localStorage.setItem(VOCAB_KEY, vocabTab);
    wordsView();
  },
  gram(b) {
    if (b.dataset.v === gramTab) return;
    const high = b.closest('#hd');
    gramY[gramTab] = window.scrollY;
    gramTab = b.dataset.v;
    localStorage.setItem(GRAM_KEY, gramTab);
    grammarView();
    if (!high) return;
    // 上の帯で替えたときは、帯を動かさずに中身だけを替える。前に読んでいた所があれば、そこに戻す
    backTo(Math.max(gramY[gramTab] || 0, $('.seg', view).getBoundingClientRect().bottom + window.scrollY + 20 - high.offsetHeight));
    onScroll();
  },
  snd(b) {
    const keys = b.parentNode, all = $$('.sk', keys), i = all.indexOf(b), c = Number(keys.style.getPropertyValue('--c'));
    soundAt[keys.dataset.id] = i;
    keys.style.setProperty('--x', i % c);
    keys.style.setProperty('--y', Math.floor(i / c));
    all.forEach((k, n) => { k.classList.toggle('on', n === i); k.setAttribute('aria-pressed', n === i); });
    const tips = keys.previousElementSibling, next = $$('.sh', tips)[i];
    // 鳴っている途中で替えたら、棒のまま引きつぐ。▶ から始めると、2コマだけ ▶ に戻って見える
    if ($('.on>.playing', tips)) { next.classList.add('playing'); next.offsetWidth; }
    $$('.sd', tips).forEach((d, n) => d.classList.toggle('on', n === i));
    // 説明が上の帯に隠れているときは、見える所まで送る
    const up = $('.gnav').getBoundingClientRect().bottom + 20 - tips.getBoundingClientRect().top;
    if (up > 4) window.scrollBy({ top: -up, behavior: calm.matches ? 'auto' : 'smooth' });
    speak(b.dataset.say);
  },
  copy(b) {
    const n = rankTab;
    const lines = inArea().filter(it => rankOf(it) === n).map(it => `${plain(it.en)}（${it.ja}）`);
    const say = (ic, text) => {
      const w = b.offsetWidth;
      b.innerHTML = `${ic}<span>${text}</span>`;
      anim(b.firstElementChild, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: EASE.bounce });
      anim(b, [{ width: w + 'px' }, { width: b.offsetWidth + 'px' }], { duration: 320 });
    };
    copyText(`★${n}\n` + lines.join('\n'))
      .then(() => say(IC.check, 'コピー済み'))
      .catch(() => say(IC.x, '失敗'))
      .then(() => {
        clearTimeout(copied);
        copied = setTimeout(() => { if (b.isConnected) say('', `${lines.length}文をコピー`); }, 2200);
      });
  },
  vtest() { speak('Nice to **talk** to you.'); },
  give(b) {
    const list = rated();
    let own = localStorage.getItem(OWN_KEY);
    if (!own) localStorage.setItem(OWN_KEY, own = Math.random().toString(36).slice(2, 10));
    copyText(`英語カンペの★ ${list.length}件\n${JSON.stringify({ from: own, stars: Object.fromEntries(list) })}`).then(
      () => starShow(b, `${list.length}件をコピーしました。ホーム画面にもどって、新しいアイコンを開いてください`, true),
      () => starShow(b, 'コピーできませんでした。もう一度押してください'));
  },
  take(b) {
    const clip = navigator.clipboard;
    (clip && clip.readText ? clip.readText() : Promise.reject()).then(text => starTake(b, text), () => starBox(b));
  },
  same() {
    const { from, list, lost } = apart;
    // 合わせた★も「写した★」として覚える。覚えないと、このあと★1に直しても、次に入れたとき元に戻る
    tookPut(from, { ...took()[from], ...Object.fromEntries(list) });
    starPut(list);
    starShow($('[data-act=take]'), `${list.length}件を前のアイコンに合わせました。${starEnd(lost)}`, !lost);
  },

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
