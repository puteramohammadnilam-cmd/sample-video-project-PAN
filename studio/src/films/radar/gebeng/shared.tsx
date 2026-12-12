import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {MONO} from '../ui';

// Shared bits of RADAR Gebeng (16 Nov 2026): timeline, type styles, fade helper.
export const LBL = '#A9A8A2';
export const INK = '#F2F0E8';
export const X0 = 112;
/** Fade in over `i` s from a, out over `o` s ending at b. */
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
export const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
export const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
export const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// Seconds in story time. Every scene is fully gone before the next one starts; only the amber chip bridges filing and bars.
export const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Pahang view
export const LAND = DIVE_FROM + 3.1; // 1541 km to 36 km is 43x: 0.75 x ln = 2.8 s
export const D1 = LAND + 2.3; // dossier: the mission title keeps y 900 to 1060 until then
export const D1_S = 4.15;
export const A = D1 + D1_S; // filing, condition 2.1(a)
export const A_S = 4.2;
export const B3 = A + A_S; // scale bars
export const B3_S = 6.7;
export const B2 = B3 + B3_S + 0.05; // filing, para 1.5
export const B2_S = 5.6;
export const SUM_FROM = B2 + B2_S + 0.1;
export const CHIP_FROM = A + 3.6; // the chip lifts off the page
export const CHIP_TO = B3 + 0.9; // and lands in the bottom bar
