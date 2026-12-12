---
name: paksi-audit
description: Pre-render audit for any PAKSI RADAR, FOKUS, SEMAK FAKTA or KUPAS. Use before every final render, and whenever the user says "double check", "review", "check this", "u ok with this?" or "semak". Covers the claim table, 48 h news re-check, key-message check, frame-by-frame stills review, reading time, closing-question approval and caption audit. On "double check" of a delivered post it also builds a fixed, bolder v2 unasked.
---

# PAKSI audit

The goal is zero errors at posting time. Give an honest verdict first, then the fixes.

## 1. Claim table (in `research/<slug>_facts.md`)
One row per on-screen string AND per caption sentence: claim | exact source quote | outlet + date | event date | VERIFIED (primary) or SECONDARY.
- Recompute every %, multiple and total yourself.
- Rules and how-to steps come from the live official page, read today; an agency PDF can be out of date. If they conflict, say so on screen.
- Use the event date, not the article or announcement date. Mark foreign local times ("WAKTU LAOS").
- Names and titles must be current as of today.
- For "X sues / charged / announced" stories, find the original filing or announcement date and the local-language coverage. Take counts and legal terms from the primary or local source, not a wire paraphrase. An English wire is never the only source on a foreign event.
- Document-style cards (receipt, manifest, case file): one row maps to exactly one sourced claim. Never merge people or events the sources keep apart. Label rebuilt documents ILUSTRASI.
- An allegation stays "dakwaan", next to the denial.
- "kata X" only for X's own sentence: background figures in a wire story (contract value, signing date) belong to the outlet ("lapor Bernama").
- Each SECONDARY claim names its own outlet; never merge two outlets' details into one attributed sentence. Credit lines carry each outlet's own date. Keep the source's preposition and hedges ("dari negara asal" is not "di negara asal").
- Data counts: a number labelled "di <negara>" uses the whole country's polygon, not a box. Name the instrument right (FIRMS VIIRS = satelit NOAA-20, data NASA FIRMS). Use the exact official toll with its "as of" time, never "500+". Open the body of every quoted article; a headline is not a quote.
- If the headline clears Malaysia ("bukan dari Malaysia"), still show the Malaysian link under investigation.
- PAKSI's own math comparing a reported change with another series uses the same start and end years. Check the survey's reference year, not today's rate (Kos Kahwin v1 set a decade's cost rise against a wage rise that ran two years further).
- Anything added after the pitch gets the same check before render, never during it. If a late fact can't be verified in time, cut it.
- Count people and events from the sources, not from the pick's wording: a number in the user's line can be a list number ("2 Merlimau voter's" was one voter). Say the count before building.
- A time in a police report is when the thing happened, not an arrival: no "sampai" or "terus" unless the source says so. A complainant's detail stays attributed on the cover and in the short caption ("katanya").
- Cite the outlet that reported first in the original language, not its English sister copy (Sinar Harian before Sinar Daily). For a law PDF on an agency site, read its amendment list for the regulation shown before calling the text current.

## 2. Key message
- Write the key message in one line. For each scene, ask whether it moves the viewer toward that message. Cut or compress it if not. Background gets at most one beat.
- Pay off the cover or hook promise ("+ ?") before the closing question. Show the question's premise on screen before asking it.
- Fact-check shorts answer the literal question in the first 2 s (yes/no plus a name).
- Decision context is on screen. Never a press release in video form.
- **Real artifact gate:** at least one beat shows real-world material: an official or agency photo, a zoomed page of the real document, an official clip (yt-dlp), real data plotted (FIRMS, terrain, MetMalaysia tables), or a real screenshot. A post that is all generated graphics is flagged; add one or say in the delivery message why none exists. Name it in the claim table.
- Balance: show the other side's full grounds. A death reclassified as murder with people held: "BELUM ADA PERTUDUHAN" on screen plus the other side's account, labelled; use the police's exact noun ("penganjuran acara", not "penganjur"). On Myanmar and PATI, critics go first, briefly and in a neutral colour; the government's answer goes last, in amber.

- **Netizen Q&A (FOKUS, and RADARs on money, markets or probes, since 16 Nov 2026):** before the final render, write 10 to 15 questions in the viewers' words (`research/<slug>_netizen_qa.md`). Answer them with 3 parallel research agents plus my own primary-data pulls, and verify any on-screen answer with a second source. Show the user the Q&A table and the proposed story changes before rendering. Memory: feedback-netizen-qa.

