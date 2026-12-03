import {mkdir, stat, writeFile} from "node:fs/promises";
import {spawn} from "node:child_process";
import {dirname, isAbsolute, relative, resolve} from "node:path";
import {once} from "node:events";
import {chromium} from "playwright";
import {subtitleLines} from "../arabic.js";
import type {Project, PlannedScene} from "../types.js";

export interface BrowserRenderPlan {
  projectId: string;
  title: string;
  language: "ar" | "en";
  durationMs: number;
  format: Project["format"];
  scenes: PlannedScene[];
  subtitles: Project["cues"];
  outputFile: string;
}

function srtTime(ms: number): string {
  const v = Math.max(0, Math.round(ms));
  const h = Math.floor(v / 3600000);
  const m = Math.floor(v % 3600000 / 60000);
  const s = Math.floor(v % 60000 / 1000);
  const z = v % 1000;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" +
    String(s).padStart(2, "0") + "," + String(z).padStart(3, "0");
}

export function createSrt(cues: Project["cues"]): string {
  return [...cues].sort((a, b) => a.startMs - b.startMs)
    .map((cue, index) => String(index + 1) + "\n" + srtTime(cue.startMs) + " --> " +
      srtTime(cue.endMs) + "\n" + subtitleLines(cue.text, 36).join("\n") + "\n").join("\n");
}

