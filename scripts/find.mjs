#!/usr/bin/env node
// npm run find -- <words>            styles whose name, look or category match, best first
// npm run get -- <number> [folder]   the code of one style: prints where it is and how to use it
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { howTo, pathsOf, root, sources, styles } from "./library.mjs";

const [mode, ...args] = process.argv.slice(2);

/** Matching styles, best first: a word counts 3 in the name, 2 in the category, 1 in the look. */
export const find = (query) => {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);
  const hit = (text, w) => new RegExp(`\\b${w}`, "i").test(text);
  return styles
    .map((s) => ({ s, score: words.reduce((n, w) => n + (hit(s.name, w) ? 3 : 0) + (hit(s.category, w) ? 2 : 0) + (hit(s.look, w) ? 1 : 0), 0) }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .map((x) => x.s);
};

const get = (no, folder) => {
  const s = styles.find((x) => Number(x.no) === Number(no));
  if (!s) throw new Error(`no style ${no}; try: npm run find -- <words>`);
  const src = sources[s.source];
  console.log(`${s.no} · ${s.name} (${s.category})\n${s.look}\nRef: ${src.repo}\nLicence: ${src.licence.replace(/\[[^\]]+\]\(([^)]+)\)/g, "$1")}\n`);
  if (s.source === "animation-styles") {
    return console.log(`In this repo: find "${s.key.slice(3)}" in src/catalog.ts for its file.\nPreview: npm run render -- ${s.no}`);
  }
  if (s.source === "cpp-3d-styles") {
    const dest = path.resolve(process.env.INIT_CWD ?? ".", folder ?? `style-${s.no}`);
    return execFileSync("python3", [path.join(root, "cpp/scripts/styles.py"), "extract", s.key, dest], { stdio: "inherit" });
  }
  const dir = folder ? path.resolve(process.env.INIT_CWD ?? ".", folder) : path.join(homedir(), ".cache/hk-animation-styles", s.source);
  const git = (...a) => execFileSync("git", ["-C", dir, ...a], { stdio: ["ignore", "ignore", "inherit"] });
  if (!existsSync(path.join(dir, ".git"))) {
    mkdirSync(dir, { recursive: true });
    git("init", "-q");
    git("remote", "add", "origin", `${src.repo}.git`);
    git("sparse-checkout", "init", "--cone");
  }
  git("sparse-checkout", "add", ...pathsOf(s));
  git("fetch", "-q", "--depth", "1", "--filter=blob:none", "origin", src.commit);
  git("checkout", "-q", src.commit);
  console.log(`Downloaded to ${dir}\n${howTo(s).map((l) => `- ${l}`).join("\n")}\nThis is ${s.source}'s code: read what you run.`);
};

if (mode === "find" && args.length) {
  const all = find(args.join(" "));
  for (const s of all.slice(0, 12)) console.log(`${s.no.padEnd(5)}${s.name} [${s.category}] ${s.look} (${s.source})`);
  console.log(all.length ? `\n${all.length} match${all.length > 1 ? "es" : ""}. Picture: media/stylebook/<number>.jpg · Code: npm run get -- <number>` : "No match. Try a material, a light or a medium.");
} else if (mode === "get" && args.length) get(...args);
else {
  console.error("npm run find -- <words>  |  npm run get -- <number> [folder]");
  process.exit(2);
}
