import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {YEARS, YEARS_TEXT} from './data';
import {Reveal, Src, env, rise, wordsK} from './ui';

// Salary blocks: one block = one month's salary. Grey = a year's 12 months, amber = the December bonus. 2026 adds a half block (lands last, stamp ease).
const BW = 52;
const GAP = 6;
const BH = 72;
const PITCH = 158;
const ROW0 = 520;
const GREY = '#4a4741';
const T_ROW = 0.5;
const T_HALF = 3.5;

const Block: React.FC<{x: number; w?: number; color: string; k: number; fall?: number; scale?: number}> = ({x, w = BW, color, k, fall = 60, scale = 1}) => (
  <div style={{position: 'absolute', left: x, top: 0, width: w, height: BH, background: color, opacity: Math.min(1, k * 3), transform: `translateY(${(1 - k) * -fall}px) scale(${scale})`, transformOrigin: '50% 100%', boxShadow: color === GREY ? 'none' : `0 0 24px rgba(255,176,0,0.35)`}} />
);

const Row: React.FC<{i: number; lt: number}> = ({i, lt}) => {
  const y = YEARS[i];
  const s0 = 0.5 + i * T_ROW;
  const nFull = Math.floor(y.months);
  const half = y.months - nFull >= 0.5;
  const isLast = half;
  return (
    <div style={{position: 'absolute', left: 64, top: ROW0 + i * PITCH, width: 850, height: 34 + BH + 8}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: isLast ? BRAND.accent : C.mid, opacity: ARRIVE(prog(lt, s0, s0 + 0.3))}}>
        <span>{y.year}</span>
        <span>{y.months + ' BULAN'}</span>
      </div>
      <div style={{position: 'absolute', left: 0, top: 42}}>
        {Array.from({length: 12}).map((_, j) => (
          <Block key={'g' + j} x={j * (BW + GAP)} color={GREY} k={ARRIVE(prog(lt, s0 + j * 0.022, s0 + j * 0.022 + 0.3))} fall={30} />
        ))}
        {Array.from({length: nFull}).map((_, j) => {
          const st = s0 + 0.45 + j * 0.2;
          return <Block key={'a' + j} x={(12 + j) * (BW + GAP)} color={BRAND.accent} k={ARRIVE(prog(lt, st, st + 0.4))} fall={45} />;
        })}
        {half ? <Block x={(12 + nFull) * (BW + GAP)} w={BW / 2} color={BRAND.accent} k={STAMP(prog(lt, T_HALF, T_HALF + 0.5))} fall={60} /> : null}
      </div>
    </div>
  );
};

export const YearsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const drift = prog(lt, 0, 9);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-drift * 10}px)`}}>
      <div style={{position: 'absolute', left: 64, top: 262, width: 850, opacity: rise(t, a), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.mid}}>{YEARS_TEXT.kicker}</div>
      <div style={{position: 'absolute', left: 64, top: 330, width: 850}}>
        <Reveal text={YEARS_TEXT.line} k={wordsK(t, a + 0.2, YEARS_TEXT.line, 3.2)} hot={YEARS_TEXT.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: '58px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      {YEARS.map((_, i) => (
        <Row key={i} i={i} lt={lt} />
      ))}
      <div style={{position: 'absolute', left: 64, top: ROW0 + 4 * PITCH + 10, display: 'flex', alignItems: 'center', gap: 20, opacity: rise(t, a + 1.0)}}>
        <div style={{width: BW, height: BH, background: BRAND.accent}} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink}}>{YEARS_TEXT.unit}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: ROW0 + 4 * PITCH + 100, display: 'flex', alignItems: 'center', gap: 20, opacity: rise(t, a + 1.2)}}>
        <div style={{width: BW, height: BH * 0.5, background: GREY}} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.mid}}>{YEARS_TEXT.base.toUpperCase()}</div>
      </div>
      <Src text={YEARS_TEXT.src} top={1400} o={rise(t, a + 1.0)} />
    </div>
  );
};
