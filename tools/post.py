#!/usr/bin/env python3
"""Post a PAKSI output folder to Instagram, Threads, TikTok through Buffer.

  python3 tools/post.py <out-folder> [--only ig,threads,tiktok] [--topic "Berita Malaysia"] [--dry]
  python3 tools/post.py --cleanup <object-key>      # delete a leftover temp video
  python3 tools/post.py --selftest                  # upload, fetch, delete a tiny file

Video goes to the R2 temp bucket, Buffer publishes it, then the file is deleted.
Keys live in ~/.config/paksi/{buffer,r2}.env (never in this repo).
"""
import json, os, secrets, subprocess, sys, time, urllib.request
from pathlib import Path

CFG = Path.home() / ".config/paksi"
CHANNELS = {  # @paksinews, from Buffer `channels` query 20 Nov 2026
    "tiktok": "6affaed8ece6dfde5f2a4c67",
    "ig": "6affaebfece6dfde5f2a4b65",
    "threads": "6affae22ece6dfde5f2a4516",
}
LIMITS = {"threads": 500, "ig": 2200, "tiktok": 2200}
DONE = {"sent", "error"}  # Buffer PostStatus terminal values
POLL_S, POLL_MAX_S = 20, 20 * 60
COVER_MS = 200  # films open on a 0.5 s cover card


def env(name):
    out = {}
    for line in (CFG / name).read_text().splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            k, v = line.split("=", 1)
            out[k.strip()] = v.strip()
    missing = [k for k, v in out.items() if not v]
    if missing:
        sys.exit(f"{CFG / name}: fill in {', '.join(missing)}")
    return out


def r2(method, key, file=None):
    c = env("r2.env")
    url = f"https://{c['R2_ACCOUNT_ID']}.r2.cloudflarestorage.com/{c['R2_BUCKET']}/{key}"
    cmd = ["curl", "-sS", "--fail-with-body", "-X", method, "--aws-sigv4", "aws:amz:auto:s3",
           "--user", f"{c['R2_ACCESS_KEY_ID']}:{c['R2_SECRET_ACCESS_KEY']}", url]
    if file:
        cmd[5:5] = ["-T", str(file), "-H", "Content-Type: video/mp4"]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"R2 {method} {key} failed: {r.stderr.strip()} {r.stdout.strip()[:300]}")
    return f"{c['R2_PUBLIC_URL'].rstrip('/')}/{key}"


def public_ok(url):
    try:
        # r2.dev answers 403 to the default Python-urllib user agent
        req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "paksi-post/1"})
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status == 200
    except Exception as e:
        print(f"public URL check failed: {e}")
        return False


