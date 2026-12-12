import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {MONO} from '../ui';

export const LBL = '#A9A8A2';
export const INK = '#F2F0E8';
export const DIM = '#3A3936';
export const X0 = 112;
export const W0 = 768; // right edge x 880, clear of TikTok's rail
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
export const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
export const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
export const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
