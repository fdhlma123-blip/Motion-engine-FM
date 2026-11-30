#!/usr/bin/env python3
import glob,json,subprocess,sys,re
fail=False
for p in sorted(glob.glob("bakeoff/results/*.mp4")):
 r=subprocess.run(["ffprobe","-v","error","-show_entries","format=duration:stream=codec_name,codec_type,width,height,r_frame_rate","-of","json",p],capture_output=True,text=True)
 if r.returncode: print("FAIL ffprobe",p); fail=True; continue
 d=json.loads(r.stdout); ss=d.get("streams",[])
 v=next((s for s in ss if s.get("codec_type")=="video"),None); a=next((s for s in ss if s.get("codec_type")=="audio"),None)
 print(p,"duration=",d.get("format",{}).get("duration"),"video=",v,"audio=",a)
 if not v or v.get("codec_name")!="h264" or v.get("width")!=1080 or v.get("height")!=1920 or v.get("r_frame_rate")!="30/1": fail=True
 if not a or a.get("codec_name")!="aac": fail=True
 q=subprocess.run(["ffmpeg","-v","error","-i",p,"-f","null","-"],capture_output=True,text=True)
 if q.returncode or q.stderr.strip(): print("FAIL decode",p,q.stderr[-2000:]); fail=True
for p in sorted(glob.glob("bakeoff/results/*.time.txt")):
 txt=open(p,encoding="utf8",errors="replace").read()
 m=re.search(r"Maximum resident set size.*?:\s*(\d+)",txt)
 print(p,"peak_rss_kb=",m.group(1) if m else "غير مقاس")
if not glob.glob("bakeoff/results/*.mp4"): fail=True
if fail: sys.exit(1)
print("PASS: available bake-off MP4 files passed codec/geometry/decode checks.")
