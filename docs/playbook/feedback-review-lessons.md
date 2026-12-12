---
name: feedback-review-lessons
description: "Running checklist of lessons from the user's 'review this / are you sure / u ok with this?' rounds; run it on every film BEFORE delivery, not only when asked"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 410d8796-472a-49d9-8e64-89e697684465
  modified: 2026-10-17T09:13:04.691Z
---

On 17 Oct 2026 the user asked: "always remember lessons when i ask u review this and that". Each review round below found something the user would otherwise have caught. Run this whole checklist on every RADAR, FOKUS or KUPAS before delivering, then add the lesson from every new review round here.

**1. Plain-viewer test.** Watch the sampled frames (about 1 per second) as an ordinary viewer who missed last week's news.
- Words on screen per beat ≤ ~3 words/s. In the first 4 s, the headline plus at most one supporting line (MAS v2 asked for 37 words in 3.6 s).
- Say the *why* in plain words. If something stopped or closed, the cause word (e.g. "diserang") must be on screen.
- Every number on screen needs a sentence. Bare "852 KM" on a dashed line meant nothing.
- Explain formal phrases, or answer the viewer's real question. "Perjalanan tidak mendesak" leaves people asking "does umrah count?", so show the answer ("Umrah? tangguh dulu").
- Cards: at most 2 or 3 rows, big text, no URLs on screen. URLs and extras go in the caption.

**2. Decision context.** Never a press-release-only video. Pair the news with the decision the viewer faces, and with conflicting official signals ([[feedback-decision-context]]).

**3. Map layout** (Prabowo aid, 17 Oct, "are u sure the map layout is correct?"):
- Show both origin and destination in frame (MAS v2 hid Malaysia).
- Labels sit on land, on the side away from the tag, date and edges; nothing clipped.
- No leftover layers (old arcs) crossing the next scene's labels.
- Rows or cards must not cover the place the camera just flew to.
- When unsure about geography, render debug dots for known cities.

**4. Cover card at the FRONT** (0.3 s), never at the end ([[feedback-key-visual-v2]]).

