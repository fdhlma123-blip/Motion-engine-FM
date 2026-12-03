import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import type {Project} from "./types.js";
import {createPlan} from "./planner.js";
import {writeMotionCanvasProject} from "./adapters/motion-canvas.js";

const input = process.argv[2];
const output = process.argv[3] ?? "motion-canvas-project";
if (!input) {
  console.error("Usage: npm run scaffold -- examples/project.json [output-directory]");
  process.exit(2);
}
const project = JSON.parse(await readFile(resolve(input), "utf8")) as Project;
const plan = createPlan(project);
const includeGplFfmpegExporter = process.argv.includes("--with-ffmpeg-exporter");
const files = await writeMotionCanvasProject(project, plan, resolve(output), {includeGplFfmpegExporter});
console.log(JSON.stringify({output: resolve(output), files, ffmpegExporter: includeGplFfmpegExporter ? "enabled (GPLv3)" : "not installed"}, null, 2));
