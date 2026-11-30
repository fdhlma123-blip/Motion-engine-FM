import type {Project, PlannedScene, RendererId} from "./types.js";

export function createPlan(project: Project) {
  if (project.schemaVersion !== 1) throw new Error("Unsupported schema");
  if (!project.scenes.length) throw new Error("No scenes");
  if (project.format.width < 1 || project.format.height < 1 || project.format.fps < 1)
    throw new Error("Invalid video format");

  const cues = new Map(project.cues.map(c => [c.id, c]));
  for (const cue of project.cues) {
    if (cue.startMs < 0 || cue.endMs <= cue.startMs ||
        cue.endMs > project.narration.durationMs)
      throw new Error("Invalid cue timing: " + cue.id);
  }

  const scenes: PlannedScene[] = project.scenes.map(scene => {
    const linked = scene.cueIds.map(id => {
      const cue = cues.get(id);
      if (!cue) throw new Error("Unknown cue: " + id);
      return cue;
    });
    if (!linked.length) throw new Error("Scene has no cues: " + scene.id);
    return {
      ...scene,
      startMs: Math.min(...linked.map(c => c.startMs)),
      endMs: Math.max(...linked.map(c => c.endMs)),
      resolvedRenderer: (scene.renderer ?? "motion-canvas") as RendererId
    };
  });

  for (let i = 1; i < scenes.length; i++) {
    if (scenes[i]!.startMs < scenes[i-1]!.startMs)
      throw new Error("Scenes are not ordered by narration time");
  }

  return {
    projectId: project.id,
    durationMs: project.narration.durationMs,
    format: project.format,
    scenes,
    subtitles: [...project.cues].sort((a,b) => a.startMs-b.startMs),
    outputFile: project.output.file
  };
}
