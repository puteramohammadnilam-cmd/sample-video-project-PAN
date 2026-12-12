# PAKSI video techniques (Format 2 and above)

Scope: production techniques only. Brand guideline (colours, fonts, logo marks) left out.
Format 1 = silent film / FOKUS house style (Cukai structure). It is the base; everything below builds on it or sits beside it.
Rule across all: each technique is **opt-in for NEW posts only**. Old posted films are never re-rendered or changed.

---

## 0. Format 1 baseline (for context only)

- Silent film: no voice, on-screen Malay text, SFX + music, real footage or code-drawn visuals.
- Engine: `makeSilentFilm` (`components/silent/SilentFilm.tsx`), `script.json` lines with `dur`.
- House parts: 0.5 s cover card, chapters, FollowCard end card, FollowPill mid-film, credits line ≥ 7 s.
- Pipeline: research → fact file → script → audit → render → `tools/finish.sh` (48 kHz) → output folder + captions.

---

## FORMAT 2 — RADAR (short breaking news, ≤ 28 s)

Globe/map short in the Netwatch style. Engine: `studio/src/films/radar/`.

### Core engine
- three.js globe (world relief) + sharper patches draped over the region. Camera = lat/lon/alt keys, log-alt fly-to.
- One `Story` object per short: headline segments, brief, sources, patches, camera keys, badge, pins, card, SFX cues.
- Timeline ~16–28 s. Camera last key = first key so the loop is invisible.
- Source links shown on screen at the end + same links in caption.
- Tags by story type: local, world→Malaysia, Malaysia→world.

### Map building blocks
- Pins, badges (slam), seals, highlight masks per state/country (`hl`), flights (`flights[]`) with trail + "ILUSTRASI".
- Animate the story's subject on the map (plane, ship, convoy, plume). If real route unknown, keep it inside the stated area.
- 3D relief: `Patch.height` + `reliefKm`, tilt + slow orbit.
- Numbers on the map: light columns sized by value, tidy top label rail with leader lines, rolling odometer (true carry).
- Mechanism with motion: money streams to account nodes with stamps, phone mock-up lures (labelled ilustrasi).
- Overlay hooks: `overlay` (blurs with camera), `underlay` (below pins), `top` (never blurred, words), `scene3d` (real 3D inside globe canvas).

### Story kits (reusable device sets)
| Kit | Contents |
|---|---|
| Bold kit | hero jet + formation, `chase` cam, radar `sweep`, `hits` (shake+flash), badge `slam`, photo `reticle` |
| Local kit | LightColumn, MoneyStream, AccountNode, Odometer, LurePhone, LogoTile |
| Weather kit | StormClouds + lightning, Rain, KmRing (real km), line pictograms |
| Bold kit 2 | Arc3D route (cut + BATAL stamp), FlapBoard, DayStrip, Stamp, VerdictTrace, Gavel, PrisonBars, MonthGrid |
| Street kit | OSM Buildings3D, StreetNet, TrackCloseUp, CarTop, Tape counter, ClockHUD |
| Fact-check kit | ViralPost (PALSU stamp + glitch), Ferry, XRayScan, ProfileFlip |
| Time-lapse kit | real hourly data stepped to music drop, SVG columns over 3D haze, giant split-flap cold open |
| Court-case kit | dated timeline rail, window bracket, claim-vs-record split panel, redacted person tiles |
| Route-and-cargo kit | cargo chip, clocks, suitcase grid, cut arc, receipt printing row by row |
| Recon-plate kit | satellite crop as tilted HUD plate, scan line, taxiing jet, honesty strip |
| Threshold kit | "limbo bar" at threshold height, columns turn amber only while piercing it |

### Real data on the map
- NASA FIRMS 7-day CSVs (no key), DOE APIMS hourly feed, OSM via Overpass (mirror fallback), Black Marble VIIRS lights.
- Satellite imagery is the fallback when Overpass is overloaded.

### Viewer-comment replies
- Commenter "infographic" = they mean a VIDEO. Make a RADAR meant as TikTok reply-to-comment: open on comment card + instant verdict stamp in first 3 s.

### Text reveal
- Type-on, left to right, real letters only (scramble removed 28 Oct; garbled paused frames read as AI tell).
- Split-flap boards still flip random glyphs on purpose.

---

## FORMAT 2 upgrades (defaults for every NEW RADAR)

Set on the `Story`. Each has an engine rule that throws at render if broken.

