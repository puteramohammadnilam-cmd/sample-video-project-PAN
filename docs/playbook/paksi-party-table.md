---
name: paksi-party-table
description: "War-room party table kit (films/pilihanraya, 5 Nov 2026), and how to patch a long 3D film by re-rendering sections only"
metadata:
  node_type: memory
  type: project
  originSessionId: 72168d63-8997-4a13-a7cc-82503e461536
  modified: 2026-11-05T03:35:26.713Z
---

`studio/src/films/pilihanraya/` is a 3D war-room table: Malaysian party desk plates on two axes (more religion in policy, more government help), foreign winners drop by label and slide by policy. It runs as the `backdrop` of makeSilentFilm so one camera holds across lines. Party spots come from V-Party data ([[ref-vparty-data]]), labelled on screen, after a double check found our own estimate wrong. Candidate and party stand as separate plates, as the user asked. Reuse it for later foreign-politics posts; keep [[feedback-analogy-ideology]] and [[feedback-censored-israel-names]].

The user made me stop and audit every placement and imagine hostile comments before a re-render; that audit caught real errors, so run it before the first render next time. Render: 10,600 frames at 60 fps took about 35 min at `--concurrency=6`, so the user waits. On 5 Nov 2026 they asked "why so long" after a second full render.

**How to apply:** audit the wording against the user's brief BEFORE the first full render (party names were missed, which cost a re-render). For a late fix, render only the changed frames with `--frames=a-b` and splice with ffmpeg's concat filter (about 3 min). In zsh write `${B1}:end_frame`, because `$B1:e...` is read as a history modifier and the splice fails quietly.

Related: [[feedback-3d-physics]] [[paksi-motion-grammar]]

After any ThreeCanvas render, scan for flash frames: `crop` the table area, print `signalstats` YAVG per frame, flag one-frame jumps. On 5 Nov 2026 frames 30 and 36 came out with an unpainted canvas (textures still loading in a fresh tab); the contact sheets missed them. Fix: render those frames with `remotion still` and overlay them.
