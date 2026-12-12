---
name: paksi-kupas-series
description: PAKSI KUPAS = new multi-part explainer series (from 15 Oct 2026), first issue PISA; open-ended part count; MW2-style mission-briefing intro
metadata:
  type: project
---

On 15 Oct 2026 the user named a new segment **PAKSI KUPAS**: each issue is explained in detail over several parts, simply enough for normal people.
- **Number of parts:** open-ended, depending on the issue. Don't show "1 dari 4" counts.
- **First issue:** PISA 2025. A viewer asked for it in a comment, so Part 1 is posted as a reply to that comment.
- **Hook:** "SPM cemerlang, PISA jatuh". On 13 to 14 Oct, Deputy Education Minister Wong Kah Woh defended SPM standard fixing, and Dr Wee said the gap was puzzling.
- **Research:** research/kupas_pisa_p1_facts.md.
- **Intro:** the user wants a special intro modelled on the Call of Duty MW2 pre-mission briefing: a 3D icon and title card that marks the piece as a special part of the series for that issue, before going "to the bottom of the business".
- **Retention rule:** keep the hook in the first second; the intro must not delay the story by more than ~3 s. TikTok average watch is 12 to 16 s ().

Related: [[paksi-short-edition]] [[feedback-push-creative-each-film]] [[feedback-cover-frame]]

**Built 15 Oct 2026** (studio/src/films/kupas/):
- `KupasIntro.tsx`: the engine.
  - Intel-panel hook: glass panels with corner ticks, a scan-line reveal, digits that scramble into place and the source on each panel, then a hazard strip ("JURANG DIKESAN").
  - Sentinel-2 satellite dive in 3 zoom snaps, with a HUD, a typed dossier and a lock-on.
  - Title: the 3D category emblem, "PAKSI KUPAS" in Saira Stencil, the chapter line.
- `Emblem.tsx`: a category emblem for each topic, as the user asked: "a logo category for each issue... PAKSI and [topic] combine together".
  - Hex insignia: gunmetal plate with an engraved hex pattern, gold rim, the 3D PAKSI mark (steel, right arm gold), and a gold banner with the category name.
  - Education: the mark wears a graduation cap and stands on an open book (`EducationProp`).
  - New categories only add a Prop.
- `pisa.tsx`: the PISA spec.
- `tools/sat_tex.py`: EOX Sentinel-2 cloudless 2016 (CC BY 4.0) textures with the sea darkened.

**User feedback on Part 1 v1 (15 Oct 2026). These are rules for every KUPAS part:**
- **Show the part number:** "BAHAGIAN n DARI N" on the cover, in the intro title and as a series tag (`series` option in SilentFilm). PISA is planned as 4 parts:
  1. SPM vs PISA
  2. Cuba jawab soalan PISA
  3. Kenapa jatuh
  4. Negara lain
- **Pacing:** hold each beat about 2 s after its last element lands, then cut. Viewers scan about half the screen; don't wait for a full read. Beats run about 4 to 7 s.
- **Visual-first:** a one-line caption plus a bold full visual per beat, with many beats and more detail. The v1 problem was "all text". Total duration is not a concern.
- **Ending:** no audience question. Use a series roadmap card instead ("Bahagian 1 dari 4 selesai", next part highlighted, Follow).
- **Photos:** no identifiable minors in negative-context stories. Use drawn figures.

**Pacing correction (15 Oct 2026, Part 2):** the user said the scene endings dragged. Rules from now on:
- Hold about **1 s** after a beat's last element lands, not 2–5 s.
- Run animations fast: about 0.1 s stagger and 0.3–0.5 s eases.
- Quiz countdowns are **5 s**.
- Don't repeat the same visual 5 times (the ladder appeared 5 times). Fold a repeat into the next beat as a badge.
- Part 2 went from 113 s to 75.5 s. Music: splice the song so its quiet breakdowns sit under countdowns and its drops hit reveals; cuts at line changes are fine.
