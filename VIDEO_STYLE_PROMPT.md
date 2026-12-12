# Video Style Prompt — "Quiet Evidence" vertical explainers

Derived from 4 reference films (@pollar.news, Aug–Oct 2026). Use as the system/brief prompt for scripting, motion design and AI-assisted production of every video in this folder. Visual references in [reference/](reference/).

> Borrow the style, not the identity. Use **our** name, disclaimer, sources and assets — never their logo, name or footage.

---

## 0. What the references taught (data)

| Film | Length | Views | Visual system | Accent |
|---|---|---|---|---|
| Meta glasses capture light / Apple Watch | 2:45 | 575k | White wireframe 3D glasses + watch, timeline rulers | none (mono) |
| Denmark CPR register breach | 2:54 | 479k | Unit-block bar charts, calendar, digit boxes | yellow |
| Nobel Physics / IceCube | 2:58 | 6k | Wireframe ice cube, dot-plan of 86 holes, sigma charts | ice blue |
| App launch promo | 0:38 | 10k | Dark 3D phone renders, one-word headers | map blue |

- **Format:** 1080×1920, 60 fps, H.264. Explainers 2:30–3:00; promos ≤40 s.
- **Zero hard cuts.** Scene detection found no cuts — every film is one continuous camera move; objects morph, rotate, fade, re-arrange.
- **Pace:** ~110–120 words/min narration. Synthetic voice, calm, unhurried.
- **Winners = privacy/data stakes that touch the viewer** (100× the views of pure science or self-promo). Pick stories where an everyday object hides a surprising rule.

---

## 1. Master prompt (paste into script/design AI)

```
You are producing a vertical (9:16, 1080x1920, 60fps) evidence-led news explainer
in the "Quiet Evidence" style. Follow every rule below.

TOPIC: {{story}}
KEY OBJECT (one physical thing the whole film orbits): {{object}}
KEY NUMBER(S): {{numbers with units + source + date}}
WHAT IS NOT KNOWN / NOT PUBLISHED: {{open questions}}
ACCENT COLOUR (one, semantic): {{yellow | ice blue | none}}
LENGTH: {{150–180s explainer | 30–40s short}}
SOURCES: {{list, each with publisher + date}}

WRITING
- Short declarative sentences, 6–14 words. Plain words. No adjectives of judgement,
  no "shocking", no "you won't believe", no questions-as-hooks, no call to action.
- Open on a concrete, physical fact at real scale ("This is the light. Actual size.
  2 millimetres wide." / "In Denmark, 10 digits are used to check who you are.").
- Every claim carries an exact date and an attribution ("On 28 August, Meta…",
  "Police say it is too early to say…"). Quote primary documents verbatim.
- State plainly what is unknown: "has not been published", "no one has been charged",
  "too early to say". Treat gaps as part of the story.
- Explain the mechanism, not the drama: how the thing works, then where the rule
  breaks, then who decides.
- One sparse second-person beat max ("Maybe of you.").
- Split sentences across captions at commas so meaning builds:
  "For 8.8 million of them," → "someone got access to their CPR numbers,"
- End without a conclusion: on an open fact, or loop back to the opening image/line
  so the last frame matches the first (seamless TikTok loop).

STRUCTURE (explainer)
- 4–6 chapters, each with an UPPERCASE label: e.g. THE LIGHT / THE RULE /
  [COMPANY]'S OWN PAPER / WHO DECIDES / WHAT NOBODY HAS PUBLISHED.
  1. Hook — object at actual size + the one-line stake (0–10s)
  2. The rule / the event, with date (10–45s)
  3. The mechanism — how it really works, from the primary document (45–90s)
  4. Second case / comparison / scale (90–130s)
  5. Who decides — regulators, laws, local rules (130–160s)
  6. What nobody has published → loop to opening (160–180s)

OUTPUT: a shot table with columns
  t_start | t_end | chapter label | source line (mono) | narration = caption |
  visual (object state, camera move, annotation, accent use)
```

---

## 2. Visual system

**Canvas**
- Background near-black `#050505` (explainers) or deep charcoal `#0D0D0D` with soft vignette.
- No photos, no stock footage, no faces. Everything is drawn: wireframe 3D, diagrams, data.
- Safe area: content in the middle 80 %; top 12 % for labels, captions at ~78 % height (clear of TikTok UI).

**Hero object**
- One object per film rendered as **thin white/grey line wireframe** (outline + subtle edge glow, dark translucent fill). Glasses, watch, ice cube, card, phone.
- Camera: slow continuous orbit / dolly / push-in. Object tilts to an isometric view when data annotations attach to it.
- Show things **at actual size** when size is the point ("actual size on a 6 mm screen").

