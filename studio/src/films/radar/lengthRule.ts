// RADAR length cap for NEW posts (Studio 16 Oct 2026: every hit ran 16-28 s; nothing at 33-45 s passed 17K views).
// Old posts keep their length: this is a pitch and audit gate, not a render-time throw, so re-renders of posted films don't change.
// 15 Nov 2026: over 30 s is allowed when the topic needs the time for viewers to understand
// (memory feedback-radar-over-30-ask). A flag here means "confirm the length is earned", not "cut it".
export const LENGTH_MAX = 30; // s

/** Returns the problems for a story of `dur` seconds (empty = passes). */
export const lengthRule = (dur: number): string[] =>
  dur > LENGTH_MAX ? [`story is ${dur} s; new RADARs max ${LENGTH_MAX} s (feedback-length-cap)`] : [];
