#!/usr/bin/env python3
import asyncio, json, math, os, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import arabic_reshaper
from bidi.algorithm import get_display
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
PROJECT = ROOT / "projects" / "005"
WORK = PROJECT / "work"
OUT = PROJECT / "out"
W, H, FPS = 1080, 1920, 12
VOICE = "ar-SA-HamedNeural"

SCENES = [
("intro","تخيل أنك تقول للذكاء الاصطناعي أريد تطبيق أندرويد يراقب استهلاك الرام"),
("build","بدل أن تبدأ من الصفر يستطيع الذكاء الاصطناعي تحويل فكرتك إلى واجهة وتطبيق قابل للتجربة"),
("ram","والأجمل أن التطبيق يمكنه عرض استهلاك الرام لحظة بلحظة مع أرقام ورسوم واضحة"),
("ui","تظهر أمامك بطاقة للرام وعداد للمعالج وقائمة بالتطبيقات التي تستهلك الذاكرة"),
("automation","ثم تطلب تعديلا جديدا فيتغير الكود والواجهة وتعيد بناء النسخة بسرعة"),
("limits","لكن الذكاء الاصطناعي ليس سحرا عليك اختبار التطبيق ومراجعة الصلاحيات والأداء"),
("outro","الفكرة اليوم ليست أن تكتب كل سطر بنفسك بل أن تعرف ماذا تريد وتدع الذكاء الاصطناعي يسرع التنفيذ"),
]

def ar(text):
    return get_display(arabic_reshaper.reshape(text))

def font(size, bold=False):
    p = "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf" if bold else "/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf"
    return ImageFont.truetype(p, size)

def rounded(draw, box, r=28, fill=(20,24,35), outline=None, width=3):
    draw.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=width)

def text_center(draw, txt, y, size=54, bold=False, fill=(245,247,250)):
    f=font(size,bold)
    b=draw.textbbox((0,0), ar(txt), font=f)
    draw.text(((W-(b[2]-b[0]))/2,y), ar(txt), font=f, fill=fill)

def icon_phone(d, cx, cy, scale=1.0, alpha=255):
    ww,hh=int(300*scale),int(560*scale)
    x0,y0=cx-ww//2,cy-hh//2
    rounded(d,(x0,y0,x0+ww,y0+hh),42,fill=(18,21,31),outline=(110,130,160),width=5)
    rounded(d,(x0+22,y0+30,x0+ww-22,y0+hh-30),28,fill=(31,42,58))
    d.ellipse((cx-22,y0+10,cx+22,y0+54),fill=(8,10,15))
    d.rounded_rectangle((x0+65,y0+hh-78,x0+ww-65,y0+hh-58),10,fill=(100,115,135))

def icon_brain(d,cx,cy,s=1.0):
    r=int(105*s)
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(83,67,160),outline=(180,165,255),width=max(2,int(7*s)))
    for dx,dy in [(-45,-20),(-20,-55),(20,-55),(48,-15),(-40,35),(0,55),(42,32)]:
        d.ellipse((cx+int(dx*s)-12,cy+int(dy*s)-12,cx+int(dx*s)+12,cy+int(dy*s)+12),fill=(215,205,255))
    d.line((cx-55,cy,cx+55,cy),fill=(215,205,255),width=max(2,int(6*s)))
    d.line((cx,cy-55,cx,cy+55),fill=(215,205,255),width=max(2,int(6*s)))

def arrow(d,a,b,width=12):
    d.line((*a,*b),fill=(70,190,255),width=width)
    ang=math.atan2(b[1]-a[1],b[0]-a[0])
    L=30
    pts=[b,(b[0]-L*math.cos(ang-math.pi/6),b[1]-L*math.sin(ang-math.pi/6)),
         (b[0]-L*math.cos(ang+math.pi/6),b[1]-L*math.sin(ang+math.pi/6))]
    d.polygon(pts,fill=(70,190,255))

def draw_ram_card(d, x, y, value, pulse):
    rounded(d,(x,y,x+720,y+330),36,fill=(18,25,38),outline=(67,105,145),width=4)
    d.text((x+45,y+35),ar("استهلاك RAM"),font=font(42,True),fill=(245,247,250))
    d.text((x+45,y+100),f"{value:.1f} GB",font=font(72,True),fill=(90,220,180))
    d.rounded_rectangle((x+45,y+215,x+675,y+255),20,fill=(44,55,70))
    prog=max(0,min(1,value/8))
    d.rounded_rectangle((x+45,y+215,x+45+int(630*prog),y+255),20,fill=(90,220,180))
    d.text((x+45,y+270),ar("مراقبة مباشرة"),font=font(28),fill=(150,165,185))

