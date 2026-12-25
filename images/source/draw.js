// Draws every picture in ../  (hand-drawn look, via rough.js).
//   npm install roughjs @fontsource/patrick-hand playwright
//   node draw.js            all pictures
//   node draw.js 05-queue   just one
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const mods = process.env.NODE_MODULES_DIR || path.join(process.cwd(), 'node_modules');
const rough = fs.readFileSync(path.join(mods, 'roughjs/bundled/rough.js'), 'utf8');
const font = fs.readFileSync(path.join(mods, '@fontsource/patrick-hand/files/patrick-hand-latin-400-normal.woff2')).toString('base64');

function kit() {
  const INK = '#2b2b33', BLUE = '#8ecae6', ORANGE = '#ffb870', TEAL = '#8fd6c4', RED = '#f28b82',
    YEL = '#ffe08a', GREEN = '#a8d99c', GREY = '#d9d6cf', WHITE = '#fffefa', PURP = '#c9b6e4', SKIN = '#e0ac7e';
  Object.assign(window, { INK, BLUE, ORANGE, TEAL, RED, YEL, GREEN, GREY, WHITE, PURP, SKIN });
  let svg, rc, seed;
  const NS = 'http://www.w3.org/2000/svg';
  window.start = (w, h) => {
    document.body.innerHTML = '';
    svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', w); svg.setAttribute('height', h); svg.id = 'pic';
    svg.style.background = '#fdf8ec';
    document.body.appendChild(svg); rc = window.rough.svg(svg); seed = 1;
  };
  const o = (fill, x = {}) => ({ stroke: INK, strokeWidth: 2.2, roughness: 1.1, bowing: 1, seed: ++seed, fill, fillStyle: 'solid', ...x });
  window.B = (x, y, w, h, f, x2) => svg.appendChild(rc.rectangle(x, y, w, h, o(f, x2)));
  window.O = (x, y, d, f, x2) => svg.appendChild(rc.circle(x, y, d, o(f, x2)));
  window.E = (x, y, w, h, f, x2) => svg.appendChild(rc.ellipse(x, y, w, h, o(f, x2)));
  window.L = (x1, y1, x2, y2, x3) => svg.appendChild(rc.line(x1, y1, x2, y2, o(undefined, x3)));
  window.P = (d, f, x2) => svg.appendChild(rc.path(d, o(f, x2)));
  window.T = (s, x, y, size = 26, c = {}) => String(s).split('\n').forEach((t, i) => {
    const e = document.createElementNS(NS, 'text');
    e.setAttribute('x', x); e.setAttribute('y', y + i * size * 1.15);
    e.setAttribute('font-size', size); e.setAttribute('text-anchor', c.a || 'middle');
    e.setAttribute('fill', c.c || INK); e.setAttribute('font-family', 'Hand');
    if (c.b) { e.setAttribute('stroke', c.c || INK); e.setAttribute('stroke-width', .8); }
    e.textContent = t; svg.appendChild(e);
  });
  window.arrow = (x1, y1, x2, y2, c = INK, w = 3) => {
    const a = Math.atan2(y2 - y1, x2 - x1), k = 15;
    L(x1, y1, x2, y2, { stroke: c, strokeWidth: w });
    for (const d of [-.45, .45]) L(x2, y2, x2 - k * Math.cos(a + d), y2 - k * Math.sin(a + d), { stroke: c, strokeWidth: w });
  };
  window.bubble = (x, y, w, h, s, tx, ty, size = 27, f = WHITE) => {
    if (ty > y && ty < y + h) { // tail out of the side
      const right = tx > x + w, ex = right ? x + w : x, my = y + h / 2;
      B(x, y, w, h, f); P(`M ${ex} ${my - 12} L ${tx} ${ty} L ${ex} ${my + 12}`, f);
      L(ex, my - 9, ex, my + 9, { stroke: f, strokeWidth: 5, roughness: 0 });
      const n = s.split('\n').length; return T(s, x + w / 2, my - (n - 1) * size * .575 + size * .33, size);
    }
    const bx = Math.max(x + 25, Math.min(x + w - 55, tx - 15));
    const below = ty > y + h, ey = below ? y + h : y;
    B(x, y, w, h, f);
    P(`M ${bx} ${ey} L ${tx} ${ty} L ${bx + 30} ${ey}`, f);
    L(bx + 3, ey, bx + 27, ey, { stroke: f, strokeWidth: 5, roughness: 0 });
    const n = s.split('\n').length;
    T(s, x + w / 2, y + h / 2 - (n - 1) * size * .575 + size * .33, size);
  };
  // mood: ok happy sad shock sleepy angry
  const face = (x, y, r, mood) => {
    const e = r * .36, k = { roughness: .4, strokeWidth: Math.max(1.6, r * .075) };
    if (mood === 'sleepy') { L(x - e - r * .13, y, x - e + r * .13, y, k); L(x + e - r * .13, y, x + e + r * .13, y, k); }
    else for (const s of [-1, 1]) O(x + s * e, y - r * .05, mood === 'shock' ? r * .28 : r * .17, mood === 'shock' ? WHITE : INK, k);
    const m = y + r * .42;
    if (mood === 'happy') P(`M ${x - e} ${m - r * .08} Q ${x} ${m + r * .35} ${x + e} ${m - r * .08}`, undefined, k);
    else if (mood === 'sad') P(`M ${x - e} ${m + r * .15} Q ${x} ${m - r * .22} ${x + e} ${m + r * .15}`, undefined, k);
    else if (mood === 'shock') E(x, m + r * .06, r * .3, r * .36, INK, k);
    else L(x - e * .8, m, x + e * .8, m, k);
    if (mood === 'angry') { L(x - e - r * .15, y - r * .42, x - e + r * .2, y - r * .25, k); L(x + e + r * .15, y - r * .42, x + e - r * .2, y - r * .25, k); }
  };
  window.person = (x, y, r, shirt, mood = 'ok', opt = {}) => {
    const s = opt.skin || SKIN, hair = opt.hair || '#3a2c28', h = opt.h || r * 3;
    if (opt.long) P(`M ${x - r * 1.05} ${y + r * 1.25} Q ${x - r * 1.5} ${y - r * 1.4} ${x} ${y - r * 1.25} Q ${x + r * 1.5} ${y - r * 1.4} ${x + r * 1.05} ${y + r * 1.25} Z`, hair);
    P(`M ${x - r * 1.25} ${y + h} L ${x - r * 1.1} ${y + r * 1.55} Q ${x} ${y + r * .75} ${x + r * 1.1} ${y + r * 1.55} L ${x + r * 1.25} ${y + h} Z`, shirt);
    if (opt.up) for (const q of [-1, 1]) { L(x + q * r * 1.05, y + r * 1.6, x + q * r * 1.75, y + r * .1, { strokeWidth: r * .3, stroke: shirt === WHITE ? GREY : shirt }); O(x + q * r * 1.8, y - r * .05, r * .42, s); }
    O(x, y, r * 2, s);
    P(`M ${x - r * .98} ${y - r * .1} Q ${x - r * .9} ${y - r * 1.25} ${x} ${y - r * 1.15} Q ${x + r * .9} ${y - r * 1.25} ${x + r * .98} ${y - r * .1} Q ${x + r * .5} ${y - r * .7} ${x} ${y - r * .55} Q ${x - r * .5} ${y - r * .7} ${x - r * .98} ${y - r * .1} Z`, hair);
    face(x, y + r * .1, r, mood);
  };
  window.arjun = (x, y, r, mood, opt) => person(x, y, r, BLUE, mood, opt);
  window.maya = (x, y, r, mood, opt) => person(x, y, r, ORANGE, mood, { long: true, hair: '#5a3825', ...opt });
  window.robot = (x, y, r, mood = 'ok', opt = {}) => {
    L(x, y - r, x, y - r * 1.5); O(x, y - r * 1.6, r * .32, YEL);
    B(x - r * .9, y + r * 1.05, r * 1.8, opt.h || r * 1.4, TEAL);
    B(x - r * 1.1, y - r, r * 2.2, r * 1.9, WHITE); face(x, y, r, mood);
  };
  window.mini = (x, y, r, f, mood) => { // tiny person token
    P(`M ${x - r} ${y + r * 2.4} Q ${x} ${y + r * .3} ${x + r} ${y + r * 2.4} Z`, f, { strokeWidth: 1.4 });
    O(x, y, r * 1.5, f, { strokeWidth: 1.4 }); if (mood) face(x, y + r * .05, r * .75, mood);
  };
  window.book = (x, y, w, h, s, f = RED, size = 24) => {
    B(x, y, w, h, f); for (let i = 1; i < 4; i++) L(x + w, y + h * i / 4, x + w + 9, y + h * i / 4 - 3, { strokeWidth: 1.3 });
    P(`M ${x + w} ${y} L ${x + w + 12} ${y - 5} L ${x + w + 12} ${y + h - 6} L ${x + w} ${y + h}`, WHITE);
    const n = s.split('\n').length; T(s, x + w / 2, y + h / 2 - (n - 1) * size * .575 + size * .33, size);
  };
  window.page = (x, y, w, h, f = WHITE, lines = 3) => {
    B(x, y, w, h, f, { strokeWidth: 1.5 });
    for (let i = 1; i <= lines; i++) L(x + w * .15, y + h * i / (lines + 1), x + w * .85, y + h * i / (lines + 1), { strokeWidth: 1.1, stroke: '#8a8a92' });
  };
  window.clock = (x, y, d, hh = 9, mm = 0) => {
    O(x, y, d, WHITE); const a = (hh % 12 + mm / 60) / 12 * 6.283 - 1.571, b = mm / 60 * 6.283 - 1.571;
    L(x, y, x + d * .24 * Math.cos(a), y + d * .24 * Math.sin(a), { strokeWidth: 3.5 }); L(x, y, x + d * .38 * Math.cos(b), y + d * .38 * Math.sin(b));
    for (let i = 0; i < 12; i++) { const q = i * .5236; L(x + d * .43 * Math.cos(q), y + d * .43 * Math.sin(q), x + d * .47 * Math.cos(q), y + d * .47 * Math.sin(q), { strokeWidth: 1.5 }); }
  };
  window.desk = (x, y, w) => { B(x, y, w, 24, '#d9a066'); B(x + 20, y + 24, 20, 90, '#d9a066'); B(x + w - 40, y + 24, 20, 90, '#d9a066'); };
  window.wheel = (x, y) => { O(x, y, 46, '#55555f'); O(x, y, 18, GREY); };
  window.bus = (x, y, seats, f = YEL) => { // seats: array of colour or null
    const w = seats.length * 86 + 60; B(x, y, w, 120, f);
    seats.forEach((c, i) => { B(x + 20 + i * 86, y + 16, 70, 60, '#e8f4fa'); if (c) mini(x + 55 + i * 86, y + 36, 15, c, 'happy'); });
    wheel(x + 60, y + 122); wheel(x + w - 60, y + 122); return w;
  };
  window.title = (s, w = 1200) => T(s, w / 2, 50, 38, { b: 1 });
  window.tick = (x, y, k = 1, c = '#3f9b52') => { L(x - 12 * k, y, x - 3 * k, y + 11 * k, { stroke: c, strokeWidth: 4.5 }); L(x - 3 * k, y + 11 * k, x + 15 * k, y - 13 * k, { stroke: c, strokeWidth: 4.5 }); };
  window.cross = (x, y, k = 1, c = '#d1453b') => { L(x - 12 * k, y - 12 * k, x + 12 * k, y + 12 * k, { stroke: c, strokeWidth: 4.5 }); L(x + 12 * k, y - 12 * k, x - 12 * k, y + 12 * k, { stroke: c, strokeWidth: 4.5 }); };
}

