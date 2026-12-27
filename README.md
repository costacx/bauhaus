# Bauhaus

**A Bauhaus-style animation skill for AI agents.** Posters of the 1920s that build themselves: circles, squares and triangles, red, blue, yellow and black on raw paper, airbrush grain, tiles that turn on the beat, and letters made of bars and arcs. All in code: no image generator, no footage, no fonts.

<p align="center"><img src="media/demo.webp" width="300" alt="A circle, a square and a triangle roll together and become a robot, a poster builds itself around it and changes its inks, and a wall of tiles brings the signature"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A circle, a square and a triangle arrive and roll. They fit together: the square is a head, the triangle is a body, and the circle is the sun behind them. The poster builds itself around the robot, which waves. In the second row the same poster is printed with other inks, a wall of tiles covers it, and the tiles leave the signature.

## Install

```bash
npx skills add costacx/bauhaus
```

Or copy `skills/bauhaus/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the bauhaus skill. Vertical 6-second video for a coffee shop: half a circle becomes a cup, a ring becomes its handle, steam made of arcs, and "good morning" drawn letter by letter.

> Use the bauhaus skill. Animated poster for my architecture studio: a house built with one square, one triangle and four tiles, then our name and website. 8 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/bauhaus/MANUAL.md).

## What it does

- **Three shapes and their parts:** circles, quarters, rings, bars and triangles, cut exactly.
- **Airbrush grain** that gets denser in the direction you choose.
- **An alphabet of its own,** with small letters, numbers and signs, that draws itself stroke by stroke. No font files.
- **Six tiles** that turn, and fill a corner or the whole page.
- **Second printing:** the same poster with other inks, in one line.
- **Machine movement:** a step, a rest, a step, always on the beat.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The poster with the robot](media/frame-1.jpg) | ![The same poster in other inks](media/frame-2.jpg) | ![The signature](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/bauhaus/scripts/requirements.txt
python3 skills/bauhaus/scripts/capture.py skills/bauhaus/assets sheet   # contact sheet
python3 skills/bauhaus/scripts/capture.py skills/bauhaus/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/bauhaus/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the name and the CostaCX brand.
