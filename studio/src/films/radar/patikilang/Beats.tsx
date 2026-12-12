import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import * as T from './timeline';

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

const Head: React.FC<{k: number; kicker: string; children: React.ReactNode}> = ({k, kicker, children}) => (
  <>
    <div style={{position: 'absolute', left: X0, top: 400, width: 690, ...kick, opacity: k}}>{kicker}</div>
    <div style={{position: 'absolute', left: X0, top: 470, width: 800, ...said, ...rise(k)}}>{children}</div>
  </>
);

// ---------- beat A: crowd of ink figures, 1 figure = 10 orang; 52 step forward in amber ----------
const COLS = 17;
const CELL_W = 50;
const CELL_H = 28;
const GY = 630; // grid top
const FIG_W = 28;
const FIG_H = 24;

const Figure: React.FC<{x: number; y: number; color: string; k: number; step: number}> = ({x, y, color, k, step}) => (
  <g transform={`translate(${x + (CELL_W - FIG_W) / 2} ${y - step * 4})`} opacity={k}>
    <g transform={`translate(${FIG_W / 2} ${FIG_H}) scale(${1 + step * 0.12}) translate(${-FIG_W / 2} ${-FIG_H})`}>
      <circle cx={FIG_W / 2} cy={6} r={5.5} fill="none" stroke={color} strokeWidth={3.8} />
      <path d={`M2 ${FIG_H - 1} Q2 14 ${FIG_W / 2} 14 Q${FIG_W - 2} 14 ${FIG_W - 2} ${FIG_H - 1}`} fill="none" stroke={color} strokeWidth={3.8} strokeLinecap="round" />
    </g>
  </g>
);

const BeatA: React.FC<{t: number}> = ({t}) => {
  const s = t - T.A_FROM;
  const k = life(s, 0, T.A_S, 0.4, 0.35);
  if (k <= 0) return null;
  const held = prog(s, 4.4, 6.0, CAMERA);
  const num = Math.round(T.HELD * prog(s, 4.6, 6.2, CAMERA));
  const ratio = prog(s, 6.3, 6.8, ARRIVE);
  const roll = Math.abs(T.HELD * (prog(s, 4.6, 6.2, CAMERA) - prog(s, 4.59, 6.19, CAMERA))) * 30;
  return (
    <>
      <Head k={k} kicker={T.A_KICK}>
        {T.A_LINE_1}
        {amber(T.A_LINE_2)}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: T.FIGS}, (_, i) => {
            const r = Math.floor(i / COLS);
            const c = i % COLS;
            const a = 0.7 + (c * 0.045 + r * 0.03);
            const kk = prog(s, a, a + 0.3, ARRIVE);
            const isHeld = i < T.HELD_FIGS;
            const st = isHeld ? prog(s, 4.4 + (i % 13) * 0.04, 4.9 + (i % 13) * 0.04, ARRIVE) : 0;
            const faded = isHeld ? 0 : held * 0.62;
            return <Figure key={i} x={X0 + c * CELL_W} y={GY + r * CELL_H} color={st > 0.5 ? AMBER : INK} k={kk * (1 - faded)} step={st} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: X0, top: GY - 58, ...kick, fontSize: 26, opacity: prog(s, 1.8, 2.2, ARRIVE)}}>{T.A_KEY}</div>
        <div style={{position: 'absolute', left: X0, top: 926, display: 'flex', alignItems: 'flex-end', gap: 18, opacity: prog(s, 4.5, 4.9, ARRIVE)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -2, color: AMBER, filter: roll > 1 ? `blur(${Math.min(5, roll * 0.04)}px)` : undefined}}>{num}</div>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, letterSpacing: 2, color: AMBER, paddingBottom: 12}}>{T.A_HELD}</div>
        </div>
        <div style={{position: 'absolute', left: 560, top: 936, width: 380, fontFamily: SANS, fontWeight: 800, fontSize: 30, lineHeight: 1.1, color: INK, ...rise(ratio)}}>{T.A_RATIO}</div>
      </div>
    </>
  );
};

