---
name: paksi-pitch
description: Pitch the next PAKSI news post (RADAR, FOKUS, SEMAK FAKTA, KUPAS). Use when the user asks "what's next", "next story", "new topic", "apa next", "cari berita", "breaking news", or any request for a new post, even when they add "right now", "go" or "insert it". Scans the news, checks freshness against past posts, reads viewer comments, writes the full ranked pitch, then STOPS for the user's pick. Also use for "recent news", "what's recent news", "latest news" or "news today": that ask gets the titles-only list in section 0a, not a full pitch. Not for "what's next" in the middle of tooling or creative work.
---

# PAKSI pitch

This skill ends with the user's pick. Never write story, scene or 3D code before it, even on "right now". Research agents may keep running in the background while you wait.

**Effort (token plan, user 18 Dis 2026):** first call of the turn, `set_session_effort {session_id: "self", effort: "high"}` (load it with ToolSearch `select:mcp__ccd_session_mgmt__set_session_effort` if deferred). The recent-news list and the pitch run on high. After the user's pick, set `medium` before writing story code: the build reuses a template, and tsc, slop.py and stills catch the mechanical errors. Stay on high only for a new engine component, an engine bug or 3R wording. If the user named an effort for this post, keep theirs. No such tool (Codex, cloud): skip.

## 0. Read the context first
- Mid tooling or creative work, "what's next" means the next step of THAT work. Answer it and offer a pitch in one line.
- After a delivered post it means the next post, going out 1 to 2 h after the last one. Build now, post today.
- Run `date` and `cal`. Check every weekday you write (pitch or on screen) against `cal`.

## 0a. "Recent news" ask: titles only (default layout since 14 Nov 2026)
When the user asks for recent news, latest news or newsworthy topics, skip sections 3 and 4 and reply with this, nothing longer:
- **Scan:** last 24 h up to now. Three web-fetch agents in one message, dated headlines only: FMT nation + The Star latest; Kosmo + Sinar terkini; Al Jazeera + SAYS. Drop anything already posted (past-post checks in section 1) and run the section 2 filters silently.
- **Line 1:** scan window, sources, "headlines only, not fact-checked", any source that failed.
- **Legend:** 🔥🔥 high viral potential, 🔥 medium, no mark = low.
- **By category:** one numbered list running through all categories (Politik / PRN, Jenayah / Keselamatan, Pendidikan, Kesihatan, Ekonomi / Tech, Banjir / Cuaca, Dunia, Sukan / Ringan; fit to the day). One line per title with the key number or place, the mark in front, follow-ups and cautions in brackets (3R, minor, single source).
- **By format:** the same numbers regrouped under RADAR, RADAR VO and FOKUS, each with its mark and a reason of a few words. RADAR VO lists only stories with an official statement, a number and real footage, and names the new device that beats the last VO (user, 15 Dis 2026: "why there's no suggestions for the VO video?"). World items fold into one RADAR DUNIA roundup line. Timed items say when.
- **Viral marks** follow the forward test in section 2 and `paksi-what-performs`.
- Close with `wrap_up` asking which title to pitch. The full pitch (section 4) comes only after the user picks a number.

## 1. Gather (time-boxed, parallel)
- **News:** standard WebSearch, last 24 to 48 h. Malaysian outlets plus official sources (ministry, police, agency statements). Extended search only for one stubborn fact.
- **Past posts:** `grep -i '<topic words>' studio/out/_video-log.md` over the WHOLE log for each candidate (missed the 22 Okt "Ayam Pasar Pudu" when only the last 25 folders were listed), `ls studio/out/` (dated folders), `ls research/`, memory `paksi-content-queue.md` and `paksi-radar-posts.md` (Radar items made outside the studio count too).
- **Sameness:** `grep -A5 '^Sameness' studio/out/_video-log.md; tail -5 studio/out/_video-log.md` for the rules and the last 5 posts' hero device, cover, closing question and hero SFX.
- **Comments:** read the comments on the last 3 to 5 top posts. List repeated questions and rumours (rumours are fact-check candidates, never facts). TikTok Studio via the built-in browser, read only; per-post analytics at `tiktok.com/tiktokstudio/analytics/<videoId>`. If Studio is logged out, say so and move on.
- **Research agents:** at most 2 or 3, sent in one message. Each prompt says: about 10 to 15 min and about 25 tool calls, write findings to the file as you go, stop and write the file when the budget is hit. Message any agent past 20 min to wrap up.
- Before pitching, read every agent's full source list for headlines that contradict the planned line.