## 3. Closing question gate (BEFORE the final render)
If the piece ends on a question, use AskUserQuestion with 2 or 3 options, recommended first, each with its premise line and why. Stills and captions can carry on while you wait.
- Default "Bila patut …?" for anything promised or pending. "Siapa patut …?" for burden. "Berapa lama lagi …?" only for long, documented waits. "Apa … patut …?" is OK when asking viewers for solutions.
- Never "Patutkah / Cukupkah / Setuju atau tidak?". "Kenapa" only with a documented official contradiction, an institutional target, undisputed facts, and no 3R, court case or defamation risk; flag it rather than default to it.
- If the thing already has a fixed date, ask about the gap ("Sebelum 2027, siapa patut tanggung …?"). Never ask what the video already answers on screen (FA-50M v1 asked "Bila … beroperasi penuh?" under "hingga Mac 2028").
- Aim at the authority that owes an answer on the core gap. On PATI stories, aim at the Malaysian enabler (landlord, employer, agent).
- About 7 words max, question word highlighted, the exact same line in both captions.
- A question the user dictates is used word for word.

## 4. Stills pass
`node tools/stills.mjs <CompId> <outDir> <s1,s2,…>`: about 1 per second, plus every beat, including the ending after the card. Open and look at every PNG.
- **Zero overlaps** of text, badges or HUD. An overlap is a blocker, never "minor". Retire a story's layers once its data beat is over.
- **Clearance:** date stamp x 112–440, y 222–300; scope logo top right; text block y ≥ 958; TikTok rail x > 930, y 900–1550. Covers stay inside the 3:4 crop (y 240–1680) and above about y 1550.
- **Map:** origin and destination both in frame; labels on land and nothing clipped; no leftover arcs. Use an arc only if something moved, otherwise pins saying what happened there. Render debug dots when unsure. The story's subject (plane, ship, vehicle) moves inside the stated area, drawn as itself (military jets: `flights[].fighter: true`, not the airliner glyph). Storms follow the official centre positions (CWA, MetMalaysia, JTWC) as a dated track, never a generic eye placed on land.
- **Camera:** dives ≥ 2.4 s, other moves ≥ 2 s, sine easing, fewer hops. No big dive or climb under an overlay (3D take, board, card): speed blur smears it. Finish the move before the overlay lands.
- **Calm intro (new RADARs set `intro: 'calm'`, engine-checked):** the opening must not feel rushed. Emblem seal up ≥ 2.6 s over a still map (no zoom or pan under it), then one gentle move, then every pin fully shown ≥ 1.2 s on a still map before the first story beat. The map at the intro zoom must be sharp: if the patch texture is coarse there (grey blobs), build a sharper one (`tools/sat_tex.py` or `radar_tex.py relief`) for the area first. Expect the first beat at about 6 s.
- **Never a static frame:** the map keeps moving under every beat (a cam path of long moves, not one slow push), data-beat scrims about 0.8 so it shows through. Story rows stay above about y 870 (y 1020 on stage 'tall'), where the text-block shade starts darkening them.
- **Literal motion:** no visual metaphors, no translated jargon. One scene is fully gone before the next. Counters hide until they move (never "RM0").
- **Plain labels:** words that stand alone, no code words with legends. Mak cik at 2x test. Every colour on a data map is named on screen and the named counts add up to the whole (PRN Melaka v1 left 3 of 28 seats unexplained).
- **Real documents:** text must be readable at phone size: push in on the marked words inside a fixed paper frame instead of holding the page still (12 s of still pages read as a slideshow). Check the text width against the frame first; a zoom that cuts the marked words at the edge is a blocker. Blur only personal fields (name, IC, birth date, address, phone, job, officer, signatures). No drawn tile beside a document when the real text can be made legible.
- **Speech clips:** name the speaker on the clip. A claim the speaker quotes to reject gets a label on screen (DAKWAAN YANG X TOLAK, then JAWAPAN X); check it with the sound off. Where outlets differ on a spoken figure, transcribe the recording unprompted, since a prompt pulls Whisper toward the number you feed it, and send the user the audio for an ear check.
- **No echo:** on a FOKUS the line says why, the picture says what; a list or number never appears in both. People by role unless a household name.
- **Every number has a sentence.** The cause word goes in the headline. Answer formal phrases ("Umrah? tangguh dulu"). Cards have 2 or 3 rows, no URLs. A rumour is never printed big.
- **Look:** new RADAR uses `look: 'v2'`, `stage: 'tall'`, `motion: 'grammar'`, `label` and a `coverCard` (rotate A/B/C). On 'tall': free band y 400 to 1060, callouts right of x 840 below `TAG_CHIP_CLEAR` (480). 3D: one hero, backdrop at about 0.4, heavy hero lines, hero ≥ 180 px across at first sight (ref `stories_lpg_tall.tsx`). **Locator dive (from 30 Okt):** set `locator` (ladder, district ring, target box `into` the next scene, anchors with `origin` + `dist`) with a z12 wide patch + an HD close patch (close one fades in mid-dive via `show`); the opening view frames the district above the text block; no dive shows only terrain (engine `moveRule` throws; self-check `tools/check_moverule.sh`). **Map HD (from 1 Nov):** set `map: 'hd'`; build the close patch with `tools/sat_tex.py 16 <box> 0 <out.jpg>` (Esri imagery, 2.4 m, native width, box 5 to 15 km; credit "Esri, Maxar, Earthstar Geographics"), never a 30 m DEM hillshade or Sentinel-2 (`s2`) under a close dive. Engine `mapRule` samples the whole camera path (every 0.1 s) and throws when the patch under the target is coarser than 1.5 screen pixels on a hold, or 2.5 during a big move (resolutions in `public/radar/tex_meta.json`, written by the tools). Still at the closest hold must show trees, roofs, roads. **Whole-state opening + seamless dive (from 1 Nov):** open on the WHOLE negeri, never a zoomed-in chunk: `cam[0]` = `stateView('<seal label>')` from `states.ts` (all 16 negeri prebuilt in `states.json`, keyed like the seals: Melaka, Pulau Pinang). Build the dive once per story: `/usr/bin/python3 tools/state_tex.py dive '<negeri>' <lat> <lon> <slug>` writes tone-matched nested levels down to 2.4 m plus `films/radar/<slug>/dive.json`. In the story: `patches: [WORLD, ...divePatches(DIVE)]`, `hl: maskHl(PATCHES, fn)`, and `pan: 0.35` on the landing key (the slide from the state centre finishes while still high, or the map smears). Big dives take ≥ 0.75 · ln(zoom) s (engine `diveRule`; whole Sabah to 9 km = 4.1 s), so the first story beat lands about 1.5 s later than a district-only dive. **Mission briefing (DEFAULT on every new RADAR from 2 Nov, applied without asking; user: "modern warfare / hitman intro", then "implement automatic in the future"):** always set `mission: {tone, target, land, place, region, time}`: live KETINGGIAN / SKALA / LOKASI readouts during the dive, a landing title card (place · region, ground height, coordinates, local time), and a lock-on. Use `tone: 'calm'` for deaths, disasters and victims (readouts + title only). Optional per story: `orbit(pose, t0, t1, deg)` after landing (mountains, sites, buildings), `<Dossier>` for the organisation/project/site (never a private person), and `night: () => 1` + `state_tex.py dive ... --night` for events that happened at night (real NASA city lights; credit "NASA GIBS (VIIRS Black Marble)"). Plain Malay labels only, no English game words. Keep y 900 to 1060 free of story overlays from `land` to `land + 2.3`. **Closing summary (DEFAULT on every new RADAR from 2 Nov, applied without asking; user: "all should implement depends on the detail of the story... sometimes we need to put all style"):** use `summary: {beats, ask, credit}` (`summary/types.ts`) instead of the paper card. Pick each beat by what the story HAS, and chain beats when it helps understanding; the question shows on the last beat only:
  - `log`: there is a clear time order (raids, accidents, a day of statements).
  - `map`: facts belong to different real places (site, police station, council). Give real lat/lon; the engine projects them and checks they are in frame.
  - `known`: something is confirmed AND something is still unknown (probes, accountability). Best last beat, because the question asks about the gaps.
  - `panel`: plain APA / SIAPA / BILA / BERAPA. Use it for anything else, and as the calm-tone default.
  - Typical chains: `log → known` (raid), `map → log → known` (multi-site incident), `panel → known` (project or policy).
  - Length: a RADAR keeps to 28 s, so it gets 1 or 2 beats. Use a full chain only when the detail needs it, or for FOKUS (33 to 45 s RADARs sink).
  - Every pick is automatic: tone, night, orbit, dossier and the beat chain. Report them in one line of the audit, with the reason for each, and don't stop to ask. The closing question still needs the user's OK.
  - Each beat runs the longer of its animation (`minSOf`) and its reading time (about 3 words/s). `summaryRule` checks order, counts, durations, ask, and map frame. Put sources in `credit`, because a summary that runs to the end hides the end links. Full-stack template (whole-state dive, relief, mission, summary): `makeDemo` in `demo/missionDemo.tsx`. Swap the fake data for real data and drop the CONTOH `top` chip and `contoh: true`. Demos: `demo/missionDemo.tsx`, `studio/out/_mockups/mission/`. Mountain or slope stories: add `relief: diveRelief(DIVE)` (dive.json carries true-scale height per level), so the ground stands up in 3D and pins, anchors, box and camera target sit ON it; without it, pins on a tilted mountain land km off. **Hillshade (DEFAULT from 13 Dec 2026):** with `relief`, also set `shade: DIVE_SHADE` (0.6, `states.ts`), so slopes are lit and read as 3D. New dives carry shade maps; for a dive built before 13 Dec, run `/usr/bin/python3 tools/state_tex.py shade <slug>` first (the engine throws if shade is set without maps). **Haze (DEFAULT from 13 Dec 2026):** also set `haze: DIVE_HAZE` (1.0) on every dive, relief or not, so far ground on tilted views fades and the map behind the header chips calms down; check the target and pins stay sharp in the stills. **Dense mesh (DEFAULT from 13 Dec 2026):** also set `mesh: DIVE_MESH` on every relief dive; if a render loses its WebGL context, lower `--concurrency`. Self-checks `tools/check_moverule.sh` (move, map HD, relief). Template `stories_state_dive.tsx`; demo `studio/out/_mockups/state_dive/`. Template `stories_lpg_locator.tsx`. Headline from frame 0. Cover at the FRONT. Luggage-tag series label with no collisions. Type ≥ 28 px for reading, ≥ 22 px for labels: set `floor: true` on the Story or SilentConfig and `floor` on Cover (source line, chapter label, series tag, disclosure, follow pill, face tag, credit; unset keeps posted films unchanged). RADAR length 16 to 28 s by default, 30 s target (`lengthRule` flags more; Studio 7 Nov 2026: average watch stays ~13 s at any length, so every second past 30 cuts the ratio). **Over 30 s is allowed when the topic needs it (user, 15 Nov 2026, replaces the ask-first rule of 14 Nov):** draft the script, count words at 3 a second; if a version that doesn't confuse viewers needs more than 30 s, build it at that length, no ask. Extra seconds go to explanation, never to padding or a longer intro. Never clip words to force 30 s; state the length and what the extra seconds buy in the pitch, and report the final length in the delivery message.
