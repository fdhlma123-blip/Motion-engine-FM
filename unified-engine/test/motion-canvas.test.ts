import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import type {Project} from "../src/types.js";
import {createPlan} from "../src/planner.js";
import {generateMotionCanvasProject} from "../src/adapters/motion-canvas.js";

test("generates a Motion Canvas scene per planned scene and synchronized SRT", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/arabic-short.json", import.meta.url), "utf8")) as Project;
  const plan = createPlan(project);
  const files = generateMotionCanvasProject(project, plan);
  assert.ok(files["src/project.ts"]);
  assert.ok(files["src/env.d.ts"]);
  assert.ok(files["src/scenes/01-intro.tsx"]);
  assert.ok(files["src/scenes/02-learning.tsx"]);
  assert.ok(files["src/scenes/03-result.tsx"]);
  assert.match(files["src/project.ts"]!, /audio: "assets\/voice.wav"/);
  assert.match(files["src/project.ts"]!, /name: "arabic-short-001"/);
  assert.match(files["vite.config.ts"]!, /output:"out"/);
  assert.match(files["subtitles.srt"]!, /00:00:03,000 --> 00:00:07,000/);
  assert.match(files["src/scenes/01-intro.tsx"]!, /كيف يستطيع الذكاء الاصطناعي/);
  assert.match(files["src/scenes/01-intro.tsx"]!, /textDirection={"rtl"}/);
  assert.match(files["src/scenes/01-intro.tsx"]!, /waitFor\(2\.400\)/);
  assert.match(files["src/scenes/02-learning.tsx"]!, /Circle/);
});

test("preserves narration duration gaps with blank timeline scenes", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/arabic-short.json", import.meta.url), "utf8")) as Project;
  project.cues[1]!.startMs = 3500;
  project.scenes[1]!.cueIds = ["b"];
  const plan = createPlan(project);
  const files = generateMotionCanvasProject(project, plan);
  assert.ok(files["src/scenes/02-gap.tsx"]);
  assert.match(files["src/scenes/02-gap.tsx"]!, /waitFor\(0\.500\)/);
});

test("enables the GPLv3 FFmpeg exporter only when explicitly requested", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/arabic-short.json", import.meta.url), "utf8")) as Project;
  const files = generateMotionCanvasProject(project, createPlan(project), {includeGplFfmpegExporter: true});
  assert.match(files["package.json"]!, /"@motion-canvas\/ffmpeg": "3\.17\.2"/);
  assert.match(files["vite.config.ts"]!, /ffmpeg\(\)/);
  assert.match(files["README.md"]!, /GPLv3/);
});

test("does not silently process scenes assigned to another renderer", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/arabic-short.json", import.meta.url), "utf8")) as Project;
  project.scenes[0]!.renderer = "manim";
  assert.throws(() => generateMotionCanvasProject(project, createPlan(project)), /cannot render/);
});
