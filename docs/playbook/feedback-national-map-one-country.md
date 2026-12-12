---
name: feedback-national-map-one-country
description: Nationwide stories show Malaysia as ONE country (Peninsula + Sabah + Sarawak lit together, one chip); never light or zoom to a state unless the story is about that state
metadata:
  type: feedback
---

On 17 Nov 2026 the user rejected RADAR SARA v1: "dont understand why the sara content show malaysia and sarawak like it's a separate thing. also why zoom at sarawak?" The story was nationwide (95% of SARA credit used); v1 reused the ORBIT template from a Sarawak story (stories_scamsarawak.tsx), put a MALAYSIA chip under Johor, lit Sarawak in its own colour with its own seal, and dived to Sarawak because the MP who asked was from Sri Aman.

**Why:** a separate highlight and seal makes Sarawak read as a different country, and a zoom tells the viewer "this is about Sarawak" when it isn't.

**How to apply:**
- Nationwide topic: whole Malaysia lit as one (patch `{tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}`, one `hl`), `MalaysiaLand` with `chipAt` in the South China Sea (~[3.4, 108.2]) so the single chip sits between both halves; camera still for the intro, then a slow straight push-in (no turn, so the country stays upright). Ref: stories_sarakredit.tsx (v2).
- A state-level side fact (who asked, one state's figure) goes in the caption, not on the map.
- Before reusing a template, check its geography matches the new story's scope. Related: [[paksi-orbit-open]] [[feedback-key-message-check]] [[feedback-motion-literal]]
