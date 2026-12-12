import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import type {Box} from '../../components/three/takeRules';
import type {Px} from '../cipfokusv2/GateLabels';
import {Reveal, env, rise, wordsK} from '../klscah/ui';
import {Beat, HONESTY} from './data';

// Text layer of the 3D chapter (v2 design pass): beat headline 64 px over the canvas top, rows 40 to 42 px over the canvas
// bottom on a long soft scrim (no hard seam), honesty label small at the very top. Rows stay left of x 920 (TikTok rail).

export const ROWS_BOX: Box = {left: 52, top: 1010, w: 868, h: 500};
const WPS = 3.4;
const LBL = '#B9B5AC';

type Win = {t: number; a: number; b: number};

const Row: React.FC<{text: string; t: number; s: number; size: number; amber?: boolean}> = ({text, t, s, size, amber}) => {
  const k = rise(t, s, 0.4);
  return (
    <div style={{opacity: k, transform: `translateY(${(1 - k) * 14}px)`, borderLeft: `5px solid ${amber ? BRAND.accent : '#5A5853'}`, paddingLeft: 20}}>
      <Reveal text={text} k={wordsK(t, s + 0.05, text, 9)} style={{fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.2)}px`, letterSpacing: -size * 0.012, color: amber ? BRAND.accent : C.ink}} />
    </div>
  );
};

const GroupLabel: React.FC<{text: string; src?: string; o: number; amber?: boolean}> = ({text, src, o}) => (
  <div style={{opacity: o, display: 'flex', alignItems: 'baseline', gap: 18, fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: 2.5}}>
    <span style={{color: BRAND.accent}}>{text}</span>
    {src ? <span style={{fontWeight: 500, fontSize: 22, letterSpacing: 1.5, color: LBL}}>{src}</span> : null}
  </div>
);

/** Start of each row: the next waits until the one before has been read (about WPS words a second). */
const startsOf = (first: number, texts: string[]): number[] =>
  texts.reduce<number[]>((acc, x, i) => [...acc, i === 0 ? first : acc[i - 1] + Math.max(1.2, texts[i - 1].split(' ').length / WPS)], []);

export const BeatText: React.FC<Win & {beat: Beat; rowsAt?: number; size?: number}> = ({t, a, b, beat, rowsAt = 1.6, size = 42}) => {
  const o = env(t, a, b, 0.35, 0.35);
  if (o <= 0 || t < a) return null;
  const rows = beat.groups.flatMap((g) => g.rows);
  const s = startsOf(a + rowsAt + 0.3, rows);
  let n = 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 220, width: 1080, height: 300, background: 'linear-gradient(to bottom, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.75) 55%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: 64, top: 246, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, opacity: rise(t, a + 0.6)}}>{HONESTY}</div>
      <div style={{position: 'absolute', left: 64, top: 290, width: 900}}>
        <Reveal text={beat.headline} k={wordsK(t, a + 0.1, beat.headline, 7)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '72px', letterSpacing: -1.8, color: C.ink}} />
      </div>
      {rows.length ? <div style={{position: 'absolute', left: 0, top: ROWS_BOX.top - 90, width: 1080, height: 900, background: 'linear-gradient(to bottom, rgba(5,5,5,0) 0%, rgba(5,5,5,0.86) 11%, rgba(5,5,5,0.9) 62%, rgba(5,5,5,0.55) 82%, rgba(5,5,5,0) 100%)', opacity: rise(t, a + rowsAt - 0.4, 0.5)}} /> : null}
      <div style={{position: 'absolute', left: ROWS_BOX.left, top: ROWS_BOX.top, width: ROWS_BOX.w, display: 'flex', flexDirection: 'column', gap: 10}}>
        {beat.groups.map((g, gi) => {
          const first = s[n];
          const els = g.rows.map((x) => <Row key={x} text={x} t={t} s={s[n++]} size={size} amber={g.amber} />);
          return (
            <React.Fragment key={g.label}>
              {gi > 0 ? <div style={{height: 10}} /> : null}
              <GroupLabel text={g.label} src={g.src} o={rise(t, first - 0.35)} />
              {els}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

/** A label box at a fixed place with a thin leader to the 3D thing it names. */
export const CalloutBox: React.FC<{at: Px; box: Box; k: number; big: string; small: string; amber?: boolean}> = ({at, box: b, k, big, small, amber}) => {
  if (k <= 0 || at.behind) return null;
  const ex = Math.max(b.left + 20, Math.min(b.left + b.w - 20, at.x));
  const ey = at.y > b.top + b.h ? b.top + b.h : b.top;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <line x1={ex} y1={ey} x2={at.x} y2={at.y} stroke={LBL} strokeWidth={2.5} />
        <circle cx={at.x} cy={at.y} r={7} fill={amber ? BRAND.accent : LBL} />
      </svg>
      <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, height: b.h, boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - ARRIVE(k)) * 10}px)`, background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', borderLeft: `9px solid ${BRAND.accent}`, padding: '10px 18px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: '40px', letterSpacing: -0.4, color: amber ? BRAND.accent : C.ink, whiteSpace: 'nowrap'}}>{big}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, lineHeight: '32px', color: LBL, whiteSpace: 'nowrap'}}>{small}</div>
      </div>
    </>
  );
};

/** A rubber-stamp box: lands with an overshoot, slightly rotated, amber border and words, padded. */
export const Stamp: React.FC<{box: Box; k: number; text: string; size: number}> = ({box: b, k, text, size}) => {
  if (k <= 0) return null;
  const land = STAMP(prog(k, 0, 1));
  return (
    <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, height: b.h, boxSizing: 'border-box', border: `5px solid ${BRAND.accent}`, background: 'rgba(5,5,5,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 22px', opacity: Math.min(1, k * 1.6), transform: `rotate(-2.5deg) scale(${1.35 - 0.35 * land})`, fontFamily: MONO, fontWeight: 800, fontSize: size, letterSpacing: 3, color: BRAND.accent, whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};
