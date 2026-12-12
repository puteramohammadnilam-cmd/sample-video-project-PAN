import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {POWER} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Power (EL): 33 transformer glyphs build in (2 amber new, 31 white upgrades), then a map pin with a question mark and the scrutiny line.
const COLS = 11;
const CELL_W = 850 / COLS;
const GRID_TOP = 560;
const ROW_H = 112;
const TOTAL = 33;
const GREY = '#8c877d';

const Glyph: React.FC<{color: string; k: number; big?: boolean}> = ({color, k, big}) => (
  <svg width={CELL_W} height={ROW_H} viewBox="0 0 77 112" style={{opacity: k, transform: `translateY(${(1 - k) * 18}px) scale(${0.8 + 0.2 * k})`, transformOrigin: '50% 100%'}}>
    <rect x={14} y={38} width={49} height={52} rx={5} fill="rgba(5,5,5,0.7)" stroke={color} strokeWidth={big ? 5 : 3.5} />
    <path d="M24 38 V22 M38 38 V16 M52 38 V22" stroke={color} strokeWidth={4} />
    <circle cx={24} cy={19} r={4} fill={color} />
    <circle cx={38} cy={13} r={4} fill={color} />
    <circle cx={52} cy={19} r={4} fill={color} />
    <path d="M24 56 Q30 50 38 56 T52 56 M24 72 Q30 66 38 72 T52 72" fill="none" stroke={color} strokeWidth={3.5} />
    <path d="M22 90 V104 M55 90 V104 M14 104 H30 M47 104 H63" stroke={color} strokeWidth={4} />
  </svg>
);

const Pin: React.FC<{k: number}> = ({k}) => (
  <svg width={150} height={190} viewBox="0 0 150 190" style={{opacity: k, transform: `translateY(${(1 - k) * -50}px)`, overflow: 'visible'}}>
    <path d="M75 180 C20 110 18 88 18 68 A57 57 0 0 1 132 68 C132 88 130 110 75 180 Z" fill="rgba(5,5,5,0.85)" stroke={C.ink} strokeWidth={6} />
    <text x={75} y={98} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={86} fill={BRAND.accent}>?</text>
    <ellipse cx={75} cy={184} rx={34} ry={6} fill="rgba(0,0,0,0.5)" />
  </svg>
);

export const PowerScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const rows = Math.ceil(TOTAL / COLS);
  const gridBottom = GRID_TOP + rows * ROW_H;
  const split = POWER.split;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={POWER.kicker} t={t} s={a} />
      <Say text={POWER.line} top={340} k={wordsK(t, a + 0.3, POWER.line, 3.4)} size={46} weight={700} hot={POWER.hot} />
      <div style={{position: 'absolute', left: 64, top: GRID_TOP}}>
        {Array.from({length: TOTAL}, (_, i) => {
          const isNew = i < split[0].n;
          const at = isNew ? 1.4 + i * 0.5 : 2.6 + (i - split[0].n) * 0.07;
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          return (
            <div key={i} style={{position: 'absolute', left: col * CELL_W, top: row * ROW_H}}>
              <Glyph color={isNew ? BRAND.accent : '#f3f1ea'} k={ARRIVE(prog(lt, at, at + 0.4))} big={isNew} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 64, top: gridBottom + 24, display: 'flex', gap: 48, opacity: rise(t, a + 4.6)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: -0.8, color: BRAND.accent}}>
          {split[0].n} <span style={{color: C.ink, fontWeight: 700}}>{split[0].label}</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: gridBottom + 84, opacity: rise(t, a + 4.9), fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: -0.8, color: C.ink}}>
        {split[1].n} <span style={{fontWeight: 700}}>{split[1].label}</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: gridBottom + 170}}>
        <Pin k={ARRIVE(prog(lt, 5.8, 6.4))} />
      </div>
      <div style={{position: 'absolute', left: 190, top: 0}}>
        <Say text={POWER.gap} top={gridBottom + 210} k={wordsK(t, a + 5.4, POWER.gap, 3)} size={44} weight={700} color={GREY} width={650} />
      </div>
      <Src text={POWER.src} top={1490} o={rise(t, a + 6.6)} />
      <div style={{display: 'none', fontFamily: MONO}} />
    </div>
  );
};
