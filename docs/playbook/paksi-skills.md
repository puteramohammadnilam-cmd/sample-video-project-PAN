---
name: paksi-skills
description: "Project skills paksi-pitch, paksi-audit, paksi-deliver (23 Oct 2026) hold the workflow checklists; update them when a feedback rule changes"
metadata:
  node_type: memory
  type: reference
  originSessionId: 654601aa-1eb8-48a7-b4a7-86d0acdfa6fe
  modified: 2026-10-23T12:25:33.998Z
---

On 23 Oct 2026 the user had the memory rules turned into three project skills in `.claude/skills/`:
- `paksi-pitch`: news scan, freshness, comments, format label, full pitch text, stop for the pick.
- `paksi-audit`: claim table, key message, closing-question gate, stills, reading time, captions, 48 h re-check, "double check" v2 routine.
- `paksi-deliver`: render, `NO_MOBILE=1 tools/finish.sh`, cover, captions, dated folder, verify block, send, log.
- 25 Oct 2026: anti-slop added to all three (slop lint, sameness log, real-artifact gate, visual-slop checklist, slop sniff). See [[feedback-no-ai-tells]].

**How to apply:** invoke the matching skill for each stage instead of recalling rules loosely. When the user gives new feedback that changes a checklist item, update both the feedback memory and the skill the same day. The memory files stay the detail, the skills stay the checklist.

Related: [[feedback-review-lessons]] [[feedback-fact-audit]] [[feedback-topic-approval-first]] [[feedback-output-folders]]
