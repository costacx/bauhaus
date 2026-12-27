// stage.js: the paper, the clock and the capture hook.
import { use } from './form.js';
// The poster is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
/** Machine movement: a step every beat, and rest. 0, 1, 2…, moving only during the first part of each beat */
export const steps = (t, start, beat = 0.5, move = 0.45) => { const u = Math.max(0, (t - start) / beat), n = Math.floor(u); return n + ease(Math.min(1, (u - n) / move)); };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;

/** draw(t) draws one pose. poses: pictures per second. tooth: grain of the paper */
export async function run({ draw: poster, dur = 8, poses = 12, sounds = [], tooth = 1 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / 720, cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = w; cv.height = h; document.body.appendChild(cv); use(g);
  const noise = document.createElement('canvas'); noise.width = w; noise.height = h; { const n = noise.getContext('2d'), d = n.createImageData(w, h); let s = 9; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s / 2147483647; d.data[i] = d.data[i + 1] = d.data[i + 2] = v > 0.5 ? 255 : 0; d.data[i + 3] = Math.abs(v - 0.5) * 30 * tooth; } n.putImageData(d, 0, 0); }
  let t = 0, pose = -1, drawn = -2; const step = () => { const i = Math.floor(t * poses + 1e-4); if (i === pose) return 0; pose = i; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; g.setTransform(S, 0, 0, S, 0, 0); poster(pose / poses); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(noise, 0, 0); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
