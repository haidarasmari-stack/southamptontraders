# Records the date each builder profile first appeared in client/src/data/builders.json, from git history.
# Run from the repository root after adding builders: python3 scripts/build-builder-listed-dates.py
import json, subprocess
path = "client/src/data/builders.json"
commits = subprocess.check_output(["git","log","--reverse","--format=%H %ad","--date=short","--",path]).decode().split("\n")
seen = {}
for line in filter(None, commits):
    h, d = line.split()
    try: data = json.loads(subprocess.check_output(["git","show",f"{h}:{path}"]))
    except Exception: continue
    for row in data:
        s = row.get("slug")
        if s and s not in seen: seen[s] = d
cur = json.load(open(path))
out = {r["slug"]: seen.get(r["slug"]) for r in cur}
missing = [k for k,v in out.items() if not v]
print(len(out), "missing", missing[:5])
from collections import Counter; print(Counter(out.values()))
json.dump(out, open("client/src/data/builder-listed-dates.json","w"), indent=0, sort_keys=True)
