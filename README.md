# hk-animation-styles

The animation style catalog of the hk-* video pipeline. Each style is drawn in code (SVG or canvas) with [Remotion](https://www.remotion.dev) and redraws the same 5-second story, so styles can be compared side by side: a kettle pours chai into a clay cup and steam rises.

`hk-director` picks a style from here and only that style's code is copied into the video project. Agents follow [SKILL.md](SKILL.md): picking a style (section 1), porting it into another project (section 6), adding a new one (section 7, numbers from 90 up).

## Use

```bash
npm install          # once, Node 18+
```

| What | Command | Result |
|---|---|---|
| See the list of styles | `npm run list` | numbers, names and a one-line description |
| Quick preview of style 33 | `npm run render -- 33` | `out/33-ukiyo-e_preview.mp4` (720×900) |
| Full-size video | `npm run render -- 33 --final` | `out/33-ukiyo-e.mp4` (2160×2700) |
| 6 still frames to check | `npm run render -- 33 --frames` | `out/33-ukiyo-e_frames/` |
| Every style | `npm run render -- all` | 39 previews |
| Edit live in your browser | `npm run studio` | opens Remotion Studio |

A style can be named by number (`33`), slug (`ukiyo-e`) or part of it (`stained`). To make it available as a skill, link this folder into `~/.agents/skills` and `~/.claude/skills`.

## Styles

Click a style for its 720×900 preview (5 seconds, silent, 4:5).

### Drawn on a board

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/01_whiteboard.mp4?raw=true"><img src="media/thumbs/01_whiteboard.webp" width="180" alt="Whiteboard animation style"></a><br><b>01 · Whiteboard</b><br><sub>A marker hand draws black lines on a white board, then fills the cup with colour.</sub><br><sub>download: <a href="media/videos/01_whiteboard.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/02_chalkboard.mp4?raw=true"><img src="media/thumbs/02_chalkboard.webp" width="180" alt="Chalkboard animation style"></a><br><b>02 · Chalkboard</b><br><sub>Dusty coloured chalk on a green-black board in a wooden frame.</sub><br><sub>download: <a href="media/videos/02_chalkboard.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/05_notepad_doodle.mp4?raw=true"><img src="media/thumbs/05_notepad_doodle.webp" width="180" alt="Notepad doodle animation style"></a><br><b>05 · Notepad doodle</b><br><sub>Blue and red ballpoint doodles on lined, spiral-bound notebook paper.</sub><br><sub>download: <a href="media/videos/05_notepad_doodle.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/06_blueprint.mp4?raw=true"><img src="media/thumbs/06_blueprint.webp" width="180" alt="Blueprint animation style"></a><br><b>06 · Blueprint</b><br><sub>White technical drawing on blueprint blue, with grid, dimensions and a title block.</sub><br><sub>download: <a href="media/videos/06_blueprint.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Hand-drawn and painted

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/08_hand_drawn.mp4?raw=true"><img src="media/thumbs/08_hand_drawn.webp" width="180" alt="Hand-drawn pencil sketch animation style"></a><br><b>08 · Hand-drawn pencil sketch</b><br><sub>Wobbly graphite lines and soft shading on warm paper, drawn on twos.</sub><br><sub>download: <a href="media/videos/08_hand_drawn.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/09_urban_sketch.mp4?raw=true"><img src="media/thumbs/09_urban_sketch.webp" width="180" alt="Urban sketch animation style"></a><br><b>09 · Urban sketch</b><br><sub>Loose ink lines with watercolour washes and a street in the background.</sub><br><sub>download: <a href="media/videos/09_urban_sketch.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/10_crayon_book.mp4?raw=true"><img src="media/thumbs/10_crayon_book.webp" width="180" alt="Crayon book animation style"></a><br><b>10 · Crayon book</b><br><sub>Waxy crayon strokes like a child's colouring book, with a sun and crayons.</sub><br><sub>download: <a href="media/videos/10_crayon_book.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/11_watercolour.mp4?raw=true"><img src="media/thumbs/11_watercolour.webp" width="180" alt="Watercolour animation style"></a><br><b>11 · Watercolour</b><br><sub>Soft wet-edged washes and blooms on textured paper.</sub><br><sub>download: <a href="media/videos/11_watercolour.mp4?raw=true">preview</a></sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/13_one_line.mp4?raw=true"><img src="media/thumbs/13_one_line.webp" width="180" alt="One line animation style"></a><br><b>13 · One line</b><br><sub>A single unbroken white line draws everything on a bold flat colour.</sub><br><sub>download: <a href="media/videos/13_one_line.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/16_cel_line_boil.mp4?raw=true"><img src="media/thumbs/16_cel_line_boil.webp" width="180" alt="Cel line boil animation style"></a><br><b>16 · Cel line boil</b><br><sub>Classic frame-by-frame cel look: ink outlines that jitter (boil) every few frames.</sub><br><sub>download: <a href="media/videos/16_cel_line_boil.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Cartoon

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/17_flat_vector.mp4?raw=true"><img src="media/thumbs/17_flat_vector.webp" width="180" alt="Flat vector animation style"></a><br><b>17 · Flat vector</b><br><sub>Clean 2D flat shapes, bright colours and no outlines, like an explainer app.</sub><br><sub>download: <a href="media/videos/17_flat_vector.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/21_cel_anime_80s.mp4?raw=true"><img src="media/thumbs/21_cel_anime_80s.webp" width="180" alt="80s cel anime animation style"></a><br><b>21 · 80s cel anime</b><br><sub>Hard cel shading, a sunset sky and a city skyline, like an 80s anime still.</sub><br><sub>download: <a href="media/videos/21_cel_anime_80s.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/22_stick_figure.mp4?raw=true"><img src="media/thumbs/22_stick_figure.webp" width="180" alt="Stick figure animation style"></a><br><b>22 · Stick figure</b><br><sub>A white round-head stick figure pours the chai under one hanging lamp.</sub><br><sub>download: <a href="media/videos/22_stick_figure.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Paper and puppets

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/23_cut_out.mp4?raw=true"><img src="media/thumbs/23_cut_out.webp" width="180" alt="Cut-out collage animation style"></a><br><b>23 · Cut-out collage</b><br><sub>Paper shapes with torn edges and drop shadows, moved like a cut-out puppet.</sub><br><sub>download: <a href="media/videos/23_cut_out.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/24_red_papercut.mp4?raw=true"><img src="media/thumbs/24_red_papercut.webp" width="180" alt="Red papercut animation style"></a><br><b>24 · Red papercut</b><br><sub>Red cut paper with lacy patterns and flowers on a warm background.</sub><br><sub>download: <a href="media/videos/24_red_papercut.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/25_paper_pop_up.mp4?raw=true"><img src="media/thumbs/25_paper_pop_up.webp" width="180" alt="Paper pop-up animation style"></a><br><b>25 · Paper pop-up</b><br><sub>A pop-up book page: layered card that stands up with folds and shadows.</sub><br><sub>download: <a href="media/videos/25_paper_pop_up.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/27_shadow_puppet.mp4?raw=true"><img src="media/thumbs/27_shadow_puppet.webp" width="180" alt="Shadow puppet animation style"></a><br><b>27 · Shadow puppet</b><br><sub>Black puppets with cut-out holes on rods, lit from behind on a glowing screen.</sub><br><sub>download: <a href="media/videos/27_shadow_puppet.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Print and craft

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/28_woodcut.mp4?raw=true"><img src="media/thumbs/28_woodcut.webp" width="180" alt="Woodcut animation style"></a><br><b>28 · Woodcut</b><br><sub>Black and white relief print with gouged lines and rough edges.</sub><br><sub>download: <a href="media/videos/28_woodcut.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/29_engraving.mp4?raw=true"><img src="media/thumbs/29_engraving.webp" width="180" alt="Engraving animation style"></a><br><b>29 · Engraving</b><br><sub>Fine hatched lines like an old banknote, in a green ornamental frame.</sub><br><sub>download: <a href="media/videos/29_engraving.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/31_silkscreen_poster.mp4?raw=true"><img src="media/thumbs/31_silkscreen_poster.webp" width="180" alt="Silkscreen poster animation style"></a><br><b>31 · Silkscreen poster</b><br><sub>Flat ink layers, sunburst rays and slight misregistration, like a screen-printed poster.</sub><br><sub>download: <a href="media/videos/31_silkscreen_poster.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/33_ukiyo_e.mp4?raw=true"><img src="media/thumbs/33_ukiyo_e.webp" width="180" alt="Ukiyo-e animation style"></a><br><b>33 · Ukiyo-e</b><br><sub>Flat colour and ink outlines like a Japanese woodblock print, with clouds and blossom.</sub><br><sub>download: <a href="media/videos/33_ukiyo_e.mp4?raw=true">preview</a></sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/34_art_deco.mp4?raw=true"><img src="media/thumbs/34_art_deco.webp" width="180" alt="Art deco animation style"></a><br><b>34 · Art deco</b><br><sub>Gold lines, stepped frames and sunrays on deep teal, like a 1920s poster.</sub><br><sub>download: <a href="media/videos/34_art_deco.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/35_stained_glass.mp4?raw=true"><img src="media/thumbs/35_stained_glass.webp" width="180" alt="Stained glass animation style"></a><br><b>35 · Stained glass</b><br><sub>Coloured glass panes and black lead lines in an arched window.</sub><br><sub>download: <a href="media/videos/35_stained_glass.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Graphic and explainer

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/39_memphis_diorama.mp4?raw=true"><img src="media/thumbs/39_memphis_diorama.webp" width="180" alt="Memphis diorama animation style"></a><br><b>39 · Memphis diorama</b><br><sub>80s Memphis design: loud patterns, squiggles and a checkered floor in a little room.</sub><br><sub>download: <a href="media/videos/39_memphis_diorama.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/51_sticker_explainer.mp4?raw=true"><img src="media/thumbs/51_sticker_explainer.webp" width="180" alt="Sticker explainer animation style"></a><br><b>51 · Sticker explainer</b><br><sub>Die-cut stickers with white borders that pop in, with bold word stickers.</sub><br><sub>download: <a href="media/videos/51_sticker_explainer.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/52_math_diagram.mp4?raw=true"><img src="media/thumbs/52_math_diagram.webp" width="180" alt="Math diagram animation style"></a><br><b>52 · Math diagram</b><br><sub>A chalk-on-navy maths explainer: angles, points, a dotted pour path and a fill graph.</sub><br><sub>download: <a href="media/videos/52_math_diagram.mp4?raw=true">preview</a></sub></td></tr>
</table>

### 3D look

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/57_low_poly_island.mp4?raw=true"><img src="media/thumbs/57_low_poly_island.webp" width="180" alt="Low-poly island animation style"></a><br><b>57 · Low-poly island</b><br><sub>Faceted low-poly 3D: the cup sits on a tiny island with palm trees in a polygon sea.</sub><br><sub>download: <a href="media/videos/57_low_poly_island.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/58_brick_toy.mp4?raw=true"><img src="media/thumbs/58_brick_toy.webp" width="180" alt="Brick toy animation style"></a><br><b>58 · Brick toy</b><br><sub>Everything built from toy bricks and studs on a green baseplate.</sub><br><sub>download: <a href="media/videos/58_brick_toy.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/59_glass_product.mp4?raw=true"><img src="media/thumbs/59_glass_product.webp" width="180" alt="Glass product animation style"></a><br><b>59 · Glass product</b><br><sub>A clear glass kettle and cup lit like a product shot, with refraction and glow.</sub><br><sub>download: <a href="media/videos/59_glass_product.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/62_claymation.mp4?raw=true"><img src="media/thumbs/62_claymation.webp" width="180" alt="Claymation animation style"></a><br><b>62 · Claymation</b><br><sub>Lumpy plasticine shapes with fingerprints, stepped like stop-motion.</sub><br><sub>download: <a href="media/videos/62_claymation.mp4?raw=true">preview</a></sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/80_lidar_survey.mp4?raw=true"><img src="media/thumbs/80_lidar_survey.webp" width="180" alt="Lidar survey animation style"></a><br><b>80 · Lidar survey</b><br><sub>A glowing 3D point cloud, like a laser scan, in blue and gold.</sub><br><sub>download: <a href="media/videos/80_lidar_survey.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Cinema eras

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/70_silent_film.mp4?raw=true"><img src="media/thumbs/70_silent_film.webp" width="180" alt="Silent film animation style"></a><br><b>70 · Silent film</b><br><sub>Black and white 1920s film: grain, flicker, scratches and a stage curtain.</sub><br><sub>download: <a href="media/videos/70_silent_film.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/71_newsreel.mp4?raw=true"><img src="media/thumbs/71_newsreel.webp" width="180" alt="Newsreel animation style"></a><br><b>71 · Newsreel</b><br><sub>Sepia 1940s newsreel with a slanted headline banner and film damage.</sub><br><sub>download: <a href="media/videos/71_newsreel.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Screens and science

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/64_pixel_art_rpg.mp4?raw=true"><img src="media/thumbs/64_pixel_art_rpg.webp" width="180" alt="Pixel art RPG animation style"></a><br><b>64 · Pixel art RPG</b><br><sub>Chunky pixel sprites and stepped motion in a cosy room, with a game dialogue box.</sub><br><sub>download: <a href="media/videos/64_pixel_art_rpg.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/81_microscope.mp4?raw=true"><img src="media/thumbs/81_microscope.webp" width="180" alt="Microscope animation style"></a><br><b>81 · Microscope</b><br><sub>The chai seen through a microscope: a round lens view of bubbles and specks.</sub><br><sub>download: <a href="media/videos/81_microscope.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/84_hologram_hud.mp4?raw=true"><img src="media/thumbs/84_hologram_hud.webp" width="180" alt="Hologram HUD animation style"></a><br><b>84 · Hologram HUD</b><br><sub>A cyan sci-fi hologram with wireframes, readouts and a fill gauge.</sub><br><sub>download: <a href="media/videos/84_hologram_hud.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/85_circuit_board.mp4?raw=true"><img src="media/thumbs/85_circuit_board.webp" width="180" alt="Circuit board animation style"></a><br><b>85 · Circuit board</b><br><sub>A green circuit board where the chai flows along glowing copper traces.</sub><br><sub>download: <a href="media/videos/85_circuit_board.mp4?raw=true">preview</a></sub></td></tr>
</table>

### Abstract

<table>
<tr><td align="center" valign="top" width="25%"><a href="media/videos/87_liquid_motion.mp4?raw=true"><img src="media/thumbs/87_liquid_motion.webp" width="180" alt="Liquid motion animation style"></a><br><b>87 · Liquid motion</b><br><sub>Smooth, bouncy, glossy shapes that stretch and settle like liquid.</sub><br><sub>download: <a href="media/videos/87_liquid_motion.mp4?raw=true">preview</a></sub></td><td align="center" valign="top" width="25%"><a href="media/videos/89_generative_abstract.mp4?raw=true"><img src="media/thumbs/89_generative_abstract.webp" width="180" alt="Generative abstract animation style"></a><br><b>89 · Generative abstract</b><br><sub>Thousands of tiny strokes in a flow field that form the kettle, pour and cup.</sub><br><sub>download: <a href="media/videos/89_generative_abstract.mp4?raw=true">preview</a></sub></td></tr>
</table>

## Honest limits
- **Everything is drawn in code.** Claymation, Brick toy, Glass product, Low-poly island and Lidar survey only *imitate* 3D or real materials, using a small 3D renderer written from scratch. There's no real clay, plastic or glass, and no 3D software.
- **The 3D-look styles render slightly softer** than the others at full size, because they're drawn on a smaller canvas and enlarged. You can ask the agent to render them sharper; it takes about twice as long.
- **It's one short scene, not a whole film.** Each style is built for a 5-second shot with one action. Longer stories work, but they need new beats, which takes more back and forth.
- **Silent.** There's no music or voice. Add sound in your video editor.
- **New objects take a few rounds.** The agent has to redraw your object in each style's look. Simple, clear shapes (a pot, a jar, a can, a plant) work best.
- **Style names describe a technique, not a brand.** "Brick toy" is a generic toy brick, and "Pixel art RPG" is an original scene, not a copy of any game.

## Credits

Styles 01–89 and the render scripts come from [animation-styles](https://github.com/deenukhan/animation-styles) by Deenu Khan ([@neuraltech.ai](https://www.instagram.com/neuraltech.ai)), MIT licence. Its own credits:

The list of styles was put together from these public sources. **All the code and drawings in this repo are original**, written for this project. No code, artwork or prompts were copied from them.
- **lemo-opuscar**: the `styles/` folder of this open-source film-making repo (most of the style names)
- **mg-styles-15**: a list of 15 motion-graphics styles
- **awesome-claude-5-5-videos**: an atlas of video styles made with Claude
- **Animaker**: its list of [types of animation](https://www.animaker.com/blog/types-of-animations/)

## Licence

[MIT](LICENSE); the original copyright notice stays in every copy. Remotion and the Google Fonts used by some styles keep their own licences (Remotion is free for individuals and teams of up to 3).