const MOTIFS: Record<PlannedScene["visual"], string> = {
  title: '<svg viewBox="0 0 760 360"><path d="M100 280 H660" stroke="#38bdf8" stroke-width="18" stroke-linecap="round"/><circle cx="380" cy="160" r="92" fill="#38bdf8" opacity=".16"/><circle cx="380" cy="160" r="52" fill="none" stroke="#38bdf8" stroke-width="8"/></svg>',
  diagram: '<svg viewBox="0 0 760 360"><path d="M140 180 H620 M250 180 V120 M510 180 V120" stroke="#34d399" stroke-width="12" stroke-linecap="round"/><circle cx="140" cy="180" r="54" fill="#34d399"/><circle cx="380" cy="180" r="54" fill="#34d399" opacity=".78"/><circle cx="620" cy="180" r="54" fill="#34d399" opacity=".55"/></svg>',
  stat: '<svg viewBox="0 0 760 360"><circle cx="380" cy="180" r="130" fill="none" stroke="#fbbf24" stroke-width="22" opacity=".2"/><circle cx="380" cy="180" r="92" fill="none" stroke="#fbbf24" stroke-width="14"/><circle cx="380" cy="180" r="48" fill="#fbbf24" opacity=".7"/></svg>',
  timeline: '<svg viewBox="0 0 760 360"><path d="M90 190 H670" stroke="#a78bfa" stroke-width="14" stroke-linecap="round"/><circle cx="130" cy="190" r="34" fill="#a78bfa"/><circle cx="380" cy="190" r="34" fill="#a78bfa"/><circle cx="630" cy="190" r="34" fill="#a78bfa"/></svg>',
  comparison: '<svg viewBox="0 0 760 360"><rect x="90" y="65" width="260" height="230" rx="32" fill="#fb7185" opacity=".75"/><rect x="410" y="65" width="260" height="230" rx="32" fill="#38bdf8" opacity=".72"/><path d="M380 80 V280" stroke="#fff" stroke-width="8" stroke-dasharray="14 14" opacity=".65"/></svg>',
  outro: '<svg viewBox="0 0 760 360"><path d="M110 250 H650" stroke="#38bdf8" stroke-width="18" stroke-linecap="round"/><path d="M230 140 L330 220 L520 80" fill="none" stroke="#34d399" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

export function buildBrowserHtml(project: Project, plan: BrowserRenderPlan): string {
  const unsupported = plan.scenes.find(scene => scene.resolvedRenderer !== "browser");
  if (unsupported) throw new Error("Browser renderer does not validate renderer " + unsupported.resolvedRenderer + " for scene " + unsupported.id);
  const payload = JSON.stringify({
    scenes: plan.scenes,
    cues: plan.subtitles,
    language: plan.language,
    durationMs: plan.durationMs
  }).replaceAll("<", "\\u003c");
  const direction = plan.language === "ar" ? "rtl" : "ltr";
  return `<!doctype html>
<html lang="${plan.language}" dir="${direction}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${plan.format.width},height=${plan.format.height},initial-scale=1">
<title>${plan.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;width:${plan.format.width}px;height:${plan.format.height}px;overflow:hidden}
body{font-family:"Noto Sans Arabic","Noto Naskh Arabic",sans-serif;color:#f8fafc;background:radial-gradient(ellipse at 50% 22%,#172b45 0%,#0b1424 42%,#050914 100%)}
#grid{position:absolute;inset:0;background-image:linear-gradient(rgba(148,163,184,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.055) 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(to bottom,black,transparent 85%)}
#glow{position:absolute;width:760px;height:760px;left:160px;top:520px;border-radius:50%;background:#2563eb;filter:blur(150px);opacity:.16}
#brand{position:absolute;top:92px;left:0;right:0;text-align:center;color:#94a3b8;font:700 22px Arial,sans-serif;letter-spacing:7px}
#frame{position:absolute;left:80px;top:210px;width:${plan.format.width - 160}px;height:${plan.format.height - 470}px;border:2px solid rgba(148,163,184,.24);border-radius:56px;background:linear-gradient(145deg,rgba(21,35,55,.96),rgba(10,18,31,.97));box-shadow:0 40px 120px rgba(0,0,0,.38);opacity:0;transform:translateY(36px) scale(.94);overflow:hidden}
#frame:before{content:"";position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,255,255,.055),transparent 38%);pointer-events:none}
#scene-label{position:absolute;top:118px;left:65px;right:65px;text-align:center;color:#7dd3fc;font-size:28px;font-weight:700}
#heading{position:absolute;top:250px;left:70px;right:70px;margin:0;text-align:center;font-size:76px;line-height:1.45;font-weight:800;white-space:pre-wrap;overflow-wrap:anywhere}
#motif{position:absolute;left:90px;right:90px;top:650px;height:430px;display:flex;align-items:center;justify-content:center}
#motif svg{width:100%;height:100%;overflow:visible}#motif circle,#motif rect,#motif path{transition:none;transform-box:fill-box;transform-origin:center}
#bottom-line{position:absolute;left:210px;right:210px;bottom:120px;height:8px;border-radius:8px;background:linear-gradient(90deg,#38bdf8,#34d399,#a78bfa);opacity:.8}
#subtitle{position:absolute;left:90px;right:90px;bottom:120px;min-height:92px;padding:20px 30px;border:1px solid rgba(148,163,184,.28);border-radius:26px;background:rgba(3,8,18,.88);color:#fff;text-align:center;font-size:38px;line-height:1.55;font-weight:700;text-shadow:0 3px 12px rgba(0,0,0,.8);opacity:0;display:flex;align-items:center;justify-content:center}
</style>
</head>
<body>
<div id="grid"></div><div id="glow"></div><div id="brand">MOTION EXPLAINER</div>
<section id="frame" dir="${direction}">
<div id="scene-label">شرح مبسّط</div><h1 id="heading"></h1><div id="motif"></div><div id="bottom-line"></div>
</section>
<div id="subtitle" dir="${direction}"></div>
<script>
const DATA = ${payload};
const MOTIFS = ${JSON.stringify(MOTIFS)};
const frame = document.getElementById("frame");
const heading = document.getElementById("heading");
const motif = document.getElementById("motif");
const label = document.getElementById("scene-label");
const subtitle = document.getElementById("subtitle");
window.__renderAt = (timeMs) => {
  const cue = DATA.cues.find(item => timeMs >= item.startMs && timeMs < item.endMs);
  subtitle.textContent = cue ? cue.text : "";
  const captionAlpha = cue ? Math.min(1,(timeMs-cue.startMs)/160,(cue.endMs-timeMs)/160) : 0;
  subtitle.style.opacity = String(Math.max(0,captionAlpha));
  const scene = DATA.scenes.find(item => timeMs >= item.startMs && timeMs < item.endMs);
  if (!scene) { frame.style.opacity = "0"; return; }
  const progress = Math.max(0,Math.min(1,(timeMs-scene.startMs)/(scene.endMs-scene.startMs)));
  const alpha = Math.min(1,progress*5,(1-progress)*5);
  const bottomLine = document.getElementById("bottom-line");
  bottomLine.style.transform = "scaleX(" + progress + ")";
  bottomLine.style.transformOrigin = DATA.language === "ar" ? "right center" : "left center";
  frame.style.opacity = String(alpha);
  frame.style.transform = "translateY(" + ((1-alpha)*36) + "px) scale(" + (.94+.06*alpha) + ")";
  heading.textContent = scene.title;
  heading.style.fontSize = Math.max(46,76-Math.max(0,scene.title.length-18)*1.35) + "px";
  heading.style.transform = "translateY(" + ((1-progress)*28) + "px)";
  label.textContent = scene.id.replaceAll("-"," ").toUpperCase();
  motif.innerHTML = MOTIFS[scene.visual] || MOTIFS.title;
  motif.style.transform = "translateY(" + ((1-progress)*70) + "px) scale(" + (.75+.25*progress) + ")";
  motif.querySelectorAll("circle").forEach((node,index) => {
    const scale = Math.max(.12,Math.min(1,progress*1.5-index*.12));
    node.style.transform = "scale(" + scale + ")";
  });
  motif.querySelectorAll("path").forEach(node => {
    const length = node.getTotalLength();
    node.style.strokeDasharray = String(length);
    node.style.strokeDashoffset = String(length*(1-progress));
  });
  motif.querySelectorAll("rect").forEach(node => {
    node.style.transform = "scaleY(" + (.55+.45*progress) + ")";
  });
};
window.__renderAt(0);
</script>
</body>
</html>`;
}

function runCapture(command: string, args: string[]): Promise<string> {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(command, args, {stdio: ["ignore", "pipe", "pipe"]});
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", chunk => stdout += chunk);
    child.stderr.on("data", chunk => stderr = (stderr + chunk).slice(-8000));
    child.once("error", rejectPromise);
    child.once("close", code => code === 0 ? resolvePromise(stdout) :
      rejectPromise(new Error(command + " failed (" + code + "): " + stderr)));
  });
}