// ---------- beat B: split board PEKERJA / MAJIKAN ----------
const Panel: React.FC<{x: number; head: string; num: string; txt: string; hot: boolean; k: number; note?: string}> = ({x, head, num, txt, hot, k, note}) => {
  const c = hot ? AMBER : INK;
  return (
    <div style={{position: 'absolute', left: x, top: 690, width: 380, height: 340, border: `3px solid ${c}`, background: 'rgba(5,5,5,0.7)', boxSizing: 'border-box', padding: '16px 20px', ...rise(k, 16)}}>
      <div style={{...kick, color: c, fontSize: 26, letterSpacing: 3}}>{head}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 1, color: c, letterSpacing: -2, marginTop: 6}}>{num}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: INK}}>{txt}</div>
      {note ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.2, color: LBL, marginTop: 10}}>{note}</div> : null}
    </div>
  );
};

const BeatB: React.FC<{t: number}> = ({t}) => {
  const s = t - T.B_FROM;
  const k = life(s, 0, T.B_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <Head k={k} kicker={T.B_KICK}>
        {T.B_LINE_1}
        {amber(T.B_LINE_2)}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <Panel x={X0} head={T.B_L_HEAD} num={T.B_L_NUM} txt={T.B_L_TXT} hot={false} k={prog(s, 0.8, 1.3, ARRIVE)} />
        <div style={{position: 'absolute', left: X0 + 380, top: 700, width: 20, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, color: LBL, opacity: prog(s, 1.4, 1.8, ARRIVE)}} />
        <Panel x={X0 + 400} head={T.B_R_HEAD} num={T.B_R_NUM} txt={T.B_R_TXT} hot k={prog(s, 1.9, 2.4, ARRIVE)} note={T.B_R_NOTE} />
      </div>
    </>
  );
};

// ---------- beat C: the raid photo (backs only) + Klang numbers ----------
const PH = {x: X0, y: 640, w: 310, h: 420};
const BeatC: React.FC<{t: number}> = ({t}) => {
  const s = t - T.C_FROM;
  const k = life(s, 0, T.C_S, 0.4, 0.35);
  if (k <= 0) return null;
  const push = 1 + 0.06 * prog(s, 0, T.C_S, CAMERA);
  return (
    <>
      <Head k={k} kicker={T.C_KICK}>
        {T.C_LINE_1}
        {amber(T.C_LINE_2)}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.6)'}}>
          <Img src={staticFile('radar/patikilang/raid.jpg')} style={{width: PH.w * push, height: PH.h * push, objectFit: 'cover', marginLeft: -(PH.w * (push - 1)) / 2, marginTop: -(PH.h * (push - 1)) / 2}} />
        </div>
        <div style={{position: 'absolute', left: PH.x, top: PH.y + PH.h + 8, width: PH.w + 40, ...kick, fontSize: 22, lineHeight: 1.15}}>{T.C_CREDIT}</div>
        {T.C_CHIPS.map((c, i) => {
          const v = prog(s, 1.2 + i * 0.5, 1.6 + i * 0.5, ARRIVE);
          return (
            <div key={c} style={{position: 'absolute', left: 450, top: 640 + i * 78, padding: '6px 14px', border: `3px solid ${INK}`, background: 'rgba(5,5,5,0.82)', fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: INK, ...rise(v, 12)}}>{c}</div>
          );
        })}
        <div style={{position: 'absolute', left: 450, top: 640 + 3 * 78 + 2, width: 470, fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.15, color: INK, ...rise(prog(s, 3.4, 3.9, ARRIVE))}}>{T.C_JTKSM}</div>
        <div style={{position: 'absolute', left: 450, top: PH.y + PH.h - 56, width: 470, ...kick, fontSize: 22, lineHeight: 1.15, ...rise(prog(s, 0.6, 1.0, ARRIVE))}}>{T.C_CAPTION}</div>
      </div>
    </>
  );
};

export const Hero: React.FC<{t: number}> = ({t}) => {
  const scrim = life(t, T.A_FROM, T.SUM_FROM, 0.45, 0.5);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.76)', opacity: scrim}} />
      <BeatA t={t} />
      <BeatB t={t} />
      <BeatC t={t} />
    </>
  );
};
