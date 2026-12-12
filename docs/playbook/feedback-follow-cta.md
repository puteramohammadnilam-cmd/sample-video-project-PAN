---
name: feedback-follow-cta
description: Every PAKSI film ends with a follow CTA (TikTok, Threads, Instagram) like other news outlets, plus a mid-film follow pill — built into the silent-film engine
metadata:
  type: feedback
---

On 10 Oct 2026 the user asked for a "follow us" CTA like other news outlets on TikTok, Threads and IG.

**Why:** to grow the PAKSI accounts. This is standard practice for news outlets on short-form platforms.

**How to apply:**
- The engine handles it automatically:
  - the credits line renders `FollowCard` (`components/silent/Follow.tsx`): the lockup, a "+ Ikuti" button that is tapped to "Diikuti", the TikTok, Threads and Instagram glyphs, and the handle;
  - the corner logo turns into a `FollowPill` for 3.2 s, starting 1 s into the third chapter.
- Give the credits line at least 7 s in `script.json`.
- Set `follow: {handle: '@…'}` in the film config once the user gives the handles. Until then the card shows 'Cari "PAKSI"'. Never invent a handle.
- The brand fonts have no ✓ glyph, so use the drawn `Tick`.

Related: [[feedback-cover-frame]] [[feedback-house-style-cukai]]

**Update 14 Oct 2026:** the handle is **@paksinews** on TikTok, Instagram and Threads (the user confirmed). It is now the default `HANDLE` in `components/silent/Follow.tsx` and shows on the FollowCard and the RADAR FollowPill.

**Update 15 Oct 2026:** the user dislikes "Diikuti". The pill and end-card button now read **"Follow"** ("+ Follow" before the tap), in components/silent/Follow.tsx, for all films and RADAR.
