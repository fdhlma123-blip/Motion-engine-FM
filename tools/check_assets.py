#!/usr/bin/env python3
import json,sys
m=json.load(open("assets/manifest.json",encoding="utf8"))
required={"id","path","kind","source","license","commercial_use","attribution_required"}
bad=[]
for i,a in enumerate(m["assets"]):
    miss=required-set(a)
    if miss: bad.append(f"asset[{i}] missing: {sorted(miss)}")
    if a.get("license","").lower() in {"unknown","", "proprietary"}: bad.append(f"asset[{i}] has unclear license")
if bad:
    print("\n".join(bad),file=sys.stderr); sys.exit(1)
print(f"PASS: {len(m['assets'])} assets have license metadata.")
