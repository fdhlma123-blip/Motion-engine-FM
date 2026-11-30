#!/usr/bin/env python3
import json,glob,math,sys
def lum(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def ratio(a,b):
    x,y=lum(a),lum(b); return (max(x,y)+.05)/(min(x,y)+.05)
bad=False
for p in sorted(glob.glob("design/themes/*.json")):
    if p.endswith("theme.schema.json"): continue
    d=json.load(open(p,encoding="utf8")); c=d["colors"]; r=ratio(c["text"],c["background"])
    print(f"{p}: text/background={r:.2f}:1")
    if r<7: bad=True
if bad:
    print("FAIL: subtitle target 7:1 is not met by every theme",file=sys.stderr); sys.exit(1)
print("PASS: all theme text/background pairs meet 7:1.")
