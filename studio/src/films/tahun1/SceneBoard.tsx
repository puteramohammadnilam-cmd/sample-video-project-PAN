import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {BOARD, BOARD_T, Cell, SRC} from './data';
import {Cite} from '../pelajarmotor/Parts';
import {env, rise, wordsK, Reveal} from '../pa/ui';

// HERO "lookup board" (new family): find your child's birth year, read across.
// Step 1: title, headers and every birth year at once. Step 2: cells fill row by row. Step 3: 2021 and 2023 dim, 2022 turns amber (the live choice).
// The 2023 cell is an outlined label, never a stamp: KPM's proposal is not law.
const X = 64;
const COL = [{x: 64, w: 196}, {x: 276, w: 312}, {x: 604, w: 310}];
const HEAD_Y = 486;
const ROW_Y = 530;
const ROW_H = 168;
const ROW_GAP = 18;

const CellView: React.FC<{c: Cell; x: number; w: number; top: number; k: number; lit: boolean; dim: number}> = ({c, x, w, top, k, lit, dim}) => {
  if (c.tone === 'none') {
    return <div style={{position: 'absolute', left: x, top: top + 14, width: w - 14, height: ROW_H - 28, opacity: 0.5 * k * dim, background: `repeating-linear-gradient(135deg, transparent 0 14px, ${C.line} 14px 16px)`}} />;
  }
  const amber = lit || c.tone === 'wajib';
  // The proposal label is the caveat viewers must read: it never dims.
  const o = c.tone === 'wajib' ? k : k * dim;
  return (
    <div style={{position: 'absolute', left: x + 18, top: top + 14, width: w - 30, opacity: o, transform: `translateY(${(1 - k) * 12}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: '64px', letterSpacing: -2, color: lit ? BRAND.accent : C.ink}}>{c.year}</div>
      <div style={{marginTop: 8, display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 23, letterSpacing: 1.2, color: amber ? BRAND.accent : C.mid, border: c.tone === 'wajib' ? `2px solid ${BRAND.accent}` : 'none', padding: c.tone === 'wajib' ? '3px 8px' : 0}}>{c.note}</div>
      {c.sub ? <div style={{marginTop: 6, whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 600, fontSize: 26, lineHeight: '30px', color: c.tone === 'wajib' ? C.ink : C.mid}}>{c.sub}</div> : null}
    </div>
  );
};

export const BoardScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const fk = prog(lt, BOARD_T.focus, BOARD_T.focus + 0.6, ARRIVE);
  const push = 1 + 0.03 * prog(lt, 0, b - a);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: X, top: 284, width: 850}}>
        <Reveal text={BOARD.title} k={wordsK(lt, 0, BOARD.title, 4)} hot={['bila?']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: '80px', letterSpacing: -2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 45%', transform: `scale(${push})`}}>
        {BOARD.heads.map((h, i) => (
          <div key={h} style={{position: 'absolute', left: COL[i].x + (i ? 18 : 0), top: HEAD_Y, width: COL[i].w, opacity: rise(t, a + BOARD_T.years - 0.2), fontFamily: MONO, fontWeight: 500, fontSize: 21, letterSpacing: 1.4, color: C.mid}}>{h}</div>
        ))}
        {BOARD.rows.map((r, i) => {
          const top = ROW_Y + i * (ROW_H + ROW_GAP);
          const isFocus = i === BOARD.focus;
          const dim = isFocus ? 1 : 1 - 0.4 * fk;
          const lit = isFocus && fk > 0.5;
          const s0 = BOARD_T.cell0 + i * BOARD_T.perRow;
          return (
            <div key={r.born} style={{position: 'absolute', inset: 0, transformOrigin: `${X + 425}px ${top + ROW_H / 2}px`, transform: `scale(${isFocus ? 1 + 0.03 * fk : 1})`}}>
              <div style={{position: 'absolute', left: X, top, width: 850, height: ROW_H, boxSizing: 'border-box', background: 'rgba(242,241,236,0.05)', border: `2px solid ${isFocus ? `rgba(255,176,0,${0.25 + 0.75 * fk})` : C.line}`, opacity: rise(t, a + BOARD_T.years) * dim}} />
              <div style={{position: 'absolute', left: X + 18, top: top + 44, opacity: rise(t, a + BOARD_T.years) * dim, fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '80px', letterSpacing: -2.5, color: lit ? BRAND.accent : C.ink}}>{r.born}</div>
              <CellView c={r.six} x={COL[1].x} w={COL[1].w} top={top} k={rise(t, a + s0, 0.4)} lit={lit} dim={dim} />
              <CellView c={r.seven} x={COL[2].x} w={COL[2].w} top={top} k={rise(t, a + s0 + 0.5, 0.4)} lit={lit} dim={dim} />
            </div>
          );
        })}
      </div>
      <Cite text={SRC.azamAges} top={1102} o={rise(t, a + BOARD_T.cell0 + 0.4)} />
      <Cite text={SRC.born} top={1152} o={rise(t, a + BOARD_T.cell0 + 0.8)} calc />
      <div style={{position: 'absolute', left: X, top: 1222, width: 850}}>
        <Reveal text={BOARD.rule} k={wordsK(lt, BOARD_T.rule, BOARD.rule, 3.4)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '50px', letterSpacing: -0.6, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: X, top: 1300, width: 850, paddingLeft: 18, borderLeft: `4px solid ${BRAND.accent}`, opacity: rise(t, a + BOARD_T.hold)}}>
        <Reveal text={BOARD.hold} k={wordsK(lt, BOARD_T.hold, BOARD.hold, 3.4)} hot={['2022,', '2028', '2029.']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '60px', letterSpacing: -1.2, color: C.ink}} />
      </div>
    </div>
  );
};