### A. Motion grammar — `motion: 'grammar'`
- Headline, tag, rule on screen from frame 0 (`textDelay` ignored).
- Speed blur (DirBlur) on map layers during camera moves, card/photo entries, text block exit, badge slams. HUD stays sharp.
- House easing: ARRIVE in, LEAVE out, CAMERA for pans, STAMP for stamps only.
- One scene at a time: text leaves before card lands, returns after.
- Camera keys checked: 4×+ dive ≥ 2.4 s, other moves ≥ 2 s.

### B. Look v2 — `look: 'v2'` + `label` + `coverCard`
- Text block: tag, headline (one emphasised word), brief ≤ 15 words typed by words, sources at end. No pills/barcodes.
- Width 830 to stay clear of TikTok right rail.
- Map layer keeps the amber look on purpose (lit region, pins, hotspots, stamps).
- Cover card plays FIRST (0.3 s). Rotate layouts A (hero top, words bottom) / B (words top, hero below) / C (hero full frame, word centred).
- Cover: 2–4 words or one number + real hero. Pick frame 0 in TikTok cover picker; export cover PNG at 0.15 s.
- Type floor: 28 px reading text, 22 px labels (`floor: true`).

### C. Tall stage — `stage: 'tall'`
- Text block drops 150 px, bottom shade follows, series tag shrinks to chip after 3 s.
- Free band y 400–1060. 3D canvas can run `{top:360, h:860}`.
- Hero contrast in 3D: one hero object, backdrop at ~0.4 opacity, hero 2× outline + white rim, hero ≥ 180 px wide at first sight.

### D. Calm intro — `intro: 'calm'`
- Seal ≥ 2.6 s on a still sharp map; pins fully shown ≥ 1.2 s on still map.
- One gentle zoom (≤ 4×, ≥ 2 s). First story beat ~6–6.5 s.
- Sharp area texture at intro zoom (`sat_tex.py` / `radar_tex.py relief`).

