import {Easing, interpolate} from 'remotion';

// PAKSI motion grammar (approved 16 Oct 2026 after the motion test in films/motiontest). Literal moves a scrolling
// viewer reads without explanation; one scene at a time; stillness after each landing; one easing family.

/** Things landing: fast out, soft settle. */
export const ARRIVE = Easing.bezier(0.16, 1, 0.3, 1);
/** Things leaving: accelerate away. */
export const LEAVE = Easing.bezier(0.55, 0, 1, 0.45);
/** Camera moves (pans, timeline slides): sine in-out. */
export const CAMERA = Easing.bezier(0.37, 0, 0.63, 1);
/** Overshoot. Stamps only. */
export const STAMP = Easing.bezier(0.34, 1.56, 0.64, 1);

/** 0..1 progress of t (seconds) between a and b, clamped, optionally eased. */
export const prog = (t: number, a: number, b: number, ease?: (k: number) => number): number => {
  const k = interpolate(t, [a, Math.max(b, a + 1e-3)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return ease ? ease(k) : k;
};

/** Stillness drift: a few px of slow float so a held frame never looks frozen. */
export const drift = (t: number): string => `translate(${(Math.sin(t * 0.9) * 4).toFixed(2)}px, ${(Math.cos(t * 0.7) * 3).toFixed(2)}px)`;

/** Speed (units per second) of a position function at t; feed it to DirBlur to blur by velocity. */
export const speedOf = (pos: (t: number) => number, t: number, fps: number): number => Math.abs(pos(t + 0.5 / fps) - pos(t - 0.5 / fps)) * fps;

/** Directional blur radius (px) for a move at `speed` px/s: about half the distance travelled in one frame. */
export const blurFor = (speed: number, fps: number): number => Math.min(40, (speed / fps) * 0.5);
