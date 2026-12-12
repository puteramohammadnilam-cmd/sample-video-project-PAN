---
name: paksi-politik-room
description: "FOKUS POLITIK 24 jam roundup kit (films/politik, 14 Nov 2026): 8 live screens on an octagon in CSS 3D, one camera turn, every story stamped BERLAKU or CAKAP, tally at the end"
metadata:
  node_type: memory
  type: project
  originSessionId: 68e074b2-a259-4655-addd-adc08f7fb5b6
  modified: 2026-11-14T00:15:47.548Z
---

On 14 Nov 2026 the user gave a list of 8 political items from the last 24 hours and asked for a "fokus politik edition" that is "not just a typical update", with creative and bold visuals. Built `studio/src/films/politik/` (comp `FokusPolitik24`, 102 s). User feedback on the finished film: not yet received when this was written.

**The format:**
- One room: eight screens on the sides of an octagon, built in CSS 3D (`Room.tsx`), so every screen is live DOM type, sharp at any angle. No WebGL, so it renders at `--concurrency=6`.
- One take: hero orbit from above (hook words over it), drop to screen 1, a 45 degree turn per story (1.6 s, pulls back mid-turn), rise again for the tally. Camera poses come from `poseAt(t, plan)`; height leads on the way up and trails on the way down so the lens clears the near screens.
- The sorting rule is the editorial idea: each screen gets a stamp, BERLAKU (it happened, amber) or CAKAP (somebody said it, white outline). The film ends on the count ("3 BERLAKU, 5 CAKAP"). The death notice gets a soft stamp, no slam.
- Each screen: poster (number, key word, portrait) when the camera is away, live content when it lands (`screensA.tsx`, `screensB.tsx`, data in `screens.ts`). Floor carries the story numbers and arcs naming the arena (MELAKA, NAJIB, SARAWAK), turned to face the camera.
- Runs as the `backdrop` of `makeSilentFilm` with every line `style: 'none'` and `chapters: []`; the room draws its own progress mark, hook and tally.

**How to apply:** for the next politics roundup, copy the folder, swap `screens.ts` and the two screen files, keep `Room.tsx`. Eight stories fit the octagon; `N` follows `SCREENS.length`. Keep the user's roundup rule ([[feedback-roundup-5s-per-country]]): holds of 7 to 10 s, viewers pause to read. TikTok caption with 9 source links only fits 2,200 characters with Sinar's short `ampArticle/<id>` links and a tight body.

Related: [[paksi-party-table]] [[paksi-radar-dunia-roundup]] [[feedback-push-creative-each-film]] [[feedback-closing-question]]