const scenes = {
  '01-interview': [1200, 600, () => {
    clock(600, 95, 120, 10, 10);
    person(930, 250, 58, PURP, 'ok', { hair: '#77777f', h: 200 }); arjun(270, 250, 58, 'shock', { h: 200 });
    B(130, 440, 940, 26, '#d9a066'); B(180, 466, 26, 110, '#d9a066'); B(994, 466, 26, 110, '#d9a066');
    page(540, 405, 110, 34, WHITE, 1); T('your CV', 595, 398, 20);
    bubble(690, 40, 450, 100, 'What happens when 100,000\npeople use your app at once?', 915, 185);
    bubble(60, 50, 360, 80, "We'd add more servers!", 265, 185);
    bubble(425, 215, 380, 70, 'And if the AI is the slow part?', 858, 262);
    T('...', 400, 330, 60, { b: 1 }); T('?', 175, 250, 54, { c: '#d1453b' }); T('?', 365, 240, 40, { c: '#d1453b' });
  }],
  '02-surgery': [1200, 560, () => {
    title("Don't jump to the answer. Ask first.");
    B(40, 90, 540, 440, '#fbe3df'); B(620, 90, 540, 440, '#e3f3de');
    T('Arjun, before', 310, 130, 30); T('Maya', 890, 130, 30);
    person(150, 260, 42, GREEN, 'sad', { h: 150 }); arjun(460, 260, 42, 'happy', { h: 150 });
    bubble(75, 150, 190, 52, 'My tummy hurts', 150, 212, 24); bubble(365, 150, 190, 52, 'Surgery!', 460, 212, 26);
    T('"More servers!"', 310, 465, 30); T('How many? Why? No idea.', 310, 505, 26, { c: '#b03a30' });
    person(690, 260, 42, GREEN, 'ok', { h: 150 }); maya(1098, 270, 38, 'happy', { h: 140 });
    ['1. What are we really asking?', '2. How much work is it?', '3. What runs out first?', '4. What is the cheapest fix?', '5. What do we give up?', '6. How will we know it worked?']
      .forEach((s, i) => T(s, 752, 185 + i * 43, 24, { a: 'start' }));
    T('Then you talk about servers.', 890, 495, 28);
  }],
  '03-desk': [1200, 640, () => {
    title('Meet the helper. This is what runs your AI.');
    robot(600, 235, 62, 'happy', { h: 98 }); desk(110, 400, 980);
    book(170, 262, 210, 136, 'The rulebook\n(the AI model)\n16 GB', RED, 26);
    for (let i = 0; i < 7; i++) page(740 + i * 7, 372 - i * 11, 120, 26, YEL, 1);
    page(545, 366, 110, 34, WHITE, 2);
    bubble(40, 90, 290, 74, 'It flips through ALL of this\nbefore every single word', 280, 255, 23);
    bubble(830, 90, 330, 100, 'Notes on your chat, so it\nnever has to read it again.\nThey grow with every word', 850, 285, 23);
    bubble(455, 450, 290, 60, 'Your answer, word by word', 600, 405, 24);
    arrow(130, 560, 1080, 560); arrow(1080, 560, 130, 560); T('The desk is the GPU memory. 80 GB. It never gets bigger.', 600, 600, 30);
  }],
  '04-read-write': [1200, 540, () => {
    title('Two very different jobs');
    B(40, 80, 540, 430, '#e4f1f8'); B(620, 80, 540, 430, '#fdeedd');
    T('Reading your message', 310, 122, 32, { b: 1 }); T('Writing the answer', 890, 122, 32, { b: 1 });
    robot(130, 250, 40, 'happy'); page(240, 165, 290, 170, WHITE, 6);
    for (let i = 0; i < 5; i++) L(178, 245, 250, 190 + i * 30, { stroke: '#e0a100', strokeWidth: 2 });
    T('All the words at once', 310, 385, 28); T('You notice: the wait before the first word', 310, 425, 24); T('Fancy name: prefill', 310, 480, 26, { c: '#2a6f97' });
    robot(710, 250, 40, 'ok');
    ['The', 'meeting', 'is', '...'].forEach((s, i) => { B(775 + i * 95, 210, 82, 50, i < 3 ? YEL : WHITE); T(s, 816 + i * 95, 243, 24); if (i < 3) arrow(858 + i * 95, 285, 885 + i * 95, 285); T(i < 3 ? i + 1 : '', 816 + i * 95, 296, 24); });
    T('One word at a time. No skipping ahead', 890, 385, 28); T('You notice: how fast the words appear', 890, 425, 24); T('Fancy name: decode', 890, 480, 26, { c: '#a8590b' });
  }],
  '05-too-many-students': [1200, 560, () => {
    title('300 students. A door that lets in 83 a minute.');
    for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) mini(60 + c * 46 + (r % 2) * 18, 150 + r * 62, 15, [BLUE, GREEN, PURP, YEL][(r + c * 3) % 4], (r * c) % 3 ? 'ok' : 'sad');
    T('300 questions a minute', 330, 510, 30);
    B(680, 90, 40, 150, GREY); B(680, 330, 40, 160, GREY); arrow(640, 285, 770, 285);
    B(850, 170, 250, 230, TEAL); T('The AI\ncompany', 975, 265, 36); T('Limit: 500,000 tokens a minute', 955, 440, 26); T('6,000 tokens each = only 83 fit', 955, 475, 26);
    bubble(800, 85, 300, 58, 'Slow down! (error 429)', 930, 172, 26, '#fbd9d5');
  }],
  '06-send-less': [1200, 470, () => {
    title('The fix: carry less through the door');
    const col = (x, n, f, a, b, m) => { for (let i = 0; i < n; i++) page(x - 65 + (i % 2) * 5, 330 - i * 22, 130, 20, f, 1); T(a, x, 385, 28); T(b, x, 418, 24, { c: '#666' }); m(x + 105, 330); };
    col(190, 11, RED, 'Whole chapter', '1,800,000 a minute', (x, y) => cross(x, y - 60, 1.5));
    arrow(320, 240, 430, 240);
    col(560, 5, YEL, 'Only the useful parts', '750,000 a minute', (x, y) => cross(x, y - 60, 1.5));
    arrow(690, 240, 800, 240);
    col(930, 3, GREEN, 'Easy ones go to a small AI', '450,000 a minute. It fits!', (x, y) => tick(x, y - 20, 1.7));
    L(60, 275, 1140, 275, { stroke: '#d1453b', strokeWidth: 3, strokeLineDash: [12, 9] }); T('the limit: 500,000', 415, 304, 25, { c: '#d1453b' });
  }],
  '07-freeze': [1200, 620, () => {
    title('One long document freezes everyone');
    T('Before: read it all in one go', 40, 108, 30, { a: 'start', b: 1 });
    person(95, 165, 26, GREEN, 'shock', { h: 80 }); T('chatting', 95, 272, 22);
    const w = (x, y, s, f = YEL, ww = 88) => { B(x, y, ww, 50, f); T(s, x + ww / 2, y + 33, 24); };
    w(170, 170, 'The'); w(265, 170, 'meeting'); w(360, 170, 'is'); B(455, 160, 520, 70, RED); T('reading a 15,000-token document...', 715, 204, 28); w(985, 170, 'on'); w(1080, 170, 'Tuesday');
    T('FROZEN for up to 3.6 seconds', 715, 265, 27, { c: '#b03a30' });
    L(40, 300, 1160, 300, { stroke: '#bbb', strokeWidth: 1.5 });
    T('After: read it in small bites', 40, 348, 30, { a: 'start', b: 1 }); person(95, 405, 26, GREEN, 'happy', { h: 80 }); T('chatting', 95, 512, 22);
    ['The', 'meeting', 'is', 'on', 'Tuesday', 'at 3'].forEach((s, i) => { w(170 + i * 163, 410, s); B(263 + i * 163, 400, 60, 70, RED); T('bite', 293 + i * 163, 442, 22); });
    T('Nobody notices a thing. The longest gap is 0.06 seconds.', 660, 512, 27, { c: '#33803f' });
    T('Fancy name: chunked prefill', 600, 580, 27);
  }],
  '08-express-lane': [1200, 530, () => {
    title("But you're still stuck behind the big trolley");
    const till = x => { B(x, 200, 110, 100, TEAL); T('GPU', x + 55, 260, 28); };
    B(40, 85, 540, 390, '#fbe3df'); B(620, 85, 540, 390, '#e3f3de');
    till(70); B(225, 210, 150, 90, RED); T('15,000\ntokens', 300, 247, 25); mini(425, 235, 20, GREEN, 'sad'); mini(485, 235, 20, BLUE, 'sad'); mini(545, 235, 20, PURP, 'sad');
    T('First come, first served', 310, 130, 29); T('"Hi" waits up to 3.2 seconds', 310, 365, 28, { c: '#b03a30' }); T('for its first word', 310, 400, 26, { c: '#b03a30' });
    till(650); mini(800, 235, 20, GREEN, 'happy'); mini(860, 235, 20, BLUE, 'happy'); mini(920, 235, 20, PURP, 'happy'); B(975, 210, 150, 90, RED); T('15,000\ntokens', 1050, 247, 25);
    T('Small ones go first', 890, 130, 29); T('"Hi" waits 0.18 seconds', 890, 365, 28, { c: '#33803f' }); T('The document waits a bit longer: 2.3 s', 890, 400, 26);
    T('(chat waits are for the unluckiest 1 in 100)', 600, 510, 21, { c: '#666' });
  }],
  '09-desk-fills': [1200, 560, () => {
    title('Same people. Longer chats. No space left.');
    [['Lunch', 12, 0, 1, '426 chats fit', 'happy'], ['Afternoon', 3, 0, 4, '85 chats fit', 'ok'], ['9 p.m.', 9, 0, 11, 'Only 21 fit', 'shock']].forEach(([n, h, m, k, s, mood], i) => {
      const x = 40 + i * 385; clock(x + 55, 125, 76, h, m); T(n, x + 175, 138, 34, { b: 1 });
      robot(x + 175, 255, 38, mood, { h: 90 }); desk(x, 390, 350); book(x + 12, 318, 72, 70, 'AI', RED, 24);
      for (let c = 0; c < 3; c++) for (let j = 0; j < k; j++) page(x + 118 + c * 74, 368 - j * 18, 60, 18, YEL, 1);
      if (i === 2) bubble(x + 235, 105, 100, 48, 'Help!', x + 192, 225, 27);
      T(s, x + 175, 535, 29, { c: i === 2 ? '#b03a30' : INK });
    });
  }],
  '10-clock-on-top': [1200, 665, () => {
    title('One line in the wrong place');
    B(40, 80, 540, 530, '#fbe3df'); B(620, 80, 540, 530, '#e3f3de');
    const row = (x, y, h, f, s, n, c) => { B(x, y, 300, h, f); T(s, x + 150, y + h / 2 + 9, 27); T(n, x + 318, y + h / 2 + 8, 24, { a: 'start', c }); };
    T('Clock at the top', 310, 122, 32, { b: 1 }); row(70, 145, 50, YEL, '14:03:22', 'new every time', '#b03a30');
    row(70, 200, 150, RED, 'The manual\n6,000 tokens', 'read AGAIN', '#b03a30'); row(70, 355, 50, BLUE, 'Your question', 'new');
    T('Clock at the bottom', 890, 122, 32, { b: 1 }); row(650, 145, 150, GREEN, 'The manual\n6,000 tokens', 'already read!', '#33803f'); row(650, 300, 50, YEL, '14:03:22', 'new'); row(650, 355, 50, BLUE, 'Your question', 'new');
    robot(120, 500, 34, 'sad', { h: 50 }); robot(700, 500, 34, 'happy', { h: 50 });
    T('First word: 12 seconds', 365, 490, 30, { c: '#b03a30' }); T('Reuse stops at the first change', 365, 528, 24);
    T('First word: 0.04 seconds', 945, 490, 30, { c: '#33803f' }); T('Fancy name: prefix caching', 945, 528, 24);
    T('(in our pretend server, where a long line had built up)', 600, 645, 20, { c: '#666' });
  }],
  '11-goal': [1200, 620, () => {
    title('GOAL! Everyone asks at once.');
    B(40, 80, 540, 470, '#fbe3df'); B(620, 80, 540, 470, '#e3f3de');
    T('Let everyone in', 310, 120, 32, { b: 1 }); T('Keep the line short', 890, 120, 32, { b: 1 });
    // each token = 20 people: 960 = 48 tokens
    for (let i = 0; i < 48; i++) mini(80 + (i % 12) * 42, 165 + Math.floor(i / 12) * 64, 14, i < 8 ? GREEN : RED, i < 8 ? 'happy' : 'sad');
    for (let i = 0; i < 48; i++) { const f = i < 20 ? GREEN : i < 29 ? YEL : GREY; mini(660 + (i % 12) * 42, 165 + Math.floor(i / 12) * 64, 14, f, i < 20 ? 'happy' : 'ok'); }
    T('160 happy', 310, 465, 40, { c: '#33803f', b: 1 }); T('800 waited too long', 310, 508, 28, { c: '#b03a30' });
    T('400 happy', 890, 465, 40, { c: '#33803f', b: 1 }); T('179 slow, 381 told "try again soon"', 890, 508, 28);
    T('1 figure = 20 people. Happy = first word within 2 seconds.', 600, 595, 24, { c: '#666' });
  }],
  '12-too-late': [1200, 420, () => {
    title('The new server arrives after the party');
    L(80, 300, 1130, 300, { strokeWidth: 3 }); [0, 1, 2, 3].forEach(i => { L(80 + i * 340, 292, 80 + i * 340, 310); T(i ? i + ' min' : 'goal!', 80 + i * 340, 340, 26); });
    B(80, 215, 113, 78, RED); T('the rush\n20 sec', 137, 247, 24); 
    B(80, 125, 170, 62, GREY); T('notices', 165, 164, 24); B(250, 125, 340, 62, GREY); T('finds a machine', 420, 164, 24); B(590, 125, 510, 62, GREY); T('loads the huge rulebook, warms up', 845, 164, 24);
    robot(1095, 255, 24, 'happy', { h: 20 }); bubble(860, 222, 165, 48, "I'm here!", 1062, 252, 25);
    T('Times are an example. Minutes, not seconds, is the point.', 600, 395, 22, { c: '#666' });
  }],
  '13-sofa': [1200, 560, () => {
    title('"It fits!" ...and now where do people stand?');
    const room = (x, s, w, f, lab) => { B(x, 100, 500, 330, WHITE); B(x + 8, 270, w, 150, f); B(x + 8, 215, w, 70, f); T(lab, x + 8 + w / 2, 345, 28); T(s, x + 250, 475, 30); };
    room(60, 'Full-size model on 2 GPUs', 440, RED, 'The model: 141 GB'); T('room for only 4 people', 310, 515, 28, { c: '#b03a30' });
    for (let i = 0; i < 2; i++) mini(526, 235 + i * 85, 17, BLUE, 'shock');
    room(640, 'Half-size model, same 2 GPUs', 222, GREEN, 'The model:\n71 GB'); T('room for 111 people', 890, 515, 28, { c: '#33803f' });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) mini(895 + c * 41, 135 + r * 58, 13, [BLUE, PURP, YEL, ORANGE][(r + c) % 4], 'happy');
  }],
  '14-taxi-ship': [1200, 480, () => {
    title('A taxi or a cargo ship?');
    B(40, 80, 540, 370, '#e4f1f8'); B(620, 80, 540, 370, '#fdeedd');
    P('M 150 290 L 150 235 L 215 230 L 250 180 L 390 180 L 425 230 L 480 240 L 480 290 Z', YEL); wheel(220, 292); wheel(410, 292); B(262, 192, 52, 40, WHITE); B(326, 192, 52, 40, WHITE); mini(352, 205, 10, BLUE, 'happy'); B(295, 158, 50, 22, WHITE); T('TAXI', 320, 176, 18);
    T('Someone is waiting', 310, 122, 30, { b: 1 }); T('Go now. Go fast.', 310, 370, 30); T('Chat, voice', 310, 412, 26, { c: '#666' });
    P('M 670 270 L 1110 270 L 1060 340 L 720 340 Z', '#7f8c9b'); for (let r = 0; r < 3; r++) for (let c = 0; c < 6 - (r === 2 ? 1 : 0); c++) B(720 + c * 54, 234 - r * 36, 52, 34, [RED, BLUE, GREEN, YEL, PURP][(r * 2 + c) % 5]); B(1050, 205, 45, 64, WHITE);
    P('M 640 350 Q 680 330 720 350 T 800 350 T 880 350 T 960 350 T 1040 350 T 1140 350', undefined, { stroke: '#2a6f97' });
    T('Nobody is waiting', 890, 122, 30, { b: 1 }); T('Fill it right up. Slow is fine.', 890, 395, 30); T('10 million tickets by morning', 890, 432, 25, { c: '#666' });
  }],
  '15-silence': [1200, 560, () => {
    title('Four seconds of silence');
    const S = 225, bar = (x0, y, parts) => { let x = x0; parts.forEach(([t, f, s]) => { const w = t * S; B(x, y, w, 60, f); if (s) T(s, x + w / 2, y + 38, 23); x += w; }); return x; };
    T('One after another', 60, 110, 30, { a: 'start', b: 1 }); person(105, 175, 27, GREEN, 'sad', { h: 85 });
    let x = bar(170, 150, [[.3, GREY], [.2, BLUE], [.3, YEL], [3, RED, 'the AI writes its WHOLE speech first'], [.15, PURP], [.1, GREY]]);
    T('4 s of nothing... "Hello?"', 630, 250, 28, { c: '#b03a30' });
    T('Overlapping', 60, 325, 30, { a: 'start', b: 1 }); person(105, 385, 27, GREEN, 'happy', { h: 85 });
    x = bar(170, 360, [[.3, GREY], [.05, BLUE], [.15, YEL], [.2, RED], [.15, PURP], [.1, GREY]]); B(x + 6, 360, 700, 60, GREEN); T('"Sure, for Tuesday, I have 3 or 4 p.m..."', x + 356, 399, 27);
    T('1 s, then it speaks while it keeps writing', 640, 462, 28, { c: '#33803f' });
    [[GREY, 'listening / phone line'], [BLUE, 'speech to text'], [YEL, 'first word'], [RED, 'writing'], [PURP, 'making a voice']].forEach(([f, s], i) => { const px = [60, 330, 545, 720, 880][i]; B(px, 510, 24, 24, f); T(s, px + 34, 530, 23, { a: 'start' }); });
  }],
  '16-snowball': [1200, 560, () => {
    title('Telling the whole story again, every time');
    for (let i = 0; i < 10; i++) { const h = (4 + i) * 21, x = 90 + i * 84; B(x, 420 - h, 66, h, RED); B(x, 420 - h, 66, i ? 21 : h, YEL); T(i + 1, x + 33, 452, 26); }
    T('step of the agent', 490, 490, 26); T('4,000', 123, 326, 24); T('13,000', 879, 137, 24);
    B(110, 95, 26, 24, YEL); T('new text', 145, 115, 24, { a: 'start' }); B(110, 130, 26, 24, RED); T('sent all over again', 145, 150, 24, { a: 'start' });
    T('Old app:\n4,000', 1060, 180, 32); T('Agent:\n85,000', 1060, 290, 38, { c: '#b03a30', b: 1 }); T('for ONE question', 1060, 385, 26);
    T('21 times more text. There is your bill.', 600, 540, 30);
  }],
  '17-bus-100': [1200, 460, () => {
    title('"GPU: 100%" only means the engine is on');
    bus(70, 150, [BLUE, null, null, null, null]); bus(640, 150, [BLUE, GREEN, PURP, ORANGE, RED]);
    T('GPU: 100%', 315, 125, 32, { c: '#b03a30', b: 1 }); T('GPU: 100%', 885, 125, 32, { c: '#b03a30', b: 1 });
    T('One passenger', 315, 350, 32); T('Really full', 885, 350, 32); T('Same number on the dashboard. So look somewhere else:', 600, 405, 27); T("who's in line, how full the desk is, and where it feels slow", 600, 438, 27);
  }],
  '18-table': [1200, 640, () => {
    title('One lets go. Then...');
    const crew = (y, n, moods, lab, c) => { B(330, y, 780, 26, '#d9a066'); for (let i = 0; i < 10; i++) { const x = 370 + i * 78; if (i < n) { mini(x, y + 52, 20, moods === 'shock' ? RED : moods === 'ok' ? YEL : GREEN, moods); L(x - 13, y + 60, x - 15, y + 28); L(x + 13, y + 60, x + 15, y + 28); } } T(lab, 40, y + 35, 28, { a: 'start', c }); };
    crew(100, 10, 'happy', '10 servers\n85% busy', INK); crew(255, 9, 'ok', '9 servers, 94% busy\nwaits get 3x longer', '#a8590b');
    P('M 325 440 L 1100 520 L 1097 545 L 322 465 Z', '#d9a066'); for (let i = 0; i < 9; i++) mini(385 + i * 78, 500 + i * 7 - (i % 2) * 4, 18, RED, 'shock');
    T('Apps ask again\n113% busy. Crash.', 40, 455, 28, { a: 'start', c: '#b03a30' });
  }],
  '19-ten-questions': [1200, 520, () => {
    title('"I tried ten. They looked fine."');
    B(40, 80, 380, 410, WHITE); B(460, 80, 700, 410, WHITE);
    for (let i = 0; i < 10; i++) { const x = 90 + (i % 5) * 68, y = 190 + Math.floor(i / 5) * 72; O(x, y, 48, GREEN); tick(x, y, .8); }
    T('10 questions', 230, 125, 32, { b: 1 }); arjun(120, 355, 28, 'happy', { h: 90 }); T('"Perfect!"', 250, 385, 30); T('43% chance of this,', 260, 425, 23, { c: '#b03a30' }); T('even with a bad model', 260, 453, 23, { c: '#b03a30' });
    T('300 questions', 810, 125, 32, { b: 1 }); const bad = new Set([7, 19, 34, 41, 58, 66, 83, 97, 104, 121, 133, 142, 158, 171, 180, 196, 205, 219, 228, 241, 256, 263, 279, 291]);
    for (let i = 0; i < 300; i++) O(492 + (i % 30) * 22, 160 + Math.floor(i / 30) * 26, 15, bad.has(i) ? '#e0483d' : GREEN, { strokeWidth: 1, roughness: .5 });
    T('Now you can see it: 24 wrong. 8 in every 100.', 810, 450, 28, { c: '#b03a30' });
  }],
  '20-scales': [1200, 540, () => {
    title('Is running your own AI cheaper?');
    P('M 600 440 L 560 480 L 640 480 Z', GREY); L(600, 150, 600, 440, { strokeWidth: 6 }); L(300, 130, 900, 215, { strokeWidth: 6 }); O(600, 172, 24, YEL);
    L(300, 130, 215, 290); L(300, 130, 385, 290); P('M 195 290 L 405 290 L 370 325 L 230 325 Z', GREY); B(245, 215, 110, 74, GREEN); T('$5,000', 300, 262, 29);
    L(900, 215, 780, 395); L(900, 215, 1020, 395); P('M 755 395 L 1045 395 L 1000 432 L 800 432 Z', GREY); B(795, 330, 95, 64, BLUE); T('GPUs\n$3,650', 842, 357, 23); B(900, 300, 110, 94, ORANGE); T('a person\n$5,000', 955, 343, 25);
    T('Use the API', 300, 375, 32, { b: 1 }); T('Run it yourself: $8,650', 900, 475, 32, { b: 1 }); T('everyone forgets\nthe person', 1090, 235, 24, { c: '#b03a30' }); arrow(1075, 275, 1018, 318, '#b03a30');
    T('Per month. Example prices. It flips when you have a lot more work.', 600, 522, 23, { c: '#666' });
  }],
  '21-answer': [1200, 640, () => {
    title('This time, he draws it');
    B(330, 80, 830, 530, WHITE, { strokeWidth: 4 }); arjun(165, 280, 56, 'happy', { h: 250 }); L(215, 390, 325, 330, { strokeWidth: 15, stroke: BLUE }); O(330, 326, 24, SKIN);
    const grid = (x, y, n, f, cols) => { for (let i = 0; i < n; i++) B(x + (i % cols) * 11, y + Math.floor(i / cols) * 11, 9, 9, f, { strokeWidth: .6, roughness: .3 }); };
    T('To hold the chats', 470, 125, 25); T('79 GPUs', 470, 160, 34, { b: 1 }); grid(415, 180, 79, YEL, 10);
    T('To do the work', 745, 125, 25); T('334 GPUs', 745, 160, 34, { b: 1, c: '#b03a30' }); grid(635, 180, 334, RED, 20);
    T("Stop re-reading", 1030, 125, 25); T('159 GPUs', 1030, 160, 34, { b: 1, c: '#33803f' }); grid(965, 180, 159, GREEN, 12);
    arrow(872, 260, 945, 260); T('every little square is one GPU', 745, 405, 23, { c: '#666' });
    T('100,000 people = 1,667 messages a second', 745, 465, 29); T('Check space AND speed. Plan for the bigger one.', 745, 505, 29); T('Then do less work, before you buy anything.', 745, 545, 29); T('(GPU speed is a guess until you test one)', 745, 585, 22, { c: '#666' });
  }],
  '22-batching-bus': [1200, 620, () => {
    title('Get on and off at every stop');
    B(40, 80, 1120, 245, '#fbe3df'); B(40, 350, 1120, 245, '#e3f3de');
    T('Old way: wait until everyone is done', 70, 118, 29, { a: 'start', b: 1 }); bus(420, 140, [BLUE, null, null, null]); [0, 1, 2].forEach(i => mini(110 + i * 65, 205, 20, PURP, 'sad')); T('"There are empty seats!"', 180, 295, 26); T('5.9 s until the\nfirst word', 1000, 195, 30, { c: '#b03a30' });
    T('New way: anyone can hop on or off', 70, 388, 29, { a: 'start', b: 1 }); bus(420, 410, [BLUE, PURP, PURP, PURP]); arrow(270, 470, 405, 470); T('hop on', 335, 455, 25); T('0.05 s until the\nfirst word', 1000, 465, 30, { c: '#33803f' }); T('Fancy name: continuous batching', 70, 565, 25, { a: 'start' });
  }],
  '23-table-for-40': [1200, 560, () => {
    title('A table for 40... for two people');
    B(40, 80, 540, 450, '#fbe3df'); B(620, 80, 540, 450, '#e3f3de');
    for (let j = 0; j < 3; j++) { B(80, 170 + j * 85, 460, 42, '#d9a066'); mini(105, 150 + j * 85, 13, BLUE, 'happy'); mini(145, 150 + j * 85, 13, PURP, 'happy'); T('reserved, just in case', 350, 199 + j * 85, 24); }
    T('Save space for the longest chat', 310, 122, 28, { b: 1 }); T('"Sorry, we\'re full."', 310, 440, 28); T('48 chats fit', 310, 490, 34, { c: '#b03a30', b: 1 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { B(655 + c * 81, 183 + r * 62, 66, 22, '#d9a066'); mini(672 + c * 81, 160 + r * 62, 11, BLUE, 'happy'); mini(703 + c * 81, 160 + r * 62, 11, PURP, 'happy'); }
    T('Small tables, given out as needed', 890, 122, 28, { b: 1 }); T('Fancy name: PagedAttention', 890, 440, 26); T('244 chats fit', 890, 490, 34, { c: '#33803f', b: 1 });
  }],
  '24-busy-queue': [1200, 480, () => {
    title('Fine, fine, fine... then awful');
    [['50% busy', 1], ['80% busy', 4], ['90% busy', 9], ['95% busy', 19]].forEach(([s, n], i) => { const y = 95 + i * 90; T(s, 50, y + 40, 29, { a: 'start' }); B(190, y, 90, 62, TEAL); T('GPU', 235, y + 41, 25); for (let j = 0; j < n; j++) mini(315 + j * 45, y + 17, 15, n < 5 ? GREEN : n < 10 ? YEL : RED, n < 5 ? 'happy' : n < 10 ? 'ok' : 'angry'); });
    T('How long the wait gets, compared with a half-busy server', 600, 462, 24, { c: '#666' });
  }],
  '25-guess-ahead': [1200, 500, () => {
    title('Finishing your sentence');
    robot(150, 200, 32, 'happy', { h: 45 }); T('small, quick AI\nguesses', 150, 310, 25); robot(1050, 200, 52, 'happy', { h: 70 }); T('big AI checks\nthem all at once', 1050, 380, 25);
    ['the', 'cat', 'sat', 'on'].forEach((s, i) => { B(280 + i * 150, 150, 120, 62, i < 3 ? GREEN : RED); T(s, 340 + i * 150, 192, 32); i < 3 ? tick(340 + i * 150, 245, 1.1) : cross(340 + i * 150, 245); });
    B(730, 290, 120, 62, GREEN); T('beside', 790, 331, 30); arrow(790, 263, 790, 285); T('the big AI fixes the wrong one', 550, 330, 25);
    T('4 words for one trip through the rulebook, instead of 4 trips', 600, 435, 29); T('Fancy name: speculative decoding', 600, 475, 25);
  }],
  '26-many-gpus': [1200, 520, () => {
    title('Two reasons to add GPUs, two ways to do it');
    B(40, 80, 540, 410, '#e4f1f8'); B(620, 80, 540, 410, '#fdeedd');
    T('Too many people? Make copies', 310, 122, 29, { b: 1 }); [0, 1, 2].forEach(i => { robot(130 + i * 180, 210, 28, 'happy', { h: 40 }); book(82 + i * 180, 290, 84, 58, 'AI', RED, 24); });
    T('Each has the whole rulebook', 310, 400, 26); T('One breaks? The others carry on', 310, 435, 26); T('Fancy name: replicas', 310, 473, 24, { c: '#2a6f97' });
    T('Rulebook too big? Share the pages', 890, 122, 29, { b: 1 }); robot(760, 210, 28, 'happy', { h: 40 }); robot(1020, 210, 28, 'happy', { h: 40 }); B(690, 290, 150, 58, RED); T('left half', 765, 327, 25); B(940, 290, 150, 58, RED); T('right half', 1015, 327, 25); arrow(850, 205, 930, 205); arrow(930, 225, 850, 225); T('talk talk talk', 890, 185, 21);
    T('Together they hold one big AI', 890, 400, 26); T('One breaks? Both stop', 890, 435, 26); T('Fancy name: tensor parallelism', 890, 473, 24, { c: '#a8590b' });
  }],
};

(async () => {
  const only = process.argv.slice(2), out = path.join(__dirname, '..');
  const b = await chromium.launch(), p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 1300, height: 700 } });
  await p.setContent(`<style>@font-face{font-family:Hand;src:url(data:font/woff2;base64,${font})}body{margin:0;font-family:Hand}</style><body>x</body>`);
  await p.addScriptTag({ content: rough }); await p.evaluate(kit); await p.evaluate(() => document.fonts.load('20px Hand'));
  for (const [n, [w, h, f]] of Object.entries(scenes)) {
    if (only.length && !only.includes(n)) continue;
    await p.evaluate(([w, h, s]) => { start(w, h); (0, eval)('(' + s + ')')(); }, [w, h, f.toString()]);
    await p.locator('#pic').screenshot({ path: path.join(out, n + '.png') });
  }
  await b.close();
})();
