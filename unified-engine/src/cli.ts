import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import type {Project} from "./types.js";
import {createPlan} from "./planner.js";

const file = process.argv[2];
if (!file) {
  console.error("Usage: npm run plan -- examples/project.json");
  process.exit(2);
}
const project = JSON.parse(await readFile(resolve(file), "utf8")) as Project;
console.log(JSON.stringify(createPlan(project), null, 2));
