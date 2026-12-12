---
name: feedback-fact-audit
description: Before any render, run a written fact audit of every on-screen and caption claim (research, revise, review); user was unhappy a wrong date shipped (14 Oct 2026)
metadata:
  type: feedback
---

On 14 Oct 2026 the user had already posted the jerebu "Ya, tapi" film when a check found an error. The panel said "19 SEP: PRABOWO BERI KEBENARAN", but Prabowo accepted the aid at Hambalang on 18 Sep; 19 Sep was only when Zahid announced it. The user said: "next time have your homework done better. research, revise, review, and make sure no mistake."

What went wrong:
- The aid-offer fact came late, from a headline in a research agent's source list ("Indonesia gives green light…"). It was added during the render without a full check.
- The research agent had already listed that contradicting headline, but nobody read the agent's whole source list before the pitch.
- A date was copied from the article's publication date instead of the date of the event.

**Why:** a news page lives on trust, and once a post is up a correction is costly. The user wants zero errors at posting time, not fixes afterwards.

**How to apply (every film, RADAR and carousel, before the final render):**
1. **Research:** after the agents report back, skim each agent's full source list for headlines that contradict our line (e.g. "green light" against "no reply"). Resolve them before pitching.
2. **Revise:** keep a claim table in the research file. For each on-screen string and caption sentence, record the claim, the exact source quote, the outlet and date, the event date (vs the publication or announcement date), and whether it was VERIFIED from a primary source.
   - Numbers: recompute every percentage and multiple yourself.
   - Dates: event date, not article date.
   - Names and titles: current as of today.
3. **Review:** once the stills pass, read every frame's text and the captions against the claim table, one line at a time. Anything added after the pitch gets the same check before render, never during it.
4. **Last check:** search the latest news (standard search, last 48 h) for each time-sensitive claim (e.g. "still waiting for a reply") right before rendering. State in the delivery message that the audit was done and list any claim that is only SECONDARY.
5. If a late fact can't be verified in time, cut it rather than ship it unverified.

Related: [[feedback-key-message-check]] [[feedback-fast-research]] [[feedback-editorial-playbook]]

**Update 14 Oct 2026 (saman RADAR double-check):** the user asked to double-check, and three errors turned up that one wire story (AFP 14 Okt) had led to.
- The "breaking" suit was filed on 16 Sep and first heard on 7 Okt.
- "26 pegawai" was really 10 tergugat plus 17 turut tergugat.
- "darurat nasional" should have been "status bencana nasional".

Rules:
- For any "X sues / X charged / X announced" story, search the original filing or announcement date and the local-language coverage (Katadata, Kompas, Antara) before building.
- Use the counts and legal terms from the primary or local source, not a translated wire paraphrase.

Rule set by the user on 14 Oct 2026: an English-wire feature on a foreign event is never the only source.

**Update 15 Oct 2026 (Laos jet RADAR double-check):** the user asked to "double check ur work". The recheck found three errors in a delivered short.
- A receipt-style card put the US$49,500 booking under the wrong route. The booking was Laos to Manila, not Subang to Luang Prabang.
- The card merged two actors that sources named separately (the booker and the 54-year-old charterer).
- It showed local times without the time zone.
- It also left out the other side of a "bukan dari Malaysia" story: the jet firm has an office in Malaysia and Malaysian owners, and police are still probing it.

Rules:
- Every row on a document-style card (receipt, manifest, case file) maps to exactly one sourced claim. Never merge people or events that the sources keep apart.
- Label any rebuilt document as ILUSTRASI.
- Mark foreign local times ("WAKTU LAOS").
- When the headline clears Malaysia ("bukan dari Malaysia"), still show the Malaysian link that is under investigation, so the post doesn't read as PR.
- Captions get the same audit as the frames.

**Silent corrections (4 Nov 2026, RADAR PERKESO):** 598 VVIPs at 4 pm became 864 by evening. Bernama, The Star and Kosmo changed the figure with no correction note and kept 598 in the URL; BH and Utusan stayed on 598. A second independent check caught it just before render. **How to apply:** right before every render, re-fetch each source verbatim and compare numbers with the claim table, read the wire's own page (Bernama opens in the built-in browser even though curl fails), and search the story by the claim, not by the old number. When outlets differ on anything spoken, find the recording: `yt-dlp "ytsearch10:<name> <topic>"` found 6 clips that WebSearch missed.

**Update 14 Nov 2026 (FOKUS Skandal Nvidia):** the first research agent stopped at coverage dated 10 Nov and reported with confidence that Jensen Huang had NOT resigned; Nvidia's own release of 12 Nov said he had. My own extended WebSearch caught it. For any story that moved in the last 72 h: (1) tell each research agent to state the date of its newest source and to search "today" and "yesterday" by name; (2) run one extended search of my own on the single most important fact before trusting an agent's "latest"; (3) open the primary page (company newsroom, ministry PDF) myself with curl and read the sentence. Same morning, a blanket "TIADA SIAPA DIDAKWA" tag had to go because Singapore charged a fifth person in a related case the day before: absence claims ("no one charged", "no statement") need the 48 h re-check more than any number does.

- 21 Nov 2026: Jumaat FOKUS was checked at 7 am but posted at 13:42; Khoo apologised at about 09:30 and the "belum ada permohonan maaf" line was stale on Threads. Before ANY post command, re-search the story for developments since the last check (especially "setakat/belum" status lines); stop and fix if anything changed.
