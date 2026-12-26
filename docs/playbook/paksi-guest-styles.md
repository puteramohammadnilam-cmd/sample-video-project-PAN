---
name: paksi-guest-styles
description: "Guest styles for PAKSI videos (26 Dis 2026): one outside style per video on top of the fixed PAKSI frame; six approved (paper collage, sports analysis, blueprint, old newsprint, mini model, scoreboard); comic panels tested, not approved"
metadata:
  type: feedback
---

On 26 Dis 2026 the user wanted new formats but feared losing the brand identity. After seeing three style tests they said "yes add all three to the playbook". On 27 Dis 2026, after four more tests, they said "all except the comic keep it": newsprint, mini model and scoreboard approved; comic panels left out, sample kept.

**Rule:** PAKSI stays the base and ONE guest style comes in per video, about 30% of the look. Never mix two guest styles in one video.

**Never changes (the PAKSI frame):** logo spot, headline spot and type, amber #FFB000 on #050505, source chip, @paksinews end card, and the amber line that opens the video, underlines the headline and closes under the end logo.

**Approved (pick by story):**

| Style | Use for | Avoid when | Code |
|---|---|---|---|
| Paper collage | politics, people, companies | no good photos; one side looks stern and the other smiles (match the expressions) | `Kolaj.tsx` |
| Blueprint | transport, buildings, projects | no measurements or official figures to label | `Pelan.tsx`, `wire.ts` |
| Sports analysis | crashes, floods, viral clips with strong real footage | the clip is soft, grey or short; never draw on victims | `Analisis.tsx` |
| Old newsprint | history, "how did we get here"; dotted print photos on yellowed paper, amber the only bright colour | no real archive photos; a date without a source | `Akhbar.tsx`, `tools/stylelab_bake2.py` |
| Mini model | floods, housing, development; the place as a small model on a dark table | same-day rush (the test took about 30 minutes of Blender rendering); always label ILUSTRASI | `Model.tsx`, `tools/blender/hero/model_benteng.py` |
| Scoreboard | true A vs B with official numbers: bills, prices, budgets, elections | deaths, 3R, or only one number; plainest of the six, so keep it for real contests | `Papan.tsx` |

Everything else stays normal RADAR.

**Not approved:** comic panels (`Komik.tsx`), tested 27 Dis 2026 and left out by the user. Don't pitch or use it unless the user asks; keep the sample and code.

Any other new style needs a style test and the user's OK before a post uses it.

**Why:** a new look keeps the channel fresh, and the fixed frame keeps it recognisable.

**How to apply:**
- Each pitch names the guest style that fits, or says "normal RADAR".
- My suggested pace, not a user rule: about 2 guest-style posts in every 10, and at least 3 posts per style before judging the numbers.
- A guest style is a look, not the hero device. The creative bar still needs a device the channel has never used ([[feedback-push-creative-each-film]]).
- The tests are 18 to 20 s samples, not post templates: a real post still needs the cover, series tag, full story length, caption and paksi-audit.
- Code: `studio/src/films/stylelab/` (shared frame in `Frame.tsx`), entry `studio/src/index.stylelab.tsx`, picture bake `tools/stylelab_bake.py` and `tools/stylelab_bake2.py`. Test videos: `studio/out/_ujian_gaya_hibrid_2026-12-26/`.

Related: [[paksi-brand-palette]] [[feedback-people-photos]] [[feedback-pitch-by-format]]
