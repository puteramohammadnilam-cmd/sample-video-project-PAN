import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import * as T from './timeline';

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
export const X0 = 112;
export const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

/** kicker + one said line, y 412 */
const Say: React.FC<{k: number; kicker: string; line: [string, string]}> = ({k, kicker, line}) => (
  <>
    <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>{kicker}</div>
    <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(k)}}>
      {line[0]}
      {amber(line[1])}
    </div>
  </>
);

// ---------- real circular page, pushed in inside a fixed paper frame ----------
const FR = {x: X0, y: 650, w: W0, h: 330};
const PW = 1310; // page image size
type Rect = [number, number, number, number]; // x0 x1 y0 y1 in page pixels
const Doc: React.FC<{src: string; t: number; len: number; from: [number, number, number]; to: [number, number, number]; marks: Rect[]; markAt: number}> = ({src, t, len, from, to, marks, markAt}) => {
  const p = prog(t, 0.2, len - 0.4, ARRIVE);
  const s = from[0] + (to[0] - from[0]) * p;
  const fx = from[1] + (to[1] - from[1]) * p;
  const fy = from[2] + (to[2] - from[2]) * p;
  const m = prog(t, markAt, markAt + 0.8, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: FR.x, top: FR.y, width: FR.w, height: FR.h, overflow: 'hidden', borderRadius: 6, background: '#F3F6D8', boxShadow: '0 14px 34px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: FR.w / 2 - fx * s, top: FR.h / 2 - fy * s, width: PW * s, height: 1853 * s}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', display: 'block'}} />
          {marks.map(([x0, x1, y0, y1], i) => (
            <div key={i} style={{position: 'absolute', left: `${(x0 / PW) * 100}%`, width: `${((x1 - x0) / PW) * 100 * m}%`, top: `${(y0 / 1853) * 100}%`, height: `${((y1 - y0) / 1853) * 100}%`, background: 'rgba(255,176,0,0.38)', borderBottom: `4px solid ${AMBER}`}} />
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: FR.y + FR.h + 14, width: W0, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0, lineHeight: 1.25, color: LBL}}>{T.DOC_CHIP}</div>
    </>
  );
};

const BeatA: React.FC<{t: number}> = ({t}) => {
  const k = life(t, 0.05, T.A_S, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Say k={life(t, 0.1, T.A_S, 0.35, 0.28)} kicker={T.A_KICK} line={T.A_LINE as [string, string]} />
      <Doc src="radar/gred/p1.jpg" t={t} len={T.A_S} from={[0.5, 655, 1230]} to={[0.8, 655, 1445]} markAt={1.4} marks={[[1026, 1160, 1426, 1466], [158, 975, 1466, 1506]]} />
    </div>
  );
};

// ---------- beat B: three lanes ----------
const LANE_Y = 700;
const LANE_H = 104;
const LANE_GAP = 20;
const BeatB: React.FC<{t: number}> = ({t}) => {
  const k = life(t, 0.05, T.B_S, 0.4, 0.3);
  if (k <= 0) return null;
  const hdr = prog(t, 0.6, 1.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Say k={life(t, 0.1, T.B_S, 0.35, 0.28)} kicker={T.B_KICK} line={T.B_LINE as [string, string]} />
      <div style={{position: 'absolute', left: 590, top: 640, width: 340, display: 'flex', ...rise(hdr, 8)}}>
        {T.B_COLS.map((c, i) => (
          <div key={c} style={{width: 170, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0, lineHeight: 1.2, color: LBL, textAlign: 'center', paddingTop: i ? 0 : 0}}>{c}</div>
        ))}
      </div>
      {T.LANES.map((l, i) => {
        const a = 1.4 + i * 1.7;
        const on = prog(t, a, a + 0.5, ARRIVE);
        const arrow = prog(t, a + 0.35, a + 1.1, ARRIVE);
        const gates = prog(t, a + 0.9, a + 1.5, ARRIVE);
        const y = LANE_Y + i * (LANE_H + LANE_GAP);
        return (
          <div key={l.from} style={{position: 'absolute', left: X0, top: y, width: W0, height: LANE_H, opacity: on, transform: `translateY(${(1 - on) * 12}px)`, borderTop: `2px solid ${LBL}`}}>
            <div style={{position: 'absolute', left: 0, top: 18, padding: '6px 12px', background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1}}>{l.from}</div>
            <div style={{position: 'absolute', left: 196, top: 49, width: 64 * arrow, height: 5, background: AMBER}} />
            <div style={{position: 'absolute', left: 256, top: 36, width: 0, height: 0, borderTop: '14px solid transparent', borderBottom: '14px solid transparent', borderLeft: `20px solid ${AMBER}`, opacity: arrow}} />
            <div style={{position: 'absolute', left: 292, top: 18, padding: '6px 12px', background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1, opacity: arrow}}>{l.to}</div>
            {l.gate.map((g, j) => (
              <div key={j} style={{position: 'absolute', left: 478 + j * 170, width: 170, top: 6, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1, color: j ? INK : AMBER, opacity: gates}}>{g}</div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

// ---------- beat C: four ticks ----------
const Check: React.FC<{k: number}> = ({k}) => (
  <svg width={46} height={46} viewBox="0 0 46 46">
    <rect x={2} y={2} width={42} height={42} rx={8} fill="none" stroke={LBL} strokeWidth={3} />
    <path d="M10 24 L20 34 L37 12" fill="none" stroke={AMBER} strokeWidth={6} strokeLinecap="square" pathLength={1} strokeDasharray={`${k} 1`} />
  </svg>
);
const BeatC: React.FC<{t: number}> = ({t}) => {
  const k = life(t, 0.05, T.C_S, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Say k={life(t, 0.1, T.C_S, 0.35, 0.28)} kicker={T.C_KICK} line={T.C_LINE as [string, string]} />
      {T.TICKS.map((r, i) => {
        const a = 1.6 + i * 1.3;
        const on = prog(t, a, a + 0.5, ARRIVE);
        const tick = prog(t, a + 0.5, a + 1.0, ARRIVE);
        return (
          <div key={r.text} style={{position: 'absolute', left: X0, top: 660 + i * 100, width: W0, height: 84, borderTop: `2px solid ${LBL}`, paddingTop: 12, ...rise(on, 10)}}>
            <div style={{position: 'absolute', left: 0, top: 18}}>
              <Check k={tick} />
            </div>
            <div style={{position: 'absolute', left: 72, top: 10, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.1, color: INK}}>{r.text}</div>
            {r.sub ? <div style={{position: 'absolute', left: 72, top: 50, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0, color: LBL}}>{r.sub}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

export const Hero: React.FC<{t: number}> = ({t}) => {
  const T0 = t - T.HERO_FROM;
  const k = life(T0, 0, T.HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <BeatA t={T0} />
      <BeatB t={T0 - T.A_S} />
      <BeatC t={T0 - T.A_S - T.B_S} />
    </>
  );
};

