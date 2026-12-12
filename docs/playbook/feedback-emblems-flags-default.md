---
name: feedback-emblems-flags-default
description: Use national emblems and flags on country badges/pins by default, like @netwatchglobal1 (public-domain Commons files); never the Jata Negara, Malaysia uses the Jalur Gemilang flag
metadata:
  type: feedback
---

On 12 Oct 2026 the user asked (in capitals) why the FA-50M short had no emblems or country flags like the reference TikTok page. Claude had only asked about the jet photo and fallen back to number badges.

**Why:** the Netwatch look depends on national emblems in the badges; leaving them out makes PAKSI RADAR look generic. The user treats national emblems/flags as cleared.

**How to apply:**
- Whenever a country appears on the map (badge or pin), use its national emblem (or flag) from Wikimedia Commons, public domain, rendered silver/greyscale like Netwatch. No need to ask each time; log it in `licenses.json` and credit "Lambang/bendera: Wikimedia Commons · domain awam" in the caption.
- Malaysia: never the Jata Negara ([[paksi-asset-rules]]); use the Jalur Gemilang flag (`flag_malaysia_pd.svg`).
- Already in `studio/public/shared/assets/`: emblems of Saudi Arabia, China, South Korea, Thailand, Philippines, Indonesia; flag of Malaysia.
- Since 12 Oct 2026 this extends to all pictures and logos: no asking ([[paksi-asset-rules]] update).

Related: [[paksi-short-edition]] [[paksi-asset-rules]]

**Update 24 Oct 2026 (user, after @insidegeopolitics):** every time a negeri or negara is shown, it gets its emblem, IG style: big silver emblem on the territory itself, thin ring in its two flag colours, name round the bottom.
- RADAR engine: `seals: [{place: 'Kedah', from, to}]` → `Seal` (films/radar/ui.tsx) at the place's most-inland point; `emblem(place)` (films/radar/emblems.ts) also feeds pin/badge `icon`.
- Registry `films/radar/emblems.json` from `tools/emblems.py` (Wikidata P94 coat of arms → Commons, licences logged): 16 negeri/WP + ~31 negara, Malay labels. Unknown place fails the render.
- Malaysia seal = `emblem_malaysia_bulan_bintang_pd.svg` (Jalur Gemilang crescent + star cut out), never Jata Negara. State coats of arms are used (user handles legal; note in delivery that they likely fall under the same 1963 Act).
- **Where it goes:** the establishing beat when the place is introduced/lit, BEFORE pins, routes and caption boxes (IG pattern: one subject per beat). On a busy beat it collides even after the clamp (Ketamin test, 24 Oct). Pins then carry the small chip via `icon: emblem(place).file`.
- Engine clamp (`sealAt` in Radar.tsx) keeps seals off the date stamp, series tag (slides left or down, whichever is less) and text block; story overlays are NOT known to it, so check stills.
- One treatment: Seal uses the pre-baked `silver_*.png` (tools/emblems.py `silver()`); review all at once with the `SealSheet` still (research/emblems/seal_sheet.png).
- FOKUS/KUPAS maps don't have it yet; reuse `Seal` + `emblem()` there when a map film comes up.

**Update 25 Oct 2026:** user wants the emblem "fully covered on the region they represent" like the IG video, and more design types.
- `seals: [{place, from, to, style}]`, style = 'fill' (IG: land tinted in flag colour via mix-blend color, glowing border, emblem sized 1.3x the land's biggest inner circle `fitKm`), 'drape' (flag clipped to the land), 'stamp' (amber rubber stamp + dashed border), 'holo' (hatch + scan bar + tick ring), 'seal' (ring badge only, default). Code: films/radar/territory.tsx.
- Outlines: films/radar/emblem_shapes.json (simplified, tiny islands dropped); flags saved as flagFile. All from tools/emblems.py.
- Compare designs: `TerritoryLab` composition (props place/style/lat/lon/alt); sheet research/emblems/territory_designs.jpg, motion territory_motion.mp4. Default style still to be picked by the user.
