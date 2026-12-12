import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {Words} from '../tambang/Panels';
import {TAG} from './data';

// Shared Q&A pieces. Text stays left of x 914 (TikTok rail), content between y 240 and 1500.
export const TEXT_W = 850;
export const SRC = '#a8a39a';

/** in/out envelope for a scene living from a to b (seconds). */
export const env = (t: number, a: number, b: number, fi = 0.55, fo = 0.4): number => ARRIVE(prog(t, a, a + fi)) * (1 - LEAVE(prog(t, b - fo, b)));
export const rise = (t: number, s: number, d = 0.5): number => ARRIVE(prog(t, s, s + d));
export const wordsK = (t: number, s: number, text: string, wps = 4): number => prog(t, s, s + text.split(' ').length / wps);

/** Tag chip: SOALAN or JAWAPAN. */
export const TagChip: React.FC<{children: React.ReactNode; hot?: boolean}> = ({children, hot}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, padding: '6px 14px', background: hot ? BRAND.accent : 'transparent', color: hot ? C.bg : C.mid, border: hot ? 'none' : `2px solid ${C.dim}`}}>{children}</span>
);

/** The viewer's question: SOALAN chip + the question in the viewer's words. */
export const QChip: React.FC<{q: string; t: number; s: number; o: number; top?: number}> = ({q, t, s, o, top = 290}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, opacity: o * rise(t, s, 0.4), transform: `translateY(${(1 - rise(t, s, 0.5)) * 24}px)`}}>
    <TagChip hot>{TAG.q}</TagChip>
    <div style={{marginTop: 16, fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}}>{q}</div>
  </div>
);

/** Small label above an answer. */
export const AnsLabel: React.FC<{top: number; o: number}> = ({top, o}) => (
  <div style={{position: 'absolute', left: 64, top, opacity: o}}>
    <TagChip>{TAG.a}</TagChip>
  </div>
);

export const Src: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>
    <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 400, fontSize: 22, lineHeight: '30px', letterSpacing: 1.2, color: SRC, borderLeft: `4px solid ${C.dim}`, paddingLeft: 14}}>{text}</span>
  </div>
);

/** A block of sans text that reveals word by word. */
export const Say: React.FC<{text: string; top: number; k: number; o?: number; size?: number; weight?: number; color?: string; hot?: string; width?: number}> = ({text, top, k, o = 1, size = 50, weight = 700, color = C.ink, width = TEXT_W}) => (
  <div style={{position: 'absolute', left: 64, top, width, opacity: o}}>
    <Words text={text} k={k} style={{fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: `${Math.round(size * 1.24)}px`, letterSpacing: -size * 0.016, color}} />
  </div>
);
