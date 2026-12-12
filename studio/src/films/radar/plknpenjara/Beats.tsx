import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {RollingNumber} from '../../../components/motion/RollingNumber';
import {AMBER, MONO} from '../ui';
import * as T from './timeline';

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

const Head: React.FC<{k: number; kicker: string; children: React.ReactNode; w?: number}> = ({k, kicker, children, w = 800}) => (
  <>
    <div style={{position: 'absolute', left: X0, top: 412, width: 680, ...kick, opacity: k}}>{kicker}</div>
    <div style={{position: 'absolute', left: X0, top: 452, width: w, ...said, ...rise(k)}}>{children}</div>
  </>
);

// ---------- beat A: capacity column, then the inmate column grows past it ----------
const BASE_Y = 1010; // column floor
const PX = 340 / T.INM; // px per inmate: the inmate column is 340 px tall
const CAP_H = T.CAP * PX;
const COL_W = 200;
const CX1 = X0 + 20;
const CX2 = X0 + 290;
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

const Count: React.FC<{v: number; size: number; color: string; blur: number}> = ({v, size, color, blur}) => {
  const th = Math.floor(v / 1000) + Math.max(0, (v % 1000) - 990) / 10;
  return (
    <div style={{display: 'inline-flex', alignItems: 'flex-end'}}>
      <RollingNumber value={th} digits={2} size={size} color={color} blur={blur} />
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color}}>,</span>
      <RollingNumber value={v % 1000} digits={3} size={size} color={color} blur={blur} />
    </div>
  );
};