function assertInside(root: string, file: string, label: string): string {
  if (isAbsolute(file)) throw new Error(label + " must be a relative path inside the project directory");
  const full = resolve(root, file);
  const rel = relative(root, full);
  if (rel.startsWith("..") || isAbsolute(rel)) throw new Error(label + " escapes the project directory");
  return full;
}

export async function renderBrowserVideo(project: Project, plan: BrowserRenderPlan, projectRoot: string) {
  const unsupported = plan.scenes.find(scene => scene.resolvedRenderer !== "browser");
  if (unsupported) throw new Error("Browser renderer cannot process scene " + unsupported.id +
    " assigned to " + unsupported.resolvedRenderer);
  const root = resolve(projectRoot);
  const audioPath = assertInside(root, project.narration.audioFile, "Narration audio");
  const outputPath = assertInside(root, plan.outputFile, "Output file");
  const outputDir = dirname(outputPath);
  await stat(audioPath);
  await mkdir(outputDir, {recursive: true});
  const subtitlePath = outputPath.replace(/\.mp4$/i, ".srt");
  const reportPath = outputPath.replace(/\.mp4$/i, ".report.json");
  await writeFile(subtitlePath, createSrt(plan.subtitles), "utf8");

  const width = plan.format.width;
  const height = plan.format.height;
  const fps = plan.format.fps;
  const frameCount = Math.ceil(plan.durationMs * fps / 1000);
  const durationSeconds = plan.durationMs / 1000;
  const audioProbeText = await runCapture(process.env.FFPROBE_PATH ?? "ffprobe",[
    "-v","error","-show_streams","-show_format","-of","json",audioPath
  ]);
  const audioProbe = JSON.parse(audioProbeText) as {
    streams:Array<{codec_type:string;duration?:string}>;
    format:{duration?:string};
  };
  const inputAudio = audioProbe.streams.find(stream => stream.codec_type === "audio");
  if (!inputAudio) throw new Error("Narration file contains no audio stream");
  const narrationDuration = Number(audioProbe.format.duration ?? inputAudio.duration ?? 0);
  if (!Number.isFinite(narrationDuration) || narrationDuration <= 0 ||
      Math.abs(narrationDuration-durationSeconds) > 1) {
    throw new Error("Narration duration (" + narrationDuration.toFixed(2) +
      "s) must match project duration (" + durationSeconds.toFixed(2) + "s) within one second");
  }
  const args = [
    "-y","-hide_banner","-loglevel","error",
    "-f","image2pipe","-vcodec","mjpeg","-framerate",String(fps),"-i","pipe:0",
    "-i",audioPath,
    "-map","0:v:0","-map","1:a:0",
    "-af","apad",
    "-frames:v",String(frameCount),"-t",String(durationSeconds),
    "-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",
    "-r",String(fps),"-c:a","aac","-b:a","192k","-ar","48000",
    "-movflags","+faststart",outputPath
  ];

  const browser = await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
  const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  const html = buildBrowserHtml(project, plan);
  let ffmpegStderr = "";
  const ffmpeg = spawn(process.env.FFMPEG_PATH ?? "ffmpeg", args, {stdio:["pipe","ignore","pipe"]});
  ffmpeg.stderr.setEncoding("utf8");
  ffmpeg.stderr.on("data", chunk => ffmpegStderr = (ffmpegStderr + chunk).slice(-8000));
  const ffmpegDone = new Promise<void>((resolvePromise,rejectPromise) => {
    ffmpeg.once("error",rejectPromise);
    ffmpeg.once("close",code => code === 0 ? resolvePromise() :
      rejectPromise(new Error("FFmpeg failed (" + code + "): " + ffmpegStderr)));
  });

  try {
    await page.setContent(html,{waitUntil:"load"});
    await page.evaluate(async () => { await document.fonts.ready; return true; });
    for (let frame = 0; frame < frameCount; frame++) {
      const timeMs = frame * 1000 / fps;
      await page.evaluate((time:number) => (window as any).__renderAt(time),timeMs);
      const image = await page.screenshot({type:"jpeg",quality:88,animations:"disabled"});
      if (!ffmpeg.stdin.write(image)) await once(ffmpeg.stdin,"drain");
    }
    ffmpeg.stdin.end();
    await ffmpegDone;
  } catch (error) {
    ffmpeg.kill("SIGKILL");
    throw error;
  } finally {
    await browser.close();
  }

  const probeText = await runCapture(process.env.FFPROBE_PATH ?? "ffprobe",[
    "-v","error","-show_streams","-show_format","-of","json",outputPath
  ]);
  const probe = JSON.parse(probeText) as {
    streams: Array<{codec_type:string;codec_name?:string;width?:number;height?:number;avg_frame_rate?:string;duration?:string}>;
    format: {duration?:string;size?:string};
  };
  const video = probe.streams.find(stream => stream.codec_type === "video");
  const audio = probe.streams.find(stream => stream.codec_type === "audio");
  if (!video || !audio) throw new Error("Rendered MP4 must contain both video and audio streams");
  if (video.codec_name !== "h264") throw new Error("Unexpected video codec: " + video.codec_name);
  if (video.width !== width || video.height !== height) throw new Error("Unexpected output dimensions");
  const actualFps = video.avg_frame_rate?.split("/").map(Number);
  const fpsValue = actualFps && actualFps[1] ? actualFps[0]! / actualFps[1]! : 0;
  if (Math.abs(fpsValue - fps) > 0.01) throw new Error("Unexpected output frame rate: " + fpsValue);
  const duration = Number(probe.format.duration ?? video.duration ?? 0);
  if (!Number.isFinite(duration) || Math.abs(duration - durationSeconds) > Math.max(0.15,1/fps)) {
    throw new Error("Unexpected output duration: " + duration + " seconds");
  }
  if (audio.codec_name !== "aac") throw new Error("Unexpected audio codec: " + audio.codec_name);
  const outputStats = await stat(outputPath);
  const report = {
    projectId:plan.projectId,output:outputPath,subtitles:subtitlePath,
    width,height,fps:fpsValue,durationSeconds:duration,
    videoCodec:video.codec_name,audioCodec:audio.codec_name,sizeBytes:outputStats.size,
    narrationDurationSeconds:narrationDuration,frameCount,subtitlesBurnedIn:true,validated:true
  };
  await writeFile(reportPath,JSON.stringify(report,null,2)+"\n","utf8");
  return report;
}