- **Sameness (vs the last 5 rows of `studio/out/_video-log.md`, rules in its header):** hero device family used at most twice in the last 5 and no repeated detail; coverCard layout differs from the post before; closing question opener plus verb not in the last 5, same opener never 3 in a row; the hero beat carries one sound outside the core kit (whoosh, type, ping, blip, decode, impact) that differs from the 2 posts before (reuse the wider library in `public/*/sfx`, `sfxn`). A repeat is a blocker unless the user picked it.
- **Visual slop:** no glow or bloom on everything, no floating particles, lens flares, gradient blobs or HUD chrome that carries no data; one accent (amber) used for meaning, not decoration. Any generated or AI-assisted image: zoom on text, signage, hands, flags, uniforms and insignia; garbled or invented detail is a blocker. A generated image never stands in for a real place, person or event, and the "ilustrasi" label stays on it.
- **No scrambled text:** since 28 Okt every RADAR text reveal types on with real letters (`decode()` in `films/radar/ui.tsx`); a paused frame must never show random glyphs. A new local text effect uses `decode()` or a fade, never its own scramble. Split-flap boards are the one exception (a deliberate device).
- **3D colour in the globe:** the RADAR globe canvas is `linear`, so a mesh colour passed as plain hex renders darker and more orange (amber came out 226,97,0). Wrap every mesh colour inside `scene3d` in `flat(hex)` from `films/radar/globe.tsx`, and hand-shade box faces (the scene has no lights) so 3D reads as 3D.
- **3D physics:** every moving 3D object is a `Body` checked with `assertPhysics(scene, bodies, span)` (components/three/physics.ts) in the scene's render: no passing through each other (0.5 m clearance), vehicles sit on their road/deck/sea (no floating or sinking), nothing starts, stops or swerves harder than 8 m/s² (ships and trains far less), dropped things use `fall()`. Intended contact (a crash, a boarding) goes in `contacts`. A render that throws this rule is a blocker, never waved off.
- **3D set (default since 14 Nov 2026, user-approved after the FOKUS Nvidia v2 pass):** build a new ink-line 3D set from `films/inkline/kit/SetKit.tsx`; reference scene `films/cipfokusv2/Gate3D.tsx`. Check in the stills:
  - Two states that carry the message differ at thumb size, by more than one thin part (up vs down, white vs amber, flowing vs stopped).
  - Three line tiers (`HERO`, `STRUCT`, `FAINT`): the subject reads before the scenery.
  - The ground is a toned surface with contact shadows; nothing floats on pure black.
  - Something moves besides the camera (wheels turn, a cab dips on the brake, a beacon blinks, lights die).
  - Gate or sign words are painted on the 3D plate (`Painted`); the HTML label carries the condition and sits beside or above the plate, never on it. One main label per beat.
  - `assertCamera` and `assertLabels` (components/three/takeRules.ts) run in the scene's render beside `assertPhysics`: camera at least 2 m from every body, moves over 1 m last at least 2.4 s, no label over a plate, a chip or another label. Physics boxes are sized from the drawn geometry (bumper, mirrors). A throw is a blocker.
  - The dim blurred photo plate stays under the 3D chapter so it does not look like a different film; raise its bottom scrim (`botA`) so no grey band shows under the stage.
  - A set about 30 m long cannot fill the stage in one wide shot: frame it on the diagonal and put one label at each end.
