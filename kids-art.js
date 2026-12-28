// こども用の単語帳の絵。すべてこのアプリのために描いたもの（外の素材は使っていない）
// 200×200 の枠に、線の色と太さは app.js の kidArt がまとめて付ける。n は線なし、w は白い線の光
const KID_ART = {
  // たべもの
  "rice ball": `<path fill="#fffdf7" d="M100 26c13 0 21 8 28 20l47 80c13 23 0 46-26 46H51c-26 0-39-23-26-46l47-80c7-12 15-20 28-20z"/>
    <path d="M62 92l7 5M96 58l-2 8M121 84l7-4M138 116l6 5M52 128l-3 8M108 96l6 4" stroke="#d8cfbd" stroke-width="4"/>
    <path fill="#34413a" d="M66 120h68v52H66z"/><path d="M76 132v28M88 132v14" stroke="#5b6b61" stroke-width="3"/>`,
  "apple": `<path fill="#e9493f" d="M100 64c-14-18-60-16-67 28-7 44 25 84 50 82 9-1 11-5 17-5s8 4 17 5c25 2 57-38 50-82-7-44-53-46-67-28z"/>
    <path d="M99 66c-2-16 3-28 11-38" stroke="#7a4a2b" stroke-width="7"/><path fill="#7dbb55" d="M107 48c10-20 36-22 48-13-7 18-30 25-48 13z"/>
    <path d="M52 94c3-13 11-20 21-22" stroke="#ffa79c" stroke-width="8"/>`,
  "banana": `<path fill="#f6c232" d="M66 36c-26 44-26 104 26 140 9 6 19-2 14-12-24-46-24-86-22-126z"/>
    <path fill="#ffdc4f" d="M66 30c4 60 34 96 98 104 13 2 17 16 5 22C104 180 44 130 56 32z"/><path d="M62 44c4 54 40 96 98 106" stroke="#e0a81f" stroke-width="4"/>
    <path fill="#7a5a33" d="M55 14h18l14 26c-10 7-28 7-37 0z"/><path fill="#7a5a33" class="n" d="M164 136c10 2 14 12 6 18l-8 2c-6-4-6-16 2-20z"/>`,
  "strawberry": `<path fill="#ee4a55" d="M100 180c-44-24-72-68-64-102 6-24 36-28 64-14 28-14 58-10 64 14 8 34-20 78-64 102z"/>
    <path fill="#74b856" d="M50 56c18 2 28-4 36-18 4 8 8 8 14-14 6 22 10 22 14 14 8 14 18 20 36 18-10 18-28 22-50 18-22 4-40 0-50-18z"/>
    <g class="n" fill="#ffe08a"><ellipse cx="66" cy="96" rx="3.5" ry="5"/><ellipse cx="100" cy="98" rx="3.5" ry="5"/><ellipse cx="134" cy="96" rx="3.5" ry="5"/><ellipse cx="82" cy="122" rx="3.5" ry="5"/><ellipse cx="118" cy="122" rx="3.5" ry="5"/><ellipse cx="100" cy="148" rx="3.5" ry="5"/></g>`,
  "watermelon": `<path fill="#4d9f50" d="M12 62h176c0 50-38 92-88 92S12 112 12 62z"/><path class="n" fill="#e9f4cd" d="M28 64h144c0 40-31 74-72 74S28 104 28 64z"/>
    <path class="n" fill="#f1545b" d="M37 64h126c0 35-27 64-63 64S37 99 37 64z"/><path d="M12 62h176"/>
    <g class="n" fill="#3b2a24"><ellipse cx="66" cy="82" rx="4" ry="6"/><ellipse cx="100" cy="80" rx="4" ry="6"/><ellipse cx="134" cy="82" rx="4" ry="6"/><ellipse cx="83" cy="104" rx="4" ry="6"/><ellipse cx="117" cy="104" rx="4" ry="6"/></g>`,
  "bread": `<path fill="#d8924a" d="M44 78c-24-10-20-46 14-46h84c34 0 38 36 14 46v82c0 8-5 12-12 12H56c-7 0-12-4-12-12z"/>
    <path class="n" fill="#fff0cb" d="M57 71c-20-6-16-26 4-26h78c20 0 24 20 4 26v80c0 5-3 8-8 8H65c-5 0-8-3-8-8z"/>
    <path d="M78 84v6M112 70v6M122 112v6M86 126v6M106 142v5" stroke="#e8cf9b" stroke-width="5"/>`,
  "egg": `<path fill="#f5d6b3" d="M66 26c30 0 52 46 52 80 0 30-22 48-52 48s-52-18-52-48c0-34 22-80 52-80z"/><path d="M36 78c4-14 10-24 18-31" stroke="#fff0dc" stroke-width="8"/>
    <path fill="#fffefa" d="M134 76c26 0 50 34 50 62 0 26-20 42-50 42s-50-16-50-42c0-28 24-62 50-62z"/><circle cx="134" cy="136" r="26" fill="#ffb62f"/><path d="M120 130c2-6 7-10 13-10" stroke="#ffe3a0" stroke-width="6"/>`,
  "milk": `<path fill="#fff" d="M34 74h70v102H34z"/><path fill="#dbe8f4" d="M104 74l28-14v102l-28 14z"/><path fill="#fff" d="M34 74l14-34h66l-10 34z"/><path fill="#c9dcee" d="M104 74l10-34 18 20z"/><path fill="#5fa9e2" d="M48 22h66v18H48z"/>
    <path class="n" fill="#5fa9e2" d="M36.5 118c12-12 22 8 34 0s20-8 31 0v56h-65z"/>
    <path fill="#eef6fc" d="M118 104h58l-7 74h-44z"/><path class="n" fill="#fff" d="M123 124h48l-5 51h-38z"/><path d="M121 122h52" stroke="#c9d6e2" stroke-width="4"/>`,

  "ice cream": `<path fill="#e3a85c" d="M66 104l34 82 34-82z"/><path d="M78 110l34 48M100 108l17 27M122 110l-34 48M100 108l-17 27" stroke="#b97b35" stroke-width="4"/><path d="M66 104l34 82 34-82z"/>
    <path fill="#fffdf6" d="M54 104c-10-14 2-28 16-28h60c14 0 26 14 16 28-6 9-86 9-92 0z"/><path fill="#fffdf6" d="M66 78c-9-13 2-26 14-26h40c12 0 23 13 14 26-6 8-62 8-68 0z"/><path fill="#fffdf6" d="M78 54c-6-20 20-22 20-42 18 8 34 26 24 42-6 7-38 7-44 0z"/>
    <path d="M70 92c10 4 22 5 34 4M82 68c7 3 15 3 23 2" stroke="#e2d5bd" stroke-width="5"/>`,

  // どうぶつ
  "dog": `<path fill="#e09a4f" d="M46 84l-6-50c-1-8 6-10 11-6l36 30zM154 84l6-50c1-8-6-10-11-6l-36 30z"/><path class="n" fill="#f9d9b0" d="M53 66l-3-25 19 16zM147 66l3-25-19 16z"/>
    <clipPath id="kaDog"><path d="M100 46c50 0 74 34 74 68 0 40-34 62-74 62s-74-22-74-62c0-34 24-68 74-68z"/></clipPath><path fill="#e6a257" d="M100 46c50 0 74 34 74 68 0 40-34 62-74 62s-74-22-74-62c0-34 24-68 74-68z"/>
    <path class="n" clip-path="url(#kaDog)" fill="#fff7e8" d="M20 130c10-26 46-16 62-26 11-7 25-7 36 0 16 10 52 0 62 26v50H20z"/><path d="M100 46c50 0 74 34 74 68 0 40-34 62-74 62s-74-22-74-62c0-34 24-68 74-68z"/>
    <g class="n"><ellipse cx="70" cy="80" rx="9" ry="6" fill="#fff7e8"/><ellipse cx="130" cy="80" rx="9" ry="6" fill="#fff7e8"/><ellipse cx="68" cy="104" rx="6.5" ry="8" fill="#3b2a24"/><ellipse cx="132" cy="104" rx="6.5" ry="8" fill="#3b2a24"/><circle cx="66" cy="101" r="2.2" fill="#fff"/><circle cx="130" cy="101" r="2.2" fill="#fff"/><ellipse cx="100" cy="122" rx="11" ry="8" fill="#3b2a24"/><circle cx="48" cy="130" r="10" fill="#f7b0a4"/><circle cx="152" cy="130" r="10" fill="#f7b0a4"/></g>
    <path d="M100 130v6M82 136c2 12 18 12 18 0 0 12 16 12 18 0"/><path fill="#ef7f7d" stroke-width="4" d="M92 146h16v6c0 11-16 11-16 0z"/>`,
  "cat": `<clipPath id="kaCat"><path d="M100 54c48 0 74 28 74 62 0 38-34 58-74 58s-74-20-74-58c0-34 26-62 74-62z"/></clipPath><path fill="#eda04c" d="M38 90l-4-52c0-8 7-11 12-6l40 34z"/><path fill="#5a4a42" d="M162 90l4-52c0-8-7-11-12-6l-40 34z"/><path class="n" fill="#f9c3ba" d="M47 66l-2-19 17 14zM153 66l2-19-17 14z"/>
    <path fill="#fffaf0" d="M100 54c48 0 74 28 74 62 0 38-34 58-74 58s-74-20-74-58c0-34 26-62 74-62z"/><g class="n" clip-path="url(#kaCat)"><circle cx="50" cy="66" r="37" fill="#eda04c"/><circle cx="150" cy="66" r="37" fill="#5a4a42"/></g><path d="M100 54c48 0 74 28 74 62 0 38-34 58-74 58s-74-20-74-58c0-34 26-62 74-62z"/>
    <g class="n"><ellipse cx="68" cy="116" rx="6.5" ry="9" fill="#3b2a24"/><ellipse cx="132" cy="116" rx="6.5" ry="9" fill="#3b2a24"/><circle cx="66" cy="112" r="2.5" fill="#fff"/><circle cx="130" cy="112" r="2.5" fill="#fff"/><path fill="#ef8f8a" d="M92 128h16l-8 9z"/><circle cx="50" cy="138" r="9" fill="#f9bdb2"/><circle cx="150" cy="138" r="9" fill="#f9bdb2"/></g>
    <path d="M82 142c2 11 18 11 18-1 0 12 16 12 18 1"/><path d="M12 116l22 4M12 140l22-3M188 116l-22 4M188 140l-22-3" stroke-width="4"/>`,
  "rabbit": `<path fill="#fffdfa" d="M80 88C54 58 50 18 66 12s32 26 30 70zM120 88c26-30 30-70 14-76s-32 26-30 70z"/><path class="n" fill="#f9bcc0" d="M80 74C66 54 63 28 70 25s17 20 18 46zM120 74c14-20 17-46 10-49s-17 20-18 46z"/>
    <path fill="#fffdfa" d="M100 74c46 0 68 24 68 54 0 34-30 52-68 52s-68-18-68-52c0-30 22-54 68-54z"/>
    <g class="n"><ellipse cx="72" cy="124" rx="6.5" ry="9" fill="#d2404a"/><ellipse cx="128" cy="124" rx="6.5" ry="9" fill="#d2404a"/><circle cx="70" cy="120" r="2.5" fill="#fff"/><circle cx="126" cy="120" r="2.5" fill="#fff"/><path fill="#ef8f94" d="M93 134h14l-7 8z"/><circle cx="54" cy="144" r="10" fill="#fbc5c4"/><circle cx="146" cy="144" r="10" fill="#fbc5c4"/></g>
    <path d="M100 142v5M86 148c2 9 14 9 14-1 0 10 12 10 14 1"/>`,
  "panda": `<circle cx="46" cy="52" r="24" fill="#3d3a3d"/><circle cx="154" cy="52" r="24" fill="#3d3a3d"/>
    <path fill="#fffefa" d="M100 38c52 0 78 32 78 72 0 42-34 66-78 66s-78-24-78-66c0-40 26-72 78-72z"/>
    <g class="n"><path fill="#3d3a3d" d="M74 82c14 6 14 26 2 36-10 9-28 8-32-4-5-15 12-40 30-32zM126 82c-14 6-14 26-2 36 10 9 28 8 32-4 5-15-12-40-30-32z"/><circle cx="68" cy="101" r="7" fill="#fff"/><circle cx="132" cy="101" r="7" fill="#fff"/><circle cx="69" cy="102" r="4.5" fill="#201c1e"/><circle cx="131" cy="102" r="4.5" fill="#201c1e"/><ellipse cx="100" cy="126" rx="10" ry="7" fill="#3d3a3d"/><circle cx="46" cy="136" r="9" fill="#f9c0b8"/><circle cx="154" cy="136" r="9" fill="#f9c0b8"/></g>
    <path d="M100 133v5M84 139c2 11 16 11 16-1 0 12 14 12 16 1"/>`,
  "elephant": `<path fill="#9fb4c8" d="M60 66C30 44 8 66 14 100c5 28 28 42 50 30zM140 66c30-22 52 0 46 34-5 28-28 42-50 30z"/><path class="n" fill="#f3c3c6" d="M54 78c-18-10-30 4-27 24 3 16 16 24 28 18zM146 78c18-10 30 4 27 24-3 16-16 24-28 18z"/>
    <path fill="#b3c6d8" d="M100 34c36 0 54 26 54 56 0 32-24 50-54 50s-54-18-54-50c0-30 18-56 54-56z"/>
    <path fill="#fffdf4" d="M76 126c-3 14-10 20-19 21-1-11 2-20 8-27zM124 126c3 14 10 20 19 21 1-11-2-20-8-27z"/><path d="M100 116v50" stroke-width="40"/><path d="M100 108v58" stroke="#b3c6d8" stroke-width="30"/>
    <path d="M91 128h18M91 142h18M91 156h18" stroke="#8ea4b8" stroke-width="4"/>
    <g class="n"><circle cx="76" cy="88" r="6.5" fill="#3b2a24"/><circle cx="124" cy="88" r="6.5" fill="#3b2a24"/><circle cx="74" cy="86" r="2.2" fill="#fff"/><circle cx="122" cy="86" r="2.2" fill="#fff"/><circle cx="62" cy="106" r="8" fill="#f3b9bd"/><circle cx="138" cy="106" r="8" fill="#f3b9bd"/></g>`,
  "lion": `<g fill="#cf7d33"><circle cx="100.0" cy="36.0" r="21"/><circle cx="130.7" cy="43.6" r="21"/><circle cx="154.3" cy="64.5" r="21"/><circle cx="165.5" cy="94.0" r="21"/><circle cx="161.7" cy="125.4" r="21"/><circle cx="143.8" cy="151.4" r="21"/><circle cx="115.8" cy="166.1" r="21"/><circle cx="84.2" cy="166.1" r="21"/><circle cx="56.2" cy="151.4" r="21"/><circle cx="38.3" cy="125.4" r="21"/><circle cx="34.5" cy="94.0" r="21"/><circle cx="45.7" cy="64.5" r="21"/><circle cx="69.3" cy="43.6" r="21"/></g><circle class="n" cx="100" cy="102" r="68" fill="#cf7d33"/>
    <circle cx="52" cy="62" r="17" fill="#f6c45c"/><circle cx="148" cy="62" r="17" fill="#f6c45c"/>
    <path fill="#fbd069" d="M100 46c40 0 60 26 60 56s-26 54-60 54-60-24-60-54 20-56 60-56z"/>
    <g class="n"><ellipse cx="100" cy="130" rx="32" ry="22" fill="#fff3d2"/><circle cx="74" cy="98" r="6.5" fill="#3b2a24"/><circle cx="126" cy="98" r="6.5" fill="#3b2a24"/><circle cx="72" cy="96" r="2.2" fill="#fff"/><circle cx="124" cy="96" r="2.2" fill="#fff"/><path fill="#6b3f26" d="M88 112h24c0 8-8 13-12 13s-12-5-12-13z"/><circle cx="56" cy="118" r="9" fill="#f6a486"/><circle cx="144" cy="118" r="9" fill="#f6a486"/></g>
    <path d="M100 125v6M84 132c2 11 16 11 16-1 0 12 14 12 16 1"/>`,
  "penguin": `<path fill="#f3a035" d="M66 172c-14 0-20 12-8 14h32v-14zM134 172c14 0 20 12 8 14h-32v-14z"/>
    <path fill="#3f5575" d="M50 96c-22 12-34 40-28 54 4 8 14 2 28-14zM150 96c22 12 34 40 28 54-4 8-14 2-28-14z"/>
    <path fill="#4a6388" d="M100 14c36 0 50 26 52 56 2 26 10 40 10 64 0 32-28 46-62 46s-62-14-62-46c0-24 8-38 10-64 2-30 16-56 52-56z"/>
    <path class="n" fill="#fffdf7" d="M100 60c10-14 40-10 38 16-1 14 10 32 10 56 0 28-22 42-48 42s-48-14-48-42c0-24 11-42 10-56-2-26 28-30 38-16z"/>
    <g class="n"><circle cx="80" cy="72" r="6.5" fill="#2c2526"/><circle cx="120" cy="72" r="6.5" fill="#2c2526"/><circle cx="78" cy="70" r="2.2" fill="#fff"/><circle cx="118" cy="70" r="2.2" fill="#fff"/><circle cx="68" cy="90" r="7" fill="#f9c0b8"/><circle cx="132" cy="90" r="7" fill="#f9c0b8"/></g>
    <path fill="#f7a83b" stroke-width="4" d="M86 84c8-6 20-6 28 0-4 10-9 14-14 14s-10-4-14-14z"/>`,
  "frog": `<path fill="#74bb58" d="M40 120c-28 6-34 40-14 54h40zM160 120c28 6 34 40 14 54h-40z"/>
    <path fill="#8bcf68" d="M100 96c38 0 58 24 58 50 0 22-24 34-58 34s-58-12-58-34c0-26 20-50 58-50z"/><path class="n" fill="#eef8d6" d="M100 124c24 0 36 12 36 26 0 16-16 25-36 25s-36-9-36-25c0-14 12-26 36-26z"/>
    <path fill="#8bcf68" d="M100 48c50 0 78 18 78 42s-32 42-78 42-78-18-78-42 28-42 78-42z"/><circle cx="58" cy="48" r="26" fill="#8bcf68"/><circle cx="142" cy="48" r="26" fill="#8bcf68"/><ellipse class="n" cx="100" cy="90" rx="75" ry="36" fill="#8bcf68"/>
    <circle cx="58" cy="46" r="15" fill="#fff" stroke-width="4"/><circle cx="142" cy="46" r="15" fill="#fff" stroke-width="4"/><g class="n"><circle cx="60" cy="47" r="8" fill="#2c2526"/><circle cx="140" cy="47" r="8" fill="#2c2526"/><circle cx="57" cy="44" r="2.5" fill="#fff"/><circle cx="137" cy="44" r="2.5" fill="#fff"/><circle cx="42" cy="98" r="9" fill="#f7b3a4"/><circle cx="158" cy="98" r="9" fill="#f7b3a4"/></g>
    <path d="M58 92c16 22 68 22 84 0"/><path d="M92 76v1M108 76v1"/><path d="M70 174c-4-9-2-18 6-24M130 174c4-9 2-18-6-24"/>`,

  "bear": `<circle cx="50" cy="52" r="24" fill="#a8733f"/><circle cx="150" cy="52" r="24" fill="#a8733f"/><circle class="n" cx="50" cy="53" r="12" fill="#e0b286"/><circle class="n" cx="150" cy="53" r="12" fill="#e0b286"/>
    <path fill="#b57f49" d="M100 38c52 0 76 32 76 70 0 42-34 66-76 66s-76-24-76-66c0-38 24-70 76-70z"/><ellipse class="n" cx="100" cy="132" rx="35" ry="27" fill="#f6e2c4"/>
    <g class="n"><circle cx="68" cy="98" r="7" fill="#3b2a24"/><circle cx="132" cy="98" r="7" fill="#3b2a24"/><circle cx="66" cy="96" r="2.4" fill="#fff"/><circle cx="130" cy="96" r="2.4" fill="#fff"/><ellipse cx="100" cy="118" rx="12" ry="8.5" fill="#3b2a24"/><circle cx="48" cy="126" r="10" fill="#ee9f86"/><circle cx="152" cy="126" r="10" fill="#ee9f86"/></g>
    <path d="M100 127v7M84 136c2 11 16 11 16-1 0 12 14 12 16 1"/>`,

  // のりもの
  "car": `<path fill="#4c9bd9" d="M20 116c0-12 8-18 20-20l14-32c5-11 12-16 24-16h48c12 0 20 5 26 15l18 31c14 3 20 10 20 24v20c0 6-4 10-10 10H30c-6 0-10-4-10-10z"/>
    <path fill="#dff1fb" d="M62 92l10-23c2-5 5-7 10-7h12v30zM106 62h18c6 0 10 2 13 7l13 23h-44z"/><path d="M100 96v46M112 108h10"/>
    <path fill="#ffe27a" stroke-width="4" d="M176 104c8 2 12 7 12 16h-10c-6 0-8-10-2-16z"/><path fill="#f0625a" stroke-width="4" d="M21 108h9v14h-10z"/>
    <circle cx="58" cy="146" r="20" fill="#4b4644"/><circle cx="58" cy="146" r="8" fill="#e8e4dc" class="n"/><circle cx="146" cy="146" r="20" fill="#4b4644"/><circle cx="146" cy="146" r="8" fill="#e8e4dc" class="n"/>`,
  "bus": `<g transform="matrix(-1 0 0 1 200 0)"><path fill="#f7efdc" d="M14 56c0-10 6-16 16-16h142c10 0 15 6 16 16l2 86c0 6-4 10-10 10H24c-6 0-10-4-10-10z"/><path class="n" fill="#54a868" d="M16.5 112h171l.6 30c0 5-3 7.5-7 7.5H24c-5 0-7.5-3-7.5-7.5z"/><path class="n" fill="#f0a23c" d="M16.5 104h171v9h-171z"/>
    <path fill="#cfe9f7" d="M26 56h28v36H26zM62 56h28v36H62zM98 56h28v36H98z"/><path fill="#cfe9f7" d="M136 56h22v90h-22zM168 56h17l1 40h-18z"/><path d="M147 58v88" stroke-width="4"/>
    <path fill="#ffe27a" class="n" d="M178 122h9v10h-9z"/><circle cx="52" cy="152" r="18" fill="#4b4644"/><circle cx="52" cy="152" r="7" fill="#e8e4dc" class="n"/><circle cx="118" cy="152" r="18" fill="#4b4644"/><circle cx="118" cy="152" r="7" fill="#e8e4dc" class="n"/></g>`,
  "train": `<path d="M60 184l14-22M140 184l-14-22M48 184h104" stroke="#8b8078" stroke-width="7"/><path d="M80 22h40M90 22l10 14 10-14"/>
    <path fill="#dfe4e8" d="M34 62c0-18 12-28 30-28h72c18 0 30 10 30 28v88c0 9-6 14-14 14H48c-8 0-14-5-14-14z"/><path class="n" fill="#79bd4a" d="M36.5 116h127v24h-127z"/>
    <path fill="#3e4a56" d="M46 64c0-8 5-13 13-13h82c8 0 13 5 13 13v42H46z"/><path fill="#cfe9f7" stroke-width="4" d="M54 70h38v30H54zM108 70h38v30h-38z"/><path class="n" fill="#ffd25a" d="M76 55h48v9H76z"/>
    <circle cx="56" cy="152" r="6" fill="#fff6c9" stroke-width="4"/><circle cx="144" cy="152" r="6" fill="#fff6c9" stroke-width="4"/><path d="M86 152h28" stroke-width="7"/><path d="M36 116h128M36 140h128" stroke-width="3" stroke="#5f9a36"/>`,
  "bullet train": `<path d="M8 164h184" stroke="#8b8078" stroke-width="7"/><path d="M24 164v8M60 164v8M96 164v8M132 164v8M168 164v8" stroke="#8b8078" stroke-width="6"/><path d="M18 146v12h36v-12M96 146v12h44v-12" fill="#6a6f76"/>
    <clipPath id="kaShin"><path d="M18 56h78c42 0 76 34 96 66 8 12 2 24-12 24H18c-6 0-10-4-10-10V66c0-6 4-10 10-10z"/></clipPath><path fill="#fdfdfb" d="M18 56h78c42 0 76 34 96 66 8 12 2 24-12 24H18c-6 0-10-4-10-10V66c0-6 4-10 10-10z"/>
    <g class="n" clip-path="url(#kaShin)" fill="#2f6fc1"><path d="M0 108h200v14H0zM0 128h200v4H0z"/></g><path d="M18 56h78c42 0 76 34 96 66 8 12 2 24-12 24H18c-6 0-10-4-10-10V66c0-6 4-10 10-10z"/>
    <path fill="#3e4a56" stroke-width="4" d="M110 68c18 4 32 14 43 28h-31c-10 0-14-4-14-12z"/><g fill="#bfe0f3" stroke-width="4"><path d="M18 74h15v18H18zM41 74h15v18H41zM64 74h15v18H64zM86 74h12v18H86z"/></g><path fill="#ffe27a" stroke-width="4" d="M168 111l14 10h-18z"/>`,
  "airplane": `<path fill="#e4ecf3" d="M108 84l-44-54h22l66 50z"/><clipPath id="kaAir"><path d="M24 76l-8-38h18l26 36 82-2c26 0 48 14 48 28s-22 26-48 26l-88 2c-20 0-30-22-30-52z"/></clipPath><path fill="#fdfdfb" d="M24 76l-8-38h18l26 36 82-2c26 0 48 14 48 28s-22 26-48 26l-88 2c-20 0-30-22-30-52z"/>
    <path class="n" clip-path="url(#kaAir)" fill="#3f7fcb" d="M0 20h70v55H0zM0 110h200v30H0z"/><path d="M24 76l-8-38h18l26 36 82-2c26 0 48 14 48 28s-22 26-48 26l-88 2c-20 0-30-22-30-52z"/>
    <path fill="#c9d8e6" d="M96 116l-34 58h24l64-60z"/><path fill="#3e4a56" stroke-width="4" d="M158 84c9 2 17 6 22 11h-18z"/>
    <g fill="#8fc6e8" class="n"><circle cx="78" cy="94" r="5.5"/><circle cx="98" cy="94" r="5.5"/><circle cx="118" cy="94" r="5.5"/><circle cx="138" cy="94" r="5.5"/></g>`,
  "fire truck": `<path fill="#c9ced3" d="M20 44l106-14 2 12-106 14z"/><path d="M40 43l2 10M62 40l2 10M84 37l2 10M106 34l2 10" stroke-width="4"/>
    <path fill="#e5453b" d="M12 66h112v82H20c-5 0-8-3-8-8z"/><path fill="#e5453b" d="M124 56h40c8 0 12 3 15 10l10 28c2 5 3 8 3 14v32c0 5-3 8-8 8h-60z"/>
    <path fill="#d2ecf8" d="M136 68h26c4 0 6 2 7 5l7 23h-40z"/><path fill="#f2f0ea" stroke-width="4" d="M24 78h26v30H24zM58 78h26v30H58zM92 78h22v30H92z"/><circle cx="71" cy="93" r="8" fill="#f0b63c" stroke-width="4"/><path d="M30 86h14M30 94h14M98 88h10" stroke-width="3"/>
    <path class="n" fill="#fff" d="M14.5 118h175v8h-175z"/><path d="M124 68v80"/><path d="M36 56v10M108 44v22" stroke-width="7"/><path fill="#ff8a80" stroke-width="4" d="M136 56v-8c0-6 18-6 18 0v8z"/><path fill="#ffe27a" class="n" d="M181 130h9v9h-9z"/>
    <circle cx="50" cy="150" r="20" fill="#4b4644"/><circle cx="50" cy="150" r="8" fill="#e8e4dc" class="n"/><circle cx="152" cy="150" r="20" fill="#4b4644"/><circle cx="152" cy="150" r="8" fill="#e8e4dc" class="n"/>`,
  "police car": `<path fill="#e5453b" stroke-width="4" d="M74 50l4-14h44l4 14z"/><path d="M100 36v14" stroke-width="4"/>
    <path fill="#fdfdfb" d="M14 114c0-10 8-16 20-18l20-30c7-10 14-14 26-14h42c12 0 20 4 28 13l24 29c14 3 20 9 20 22v22c0 6-4 10-10 10H24c-6 0-10-4-10-10z"/>
    <path class="n" fill="#35343a" d="M16.5 116h175v22c0 5-3 7.5-7.5 7.5H24c-5 0-7.5-3-7.5-7.5z"/><path fill="#cfe9f7" d="M62 92l12-18c3-5 7-7 12-7h8v25zM106 67h14c7 0 12 2 16 7l15 18h-45z"/>
    <path d="M100 96v20"/><path d="M100 118v24M110 124h12" stroke="#8b8a90" stroke-width="4"/><path fill="#ffe27a" stroke-width="4" d="M178 102c8 2 12 6 13 13h-11c-6 0-8-8-2-13z"/>
    <circle cx="54" cy="148" r="19" fill="#4b4644"/><circle cx="54" cy="148" r="8" fill="#e8e4dc" class="n"/><circle cx="150" cy="148" r="19" fill="#4b4644"/><circle cx="150" cy="148" r="8" fill="#e8e4dc" class="n"/>`,
  "ambulance": `<path fill="#e5453b" stroke-width="4" d="M118 38l5-14h34l5 14zM22 38v-9h26v9z"/>
    <path fill="#fdfdfb" d="M10 50c0-8 5-12 12-12h132c9 0 14 3 18 11l16 37c3 7 4 12 4 20v32c0 6-4 10-10 10H20c-6 0-10-4-10-10z"/><path class="n" fill="#e5453b" d="M12.5 104h177v14h-177z"/>
    <path fill="#cfe9f7" d="M126 54h26c5 0 8 2 10 6l13 32h-49zM24 54h38v30H24zM70 54h38v30H70z"/><path d="M116 46v100" stroke-width="4"/><path d="M128 126h10M102 126h8" stroke-width="4"/>
    <path fill="#ffe27a" class="n" d="M180 124h9v10h-9z"/><circle cx="48" cy="150" r="19" fill="#4b4644"/><circle cx="48" cy="150" r="8" fill="#e8e4dc" class="n"/><circle cx="152" cy="150" r="19" fill="#4b4644"/><circle cx="152" cy="150" r="8" fill="#e8e4dc" class="n"/>`,

  "bicycle": `<g stroke-width="7"><circle cx="46" cy="136" r="34"/><circle cx="154" cy="136" r="34"/></g><path d="M46 136L22 112M46 136l24-24M46 136v34M154 136l-24-24M154 136l24-24M154 136v34" stroke="#b9aea2" stroke-width="3"/>
    <path d="M46 136h44L72 76M90 136l46-46M76 90h60M130 62l24 74" stroke-width="13"/><path d="M46 136h44L72 76M90 136l46-46M76 90h60M130 62l24 74" stroke="#e5534a" stroke-width="5.5"/>
    <path fill="#4b4644" d="M52 66h36c5 0 5 10-2 10H60c-6 0-12-6-8-10z"/><path d="M130 62c-3-12-16-12-24-10" stroke-width="7"/>
    <path fill="#f4ead6" d="M138 56h44l-7 34h-30z"/><path d="M152 57l2 32M168 57l-2 32M140 72h38" stroke-width="3"/><circle cx="90" cy="136" r="10" fill="#e8e4dc"/><path d="M90 136l12 18M96 156h14" stroke-width="6"/>`,

  // そと
  "sun": `<g fill="#ffa43a" stroke-width="4"><path d="M88 40l12-30 12 30zM88 160l12 30 12-30zM40 88L10 100l30 12zM160 88l30 12-30 12zM49 66L36 36l30 13zM151 66l13-30-30 13zM49 134l-13 30 30-13zM151 134l13 30-30-13z"/></g>
    <circle cx="100" cy="100" r="54" fill="#f2563f"/><path d="M80 92c2-7 10-7 12 0M108 92c2-7 10-7 12 0"/><path d="M84 112c6 14 26 14 32 0"/><g class="n" fill="#ffab96"><circle cx="70" cy="110" r="8"/><circle cx="130" cy="110" r="8"/></g>`,
  "moon": `<circle cx="100" cy="100" r="88" fill="#34436f"/><path fill="#ffdc62" d="M124 36c-50-8-86 26-82 70 4 42 48 68 92 46-34 0-56-22-56-54 0-28 18-52 46-62z"/>
    <path d="M58 100c3 5 9 5 12 0M61 125c4 4 9 4 12 1" stroke-width="4"/><g class="n" fill="#fff3b8"><path d="M140 68l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM158 112l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><circle cx="118" cy="110" r="4"/><circle cx="150" cy="46" r="3.5"/></g>`,
  "star": `<path fill="#ffd64a" d="M92 24c4-8 12-8 16 0l18 38 42 6c9 1 12 10 5 16l-30 29 7 42c2 9-6 15-14 10l-36-20-36 20c-8 5-16-1-14-10l7-42-30-29c-7-6-4-15 5-16l42-6z"/>
    <g class="n"><ellipse cx="82" cy="98" rx="5.5" ry="7.5" fill="#3b2a24"/><ellipse cx="118" cy="98" rx="5.5" ry="7.5" fill="#3b2a24"/><circle cx="68" cy="112" r="8" fill="#ffac7d"/><circle cx="132" cy="112" r="8" fill="#ffac7d"/></g><path d="M90 114c4 8 16 8 20 0"/>`,
  "rain": `<path fill="#b9c6d3" d="M54 112c-24 0-38-14-38-32s14-30 32-30c4-20 22-32 44-32 22 0 38 12 44 30 26-4 48 10 48 32 0 20-16 32-36 32z"/><path d="M52 70c6-6 14-8 22-6" stroke="#e9eff4" stroke-width="7"/>
    <g fill="#5aaee8" stroke-width="4"><path d="M50 128c8 14 11 18 11 25a11 11 0 0 1-22 0c0-7 3-11 11-25zM100 128c8 14 11 18 11 25a11 11 0 0 1-22 0c0-7 3-11 11-25zM150 128c8 14 11 18 11 25a11 11 0 0 1-22 0c0-7 3-11 11-25zM75 156c6 10 8 13 8 18a8 8 0 0 1-16 0c0-5 2-8 8-18zM125 156c6 10 8 13 8 18a8 8 0 0 1-16 0c0-5 2-8 8-18z"/></g>`,
  "snowman": `<path d="M44 126L16 100M20 112l-12-2M156 126l28-26M180 112l12-2" stroke="#8a5f3c" stroke-width="7"/><circle cx="100" cy="134" r="50" fill="#fdfeff"/><path fill="#e5453b" d="M66 34l8-24h52l8 24z"/><path d="M62 34h76" stroke-width="8"/>
    <circle cx="100" cy="68" r="38" fill="#fdfeff"/><g class="n" fill="#3b2a24"><circle cx="86" cy="64" r="5.5"/><circle cx="114" cy="64" r="5.5"/><circle cx="100" cy="162" r="5.5"/></g><path d="M88 80c5 8 19 8 24 0"/>
    <path fill="#56a86a" d="M64 94c22 14 50 14 72 0l6 14c-10 6-18 9-26 10l6 28-20 4-4-31c-14 0-28-4-40-11z"/><path d="M106 138l13-3" stroke-width="4"/>
    <g class="n" fill="#f9c0b8"><circle cx="76" cy="78" r="6"/><circle cx="124" cy="78" r="6"/></g>`,
  "rainbow": `<g class="n" fill="none" stroke-linecap="butt" stroke-width="10.5" style="stroke-width:10.5"><path style="stroke:#ee5a52" d="M19 146a81 81 0 0 1 162 0"/><path style="stroke:#f79a3e" d="M29 146a71 71 0 0 1 142 0"/><path style="stroke:#ffd84a" d="M39 146a61 61 0 0 1 122 0"/><path style="stroke:#7cc15a" d="M49 146a51 51 0 0 1 102 0"/><path style="stroke:#58b1e8" d="M59 146a41 41 0 0 1 82 0"/><path style="stroke:#4c74c9" d="M69 146a31 31 0 0 1 62 0"/><path style="stroke:#9a6cc4" d="M79 146a21 21 0 0 1 42 0"/></g>
    <path d="M13.5 146a86.5 86.5 0 0 1 173 0M84 146a16 16 0 0 1 32 0"/>
    <path fill="#fff" d="M30 170c-14 0-22-8-22-18s9-17 20-16c4-12 26-14 32-1 13-3 24 5 24 17s-9 18-20 18zM136 170c-11 0-20-6-20-18s11-20 24-17c6-13 28-11 32 1 11-1 20 6 20 16s-8 18-22 18z"/>`,
  "flower": `<path d="M100 96v90" stroke="#4d9a4c" stroke-width="9"/><path fill="#74b856" d="M98 178c-34 4-54-12-58-40 30 0 54 14 58 40zM102 178c34 4 54-12 58-40-30 0-54 14-58 40z"/>
    <g fill="#f58ca6"><ellipse cx="100" cy="42" rx="22" ry="26" transform="rotate(0 100 72)"/><ellipse cx="100" cy="42" rx="22" ry="26" transform="rotate(72 100 72)"/><ellipse cx="100" cy="42" rx="22" ry="26" transform="rotate(144 100 72)"/><ellipse cx="100" cy="42" rx="22" ry="26" transform="rotate(216 100 72)"/><ellipse cx="100" cy="42" rx="22" ry="26" transform="rotate(288 100 72)"/></g><circle class="n" cx="100" cy="72" r="33" fill="#f58ca6"/><circle cx="100" cy="72" r="18" fill="#ffd64a"/>
    <path d="M94 70v1M106 70v1M95 78c3 3 7 3 10 0" stroke-width="4"/>`,
  "mountain": `<path fill="#fff" stroke-width="4" d="M14 96c-8 0-11-9-4-13 1-8 11-10 15-5 6-8 20-4 20 5 9 0 11 13 1 13zM152 74c-8 0-11-9-4-13 1-8 11-10 15-5 6-8 20-4 20 5 9 0 11 13 1 13z"/>
    <path fill="#5b8fcb" d="M8 168c34-22 56-70 74-122 2-6 6-8 11-6 5 3 9 3 14 0 5-2 9 0 11 6 18 52 40 100 74 122 2 4 0 6-4 6H12c-4 0-6-2-4-6z"/>
    <path fill="#fff" d="M61 98c8-17 15-34 21-52 2-6 6-8 11-6 5 3 9 3 14 0 5-2 9 0 11 6 6 18 13 35 21 52-6 6-10 2-15-6-5 14-12 16-18 0-4 18-14 18-18 0-6 16-13 14-18 0-4 8-5 10-9 6z"/>`,

  "tree": `<path fill="#a9713f" d="M80 186c9-20 10-42 5-66h30c-5 24-4 46 5 66z"/><path d="M98 140v24" stroke="#7d5029" stroke-width="4"/>
    <path fill="#6fb457" d="M100 14c26 0 42 15 45 34 24 3 38 22 34 44-4 21-24 32-46 29-10 13-56 13-66 0-22 3-42-8-46-29-4-22 10-41 34-44 3-19 19-34 45-34z"/><path class="n" fill="#8fce72" d="M74 34c12-12 34-12 44-2-16 2-30 10-38 22-10-2-14-12-6-20zM36 74c6-10 18-12 26-8-10 6-16 14-18 24-8-2-12-10-8-16z"/>
    <path d="M112 74c8 6 18 6 26 0M60 96c8 6 18 6 26 0" stroke="#4f8f3e" stroke-width="5"/>`,

  // みのまわり
  "umbrella": `<path d="M100 26V14M100 92v72c0 18-28 18-28 0" stroke-width="7"/><path fill="#ffcf45" d="M14 100C16 56 52 26 100 26s84 30 86 74c-10-12-24-12-34 0-8-14-24-14-30 0-8-12-36-12-44 0-6-14-22-14-30 0-10-12-24-12-34 0z"/>
    <path d="M78 100c-2-32 6-58 22-74 16 16 24 42 22 74"/><path d="M36 78c4-14 14-26 28-34" stroke="#fff0b8" stroke-width="7"/>`,
  "hat": `<path d="M56 118c4 26 22 40 44 40s40-14 44-40" stroke="#c4b096" stroke-width="3.5"/><path fill="#ffd43f" d="M44 112c0-50 22-82 56-82s56 32 56 82z"/>
    <path fill="#ffd43f" d="M10 122c6-20 40-28 90-28s84 8 90 28c2 9-8 14-18 10-20-8-44-12-72-12s-52 4-72 12c-10 4-20-1-18-10z"/><path fill="#3b63b0" d="M46 94c18-5 36-6 54-6s36 1 54 6l1 14c-18-5-36-7-55-7s-37 2-55 7z" stroke-width="4"/>
    <path d="M66 66c4-12 10-19 18-23" stroke="#fff0a8" stroke-width="7"/>`,
  "shoes": `<g transform="translate(50 -6)"><path fill="#fdfdfb" d="M18 58h44c6 0 9 3 10 9 3 14 14 20 32 24 16 3 20 10 20 20H18z"/><path fill="#ee5a52" d="M18 58h26c-2 16-8 28-26 34z"/><path class="n" fill="#ee5a52" d="M96 92c17 1 25 7 26 17H90c0-7 2-12 6-17z"/><path fill="#8f96a0" d="M14 108h112v10c0 4-3 6-6 6H20c-4 0-6-2-6-6z"/><path d="M58 76l14-7M66 86l12-9" stroke-width="4"/></g>
    <g transform="translate(10 50)"><path fill="#fdfdfb" d="M18 58h44c6 0 9 3 10 9 3 14 14 20 32 24 16 3 20 10 20 20H18z"/><path fill="#ee5a52" d="M18 58h26c-2 16-8 28-26 34z"/><path class="n" fill="#ee5a52" d="M96 92c17 1 25 7 26 17H90c0-7 2-12 6-17z"/><path fill="#8f96a0" d="M14 108h112v10c0 4-3 6-6 6H20c-4 0-6-2-6-6z"/><path d="M58 76l14-7M66 86l12-9" stroke-width="4"/></g>`,
  "school bag": `<path d="M78 34c0-18 44-18 44 0" stroke-width="8"/><path fill="#b9302f" d="M30 92c-12 2-16 10-16 22v40c0 8 6 12 16 12zM170 92c12 2 16 10 16 22v40c0 8-6 12-16 12z"/>
    <path fill="#d53a37" d="M30 74c0-28 20-42 70-42s70 14 70 42v96c0 7-4 10-10 10H40c-6 0-10-3-10-10z"/><path fill="#e5504a" d="M30 74c0-28 20-42 70-42s70 14 70 42v62c0 6-4 10-10 10H40c-6 0-10-4-10-10z"/>
    <path d="M42 76c0-20 16-31 58-31s58 11 58 31v52c0 4-2 6-6 6H48c-4 0-6-2-6-6z" stroke="#ffb3a8" stroke-width="3" stroke-dasharray="7 7"/>
    <path fill="#b9302f" stroke-width="4" d="M88 124h24v34H88z"/><circle cx="100" cy="150" r="7" fill="#f3c63f" stroke-width="4"/><path d="M52 60c8-6 20-9 32-10" stroke="#ff9d92" stroke-width="6"/>`,
  "book": `<path fill="#3f7fcb" d="M10 48h84c4 0 6 3 6 6 0-3 2-6 6-6h84v114h-78c-6 0-10 2-12 8-2-6-6-8-12-8H10z"/><path fill="#fffdf6" d="M22 36c30-6 60-4 78 12 18-16 48-18 78-12v110c-30-6-60-4-78 12-18-16-48-18-78-12z"/><path d="M100 48v108"/>
    <g class="n"><circle cx="60" cy="74" r="15" fill="#f2563f"/><path fill="#8bcf68" d="M34 122c10-18 22-18 30-4 6-9 14-9 22 6v6c-16-6-34-9-52-6z"/></g><path d="M118 72c12-5 28-7 44-6M118 90c12-5 28-7 44-6M118 108c12-5 28-7 44-6M118 126c9-4 18-6 28-6" stroke="#b9a995" stroke-width="5"/>`,
  "ball": `<clipPath id="kaBall"><circle cx="100" cy="100" r="80"/></clipPath><circle cx="100" cy="100" r="80" fill="#fffdf7"/><g class="n" clip-path="url(#kaBall)"><path fill="#4c9bd9" d="M98 50C104 40 108 30 110 18L118 0 196 0 200 60L174 70C156 56 128 52 98 50z"/><path fill="#ffd043" d="M98 50C134 62 162 90 177 122L200 140 190 200 130 200L122 178C102 142 94 96 98 50z"/><path fill="#ee5a52" d="M98 50C66 62 40 84 24 116L0 130 0 20 30 20L46 40C68 36 84 40 98 50z"/><path stroke="#5a4334" d="M98 50C66 62 40 84 24 116M98 50C94 96 102 142 122 178M98 50C134 62 162 90 177 122M98 50C104 40 108 30 110 18M98 50C84 40 68 36 46 40M98 50C128 52 156 56 174 70"/></g><circle cx="98" cy="50" r="13" fill="#fffdf7"/><circle cx="100" cy="100" r="80"/><path d="M50 148c10 10 22 16 36 18" stroke="#e9dfcb" stroke-width="7"/>`,
  "mailbox": `<path fill="#a8323a" d="M84 144h32v40H84z"/><path fill="#8b8078" d="M64 178h72v10H64z"/><path fill="#e5453b" d="M40 40c0-14 8-22 22-22h76c14 0 22 8 22 22v98c0 6-4 10-10 10H50c-6 0-10-4-10-10z"/>
    <path fill="#c43a34" stroke-width="4" d="M34 36c4-14 14-20 28-20h76c14 0 24 6 28 20z"/><path fill="#33292a" stroke-width="4" d="M56 54h88v14H56z"/><path fill="#fffdf7" stroke-width="4" d="M66 82h68v52H66z"/>
    <path d="M82 94h36M82 106h36M100 106v20" stroke="#e5453b" stroke-width="7"/>`,
  "clock": `<circle cx="100" cy="100" r="84" fill="#4c9bd9"/><circle cx="100" cy="100" r="66" fill="#fffdf7"/>
    <g class="n" fill="#4a3a30" font-family="-apple-system,sans-serif" font-weight="700" font-size="23" text-anchor="middle"><text x="100" y="59">12</text><text x="152" y="108">3</text><text x="100" y="158">6</text><text x="48" y="108">9</text></g>
    <path d="M100 100V67" stroke-width="6"/><path d="M100 100h22" stroke-width="8"/><circle cx="100" cy="100" r="6" fill="#e5453b" class="n"/>`,
  "house": `<path fill="#fdf2da" d="M38 86h124v92H38z"/><path fill="#d9534a" d="M16 92c-4 0-6-4-3-7l78-62c6-5 12-5 18 0l78 62c3 3 1 7-3 7z"/><path d="M52 74h96M76 54h48" stroke="#f08d80" stroke-width="5"/>
    <path fill="#a9713f" d="M84 178v-46c0-5 3-8 8-8h16c5 0 8 3 8 8v46z"/><circle class="n" cx="107" cy="153" r="3.5" fill="#ffe08a"/><path fill="#cfe9f7" stroke-width="4" d="M48 112h26v26H48zM126 112h26v26h-26z"/><path d="M61 112v26M48 125h26M139 112v26M126 125h26" stroke-width="3"/><path d="M26 178h148"/>`,
};
