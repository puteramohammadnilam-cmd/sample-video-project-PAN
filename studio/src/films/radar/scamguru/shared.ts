import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {MONO} from '../ui';

// Shared constants and style helpers for the RADAR "Scam guru" overlay scenes (18 Nov 2026).
export const LBL = '#A9A8A2';
export const INK = '#F2F0E8';
export const DIM = '#3A3936';
export const X0 = 112;
export const W0 = 790; // right edge x 902, clear of TikTok's right rail

// Scene lengths (seconds). Words are shown at about 3.3 words per second of screen time.
export const HERO_S = 14.8; // 1 line (10 words) + 4 notifications (31 words)
export const MONEY_S = 6.4; // 2 amounts + total (about 22 words)
export const ADVICE_S = 6.0; // 1 line (11 words) + 2 chips + the real page

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
export const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
export const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color});

/** Rolling money text; null until the value is above zero, so RM0 is never drawn. */
export const rm = (v: number, decimals: number): string | null => {
  const r = decimals ? Math.round(v * 100) / 100 : Math.round(v);
  if (r < 1) return null;
  return `RM${r.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}`;
};
