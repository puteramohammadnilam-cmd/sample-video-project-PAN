import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, W0, X0, life, rise} from './style';

// ---------- beat: the existing cable, drawn at true scale (85% of a full bar) ----------
export const WHY_S = 6.3;
const BAR = {x: X0, y: 760, w: W0, h: 84};
export const BarBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, WHY_S, 0.4, 0.3);
  if (k <= 0) return null;
  const fill = prog(T, 0.6, 2.2, ARRIVE) * 0.85;
  const tag = prog(T, 1.9, 2.5, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y - 50, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK}}>KABEL SEDIA ADA, SEJAK 2017</div>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, border: `3px solid ${LBL}`, boxSizing: 'border-box', background: 'rgba(5,5,5,0.6)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: AMBER}} />
      </div>
      <div style={{position: 'absolute', left: BAR.x + 16, top: BAR.y + 20, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: '44px', color: '#050505', whiteSpace: 'nowrap', ...rise(tag, 0)}}>KIRA-KIRA 85% DIGUNAKAN</div>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y + BAR.h + 10, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL}}>0</div>
      <div style={{position: 'absolute', left: BAR.x + BAR.w - 200, top: BAR.y + BAR.h + 10, width: 200, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL}}>PENUH</div>
    </div>
  );
};

// ---------- beat: 4 fibre pairs reserved ----------
export const FIB_S = 4.0;
const NEEDS = ['CLOUD MILIK NEGARA', 'PERKHIDMATAN DIGITAL KERAJAAN', 'KESELAMATAN SIBER'];
const Pair: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150, height: 120, border: `3px solid ${AMBER}`, borderRadius: 14, background: 'rgba(5,5,5,0.7)', opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
    <svg width={144} height={114} viewBox="0 0 144 114">
      <path d="M18 40 C 52 40, 92 40, 126 40" stroke={AMBER} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M18 74 C 52 74, 92 74, 126 74" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={18} cy={40} r={7} fill={AMBER} />
      <circle cx={18} cy={74} r={7} fill={INK} />
    </svg>
  </div>
);
export const FibreBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, FIB_S, 0.4, 0.3);
  if (k <= 0) return null;
  const gap = (W0 - 4 * 150) / 3;
  const brace = prog(T, 1.3, 1.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 650, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK}}>4 PASANG GENTIAN OPTIK DIKHASKAN</div>
      {[0, 1, 2, 3].map((i) => (
        <Pair key={i} x={X0 + i * (150 + gap)} y={710} k={prog(T, 0.3 + i * 0.2, 0.7 + i * 0.2, ARRIVE)} />
      ))}
      <div style={{position: 'absolute', left: X0 + 75, top: 846, width: (W0 - 150) * brace, height: 4, background: AMBER}} />
      <div style={{position: 'absolute', left: X0 + 75 + (W0 - 150) / 2 - 2, top: 846, width: 4, height: 30 * brace, background: AMBER}} />
      <div style={{position: 'absolute', left: X0, top: 884, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL, ...rise(prog(T, 1.9, 2.4, ARRIVE), 8)}}>ANTARA KEGUNAANNYA</div>
      <div style={{position: 'absolute', left: X0, top: 930, width: W0, display: 'flex', gap: 14}}>
        {NEEDS.map((n, i) => (
          <div key={n} style={{flex: 1, padding: '10px 12px', border: `2px solid ${LBL}`, background: 'rgba(5,5,5,0.7)', fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.2, letterSpacing: 0, color: INK, textAlign: 'center', ...rise(prog(T, 2.0 + i * 0.3, 2.5 + i * 0.3, ARRIVE), 10)}}>
            {n}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- beat: the real MCMC press statement (12 Oct 2026), push-in on the SALAM sentence ----------
export const DOC_S = 5.6; // 13-word line + doc push-in at ~3 w/s (audit 18 Nov)
const PG = {w: 1786, h: 2526}; // p1.png, rendered from the MCMC PDF at 3x
const FR = {x: X0, y: 640, w: W0, h: 450};
const HEADER = {cx: 893, cy: 520, s: 0.5};
const SENT = {cx: 980, cy: 2190, s: 0.62}; // the SALAM heading and paragraph, page pixels
const HL = {x0: 372, x1: 1592, y0: 2052, y1: 2322};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const DocBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, DOC_S, 0.4, 0.3);
  if (k <= 0) return null;
  const m = prog(T, 0.7, 2.3, ARRIVE);
  const s = mix(HEADER.s, SENT.s, m);
  const cx = mix(HEADER.cx, SENT.cx, m);
  const cy = mix(HEADER.cy, SENT.cy, m);
  const hl = prog(T, 2.3, 3.3, ARRIVE);
  const drift = 1 + 0.015 * prog(T, 2.3, DOC_S, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: FR.x, top: FR.y, width: FR.w, height: FR.h, overflow: 'hidden', background: '#fff', borderRadius: 6, boxShadow: '0 12px 30px rgba(0,0,0,0.6)', transform: `rotate(${-0.6 * (1 - m)}deg)`}}>
        <div style={{position: 'absolute', left: FR.w / 2 - cx * s * drift, top: FR.h / 2 - cy * s * drift, width: PG.w * s * drift, height: PG.h * s * drift}}>
          <Img src={staticFile('radar/salam/p1.png')} style={{width: '100%', height: '100%', display: 'block'}} />
          <div style={{position: 'absolute', left: `${(HL.x0 / PG.w) * 100}%`, width: `${((HL.x1 - HL.x0) / PG.w) * 100 * hl}%`, top: `${(HL.y0 / PG.h) * 100}%`, height: `${((HL.y1 - HL.y0) / PG.h) * 100}%`, background: 'rgba(255,176,0,0.3)', borderBottom: `5px solid ${AMBER}`}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: FR.x, top: FR.y + FR.h + 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, width: W0}}>TANGKAP LAYAR PDF, MCMC.GOV.MY</div>
    </div>
  );
};