**Data-viz vocabulary**
- **Unit blocks:** bars made of small cells with a key: `1 block = 10,000 entries`. Grey for context, accent colour for the subject quantity.
- **Timeline rulers:** thin axis with ticks (`0 s … 30 s … 60 s`), flat bars stacked as events.
- **Calendars:** month grid, outlined day cells; key days get an accent outline + mono note under.
- **Digit boxes:** each character in its own outlined box (`DDMMYY-SSSS`), labelled with brackets.
- **Dot plans / counters:** points that light up one by one with a live counter (`holes 23 / 86`).
- **Quote / document cards:** dark rounded rectangle, 1 px border, bold sans quote in curly quotes, mono attribution beneath. Key phrase gets highlighter marker in accent colour.
- Charts labelled directly on the marks — no legends, no gridlines beyond ticks.

**Colour**
- Base: white `#FFFFFF` (captions, active lines), greys `#8A8A8A` / `#4A4A4A` (context, inactive).
- **One accent per film, semantic only**: yellow `#C8B400` = the affected/reached quantity & highlighter marks; ice blue `#6EC6E8` = light/ice/water; none for monochrome films. Never decorative.

**Typography (3 tiers, 2 families)**
| Tier | Font | Style | Where |
|---|---|---|---|
| Caption | Geometric/grotesk sans, Medium–Semibold (e.g. Inter Display, Söhne, Neue Haas) | white, sentence case, centred, 1–2 lines, ~42–46 px | ~78 % height |
| Chapter label | Monospace (e.g. JetBrains Mono, IBM Plex Mono) | UPPERCASE, ~22 px, white | top-left |
| Source / annotation | same mono | ~16–20 px, grey, `·` separators, quotes verbatim with date | under label; on charts |

Example source line: `META, 7.07.2026: "THE CAPTURE LED HAS NO OFF SWITCH"`
Example annotation: `a CPR number · 10 digits`, `RECORDING · LIGHT COVERED · CAMERA STOPS`

**Motion**
- Continuous, no cuts. Transitions = object morph, camera move, layer fade, elements sliding along the axis.
- Captions fade in/out softly (~150–250 ms), no word-by-word karaoke, no bounce, no emoji.
- Numbers count up or blocks fill in sync with the spoken number.
- Highlighter marks wipe left→right when the phrase is spoken.

**Disclosure (first 3–4 s, small grey sans at ~60 % height, then fade):**
> This film was made with the assistance of artificial-intelligence systems. {{Our company}}, {{city, country}}, is responsible for the information presented in this film.

---

## 3. Audio
- **Voice:** synthetic, neutral, measured, mid-low pitch, ~115 wpm, small pauses between caption chunks. Caption text = narration word for word.
- **Music:** minimal, generated/composed in code, ~128 BPM pulse from a single sustained piano chord; sits well under the voice; no drops, no risers, no SFX hits.
- Optional: subtle tick/chime only when it *is* the story (e.g. the watch chime).

---

## 4. Post caption template (TikTok/IG description)

```
{{Prose version of the script, 150–250 words, every fact dated and attributed,
open questions stated plainly.}}
{{Production notes: "The narration is a synthetic voice." "The 3D model shown is an
earlier generation." Model/photo credits with licence, e.g. "Model: X by Y, CC BY 4.0."}}
Sources: {{Publisher, document, date; …}}
#{{topic}} #{{entity}} #{{entity}} #{{region}} #{{field}}
```
- First sentence doubles as the title — start with the date + actor + action.
- 5 hashtags, topical only.

---

## 5. Short / promo variant (≤40 s)
- Dark charcoal stage, soft top spotlight, 3D device or object renders floating with slow rotation.
- One- or two-word headers top-centre in light sans, ending with a period: `Real night.` `Drawn live.` `Films.` `Sounds.` → brand name last.
- Caption line below object; same voice + music rules. Last frame = brand + platform line.

---

## 6. Do / Don't checklist
- [ ] One object, one accent, one continuous camera
- [ ] Every number has unit + source + date on screen
- [ ] Opening = physical fact at real scale; ending = open fact or loop
- [ ] "What is not known" stated at least once
- [ ] AI disclosure in first seconds + "synthetic voice" in description
- [ ] No faces, no stock, no hype words, no CTA, no emoji
- [ ] Captions in safe area, ≤2 lines, sentence split at commas
- [ ] Credits + licences for any 3D model or photo used
