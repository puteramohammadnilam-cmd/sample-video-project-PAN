import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {MONEY} from './data';
import {Chip} from './Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Three bars in date order, a wide gap between 2017 and 2025. Neutral bone, no red or green. A value shows whole once its bar has landed.
const BONE = '#d9d3c4';
const BASE = 760;
const SCALE = 5.18; // px per RM bilion
const XS = [64, 434, 704];
const COL_W = 170;
const LAND = [1.0, 1.8, 2.6];
const GROW = 0.8;

export const MoneyScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={MONEY.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 322, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid, opacity: rise(t, a + 0.4)}}>{MONEY.axis}</div>
      <div style={{position: 'absolute', left: 64, top: BASE, width: 850, height: 3, background: C.mid, opacity: rise(t, a + 0.4)}} />
      {MONEY.bars.map((bar, i) => {
        const g = ARRIVE(prog(lt, LAND[i], LAND[i] + GROW));
        const h = bar.m * SCALE;
        const done = prog(lt, LAND[i] + GROW, LAND[i] + GROW + 0.2);
        return (
          <React.Fragment key={bar.n}>
            <div style={{position: 'absolute', left: XS[i], top: BASE - h, width: COL_W, height: h, boxSizing: 'border-box', background: i === 2 ? 'rgba(217,211,196,0.18)' : BONE, border: i === 2 ? `2px solid ${BONE}` : undefined, transformOrigin: '50% 100%', transform: `scaleY(${g})`}} />
            <div style={{position: 'absolute', left: XS[i], top: BASE + 16, width: i === 0 ? 260 : 210, opacity: rise(t, a + 0.6)}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink}}>{bar.n}</div>
              <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: '37px', letterSpacing: -0.4, color: C.ink, opacity: done}}>{bar.v}</div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 905, width: 850, opacity: rise(t, a + 3.9, 0.5), boxShadow: '0 20px 40px rgba(0,0,0,0.55)', border: `2px solid ${C.line}`, boxSizing: 'content-box', background: '#f0f2f1'}}>
        <Img src={staticFile('gstfokus/fo2027_sst.png')} style={{width: 850, height: 89, display: 'block'}} />
        <div style={{position: 'absolute', left: 0, top: 45, width: 850, height: 44 * prog(lt, 4.6, 5.2), background: 'rgba(255,176,0,0.28)', borderBottom: `4px solid ${BRAND.accent}`, boxSizing: 'border-box'}} />
      </div>
      <Chip text={MONEY.plateChip} top={1010} o={rise(t, a + 4.2)} />
      <div style={{position: 'absolute', left: 64, top: 1065, width: 850}}>
        <Reveal text={MONEY.l1} k={wordsK(lt, 4.0, MONEY.l1, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '47px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <Chip text={MONEY.c1} top={1190} o={rise(t, a + 5.2)} />
      <div style={{position: 'absolute', left: 64, top: 1252, width: 850}}>
        <Reveal text={MONEY.l2} k={wordsK(lt, 7.4, MONEY.l2, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '47px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <Chip text={MONEY.c2} top={1252 + 47 * 2 + 18} o={rise(t, a + 11.6, 0.3)} />
    </div>
  );
};
