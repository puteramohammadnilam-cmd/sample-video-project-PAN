import React from 'react';
import {random} from 'remotion';
import {MONO} from '../../../lib/fonts';

// Split-flap ("Solari") text driven by story time t (seconds), so it follows the RADAR clock (cover shift, beat warp) instead of
// the raw frame. Cells cycle through letters from `at`, then settle left to right, `stagger` s apart. Before `at` they are blank.
const SET = 'ABCDEFGHIJKLMNOPRSTUWY0123456789';
const FLIPS_PER_S = 20;
const SETTLE_S = 0.35; // first cell settles this long after `at`

export type FlapProps = {seam?: string; text: string; t: number; at: number; stagger?: number; w?: number; h?: number; color?: string; bg?: string; gap?: number};

const Cell: React.FC<{ch: string; t: number; at: number; settle: number; w: number; h: number; color: string; bg: string; seed: string; seam: string}> = ({ch, t, at, settle, w, h, color, bg, seed, seam}) => {
  const blank = t < at;
  const settled = t >= settle || ch === ' ';
  const step = Math.floor(t * FLIPS_PER_S);
  const shown = blank ? '' : settled ? ch : SET[Math.floor(random(`${seed}-${step}`) * SET.length)];
  const fold = blank || settled ? 0 : (t * FLIPS_PER_S) % 1;
  const face: React.CSSProperties = {position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: h * 0.7, color, lineHeight: 1};
  return (
    <div style={{position: 'relative', width: w, height: h, background: ch === ' ' ? 'transparent' : bg, border: ch === ' ' ? 'none' : '1px solid rgba(255,255,255,0.09)', boxSizing: 'border-box', borderRadius: 3, overflow: 'hidden', boxShadow: ch === ' ' ? 'none' : 'inset 0 -2px 0 rgba(0,0,0,0.6)'}}>
      <div style={face}>{shown}</div>
      {fold > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h / 2, background: '#24221e', transformOrigin: '50% 100%', transform: `perspective(300px) rotateX(${-fold * 90}deg)`, opacity: 0.85}} /> : null}
      {ch === ' ' ? null : <div style={{position: 'absolute', left: 0, top: h / 2 - 1, width: w, height: 2, background: seam}} />}
    </div>
  );
};

/** One row of flap cells; settles fully at `at + SETTLE_S + (len - 1) * stagger` (flapDone). */
export const FlapT: React.FC<FlapProps> = ({text, t, at, stagger = 0.035, w = 30, h = 46, color = '#F2F0E8', bg = '#23211d', gap = 3, seam = '#050505'}) => (
  <div style={{display: 'flex', gap}}>
    {[...text].map((ch, i) => (
      <Cell key={i} ch={ch} t={t} at={at} settle={at + SETTLE_S + i * stagger} w={w} h={h} color={color} bg={bg} seed={`${text}-${i}`} seam={seam} />
    ))}
  </div>
);

export const flapDone = (text: string, at: number, stagger = 0.035): number => at + SETTLE_S + (text.length - 1) * stagger;
