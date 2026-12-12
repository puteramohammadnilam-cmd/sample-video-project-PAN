import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {RESULT} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// 16 seats Bersama contested. At 3.1 s fifteen go dark (deposit lost), one stays amber (Bemban). Legend names both colours.
const TILE = 160;
const GAP = 14;
const GRID_TOP = 560;
const T_FLIP = 2.9;
const KEEP = 11; // arbitrary tile position, not a map order

export const ResultScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const flip = ARRIVE(prog(lt, T_FLIP, T_FLIP + 0.5));
  const zero = STAMP(prog(lt, T_FLIP + 0.3, T_FLIP + 0.8));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={RESULT.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, opacity: rise(t, a + 0.2, 0.3)}}>
        <Reveal text={RESULT.a} k={wordsK(t, a + 0.3, RESULT.a, 3.4)} hot={RESULT.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: '64px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      {Array.from({length: 16}).map((_, i) => {
        const r = Math.floor(i / 4), c = i % 4;
        const k = ARRIVE(prog(lt, 0.8 + i * 0.05, 1.3 + i * 0.05));
        const keep = i === KEEP;
        const dark = keep ? 0 : flip;
        return (
          <div key={i} style={{position: 'absolute', left: 64 + c * (TILE + GAP), top: GRID_TOP + r * (TILE + GAP), width: TILE, height: TILE, boxSizing: 'border-box', opacity: k, transform: `scale(${0.9 + 0.1 * k})`, border: `3px solid ${keep && flip > 0.5 ? BRAND.accent : C.mid}`, background: keep ? `rgba(255,176,0,${0.12 + 0.55 * flip})` : `rgba(60,58,53,${0.15 + 0.8 * dark})`}} />
        );
      })}
      <div style={{position: 'absolute', left: 64 + 4 * (TILE + GAP) + 6, top: GRID_TOP + 30, width: 148, opacity: zero, transform: `scale(${0.8 + 0.2 * zero})`, transformOrigin: '0 50%'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, lineHeight: '190px', letterSpacing: -8, color: BRAND.accent}}>0</div>
        <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.ink}}>MENANG</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: GRID_TOP + 4 * (TILE + GAP) + 24, opacity: rise(t, a + T_FLIP + 0.4), display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{width: 48, height: 48, background: 'rgba(60,58,53,0.95)', border: `3px solid ${C.mid}`, boxSizing: 'border-box'}} />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.ink}}>{RESULT.lost}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: GRID_TOP + 4 * (TILE + GAP) + 100, opacity: rise(t, a + T_FLIP + 0.9), display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{width: 48, height: 48, background: 'rgba(255,176,0,0.67)', border: `3px solid ${BRAND.accent}`, boxSizing: 'border-box'}} />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.ink}}>{RESULT.kept}</div>
      </div>
      <Src text={RESULT.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