### E. Locator dive — `locator`
- The zoom must answer "where is this" on the way down: `ladder` (country → town), `ring` (district), `box` (target box that becomes next scene's frame), `anchors` (known places with dashed measured line + distance, becoming edge chips).
- `moveRule`: any ≥2× zoom or full-frame pan must have something on screen (pin, seal, ring, anchor, card).

### F. Map HD — `map: 'hd'`
- Close patch from Esri z16 (2.4 m) via `tools/sat_tex.py`.
- `mapRule` throws if finest visible patch is coarser than 1.5 screen px at any camera key.
- Never use 30 m DEM / Sentinel-2 under a close dive.

### G. State dive
- Open on the whole negeri (`stateView('<label>')`, 16 prebuilt) before diving.
- `tools/state_tex.py dive` builds nested levels, each 4× sharper, tone-matched.
- `diveRule`: ≥ 0.75·ln(zoom) s per dive; landing key `pan: 0.35`.
- 3D relief (`relief: diveRelief(DIVE)`): camera lifts with terrain, pins/seals/overlays project at true ground height, clearance ≥ 0.5 km.

### H. Mission briefing — `mission` (auto-picked)
- Readouts panel (real camera height, scale bar, counting coordinates), crosshair, lock-on brackets, landing title card (place · region, ground height, coords, time).
- Auto-picks: tone `calm` (deaths/disasters/victims drops crosshair+lock-on), `night` (VIIRS lights), `orbit` (mountain/site/building, ≤ 9°/s), `dossier` (org/project/site, never a private person).
- `mission.area` replaces coordinates with a place name on crime stories.
- Plain Malay labels; no TARGET/MISSION/OPERATION. Keep y 900–1060 free.

### I. Summary beats — `summary` (auto-picked)
- RADAR closes with 1–2 beats, chosen by story detail:
  - `log` (time order), `map` (facts at different places), `known` (confirmed vs unknown, best last beat), `panel` (APA/SIAPA/BILA/BERAPA), `scale` (amounts on one true-scale rail).
- Question goes on the last beat only (needs user OK first).
- Duration per beat = max(animation min, words/3 + 0.6).

### J. ORBIT open (state stories, template stories_scamsarawak)
- Whole-Malaysia outline first, then state seal, then zoom into state over ~3.3 s; sharp state patch fades in only in last 0.5 s.
- Small states need a bridge texture (peninsula z9).
- Not confirmed as default; ask before applying to every state story.

### K. Seals / emblems
- Every negeri/negara shown gets its emblem. Styles: `fill` (IG look), `drape`, `stamp`, `holo`, `seal`, `orbit`.
- Seal goes on the establishing beat, before pins/routes/boxes.
- Malaysia = crescent/star, never Jata Negara.

### L. Beat sync — `beats: {map}`
- `tools/beatmap.py` maps the user's song from the TikTok segment start. Time-warp snaps dives, hits, stamps, cards to beats.
- Song never baked in; deliver `_nomusic`, user adds sound in-app from stated start.

### M. Sound kit — `kit: {style, seed}`
- 32 sounds only (tactical / stealth). `tactical` = security, crime, war, world. `stealth` = money, politics, courts, investigations, victims.
- Seed = post number in log; never same hero SFX as the 2 posts before.

### N. Blender / 3D terrain shots
- Blender 5.2 headless: terrain (`terrain.py`) and OSM city (`city.py`), `shot:<name>` → `shot.mp4` + `anchors.json`.
- `<BlenderShot>` + `useShotAnchor` pins labels onto 3D points per frame.
- Label city renders "ILUSTRASI 3D". EEVEE haze in material, not world volume.
- AWS terrarium tiles → R3F relief (`useLoader` for textures inside ThreeCanvas).

### O. 3D physics guard
- Every moving 3D object declared as a `Body`; `assertPhysics` checks solid (no clipping), grounded, max acceleration. Dropped things use `fall()`.

---

## FORMAT 3 — RADAR DUNIA (world roundup)

- One continuous camera flight ("one take, one planet") across N country stops, ends over Malaysia.
- 3-story version: per stop `n/3` tag, real map event, bottom news chip, amber Malaysia-link chip; finale stamp "3 BERITA, 3 KAITAN MALAYSIA"; recap card.
- 12-story card version: each stop ~5 s, fly ≥ 2.5 s, seal on still map + card together (emblem chip, n/12, title, ≤ 35-word paragraph, source line, second-country chips, KAITAN MALAYSIA tag).
- Words in `top` layer, map effects in `overlay`.
- Every country gets its seal.
- Never draw consequences that are not reported.
- Sign-off line instead of a closing question.

---

## FORMAT 4 — KUPAS (multi-part explainer series)

- Open-ended number of parts; show "BAHAGIAN n DARI N" on cover, intro title, series tag.
- Special intro (pre-mission-briefing style): intel panels with scan-line reveal and scrambling digits → hazard strip → satellite dive in 3 zoom snaps with HUD/dossier/lock-on → 3D category emblem + title.
- Category emblem per issue (new topic = new prop).
- Pacing: hold ~1 s after a beat's last element lands; stagger ~0.1 s; eases 0.3–0.5 s; quiz countdown 5 s.
- Visual-first: one-line caption + bold full visual per beat; do not repeat the same visual, fold repeats in as badges.
- Ending: series roadmap card + Follow, not a question.
- No identifiable minors in negative stories — drawn figures.
- Hook in first second; intro must not delay story > ~3 s.

---

## FORMAT 5 — FOKUS motion grammar (deep dive upgrade of Format 1)

`motion: 'grammar'` in `makeSilentFilm`.
- `timeline: [{line, label}]`: camera slides along a dated rail; other lines `step` (old leaves 0.25 s, new arrives 0.45 s); chapter starts `cut`. Override with `move`.
- Sound follows move: slides whoosh, steps quiet, chapter starts shutter.
- MarkWipe chapter transition (brand mark slides across, 0.56 s). None on first chapter.
- `reveal: true`: music/SFX hush for 0.3 s, impact on the line start. Use once, for the number the film builds to.
- `cover.at: 'end'`: cover becomes last 0.5 s so film opens on motion.
- Viz kit: `RollingNumber` (true odometer carry), `DirBlur` (not CameraMotionBlur in films — it duplicates audio).
- Beat sync for FOKUS: line starts snap to beats within ±0.25 s, lines never shortened > 0.25 s.
- `backdrop` option: a 3D world (party table, ink city) holds one camera across lines.

---

## FORMAT 6 — Ink-line 3D (FOKUS/KUPAS only; RADAR stays on globe)

Storytelling explainer in light 3D line art. Best for transport / physical-object stories.
- Kit: `films/inkline/Ink.tsx`: real R3F geometry drawn as fat line strokes, black fill hides back lines.
- Look rules: flat light tones + world-space mottle, one constant-pixel contour on key objects, only real creases inside, "alleged" = broken contour.
- Stability rules: no line boil, still water, camera at half subject speed, `dpr={2}`, piers ≥ 3.6 units apart.
- Camera: new angle every sentence, each shot only pushes slowly. Long lens (fov 22–28).
- OSM city generator: buildings + lines → `InkCity` (1 unit = 10 m). 483 towns, 4,844 villages prebuilt. Credit OSM on screen.
- Starter kit: Vehicles, Buildings, Props, Figure, Road/Fence/Shed/Rack. Generic only, no brands.
- People: faceless jointed mannequins, roles by label not likeness; solid = confirmed, dashed = alleged, faint = unknown; numbered evidence markers.
- Crime/victim homes always generic models.
- Real photos alongside 3D: PhotoCard + LogoBadge, one asset per beat; real place photo next to any ILUSTRASI model.
- Diorama framing: text band y 330–600, 3D subjects y 700–1450; sets placed far apart; `far: 5000`.

---

## FORMAT 7 — Party table (foreign politics)

- 3D war-room table, desk plates on two axes; foreign winners drop in by label and slide by policy.
- Runs as `backdrop`. Positions from expert dataset, labelled on screen.
- Candidate and party as separate plates.
- Audit every placement and imagine hostile comments BEFORE first full render.
- Late fix: render only changed frames (`--frames=a-b`) and splice with ffmpeg concat.
- After any ThreeCanvas render, scan for flash frames (YAVG jumps).

---

## FORMAT 8 — Aura edit (a side project channel, separate project)

- 17–20 s, black bars, 16:9 footage band in the middle.
- One static hook caption on top for the whole video.
- ~12+ hard cuts (every ~1.5 s or on the beat).
- Real b-roll only (corporate promos, headline screenshots, logo with glitch). No voice, no fact text; music carries it.
- Winning angle: hidden power / mystery. Hook in Malay with English mix.
- One fact chip under the band changes every ~3 s; source line + follow card at end.
- No AI faces; politicians allowed, all parties equal.
- Delivered as hook A/B, each nomusic + phonk version.

---

## Shared techniques across formats

### Real footage and documents
- Download with yt-dlp (venv py3.12 + node runtime): captions first, find moment, fetch only that range.
- Verify words with faster-whisper; if captions and Whisper disagree, drop karaoke and show a static quote card.
- Cut only inside pauses (`silencedetect`), 30–40 ms fades, check clip tail with `volumedetect`.
- Re-run word timings on the FINAL cut file. Snap-to-keyframe can shift the start by seconds.
- Karaoke subtitles in a 16:9 card (`ClipViz.tsx`), duck music, SFX ≤ 0.3 under speech.
- Official PDFs: render with pypdfium2, find highlight boxes with `textpage.search`, DocZoom.
- Page screenshots: headless Edge, crop Jata Negara, re-compose key lines at ≥ 26 px, label TANGKAPAN SKRIN.

### Pictures and people
- Emblems/flags/logos: use freely, credit + log in `licenses.json`. No AI faces.
- Person photos: latest, sharp, neutral expression, mood-appropriate, credited.
- Placement as a designer: one treatment per type, hierarchy, chips ≥ 70 px, clear of date stamp, scope logo, text block, TikTok right rail (x > 930, y 900–1550). Any overlap in any frame is a blocker.

### Camera and motion
- Dives ≥ 2.4 s, other moves ≥ 2 s, sine easing, fewer hops.
- Camera path under every beat (5–6 long moves), data scrims ~0.8 so the map shows behind.
- Literal motion only. If a transition needs explaining, cut it. One scene at a time. No "RM0" counters.
- Illustrations literal too: checklist with ticks not umbrella metaphors; no translated jargon.

### Writing on screen
- Full sentences, casual Malay with natural English, saya/awak/kita (never kau/aku).
- ≤ 3 words/s reading time (roundup cards ~5 s per stop are the exception).
- Say the why; explain every number; origin + destination in frame.
- Plain labels, no code words. No teaser chips. Censored names (Isra*el, Netany*hu).
- Decision context: pair news with what the viewer should do.
- Run `tools/slop.py` lint; follow the house writing-style rules.

### Audio
- Silent films: ElevenLabs SFX + music, normalise clips before mixing.
- Deliver `_nomusic` only (user adds trending sound in-app). Reuse existing SFX first.
- Finish with `tools/finish.sh`: 48 kHz, -14 LUFS, H.264 level 4.2, 1080p only.
- Different song every video, recycle after 3–4.

### Process gates
- Pitch (RADAR vs FOKUS label) and wait for pick, written in full in chat.
- Fact audit before render: claim table, event dates, 48 h re-check, re-fetch sources verbatim.
- Key-message check: every scene serves the one-line message.
- Closing question: ask user to OK before final render ("Bila/Siapa + patut …?", no yes/no).
- Review lessons run before every delivery; "double check" = re-audit facts + frames + captions and build a bolder v2 unasked.
- Each new film must add at least one new bold idea (don't clone last film).
- Parallel agents for multi-step builds (Sonnet for code, Haiku for lookups).
- Delivery: dated output folder, both captions (`post_short.txt`), cover PNG, series label + 1 series hashtag + 1 topic hashtag, owner stays discreet.
