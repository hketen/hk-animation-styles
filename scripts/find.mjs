#!/usr/bin/env node
// npm run find -- <words>                      styles whose name, look or category match, best first
// npm run get -- <number> [folder]             the code of one style, to look at: prints where it is and how to use it
// npm run add -- <numbers> <your project>      copies styles into <your project>/hk-styles, e.g. 33,3021 ~/films/rain
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { howTo, pathsOf, root, sources, styles } from "./library.mjs";

const [mode, ...args] = process.argv.slice(2);
const stop = (message) => { console.error(message); process.exit(2); };
const fromUser = (p) => path.resolve(process.env.INIT_CWD ?? ".", p.replace(/^~(?=$|\/)/, homedir()));
const licence = (s) => sources[s.source].licence.replace(/ \(\[[^\]]+\]\([^)]+\)\)/g, "");
const byNumber = (no) => styles.find((s) => /^\d+$/.test(no) && Number(s.no) === Number(no)) ?? stop(`No style ${no}. Search with: npm run find -- <words>`);

/** Matching styles, best first: a word counts 3 in the name, 2 in the category, 1 in the look. */
const find = (query) => {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);
  const hit = (text, w) => new RegExp(`\\b${w}`, "i").test(text);
  return styles
    .map((s) => ({ s, score: words.reduce((n, w) => n + (hit(s.name, w) ? 3 : 0) + (hit(s.category, w) ? 2 : 0) + (hit(s.look, w) ? 1 : 0), 0) }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .map((x) => x.s);
};

/** Downloads one style of an outside source at its fixed commit (only its own folders) and returns the clone's folder. */
const download = (s, dir = path.join(homedir(), ".cache/hk-animation-styles", s.source)) => {
  const { repo, commit } = sources[s.source];
  const git = (...a) => execFileSync("git", ["-C", dir, ...a], { stdio: ["ignore", "ignore", "inherit"] });
  if (!existsSync(path.join(dir, ".git"))) {
    mkdirSync(dir, { recursive: true });
    git("init", "-q");
    git("remote", "add", "origin", `${repo}.git`);
    git("sparse-checkout", "init", "--cone");
  }
  git("sparse-checkout", "add", ...pathsOf(s));
  git("fetch", "-q", "--depth", "1", "--filter=blob:none", "origin", commit);
  git("checkout", "-q", commit);
  return dir;
};
const extractCpp = (s, dest) => execFileSync("python3", [path.join(root, "cpp/scripts/styles.py"), "extract", s.key, dest], { stdio: ["ignore", "ignore", "inherit"] });

const get = (no, folder) => {
  const s = byNumber(no);
  console.log(`${s.no} · ${s.name} (${s.category})\n${s.look}\nRef: ${sources[s.source].repo}\nLicence: ${licence(s)}\n`);
  if (s.source === "animation-styles") return console.log(`In this repo: ${s.component} in ${s.file}\nPreview: npm run render -- ${s.no}`);
  if (s.source === "cpp-3d-styles") {
    const dest = fromUser(folder ?? `style-${s.no}`);
    extractCpp(s, dest);
    return console.log(`Extracted to ${dest}\n- Read its README.md, then: bash run.sh --preview <frame>, or bash run.sh for the clip.`);
  }
  const dir = download(s, folder && fromUser(folder));
  console.log(`Downloaded to ${dir}\n${howTo(s).map((l) => `- ${l}`).join("\n")}\nThis is ${s.source}'s code: read what you run.`);
};

/** A local style's file and everything it imports from this repo; packages it needs go into `packages`. */
const closure = (file, packages, seen = new Set()) => {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const [, spec] of readFileSync(path.join(root, file), "utf8").matchAll(/from "([^"]+)"/g)) {
    if (!spec.startsWith(".")) { packages.add(spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/")); continue; }
    const base = path.join(path.dirname(file), spec);
    closure([".ts", ".tsx"].map((e) => base + e).find((f) => existsSync(path.join(root, f))), packages, seen);
  }
  return seen;
};

const add = (...list) => {
  const target = fromUser(list.pop());
  const wanted = list.join(",").split(",").filter(Boolean).map(byNumber);
  if (!wanted.length) stop("Which styles? npm run add -- 33,3021 ~/your/project");
  if (!existsSync(target) || !statSync(target).isDirectory()) stop(`${target} is not a folder. The last word must be your project's folder.`);
  if (target === root) stop("That is this repo itself. Give the folder of your own project.");

  const home = path.join(target, "hk-styles");
  // Files that are already there stay as they are, so your changes survive adding the same style again
  const copy = (from, to) => existsSync(from) && cpSync(from, path.join(home, to), { recursive: true, force: false });
  const packages = new Set();
  for (const s of wanted) {
    if (s.source === "animation-styles") {
      const files = closure(s.file, packages);
      if (s.component.startsWith("glView")) closure("src/styles/3d/view.tsx", packages, files);
      for (const f of [...files, "LICENSE"]) copy(path.join(root, f), `${s.source}/${f}`);
    } else if (s.source === "cpp-3d-styles") {
      const dest = path.join(home, s.source, s.no);
      if (!existsSync(dest)) { mkdirSync(path.dirname(dest), { recursive: true }); extractCpp(s, dest); }
      copy(path.join(root, "cpp/LICENSE"), `${s.source}/LICENSE`);
    } else {
      const dir = download(s);
      // Not their AGENTS.md, CLAUDE.md or README.md: an agent in your project would take those as its own instructions
      for (const p of [...pathsOf(s), ...(sources[s.source].files ?? [])]) copy(path.join(dir, p), `${s.source}/${p}`);
      copy(path.join(root, `sources/licences/${s.source}.txt`), `${s.source}/LICENSE.txt`);
    }
    console.log(`+ ${s.no} ${s.name} → hk-styles/${s.source}`);
  }

  const listFile = path.join(home, "styles.json");
  const before = existsSync(listFile) ? JSON.parse(readFileSync(listFile, "utf8")) : [];
  const all = styles.filter((s) => before.includes(s.no) || wanted.includes(s));
  writeFileSync(listFile, `${JSON.stringify(all.map((s) => s.no))}\n`);
  const use = (s) =>
    s.source === "animation-styles" ? [`Remotion component \`${s.component}\` in \`${s.source}/${s.file}\`${s.component.startsWith("glView") ? ` (\`glView\` is in \`${s.source}/src/styles/3d/view.tsx\`)` : ""}. Composed for 1080×1350, 30 fps, 150 frames; its story and timing are in \`${s.source}/src/story.ts\`.`]
    : s.source === "cpp-3d-styles" ? [`C++ scene in \`${s.source}/${s.no}\`: read its README.md, then \`bash run.sh --preview <frame>\` or \`bash run.sh\` for the clip.`]
    : [`Run these from \`hk-styles/${s.source}\`:`, ...howTo(s)];
  const guides = all.some((s) => s.source === "lemo-opuscar");
  writeFileSync(path.join(home, "README.md"), `# Styles in this project

Added with [hk-animation-styles](https://github.com/hketen/hk-animation-styles). The scenes are samples: keep the technique, replace the subject and the words. It is other people's code: read what you run, and keep the licence files.
${guides ? "\n**Lemo-Opuscar's `*.md` guides are for making your own films. Do not publish them: leave `hk-styles/lemo-opuscar/**/*.md` out of a public repo.**\n" : ""}
${all.map((s) => `## ${s.no} · ${s.name}\n\n${s.look}\n\n- Source: [${s.source}](${sources[s.source].repo}), ${licence(s)}\n${use(s).map((l) => `- ${l}`).join("\n")}\n`).join("\n")}`);

  console.log(`\n${all.length} style${all.length > 1 ? "s" : ""} in ${home}. How to use each: hk-styles/README.md`);
  if (guides) console.log("Note: Lemo-Opuscar's guides are for your own films; keep them out of a public repo (see hk-styles/README.md).");
  const pkgFile = path.join(target, "package.json");
  const pkg = existsSync(pkgFile) ? JSON.parse(readFileSync(pkgFile, "utf8")) : {};
  const missing = [...packages].filter((p) => !pkg.dependencies?.[p] && !pkg.devDependencies?.[p]);
  if (missing.length) console.log(`Your project still needs: ${missing.join(", ")} (all @remotion/* packages in one version)`);
};

if (mode === "find" && args.length) {
  const all = find(args.join(" "));
  for (const s of all.slice(0, 12)) console.log(`${s.no.padEnd(5)}${s.name} [${s.category}] ${s.look} (${s.source})`);
  console.log(all.length ? `\n${all.length} match${all.length > 1 ? "es" : ""}. Picture: media/stylebook/<number>.jpg · Code: npm run get -- <number>` : "No match. Try a material, a light or a medium.");
} else if (mode === "get" && args.length) get(...args);
else if (mode === "add" && args.length > 1) add(...args);
else stop("npm run find -- <words>\nnpm run get -- <number> [folder]\nnpm run add -- <number,number> <your project>");
