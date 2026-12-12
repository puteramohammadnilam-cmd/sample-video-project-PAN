import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog, drift} from '../../lib/motion';
import {BOARDS, GROUPS, WHEN_LABEL, type Group} from './data';
import {Src, env, rise} from './ui';

const STAGGER = 0.06;
const SLIDE_S = 0.5;
const ROW_H = 116;
const ROW_GAP = 4;
const ROWS_TOP = 384;
const PAGE_W = 1080;
const COL = {name: 490, rm: 160, when: 200};

const fmtRm = (n: number) => `RM${n.toLocaleString('en-US')}`;

const Chip: React.FC<{label: string; kind: 'dis' | 'feb' | 'na'}> = ({label, kind}) => (
  <span
    style={{
      display: 'inline-block',
      fontFamily: MONO,
      fontWeight: 500,
      fontSize: kind === 'na' ? 22 : 24,
      lineHeight: kind === 'na' ? '27px' : '30px',
      letterSpacing: kind === 'na' ? 1 : 2,
      padding: '3px 9px',
      color: kind === 'na' ? C.mid : kind === 'feb' ? C.bg : C.ink,
      background: kind === 'feb' ? C.ink : 'transparent',
      border: `2px solid ${kind === 'na' ? C.dim : C.ink}`,
    }}
  >
    {label}
  </span>
);

const Row: React.FC<{g: Group; k: number}> = ({g, k}) => (
  <div style={{height: ROW_H, boxSizing: 'border-box', marginBottom: ROW_GAP, display: 'flex', alignItems: 'center', background: 'rgba(18,18,17,0.9)', borderLeft: `6px solid ${C.dim}`, paddingLeft: 14, paddingRight: 8, opacity: k, transform: `translateY(${(1 - k) * 36}px)`}}>
    <div style={{width: COL.name, paddingRight: 14, boxSizing: 'border-box'}}>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: '34px', letterSpacing: -0.3, color: C.ink, display: '-webkit-box', WebkitLineClamp: g.inPoster ? 3 : 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{g.name}</div>
      {g.inPoster ? null : <div style={{marginTop: 4, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '24px', letterSpacing: 1.2, color: BRAND.accent}}>TIADA DALAM POSTER</div>}
    </div>
    <div style={{width: COL.rm, fontFamily: SANS, fontWeight: 800, fontSize: 31, letterSpacing: -0.5, color: C.ink}}>{fmtRm(g.rm)}</div>
    <div style={{width: COL.when, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start'}}>
      {WHEN_LABEL[g.when].map((w) => (
        <Chip key={w} label={w} kind={g.when === 'NA' ? 'na' : w.startsWith('DIS') ? 'dis' : 'feb'} />
      ))}
    </div>
  </div>
);

const Board: React.FC<{n: 1 | 2 | 3; lt: number; start: number; x: number; showHint: boolean}> = ({n, lt, start, x, showHint}) => {
  const rows = GROUPS.filter((g) => g.board === n);
  const t0 = start + (n === 1 ? 0.35 : SLIDE_S * 0.6);
  return (
    <div style={{position: 'absolute', left: x, top: 0, width: PAGE_W, height: 1920}}>
      <div style={{position: 'absolute', left: 64, top: 250, width: n === 1 ? 600 : 850, fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: -0.6, lineHeight: '46px', color: C.ink, opacity: rise(lt, t0 - 0.2)}}>{BOARDS[n]}</div>
      <div style={{position: 'absolute', left: 64 + 20, top: 332, display: 'flex', fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: C.mid, opacity: rise(lt, t0 - 0.1)}}>
        <span style={{width: COL.name}}>{BOARDS.colHead[0]}</span>
        <span style={{width: COL.rm}}>{BOARDS.colHead[1]}</span>
        <span style={{width: COL.when}}>{BOARDS.colHead[2]}</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: ROWS_TOP, width: 850}}>
        {rows.map((g, j) => (
          <Row key={g.key} g={g} k={ARRIVE(prog(lt, t0 + j * STAGGER, t0 + j * STAGGER + 0.5))} />
        ))}
      </div>
      {showHint ? <Hint lt={lt} /> : null}
    </div>
  );
};

const Hint: React.FC<{lt: number}> = ({lt}) => {
  const o = ARRIVE(prog(lt, 0.4, 0.8)) * (1 - LEAVE(prog(lt, 1.9, 2.2)));
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 690, top: 262, width: 224, display: 'flex', alignItems: 'center', gap: 12, opacity: o, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: C.ink, whiteSpace: 'nowrap'}}>
      <svg width="30" height="30" viewBox="0 0 30 30">
        <rect x="6" y="4" width="6" height="22" fill={C.ink} />
        <rect x="18" y="4" width="6" height="22" fill={C.ink} />
      </svg>
      {BOARDS.pause}
    </div>
  );
};

export const BoardsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const per = (b - a) / 3;
  const lt = t - a;
  const idx = Math.min(2, Math.max(0, Math.floor(lt / per)));
  // Page turn: slide left across the last SLIDE_S seconds before a boundary.
  const pos = [1, 2].reduce((acc, i) => acc + prog(lt, i * per - SLIDE_S / 2, i * per + SLIDE_S / 2, CAMERA), 0);
  const o = env(t, a, b);
  const ns: (1 | 2 | 3)[] = [1, 2, 3];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      {ns.map((n, i) => (Math.abs(i - pos) < 1.01 ? <Board key={n} n={n} lt={lt} start={i * per} x={(i - pos) * PAGE_W} showHint={n === 1} /> : null))}
      <div style={{position: 'absolute', left: 782, top: 306, display: 'flex', gap: 10}}>
        {ns.map((n, i) => (
          <div key={n} style={{width: 28, height: 8, background: i === idx ? BRAND.accent : C.dim}} />
        ))}
      </div>
      <Src text={BOARDS.src} top={1456} o={rise(t, a + 0.5)} />
    </div>
  );
};
