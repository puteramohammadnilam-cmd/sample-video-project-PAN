#!/usr/bin/env python3
"""One-off: post an IG carousel of video slides via Buffer. usage: ig_post.py <with_music dir> [--dry]"""
import json, secrets, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import post as P

d = Path(sys.argv[1])
slides = sorted(d.glob("*_igm_*_music.mp4"), key=lambda p: int(p.stem.split("_")[-2]))
cap = (d / "caption_ig_music.txt").read_text().strip()
fc = (d / "first_comment.txt").read_text().strip()
assert 2 <= len(slides) <= 10, slides
assert len(cap) + cap.count("\n") <= 2200
print([s.name for s in slides]); print(f"caption {len(cap)} chars, first comment {len(fc)} chars")
if "--dry" in sys.argv: sys.exit()

keys, urls = [], []
for s in slides:
    k = f"{secrets.token_hex(8)}.mp4"; u = P.r2("PUT", k, s)
    if not P.public_ok(u):
        for kk in keys + [k]: P.r2("DELETE", kk)
        sys.exit("public URL not reachable")
    keys.append(k); urls.append(u)
assets = ", ".join(f'{{ video: {{ url: "{u}", metadata: {{ thumbnailOffset: {P.COVER_MS} }} }} }}' for u in urls)
q = f"""mutation {{ createPost(input: {{
  channelId: "{P.CHANNELS['ig']}", text: {json.dumps(cap)},
  schedulingType: automatic, mode: shareNow,
  metadata: {{ instagram: {{ type: post, shouldShareToFeed: true }} }}
  assets: [{assets}]
}}) {{ ... on PostActionSuccess {{ post {{ id status }} }} ... on MutationError {{ message }} }} }}"""
try:
    res = P.gql(q)["createPost"]
except Exception as e:
    for k in keys: P.r2("DELETE", k)
    sys.exit(f"createPost failed: {e}")
if "message" in res:
    for k in keys: P.r2("DELETE", k)
    sys.exit(f"Buffer: {res['message']}")
pid = res["post"]["id"]; print("ig: queued", pid)
waited, st = 0, None
while waited < P.POLL_MAX_S:
    st = P.status(pid)
    if st in P.DONE: break
    time.sleep(P.POLL_S); waited += P.POLL_S
if st in P.DONE:
    for k in keys: P.r2("DELETE", k)
    print("temp videos deleted")
else:
    print("still publishing; cleanup later:", " ".join(keys))
sys.exit(0 if st == "sent" else 1)