## 2. Filter
- **Freshness:** skip anything overlapping a recent post, above all one still circulating, unless there is a new development. Never re-cover yesterday's story without one. Watch topic fatigue (haze ran 574K, 59K, 16K, 10K).
- **Usefulness first, reach second.** Never drop a useful topic (policy, tax, education, legal) for low past views. Data shapes packaging, not topic choice.
- **Forward test:** would someone forward it to the family WhatsApp group? Hits answer a worry the viewer already has, name a place, go out the same day, and put searchable words first.
- **Decision context:** for a single announcement, name the decision the viewer faces and the other official signals on it (advisories, regulator, the other side, a dependency). If the announcement alone is the whole story, say so.
- **Editorial line:**
  - Malaysia-first on PATI, foreign workers and neighbours. Never sympathetic to Myanmar deportees.
  - Scrutinise whoever holds power harder.
  - 3R: big news only, official statements only.
  - Strong words (skandal, rompak, kroni) only when officially established.
  - KUPAS: the user is wary (too long, too many parts). Never post series parts back to back.

## 3. Label the format and rank
- **RADAR:** one fresh fact, alert or number, at a map-able place. 16 to 28 s by default, ready in about 1 to 1.5 h. Longer is fine when the topic needs the time for viewers to understand (user, 15 Nov 2026): say the length and what the extra seconds buy in the pitch.
- **FOKUS:** conflicting accounts, money trail, history, several stakeholders, needs evidence or clips. 60 to 95 s by weight, about 2 to 3 h to build.
- **RADAR VO** (user, 15 Dis 2026; was TAKLIMAT): a briefing-room voice-over on one real story. HQ asks, desks answer; real news footage and photos in an evidence feed under each line, after a dive into the place. About 60 to 75 s, about 3 h to build (footage hunt, TTS, render). Best when the story has an official statement, a number, a document and footage. Each one must beat the last RADAR VO's devices (Sri Semantan set: KL dive into the feed, lock-on zoom, redacted subject file, BNM list scan); name the new device in the pitch.
- **SEMAK FAKTA:** a viral claim check, posted as a TikTok reply to the comment, with the verdict in the first 2 s.
- A how-to (the viewer has to do something with several steps) is a FOKUS even from one fresh number: a RADAR would leave the real questions in the comments. Put the action in the first 25 s.
- A big story can get both: RADAR now, FOKUS later.
- Rank by "can go out today". If the last post was under an hour ago, rank by "ready inside about 1 to 1.5 h". A pick that waits for a trigger goes in a separate LATER slot, never #1. If the best topic is FOKUS-sized, offer a RADAR cut of it now.

## 4. Write the full pitch in the message
Never only in the end-of-turn box. For each of 3 to 5 picks, in this order:
1. **Format + freshness/overlap note FIRST** ("Baru: … (23 Okt)" or "Bertindih dengan post …").
2. What happened: the event date (not the article date) and the key numbers.
3. The viewer's stake or decision, and the comment question it answers.
4. Bold devices planned (creative bar, AGENTS.md: standing order, never wait to be asked): at least one device the channel has NEVER used, carrying the story itself, at hero quality. For FOKUS, lead with 2 to 4 upgrade ideas. Pick the boldest feasible one by default; if time is short, cut scenes, never boldness.
   - Name the hero device as "family: detail". It must pass the sameness rules in the log header: a family already used twice in the last 5 posts is out (on 25 Okt that meant no 3D diorama next).
   - Name the real artifact it will show (official photo, document page, official clip, real data). If none exists, say so.
   - Name the guest style: paper collage (politics, people, companies), blueprint (transport, buildings, projects), sports analysis (strong real footage), old newsprint (history, "how did we get here"), mini model (floods, housing, development; state render time), scoreboard (true A vs B with official numbers), or "normal RADAR". One per video, on top of the fixed PAKSI frame; it does not replace the new hero device. Comic panels are not approved. Any other new style needs a style test and the user's OK first. Detail: `paksi-guest-styles`.
5. Draft closing question ("Bila/Siapa patut …?"), with an opener plus verb not used in the last 5. The final OK on it happens in paksi-audit.
6. Sources, primary first. Flag anything only SECONDARY.
7. Build time and post time (tonight, not tomorrow).

Then add the LATER slot, the skipped topics with reasons, and a day plan when useful.

Reply in English. Malay only for draft headlines, on-screen lines and caption lines.

Close with `wrap_up` as a recap only (no ask, no buttons) so the box doesn't cut the pitch short. Put the "which one?" question at the end of the message text.

## Detail
Memory in `~/.claude/projects/<project>/memory/`: feedback-topic-approval-first, feedback-full-pitch-text, feedback-pitch-by-format, feedback-pitch-timing-now, feedback-topic-freshness, feedback-decision-context, feedback-fast-research, feedback-long-term-mission, feedback-editorial-playbook, feedback-myanmar-stance, paksi-what-performs, paksi-audience, paksi-content-queue, paksi-radar-posts, feedback-recent-news-titles, paksi-news-scan-sources, paksi-guest-styles, feedback-effort-plan.
