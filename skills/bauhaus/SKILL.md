---
name: bauhaus
description: >-
  Builds Bauhaus-style geometric animations, videos, posters and lettering in code: circles, squares and triangles,
  primary colours and black on raw paper, airbrush grain, turning tiles and letters made of bars and arcs, exported as
  MP4 (vertical 9:16 or any size). Use when something should look like a 1920s modernist poster, constructivist or
  geometric design, or when the user asks for estilo Bauhaus, cartel geométrico o formas geométricas. Not for corporate
  flat illustration, or copies of known posters, artists or typefaces.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Bauhaus

A Bauhaus poster is **a machine with very few parts**: circle, square, triangle, and nothing that does no work. `assets/form.js` has the shapes, the spray and the alphabet, `assets/stage.js` the paper and the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Everything is a circle, a square, a triangle, or a part of one.** If a thing needs a free curve, simplify it.
2. **Red, blue, yellow, black and paper.** One small touch of another colour at most, and always in the same place.
3. **Parts fit exactly.** Work on a grid: tiles of 100 or 120, rings that share their centre, bars that end where another begins.
4. **One big shape rules,** usually a red disc, off centre. The rest is clearly smaller.
5. **Grain on some shapes, not on all.** About half stay flat. It always gets darker towards the same corner.
6. **Small letters, left aligned, with a black bar.** Two sizes of text, no more. One or two letters in colour.
7. **It moves like a machine:** quarter turns, straight slides, growing arcs. A step, and a rest.

## Steps

1. **Take the subject apart.** Say which circle, which square and which triangle it is made of. That is the script: first the loose parts, then the object, then the poster.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw the finished poster first,** still. If it does not work still, moving it will not help.
4. **Then decide how each part arrives,** in `draw(t)`, back to front, with 0.05 to 0.1 seconds between neighbours.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/cup.js` is a second, shorter scene.

## How it moves

- **The clock is `steps(t, start, 0.5)`:** 0, 1, 2, with a rest at each number. Multiply by `Math.PI / 2` to turn a quarter on each beat.
- **Neighbours turn in opposite directions,** like gears: `i % 2 ? b : -b`.
- **Shapes grow by their own geometry:** a bar by its length, a ring by its angle, a disc by its radius. They never fade in.
- **Letters are drawn** with `k`, one after another.
- **Loose parts** come in from different sides and stop dead, with `pop`.
- **Change scene** with other inks (`print`), with a disc that grows, or with a wall of tiles.

## Before rendering

- [ ] The subject is recognised in one second, with so few parts.
- [ ] There is empty paper: a third of the page or more, except behind a wall of tiles.
- [ ] No two neighbours have the same colour.
- [ ] Every word can be read, and yellow letters are big.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy known posters, paintings, chairs or logos of the school or its teachers, or say that the work is theirs.
- Add gradients, shadows on the ground, rounded corners or perspective.
- Fill the page with shapes that mean nothing.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. There are no fonts and no downloads. The alphabet has small letters, numbers and `. , - ! % +`. For accents, add them to `ABC` in `form.js`.
