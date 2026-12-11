// Usage: node render_batch.mjs            -> renders the next missing batch (10 scenes = 30 s) as ../clips/clip_XX.mp4
//        node render_batch.mjs --batch 3  -> renders that batch only if its clip does not exist yet
// Batch N covers scenes (N-1)*10+1 .. N*10, limited to scenes present in design/storyboard.json.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const sb = JSON.parse(readFileSync(path.join(here, "../design/storyboard.json"), "utf8"));
const maxId = Math.max(...sb.map((s) => s.id)), SIZE = 10;
const clip = (n) => path.join(here, `../clips/clip_${String(n).padStart(2, "0")}.mp4`);
const i = process.argv.indexOf("--batch");
let n = i > 0 ? +process.argv[i + 1] : 1;
if (i < 0) while (existsSync(clip(n))) n++;
const from = (n - 1) * SIZE + 1, to = Math.min(n * SIZE, maxId);
if (from > maxId) { console.log(`nothing to render: storyboard ends at scene ${maxId}`); process.exit(0); }
if (existsSync(clip(n))) { console.log(`skip: ${clip(n)} already exists`); process.exit(0); }
const t0 = Date.now();
const r = spawnSync("node", ["render.mjs", "--from", String(from), "--to", String(to), "--out", clip(n)], { cwd: here, stdio: "inherit" });
if (r.status !== 0) { console.error("batch FAILED"); process.exit(1); }
console.log(`BATCH ${n} DONE: scenes ${from}-${to}, ${((Date.now() - t0) / 1000).toFixed(1)} s total -> ${clip(n)}`);
