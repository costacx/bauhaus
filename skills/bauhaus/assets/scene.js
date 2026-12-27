// scene.js: the example. A circle, a square and a triangle become a robot, the poster builds itself around it, changes its inks, and the tiles bring the signature.
import { run, ease, ramp, pop, steps, mix } from './stage.js';
import { form, grain, line, rect, disc, tri, slice, bundle, tile, at, inside, print, word, RED, BLUE, YELLOW, BLACK, PAPER, GREY, PINK, MINT } from './form.js';
const { sin, cos, PI, max, min, floor, abs, hypot } = Math, END = 7.2, DUR = 10.4, X = 330, Y = 600, many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const sheet = () => { form(rect(-1, -1, 722, 1282), PAPER); grain(rect(0, 0, 720, 1280), '#c9b48c', 200, 100, 760, 1280, 0.35); };

// ---- the robot. (0, 0) is the middle of its head. b(start, length): how much each part is in place ----
function robot(t, b, { beat = 0, wave = 0, eyes = 0, hop = 0, bare = false } = {}) {
  const leg = b(0.35, 0.25), foot = b(0.55, 0.3); for (const s of [-1, 1]) { const up = max(0, hop * s) * 26; if (leg) form(rect(s * 68 - 20, 326, 40, (134 - up) * leg), BLACK); if (foot) at(s * 68, 480 - up, () => form(slice(0, 0, 60, 2, 2), s < 0 ? RED : YELLOW, [s < 0 ? BLACK : RED, -24, -60, 60, 10, 0.75]), { r: s * PI * (1 - foot), s: min(1, foot) }); }
  if (!bare) { form(tri(0, 150, 0, 340, -150, 340), PINK, [RED, 0, 200, -150, 340, 0.8]); form(tri(0, 150, 150, 340, 0, 340), BLACK); } const btn = b(0.6, 0.3); if (btn) at(0, 268, () => { form(disc(0, 0, 26), YELLOW); form(slice(0, 0, 26, 3, 2), RED); }, { s: btn, r: beat * PI / 2 }); const neck = b(0.2, 0.2); form(rect(-24, 168 - 50 * neck, 48, 50 * neck), GREY);
  const L = b(0.7, 0.35), A = b(0.85, 0.35); if (L) at(-92, 160, () => { form(slice(0, 54, 120, 3 - L, L, 84), BLUE, [BLACK, 2, -60, -118, 50, 0.7]); if (L >= 0.95) { form(rect(-120, 54, 36, 90), BLUE); form(disc(-102, 162, 28), YELLOW); } }, { r: -0.1 * wave });
  if (A) at(92, 206, () => { form(slice(0, -102, 120, 1 - A, A, 84), YELLOW, [RED, 8, 14, 120, -96, 0.8]); if (A >= 0.95) at(102, -100, () => { form(rect(-18, -126, 36, 127), YELLOW); at(0, -150, () => { form(disc(0, 0, 32), BLACK); form(slice(0, 0, 32, 3, 1), PAPER); }, { r: beat * PI / 2 }); }, { r: 0.3 * wave }); }, { r: 0.05 * wave });
  at(0, 128, () => at(0, -128, () => {
    const ear = b(0.45, 0.3), ant = b(0.75, 0.25), scr = b(0.3, 0.3), eye = b(0.95, 0.25), lip = b(1.1, 0.25); if (ear) { form(slice(-130, 0, 46 * ear, 1, 2), YELLOW); form(slice(130, 0, 46 * ear, 3, 2), BLACK); } if (ant) { form(rect(-4, -128 - 78 * ant, 8, 78 * ant), BLACK); at(0, -128 - 98 * ant, () => { form(disc(0, 0, 26), BLUE); form(slice(0, 0, 26, 1, 2), YELLOW); }, { s: min(1, ant), r: beat * PI / 2 }); }
    if (!bare) { form(rect(-130, -128, 131, 256), PAPER, [GREY, 0, -100, -130, 140, 0.75]); form(rect(0, -128, 130, 256), BLUE, [BLACK, 0, -128, 130, 128, 0.8]); } if (scr) form(rect(-100 * scr, -74, 200 * scr, 132), BLACK);
    if (eye) [-48, 48].forEach((x, i) => { const open = (eyes + i) % 2 === 0; at(x, -10, () => open ? form(disc(0, 0, 32), MINT) : form(slice(0, 14, 32, 2, 2), MINT), { s: eye }); }); if (lip) { at(0, 80, () => form(slice(0, 0, 26, 0, 2), RED), { s: lip }); form(rect(-100, 74, 34 * lip, 12), RED); form(rect(100 - 34 * lip, 74, 34 * lip, 12), YELLOW); }
  }), { r: 0.06 * hop });
}

