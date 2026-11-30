import type {Project, PlannedScene, RendererId} from "./types.js";
import {normalizeArabic} from "./arabic.js";

const RENDERERS = new Set<RendererId>([
  "motion-canvas", "remotion", "hyperframes", "manim", "givemotion", "motionforge", "browser"
]);

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

export function createPlan(project: Project) {
  assert(project && project.schemaVersion === 1, "Unsupported project schema");
  assert(typeof project.id === "string" && project.id.trim(), "Project id is required");
  assert(typeof project.title === "string" && project.title.trim(), "Project title is required");
  assert(project.language === "ar" || project.language === "en", "Unsupported language");
  assert(project.format && Number.isInteger(project.format.width) && project.format.width > 0 &&
    Number.isInteger(project.format.height) && project.format.height > 0 &&
    Number.isInteger(project.format.fps) && project.format.fps > 0, "Invalid video format");
  assert(project.narration && typeof project.narration.audioFile === "string" &&
    project.narration.audioFile.trim(), "Narration audioFile is required");
  assert(Number.isFinite(project.narration.durationMs) && project.narration.durationMs > 0,
    "Narration duration must be positive");
  assert(Array.isArray(project.cues) && project.cues.length > 0, "Project has no narration cues");
  assert(Array.isArray(project.scenes) && project.scenes.length > 0, "Project has no scenes");
  assert(project.output && typeof project.output.file === "string" && project.output.file.trim(),
    "Output file is required");
  const normalizedOutput = project.output.file.replaceAll("\\", "/");
  assert(!normalizedOutput.startsWith("/") && !/^[a-z]:/i.test(normalizedOutput) &&
    !normalizedOutput.split("/").includes(".."), "Output file must stay within the project directory");
  assert(project.output.file.toLowerCase().endsWith(".mp4"), "Output file must use the .mp4 extension");

  const cues = new Map<string, Project["cues"][number]>();
  for (const cue of project.cues) {
    assert(typeof cue.id === "string" && cue.id.trim() && !cues.has(cue.id),
      "Cue ids must be non-empty and unique: " + cue.id);
    assert(Number.isFinite(cue.startMs) && Number.isFinite(cue.endMs) &&
      cue.startMs >= 0 && cue.endMs > cue.startMs &&
      cue.endMs <= project.narration.durationMs, "Invalid cue timing: " + cue.id);
    assert(typeof cue.text === "string" && cue.text.trim(), "Cue text is empty: " + cue.id);
    cues.set(cue.id, {...cue, text: project.language === "ar" ? normalizeArabic(cue.text) : cue.text});
  }

  const sceneIds = new Set<string>();
  const scenes: PlannedScene[] = project.scenes.map(scene => {
    assert(typeof scene.id === "string" && scene.id.trim() && !sceneIds.has(scene.id),
      "Scene ids must be non-empty and unique: " + scene.id);
    sceneIds.add(scene.id);
    assert(typeof scene.title === "string" && scene.title.trim(), "Scene title is empty: " + scene.id);
    assert(["title", "diagram", "stat", "timeline", "comparison", "outro"].includes(scene.visual), "Unsupported scene visual: " + scene.id);
    assert(Array.isArray(scene.cueIds) && scene.cueIds.length > 0, "Scene has no cues: " + scene.id);
    const linked = scene.cueIds.map(id => {
      const cue = cues.get(id);
      assert(cue, "Unknown cue: " + id);
      return cue;
    });
    assert(new Set(scene.cueIds).size === scene.cueIds.length,
      "Duplicate cue link in scene: " + scene.id);
    const renderer = scene.renderer ?? "motion-canvas";
    assert(RENDERERS.has(renderer), "Unsupported renderer: " + renderer);
    return {
      ...scene,
      title: project.language === "ar" ? normalizeArabic(scene.title) : scene.title,
      startMs: Math.min(...linked.map(c => c.startMs)),
      endMs: Math.max(...linked.map(c => c.endMs)),
      resolvedRenderer: renderer
    };
  });

  for (let i = 1; i < scenes.length; i++) {
    assert(scenes[i]!.startMs >= scenes[i - 1]!.endMs,
      "Scenes overlap or are not ordered by narration time: " + scenes[i]!.id);
  }

  return {
    projectId: project.id,
    title: project.language === "ar" ? normalizeArabic(project.title) : project.title,
    language: project.language,
    durationMs: project.narration.durationMs,
    format: project.format,
    scenes,
    subtitles: [...cues.values()].sort((a, b) => a.startMs - b.startMs),
    outputFile: project.output.file
  };
}
