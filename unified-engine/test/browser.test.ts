import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import type {Project} from "../src/types.js";
import {createPlan} from "../src/planner.js";
import {buildBrowserHtml, createSrt} from "../src/adapters/browser.js";

test("builds a vertical Arabic motion explainer page with scene visuals", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/browser-short.json", import.meta.url), "utf8")) as Project;
  const plan = createPlan(project);
  const html = buildBrowserHtml(project, plan);
  assert.match(html, /width:1080px;height:1920px/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /Noto Sans Arabic/);
  assert.match(html, /window\.__renderAt/);
  assert.match(html, /"diagram"/);
  assert.match(html, /id="subtitle"/);
  assert.ok(html.includes("const cue = DATA.cues.find"));
  assert.ok(html.includes("getTotalLength"));
  assert.ok(html.includes("strokeDashoffset"));
});

test("creates cue-synchronized Arabic SRT", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/browser-short.json", import.meta.url), "utf8")) as Project;
  const srt = createSrt(project.cues);
  assert.match(srt, /00:00:03,000 --> 00:00:07,000/);
  assert.match(srt, /يتعلم الأنماط من ملايين الأمثلة/);
});

test("browser renderer refuses scenes assigned to other engines", async () => {
  const project = JSON.parse(await readFile(new URL("../examples/browser-short.json", import.meta.url), "utf8")) as Project;
  project.scenes[0]!.renderer = "manim";
  const plan = createPlan(project);
  assert.throws(() => buildBrowserHtml(project, plan), /does not validate renderer/);
});
