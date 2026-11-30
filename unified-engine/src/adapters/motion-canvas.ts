import {mkdir, writeFile} from "node:fs/promises";
import {basename, dirname, extname, join} from "node:path";
import type {Project, PlannedScene} from "../types.js";

export interface MotionCanvasPlan {
  projectId: string;
  title: string;
  language: "ar" | "en";
  durationMs: number;
  format: Project["format"];
  scenes: PlannedScene[];
  subtitles: Project["cues"];
  outputFile: string;
}
export type GeneratedFiles = Record<string, string>;
export interface MotionCanvasOptions { includeGplFfmpegExporter?: boolean; }

function safeName(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "scene";
}
function sceneSource(scene: PlannedScene, text: string, durationMs: number, textDirection: "rtl" | "ltr"): string {
  const title = JSON.stringify(scene.title);
  const body = JSON.stringify(text);
  const duration = Math.max(0.05, durationMs / 1000);
  const fade = Math.min(0.6, duration / 4);
  const accentByVisual = {title:"#38bdf8",diagram:"#34d399",stat:"#fbbf24",timeline:"#a78bfa",comparison:"#fb7185",outro:"#38bdf8"} as const;
  const accent = accentByVisual[scene.visual];
  const motifByVisual: Record<PlannedScene["visual"], string> = {
    title: `view.add(<Rect x={0} y={390} width={480} height={12} radius={6} fill="${accent}" />);`,
    diagram: `view.add(<Rect x={0} y={390} width={500} height={10} radius={5} fill="${accent}" />); view.add(<Circle x={-230} y={390} size={58} fill="${accent}" />); view.add(<Circle x={0} y={390} size={58} fill="${accent}" />); view.add(<Circle x={230} y={390} size={58} fill="${accent}" />);`,
    stat: `view.add(<Circle x={0} y={390} size={210} fill="${accent}" opacity={0.22} />);`,
    timeline: `view.add(<Rect x={0} y={390} width={560} height={10} radius={5} fill="${accent}" />); view.add(<Circle x={-250} y={390} size={42} fill="${accent}" />); view.add(<Circle x={0} y={390} size={42} fill="${accent}" />); view.add(<Circle x={250} y={390} size={42} fill="${accent}" />);`,
    comparison: `view.add(<Rect x={-145} y={390} width={230} height={150} radius={22} fill="${accent}" opacity={0.28} />); view.add(<Rect x={145} y={390} width={230} height={150} radius={22} fill="${accent}" opacity={0.55} />);`,
    outro: `view.add(<Rect x={0} y={390} width={520} height={16} radius={8} fill="${accent}" />);`,
  };
  const motif = motifByVisual[scene.visual];
  return `import {makeScene2D, Rect, Circle, Txt} from "@motion-canvas/2d";
import {createRef, all, waitFor} from "@motion-canvas/core";

export default makeScene2D(function* (view) {
  const panel = createRef<Rect>();
  const heading = createRef<Txt>();
  const caption = createRef<Txt>();
  view.add(
    <Rect ref={panel} width={920} height={1540} radius={54} fill="#101827" stroke="#26364d" lineWidth={3}>
      <Txt ref={heading} y={-430} width={820} fontFamily="Noto Sans Arabic" fontSize={72} fontWeight={700} fill="#ffffff" textAlign="center" textDirection={${JSON.stringify(textDirection)}} textWrap>{${title}}</Txt>
      <Txt ref={caption} y={80} width={820} fontFamily="Noto Sans Arabic" fontSize={54} lineHeight={1.35} fill="#dbeafe" textAlign="center" textDirection={${JSON.stringify(textDirection)}} textWrap>{${body}}</Txt>
    </Rect>,
  );
  ${motif}
  panel().opacity(0); heading().opacity(0); caption().opacity(0);
  yield* all(panel().opacity(1, ${fade * 0.65}), heading().opacity(1, ${fade * 0.8}), caption().opacity(1, ${fade}));
  yield* waitFor(${Math.max(0, duration - fade).toFixed(3)});
});
`;
}
export function generateMotionCanvasProject(project: Project, plan: MotionCanvasPlan, options: MotionCanvasOptions = {}): GeneratedFiles {
  const unsupported = plan.scenes.find(scene => scene.resolvedRenderer !== "motion-canvas");
  if (unsupported) throw new Error(`Motion Canvas adapter cannot render scene "${unsupported.id}" with renderer "${unsupported.resolvedRenderer}"`);
  const outputDirectory = dirname(plan.outputFile);
  const outputName = basename(plan.outputFile, extname(plan.outputFile));
  const files: GeneratedFiles = {};
  const imports: string[] = [];
  const scenes: string[] = [];
  let cursor = 0;
  plan.scenes.forEach((scene, index) => {
    const name = `${String(index + 1).padStart(2, "0")}-${safeName(scene.id)}`;
    const cueText = scene.cueIds.map(id => plan.subtitles.find(cue => cue.id === id)?.text ?? "").filter(Boolean).join("\n");
    const gap = Math.max(0, scene.startMs - cursor);
    if (gap > 0) {
      const gapName = `${String(index + 1).padStart(2, "0")}-gap`;
      files[`src/scenes/${gapName}.tsx`] = `import {makeScene2D} from "@motion-canvas/2d"; import {waitFor} from "@motion-canvas/core"; export default makeScene2D(function* () { yield* waitFor(${(gap / 1000).toFixed(3)}); });\n`;
      imports.push(`import gap${index} from "./scenes/${gapName}?scene";`); scenes.push(`gap${index}`);
    }
    files[`src/scenes/${name}.tsx`] = sceneSource(scene, cueText, scene.endMs - scene.startMs, plan.language === "ar" ? "rtl" : "ltr");
    imports.push(`import scene${index} from "./scenes/${name}?scene";`); scenes.push(`scene${index}`);
    cursor = scene.endMs;
  });
  if (cursor < plan.durationMs) {
    files["src/scenes/99-tail.tsx"] = `import {makeScene2D} from "@motion-canvas/2d"; import {waitFor} from "@motion-canvas/core"; export default makeScene2D(function* () { yield* waitFor(${((plan.durationMs - cursor) / 1000).toFixed(3)}); });\n`;
    imports.push('import tail from "./scenes/99-tail?scene";'); scenes.push("tail");
  }
  files["src/project.ts"] = `${imports.join("\n")}\nimport {makeProject} from "@motion-canvas/core";\nexport default makeProject({ name: ${JSON.stringify(outputName)}, scenes: [${scenes.join(", ")}], audio: ${JSON.stringify(project.narration.audioFile)} });\n`;
  files["index.html"] = `<!doctype html><html lang="${plan.language}" dir="${plan.language === "ar" ? "rtl" : "ltr"}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(plan.title)}</title></head><body><script type="module" src="/src/project.ts"></script></body></html>\n`;
  files["vite.config.ts"] = options.includeGplFfmpegExporter
    ? `import {defineConfig} from "vite"; import preact from "@preact/preset-vite"; import motionCanvasModule from "@motion-canvas/vite-plugin"; import ffmpegModule from "@motion-canvas/ffmpeg"; const motionCanvas = typeof motionCanvasModule === "function" ? motionCanvasModule : (motionCanvasModule as any).default; const ffmpeg = typeof ffmpegModule === "function" ? ffmpegModule : (ffmpegModule as any).default; export default defineConfig({plugins:[preact(),motionCanvas({buildForEditor:true,output:${JSON.stringify(outputDirectory)}}),ffmpeg()]});\n`
    : `import {defineConfig} from "vite"; import preact from "@preact/preset-vite"; import motionCanvasModule from "@motion-canvas/vite-plugin"; const motionCanvas = typeof motionCanvasModule === "function" ? motionCanvasModule : (motionCanvasModule as any).default; export default defineConfig({plugins:[preact(),motionCanvas({buildForEditor:true,output:${JSON.stringify(outputDirectory)}})]});\n`;
  files["tsconfig.json"] = `{"extends":"@motion-canvas/2d/tsconfig.project.json","compilerOptions":{"moduleResolution":"Bundler","skipLibCheck":true,"types":["node","vite/client"]},"include":["src","vite.config.ts"]}\n`;
  files["src/env.d.ts"] = `declare module "*?scene" { const scene: any; export default scene; }\n`;
  const dependencies: Record<string, string> = {"@motion-canvas/core":"3.17.2","@motion-canvas/2d":"3.17.2"};
  if (options.includeGplFfmpegExporter) dependencies["@motion-canvas/ffmpeg"] = "3.17.2";
  files["package.json"] = JSON.stringify({name:safeName(plan.projectId),private:true,type:"module",scripts:{dev:"vite",build:"tsc --noEmit && vite build"},dependencies,devDependencies:{"@motion-canvas/ui":"3.17.2","@motion-canvas/vite-plugin":"3.17.2","@preact/preset-vite":"^2.9.0",preact:"^10.19.0","@types/node":"^22.0.0",typescript:"^5.7.0",vite:"^5.4.0"}}, null, 2) + "\n";
  files["README.md"] = `# ${plan.title}\n\nGenerated Motion Canvas project for ${plan.projectId} (${plan.title}).\n\nExpected MP4 path: ${plan.outputFile}.\n\n1. Install Node.js 22+ and FFmpeg.\n2. Run npm install.\n3. Put narration at ${project.narration.audioFile} (or update src/project.ts).\n4. Run npm run dev to preview.\n5. In Motion Canvas project settings, set resolution to ${plan.format.width}x${plan.format.height} and frame rate to ${plan.format.fps} fps.\n6. Build with npm run build.\n\n${options.includeGplFfmpegExporter ? "The official Motion Canvas FFmpeg exporter is enabled. It is GPLv3; review its license before redistributing the generated project or tooling. Use the editor Export panel to render MP4." : "No video exporter is bundled by default. Regenerate with --with-ffmpeg-exporter to opt into the official GPLv3 exporter."}\n\nThe generated subtitles.srt uses narration cue timings and can be burned in or muxed in a separate post-processing step.\n`;
  files["subtitles.srt"] = toSrt(plan.subtitles);
  return files;
}
export async function writeMotionCanvasProject(project: Project, plan: MotionCanvasPlan, outputDir: string, options: MotionCanvasOptions = {}): Promise<string[]> {
  const files = generateMotionCanvasProject(project, plan, options);
  for (const [relative, content] of Object.entries(files)) {
    const target = join(outputDir, relative);
    await mkdir(dirname(target), {recursive: true});
    await writeFile(target, content, "utf8");
  }
  return Object.keys(files);
}
function toSrt(cues: Project["cues"]): string {
  return [...cues].sort((a,b)=>a.startMs-b.startMs).map((cue,index)=>`${index+1}\n${srtTime(cue.startMs)} --> ${srtTime(cue.endMs)}\n${cue.text}\n`).join("\n");
}
function srtTime(ms: number): string {
  const v=Math.max(0,Math.round(ms)), h=Math.floor(v/3600000), m=Math.floor(v%3600000/60000), s=Math.floor(v%60000/1000), z=v%1000;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")},${String(z).padStart(3,"0")}`;
}
function escapeHtml(value: string): string {
  return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
}
