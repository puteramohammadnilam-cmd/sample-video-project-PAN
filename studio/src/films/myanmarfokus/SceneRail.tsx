import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {RAIL} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// What happened in 4 days: a date rail (one stop per row, each with its source), the real artifact under it.
// Rakyat Post headline under row 1; DMM's denial as a typeset quote card (its X post could not be fetched) under row 2.
const TOP = 350;
const PITCH = 250;
export const RAIL_AT = [0.4, 4.0, 7.4];
const PLATE_TOP = 1060;
const PLATE_H = Math.round(850 / RAIL.plateRatio);

const DmmCard: React.FC<{o: number}> = ({o}) => (
  <div style={{position: 'absolute', left: 64, top: PLATE_TOP, width: 850, boxSizing: 'border-box', padding: '26px 30px', background: 'rgba(18,18,17,0.95)', borderLeft: `8px solid ${C.mid}`, opacity: o, transform: `translateY(${(1 - o) * 24}px)`}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid}}>{RAIL.dmmWho}</div>
    <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '50px', letterSpacing: -0.6, color: C.ink}}>{RAIL.dmmQuote}</div>
  </div>
);

export const RailScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const railK = prog(lt, 0.2, RAIL_AT[2] + 0.6, CAMERA);
  const showDmm = lt >= RAIL_AT[1] + 0.2;
  const pk = rise(t, a + RAIL_AT[0] + 1.6, 0.5) * (1 - prog(lt, RAIL_AT[1], RAIL_AT[1] + 0.2));
  const dk = rise(t, a + RAIL_AT[1] + 0.4, 0.5);
  const push = prog(lt, RAIL_AT[0] + 1.6, RAIL_AT[1], CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={RAIL.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 76, top: TOP + 18, width: 4, height: (RAIL.rows.length - 1) * PITCH * railK, background: C.dim}} />
      {RAIL.rows.map((r, i) => {
        const k = rise(t, a + RAIL_AT[i], 0.45);
        return (
          <div key={r.t} style={{position: 'absolute', left: 64, top: TOP + i * PITCH, width: 850, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
            <div style={{position: 'absolute', left: 0, top: 4, width: 28, height: 28, borderRadius: 14, background: i === 0 ? C.mid : BRAND.accent, border: '4px solid #050505'}} />
            <div style={{marginLeft: 52, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: i === 0 ? C.mid : BRAND.accent}}>{r.d}</div>
            <div style={{marginLeft: 52, marginTop: 6}}>
              <Reveal text={r.t} k={wordsK(lt, RAIL_AT[i] + 0.2, r.t, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: '52px', letterSpacing: -0.8, color: C.ink}} />
            </div>
            <div style={{marginLeft: 52, marginTop: 8, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid, opacity: rise(t, a + RAIL_AT[i] + 1.2)}}>SUMBER: {r.src}</div>
          </div>
        );
      })}
      {!showDmm ? (
        <>
          <div style={{position: 'absolute', left: 64, top: PLATE_TOP, width: 850, height: PLATE_H, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: pk, transform: `translateY(${(1 - pk) * 24}px)`}}>
            <Img src={staticFile(RAIL.plate)} style={{width: 850, height: PLATE_H, transformOrigin: '20% 30%', transform: `scale(${1 + 0.05 * push})`}} />
          </div>
          <Src text={RAIL.plateSrc} top={PLATE_TOP + PLATE_H + 14} o={pk} />
        </>
      ) : (
        <>
          <DmmCard o={dk} />
          <Src text={RAIL.dmmSrc} top={PLATE_TOP + 270} o={dk} />
        </>
      )}
    </div>
  );
};
