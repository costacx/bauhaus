// cup.js: second example. Half a circle and a ring become a cup of coffee. Copy it over assets/scene.js to see it.
import { run, ease, ramp, pop, steps } from './stage.js';
import { form, line, rect, disc, slice, tile, at, word, RED, BLUE, YELLOW, BLACK, PAPER, PINK } from './form.js';

function draw(t) {
  const beat = steps(t, 2.2, 0.45), k = (start, dur = 0.4) => ease(ramp(t, start, dur));
  form(rect(-1, -1, 722, 1282), PAPER);
  // 1. the sun: a disc that rises
  at(480, 420 + 500 * (1 - pop(t, 0.1)), () => form(disc(0, 0, 170), YELLOW, [RED, -80, -120, 130, 130, 0.8]));
  // 2. the cup: half a circle, a ring, a bar
  at(330, 760, () => {
    form(slice(190, 40, 92, 2, 4 * k(0.9), 50), RED);
    form(slice(0, 0, 220, 0, 2), BLUE, [BLACK, -60, 20, 160, 200, 0.8]); form(rect(-220, -14, 440, 16), BLACK);
    form(slice(0, 0, 130 * k(1.2), 0, 1), PINK, [RED, 0, 0, 90, 90, 0.7]); form(rect(-70, 206, 140, 24), BLACK);
  }, { s: pop(t, 0.4), r: 1.2 * (1 - pop(t, 0.4)) });
  form(rect(330 - 270 * k(0.7), 990, 540 * k(0.7), 22), RED);
  // 3. the steam: half rings, one on top of the other
  [0, 1, 2].forEach((i) => at(250 + i * 80, 690, () => line('M0 0A40 40 0 0 1 0 -80A40 40 0 0 0 0 -160A40 40 0 0 1 0 -240', 18, [BLACK, RED, BLUE][i], { k: k(1.4 + i * 0.12, 0.6) }), { sx: Math.cos(beat * Math.PI) }));
  // 4. a floor of tiles that turn on the beat
  for (let i = 0; i < 6; i++) tile(i * 120, 1060, 120, [0, 3, 2, 5, 4, 1][i], ...[[RED, PAPER], [BLACK, YELLOW], [PAPER, BLUE], [YELLOW, BLACK], [BLUE, PAPER], [PAPER, RED]][i], { turn: i + (i % 2 ? beat : -beat), size: pop(t, 0.8 + i * 0.07, 0.3) });
  form(rect(-1, 1180, 722, 102), BLACK);
  // 5. the words
  word('good', 50, 180, 88, BLACK, { k: (i) => k(1.3 + i * 0.08) }); word('morning', 50, 322, 74, [RED, BLACK, BLACK, BLACK, BLUE, BLACK, BLACK], { k: (i) => k(1.6 + i * 0.08) });
}
run({ draw, dur: 4, sounds: [[0.3, 'whoosh'], [0.65, 'thud'], [1.3, 'tick'], [1.6, 'tick'], [2.2, 'blip'], [2.65, 'blip'], [3.1, 'blip'], [3.4, 'chime']] });