def draw_scene(name, t, dur, d):
    # background
    d.rectangle((0,0,W,H),fill=(8,12,20))
    # subtle grid
    for x in range(0,W,90):
        d.line((x,0,x,H),fill=(15,22,34),width=1)
    for y in range(0,H,90):
        d.line((0,y,W,y),fill=(15,22,34),width=1)

    if name=="intro":
        p=min(1,t/1.0); x=int(-180+(540+180)*p)
        icon_phone(d,x,720,1.0)
        bp=min(1,max(0,(t-0.7)/1.0)); icon_brain(d,780,650,0.8*bp)
        if t>1.2: arrow(d,(690,700),(620,700),10)
        text_center(d,"فكرة تطبيق تتحول إلى شيء حقيقي",260,58,True)
        text_center(d,"بمساعدة الذكاء الاصطناعي",340,46,False,(150,210,255))

    elif name=="build":
        icon_brain(d,250,760,0.9)
        arrow(d,(380,760),(560,760),14)
        rounded(d,(560,500,970,1020),35,fill=(20,28,42),outline=(75,130,180),width=4)
        for i,wid in enumerate([270,330,220,300]):
            yy=580+i*90
            d.rounded_rectangle((610,yy,610+wid,yy+32),16,fill=(75,140,190))
        d.rounded_rectangle((650,870,880,940),22,fill=(76,205,150))
        text_center(d,"من الفكرة إلى واجهة قابلة للتجربة",300,54,True)

    elif name=="ram":
        val=2.2+2.6*(0.5+0.5*math.sin(t*2.1))
        draw_ram_card(d,180,620,val, t)
        d.text((180,1010),ar("العداد يتحرك مع الاستخدام"),font=font(44,True),fill=(235,240,248))
        for i in range(8):
            h=int(80+220*((math.sin(t*2+i*0.7)+1)/2))
            x=210+i*90
            d.rounded_rectangle((x,1330-h,x+48,1330),16,fill=(65,170,235))

    elif name=="ui":
        draw_ram_card(d,160,430,3.7+0.5*math.sin(t*2),t)
        # CPU card
        rounded(d,(160,820,520,1130),32,fill=(18,25,38),outline=(67,105,145),width=4)
        d.text((205,865),ar("CPU"),font=font(42,True),fill=(245,247,250))
        d.text((205,930),f"{42+int(18*math.sin(t*2))}%",font=font(70,True),fill=(255,190,80))
        # apps
        rounded(d,(570,820,920,1340),32,fill=(18,25,38),outline=(67,105,145),width=4)
        d.text((630,865),ar("التطبيقات"),font=font(38,True),fill=(245,247,250))
        for i,n in enumerate(["خرائط","فيديو","متصفح"]):
            yy=950+i*110
            d.ellipse((620,yy,680,yy+60),fill=(70+30*i,120,210))
            d.text((710,yy+5),ar(n),font=font(30),fill=(220,225,235))
        text_center(d,"واجهة تشرح الأرقام بصرياً",250,54,True)

    elif name=="automation":
        # code -> phone
        rounded(d,(120,560,540,1160),30,fill=(14,18,28),outline=(70,100,130),width=4)
        for i in range(8):
            yy=620+i*55
            d.rounded_rectangle((160,yy,160+100+((i*37)%180),yy+18),9,fill=(80,150,205))
        arrow(d,(565,860),(650,860),14)
        icon_phone(d,820,860,0.72)
        # refresh orbit
        a=t*2
        cx,cy=820,860
        d.arc((cx-190,cy-190,cx+190,cy+190),-40,250,fill=(80,210,170),width=12)
        text_center(d,"تعديل واحد يعيد بناء الفكرة بسرعة",280,52,True)

    elif name=="limits":
        # warning shield + checklist
        cx,cy=540,720
        d.polygon([(cx,cy-180),(cx+170,cy-80),(cx+130,cy+130),(cx,cy+200),(cx-130,cy+130),(cx-170,cy-80)],fill=(48,35,22),outline=(255,180,70))
        d.text((cx-35,cy-85),"!",font=font(130,True),fill=(255,190,80))
        items=["اختبر التطبيق","راجع الصلاحيات","راقب الأداء"]
        for i,s in enumerate(items):
            yy=1020+i*100
            d.ellipse((250,yy,300,yy+50),fill=(80,210,170))
            d.text((330,yy-4),ar(s),font=font(34,True),fill=(235,240,248))
        text_center(d,"الذكاء الاصطناعي يسرّع العمل لكنه لا يلغي الاختبار",260,48,True)

    else:
        icon_phone(d,540,760,0.95)
        icon_brain(d,260,470,0.55)
        arrow(d,(370,520),(450,620),10)
        for i in range(3):
            x=150+i*300
            rounded(d,(x,1200,x+230,1400),26,fill=(18,25,38),outline=(65,100,140),width=3)
            d.text((x+55,1260),ar(["فكرة","طلب","نتيجة"][i]),font=font(36,True),fill=(230,235,245))
        text_center(d,"أنت تحدد ما تريد والذكاء الاصطناعي يسرّع التنفيذ",250,50,True)

