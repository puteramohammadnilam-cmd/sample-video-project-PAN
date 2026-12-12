---
name: feedback-house-style-cukai
description: The Cukai Bajet 2027 film (10 Oct 2026) is the PAKSI house style for all future films; always deliver a short caption with every video
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0ce04e81-01b3-4bd1-9afc-1b633be09232
  modified: 2026-10-10T14:28:49.615Z
---

The user said "nice i really like it. make sure our style is like this in the future" about `studio/src/films/cukai/` (Cukai Bajet 2027, 90s). They also asked for captions to be provided automatically every time.

The house style it set:
- **Engine:** silent-film engine (`components/silent/SilentFilm.tsx`) with the amber BRAND palette, kinetic text with amber highlight boxes, a transition and SFX on every line, chapter wipes, shake and flash on impacts.
- **Cold open:** real footage — a clip of the official speaking (`ClipViz` Broadcast card, karaoke subtitles verified with Whisper), with an amber slam on the key number.
- **Evidence:** zooms into the official documents (`DocViz` DocZoom with highlighter sweep).
- **Personal maths:** "Kiraan Paksi" examples (payslips, a curve) with self-checked calculations and assumptions stated on screen.
- **Twist and reactions:** a twist or counterpoint, then a balanced reactions deck (government, coalition partner, opposition, experts) from headline screenshots.
- **Close:** a hook question, then credits with the logo.

**Why:** the user explicitly approved this as the standard.
**How to apply:**
- Start every new film from this structure and its components, adapting the scenes to the topic.
- Always write `post_short.txt` (and `post.txt` if useful) in the film folder, and paste the short caption in the delivery message without being asked. Caption format: hook sentence plus key facts, the closing question, a sources line, photo/clip credits, and hashtags (#Paksi first).
- **NEVER** write "Video (ini) dihasilkan dengan bantuan AI" or any similar AI-assist wording, in captions or on screen. The user ordered it removed on 10 Oct 2026. The script `disclosure` field holds only clip and data credits; leave it empty if there are none.
  - Superseded 19 Nov 2026: no AI wording at all, even for photoreal generated images; label them "ILUSTRASI" only ([[feedback-no-ai-wording]]).
- On 10 Oct 2026 the user asked for "proper captions", so deliver BOTH every time:
  - **`post.txt`** for TikTok and IG: the `gajimin/post.txt` format, under 2,200 characters (IG limit). It has a hook line, 3–5 short paragraphs, the closing question, a "Sumber:" list one per line, photo/clip credits, the Kiraan Paksi note, and hashtags. No AI line.
  - **`post_short.txt`** for Threads: at most 500 characters. A hook, 3 bullet facts, the question, a one-line source, and 2 hashtags.

Related: [[paksi-silent-film-format]] [[paksi-brand-palette]] [[paksi-asset-rules]] [[paksi-video-clips]] [[feedback-no-teaser-chips]]
