export type RendererId =
  | "motion-canvas" | "remotion" | "hyperframes"
  | "manim" | "givemotion" | "motionforge" | "browser";

export interface Cue {
  id: string;
  startMs: number;
  endMs: number;
  text: string;
}

export interface Scene {
  id: string;
  title: string;
  cueIds: string[];
  visual: "title" | "diagram" | "stat" | "timeline" | "comparison" | "outro";
  renderer?: RendererId;
}

export interface Project {
  schemaVersion: 1;
  id: string;
  title: string;
  language: "ar" | "en";
  format: { width: number; height: number; fps: number };
  narration: { audioFile: string; durationMs: number; generateVoice?: boolean; voice?: string; pauseBetweenCuesMs?: number };
  cues: Cue[];
  scenes: Scene[];
  output: { file: string };
}

export interface PlannedScene extends Scene {
  startMs: number;
  endMs: number;
  resolvedRenderer: RendererId;
}
