# hk-animation-styles

The animation style catalog of the hk-* video pipeline. The main 39 styles are drawn in code (SVG or canvas) with [Remotion](https://www.remotion.dev) and redraw the same 5-second story, so styles can be compared side by side: a kettle pours chai into a clay cup and steam rises.

`hk-director` picks a style from here and only that style's code is copied into the video project. Agents follow [SKILL.md](SKILL.md): picking a style (section 1), porting it into another project (section 6), adding a new one (section 7, numbers from 90 up), using a C++ 3D style (section 9).

## Use

```bash
git clone https://github.com/hketen/hk-animation-styles.git
cd hk-animation-styles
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

**[STYLES.md](STYLES.md)** is the style book: every number and name with its picture.

- **39 Remotion styles** (`33`): the chosen style's code is copied into the video project.
- **630 C++ 3D styles** (`cpp-503`): six-second 3D scenes in `cpp/`, rendered to a clip and placed in the edit. They need Bash, Python 3, clang++ and FFmpeg; `SKILL.md` section 9 has the commands.

## Honest limits
- **Everything is drawn in code.** Claymation, Brick toy, Glass product, Low-poly island and Lidar survey only *imitate* 3D or real materials, using a small 3D renderer written from scratch. There's no real clay, plastic or glass, and no 3D software.
- **The 3D-look styles render slightly softer** than the others at full size, because they're drawn on a smaller canvas and enlarged. You can ask the agent to render them sharper; it takes about twice as long.
- **It's one short scene, not a whole film.** Each style is built for a 5-second shot with one action. Longer stories work, but they need new beats, which takes more back and forth.
- **Silent.** There's no music or voice. Add sound in your video editor.
- **New objects take a few rounds.** The agent has to redraw your object in each style's look. Simple, clear shapes (a pot, a jar, a can, a plant) work best.
- **Style names describe a technique, not a brand.** "Brick toy" is a generic toy brick, and "Pixel art RPG" is an original scene, not a copy of any game.

## Reference repos

- [deenukhan/animation-styles](https://github.com/deenukhan/animation-styles): Remotion styles 01–89 and the render scripts. MIT, © 2026 Deenu Khan ([LICENSE](LICENSE)). It took its list of style names from lemo-opuscar, mg-styles-15, awesome-claude-5-5-videos and [Animaker](https://www.animaker.com/blog/types-of-animations/).
- [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles): everything in `cpp/`. MIT, © 2026 petergpt and contributors ([cpp/LICENSE](cpp/LICENSE)).

Both licence files stay with the code they cover. Remotion and the Google Fonts used by some styles keep their own licences (Remotion is free for individuals and teams of up to 3).
