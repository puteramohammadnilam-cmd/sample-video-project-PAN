import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {ROAD, type Row} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Road (JL): zoom into the real slide 204 line "27 ribu km ... MARRIS", highlight it, then three highway-sign plates hang from a gantry.
const SLIDE = 'infra/slide204.png';
// loupe window onto slide 204 (fractions of the 1400 px page)
const WIN = {x0: 0.11, x1: 0.87, y0: 0.735, y1: 0.846};
const MARKS = [
  {x0: 0.41, x1: 0.535, y: 0.7845, at: 1.6},
  {x0: 0.13, x1: 0.218, y: 0.8, at: 2.4},
];
const LOUPE_TOP = 560;
const GANTRY_TOP = 770;
const PLATE_H = [180, 180, 240];
const GAP = 18;

const LoupeSlide: React.FC<{o: number; lt: number}> = ({o, lt}) => {
  const w = 850;
  const iw = w / (WIN.x1 - WIN.x0);
  const h = Math.round((WIN.y1 - WIN.y0) * iw);
  const z = 1 + 0.06 * prog(lt, 0.4, 6, CAMERA);
  return (
    <div style={{position: 'absolute', left: 64, top: LOUPE_TOP, width: w, height: h, overflow: 'hidden', background: '#ece6d8', opacity: o, transform: `translateY(${(1 - o) * 24}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `3px solid ${BRAND.accent}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '30% 60%', transform: `scale(${z})`}}>
        <Img src={staticFile(SLIDE)} style={{position: 'absolute', left: -WIN.x0 * iw, top: -WIN.y0 * iw, width: iw, height: iw}} />
        {MARKS.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: (m.x0 - WIN.x0) * iw, top: (m.y - WIN.y0) * iw - 4, height: 8, width: (m.x1 - m.x0) * iw * prog(lt, m.at, m.at + 0.7), background: BRAND.accent}} />
        ))}
      </div>
    </div>
  );
};

const Plate: React.FC<{row: Row; h: number; top: number; o: number; amber?: boolean}> = ({row, h, top, o, amber}) => {
  const bg = amber ? '#e9a800' : '#0d5c3b';
  const fg = amber ? '#14110a' : '#f3f1ea';
  return (
    <div style={{position: 'absolute', left: 64, top, width: 850, height: h, opacity: o, transform: `translateY(${(1 - o) * -40}px)`}}>
      {[150, 700].map((x) => (
        <div key={x} style={{position: 'absolute', left: x, top: -GAP, width: 6, height: GAP + 4, background: '#8d8a82'}} />
      ))}
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', background: bg, border: `6px solid ${fg}`, borderRadius: 18, boxShadow: `0 0 0 5px ${bg}, 0 24px 44px rgba(0,0,0,0.6)`, padding: '10px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '46px', letterSpacing: -0.6, color: fg}}>{row.name}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '84px', letterSpacing: -2.4, color: fg}}>{row.big}</div>
        {row.sub ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, lineHeight: '34px', letterSpacing: 0.8, color: fg}}>{row.sub}</div> : null}
      </div>
    </div>
  );
};

export const RoadScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  let y = GANTRY_TOP + 40;
  const tops = PLATE_H.map((h) => {
    const r = y;
    y += h + GAP;
    return r;
  });
  const beam = ARRIVE(prog(lt, 3.0, 3.6));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={ROAD.kicker} t={t} s={a} />
      <Say text={ROAD.line} top={340} k={wordsK(t, a + 0.3, ROAD.line, 3.4)} size={46} weight={700} />
      <LoupeSlide o={rise(t, a + 0.9, 0.6)} lt={lt} />
      <div style={{position: 'absolute', left: 64, top: LOUPE_TOP + 150, fontFamily: MONO, fontSize: 22, letterSpacing: 2.5, color: C.mid, opacity: rise(t, a + 1.0)}}>SLAID 204</div>
      {/* gantry: two posts and a beam */}
      <div style={{position: 'absolute', left: 64, top: GANTRY_TOP + 14, width: 850 * beam, height: 10, background: '#8d8a82'}} />
      <div style={{position: 'absolute', left: 64, top: GANTRY_TOP + 14, width: 10, height: (tops[2] + PLATE_H[2] - GANTRY_TOP - 14) * beam, background: '#6d6a63'}} />
      <div style={{position: 'absolute', left: 904, top: GANTRY_TOP + 14, width: 10, height: (tops[2] + PLATE_H[2] - GANTRY_TOP - 14) * beam, background: '#6d6a63'}} />
      {ROAD.rows.map((r, i) => (
        <Plate key={i} row={r} h={PLATE_H[i]} top={tops[i]} o={rise(t, a + 3.6 + i * 1.1, 0.5)} amber={i === 2} />
      ))}
      <Src text={ROAD.src} top={1490} o={rise(t, a + 4.0)} />
    </div>
  );
};