**5. Honesty.** Drop claims that conflict with primary sources (e.g. Tok Mat's "Japan forced to withdraw"). Keep the dates visible so comparisons stay fair.

**How to apply:** treat "review / double check / u ok with this?" as a request for an honest verdict first, then a concrete v-next ([[feedback-double-check-routine]]). Add each new lesson here the same day.

Related: [[feedback-reading-time]] [[feedback-key-message-check]] [[feedback-motion-literal]] [[feedback-design-placement]]

**6. "Simple but no confusion?" (dera RADAR, 19 Okt 2026).** Fixed in v2:
- An arc between two places reads as "something moved there". When only the locations matter (abuse here, arrest there), use two pins that say what happened at each ("DIDERA DI SINI", "6 DITAHAN DI SINI") and a sentence for any distance.
- Name a law with its plain scope when the name could mislead ("akta pemerdagangan orang, yang turut meliputi kerja paksa"), or viewers assume a different crime.
- Never print a rumour's claim big ("Ada pembunuhan..."): a screenshot reads as our claim. Ask the viewer's question small ("Ada orang mati?") and make the official answer the big line.
- The cause word goes in the headline itself ("dipercayai didera"), not only the brief.

**7. Own stills pass (Sarawak RADAR, 23 Okt 2026).** Found before render:
- In look v2 the series luggage tag owns the top right (x ≥ 660, y ~340 to 560) for most of the short. Story chips go in the top-left slot (x 64, y 392, max width 560) or at the bottom (above y 952); full-width rows only below y 600.
- A plane riding an arc must never cross a pin label: end the origin pin (label) before the plane departs, and keep distance labels well below the arc.
- A rolling day counter under "dalam" read as "within 27 days": a counter must count the thing its label names, else show the fixed number.

**8. Data columns on the globe (monsoon RADAR, 23 Okt 2026).** Column height in km must stay small next to camera altitude (0.12 km per mm at alt 1700 worked; 0.34 shot the tips off the top of the frame). North-up views put the north-east coast's columns into the HUD and the series tag: aim the camera north of the data so tips land mid-frame, and pan the camera with the data (Nov north, Dec south). Label boxes go in fixed per-beat slots chosen from a still, never on top of the bars.
**9. Wording on suspects (ambulance RADAR double check, 23 Okt 2026).** A card label like "KESALAHAN" reads as guilt for someone only under investigation: use "DISIASAT ATAS" plus "BELUM DIDAKWA".

**10. World roundup double check (RADAR DUNIA, 24 Okt 2026).**
- "Consequence lines" from a foreign place to Malaysia with a travelling pulse read as movement (evacuees, smoke, aid). Show a Malaysia link as an amber "KAITAN MALAYSIA" chip with the Malaysia emblem, not an arc.
- When Malaysia "awaits a reply", show the other country's own line too (BNPB: assessing offers), same weight, emblem beside each.
- Re-fetch every source right before a double check: Bernama updated the Taiwan story within 5 hours (1 dead, 500+ hurt; the two Malaysians' hospitals; one discharged).
- Real satellite data beats symbolic smoke: NASA FIRMS 7-day CSV, filter by the country polygon, grid 0.12 deg, reveal day by day, label "titik panas dikesan satelit ... kiraan PAKSI".
- Words in the `top` layer (never blurred); map effects in `overlay`.

**11. Second double check (RADAR DUNIA v3, 24 Okt 2026).**
- Storms: plot the official centre positions (CWA, MetMalaysia, JTWC) with a dated track, never a generic eye on the island. Champi's centre stayed offshore east of Taiwan; v2 drew it over land.
- A count labelled "di <negara>" must use the whole country's polygon. A box west of 120E cut southern Java, Nusa Tenggara and the east (45,909 vs 64,893).
- Name the instrument right: FIRMS VIIRS points come from NOAA-20 (column `satellite` = N20); say "dikesan satelit, data NASA FIRMS", not "satelit NASA". Add "bacaan haba, bukan jumlah kebakaran" in the caption.
- Use the exact official toll with its "as of" time (CEOC: 1 maut, 527 cedera, Sabtu pagi), not "500+".
- Open the body of every quoted article; a headline is not a quote (Fahmi 23 Okt).

**12. Murder reclassification after a gig death (RADAR Gig Melaka, 25 Okt 2026, independent re-check by a subagent).**
- Use the police's exact noun: "penganjuran acara" (the organising) is not "penganjur" (a person). Next to a venue row, "SIASAT PENGANJUR" read as naming the venue.
- When a death becomes a murder case and people are held, put "BELUM ADA PERTUDUHAN" on screen and the other side's account (here the venue operator: accident while moshing, CCTV to police), labelled as theirs. Without it, "kes bunuh" plus "10 ditahan" reads as an assault the police never described.
- Search past the first 4 outlets: Malaysiakini had the police chief's own words and the venue's statement that the NSTP and Sinar stories lacked.
- A second, independent reviewer (subagent given the on-screen text, captions and source URLs, not my conclusions) caught both issues; use one for every "2x double check".

**13. Disaster near a construction site (RADAR Tanah runtuh Paya Terubong, 25 Okt 2026).**
- A headline pairing "projek dihentikan" with past construction-site disasters implies cause before anyone has found one. End on "punca disiasat" and keep the stop-work order in the brief.
- "Dua tanah runtuh maut sebelum ini" claimed a complete list (Batu Ferringhi 2019 was missing). Label the selection ("pada bulan Oktober", card tag "OKTOBER"), never "the only".
- Officials' lines on the cause belong on screen, attributed word for word (state exco: "bahagian yang belum siap itulah yang mengalami tanah runtuh" + "punca sebenar belum dipastikan").
- PAKSI's own measurements (terrain profile) say "ANGGARAN PAKSI, DATA ..., BUKAN UKURAN RASMI" and the data year if it predates the site works.
- Long card tags squeeze the Head title onto two lines over row 1: keep tags to one word.

**14. Custody death, two findings (RADAR Noorizwan, 25 Okt 2026).**
- Quote the institution's own release, not a paraphrase: JIPS said "tiada kecederaan pada organ dalamannya"; FMT wrote "no internal bleeding". Open the original statement (Bernama) before a "polis kata" panel.
- Dates in a kicker must fit the place: "IPD CHERAS, 19 SEP HINGGA 1 OKT" was wrong because he was in hospital from 30 Sep.
- Calendar devices: Monday-first fits a 19 Sep to 25 Okt span in 6 rows; write the words inside cells (DITAHAN, HUKM, MENINGGAL, HARI INI), never a colour legend.
- Map pins: measure px per km from a still and place the camera so both pins sit between the chip and the text block; covers with tilt push far pins off the bottom, so keep one mark.

- Our own arithmetic is labelled as ours: "kira-kira 3.6 tong" on screen, "Kiraan PAKSI:" in captions, never inside a "Menurut KPDN" sentence (LPG 27 Okt). A total we add up ("2 + 48 = 50") is shown as the source gave it ("2 diaudit, 48 lagi").
- A suspect's or worker's words stay claims: "mendakwa gajinya RM1,800", not "dibayar RM1,800". Credit hotlines to who runs them (KPDN national, not the state office in the article).
- 3D inside the RADAR globe (Story.scene3d, 28 Okt): wrap mesh colours in flat() from globe.tsx (linear canvas turned amber orange); hand-shade box faces; size data towers from a still (km per px) so labels clear the legend slot (y 392) and the series tag (x > 830, y < 540).
- Double check 28 Okt: a date in an English wire line can be the incident date, not the step date ("IP opened on Feb 5" vs Bernama "kejadian 5 Feb"); read the Malay wire before putting a date on a counter. Keep the source's time qualifier in headlines ("jangan dulu", "buat masa ini"). "di sini" after a two-country number reads as Malaysia only. Avoid absolute legal lines ("hanya ... bukan jenayah"); quote the official's routing instead.
- Two officials at one press conference (cip AI KLIA, 28 Okt): attribute every line to the right one. The military-use line was Kastam's; MITI only said "dwikegunaan" (WMD). Check who said it in the Malay wire before writing "kata X".
- A visual implies a method: an amber scan plane read as an X-ray machine when the source only said "pemeriksaan rapi". Use a plain cutaway or opening, no machine the source did not name.
- Count devices must show the on-screen number: 240 small amber chip blocks read as gold bars and not as "30 server". Draw one unit per counted thing (30 servers, one light each).
- "Tiada tangkapan setakat ini" goes in quotes from whoever said it, and search for earlier cases with the same modus (The Star June: 72 servers, one held to assist) before the claim leaves the official's mouth.
- Cash at a checkpoint (tunai BSI, 28 Okt): never put a general-law penalty (an old BNM AMLA statement) where viewers read it as this case's charge; use what the agency said about this case (AKPS: Customs Act 1967). Say "paras wajib isytihar", not "had", when carrying is legal once declared. Keep "disyaki cuba" in the headline when the source frames an attempt. A closing premise must not answer its own question ("diserah kepada Kastam" under "Siapa patut semak").
- 3D vehicles must look like the named vehicle and colour: a "white Alphard" drawn as a dark ink box read as a panel van; use a light body fill with dark edges, dark glass and a front three-quarter angle.

**11. Two RADARs double check (Mauritius ganja + KL scam, 29 Okt 2026).** Found before render:
- One caption sentence merged two outlets (court from Le Mauricien, "dakwaan pengedaran" from Defimedia). Every SECONDARY claim names its own outlet; a credit line carries each outlet's own date.
- Keep the source's preposition: "mangsa ... dari negara asal mereka" (nationality) is not "di negara asal" (location).
- A camera dive under a 3D take or data board smears it with speed blur. Finish dives before an overlay lands, or keep the camera gentle under it.
- Colour must not contradict the words: "17 bungkusan hitam" stays black with an amber outline, not amber-filled.
- Reading time per tag, not per beat: a tag swapped after 1 s with 9 words failed. Drop tags that repeat the headline.

**15. Arrival vs service (FOKUS Tren, 30 Okt 2026).** "Tiba" and "beroperasi" are different promises: Rapid Rail said the new Kelana Jaya trains arrive 2029 to 2030 but "begin operating in 2031". Open the article body before writing a date line; a headline date ("new trains coming in 2031") can mean service, not delivery. Keep the minister's earlier date on the same measure (first train: Sep 2028 to Mac 2029). Also: for a FOKUS over ~60 s, tools/stills.mjs is too slow (~5 stills a minute); render the video and check `ffmpeg -vf fps=1` frames instead, then ship that render if clean.

**16. Check the record, not just the reports (FOKUS CSA, 30 Okt 2026).** For any "X now supports Y" political story, open the Hansard division list (parlimen.gov.my/files/hindex/pdf/DR-<ddmmyyyy>.pdf) to see how those MPs actually voted last time; it turned "13 MPs sign" into "7 of these 13 did not vote yes when the bill fell 2 short". Also: a party VP at a signing is not necessarily an MP (Faizal Azumu); a 2021 "MoU" its own signers said was "not a CSA" stays "MoU" on screen; a clip that ends before its line ends must fade into a card, never cut to black; long hl phrases in a 100 px hook overflow the right edge, so keep hook highlights to 2 words.

**10. Ayam Puchong RADAR, 2x double check (31 Okt 2026).** The independent fact-check pass found what my own pass missed:
- Keep each source's hedge: MAIS said voltage "dipercayai" too high, police said supply "believed"; dropping "dipercayai" turns a suspicion into our claim.
- Split attribution per speaker: "since 2004" was MAIS, "no valid halal certificate" was police and Bernama's own lead. One chip saying "KATA MAIS" over both was wrong.
- Never write who "led" a joint raid unless a source says so (MAIS said JAIS led, police said their unit ran it with JAIS).
- A chip that lands during a map climb or dive gets smeared by the speed blur: land overlays after the move ends.
- A handout photo printed by an outlet without a photographer credit is "FOTO VIA <outlet>".

**11. Ranau FOKUS, double check (31 Okt 2026).**
- One outlet's loose number can flip the hero: The Star wrote "19 transferred out", FMT and Bernama "11 of 19". Check the count against at least two outlets and against the arithmetic (19 - 11 + 1 = 9) before building a hero device on it.
- Keep "dicadangkan" and "dijadualkan": a proposed reporting date is not a fixed date, and "scheduled to report" is not "promised".
- A counter that rolls from 1 to the top of a range ("48 to 72 jam" counted to 72) states the top as fact; show the range as a fixed band. Days left to a date shown counting up reads wrong; show the number still.
- 2D tiles leaving a board must not slide across their neighbours: fade and rise instead.

**12. Yemen RADAR, double check (1 Nov 2026).**
- A notice reported by Bernama is dated by the report unless the post itself is seen: write "dilapor Bernama, 1 Nov", and say "antara dua laporan" for gaps computed between report dates.
- A route PAKSI draws as a way out (a road to a border, an airport) must say whose idea it is: "BUKAN LALUAN SARANAN KEDUTAAN" when the officials never suggested it, and keep "SEMAK STATUS PENERBANGAN" when the airport's status is thin.
- Keep the scope word: "particularly Mocha and Taiz" is "terutama di", not "bagi yang di". "Peluru" alone reads as a bullet; write "peluru berpandu".
- Satellite stacks over desert: a relief patch seen from high up shows walls at its edges, so fade it (show key) before the camera climbs, and add a mid-zoom patch so moves between zooms don't blur.

**13. Imigresen RADAR, double check (1 Nov 2026).**
- Never build a ratio from two sources' numbers: "15 kali" used JIM's RM100 (a fee for specific cases) against Malaysiakini's package price, while Malaysiakini's own official fee was RM20. Show each figure with its source, or no multiple.
- Quote the official's medium exactly: "secara terbuka" is not "media sosial". "Akan siasat" (17 Okt) is not "sedang siasat" on 1 Nov.
- A seal or emblem next to an agency pin reads as that agency: the DBKL crest beside "Imigresen KL" said City Hall. Seals go on the territory at the intro, never on another body's pin.
- Seeded scatter in TSX: never `x * 1103515245` in JS floats (loses precision and can loop forever); use Math.imul (mulberry32) or plain reading-order runs.

**14. FA-50M RADAR, double check (2 Nov 2026).**
- A closing question the video already answers is dead: v1 asked "Bila patut kesemua 18 FA-50M beroperasi penuh?" under a row saying "hingga Mac 2028". Ask about the open gap instead (user picked "Pesawat apa patut Malaysia beli selepas ini?", premise on a `known` board: second batch considered, type and country undecided).
- Numbers inside a wire story's background are the outlet's, not the minister's: Bernama's "nearly RM4 billion, signed May 2023" was printed as "kata Khaled". Open the article and check whose sentence it is before writing "kata X"; otherwise "lapor Bernama".
- Keep the sequence words of the source: TUDM said test first, then OFFICIAL ACCEPTANCE at end Nov. "Ujian penerimaan akhir, hujung Nov" moved the date onto the test.
- The icon must be the subject: fighter jets get `flights[].fighter: true` (FIGHTER_D in ui.tsx), not the airliner glyph.
- Formation wingman flies behind-right of the lead: on southbound legs it passes WEST of the path, so put pin labels on the east side, and probe the open pose so both jets stay ≥70 px clear of the series chip (v1 crossed it at 4.5 s). Check right-side labels end ≤ x 1040 (shorten the sub).

**15. PRN Melaka RADAR, double check (2 Nov 2026).**
- Every colour on a data map is named on screen, and the named counts add up to the whole: v1 lit 20 + 5 seats and left 3 grey seats unexplained (28). Name each group in a plain chip ("3 KERUSI / BN LAWAN BERSATU").
- "Kerusi PN" reads as seats PN already holds; write what happens there ("PN bertanding di 5 kerusi tanpa calon BN").
- A stated plan is the speaker's words with the source's verb: Bernama's "ready to invite" is "sedia ajak", not "akan ajak", and it goes in as "Zahid kata …", never as a bare confirmed fact.
- "Tiada pencalonan ditolak" came from one site's headline; the wire only says 79 confirmed. Use the wire's verb ("mengesahkan").
- Map-hero covers do not draw story overlays (seat fills): crop a still of the hero beat into an image hero instead.

**16. FOKUS MAS / Amadeus, double check (2 Nov 2026).**
- A checker that could not open a primary page (403) is not evidence against it: JAL's own 30 Okt notice (read in the built-in browser) said customers were already emailed, while 28 Okt press said "will contact". Re-read the primary yourself before changing a line.
- Malaysian PDPA breach rule: the Commissioner notice (72 h) is triggered by significant harm OR significant scale (>1,000 people, guideline 5.2); the 7-day customer notice only by significant harm (8.1, 8.2). With a processor (Amadeus), the clock starts at its notice or clear evidence, whichever is earlier.
- FOKUS hook lines stay short (about 5 to 7 words): a 10-word hook ran five lines into the viz at y 1000.
- Tables and source lines stay left of x 920 (TikTok rail); small text inside big() needs letterSpacing 0, or spaces vanish.
- A stamp sits fully inside the box it labels, or it reads as labelling the neighbour ("DICEROBOH" under the MAS box).
- Don't put one company's exact dates on another company's scene: MAS gave months, JAL gave days.
- 2 Nov 2026: when outlets quote a figure differently, go to the recording and run Whisper unprompted. Prompts pull it toward the number you feed it ("RM100 juta" vs what the audio gave, "beratus juta"). Send the user a short audio clip for the ear check.
- 2 Nov 2026: real speech clips: when a speaker quotes a claim to reject it, label it on screen (DAKWAAN YANG X TOLAK, then JAWAPAN X). Sound off, 'Banyak rakyat kita ni malas' read as the minister's own view. Gloss vague pronouns in subs (Dia (syarikat)) and name the speaker on the clip.
- 2 Nov 2026 (Pakistan 130 review): 'didakwa' reads as charged in court; use 'disyaki' until a charge is reported, and keep 'dakwaan' for what a report alleges. Two figures side by side imply a link: label 'kes berasingan' when no source connects them. A disputed point never sits under DISAHKAN. Never write 'semua' unless the source does. A date in the cover kicker must not read as the event date. Check the close satellite patch for Esri mosaic seams at the landing and at the end alt.
- 2 Nov 2026 (33 negara review): before writing 'only X has data' or 'belum ada', search for the counter-example (LKIM's fish buffer broke it). A count we made from a source's list is not that source's count. A minister's number under DISAHKAN reads as verified: use a panel. Text in the brief must not repeat the beat's card. Globe fillAlt raises the fill with altitude, so leave the default for world views.
- 2 Nov 2026 (AKPS review): on a person in a court case, 'walaupun', 'tetapi', 'masih' next to an official decision imply defiance; state the facts in sequence and say what is unexplained. Never ask 'kenapa' and answer it with our own inference. Never put timing or pressure on the Agong: show the order of steps with 'Yang di-Pertuan Agong' in full. Topic tags frame a story: s.323 is not 'Integriti'. Get exact coordinates of the building from OSM before building a dive: a first guess landed 800 m off on the apron.
- 2 Nov 2026 (750 doktor review): a single anonymous pay figure is a prompt to look for the document: public hospital ads printed the same RM3,840 and gave UD12 too. Literal \u00A0 in JSX text renders as code: use the real character. Whisper medium on a long section misheard 'sedia' as 'sudah': re-run the disputed phrase unprompted on large-v3 and a tight cut before trusting either. Say 'mula' when dates are series start dates.

**17. Own math and generic heroes (RADAR Kos Kahwin double check, 3 Nov 2026).**
- When PAKSI's own math compares a reported change with another series, use the same start and end years. v1 set a decade's 36% cost rise against an 89% wage rise that ran on to the 2025 rate; the same-period figure is 67%. Check the survey's reference year before reaching for today's rate.
- A real photo beats a drawn stand-in when the subject is an everyday thing. A fresh reviewer called the ink-line pelamin a CAD box with lamps; a CC photo of an empty pelamin read at once. Label it FOTO HIASAN.
- Put the hero in the first 3 s when the map only carries a seal. v1 waited 20 s with a map that said nothing about weddings.
- Don't print the headline number twice in one frame, and crop agency watermarks instead of leaving half a word.
- Quote one outlet per attributed sentence: BH's skill line and Bernama's Cabinet line had been merged under 'lapor Bernama'. Attributing to the speaker ('Nancy kata') reads better than an outlet tag on every sentence.

**17. How-to FOKUS, double check (Wang Tak Dituntut, 3 Nov 2026).**
- Read the live official page, not only its PDFs: a June 2024 JANM note gives heirs a relaxation up to RM2,000, and the portal's current FAQ doesn't list it. Say exactly that on screen and send the viewer to the official line; don't state the old rule as current.
- The headline says why, the picture says what. v1 listed the four steps in the line and again on the phone, and "7 tahun" three times in one beat. An independent slop reviewer caught it.
- Documents read better as upright full-width sheets with the whole sentence (`DocZoom` now takes `tilt` and `moveS`) than as tilted crops cut mid-word. On the phone, x 0 to 1080 is fine above y 900; keep text left of x 910 below it.
- FOKUS graphics may run down to about y 1520 left of x 910. v1 stopped at 65% height and left the bottom third black.
- Name people by role on screen unless they are household names ("Menteri Kewangan II", not "Amir"). Scope a claim that a later beat seems to contradict ("Untuk carian ni, tak payah login", then "kena daftar").
- A number beside an unrelated label reads as that label's count: "176" under "Setiap negeri, kaunter JANM" looked like 176 counters; name the unit next to it.

**18. Refugee agency RADAR, double check (UNHCR, 3 Nov 2026).**
- Pick the mission tone for how it reads, not only for victims: a crosshair and lock-on over a UN refugee office reads as a threat, so `tone: 'calm'`. The lock-on also lands on any card started before land + 2.3.
- A `fill` seal sits on the city centre in a small state like KL and hides the pins. Use `style: 'seal'` with lat, lon and size, off to one side.
- Keep the source's hedge on a claim: FMT says the image "appeared to show" a card, so "gambar di media sosial", labelled DAKWAAN. An unseen image is never shown or described as fact.
- Keep the speaker's caveat beside a number he gave: Zahid's 219,472 came with "may not reflect the actual number".
- Translate a real page in English on screen. A caption lead must use the same word as the video ("tunggakan", not "pendaftaran").
- A stamp carries meaning only if the line doesn't already say it: "Arahan Kabinet kepada UNHCR:" then the stamp HENTI DAFTAR.
- Check stills at the END of each beat too. Mid-beat stills hid highlights still wiping in, and a clip card going black in its tail (Broadcast now holds the last frame).
- Two counts on screen must add up in plain sight: 22 forces in a headline beside "20" and "4" read as an error until the row said "JUMLAH 22".
- Read each line for a wrong first parse: "Kerajaan umum nama, alamat..." read as the government publishing names. "Kerajaan kata nama..." fixed it.
- A foreign figure a leader quotes needs its owner on screen: "ANWAR SEBUT 3 HINGGA 10 HARI" read as his advice; "ANWAR KATA NEGARA LAIN NASIHAT" did not.
- The old country's gold must fade within 0.5 s of the next line, or the viewer reads "Jepun" over a gold America.
- Expand agency initials on screen (CSA, NACSA) unless the viewer already knows them, and cap one honesty phrase ("belum kami jumpa") at twice per film.
- Re-read the exact sentence behind the headline claim for its scope before the final render. "State government projects including several contracts awarded as early as 2015" was not said to be in Kampung Melayu Subang, so the screen says "MB semak kontrak sejak 2015" and "kontrak projek negeri".
- A RADAR summary beat runs max(minSOf, all words / 3 + 0.6). minSOf alone gave 32 words in 4.8 s and held the question about 1.5 s.
- Geometry drawn on a map must stay clear of the text: aim the camera so it lands under the text, clip above the text line, and don't draw a path at progress 0 (round caps leave dots).

5 Nov 2026 (found in my own scan, RADAR Piu Piu): per-scene scrims dip to zero between scenes and the map flashes bright for about 0.3 s, so use one scrim across all data scenes. With --concurrency=2 the first frames after the cover can come out with a blank map (frames 18 and 20), which the left-strip blank scan misses because black is under its threshold: scan a mid-frame crop for one-frame jumps and overlay the next frame. chrome-headless-shell hangs on news pages, so plan on a clipping or a user screenshot.

5 Nov 2026, RADAR RON95 (user: "double check after finish"): an independent fact-check agent given the on-screen text and source URLs, run BEFORE the full render, caught a cause implied by wording ('rosak lepas isi') and a caption misstatement; a slop-sniff agent on the final frames caught a place under the wrong state in the locator ladder and a clipped tag. Run both on every post, and check every ladder or chip that pairs a place with a state. Verify their claims first: both also raised points that were wrong (a print version against the recording, a pin that was correct).

5 Nov 2026, RADAR Warga Emas (user: "double check"): take dates and quotes from the official record, not the press. The Vibes wrote Dewan Rakyat sits until 26 Nov; Parliament's takwim says 8 Dec, and that wrong date was on screen until this check. Don't state 'no charge' without a source: say we found no report of one. Check who a kick line covers: 'polis 999' sat under 'kata menteri', which she never said. After adding a scene, recheck every neighbour's end time: the rail scene ran on under the new clip until stills showed it.

6 Nov 2026, same film, independent read of the FINAL frames: date any official's line that isn't about this event, or it reads as a reply to it ('Menteri kata...' a month old under a death headline). The mission readout printed exact coordinates beside 'lokasi tepat tak ditunjuk': on crime stories set `mission.area` so LOKASI shows a place name. Weigh the reader's findings against sources: it overstated the wheelchair and footer, and those stayed.

6 Nov 2026, RADAR Susu Bayi RM394 (user: "double check"): keep the court's hedge word for word. My v2 draft turned the magistrate's "tidak secara automatik" into "bukan alasan", which overstates his finding, and labelled him "TAK SETUJU" although he did cut the sentence for mitigation. The `brief` line stays on screen under every scene, so never put a prejudicial fact (prior record) there under the defence's lines; put it inside the court beat with the magistrate's name. A sentencing "usual range" is the court's reading of past cases, so label it LAZIMNYA, KES LALU. The slop sniff caught half the runtime as one dark text-list layout; fix with a real document per beat (law text, official table) and big unit graphics, not more text cards.

**Lint, 7 Nov 2026:** `tools/slop.py` now WARNs on the mechanical repeats from this list: fontSize under 22 px, vague attribution ("kata sumber", "kata mereka", "pihak berkuasa"), "didakwa" before a charge, and a caption that hedges while no on-screen line does (pass caption and story file together, as paksi-audit does). It cannot check who actually said a line or whether a hedge sits on the right claim; those stay manual.

7 Nov 2026, RADAR Banjir angka portal JKM (user: "double check like usual"): official dashboards change within minutes with no note. JKM InfoBencana showed Ijok 3,145 people from 107 families (808 babies) at 6.23 pm and 73 from 20 at 6.36 pm; the v1 build ("angka janggal") was stale before render. Sanity-check people per family (normal 3 to 5) on any JKM total, save the API JSON with the time (curl `infobencanajkmv2.jkm.gov.my/api/data-dashboard-table-pps.php?a=0&b=0&seasonmain_id=221&seasonnegeri_id=` with a Referer), re-pull right before render, and time-stamp live numbers on screen ("Pukul 6.36, portal tunjuk ...") instead of "kini". Wires (Bernama 4,068) copied the bad row and had not corrected it 90 minutes later.

7 Nov 2026, FOKUS Bank Rakyat (user: "do double check on ur work"): when a minister says "X memaklumkan ... digodam", he is relaying X, not disputing X; v1 cover "Bank kata teknikal. Menteri kata: DIGODAM" invented a quarrel. Frame it as the bank's public wording vs what it told the minister. Open the cited article before crediting a claim: the "sampel data" claim was Pokde.net's report of the defacer's note, not Lowyat's. Read the tech press for what the official line leaves out: Lowyat saw the iRakyat login page defaced while bank and minister sent users to iRakyat. Silent films render with props {"fps":60}; passing fps 30 plays the timeline at double speed.

**10 Nov 2026, FOKUS Pusat Data double check:**
- Esri Wayback release date is NOT the capture date: query the release's `metadataLayerUrl` identify (SRC_DATE) before printing a year on satellite (Sedenak "2019/2026" was really 23 Mar 2015 / 15 Feb 2021).
- Silent FOKUS data beats on flat black read as one template card for a minute: keep one slow-moving real imagery plate (~0.66 scrim) under every beat (`Plate` in films/datacentre, opt-in `noWipe` + `move: 'slide'`).
- Mock documents (blank bill with "?", letterhead receipt with stamp) read machine-made: use the real quote as hero or a single PAKSI-labelled figure.
- "Choose one" closings: both options get identical styling; amber on one side reads as taking a side.
- Keep the source's hedges: "dianggar/unjuran", "selepas rawatan tambahan", "tarif tetap tertakluk semakan", 2025–2030 not "untuk 2030", Peninsular scope.
- finish.sh on a sparse SFX-only film lands about -15.6 LUFS (true-peak bound): lift with `volume=<gain>dB,alimiter=limit=0.79` and re-measure.
- (2nd double check, 10 Nov) A scanned headline a research agent "couldn't find" was real (FMT/AFP 8 Nov "Malaysians take aim at data centres", Kota Damansara 9,000+ petition): fetch the outlet's section page for the exact URL before calling a headline unverified or mislabelling it. Wording tells from the 2nd sniff: "baru guna" reads as "new", use "cuma"; "MB" spell out "Menteri Besar"; an equation with a rolling counter must never read false mid-roll ("50 juta liter = 1 kolam").
- (Rompin flood RADAR, 10 Nov) Keep an official reach phrase whole: the JPS poster says "dalam lingkungan 5 km di sekitar lembangan Sungai X", so "dalam 5 km dari sungai" is an interpretation; never draw a buffer band from an ambiguous phrase. Two gauges side by side go on ONE scale (same px per metre) or different gaps look equal. A cover map `hl` must list every dive level's lit mask (dive patches hole the state patch, so state-only hl leaves the district dark under the dive box). Re-pull live gauge data right before render and print its time on screen. Never put a `//` comment mid-line inside an object literal (it swallowed the rest of the props and broke the bundle).
- (Najib RADAR, 10 Nov) Stories render with the 0.3 s cover in front, so a still at video time T shows story time T - 0.3: check beats against that before calling text "missing". Layout-A covers put the series tag at top right (y 290 to 500): keep faces below it. A long scene line must land with its animation, not after it (calendar line split into two halves that arrive with each bar fill). Loudness lift for sparse SFX: `volume=3dB,alimiter=limit=0.79:level=false`; alimiter's default level=true auto-normalises to 0 dBFS and gives true-peak overs.
- (FOKUS Umur 16, 11 Nov) Read the rule itself (MCMC Code + FAQ PDFs), not the web page or outlets, which paraphrase. EN and BM versions of one MCMC FAQ can differ (EN Q14 gives six months, BM omits it): read both and cite the one that says it. Keep "expected to implement" separate from "in force" (rule 1 Jun, January only Teo's expectation). An MP's premise in a question ("awal Disember") is hers, not the minister's answer: attribute it. Don't put a year on a date the audio and auto-captions disagree on. Headline penalty vs a separate criminal route (RM10 juta s.39(2) vs RM1 juta + RM100,000/hari for ignoring a s.30 direction) go on screen as different things or not at all.
- (GKMP RADAR, 12 Nov) A union statement can back an appeal that was already rejected (KONGRES 11 Nov hoped JPA would consider KPM's appeal; KPM's own 3 Nov statement said JPA's 23 Sep letter rejected it). Always fetch the ministry's earlier statement; here it was the story's twist. Invented stamps are weaker than the real line: screenshot the page (headless Edge) and mark the exact words.
- (GKMP RADAR, 12 Nov) `mixBlendMode: 'multiply'` on an animating overlay above the globe made headless stills fail WebGL ("OES_packed_depth_stencil") on those frames only: draw highlight marks UNDER a transparent ink PNG instead.
- (FOKUS Matrikulasi, 12 Nov) Independent fact-check before render caught: an allowance amount needs its period ("RM2,500 untuk tiga semester", or viewers read monthly); a cohort count shown after this year's exam numbers needs its own year ("calon SPM 2025", next to "SPM 2026, 420,879"); official rates whose basis the answer never states get a small label ("asas kiraan tak dinyatakan"); our own colour words ("berebut") give way to neutral ones ("terhad"); a second official answer placed right after a gap must say it is separate ("Dalam jawapan lain ...") or it reads as the reply to that gap. Also: a 100 px hook highlight of 3+ words overflows the right edge and cuts the "?" (use 2 words); a 4-line closing question ends near y 1070, so start choice halves at y 1150.
- (FOKUS AFA, 12 Nov) Independent fact-check caught: a projection range across several months must be split by month before any worked example (TNB outlook Dec 7.98, Jan 6.23, Feb 6.27; December was still under the cap, so the "if the cap ends" example uses Jan and Feb only); draw projections as hollow dashed bars labelled "UNJURAN, BOLEH BERUBAH", never as solid bars next to charged rates; a "forecast as of" footnote on a utility page can belong to a different chart (Single Buyer 2 Oct = fuel prices, TNB outlook = 30 Oct); "mostly paid by X" goes to the reply, not into the minister's mouth, when the exact share is undisclosed; a utility's footprint can be wider than assumed (TNB also distributes in Sabah and Labuan), so no "not TNB" map labels without a source. Labels in adjacent 53 px chart slots collide at 22 px: stagger heights.

**13. Directive vs the law (RADAR Kepong, 12 Nov 2026, independent reviewer before render).**
- A line placed right before the closing question colours it: "KDN arah siasatan menyeluruh, tanpa mengira kewarganegaraan" read as a probe of the police shooting. Scope official lines to what they cover ("terhadap serangan itu").
- When a law is set beside an official's words, label it as context ("UNDANG-UNDANG AM", "Bagi semua orang") so it never reads as the rule the official cited or the agency's own SOP.
- Postal town vs state: Desa Aman Puri is "Kepong" in the news but Selangor (MP Selayang, IPD Gombak). Pin says "KEPONG, SELANGOR"; when a different state's chief speaks, say whose men he addresses ("anggotanya").
- Attribute a shooting account to the police ("mati ditembak polis", "Menurut polis") when it is their account alone.

**14. Pupil allegation RADAR (Calon SPM ditampar, 14 Nov 2026, own audit plus independent fact-check before render).**
- A number in front of a topic picked from my own titles list is the item number, not a count: "18 SPM candidate slapped" was item 18, one pupil. Search the story before building on the number.
- The cover must name the same claimant as the headline: v1 said "CALON SPM DAKWA DITAMPAR GURU" while the mother made the claim; fixed to "IBU DAKWA CALON SPM DITAMPAR GURU".
- A minor in an unproven complaint: no name, no parent handle, no injury photos, no school name when the education department did not name it (pin the town, sub "LOKASI SEKOLAH TAK DITUNJUK"), even if one outlet printed all of them.
- The outlet's lead image can hold the real artifact: Kosmo's collage carried the minister's actual Threads reply ("Saya minta JPN siasat segera"; Kosmo's text had expanded JPN). Crop it, credit "VIA KOSMO".
- JS-only article bodies (Harian Metro): headless Edge `--dump-dom --virtual-time-budget=15000` gets the text when curl returns an empty shell; it held the police-report date and the "tampar-tampar manja" quote no wire had.
- The fact-check agent wrongly said the 23 Nov date was not in RTM; it was. Re-read the saved source before changing a line.
- Render glitch again at concurrency 2: frames 18 and 20 (first map frames after the cover) came out with a black map in both renders. Patch: overlay frames 19 and 21 on them (`overlay=enable='eq(n,18)'`), re-encode crf 14 level 4.2, re-run the mid-crop jump scan.
- Sparse SFX-only audio tops out near -15.8 LUFS in finish.sh (true-peak limit); a limiter or a higher loudnorm target did not get closer. Say so in the delivery message.
- Words on a 3D wall (board text) rise into the story's lines when the canvas is tall: keep hall words in the lines, fade the canvas top behind them.

**15. Politics roundup FOKUS (Politik 24 jam, 14 Nov 2026, own audit before render).**
- A research agent's "verbatim" quote can be invented by the page-summary tool: Hishammuddin's "Nak berpolitik, berpolitiklah..." was not in the Sinar article at all, and "he wrote on Facebook" was not there either. Before any quote marks go on screen, `curl` the page and grep the exact words myself (helper pattern: strip tags, search, print 200 characters either side).
- A headline in quote marks is still not a quote of the person. Hishammuddin's line went on screen as reported speech in the outlet's headline wording, with "Sinar Harian lapor".
- Outlets turn a statement into reported speech: Sinar's "dilaksanakan mengikut prosedur operasi standard" was its own sentence, while Kosmo printed the Prisons Department's words in quotes. Quote from the outlet that prints the statement in quotes.
- Hours and counts from an early-voting report do not carry to polling day: "tutup berperingkat sampai 5 petang" (9 Nov report) was wrong, the SPR statement of 13 Nov said 8 pagi hingga 6 petang.
- An outlet's headline word can be stronger than the speaker's ("rasuah" in FMT's headline, "insentif" in Abang Johari's quote). The screen uses the speaker's word.
- A coalition count needs its exact subject: the Ilham survey's 24 seats were BN and PN together, not BN.
- An item with no report inside the stated window is dropped and named in the delivery message (Hannah Yeoh, nearest report a month old).
- Polling day: SPR bars contesting parties from campaigning after 11.59 pm on the eve, social media included. A film that reports a campaign-eve appeal or a survey says so on screen, and the user decides when to post.
- RADAR Merlimau double check (14 Nov 2026, independent reviewer + slop sniff):
  - A number in the user's pick can be a list number, not a count: "2 Merlimau voter's" was one voter in every source. Count people from the sources and say so before building.
  - A time in a police report is when the thing happened ("semasa berada di pusat mengundi"), not an arrival time. Don't write "sampai" or "terus" unless the source does.
  - A complainant's detail stays his on the cover and in the short caption too ("Katanya jari dia tiada dakwat"); the kicker "dakwaan" does not cover every line under it.
  - "sebelum dia mengundi" can read as if he voted later. Use "walaupun dia belum mengundi" when the vote never happened or is unknown.
  - When a rule explains why staff acted (regulation 19A(2): name marked, no ink, must refuse), say that the staff followed the rule, so the piece does not read as blaming them.
  - Cite the outlet that reported first in the original language (Sinar Harian 3.50 pm), not its English copy (Sinar Daily 5.59 pm). Search the sister site.
  - An SPR-hosted law PDF named "Pindaan 2024" can be the 2022 reprint with an amendment list: check that list for the regulation shown before calling the text current.
  - Documents held still for 12 s read as a slideshow. Push in on the marked words inside a fixed paper frame; first check the text width against the frame, a 1.3x zoom on full-width text cuts the key words at the edges.
  - Drawn "illustration" tiles beside a real document (roll rows, a finger) were unreadable to a fresh viewer: when the real text can be made legible, drop the drawing.
  - Blur only personal fields on a police report (name, IC, birth date, address, phone, job, officer, signatures); station, report number, date and time stay sharp.


**16. Raid RADAR with one viral frame (Menyorok bawah katil, 14 Nov 2026, independent fact-check + slop sniff before the final render).**
- An agency TikTok with "audience controls" needs a login, and the embed player says "Video currently unavailable": yt-dlp, oEmbed and the built-in browser all stop there. Do not use browser cookies. The outlet's lead image usually holds the frame; crop only the half that belongs to the story (Kosmo's collage paired the bed with a surau group the agency had cleared of any immigration offence).
- A bare real frame of legs under a bed read as "blurred denim" to a fresh viewer. Name the things on the frame from its first second (KATIL on the bed, KAKI DIA with a short line), inside the same transformed sheet as the photo so the tags track the push-in.
- Map pins shown right before a photo claim the photo's location. When no source says where it was filmed, say so on the frame ("LOKASI TAK DINYATAKAN").
- A pin without a result reads as part of the arrests. Give every pin the agency's own result ("TIADA KESALAHAN IMIGRESEN").
- A general-law row under a case row on the DISAHKAN board read as that employer's fine. Keep "Undang-undang am:" in the row text, say "boleh" (liable on conviction), and make the unknown row the case's own gap ("Jenis tindakan terhadap majikan itu").
- The bed came from the video (via Kosmo), not from the agency's written statement: the cover kicker names the video. The brief uses the agency's own phrase ("ditahan atas pelbagai kesalahan imigresen"), never guilt.
- A statement can itemise only part of its total (11 of 34). Show the rest as dashed cells labelled as PAKSI's subtraction; never guess where they were held.
- Foreign flags planted on the Malaysian map read as a flag flying over Malaysian land. Use flags as cells in a tally (one cell per person), not as markers on the ground.
- Multi-site landing: three places on one east-west line collide in a portrait frame. Turn the landing heading (head 20 puts east lower right) so labels stack at three heights. A target box wide enough for all sites crosses the date and the series chip: leave it out; the ladder and pins satisfy moveRule.
- 2.8 + 2.4 lands a float hair under the 2.4 s dive minimum and the engine throws: use 2.45.
- Phone delivery: SendUserFile will not push a file over 30 MiB to the phone. The crf 14 glitch-patch re-encode made a 30 s RADAR 44 MiB. When the user is away, re-encode the deliverable itself (libx264 crf 18, preset slow, High, level 4.2, audio copied) to land under 30 MiB, keep the bigger copy in `_raw/`, and re-run the audio, level and jump checks on the file actually sent.

**17. Foreign cash find with official footage (RADAR Hungary, 14 Nov 2026, fact-check + slop sniff before the final render).**
- Official footage first: `yt-dlp "ytsearch8:<name> <agency>"` found the agency's clips on the prime minister's own channel when the agency's Facebook reel and the outlets had no downloadable copy. Agency clips are often vertical inside a 16:9 frame: `cropdetect` each shot, crop to the picture area, scale to 1080 x 1150 and run them full width over the top of the frame (films/radar/hungary/Footage.tsx). Cover the map with a solid layer under the footage or its lower edge shows as a lighter band.
- Footage from the office that investigates the case is one party's material: say so on the label ("RAKAMAN NVVH, PEJABAT YANG MENYIASAT KES INI") and keep a politician's upload out of the source list when its description argues the case (credit it, link the outlet).
- Our own currency conversion never goes on a cover as a flat figure ("KIRA-KIRA RM80 JUTA"). Show each foreign amount with its ringgit value so the rows add up to the headline in plain sight, and assert the arithmetic in code.
- One line, two speakers: "handed to the Treasury" was the agency's sentence, "12 staff, 8 hours" the minister's. Split them in the line itself.
- A denial or a lawyer's claim never goes on the DISAHKAN board: use the panel (rows named by who says it, plus BELUM JELAS).
- A count in a title must match what is drawn ("EMPAT KAWASAN" over three pins): drop the count, and put "LOKASI TEPAT TAK DIDEDAHKAN" on a pin when only regions are known.
- Explain an agency's initials once, large, in a line; a small mono label does not count.
- A weak clip (sleeve over the cash, blur) is worse than a longer good one: slow the best shot (playbackRate 0.72) under the whole beat.
- Night footage needs a small lift (`eq=gamma=1.3`) to read on a phone.
- The opening ring is centred on the camera target: centre the opening view on the country, or the ring looks mis-aimed.
- A Write to a file that an earlier script patched fails ("modified since read"): Read it, then Write; and never put a comment-only replacement at the end of a patch list, since one failed assert skips the write for the whole file.

**18. Live-count flood RADAR (Banjir Kuala Selangor, 14 Nov 2026, fact-check + slop sniff before the final render).**
- A picked "at 4 pm" line is stale by night: pull the JKM portal first (`data-dashboard-table-pps.php` for counts and opening dates, `pusat-buka.php` for each centre's coordinates and its `bencana` type), drop landslide and fire centres, and pitch the angle from the live table before building.
- A trend headline ("makin ramai") must survive the latest figure: the 10 pm count was below the 4 pm one. Put the live, time-stamped number in the headline and draw it as a hollow bar beside the wire's bars, or the two numbers read as an error.
- No "esok", "tadi", "hari ini" or "malam ini" on screen or in captions: the post may go up after midnight. Use dates.
- A range forecast ("15 to 17 Nov, most Peninsular states") is one banner, never a tile per day, and the scope words get the highlight so it does not read as the story's district.
- An official's cause line keeps its date, its place ("di kawasan itu", said at SK Parit Mahang) and its qualifiers ("selepas hujan lebat"), and sits in a panel, not under DISAHKAN.
- All portal figures in one caption come from one snapshot (a second pull nine minutes later had 36 where the first had 33).
- A label over a photo must fit the photo: "MANGSA DI PPS" sat over a firefighter.
- Bar feet stay above y 1000 on stage 'tall' or the headline block's shade eats them and short bars look shorter.
- The panel summary has its own minimum (10.3 s for two rows plus a three-line question): budget it before counting words, or the film lands over 30 s.

**19. Royal dispute FOKUS, independent fact-check (Negeri Sembilan takhta, 15 Nov 2026).** The second reader caught, before render:
- A sitting "pada Ahad" in an RTM story dated Monday 14 Sep happened 13 Sep: check the weekday against `cal` for every "Ahad/Sabtu" in a wire.
- An exco "decision" has two dates (meeting 15 Sep, statement 16 Sep): write "umum keputusan" with the statement date.
- When who signed a proclamation is itself disputed (DKU: 3 of 4 signatories not Undang), don't light the institution's plaque or name it as the actor; name the document ("PROKLAMASI 19 APRIL") and leave validity to the official who ruled on it.
- RTM's "AGC menegaskan, setakat ini..." is the outlet's indirect speech; put only the sentence inside quotation marks in the source on screen as a quote.
- Withdrawing "kandungan surat" is not withdrawing the letter; a quote cut by an ellipsis in the source about a different point (the 10 ex-excos) can't sit under the act card.
- Pending rows on royalty stories: "MB masih menunggu untuk menghadap", never "perlu perkenan Tuanku" (reads as timing pressure on the Ruler, and came from an academic).
Jet fuel FOKUS same pass: screen and caption must carry the same qualifier ("tak termasuk cukai dan yuran"), and a price series named on screen (EIA Teluk AS) keeps its market name in the short caption too.

**FOKUS KWSP dan Nvidia double check (16 Nov 2026, user: "double check with international news… see if u need to change the direction"):**
- The probe beat was stale: research agents stopped at NYT/NBC ("DOJ on Megaspeed") and missed Semafor's 12 Nov exclusive that DOJ runs an antitrust probe on Nvidia ITSELF plus Megaspeed and Supermicro, with "no indication" of criminal charges. For any "what the probe means" line, search "<company> DOJ probe" + "exclusive" by name and read the newest outlet's own page before building.
- International context for a Malaysian fund's holding: pull the same-date SEC 13F of peer state funds (Norges Bank, Temasek, Khazanah all file; PIF had no Nvidia; GIC and GPIF don't file) and compare share of each 13F list. See [[ref-epf-13f]].
- Slop sniff caught: one top-stacked layout with empty lower halves, a decorative ticker outline, a bar whose 0.36% sliver didn't read as "36 sen" (fixed with a 100-square grid zooming into one square of 100 sen), and numbers said in both headline and visual.
- Silent films render with props {"fps":60}; passing 30 desyncs the whole timeline (I started one by mistake and killed it).
**10. Independent fact check, 16 Nov 2026 (3 RADARs, before delivery).** No wrong facts, 9 overstatements: "MoU belum mengikat" when the filing only says it commits no one to build/buy/sell (some clauses ARE binding) → quote the filing's own scope; a bar comparing a park's MAXIMUM demand with all DCs' CONTRACTED MW needs the measure in the label ("HAD PERMINTAAN"); "saudara mangsa" reads as sibling when police said only "hubungan kekeluargaan" → "ahli keluarga mangsa"; "polis kata suspek buang" when police said "dipercayai" → "polis percaya"; anchor distances are straight lines → "GARIS LURUS"; "jenama belum didedahkan" implies withholding → "tidak disebut KPDN"; "unit" vs "botol" follow the official body text, not the headline. Also: real news photos can show the brand officials did not name (cartons, bottles): blur it before use.
**11. FOKUS Halal, 16 Nov 2026.** A rolling number between two legal ceilings (RM200,000 to RM5 juta) showed RM3.1 juta / RM4.7 juta mid-scroll, amounts that exist nowhere in the law: switch between the real values, never interpolate legal or official figures. A research agent attributed a sentence to Utusan that only Bernama carried, and as reported speech: re-fetch the exact sentence before printing quote marks. Check a speaker's title on the source's own date (Zulkifli Hasan was Timbalan Menteri on 4 Dis 2025, Menteri by Nov 2026). Wikimedia "Zulkifli Hasan" photos are the Indonesian politician: verify a portrait is the right person or use none. A minister's line said about rumah sembelihan must stay scoped to rumah sembelihan in captions too.

**17 Nov 2026 (JPJ + KLSCAH batch, independent fact-check pass):** (1) never turn "kira-kira RM4.67 juta" into an exact "RM4,670,000" on a bill; keep the hedge. (2) An absence wording must match what was searched: "belum diumumkan/dinyatakan" (not seen in reports), never "belum diterbitkan" or "tiada pihak tunjukkan". (3) "Mereka" after a multi-party line merges actors: one critic's question gets "Dia". (4) Include the other side's strongest framing (KLSCAH itself changed the land status; Aliff asked for guidelines "untuk semua kaum"). (5) Source chips carry each statement's own date (16 vs 17 Nov).

**18 Nov 2026 (van polis / scam / SALAM / Manila batch, independent Fable fact check + slop sniff):** (1) A highway KM post is not "dekat <town>": reports say "berhampiran Tapah" for the police district, but PLUS KM 352 sits between Bidor and Sungkai (exit list: Tapah ~327, Bidor ~340, Sungkai ~354). Pin KM posts from the exit list or a past crash report at that KM, label LOKASI ANGGARAN, keep the town only as "lapor <outlet>". (2) Police cause wording "dipercayai" stays on cover, head and summary, not only in the caption. (3) A wire piece carried by another outlet is credited to the wire (Phnom Penh Post/ANN via The Star; AFP via FMT; Bernama copy on FMT). (4) "Trump kata X" is not "X happened": keep the speaker on a claim, and a DISAHKAN tick only on what's confirmed (preliminary police findings say "siasatan awal"). (5) Never print "hari sama" when only pre-event reports give the date. (6) A politician's praise of a peace deal needs the deal's later state on screen (KL Accord fighting resumed 7 Dis 2025). (7) A police statement's advice is only what the officer said; general steps (Semak Mule, NSRC 997) go under a separate "LANGKAH UMUM" label. (8) Quiet calm-tone renders can land at -16 LUFS after finish.sh: measure every finished file and lift with compressor + limiter before sending.

**18 Nov 2026 batch (flood / Pardons leak / ESSCOM):**
- Search the later outcome of every related case before calling it pending: ESSCOM caption implied the victim's ex-wife awaited trial; she was jailed 20 yrs on 14 Apr 2025 (s.304(a) plea). Independent check caught it.
- Caption URL slugs can carry content the film avoids (Malaysiakini slug stated what the King wanted): use bare article IDs on royal/3R stories.
- An offence section (OSA s.8) shown right after a named person's act reads as an accusation: drop it unless a charge exists.
- FOKUS layouts: content must use the whole band (y ~330-1500), photo backdrops drifting under every beat; beat transitions fade out then in (no overlap, no blank black).
- Pre-render API data (JKM PPS) changes within the hour: re-pull right before render (1,173 became 1,162).
- Court/legal FOKUS on a case viewers never heard of: tell it in time order with numbered chapters (crime, arrests, twist, outcome, suit, this week). A testimony-first cold open confused the user ("wtf is this case about", ESSCOM v2, 18 Nov); slop-sniff 'open on the hot quote' advice loses to clarity when the backstory is unknown.
- Check TikTok/IG caption length (≤2,200) every delivery: two FOKUS captions went out at 2,588 and 2,951 on 18 Nov.

**Budget-series lessons (19 Nov 2026, Edisi Khas Johor parts; caught by independent check subagents before render):**
- Whose money: an item "oleh TNB" or "melalui peruntukan MARRIS" in a state budget speech is not the state's own spend; say who pays.
- Announcement vs payment: past-year rows labelled "Disember 2023" claimed payment months the sources never gave; label by the budget that announced it.
- Keep the speech's hedges: "sehingga 112 ribu" stays "sehingga"; "subsidi tiket penerbangan" is not free flights.
- Year-on-year compares only when the categories match (Back to School 2026 covered B40 + asnaf; 2027 splits asnaf out): drop the compare otherwise.
- "Empat peruntukan" when the speech lists 11: say "terbesar" and give the rest.
- How-to-apply claims need a current-round source; a 2025-round article doesn't prove "tahun ini".
- Advisor (Fable) can be wrong on facts too: it called the state's BKJ RM500 federal money; verify against the speech.

**8. Last-frame check (19 Nov 2026, user: "ada some scene cut early before end text explaination" on Infra Edisi Khas).** Builders time grey notes/quotes late (start 6-8 s into a 9-12 s beat), so they are still typing at the cut. Before render, still every scene at (next line start - 0.3 s) and require each block fully in with >=1.5 s hold; fix by starting the note earlier and lengthening the beat. Now in paksi-audit §5.

**9. Transition check on the FINAL mp4 (19 Nov 2026, Edisi Khas batch 2).** Scene-end stills missed mid-scene overlaps: a lease paper sliding up over a fading MB clip (Tadbir), a clip box covering the kicker for 6 s (Kos Sara). After render, pull frames from the finished mp4 at every clip exit and element move (ffmpeg -ss) before sending. Clips: put the clip's last frame (`<name>_end.jpg`) under the video so the box never goes black when the clip ends before the beat. Background PLATES are photos only; slides as plates show giant ghost text. Pictures must read literally: a "pie cut into more slices" for more recipients was dropped.
- 20 Nov 2026 batch 2: find the primary document before trusting an outlet's paraphrase (Kosmo's "ikut kekosongan jawatan" was the circular's WHO clause; the circular also gave the start date Kosmo omitted). Single-source figures get a second outlet or a primary clip (Pahang RM1.3 bilion confirmed via MB live + slide, which also showed the third issue that explained the sum gap). FOKUS films must hold the follow card to the last frame (engine fades CR; copy films/bersama/SceneCredits.tsx).

**22 Nov 2026 batch (Tercampak, Ampang, Emas):**
- A kicker naming a source must match the number under it: "SIDANG MEDIA BEA CUKAI, 16 NOV" sat over FMT's three-case total (25.8 kg); the press conference only gave Banjarmasin 21.8 kg. Totals summed by an outlet say "JUMLAH TIGA KES" and credit the outlet.
- One hedge rule across cover, headline, cards and captions (17.6 kg disahkan, 8.2 kg disyaki); never a cover hedge that covers only part of the suspect weight.
- "Setakat <time>" lines use a time at or before the actual check, never a future time (9 pagi was written at 8.20).
- No PAKSI currency conversions or invented absolutes on screen (RM1.2 juta, "100 jadi 125"); show the official figure or a ratio labelled as one.
- Builders leave stale stills when their delete is blocked: Trash the folder and re-render clean stills before reviewing.
- Several agents rendering at once -> WebGL context lost on state dives; render finals at --concurrency=1 while stills run elsewhere.
- finish.sh can leave a story at -15.5 LUFS; alimiter auto-level overshoots, so lift in 0.2 dB steps and re-measure (0.2 dB gave -13.9).

**23 Nov 2026 (missing toddler, Kuala Krai, Fable reviews):** ongoing-status stories: put the status time in ONE constant (cover, head, dial, sign-off, IG) and never label anything "terkini" or say "masih" without the report time, since the post is watched hours later. A time arc must measure only what the source times (the search from the call), never the gap before it (reads as blaming the family). "Sebuah kolam" when the source has two ponds. Check source URL slugs before listing links: Sinar's slug carried the caregiver detail, so sources stay as outlet + date only.
- 23 Nov 2026 (RADAR Kosmetik, Fable): KKM bans say DILARANG DIJUAL, never 'diharamkan/haram' (reads as not-halal); a penalty or 'lapor jualan' line never sits next to a different person's court case (reads as theirs, and he only 'memiliki'); don't put our own arithmetic ('sabitan keempat') in an agency's mouth, use the source's form ('pernah disabitkan tiga kali'); an official list beat must not imply today's items are on it before the list updates; two linked stories need a 'KES LAIN' marker on every slide of the second one.
- 23 Nov 2026 (RADAR Guru Hulu Terengganu, Fable): minor + sexual-offence allegation: legal term once (police-attributed), never on cover/head; district only, no mukim or premises; no penalty before a charge; remand bar spans centre-to-centre (7 gaps = 7 days); never a DISAHKAN chip on a police request (use POLIS MINTA); date every 'belum ada pertuduhan' that can outlive the day; spell out JPN (reads as Jabatan Pendaftaran Negara). Check which outlet a saved page really is before quoting it (TV3 text was filed as HM).
- 27 Nov 2026 (RADAR Dua Pemergian, Fable): Malay night names run to the NEXT day: "malam Jumaat" = Thursday night, "malam Khamis" = Wednesday night. Write "Khamis 26 Nov" or "pada malam yang sama", never "malam Khamis" for a Thursday-night event. Also: an official's "around 9pm" stays "kira-kira 9 malam"; a PM tribute placed after a 1MDB line needs "X tidak menyebut 1MDB" when he did not name it; convert a foreign local time and label the sum (DIKIRA PAKSI, +4 JAM).
- 9 Dis 2026 (Ops Angsa): press-conference date is not the raid date; IG helper wrote 'Apa yang berlaku pada 8 Disember' and 'serbuan ... pada 8 Disember' when only the announcement was 8 Dis. Write 'diumumkan' / 'kata polis pada <date>' unless the raid date is sourced. Also: when two outlets differ (Kosmo 'syarikat-syarikat', RM35.5j; Bernama one company, RM35.65j), the wire wins and the figures go on screen as the wire states them.
