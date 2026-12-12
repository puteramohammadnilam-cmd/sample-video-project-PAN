import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {COLS} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';
import {hatchStyle} from './Hatch';

// Hero: data columns per year. Scale: 700 px = RM3.019 bilion. 2026 is split solid (paid) and hatched (waiting). The dashed claim column is drawn against 2025.
const BASE = 1190;
const PX = 700 / 3019;
const CW = 100;
const PITCH = 130;
const X0 = 64;
const colX = (i: number) => X0 + i * PITCH;
const T_COL = [0.5, 1.2, 1.9, 2.6];
const T_PAID = 3.4;
const T_WAIT = 4.6;
const T_CLAIM = 6.6;

/** inside = label sits in the bar (dark on light) so it never meets the dashed claim outline. */
const Val: React.FC<{x: number; y: number; n: string; u: string; k: number; inside?: boolean}> = ({x, y, n, u, k, inside}) => (
  <div style={{position: 'absolute', left: x - 15, top: inside ? y + 14 : y - 66, width: CW + 30, textAlign: 'center', opacity: k}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: inside ? 26 : 30, lineHeight: '34px', letterSpacing: inside ? -1 : -0.8, color: inside ? C.bg : C.ink}}>{n}</div>
    <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: inside ? C.bg : C.mid}}>{u}</div>
  </div>
);

export const ColumnsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const kClaim = ARRIVE(prog(lt, T_CLAIM, T_CLAIM + 1.4));
  const kPaid = ARRIVE(prog(lt, T_PAID, T_PAID + 0.9));
  const kWait = ARRIVE(prog(lt, T_WAIT, T_WAIT + 1.0));
  const hPaid = 600 * PX;
  const hWait = 900 * PX;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={COLS.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: X0 - 10, top: BASE, width: 5 * PITCH + 20, height: 4, background: C.mid}} />
      {COLS.items.map((it, i) => {
        const k = ARRIVE(prog(lt, T_COL[i], T_COL[i] + 0.7));
        const h = it.m * PX * k;
        return (
          <React.Fragment key={it.y}>
            <div style={{position: 'absolute', left: colX(i), top: BASE - h, width: CW, height: h, background: C.ink}} />
            {k > 0.9 ? <Val x={colX(i)} y={BASE - it.m * PX} n={it.n} u="juta" k={rise(lt, T_COL[i] + 0.7, 0.3)} inside={i === 3} /> : null}
            <div style={{position: 'absolute', left: colX(i) - 15, top: BASE + 14, width: CW + 30, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.mid}}>{it.y}</div>
          </React.Fragment>
        );
      })}
      {/* 2026: solid paid + hatched waiting */}
      <div style={{position: 'absolute', left: colX(4), top: BASE - hPaid * kPaid, width: CW, height: hPaid * kPaid, background: BRAND.accent}} />
      <div style={{position: 'absolute', left: colX(4), top: BASE - hPaid - hWait * kWait, width: CW, height: hWait * kWait, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: hWait, ...hatchStyle(lt)}} />
      </div>
      <div style={{position: 'absolute', left: colX(4) - 15, top: BASE + 14, width: CW + 30, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.mid}}>{COLS.y26}</div>
      <div style={{position: 'absolute', left: colX(4) + CW + 18, top: BASE - hPaid / 2 - 66, width: 212, fontFamily: SANS, fontWeight: 700, fontSize: 26, lineHeight: '33px', color: C.ink, opacity: kPaid}}>{COLS.paid}</div>
      <div style={{position: 'absolute', left: colX(4) + CW + 18, top: BASE - hPaid - hWait / 2 - 34, width: 210, fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: '38px', color: BRAND.accent, opacity: kWait}}>{COLS.wait}</div>
      <div style={{position: 'absolute', left: colX(4) + CW + 18, top: BASE - 1500 * PX - 62, width: 210, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: '40px', color: C.ink, opacity: kWait}}>{COLS.tot}</div>
      {/* Sabah's own claim for 2025, dashed, drawn behind the 2025 column */}
      <div style={{position: 'absolute', left: colX(3) - 14, top: BASE - 3019 * PX * kClaim, width: CW + 28, height: 3019 * PX * kClaim, boxSizing: 'border-box', border: `4px dashed ${C.ink}`, borderBottom: 'none', opacity: 0.95}} />
      <div style={{position: 'absolute', left: X0, top: BASE - 3019 * PX + 4, width: 360, opacity: kClaim}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: '58px', letterSpacing: -1.6, color: C.ink}}>{COLS.claim}</div>
        <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: '38px', color: C.ink}}>{COLS.claimNote}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1300, width: 850}}>
        <Reveal text={COLS.notSub} k={wordsK(t, a + 8.2, COLS.notSub, 3.6)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: '52px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <Src text={COLS.src} top={1500} o={rise(t, a + 0.8)} />
    </div>
  );
};