def gql(query):
    req = urllib.request.Request(
        "https://api.buffer.com", data=json.dumps({"query": query}).encode(),
        headers={"Authorization": f"Bearer {env('buffer.env')['BUFFER_API_KEY']}",
                 "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        d = json.load(r)
    if d.get("errors"):
        raise RuntimeError(json.dumps(d["errors"])[:500])
    return d["data"]


def create(net, text, video, topic=None):
    meta = {"ig": "metadata: { instagram: { type: reel, shouldShareToFeed: true } }"}.get(net, "")
    if net == "threads" and topic:
        meta = f"metadata: {{ threads: {{ topic: {json.dumps(topic)} }} }}"
    q = f"""mutation {{ createPost(input: {{
      channelId: "{CHANNELS[net]}", text: {json.dumps(text)},
      schedulingType: automatic, mode: shareNow, {meta}
      assets: [{{ video: {{ url: "{video}", metadata: {{ thumbnailOffset: {COVER_MS} }} }} }}]
    }}) {{ ... on PostActionSuccess {{ post {{ id status }} }} ... on MutationError {{ message }} }} }}"""
    res = gql(q)["createPost"]
    if "message" in res:
        raise RuntimeError(res["message"])
    return res["post"]["id"]


def status(pid):
    p = gql(f'{{ post(input: {{ id: "{pid}" }}) {{ status externalLink error {{ message }} }} }}')["post"]
    if p["status"] in DONE:
        print(f"  {pid}: {p['status']} {p.get('externalLink') or (p.get('error') or {}).get('message') or ''}")
    return p["status"]


def captions(folder, phonk):
    sfx = "_phonk" if phonk else ""  # phonk captions carry the music credit
    tt = (folder / f"caption_tiktok_ig{sfx}.txt").read_text().strip()
    th = (folder / f"caption_threads{sfx}.txt").read_text().strip()
    return {"ig": tt, "tiktok": tt, "threads": th}


def main(a):
    if a[:1] == ["--cleanup"]:
        r2("DELETE", a[1]); print("deleted", a[1]); return
    if a[:1] == ["--selftest"]:
        f = CFG / "selftest.mp4"; f.write_bytes(b"paksi")
        key = f"selftest-{secrets.token_hex(4)}.mp4"
        url = r2("PUT", key, f); ok = public_ok(url); r2("DELETE", key); f.unlink()
        sys.exit(0 if ok else f"uploaded but public URL not reachable: {url}")

    folder = Path(a[0]).resolve()
    # ponytail: IG test mode (21 Nov 2026): Buffer-sent IG reels got 1-24 views, app uploads 116-535.
    # IG goes by hand from <folder>/ig_test/ until the test ends; then restore ["ig", "threads"].
    nets = a[a.index("--only") + 1].split(",") if "--only" in a else ["threads"]
    if "ig" in nets and "--force-ig" not in a:
        sys.exit("IG test mode: upload IG by hand from ig_test/ (pass --force-ig to override)")
    # phonk version (tools/phonk.py) wins: IG and Threads posts carry music
    # tools/organize.py sorts outputs into 1_NO_MUSIC/ 2_MUSIC/ 3_IG/; look there and in the root
    def find(pat):
        return sorted(v for v in folder.rglob(pat) if not {"_raw", "10mb", "3_IG"} & set(v.relative_to(folder).parts))
    vids = find("*_phonk.mp4") or find("*_nomusic.mp4") or find("*.mp4")
    if len(vids) != 1:
        sys.exit(f"need exactly one video in {folder}, found {[v.name for v in vids]}")
    caps = captions(vids[0].parent, vids[0].name.endswith("_phonk.mp4"))
    topic = a[a.index("--topic") + 1].strip() if "--topic" in a else None
    if topic and not (1 <= len(topic) <= 50 and not set(".&") & set(topic)):
        sys.exit("Threads topic: 1-50 chars, no '.' or '&'")
    for n in nets:
        if n not in CHANNELS:
            sys.exit(f"unknown channel {n}; use {','.join(CHANNELS)}")
        if len(caps[n]) > LIMITS[n]:
            sys.exit(f"{n} caption {len(caps[n])} chars > {LIMITS[n]}")
    print(f"video {vids[0].name} ({vids[0].stat().st_size / 1e6:.1f} MB) -> {', '.join(nets)}"
          + (f" | Threads topic: {topic}" if topic else ""))
    if "--dry" in a:
        for n in nets: print(f"--- {n} ---\n{caps[n]}")
        return

    key = f"{secrets.token_hex(8)}.mp4"
    url = r2("PUT", key, vids[0])
    if not public_ok(url):
        r2("DELETE", key); sys.exit("public URL not reachable; check bucket Public Development URL")

    posts = {}
    for n in nets:
        try:
            posts[n] = create(n, caps[n], url, topic); print(f"{n}: queued {posts[n]}")
        except Exception as e:
            print(f"{n}: FAILED {e}")

    states, waited = {}, 0
    while posts and waited < POLL_MAX_S:
        states = {n: status(p) for n, p in posts.items()}
        if all(s in DONE for s in states.values()):
            break
        time.sleep(POLL_S); waited += POLL_S
    print("status:", states or "nothing posted")

    if all(s in DONE for s in states.values()):
        r2("DELETE", key); print("temp video deleted")
    else:  # ponytail: keep file while Buffer may still fetch it; delete by hand later
        print(f"still publishing; later run: python3 tools/post.py --cleanup {key}")
    if any(s != "sent" for s in states.values()) or len(posts) < len(nets):
        sys.exit(1)


if __name__ == "__main__":
    main(sys.argv[1:] or sys.exit(__doc__))
