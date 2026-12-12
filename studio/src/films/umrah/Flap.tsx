import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {MONO} from '../../lib/fonts';

// Split-flap ("Solari") departure-board text: every cell cycles through letters, then settles on its target,
// left to right. Cells flip every FLIP frames; the top half folds down on each change.
const SET = 'ABCDEFGHIJKLMNOPRSTUWY0123456789';
const FLIP = 3;

const Cell: React.FC<{ch: string; settleF: number; w: number; h: number; color: string; seed: string}> = ({ch, settleF, w, h, color, seed}) => {
  const f = useCurrentFrame();
  const settled = f >= settleF || ch === ' ';
  const step = Math.floor(f / FLIP);
  const shown = settled ? ch : SET[Math.floor(random(`${seed}-${step}`) * SET.length)];
  const fold = settled ? 0 : (f % FLIP) / FLIP; // 0..1 within a flip
  const face: React.CSSProperties = {position: 'absolute', left: 0, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: h * 0.72, color, lineHeight: 1};
  return (
    <div style={{position: 'relative', width: w, height: h, background: '#151412', borderRadius: 4, overflow: 'hidden', boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.6)'}}>
      <div style={face}>{shown}</div>
      {!settled ? <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h / 2, background: '#1d1c19', transformOrigin: '50% 100%', transform: `perspective(300px) rotateX(${-fold * 90}deg)`, opacity: 0.85}} /> : null}
      <div style={{position: 'absolute', left: 0, top: h / 2 - 1, width: w, height: 2, background: '#050505'}} />
    </div>
  );
};

/** One row of flap cells. `startF` is the frame the row starts settling; each cell settles `stagger` frames after the previous. */
export const FlapRow: React.FC<{text: string; startF: number; stagger?: number; w?: number; h?: number; color?: string; gap?: number}> = ({text, startF, stagger = 2, w = 46, h = 70, color = '#F2F1EC', gap = 5}) => (
  <div style={{display: 'flex', gap}}>
    {[...text].map((ch, i) => (
      <Cell key={i} ch={ch} settleF={startF + i * stagger} w={w} h={h} color={color} seed={`${text}-${i}`} />
    ))}
  </div>
);
