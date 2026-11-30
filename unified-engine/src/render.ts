import {readFile} from "node:fs/promises";
import {dirname, resolve} from "node:path";
import type {Project} from "./types.js";
import {createPlan} from "./planner.js";
import {renderBrowserVideo} from "./adapters/browser.js";

const input = process.argv[2];
if (!input) {
  console.error("Usage: npm run render -- examples/project.json");
  process.exit(2);
}
const inputPath = resolve(input);
const project = JSON.parse(await readFile(inputPath, "utf8")) as Project;
const plan = createPlan(project);
const report = await renderBrowserVideo(project, plan, dirname(inputPath));
console.log(JSON.stringify(report, null, 2));
