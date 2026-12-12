import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {H, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import budget from './budget.json';

// Real 2027 allocations (RM) from the Anggaran, shuffled into columns that drift upward behind every line.
const FIGS = budget.maksud.map((m) => m.rm.toLocaleString('en-US'));
const COLS = Array.from({length: 6}, (_, c) => {
  const rows = Array.from({length: 34}, (_, r) => FIGS[Math.floor(random(`lg${c}-${r}`) * FIGS.length)]);
  return {x: 24 + c * 180, v: 14 + random(`lv${c}`) * 22, text: rows.join('\n'), amber: c % 3 === 1};
});
const LINE_H = 34;
const COL_H = 34 * LINE_H;

/** "Ledger" stage: columns of budget figures scrolling up, a slow scan band, vignette. */
export const Ledger: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const band = ((t * 120) % (H + 600)) - 300;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {COLS.map((c, i) => {
        const y = -(((t * c.v) % COL_H) + COL_H);
        return (
          <div key={i} style={{position: 'absolute', left: c.x, top: y, fontFamily: MONO, fontSize: 17, lineHeight: `${LINE_H}px`, whiteSpace: 'pre', color: c.amber ? '#FFB000' : '#F2F1EC', opacity: c.amber ? 0.07 : 0.035}}>
            {c.text + '\n' + c.text + '\n' + c.text}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: band, height: 260, background: 'linear-gradient(to bottom, transparent, rgba(255,176,0,0.05), transparent)'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 60% at 50% 45%, transparent 40%, rgba(5,5,5,0.85) 100%)`}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 300, background: 'linear-gradient(#050505, transparent)'}} />
    </AbsoluteFill>
  );
};
