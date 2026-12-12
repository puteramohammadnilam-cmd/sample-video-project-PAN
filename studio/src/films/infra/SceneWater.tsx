import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {WATER} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Water (AI): a tap drips, a pipe runs down to three plants. Satellite windows from Esri crops (public/infra/sat_*.jpg, 1400 px).
// Ring px: gpulai at osmWayPx (basins only a visual guess), sultanismail at the basins, kahang at px (owner rules, 19 Nov 2026).
type Site = {file: string; ring: {x: number; y: number}; named: string};
const SITES: Site[] = [
  {file: 'infra/sat_gpulai.jpg', ring: {x: 351, y: 610}, named: WATER.plants[0]},
  {file: 'infra/sat_sultanismail.jpg', ring: {x: 720, y: 640}, named: WATER.plants[1]},
  {file: 'infra/sat_kahang.jpg', ring: {x: 700, y: 700}, named: WATER.plants[2]},
];
const CREDIT2 = 'LOKASI ANGGARAN: OPENSTREETMAP';
const ROW_TOP = [600, 845, 1090];
const WIN = 224;
const PIPE_X = 96;
const PIPE_W = 14;
const TAP_Y = 560;
const GREY = '#8c877d';

const Tap: React.FC<{t: number}> = ({t}) => {
  const cyc = (t * 0.9) % 1;
  const fall = ARRIVE(prog(cyc, 0, 0.8));
  return (
    <svg width={190} height={110} viewBox="0 0 190 110" style={{position: 'absolute', left: 64, top: TAP_Y - 70, overflow: 'visible'}}>
      <path d="M0 26 H90 Q122 26 122 56 V70 H92 V58 Q92 54 88 54 H0 Z" fill="#cfcac0" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
      <rect x={34} y={6} width={44} height={20} rx={4} fill={BRAND.accent} />
      <circle cx={107} cy={78 + fall * 40} r={6 * (1 - fall * 0.3)} fill="#7cc4ff" opacity={1 - fall * 0.6} />
    </svg>
  );
};

const Window: React.FC<{site: Site; top: number; o: number; lt: number; at: number}> = ({site, top, o, lt, at}) => {
  const k = prog(lt, at, at + 7, CAMERA);
  const z = 1.5 + 0.5 * k; // push-in: image is 1400 px shown at (WIN * z * 1400/WIN)... see below
  const S = 1400 * (WIN / 560) * z; // 560 px of source across the window at z = 1
  const ox = WIN / 2 - site.ring.x * (S / 1400);
  const oy = WIN / 2 - site.ring.y * (S / 1400);
  const ring = 34 * (1 + 0.15 * Math.sin(lt * 3)) ;
  return (
    <div style={{position: 'absolute', left: 150, top, width: WIN, height: WIN, opacity: o, borderRadius: '50%', overflow: 'hidden', border: `4px solid ${C.ink}`, boxSizing: 'content-box', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', background: '#111'}}>
      <Img src={staticFile(site.file)} style={{position: 'absolute', left: ox, top: oy, width: S, height: S}} />
      <div style={{position: 'absolute', left: WIN / 2 - ring, top: WIN / 2 - ring, width: ring * 2, height: ring * 2, borderRadius: '50%', border: `4px solid ${BRAND.accent}`, boxSizing: 'border-box'}} />
    </div>
  );
};

export const WaterScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const pipe = prog(lt, 1.0, 3.6, CAMERA);
  const pipeBottom = ROW_TOP[2] + WIN / 2 + 4;
  const pipeH = (pipeBottom - TAP_Y) * pipe;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={WATER.kicker} t={t} s={a} />
      <Say text={WATER.line} top={340} k={wordsK(t, a + 0.3, WATER.line, 3.4)} size={52} weight={800} hot={WATER.hot} />
      <Tap t={t} />
      {/* pipe */}
      <div style={{position: 'absolute', left: PIPE_X, top: TAP_Y, width: PIPE_W, height: pipeH, background: '#cfcac0', boxShadow: 'inset -3px 0 0 rgba(0,0,0,0.25)'}} />
      {SITES.map((s, i) => {
        const cy = ROW_TOP[i] + WIN / 2 + 4;
        const reach = prog(pipeH + TAP_Y, cy - 20, cy);
        const at = 2.0 + i * 1.5;
        const wo = rise(t, a + at, 0.6);
        return (
          <React.Fragment key={s.named}>
            <div style={{position: 'absolute', left: PIPE_X + PIPE_W, top: cy - 5, width: (150 - PIPE_X - PIPE_W) * reach, height: 10, background: '#cfcac0'}} />
            <div style={{position: 'absolute', left: PIPE_X - 10, top: cy - 17, width: 34, height: 34, borderRadius: '50%', background: BRAND.accent, opacity: reach, transform: `scale(${0.6 + 0.4 * reach})`}} />
            <Window site={s} top={ROW_TOP[i]} o={wo} lt={lt} at={at} />
            <div style={{position: 'absolute', left: 150 + WIN + 50, top: cy - 36, opacity: wo, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '64px', letterSpacing: -1.4, color: C.ink}}>{s.named}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 230, top: TAP_Y - 42, width: 700, opacity: rise(t, a + 2.2), fontFamily: MONO, fontSize: 22, lineHeight: '30px', letterSpacing: 1.2, color: C.mid}}>
        {WATER.satCredit}
        <br />
        {CREDIT2}
      </div>
      <Say text={WATER.quote} top={1352} k={wordsK(t, a + 5.6, WATER.quote, 3.4)} size={40} weight={600} color={GREY} />
      <Src text={WATER.src} top={1490} o={rise(t, a + 6.0)} />
    </div>
  );
};
