import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';

/** One split-flap scoreboard tile: the flap falls from its top hinge when its turn comes (k 0 to 1), then rests. */
export const FlapTile: React.FC<{ch: string; w: number; h: number; size: number; k: number; color?: string}> = ({ch, w, h, size, k, color = BRAND.accent}) => {
  const e = ARRIVE(k);
  return (
    <div style={{position: 'relative', width: w, height: h, opacity: k > 0 ? 1 : 0, perspective: 700}}>
      <div style={{position: 'absolute', inset: 0, background: '#0d0d0c', border: `2px solid ${C.line}`, boxSizing: 'border-box', overflow: 'hidden', transformOrigin: '50% 0%', transform: `rotateX(${(1 - e) * -96}deg)`, boxShadow: '0 12px 24px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.02, color}}>{ch}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 2, height: 4, background: '#050505'}} />
      </div>
    </div>
  );
};

/** A row of flap tiles; group = chars per word, tiles flip one after another from `start`. */
export const FlapRow: React.FC<{words: string[]; lt: number; start: number; step?: number; w?: number; h?: number; size?: number; gap?: number; groupGap?: number}> = ({words, lt, start, step = 0.11, w = 76, h = 116, size = 92, gap = 6, groupGap = 34}) => {
  let n = 0;
  return (
    <div style={{display: 'flex', alignItems: 'flex-start'}}>
      {words.map((word, wi) => (
        <div key={wi} style={{display: 'flex', gap, marginLeft: wi ? groupGap : 0}}>
          {word.split('').map((ch, ci) => {
            const i = n++;
            return <FlapTile key={ci} ch={ch} w={ch === '.' ? 38 : w} h={h} size={size} k={prog(lt, start + i * step, start + i * step + 0.35)} />;
          })}
        </div>
      ))}
    </div>
  );
};

/** Perimeter LED board: dot-matrix text scrolling right to left at a steady pace, as on a pitch-side board. */
export const LedBoard: React.FC<{text: string; t: number; top: number; o: number; speed?: number}> = ({text, t, top, o, speed = 150}) => {
  const unit = text.length * 21.6;
  const x = -((t * speed) % unit);
  const row = (
    <span style={{display: 'inline-block', width: unit, whiteSpace: 'pre', fontFamily: MONO, fontWeight: 700, fontSize: 36, letterSpacing: 0, lineHeight: '76px', color: BRAND.accent, textShadow: '0 0 10px rgba(255,176,0,0.55)'}}>{text}</span>
  );
  return (
    <div style={{position: 'absolute', left: 64, top, width: 850, height: 76, overflow: 'hidden', opacity: o, background: '#070706', border: `3px solid ${C.dim}`, boxSizing: 'border-box', boxShadow: '0 16px 30px rgba(0,0,0,0.55)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap', transform: `translateX(${x}px)`}}>
        {row}
        {row}
        {row}
      </div>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.0) 0 2px, rgba(7,7,6,0.55) 3px)', backgroundSize: '6px 6px'}} />
    </div>
  );
};
