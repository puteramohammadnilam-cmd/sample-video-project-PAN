import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {HELMET, SRC} from './data';
import {Cite} from './Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// 304 dots, one per student. The grid appears whole; then the 137 without a helmet turn to hollow rings (one step, no counting).
const COLS = 21;
const PITCH = 40;
const R = 14;
const TOP = 350;
export const HelmetScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const gk = rise(t, a + 0.3, 0.5);
  const hk = prog(lt, 1.6, 2.2);
  const rows = Math.ceil(HELMET.total / COLS);
  const gridH = rows * PITCH;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HELMET.kicker} t={t} s={a} />
      <svg width={1080} height={gridH + 20} style={{position: 'absolute', left: 0, top: TOP, opacity: gk}}>
        {Array.from({length: HELMET.total}, (_, i) => {
          const hollow = i < HELMET.none;
          const cx = 64 + R + (i % COLS) * PITCH;
          const cy = R + Math.floor(i / COLS) * PITCH;
          return hollow ? (
            <circle key={i} cx={cx} cy={cy} r={R - 2} fill={hk < 1 ? `rgba(214,211,202,${1 - hk})` : 'none'} stroke={BRAND.accent} strokeWidth={3 * hk + 0.01} />
          ) : (
            <circle key={i} cx={cx} cy={cy} r={R - 2} fill="#d6d3ca" />
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 64, top: TOP + gridH + 18, opacity: gk, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{HELMET.legend}</div>
      <div style={{position: 'absolute', left: 64, top: TOP + gridH + 70, width: 850}}>
        <Reveal text={HELMET.line1} k={wordsK(lt, 2.0, HELMET.line1, 3.2)} hot={['137']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '56px', letterSpacing: -1.1, color: C.ink}} />
      </div>
      <Cite text={SRC.nstCalc} top={TOP + gridH + 252} o={rise(t, a + 2.6)} calc />
      <div style={{position: 'absolute', left: 64, top: TOP + gridH + 304, width: 850}}>
        <Reveal text={HELMET.line2} k={wordsK(lt, 5.4, HELMET.line2, 3.2)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: '48px', letterSpacing: -0.6, color: C.ink}} />
      </div>
      <Cite text={SRC.nst} top={TOP + gridH + 408} o={rise(t, a + 6.0)} />
    </div>
  );
};