- **Assets:** one treatment per type. Every negeri or negara that is lit or named on the map gets its seal (`seals: [{place, from, to}]`, emblems from `films/radar/emblems.json`; new place = PLACES row in `tools/emblems.py`); pins/badges take `icon: emblem(place).file`. Malaysia is the Jalur Gemilang crescent and star, never the Jata Negara. Seals go on the establishing beat, before pins/routes/caption boxes; chips ≥ 70 px; seals clear of pins, overlays, text and chrome in every still. People photos are the latest, sharp, mood-appropriate and credited.
- No teaser or open-loop lines ("Di hujung video …").

## 5. Reading-time table
For each text block: words | seconds fully on screen | seconds needed at about 3 words/s.
- First 4 s: the headline plus at most one line.
- Card bottom line ≥ 2.5 s. Summary ≥ about 6 s after typing ends.
- If something is short, extend `dur` before cutting text. Flag what's still short in the delivery message.
- **Last-frame check (19 Nov 2026, user caught cut notes in a FOKUS):** render a still at every scene's end (next line start minus 0.3 s). Every text block must be fully revealed there, and the last one should have finished at least 1.5 s earlier (reveal end = start + words / wps). Late grey notes and quotes are the usual offenders.

## 6. Wording and captions
- Load `the house writing-style rules` for captions and on-screen copy.
- Saya, anda, kita on screen and in captions, never kau, aku or awak (a direct quote may keep it; anda since 19 Nov 2026).
- **DBP standard Malay (since 5 Dis 2026, user rule):** every on-screen sentence, cover line and caption follows Dewan Bahasa dan Pustaka: spelling and terms per PRPM (prpm.dbp.gov.my), grammar per Tatabahasa Dewan; tidak/sahaja/hendak/sudah, never tak/je/nak/dah; di- joined to verbs, di/ke apart from places; DBP terms before English. Overrides the older English-mix wording advice. Memory `feedback-dbp-malay.md`.
- Natural Malay: "full refund", "pindah ke", "tukar tarikh", "kosong" (never "sifar"). Never soften "batal" to "ditangguh". (Still: "kosong" not "sifar", never soften "batal".)
- **Slop lint**, on the captions and the story's on-screen strings:
  `python3 -I tools/slop.py studio/src/films/radar/stories_<slug>.tsx $(find studio/src/films/radar/<slug> \( -name '*.tsx' -o -name 'post*.txt' \) 2>/dev/null)`
  (FOKUS and KUPAS: point it at that film's folder instead.)
  - FAIL (dashes, "·", "→", "=", slash shortcuts, emoji, AI phrases such as "hakikatnya", "bukan sekadar", "yang pasti", "bukan X, tapi Y", teasers, mic-drop endings) must be fixed. One inside a direct quote may stay; say so in the delivery message.
  - WARN (structure) gets fixed, or the delivery message says why it stays.
  - WARNs from review lessons: fontSize under 22 px, vague attribution ("kata sumber", "kata mereka"), "didakwa" before a charge, and a caption that hedges (dipercayai, disyaki) while no on-screen line does. Fix each, or say why in the delivery message.
  - A new tell the user spots goes into `BANNED` in `tools/slop.py` the same day.
- **Caption shape** (the lint catches some, read for the rest):
  - Attribute inline ("kata Bernama", "menurut FMT"). The Sumber list carries the links, so 2 bracket citations max.
  - Vary the paragraphs: not every one opens on a date or "X kata", lengths differ, 2 to 4 sentences each, mix in one short sentence.
  - Lead with the most human, concrete detail when there is one (the 73-year-old making breakfast), not always the date.
  - Hook: a plain sentence beats "Topik: ayat".
- Keep "ilustrasi" labels and credits. Never any AI wording ("dijana AI", "dihasilkan dengan bantuan AI", "imej AI") on screen, cover or captions (user, 19 Nov 2026); generated pictures say "ILUSTRASI" only.
- Audit captions against the claim table, the same as frames.
- Nothing personal about the owner anywhere. Sign as PAKSI.
- Put the search phrase in the first caption line. Hashtags: #Paksi first, then exactly 1 series tag and 1 topic tag (reuse existing topic tags).

## 7. Last check, right before render
Standard WebSearch over the last 48 h for each time-sensitive claim. Re-fetch every source verbatim and compare its numbers with the claim table: outlets change figures silently, with no note and the old number still in the URL (PERKESO 598 became 864 within 3 h). Read the wire itself (Bernama opens in the built-in browser). If outlets differ on anything spoken, find the recording with `yt-dlp "ytsearch10:<name> <topic>"`; WebSearch misses clips. In the delivery message, say the audit was done and list any SECONDARY claims.

## "double check" = the full routine plus a v2
"2x double check": my own pass, then an independent subagent given the on-screen text, captions and source URLs (not my conclusions); verify its claims myself before acting.
Slop sniff (every double check): give a fresh subagent only the stills folder and both captions, with the question "what here looks machine-made or like a template? Rank the top 5." Fix its top 3, or say why not.
1. Re-fetch the primary sources and redo sections 1 to 6. Look for merged actors, numbers that don't add up, event vs article dates, missing time zones, and one side's allegation stated as fact.
2. Judge boldness: name what's generic and propose stronger devices (real data, real imagery, history, quotes).
3. Build v2 without being asked again: move v1 to `_v1_ralat/`, rewrite both captions, update the claim table, re-render via paksi-deliver.
4. Report the errors found first, then what's new, then any extras not built and why.

## After every review round
Add the new lesson to memory `feedback-review-lessons.md` the same day. If it's a checklist item, add it here too.

## Detail
Memory in `~/.claude/projects/<project>/memory/`: feedback-fact-audit, feedback-double-check-routine, feedback-review-lessons, feedback-key-message-check, feedback-closing-question, feedback-design-placement, feedback-reading-time, feedback-motion-literal, feedback-plain-labels, feedback-slower-camera, feedback-key-visual-v2, feedback-stage-tall, feedback-locator-dive, feedback-natural-wording, feedback-no-ai-tells, feedback-people-photos, feedback-emblems-flags-default, feedback-owner-discreet, paksi-series-library.
