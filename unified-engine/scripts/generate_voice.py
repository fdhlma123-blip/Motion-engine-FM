#!/usr/bin/env python3
"""Generate cue-aligned Arabic narration with Edge TTS and build a WAV file."""
import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts


def probe_duration(path: Path) -> float:
    raw = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path)
    ], text=True).strip()
    return float(raw)


async def main(project_path: Path) -> None:
    project = json.loads(project_path.read_text(encoding="utf-8"))
    narration = project["narration"]
    if not narration.get("generateVoice"):
        return
    voice = narration.get("voice", "ar-SA-HamedNeural")
    pause_ms = int(narration.get("pauseBetweenCuesMs", 180))
    if pause_ms < 0 or pause_ms > 1500:
        raise ValueError("pauseBetweenCuesMs must be between 0 and 1500")
    root = project_path.parent
    audio_path = root / narration["audioFile"]
    audio_path.parent.mkdir(parents=True, exist_ok=True)
    work = root / ".voice_work"
    work.mkdir(parents=True, exist_ok=True)
    concat_items = []
    cursor_ms = 0
    for index, cue in enumerate(project["cues"]):
        text = cue["text"].strip()
        if not text:
            raise ValueError("Empty narration cue: " + cue["id"])
        mp3 = work / f"cue_{index:02d}.mp3"
        wav = work / f"cue_{index:02d}.wav"
        await edge_tts.Communicate(text, voice).save(str(mp3))
        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(mp3),
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(wav)
        ], check=True)
        duration_ms = round(probe_duration(wav) * 1000)
        cue["startMs"] = cursor_ms
        cue["endMs"] = cursor_ms + duration_ms
        cursor_ms = cue["endMs"]
        concat_items.append(wav)
        if index < len(project["cues"]) - 1 and pause_ms:
            silence = work / f"pause_{index:02d}.wav"
            subprocess.run([
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
                "-t", f"{pause_ms / 1000:.3f}", "-c:a", "pcm_s16le", str(silence)
            ], check=True)
            concat_items.append(silence)
            cursor_ms += pause_ms
    listing = work / "concat.txt"
    listing.write_text("".join("file '" + str(p.resolve()).replace("'", "'\\''") + "'\\n" for p in concat_items), encoding="utf-8")
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-f", "concat",
        "-safe", "0", "-i", str(listing), "-c:a", "pcm_s16le", str(audio_path)
    ], check=True)
    narration["durationMs"] = round(probe_duration(audio_path) * 1000)
    narration["generateVoice"] = False
    project_path.write_text(json.dumps(project, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8")
    print(f"Voice generated: {audio_path.name}; duration={narration['durationMs']}ms; voice={voice}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python scripts/generate_voice.py ../projects/episode-001/project.json")
    asyncio.run(main(Path(sys.argv[1]).resolve()))
