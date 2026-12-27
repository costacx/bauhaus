// form.js: circle, square and triangle, a few inks, a spray can, and letters made of bars and arcs. Units: a 720 x 1280 poster.
const { sin, cos, PI, max, min, sqrt, floor } = Math; let g = null, inks = {}, sd = 5; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
export const use = (c) => { g = c; };
export const RED = '#d6301f', BLUE = '#1f4e9e', YELLOW = '#f2b51d', BLACK = '#1a1816', PAPER = '#f0e5cf', GREY = '#a9a294', PINK = '#e8a48c', MINT = '#7fd6c2';
/** Prints everything inside fn with other inks: { [RED]: YELLOW, [PAPER]: BLACK } */
export const print = (map, fn) => { const old = inks; inks = map; fn(); inks = old; };
const I = (c) => inks[c] || c, P = (d) => typeof d === 'string' ? new Path2D(d) : d;

// ---- shapes: SVG paths ----
export const rect = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
export const disc = (x, y, r) => r <= 0 ? '' : `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
export const tri = (x, y, X, Y, u, v) => `M${x} ${y}L${X} ${Y}L${u} ${v}Z`;
/** Part of a circle. a: where it starts, n: how much, both in quarters (0 is right, 1 is down). inner: radius of the hole */
export const slice = (x, y, r, a, n = 1, inner = 0) => { if (n <= 0 || r <= 0) return ''; if (n >= 4) return disc(x, y, r) + (inner ? disc(x, y, inner) : ''); const A = a * PI / 2, B = (a + n) * PI / 2, f = n > 2 ? 1 : 0, p = (q, k) => `${(x + cos(q) * k).toFixed(2)} ${(y + sin(q) * k).toFixed(2)}`; return inner > 0 ? `M${p(A, r)}A${r} ${r} 0 ${f} 1 ${p(B, r)}L${p(B, inner)}A${inner} ${inner} 0 ${f} 0 ${p(A, inner)}Z` : `M${x} ${y}L${p(A, r)}A${r} ${r} 0 ${f} 1 ${p(B, r)}Z`; };

// ---- printing them ----
/** A shape in one ink. spray: [color, x, y, X, Y, amount]: grain that gets denser from (x, y) to (X, Y). over: true mixes it with what is below, as transparent ink */
export function form(d, color, spray = null, { over = false } = {}) { if (!d) return; const p = P(d); g.save(); if (over) g.globalCompositeOperation = 'multiply'; g.fillStyle = I(color); g.fill(p, 'evenodd'); g.restore(); if (spray) grain(p, ...spray); }
export function grain(d, color, x, y, X, Y, amount = 0.8) { const p = P(d), l = sqrt((X - x) ** 2 + (Y - y) ** 2) || 1, ux = (X - x) / l, uy = (Y - y) / l, wide = min(1300, max(300, l * 2.6)), n = min(150000, l * wide * 0.85); g.save(); g.clip(p, 'evenodd'); g.fillStyle = I(color); sd = 1 + floor(Math.abs(x * 13.7 + y * 7.3 + l * 31)) % 99991; g.beginPath(); for (let i = 0; i < n; i++) { const k = R() * 1.6, w = (R() - 0.5) * wide, q = R(); if (q > max(0, min(1, k)) ** 1.8 * amount) continue; const s = 0.7 + R() * 0.95; g.rect(x + ux * k * l - uy * w, y + uy * k * l + ux * w, s, s); } g.fill(); g.restore(); }
/** A bar along a path. k: 0 to 1, how much of it is drawn */
export function line(d, w, color = BLACK, { k = 1, cap = 'butt' } = {}) { if (k <= 0) return; g.save(); g.strokeStyle = I(color); g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'miter'; for (const s of d.split(/(?=M)/)) { if (k < 1) { const T = long(s); g.setLineDash([T * k, T * 2]); } g.stroke(new Path2D(s)); } g.restore(); }
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'path'), known = {}, long = (d) => known[d] ||= (svg.setAttribute('d', d), svg.getTotalLength());
/** n parallel lines from (x, y) to (X, Y), gap apart */
export const bundle = (x, y, X, Y, n, gap, w = 3, color = BLACK, k = 1) => { for (let i = 0; i < n; i++) line(`M${x + i * gap} ${y}L${X + i * gap} ${Y}`, w, color, { k: min(1, max(0, k * 1.6 - i * 0.6 / n)) }); };
/** Square tile with one form inside. kind: 0 quarter, 1 half, 2 triangle, 3 circle, 4 two quarters, 5 rings. turn: in quarters, it can be half way */
export function tile(x, y, s, kind, paper, ink, { turn = 0, size = 1, spray = null } = {}) {
  if (size <= 0) return; const h = s / 2; at(x + h, y + h, () => { form(rect(-h - 0.4, -h - 0.4, s + 0.8, s + 0.8), paper); g.save(); g.clip(P(rect(-h - 0.4, -h - 0.4, s + 0.8, s + 0.8))); g.rotate(turn * PI / 2); const sp = spray && [spray, -h, -h, h, h, 0.75];
    if (kind === 0) form(slice(-h, -h, s, 0), ink, sp); if (kind === 1) form(slice(0, -h, h, 0, 2), ink, sp); if (kind === 2) form(tri(-h, -h, h, -h, -h, h), ink, sp); if (kind === 3) form(disc(0, 0, h * 0.72), ink, sp); if (kind === 4) { form(slice(-h, -h, h, 0), ink, sp); form(slice(h, h, h, 2), ink, sp); } if (kind === 5) { form(slice(-h, -h, s, 0, 1, s * 0.72), ink, sp); form(slice(-h, -h, s * 0.44, 0), ink, sp); } g.restore(); }, { s: size });
}
/** Everything drawn inside fn goes around (x, y), turned (r) and sized */
export function at(x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) { if (!s || !sx || !sy) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); }
/** Only what is inside the shape d can be seen */
export function inside(d, fn) { if (!d) return; g.save(); g.clip(P(d), 'evenodd'); fn(); g.restore(); }

// ---- lettering: one alphabet, small letters only, all bars and arcs. A letter is 1 unit high, from 0 to 1 ----
const O = 'M.15 .5A.35 .35 0 1 1 .85 .5A.35 .35 0 1 1 .15 .5', N = 'M.15 .5A.35 .35 0 0 1 .85 .5V1';
const ABC = {
  a: [1, O + 'M.85 0V1'], b: [1, 'M.15 -.5V1' + O], c: [0.88, 'M.88 .15H.5A.35 .35 0 0 0 .5 .85H.88'], d: [1, O + 'M.85 -.5V1'], e: [1, 'M.1 .45H.85A.35 .35 0 1 0 .5 .85H.82'], f: [0.72, 'M.74 -.35H.6A.25 .25 0 0 0 .35 -.1V1M.05 .15H.72'], g: [1, O + 'M.85 0V1A.35 .35 0 0 1 .5 1.35H.18'], h: [1, 'M.15 -.5V1' + N], i: [0.3, 'M.15 0V1M.15 -.5V-.2'], j: [0.6, 'M.45 0V1.1A.25 .25 0 0 1 .2 1.35H.02M.45 -.5V-.2'], k: [0.96, 'M.15 -.5V1M.84 0L.24 .6M.4 .4L.86 1'], l: [0.3, 'M.15 -.5V1'], m: [1.7, 'M.15 0V1' + N + 'M.85 .5A.35 .35 0 0 1 1.55 .5V1'],
  n: [1, 'M.15 0V1' + N], o: [1, O], p: [1, 'M.15 0V1.5' + O], q: [1, O + 'M.85 0V1.5'], r: [0.72, 'M.15 0V1M.15 .5A.35 .35 0 0 1 .5 .15H.74'], s: [0.92, 'M.86 .15H.4A.175 .175 0 0 0 .4 .5H.55A.175 .175 0 0 1 .55 .85H.08'], t: [0.78, 'M.35 -.4V.6A.25 .25 0 0 0 .6 .85H.78M.02 .15H.76'], u: [1, 'M.15 0V.5A.35 .35 0 0 0 .85 .5V0'], v: [1, 'M.13 0L.5 .72L.87 0'], w: [1.56, 'M.13 0L.46 .66L.78 .28L1.1 .66L1.43 0'], x: [0.96, 'M.12 0L.84 1M.84 0L.12 1'], y: [1, 'M.13 0L.53 .8M.87 0L.28 1.45'], z: [0.92, 'M.06 .15H.74L.2 .85H.88'],
  0: [1, 'M.15 0A.35 .35 0 0 1 .85 0V.5A.35 .35 0 0 1 .15 .5V0'], 1: [0.55, 'M.02 -.35H.4V1'], 2: [0.96, 'M.15 0A.35 .35 0 0 1 .85 0Q.85 .32 .22 .85H.94'], 3: [0.86, 'M.06 -.35H.42A.3 .3 0 0 1 .42 .25H.28M.4 .25H.42A.3 .3 0 0 1 .42 .85H.06'], 4: [1, 'M.68 1V-.2L.24 .56H.98'], 5: [0.96, 'M.84 -.35H.2V.15H.48A.35 .35 0 0 1 .48 .85H.08'], 6: [1, O + 'M.15 .5V.3Q.15 -.32 .74 -.35'], 7: [0.9, 'M.04 -.35H.76L.36 1'], 8: [0.92, 'M.46 .25A.3 .3 0 1 1 .46 -.35A.3 .3 0 1 1 .46 .25A.3 .3 0 1 1 .46 .85A.3 .3 0 1 1 .46 .25'], 9: [1, 'M.85 0A.35 .35 0 1 1 .15 0A.35 .35 0 1 1 .85 0V.2Q.85 .82 .26 .85'],
  '.': [0.3, 'M.15 .7V1'], ',': [0.3, 'M.15 .7V1.2'], '-': [0.6, 'M.05 .5H.55'], '!': [0.3, 'M.15 -.5V.52M.15 .7V1'], '%': [1.1, 'M.95 -.45L.15 1M.12 -.2A.14 .14 0 1 1 .4 -.2A.14 .14 0 1 1 .12 -.2M.7 .76A.14 .14 0 1 1 .98 .76A.14 .14 0 1 1 .7 .76'], '+': [0.8, 'M.4 .1V.9M0 .5H.8'], ' ': [0.45, ''],
};
/** Width of a word */
export const width = (text, size, gap = 0.1) => [...text.toLowerCase()].reduce((w, c) => w + ((ABC[c] || ABC[' '])[0] + gap) * size, -gap * size);
/** Word with its left end at x and its feet at y. size: height of an "o". color: one, or a list, one per letter. k(i): how much of letter i is drawn, 0 to 1 */
export function word(text, x, y, size, color = BLACK, { gap = 0.1, bold = 0.3, k = () => 1, center = false } = {}) { if (center) x -= width(text, size, gap) / 2; [...text.toLowerCase()].forEach((c, i) => { const [w, d] = ABC[c] || ABC[' ']; if (d) at(x, y - size, () => line(d, bold * (c === 's' ? 0.96 : 1), Array.isArray(color) ? color[i % color.length] : color, { k: k(i) }), { s: size }); x += (w + gap) * size; }); }
