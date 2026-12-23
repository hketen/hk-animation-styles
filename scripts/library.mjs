// Every style of every source in one list: { no, name, category, look, source, key, href }.
// Numbers: 01–89 Remotion styles of this repo, 1000 + n cpp-3d-styles, 2000s explainer-video, 3000s lemo-opuscar,
// 4000s claude-animation-skills, 5000s papercraft, 6000s html-video. Styles kept elsewhere are listed in sources/<source>.tsv.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(path.join(root, p), "utf8");

export const CATEGORIES = [
  "Drawing and sketch", "Painting", "Cartoon", "Paper", "Print and poster", "Graphic design", "Craft and textile", "Puppets and toys",
  "3D objects", "Places and buildings", "Nature and weather", "Light and optics", "Film and mood", "Games and pixels", "Screens and products",
  "How it works", "Charts and data", "Maps and history", "Space and science", "Surreal and abstract",
];

const REMOTION = {
  "Drawing and sketch": "01 02 05 08 09 10 13", Painting: "11", Cartoon: "16 17 21 22", Paper: "23 24 25 51", "Print and poster": "28 29 31 33",
  "Graphic design": "34 39", "Craft and textile": "35", "Puppets and toys": "27 58 62", "3D objects": "59", "Places and buildings": "57",
  "Film and mood": "70 71", "Games and pixels": "64", "Screens and products": "84", "How it works": "06 52", "Light and optics": "85",
  "Maps and history": "80", "Space and science": "81", "Surreal and abstract": "87 89",
};
const remotionCategory = Object.fromEntries(Object.entries(REMOTION).flatMap(([c, l]) => l.split(" ").map((n) => [n, c])));

const CPP = {
  Materials: "3D objects", Sculpture: "3D objects", Paper: "Paper", Puppetry: "Puppets and toys", Nature: "Nature and weather", Atmosphere: "Nature and weather",
  Painting: "Painting", Optics: "Light and optics", Textile: "Craft and textile", Cinematography: "Film and mood", Surrealism: "Surreal and abstract",
  Graphics: "Graphic design", Architecture: "Places and buildings", Science: "Space and science", Print: "Print and poster",
};

export const sources = JSON.parse(read("sources/sources.json"));
const fill = (s, key) => s.replaceAll("{key}", key);

const remotion = [...read("src/catalog.ts").matchAll(/^\s*s\("(\d\d)", "([a-z0-9-]+)", "([^"]+)", "[^"]+", "([^"]+)", "[^"]*", "([^"]+)", (.+)\),?$/gm)].map(([, no, slug, name, look, file, component]) => ({
  no, name, look, file: `src/styles/${file}`, component, category: remotionCategory[no], source: "animation-styles", key: `${no}-${slug}`, href: `media/videos/${no}_${slug.replaceAll("-", "_")}.mp4`,
}));
const cpp = readdirSync(path.join(root, "cpp/library/recipes")).map((f) => {
  const r = JSON.parse(read(`cpp/library/recipes/${f}`));
  return { no: String(1000 + r.number), name: r.style, look: r.recipe.signature, category: CPP[r.recipe.family], source: "cpp-3d-styles", key: String(r.number), href: `cpp/library/stills/${r.number}.webp` };
});
const listed = Object.entries(sources).filter(([, s]) => s.page).flatMap(([source, s]) =>
  read(`sources/${source}.tsv`).trimEnd().split("\n").map((line) => {
    const [no, key, category, name, look] = line.split("\t");
    return { no, name, look, category, source, key, href: `${s.repo}/blob/${s.commit}/${fill(s.page, key)}` };
  }),
);

export const styles = [...remotion, ...cpp, ...listed].sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.no - b.no);
export const picture = (s) => `media/stylebook/${s.no}.jpg`;
export const howTo = (s) => sources[s.source].use.map((l) => fill(l, s.key));
export const pathsOf = (s) => sources[s.source].paths.map((p) => fill(p, s.key));

const seen = new Set();
for (const s of styles) {
  if (!CATEGORIES.includes(s.category)) throw new Error(`${s.no} ${s.name}: unknown category "${s.category}"`);
  if (!s.name || !s.look || seen.has(s.no)) throw new Error(`${s.no}: missing name or look, or the number is used twice`);
  if (!s.href.startsWith("http") && !existsSync(path.join(root, s.href))) throw new Error(`${s.no}: missing ${s.href}`);
  seen.add(s.no);
}
