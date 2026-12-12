---
name: feedback-motion-literal
description: "Motion must read for a normal scrolling viewer without explanation; literal moves (timeline slide, number rolling) over designer metaphors (push through a digit); never let two scenes overlap mid-transition"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 78302c85-9e65-4ffb-888b-72fb1f577072
  modified: 2026-10-16T07:54:09.227Z
---

On 16 Oct 2026 the user watched the motion test reel (`studio/out/_mockups/motion/PAKSI_motion_test.mp4`, code in `studio/src/films/motiontest/`). They said it wasn't very smooth and asked whether normal people would actually understand the motion.

The frame they flagged: mid push-in through the "0", the huge amber ring was still on screen while the SST scene faded in, and the bar counters read "RM0 bilion" before the bars had grown.

**Why:** the audience scrolls fast on phones. A transition only helps if it's understood instantly, and a messy frame looks amateur.

**How to apply:**
- If a transition needs explaining, cut it.
- Keep literal moves:
  - a camera sliding along a timeline when the date changes;
  - a number rolling to its new value;
  - stillness beats;
  - subtle motion blur on fast moves.
- Drop abstract metaphors such as pushing through a digit into the next scene.
- When the next beat is another date, keep sliding along the same timeline.
- One scene must be fully gone (or fully covered) before the next one appears. Never let two layers fight in a frame.
- Hide counters until their bar or number starts moving. Never show "RM0".

Related: [[feedback-slower-camera]] [[feedback-push-creative-each-film]] [[feedback-natural-wording]]

**Same rule for illustrations and words (19 Okt 2026, WhatsApp eKYC RADAR):** the user asked "what does it mean hujung ke hujung?" and said the umbrella-and-rain picture for "covered by the Act" was something "not many people can understand quickly". Fixed in v2:
- No visual metaphors (umbrella = protection, rain = exposed). Use the literal form: a checklist with ticks and a cross ("Diliputi Akta? TikTok ✓ ... WhatsApp ✗ belum").
- No translated tech jargon on screen ("disulitkan hujung ke hujung"). Say what it means: "Cuma pengirim dan penerima boleh baca mesej", drawn literally (sender phone, locked message travelling, magnifier in the middle that can't read, receiver phone).
- Test: would a mak cik scrolling at 2x understand this frame without the caption? If not, redraw it literally.
