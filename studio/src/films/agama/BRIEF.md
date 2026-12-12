# Scene-builder brief: FOKUS Edisi Khas agama Johor 2027

Film: `studio/src/films/agama/` (entry `src/index.agama.tsx`, comp `FokusAgama`, 1080x1920, 30 fps). Owner integrates; you build ONLY the scene files assigned to you. Don't touch other files (BkjFilm.tsx, Backdrop.tsx, data.ts, other Scene*.tsx). If you need a data field added, list it in your report instead.

## Contract
- Each scene file exports `XScene: React.FC<{t: number; a: number; b: number}>`: `t` = current time (s), `a` = this line's start, `b` = next line's start. Render `null` outside `[a - 0.4, b + 0.3]`. Fade in/out with `env(t, a, b)` from `./ui`.
- All on-screen words come from `./data.ts` (Malay; saya, anda, kita, never awak). Never invent numbers. Never put "·", "→", "/" or em/en dashes in on-screen text.
- Helpers: `./ui` (env, rise, wordsK, Kicker, Reveal, Say, Src, DriftPhoto, Credit), `../../lib/motion` (ARRIVE, LEAVE, CAMERA, STAMP only for stamps, prog, drift), `../../components/motion/RollingNumber`, `../../components/motion/DirBlur`, `../../lib/theme` (BRAND, C), `../../lib/fonts` (SANS, MONO). Read pengampunan/Scenes.tsx for how a finished scene uses them.

## Look and motion (house rules)
- PAKSI amber `BRAND.accent` on near-black; white ink text. Amber only for the one quantity being explained right now.
- Safe area: text and key marks left of x 914 (TikTok rail), between y 240 and 1500. Left margin 64-72.
- Type floor: body 44-48 px, kicker mono 26-28, sources mono 22 in `SRC` grey. Headlines SANS 800.
- Reading time: viewers need ~3 words a second. Text that appears must stay up long enough. Boards: rows readable when paused.
- Literal motion only: things move the way the real thing would (money flows, people appear, envelopes open). No metaphors that need explaining. No static frames: something always drifts or moves (camera drift, slow scale). No overlapping scenes.
- Easing: ARRIVE for landing, LEAVE for leaving, CAMERA for pans. Rolling numbers roll, never flick through random values, never count up from RM0.
- Background plate is already drawn by Backdrop (blurred city/desk, 0.78 scrim). Your scene draws on top.

## Check your work
1. Typecheck: `cd studio && npx tsc -p tsconfig.agama.json --noEmit` (no output = OK; don't use `timeout`).
- Sound cues: only kit job names: whoosh, impact, hit, type, pin, tick, tear, page_turn (never 'pop').

- Film runs at 60 fps (lib/theme FPS). Line start times: compute from DUR in data.ts (cover 0.5 s first).
- data.ts exports LINES and CUES too; add your SFX suggestions to the report, the owner merges them.
- NO AI WORDING anywhere; generated pictures labelled 'ILUSTRASI' only. For this film use NO generated pictures at all: real slides, the MB clip and the Commons photo public/gambaran/kota_iskandar.jpg only.
- 3R: official wording only, neutral tone, no comparison or ranking between religions or communities (no side-by-side totals chart), no adjectives about any group.
- LAST-FRAME RULE: every text block fully revealed >=1.5 s before its scene ends; still each scene at (next start - 0.3 s).
