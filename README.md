# hk-animation-styles

**One picture book for animation styles made with code.** People keep publishing beautiful code-drawn styles, each in its own repo with its own numbering and its own way to run. Here they are in one table: find a look by its picture, note the number, get the code.

### → [Open the style book](STYLES.md): 889 styles, 20 categories, 7 sources

```bash
git clone https://github.com/hketen/hk-animation-styles.git
cd hk-animation-styles
npm run find -- ink rain     # search by words
npm run get -- 3021          # get the code of one style, its licence and how to preview it
npm run add -- 33,3021 ~/your/project   # copy styles into your own project
```

`add` puts the styles in `your/project/hk-styles/`, one folder per source, with their licences and a `README.md` that says how to use each. Adding more later keeps what is there, including your own changes.

`find`, `get` and `add` need Node 18+ and Git. Each style then needs what its own project uses (FFmpeg, a headless browser, Python or clang++); `get` tells you.

## What this repo adds

- **One table.** Number, category, picture, name, look and source, the same for every style.
- **One command.** `get` shows you a style's code and `add` copies it into your project. Only the chosen style is downloaded, at a fixed version, from its original repo.
- **A selection.** Only styles with working code and a clear licence. Near-duplicates, styles that need an image generator, and styles built on other people's footage or characters are left out.
- **An agent skill.** Link this folder into `~/.agents/skills` or `~/.claude/skills` and ask: *"Find me three styles for a rainy night story and make a 5-second film in the one I pick."* The rules are in [SKILL.md](SKILL.md).

## The 39 Remotion styles in this repo

Numbers 01–89 are Remotion components that live here (`npm install` once). Each redraws the same 5-second story, so they can be compared side by side.

| What | Command | Result |
|---|---|---|
| See the list of styles | `npm run list` | numbers, names and a one-line description |
| Quick preview of style 33 | `npm run render -- 33` | `out/33-ukiyo-e_preview.mp4` (720×900) |
| Full-size video | `npm run render -- 33 --final` | `out/33-ukiyo-e.mp4` (2160×2700) |
| 6 still frames to check | `npm run render -- 33 --frames` | `out/33-ukiyo-e_frames/` |
| Every style | `npm run render -- all` | 39 previews |
| Edit live in your browser | `npm run studio` | opens Remotion Studio |

### Limits of the 39 Remotion styles
- **Everything is drawn in code.** Claymation, Brick toy, Glass product, Low-poly island and Lidar survey only *imitate* 3D or real materials, using a small 3D renderer written from scratch. There's no real clay, plastic or glass, and no 3D software.
- **The 3D-look styles render slightly softer** than the others at full size, because they're drawn on a smaller canvas and enlarged. You can ask the agent to render them sharper; it takes about twice as long.
- **It's one short scene, not a whole film.** Each style is built for a 5-second shot with one action. Longer stories work, but they need new beats, which takes more back and forth.
- **Silent.** There's no music or voice. Add sound in your video editor.
- **New objects take a few rounds.** The agent has to redraw your object in each style's look. Simple, clear shapes (a pot, a jar, a can, a plant) work best.
- **Style names describe a technique, not a brand.** "Brick toy" is a generic toy brick, and "Pixel art RPG" is an original scene, not a copy of any game.

## Suggest a style

Know a repo with code-drawn styles? [Open an issue](https://github.com/hketen/hk-animation-styles/issues) with the link. It needs a permissive licence, working code and a picture.

## Reference repos

All credit for the styles goes to these projects:

- [deenukhan/animation-styles](https://github.com/deenukhan/animation-styles): the 39 Remotion styles. MIT, © 2026 Deenu Khan ([LICENSE](LICENSE)).
- [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles): 630 C++ 3D styles. MIT, © 2026 petergpt and contributors ([cpp/LICENSE](cpp/LICENSE)).
- [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video): 109 explainer styles. MIT, © 2026 Crazy Mei ([licence](sources/licences/explainer-video.txt)).
- [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar): 84 film styles. © 2026 SecondFirst Pty Ltd, trading as LemoLab: code MIT, pictures CC BY 4.0, guides CC BY-NC 4.0 with a permission for your own films ([licence](sources/licences/lemo-opuscar.txt)). Its guides are not copied here.
- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills): 15 styles. MIT, © 2026 Artem Novitckii ([licence](sources/licences/claude-animation-skills.txt)).
- [xikhar/papercraft](https://github.com/xikhar/papercraft): the papercraft world. MIT, © 2026 Shikhar ([licence](sources/licences/papercraft.txt)).
- [nexu-io/html-video](https://github.com/nexu-io/html-video): 11 title, quote and chart styles. Apache-2.0, © nexu-io, with designs from huashu-design and frontend-slides ([licence and attributions](sources/licences/html-video.txt)).

Remotion and the Google Fonts used by some styles keep their own licences (Remotion is free for individuals and teams of up to 3). This project is not affiliated with any of the above, nor with any channel, game or studio a style may remind you of.
