import React from 'react';
import {Easing, interpolate} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';

export const ACCENT = BRAND.accent; // PAKSI primary amber (locked brand colour)
export const ON_ACCENT = BRAND.onAccent;
// Graphics live between the text block and TikTok's caption zone, clear of the right-hand button rail.
export const VIZ = {top: 860, bottom: 1480, left: 72, right: 880} as const;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const backOut = Easing.bezier(0.34, 1.56, 0.64, 1); // overshoot for "slam" entrances
const smooth = Easing.bezier(0.16, 1, 0.3, 1);

/** 0..1 between frames a and b, smooth ease-out. */
export const ease = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: smooth});
/** 0..1 with overshoot (goes past 1 briefly). */
export const pop = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: backOut});

export const Tag: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.mid, size = 22}) => (
  <div style={{fontFamily: MONO, fontSize: size, letterSpacing: 1.5, color, textTransform: 'uppercase'}}>{children}</div>
);

/** Amber stamp that slams in (scale 1.6 → 1) at frame `at`. */
export const StampBox: React.FC<{frame: number; at: number; fps: number; text: string; x: number; y: number; rotate?: number; size?: number}> = ({frame, at, fps, text, x, y, rotate = -6, size = 54}) => {
  const k = pop(frame, at, at + 0.22 * fps);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rotate}deg) scale(${1.6 - 0.6 * k})`, opacity: Math.min(1, k * 2), border: `6px solid ${ACCENT}`, padding: '10px 26px', fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: 6, color: ACCENT, whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};