const BeatA: React.FC<{t: number}> = ({t}) => {
  const s = t - T.A_FROM;
  const k = life(s, 0, T.A_S, 0.4, 0.35);
  if (k <= 0) return null;
  const capK = prog(s, 1.6, 2.6, CAMERA);
  const grow = prog(s, 3.0, 5.6, CAMERA);
  const invH = CAP_H * 0.82 + (T.INM * PX - CAP_H * 0.82) * grow; // starts just under the capacity line
  const val = invH / PX;
  const capY = BASE_Y - CAP_H;
  const overH = Math.max(0, invH - CAP_H);
  const showInm = prog(s, 3.0, 3.3, ARRIVE);
  const ratio = prog(s, 6.4, 7.0, ARRIVE);
  const over = prog(s, 5.4, 6.0, ARRIVE);
  const speed = Math.abs(T.INM * PX * (prog(s, 3.0, 5.6, CAMERA) - prog(s, 2.99, 5.59, CAMERA))) * 30;
  return (
    <>
      <Head k={k} kicker={T.A_KICK}>
        {'Penjara '}
        {amber('sesak.')}
        {' Banduan lebih banyak daripada tempat yang ada.'}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        {/* capacity column */}
        <div style={{position: 'absolute', left: CX1, top: BASE_Y - CAP_H * capK, width: COL_W, height: CAP_H * capK, background: '#2B2B29', border: `3px solid ${INK}`, boxSizing: 'border-box'}} />
        {/* inmate column: grey up to the line, amber over it */}
        <div style={{position: 'absolute', left: CX2, top: BASE_Y - Math.min(invH, CAP_H) * showInm, width: COL_W, height: Math.min(invH, CAP_H) * showInm, background: '#8C8B86'}} />
        <div style={{position: 'absolute', left: CX2, top: capY - overH, width: COL_W, height: overH, background: AMBER}} />
        {/* capacity line across both */}
        <div style={{position: 'absolute', left: CX1 - 12, top: capY - 2, width: CX2 + COL_W - CX1 + 24, height: 0, borderTop: `4px dashed ${INK}`, opacity: capK}} />
        {/* labels under each column */}
        <div style={{position: 'absolute', left: CX1 - 8, top: BASE_Y + 14, width: COL_W + 16, ...kick, textAlign: 'center', opacity: capK}}>{T.A_CAP}</div>
        <div style={{position: 'absolute', left: CX2 - 8, top: BASE_Y + 14, width: COL_W + 16, ...kick, textAlign: 'center', opacity: showInm}}>{T.A_INM}</div>
        {/* numbers: capacity beside its column top, inmates riding the top of the growing column */}
        <div style={{position: 'absolute', left: CX1, top: capY + 14, width: COL_W, textAlign: 'center', opacity: capK, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: INK, letterSpacing: -1}}>{fmt(T.CAP)}</div>
        <div style={{position: 'absolute', left: CX2 + COL_W + 22, top: BASE_Y - invH - 6, opacity: showInm}}>
          <Count v={val} size={74} color={INK} blur={speed > 1 ? Math.min(6, speed * 0.04) : 0} />
        </div>
        {/* overflow tag */}
        <div style={{position: 'absolute', left: CX2 + COL_W + 22, top: capY + 22, opacity: over, transform: `translateX(${(1 - over) * 14}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: AMBER}}>+{fmt(T.OVER)}</div>
          <div style={{marginTop: 6, display: 'inline-block', padding: '3px 10px', border: `3px solid ${AMBER}`, background: 'rgba(5,5,5,0.85)', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: AMBER}}>{T.A_OVER}</div>
        </div>
        <div style={{position: 'absolute', left: CX2 + COL_W + 22, top: BASE_Y - 130, width: 296, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: INK, ...rise(ratio)}}>
          {amber(T.A_RATIO[0])} {T.A_RATIO[1]}
        </div>
      </div>
    </>
  );
};

// ---------- beat B: 16 camp icons ----------
const Hut: React.FC<{x: number; y: number; k: number; color: string; fill: string}> = ({x, y, k, color, fill}) => (
  <svg width={56} height={52} viewBox="0 0 56 52" style={{position: 'absolute', left: x, top: y, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
    <path d="M4 24 L28 6 L52 24 L52 48 L4 48 Z" fill={fill} stroke={color} strokeWidth={3.5} strokeLinejoin="round" />
    <rect x="22" y="30" width="12" height="18" fill={color} />
  </svg>
);

const BeatB: React.FC<{t: number}> = ({t}) => {
  const s = t - T.B_FROM;
  const k = life(s, 0, T.B_S, 0.4, 0.35);
  if (k <= 0) return null;
  const cell = 80;
  return (
    <>
      <Head k={k} kicker={T.B_KICK}>
        {'Bekas kem PLKN '}
        {amber('sudah pun')}
        {' jadi penjara.'}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 676, ...kick, color: INK, opacity: prog(s, 0.6, 1.0, ARRIVE)}}>{T.B_ROW1}</div>
        {Array.from({length: 10}, (_, i) => (
          <Hut key={i} x={X0 + i * cell} y={720} k={prog(s, 0.8 + i * 0.12, 1.2 + i * 0.12, ARRIVE)} color={INK} fill="rgba(242,240,232,0.18)" />
        ))}
        <div style={{position: 'absolute', left: X0, top: 818, ...kick, color: AMBER, opacity: prog(s, 2.3, 2.7, ARRIVE)}}>{T.B_ROW2}</div>
        {Array.from({length: 6}, (_, i) => (
          <Hut key={i} x={X0 + i * cell} y={862} k={prog(s, 2.5 + i * 0.12, 2.9 + i * 0.12, ARRIVE)} color={AMBER} fill="rgba(255,176,0,0.2)" />
        ))}
        <div style={{position: 'absolute', left: X0, top: 960, ...kick, fontSize: 24, opacity: prog(s, 3.6, 4.0, ARRIVE)}}>{T.B_SRC}</div>
      </div>
    </>
  );
};

// ---------- beat C: the real photo + the plan ----------
const PHOTO = {x: X0, y: 650, w: 520, h: 346};
const BeatC: React.FC<{t: number}> = ({t}) => {
  const s = t - T.C_FROM;
  const k = life(s, 0, T.C_S, 0.4, 0.35);
  if (k <= 0) return null;
  const push = 1 + 0.05 * prog(s, 0, T.C_S, CAMERA);
  return (
    <>
      <Head k={k} kicker={T.C_KICK}>
        {T.C_LINE_1}
        {amber(T.C_LINE_2)}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: PHOTO.x, top: PHOTO.y, width: PHOTO.w, height: PHOTO.h, overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.6)'}}>
          <Img src={staticFile('radar/plknpenjara/p5.jpg')} style={{width: PHOTO.w * push, height: PHOTO.h * push, objectFit: 'cover', marginLeft: -(PHOTO.w * (push - 1)) / 2, marginTop: -(PHOTO.h * (push - 1)) / 2}} />
        </div>
        <div style={{position: 'absolute', left: PHOTO.x, top: PHOTO.y + PHOTO.h + 10, width: 818, ...kick, fontSize: 28, lineHeight: 1.2}}>
          {T.C_PHOTO}
          <br />
          <span style={{fontSize: 24}}>{T.C_CREDIT}</span>
        </div>
        {T.C_CHIPS.map((c, i) => {
          const v = prog(s, 1.4 + i * 0.9, 1.9 + i * 0.9, ARRIVE);
          return (
            <div key={c} style={{position: 'absolute', left: 660, top: 654 + i * 110, width: 270, padding: '8px 12px', border: `3px solid ${i === 0 ? AMBER : INK}`, background: 'rgba(5,5,5,0.82)', fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.1, color: i === 0 ? AMBER : INK, ...rise(v, 12)}}>{c}</div>
          );
        })}
      </div>
    </>
  );
};

export const Hero: React.FC<{t: number}> = ({t}) => {
  const scrim = life(t, T.A_FROM, T.SUM_FROM, 0.45, 0.5);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: scrim}} />
      <BeatA t={t} />
      <BeatB t={t} />
      <BeatC t={t} />
    </>
  );
};
