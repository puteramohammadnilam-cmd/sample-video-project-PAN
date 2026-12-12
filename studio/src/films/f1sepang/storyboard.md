# PAKSI — "F1 Kembali ke Sepang. Siapa Bayar?" (silent film, ~75s, 9:16)

No narrator. On-screen Malay text (Gaya PAKSI), music bed + SFX. Images from ChatGPT → `studio/public/f1sepang/img/NN.png`.
Facts: `research/f1_sepang_facts.md` (F-codes below).

## Style block — paste at top of EVERY ChatGPT prompt
```
Vertical 9:16 image, 1080x1920. Cinematic editorial photograph, low-key lighting,
near-black background (#050505), deep shadows, subtle film grain, shallow depth of field.
Muted desaturated palette with ONE accent: racing red (#E10600) used sparingly.
Leave the top 35% of the frame dark and empty for text overlay.
No text, no numbers, no logos, no brand names, no team liveries, no sponsor marks.
No recognisable real people; any humans are silhouettes, backs, hands, or blurred crowds.
Consistent look across a series: same grain, same colour grade, same lens feel (35mm).
```

## Shots

| # | Dur | On-screen text | Visual (Remotion move) | SFX | Fact |
|---|---|---|---|---|---|
| 00 | 3s | *Imej dijana AI. Tiada narator. Sumber di akhir video.* (small, mono) | 01 dim, slow push | low drone in | — |
| 01 | 5s | **Selepas sembilan tahun, enjin F1 berbunyi semula di Sepang.** | 01 push-in, red tail-light streak | silence → engine roar pass-by L→R | F3 |
| 02 | 6s | Perlumbaan ini sebenarnya Grand Prix Bahrain. Ia dipindahkan ke Sepang kerana konflik di Asia Barat. | 02 pan across map plate; red line Bahrain → Malaysia drawn in code | paper slide + map line "tick" | F1 F2 |
| 03 | 3s | **Jadi, siapa yang bayar?** | black + 03 slow fade | single bass hit | — |
| 04 | 7s | Yuran hak penganjuran dianggarkan RM280 juta hingga RM327 juta. Yuran ini dibayar oleh Bahrain. | 03 (stacked cash/briefcase) + unit blocks "1 kotak = RM10 juta", 28–33 blocks drop | coin/block clicks per row, stamp "BAHRAIN" | F4 |
| 05 | 7s | Malaysia dan Bahrain berkongsi kos operasi tempatan, termasuk penyediaan litar, kira-kira RM40 juta. | 04 (track crew, run-off) + 4 blocks peel off, labelled "dikongsi" | wrench/ratchet, 4 clicks | F5 |
| 06 | 7s | Perdana Menteri menyebut RM16 juta. Angka itu ialah kos selenggara litar setiap tahun, bukan kos acara ini. | DocCard quote, mono source label | typewriter ticks | F6 + explain |
| 07 | 6s | **Lebih 260,000 penonton hadir sepanjang tiga hari.** | 05 crowd sea, counter 0 → 260,000 | crowd swell, counter tick-roll | F10 |
| 08 | 6s | Rapid KL sediakan 95 bas percuma, setiap 10 hingga 15 minit. | 06 shuttle buses at dusk; 95 small bus icons fill grid | air-brake hiss, bus door | F7 |
| 09 | 7s | Pada hari pertama, kereta persendirian disekat di perimeter. Seorang penonton keluar pada 5.45 petang dan hanya menaiki bas pada pukul 9 malam. | 07 long queue at night; clock 5:45 → 9:00 spins | clock ticking speeds up, crowd murmur | F8 |
| 10 | 5s | **Lebih tiga jam untuk satu bas.** | 07 hold, red bar fills 3h | heartbeat-ish low pulse, cut to silence | F8 |
| 11 | 6s | Pada hari kedua, laluan khas bas dibuka dan lebih ramai polis ditempatkan. | 08 police/marshal silhouettes, lanes clear | whistle, traffic flowing whoosh | F9 |
| 12 | 4s | Max Verstappen memenangi perlumbaan yang tertangguh akibat hujan. | 09 wet track, rain on asphalt | rain + engine distant | F12 |
| 13 | 7s | Untuk menganjurkan F1 secara tetap, kosnya dianggarkan melebihi RM300 juta bagi setiap edisi. | blocks rebuild to 30+, all red, now labelled "Malaysia?" | blocks thud, heavier | F11 |
| 14 | 5s | **Kalau F1 kembali setiap tahun, siapa patut bayar?** Komen di bawah. | 10 empty grandstand at night → loops to 01 | engine idle → fades into shot 01 drone (loop) | — |
| 15 | 3s | Sumber: Malay Mail, Berita Harian, RTM, The Star, Al Jazeera. Paksi. | over 10 | — | — |

Total ≈ 87s. Can trim 06/12 for ~75s.

## ChatGPT prompts (style block + one line each)

1. **01_track_night** — Sepang-style circuit at night after rain, wet asphalt reflecting red tail-light streaks of a single blurred open-wheel race car, grandstand roof silhouette in background.
2. **02_map_plate** — Top-down dark matte world map plate focused on Middle East to Southeast Asia, very faint coastlines, no labels, no text, lots of empty dark space.
3. **03_money** — Open black briefcase on a dark table with neat stacks of banknotes (no visible currency markings), hard red rim light, dust in air.
4. **04_track_crew** — Night work at a race circuit: two workers in silhouette with work lights repainting red-and-white kerbs at a run-off area, sparks of light, gravel trap.
5. **05_crowd** — Huge crowd in a grandstand seen from behind and above, motion-blurred, phone screens glowing, a few red flags (blank, no symbols), haze under floodlights.
6. **06_buses** — Row of generic white shuttle buses at dusk in a large open lot, headlights on, long shadows, no logos or route numbers.
7. **07_queue** — Very long queue of people at night along a roadside barrier, shot from behind, tired posture, orange street lamps, red brake lights of stuck traffic in distance.
8. **08_police** — Traffic police and marshals in silhouette with glowing batons guiding a clear dedicated bus lane, light trails of buses moving smoothly.
9. **09_rain** — Extreme close-up of heavy rain hitting wet race track asphalt, red light reflection, droplets frozen.
10. **10_empty_stand** — Empty grandstand at night after the race, rubbish and a single blank red flag on a seat, floodlights switching off.

Optional pair for parallax: ask ChatGPT for **01 and 05 again with transparent/plain background foreground layer** — skip unless motion feels flat.

## Audio
- Music: dark pulse/minimal synth bed, ~90 BPM, -18 LUFS under SFX; drop out at shot 03 and 10 for impact. Options: `tools/music.py` (code piano, may be too soft) or ElevenLabs music / royalty-free track user supplies.
- SFX: ElevenLabs Sound Effects API (key in `.env`) → `studio/public/f1sepang/sfx/*.mp3`, cached. List: engine_passby, drone_low, paper_slide, map_tick, bass_hit, coin_click, stamp, ratchet, typewriter, crowd_swell, counter_roll, airbrake, bus_door, clock_tick, pulse, whistle, traffic_whoosh, rain, engine_idle.
- Final: loudnorm -14 LUFS.
