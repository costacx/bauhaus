# Mini manual

## 1. Make your first poster

Copy the `assets` folder, and replace `scene.js` with this:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.5 1.8 3.8`. Render it: `python3 scripts/capture.py FOLDER video`.

The poster is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are SVG paths. Angles in `at()` are in radians. In `slice()` and `tile()` they are in quarters of a turn, which is easier.

## 2. The tools

**Shapes** (they give you a path)

| Tool | What it is |
|---|---|
| `rect(x, y, w, h)` | square or bar, from its top left corner |
| `disc(x, y, r)` | circle |
| `tri(x, y, X, Y, u, v)` | triangle, from its three points |
| `slice(x, y, r, a, n, inner)` | part of a circle. `a`: where it starts (0 right, 1 down, 2 left, 3 up). `n`: how many quarters. `inner`: size of the hole, for rings |

**Printing**

| Tool | What it does |
|---|---|
| `form(d, color, spray, {over})` | prints a shape. `spray`: `[color, x, y, X, Y, amount]`, with no grain at (x, y) and the most at (X, Y). `over: true` mixes with what is below, like transparent ink |
| `line(d, width, color, {k})` | bar along a path. `k`: 0 to 1, how much is drawn |
| `bundle(x, y, X, Y, n, gap, width, color, k)` | parallel lines |
| `tile(x, y, size, kind, paper, ink, {turn, size, spray})` | tile. `kind`: 0 quarter, 1 half, 2 triangle, 3 circle, 4 two quarters, 5 rings |
| `word(text, x, y, size, color, {k, gap, bold, center})` | lettering, with its feet at `y`. `color`: one, or a list, one per letter. `k(i)`: how much of letter `i` is drawn |
| `width(text, size)` | how wide a word is |
| `print({ [PAPER]: BLUE, … }, () => { … })` | the same drawing with other inks |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |
| `inside(d, () => { … })` | only what is inside the shape can be seen |

**Time**

| Tool | What it does |
|---|---|
| `steps(t, start, beat, move)` | 0, 1, 2… with a rest at each number. `move`: which part of the beat it moves |
| `pop(t, start, dur)` | 0 to 1, going a little too far |
| `ramp(t, start, dur)`, `ease(x)` | 0 to 1, straight or soft |
| `mix(a, b, k)` | from one number, or list, to another |

**Inks ready to use:** `RED`, `BLUE`, `YELLOW`, `BLACK`, `PAPER`, `GREY`, `PINK`, `MINT`

## 3. Take things apart

| Subject | Parts |
|---|---|
| Cup | half a circle, a ring, a bar |
| House | square, triangle, a tile for each window |
| Fish | two quarters, a triangle, a disc |
| Tree | a bar, and three half circles one above another |
| Car | a bar, a quarter for the roof, two discs with a hole |
| Face | half in paper, half in colour, a disc, half a disc, a bar |
| Bird | half a circle, a quarter for the wing, a small triangle |
| Lamp | half a circle, a line, a triangle of light in yellow with `over: true` |

## 4. Choose the composition

| To say | Use |
|---|---|
| Here is the product | big red disc off centre, the product in front, a vertical bar at one side |
| We build | loose parts that fit together on the beat |
| An event, a date | a huge number, a diagonal bundle of lines, small text at its foot |
| Many services | a wall of tiles, and one of them opens |
| Day and night, before and after | the same poster printed twice, with `print` |
| Goodbye | small text above, name in big letters, a row of tiles, a black band with the website |

## 5. Prompts to copy

**A coffee shop**
> Use the bauhaus skill. Vertical 6-second video for a coffee shop: half a circle becomes a cup, a ring becomes its handle, steam made of arcs, and "good morning" drawn letter by letter.

**An architecture studio**
> Use the bauhaus skill. Animated poster for my architecture studio: a house built with one square, one triangle and four tiles, then our name and website. 8 seconds, 1080x1920.

**A concert**
> Use the bauhaus skill. Poster for a jazz night: a trumpet made of a ring, a bar and a triangle. On each note, the tiles of the floor turn. Then the date, very big, in red.

**An online shop**
> Use the bauhaus skill. A wall of tiles turns. One of them opens and shows a chair, another a lamp, another a clock, all geometric. The rest close, and leave the name of the shop.

**A still**
> Use the bauhaus skill. One vertical poster about the sea: two blue half circles for the waves, a red disc for the sun, a triangle for the sail, and the word "summer".

To correct a result, name the shape and the change: "the disc more to the left", "no grain on the bar", "swap blue for black in the title", "tiles turn slower".

## 6. If it does not look right

| You see | Do this |
|---|---|
| It looks like a children's toy | Bigger differences in size, more black, more empty paper |
| It looks like an app icon | Add grain to two or three shapes, a bundle of lines, and break the symmetry |
| It is a mess | Take away a third of the shapes, and line up the edges of the others |
| Thin lines between tiles | Use whole numbers for their place and size |
| It moves too softly | `steps` in place of `ease`, and rest at least half of each beat |
| A letter is missing | It has an accent, or a sign that is not in the alphabet. Add it to `ABC` in `form.js`: `[width, path]` |
