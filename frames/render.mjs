// Usage: node render.mjs --from 1 --to 3 --out ../clips/test.mp4 [--concurrency 8]
// Reads ../design/storyboard.json, renders scenes from..to (3 s each, 1920x1080, 30 fps, no audio).
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; };
const from = +arg("from", 1), to = +arg("to", from), out = path.resolve(here, arg("out", `../clips/scenes_${from}-${to}.mp4`));
const conc = arg("concurrency", "8");
const props = path.join(here, ".props.json");
writeFileSync(props, JSON.stringify({ from, to, scenes: JSON.parse((await import("node:fs")).readFileSync(path.join(here, "../design/storyboard.json"), "utf8")) }));
const t0 = Date.now();
const r = spawnSync(path.join(here, "node_modules/.bin/remotion"), ["render", "src/index.ts", "Storyboard", out, `--props=${props}`, "--codec=h264", "--crf=18", "--muted", `--concurrency=${conc}`, "--log=warn"], { cwd: here, stdio: "inherit" });
if (r.status !== 0) { console.error('render FAILED'); process.exit(r.status ?? 1); }
const secs = (Date.now() - t0) / 1000, frames = (to - from + 1) * 90;
console.log(`rendered scenes ${from}-${to}: ${frames} video frames in ${secs.toFixed(1)} s = ${(secs / frames).toFixed(3)} s/frame, ${(secs / (to - from + 1)).toFixed(1)} s/scene -> ${out}`);
process.exit(r.status ?? 1);
