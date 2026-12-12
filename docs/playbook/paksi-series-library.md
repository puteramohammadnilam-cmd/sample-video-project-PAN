---
name: paksi-series-library
description: "From 16 Oct 2026, NEW posts only: series + topic label on the cover (SeriesLabel) and #Paksi<Series> + #Paksi<Topic> in captions; old and current posts stay untouched; pins and the link-in-bio page come later"
metadata:
  node_type: memory
  type: project
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-10-16T13:58:41.960Z
---

On 16 Oct 2026 the user approved the "reference library" plan (mockup: `studio/out/_mockups/library/PAKSI_library_mockup.html`) with one condition: **apply it to future posts only. Leave old and current posts alone**, meaning no re-renders, no caption edits and no pin changes on existing posts.

**Why:** TikTok playlists aren't unlocked yet (9,654 followers on 16 Oct). Labels plus our own hashtags make the profile work like a topic library in the meantime. This serves [[feedback-long-term-mission]].

**How to apply, on every new post:**
- **Cover label:** `components/SeriesLabel.tsx`, with `series` set to RADAR, SEMAK FAKTA, KUPAS or FOKUS, and a short `topic` word (Jerebu, Cukai, Skam, Umrah, Sekolah, Mahkamah and so on).
  - RADAR: set `label: {series, topic}` on the Story. It shows under the scope from the tag-in until the sources. Pick the in-app cover frame inside that window.
  - FOKUS and KUPAS: set `cover: {..., label: {series, topic}}` in the SilentFilm config. It sits top right on the 0.5 s cover card. If the cover has a face box, add `top` to move it below the face (Najib test: `top: 740`).
  - Check that it doesn't collide with story-specific top-right layers in stills.
- **Caption hashtags:** exactly 1 series tag plus 1 topic tag, using the same words as the label, alongside the usual tags.
  - Series tags: #PaksiRadar, #PaksiSemakFakta, #PaksiKupas, #PaksiFokus.
  - Topic tags: #PaksiJerebu, #PaksiCukai, #PaksiSkam, #PaksiUmrah, #PaksiSekolah, #PaksiMahkamah and so on.
  - Reuse an existing topic tag before inventing a new one, and keep the topic list short.
- **Later, not now:** pin one "start here" post per series once new labelled posts exist. Build the "Rujukan PAKSI" link-in-bio page from new posts only, pulling them from Studio by their #Paksi<Topic> tag.

Related: [[feedback-cover-frame]] [[paksi-short-edition]]

**Label look changed 16 Oct 2026 (night):** the user said the first label (amber RADAR chip + dark topic chip) read like a description of the video, because it used the same chips as the story content. They picked a **paper luggage tag** from 3 mockups (tag, edge tab, sticker): punched hole, tilted -4°, "SIRI PAKSI" kicker, series word, dashed rule, "#TOPIC", with a colour strip on the right edge per series (RADAR amber, SEMAK FAKTA ink, KUPAS amber+ink, FOKUS ink+amber). It lives in `components/SeriesLabel.tsx`, the only style. Rule: the label must never share shapes or colours with in-story chips, so it reads as a label, not content. The first labelled post, sawit RADAR, kept the old chips.

**Renamed 16 Oct 2026:** the user disliked "FILEM" (some of these videos are short), so single-topic deep dives are now called **FOKUS** (#PaksiFokus). Use FOKUS in labels, tags and pitch labels from now on. Older notes that say FILEM mean the same format.