// ---- three pieces and the change into the robot ----
function pieces(t) {
  const go = ease(ramp(t, 1.45, 0.55)), roll = steps(t, 0.75, 0.24, 0.8), n = min(3, roll), a = pop(t, 0.05, 0.4), b = pop(t, 0.25, 0.4), c = pop(t, 0.45, 0.4);
  if (a) { const [x, y, r] = mix([140, 690, 92], [430, 590, 262], go); at(x, y - 900 * (1 - a), () => form(disc(0, 0, r), RED, [BLACK, -r * 0.5, -r * 0.65, r * 0.8, r * 0.8, 0.8]), {}); }
  if (c) { const [x, y, s] = mix([580, 690, 0.62], [X, Y + 245, 1], go); at(x, y + 900 * (1 - c), () => { form(tri(0, -95, 0, 95, -150, 95), PINK, [RED, 0, -45, -150, 95, 0.8]); form(tri(0, -95, 150, 95, 0, 95), BLACK); }, { s, r: n * 2 * PI / 3 }); }
  if (b) { const [x, y, s] = mix([360, 690, 0.68], [X, Y, 1], go), half = ease(ramp(t, 1.75, 0.3)); at(x + 900 * (1 - b), y, () => { form(rect(-130, -128, 260, 256), BLUE, [BLACK, 0, -128, 130, 128, 0.8]); if (half > 0) form(rect(-130 * half, -128, 130 * half + 0.5, 256), PAPER, [GREY, 0, -100, -130, 140, 0.75]); }, { s, r: (n + go) * PI / 2 }); }
}
// ---- the poster around it ----
const TILES = many(9, (i) => [i % 3, floor(i / 3), [[YELLOW, BLACK], [PAPER, RED], [BLUE, PAPER], [PAPER, BLUE], [BLACK, YELLOW], [YELLOW, BLACK], [YELLOW, BLACK], [PAPER, RED], [BLUE, PAPER]][i], [0, 0, 0, 5, 0, 0, 4, 0, 0][i], [0, 1, 3, 0, 2, 0, 1, 0, 3][i]]);
function frame(t) {
  const b = steps(t, 3.9, 0.5), bar = ease(ramp(t, 2.0, 0.4)), k = (s, d = 0.4) => ease(ramp(t, s, d));
  [[360, BLUE, BLACK], [280, PAPER], [200, YELLOW, RED], [120, BLACK]].forEach(([r, c, s], i) => form(slice(0, 1280, r + 4 * sin(b * PI + i) * (t > 3.9 ? 1 : 0), 4 - pop(t, 2.3 + i * 0.09, 0.4), min(1, pop(t, 2.3 + i * 0.09, 0.4))), c, s && [s, r * 0.66, 1280 - r * 0.78, 0, 1290, 0.75]));
  TILES.forEach(([i, j, [p, q], kind, turn], n) => { const s = pop(t, 2.6 + 0.07 * (i + j), 0.35); tile(420 + i * 100, 980 + j * 100, 100, kind, p, q, { turn: turn + (1 - min(1, s)) * 2 + ((n + 1) % 2 ? b : -b), size: s, spray: q === RED ? BLACK : null }); });
  form(rect(58, 262, 26, 660 * bar), BLACK); form(rect(84, 300, 150 * k(2.3), 26), BLACK); form(rect(84, 342, 96 * k(2.4), 12), RED); const w = 114 * k(2.5); form(rect(720 - w, 868, w, 60), BLUE, [BLACK, 606, 860, 720, 930, 0.75]); const m = pop(t, 2.5, 0.4); if (m) at(660, 330, () => { form(slice(0, 0, 60, 1, 2), YELLOW); form(slice(0, 0, 60, 3, 2), BLACK); }, { s: m, r: -b * PI / 2 });
}
function title(t) { word('bauhaus', 58, 212, 80, [BLACK, BLACK, BLACK, RED, BLACK, BLACK, BLUE], { k: (i) => ease(ramp(t, 2.35 + i * 0.09, 0.45)) }); form(rect(58, 230, 604 * ease(ramp(t, 2.2, 0.6)), 8), BLACK); }
function poster(t) {
  const beat = steps(t, 3.9, 0.5), dance = t > 3.9 ? 1 : 0, hop = dance * sin((t - 3.9) * PI * 2); sheet(); if (t > 2.0) form(disc(430, 590, 262 + 7 * dance * abs(sin((t - 3.9) * PI * 2))), RED, [BLACK, 300, 420, 640, 800, 0.8]); if (t > 1.95) frame(t); bundle(520, 262, 300, 1010, 7, 16, 3, BLACK, ease(ramp(t, 2.6, 0.6)));
  if (t <= 2.0) pieces(t); else at(X, Y, () => robot(t, (a, d) => pop(t, 2.0 + a * 1.25, d), { beat, wave: dance * sin((t - 3.9) * PI * 2), eyes: floor(max(0, t - 3.9) / 0.5) % 2, hop })); title(t);
}
const NIGHT = { [PAPER]: YELLOW, [YELLOW]: PAPER, [RED]: BLUE, [BLUE]: RED, [GREY]: '#d98a1c', '#c9b48c': '#d98a1c', [MINT]: PAPER, [PINK]: '#8fa9d6' };
function country(t) { poster(t); const k = ease(ramp(t, 5.0, 0.5)); if (k > 0) inside(k >= 1 ? rect(-1, -1, 722, 1282) : disc(X, Y, 1000 * k), () => print(NIGHT, () => poster(t))); curtain(t); }
// ---- tiles over everything: they come in one by one and go away in the same order ----
const COLORS = [[RED, YELLOW], [BLUE, PAPER], [YELLOW, BLACK], [PAPER, RED], [BLACK, PAPER], [PAPER, BLUE], [YELLOW, RED]];
function curtain(t) { for (let j = 0; j < 11; j++) for (let i = 0; i < 6; i++) { const w = (i + j) * 0.035, a = pop(t, END - 0.95 + w, 0.28), z = ease(ramp(t, END + 0.1 + w, 0.25)), s = a * (1 - z), n = (i * 3 + j * 5) % 7; if (s > 0.02) tile(i * 120, j * 120 - 20, 120, (i * 2 + j) % 6, ...COLORS[n], { turn: (i + j * 3) % 4 + (1 - min(1, a)) + z, size: s >= 0.99 ? 1 : s }); } }
function signature(t) {
  const u = t - END, b = steps(u, 1.6, 0.5), k = (s, d = 0.4) => ease(ramp(u, s, d)); sheet(); at(360, 700, () => form(disc(0, 0, 236 + 5 * sin(b * PI)), RED, [BLACK, -120, -160, 190, 190, 0.8])); form(slice(0, 1000, 250, 3, 1), BLUE, [BLACK, 160, 800, 0, 1000, 0.7]); form(slice(0, 1000, 160, 3, 1), PAPER); form(slice(0, 1000, 80, 3, 1), YELLOW); bundle(690, 460, 560, 1000, 6, 14, 3, BLACK, k(0.5, 0.5));
  inside(rect(0, 0, 720, 1000), () => at(350, 716 + 60 * (1 - pop(u, 0.3, 0.4)), () => robot(t, () => 1, { beat: b, wave: sin(u * PI * 3), eyes: floor(u / 0.6) % 2, hop: 0.6 * sin(u * PI * 2) }), { s: 0.82 }));
  for (let i = 0; i < 6; i++) tile(i * 120, 1000, 120, [0, 4, 0, 5, 0, 2][i], ...[[YELLOW, BLACK], [PAPER, RED], [BLUE, PAPER], [PAPER, BLACK], [RED, YELLOW], [PAPER, BLUE]][i], { turn: i + (i % 2 ? b : -b) });
  form(rect(-1, 1120, 722, 162), BLACK); word('costacx.com', 360, 1222, 54, PAPER, { center: true, gap: 0.09, k: (i) => ease(ramp(u, 1.3 + i * 0.05, 0.35)) });
  word('made by', 58, 108, 42, BLACK, { k: (i) => ease(ramp(u, 0.4 + i * 0.05, 0.35)) }); word('costacx', 58, 262, 86, [BLACK, RED, BLACK, BLUE, BLACK, YELLOW, RED], { gap: 0.09, k: (i) => ease(ramp(u, 0.7 + i * 0.08, 0.45)) }); form(rect(58, 284, 604 * k(0.6, 0.6), 8), BLACK); curtain(t);
}
const sounds = [[0.2, 'thud', 0.7], [0.4, 'thud', 0.6], [0.6, 'thud', 0.6], ...many(3, (i) => [0.78 + i * 0.24, 'tick', 0.7]), [1.45, 'whoosh', 0.7], [2.0, 'pop', 0.6], ...many(7, (i) => [2.35 + i * 0.09, 'tick', 0.45]), ...many(5, (i) => [2.6 + i * 0.1, 'blip', 0.3]), [3.2, 'chime', 0.5], ...many(5, (i) => [3.9 + i * 0.5, 'tick', 0.8]), ...many(5, (i) => [4.15 + i * 0.5, 'blip', 0.35]), [5.0, 'whoosh', 0.8], ...many(12, (i) => [END - 0.92 + i * 0.045, 'tick', 0.4]), ...many(10, (i) => [END + 0.12 + i * 0.045, 'tick', 0.3]), [END + 0.5, 'pop', 0.5], ...many(7, (i) => [END + 0.72 + i * 0.08, 'tick', 0.45]), [END + 1.3, 'scratch', 0.4], [END + 1.9, 'chime', 0.7]];   // [second, type, volume]
run({ dur: DUR, sounds, draw: (t) => t < END ? country(t) : signature(t) });