def render_clip(name, dur, out_path):
    cmd=["ffmpeg","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
         "-an","-c:v","libx264","-preset","veryfast","-crf","23","-pix_fmt","yuv420p","-r","30",str(out_path)]
    p=subprocess.Popen(cmd,stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
    frames=max(1,math.ceil(dur*FPS))
    for i in range(frames):
        t=i/FPS
        im=Image.new("RGB",(W,H))
        d=ImageDraw.Draw(im)
        draw_scene(name,t,dur,d)
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait()
    if p.returncode: raise RuntimeError(f"ffmpeg failed for {name}")

async def tts_scene(text, audio, meta):
    comm=edge_tts.Communicate(text, VOICE, boundary="WordBoundary")
    words=[]
    with open(audio,"wb") as f:
        async for chunk in comm.stream():
            if chunk["type"]=="audio":
                f.write(chunk["data"])
            elif chunk["type"]=="WordBoundary":
                words.append({"offset":chunk["offset"]/1e7,"duration":chunk["duration"]/1e7,"text":chunk["text"]})
    json.dump(words,open(meta,"w",encoding="utf-8"),ensure_ascii=False,indent=2)

def srt_time(sec):
    ms=int(round(sec*1000)); h=ms//3600000; ms%=3600000; m=ms//60000; ms%=60000; s=ms//1000; ms%=1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

def make_srt():
    allc=[]; offset=0.0; idx=1
    for name,_ in SCENES:
        words=json.load(open(WORK/f"{name}.json",encoding="utf-8"))
        # group 3-5 words for readable animated subtitles
        for i in range(0,len(words),4):
            g=words[i:i+4]
            if not g: continue
            st=offset+g[0]["offset"]; en=offset+g[-1]["offset"]+g[-1]["duration"]
            allc.append(f"{idx}\n{srt_time(st)} --> {srt_time(en)}\n{ar(' '.join(x['text'] for x in g))}\n")
            idx+=1
        offset += float(json.load(open(WORK/f"{name}.dur.json"))["duration"])
    (OUT/"subtitles.srt").write_text("\n".join(allc),encoding="utf-8")

async def main():
    WORK.mkdir(parents=True,exist_ok=True); OUT.mkdir(parents=True,exist_ok=True)
    clips=[]
    for name,txt in SCENES:
        audio=WORK/f"{name}.mp3"; meta=WORK/f"{name}.json"
        if not audio.exists():
            await tts_scene(txt,audio,meta)
        dur=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(audio)]))
        json.dump({"duration":dur},open(WORK/f"{name}.dur.json","w"))
        clip=WORK/f"{name}.mp4"
        render_clip(name,dur,clip); clips.append(clip)
    make_srt()
    concat=WORK/"concat.txt"
    concat.write_text("\n".join(f"file '{c.as_posix()}'" for c in clips),encoding="utf-8")
    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i",str(concat),"-c","copy",str(WORK/"video.mp4")],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    audios=WORK/"audio.txt"
    audios.write_text("\n".join(f"file '{(WORK/f'{n}.mp3').as_posix()}'" for n,_ in SCENES),encoding="utf-8")
    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i",str(audios),"-c:a","aac","-b:a","192k",str(WORK/"audio.m4a")],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    # burn subtitles for a self-contained deliverable
    sub=str(OUT/"subtitles.srt").replace(":","\\:")
    subprocess.run(["ffmpeg","-y","-i",str(WORK/"video.mp4"),"-i",str(WORK/"audio.m4a"),"-vf",f"subtitles={sub}:force_style='FontName=Noto Sans Arabic,FontSize=20,PrimaryColour=&H00FFFFFF&,OutlineColour=&H00000000&,BorderStyle=1,Outline=3,Shadow=1,Alignment=2,MarginV=120'","-c:v","libx264","-preset","veryfast","-crf","20","-c:a","aac","-b:a","192k","-movflags","+faststart",str(OUT/"final_video_005_motion.mp4")],check=True)
    print(OUT/"final_video_005_motion.mp4")

if __name__=="__main__":
    asyncio.run(main())
