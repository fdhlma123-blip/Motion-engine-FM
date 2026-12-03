import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import type {Project} from "../src/types.js";
import {createPlan} from "../src/planner.js";
import {normalizeArabic, subtitleLines} from "../src/arabic.js";

const sample = JSON.parse(await readFile(new URL("../examples/arabic-short.json", import.meta.url), "utf8")) as Project;

test("plans the Arabic sample and keeps cue-aligned subtitles", () => {
  const plan = createPlan(sample);
  assert.equal(plan.scenes.length, 3);
  assert.equal(plan.scenes[0]?.startMs, 0);
  assert.equal(plan.scenes[2]?.endMs, 12000);
  assert.equal(plan.subtitles.length, 3);
  assert.equal(plan.language, "ar");
});

test("rejects duplicate cue ids", () => {
  const project = structuredClone(sample);
  project.cues[1]!.id = project.cues[0]!.id;
  assert.throws(() => createPlan(project), /unique/);
});

test("rejects unknown scene cue references", () => {
  const project = structuredClone(sample);
  project.scenes[0]!.cueIds = ["missing"];
  assert.throws(() => createPlan(project), /Unknown cue/);
});

test("rejects invalid cue timing", () => {
  const project = structuredClone(sample);
  project.cues[0]!.endMs = project.narration.durationMs + 1;
  assert.throws(() => createPlan(project), /Invalid cue timing/);
});

test("preserves Arabic diacritics and join controls", () => {
  const value = "مُحَرِّك\u200dالحركة";
  assert.equal(normalizeArabic(value), value.normalize("NFC"));
});

test("wraps subtitle text into readable lines", () => {
  assert.deepEqual(subtitleLines("one two three four", 8), ["one two", "three", "four"]);
  assert.throws(() => subtitleLines("test", 0), /positive integer/);
});

test("rejects overlapping planned scenes", () => {
  const project = structuredClone(sample);
  project.cues[1]!.startMs = 2500;
  assert.throws(() => createPlan(project), /overlap/);
});

test("rejects output paths that escape the project or are not MP4", () => {
  const traversal = structuredClone(sample);
  traversal.output.file = "../outside.mp4";
  assert.throws(() => createPlan(traversal), /stay within/);
  const wrongExtension = structuredClone(sample);
  wrongExtension.output.file = "out/video.mov";
  assert.throws(() => createPlan(wrongExtension), /\.mp4/);
});

test("normalizes Arabic project and scene titles", () => {
  const project = structuredClone(sample);
  project.title = "ا\u0654ختبار";
  project.scenes[0]!.title = "ا\u0654ختبار";
  const plan = createPlan(project);
  assert.equal(plan.title, "أختبار");
  assert.equal(plan.scenes[0]?.title, "أختبار");
});
