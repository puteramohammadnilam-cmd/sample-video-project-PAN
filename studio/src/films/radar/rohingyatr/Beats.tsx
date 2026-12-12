// Beats of RADAR 10,000 Rohingya ke Turkiye (20 Nov 2026): the real Bernama statement page, the IGP's old numbers, the departure
// board (hero, split-flap), and the 10,000 against the UNHCR register. Strings and seconds live in timeline.ts.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {LL, gcPoint} from '../fxBold';
import {FlapT, flapDone} from './Flap';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';
import * as T from './timeline';

export const KL: LL = [3.9, 102.3];
export const ANKARA: LL = [39.4, 33.8];
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const chip: React.CSSProperties = {position: 'absolute', padding: '3px 12px', background: 'rgba(5,5,5,0.85)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, whiteSpace: 'nowrap'};
const withCommas = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** Dim the map under a data beat (about 0.8, the map still shows through). */
export const Scrim: React.FC<{k: number}> = ({k}) =>
  k <= 0 ? null : <div style={{position: 'absolute', left: 0, top: 380, width: 1080, height: 700, background: `linear-gradient(to bottom, rgba(5,5,5,0), rgba(5,5,5,${0.8 * k}) 130px, rgba(5,5,5,${0.8 * k}) 600px, rgba(5,5,5,0))`}} />;

// ---------- the dashed line, Malaysia to Turkiye: nothing has started, so no arc and no plane ----------
export const Route: React.FC<{proj: Proj; t: number}> = ({proj, t}) => {
  const draw = prog(t, T.LINE_AT[0], T.LINE_AT[1], ARRIVE);
  const k = 1 - prog(t, T.S_FROM - 0.2, T.S_FROM + 0.3, LEAVE);
  if (draw <= 0 || k <= 0) return null;
  const a = 0.1;
  const b = 0.86;
  const n = Math.max(2, Math.round(60 * draw));
  const pts = Array.from({length: n + 1}, (_, i) => {
    const [la, lo] = gcPoint(KL, ANKARA, a + (b - a) * (i / n) * draw);
    return proj(la, lo, 0);
  });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const [ml, mo] = gcPoint(KL, ANKARA, 0.5);
  const mid = proj(ml, mo, 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={d} stroke="rgba(5,5,5,0.85)" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d={d} stroke={AMBER} strokeWidth={5} fill="none" strokeDasharray="4 16" strokeLinecap="round" />
      </svg>
      {draw > 0.6 ? (
        <div style={{...chip, left: mid.x, top: mid.y - 16, transform: 'translateX(-50%)', color: AMBER, fontSize: 26, fontWeight: 800}}>BELUM BERMULA</div>
      ) : null}
    </div>
  );
};

// ---------- beat 1: Zahid's statement, the real Bernama page ----------
const FR = {x: X0, y: 668, w: 856, h: 372}; // paper frame: the page pushes in, never sits still
const IMG = {w: 1040, h: 800};
export const Statement: React.FC<{t: number}> = ({t}) => {
  const s = t - T.S_FROM;
  const k = life(t, T.S_FROM, T.I_FROM, 0.4, 0.35);
  if (k <= 0) return null;
  const push = prog(s, 0.5, T.S_S - 0.6, CAMERA);
  const sc = FR.w / IMG.w; // fit to the frame width: a push-in would cut the lines at the edge
  const ty = -push * 330 * sc;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: 428, width: 196, height: 196, overflow: 'hidden', border: '3px solid #3A3A38', opacity: prog(s, 0.2, 0.6, ARRIVE)}}>
        <Img src={staticFile('radar/rohingyatr/zahid_face.jpg')} style={{width: 196, height: 196, objectFit: 'cover'}} />
      </div>
      <div style={{...chip, left: X0, top: 628, background: 'none', paddingLeft: 0, fontSize: 22, opacity: prog(s, 0.2, 0.6, ARRIVE)}}>{T.S_PHOTO_CREDIT}</div>
      <div style={{position: 'absolute', left: X0 + 224, top: 424, width: 628}}>
        <div style={{...kick, fontSize: 22, whiteSpace: 'nowrap', opacity: prog(s, 0.25, 0.6, ARRIVE)}}>{T.S_KICK}</div>
        <div style={{...said(44), marginTop: 6, ...rise(prog(s, 0.5, 0.9, ARRIVE))}}>
          Kabinet setuju, <span style={{color: AMBER}}>kata Zahid.</span>
        </div>
        <div style={{...said(44), marginTop: 4, whiteSpace: 'nowrap', ...rise(prog(s, 1.3, 1.7, ARRIVE))}}>Latihan TVET 3 hingga 6 bulan.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, lineHeight: 1.15, color: LBL, marginTop: 10, opacity: prog(s, 2.0, 2.4, ARRIVE)}}>{T.S_ROLE}</div>
      </div>
      <div style={{position: 'absolute', left: FR.x, top: FR.y, width: FR.w, height: FR.h, overflow: 'hidden', background: '#fff', border: '3px solid #3A3A38', boxShadow: '0 24px 60px rgba(0,0,0,0.65)', opacity: prog(s, 0.3, 0.8, ARRIVE)}}>
        <Img src={staticFile('radar/rohingyatr/bernama_20nov.png')} style={{position: 'absolute', left: 0, top: 0, width: IMG.w, height: IMG.h, transformOrigin: '0 0', transform: `translate(0px, ${ty}px) scale(${sc})`}} />
      </div>
      <div style={{...chip, left: FR.x, top: FR.y + FR.h + 10, background: 'none', paddingLeft: 0, opacity: prog(s, 0.4, 0.8, ARRIVE)}}>{T.S_CAP}</div>
    </div>
  );
};

// ---------- beat 2: what the IGP said on 15 Jun ----------
export const Igp: React.FC<{t: number}> = ({t}) => {
  const s = t - T.I_FROM;
  const k = life(t, T.I_FROM, T.B_FROM, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: 470, width: 860}}>
        <div style={{...kick, opacity: prog(s, 0.2, 0.55, ARRIVE)}}>{T.I_KICK}</div>
        <div style={{...chip, position: 'relative', display: 'inline-block', marginTop: 14, background: 'rgba(5,5,5,0.85)', opacity: prog(s, 0.4, 0.75, ARRIVE)}}>{T.I_TAG}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER, whiteSpace: 'nowrap', marginTop: 10, ...rise(prog(s, 0.7, 1.15, ARRIVE), 16)}}>{T.I_BIG}</div>
        <div style={{...said(50), marginTop: 12, ...rise(prog(s, 1.2, 1.6, ARRIVE))}}>{T.I_SUB}</div>
        <div style={{...said(56), marginTop: 50, ...rise(prog(s, 3.0, 3.4, ARRIVE))}}>
          Kini <span style={{color: AMBER}}>terhenti</span> atau sangat perlahan.
        </div>
      </div>
    </div>
  );
};

// ---------- beat 3: the departure board (hero) ----------
export const ROW_AT = 0.45; // first row starts, seconds after the beat
export const ROW_STEP = 0.7;
const CELL = {w: 34, h: 62, gap: 3};
const ROW_Y = 520;
const ROW_PITCH = 84;
export const Board: React.FC<{t: number}> = ({t}) => {
  const s = t - T.B_FROM;
  const k = life(t, T.B_FROM, T.H_FROM, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0 - 16, top: 430, ...kick, background: 'rgba(5,5,5,0.85)', padding: '2px 16px', opacity: prog(s, 0.15, 0.5, ARRIVE)}}>{T.B_KICK}</div>
      <div style={{position: 'absolute', left: X0 - 28, top: ROW_Y - 16, width: 24 * (CELL.w + CELL.gap) + 24, height: T.B_ROWS.length * ROW_PITCH + 16, background: '#0c0b09', border: '3px solid #3A3A38', opacity: prog(s, 0.1, 0.5, ARRIVE)}} />
      {T.B_ROWS.map((r, i) => (
        <div key={r.text} style={{position: 'absolute', left: X0 - 16, top: ROW_Y + i * ROW_PITCH}}>
          {s >= ROW_AT + i * ROW_STEP - 0.05 ? <FlapT text={r.text} t={s} at={ROW_AT + i * ROW_STEP} w={CELL.w} h={CELL.h} gap={CELL.gap} color={r.hot ? '#050505' : INK} bg={r.hot ? AMBER : '#23211d'} seam={r.hot ? '#C98A00' : '#050505'} /> : null}
        </div>
      ))}
    </div>
  );
};
/** Seconds (story time) at which each row starts flipping, for the sound cues. */
export const rowStarts = (): number[] => T.B_ROWS.map((_, i) => T.B_FROM + ROW_AT + i * ROW_STEP);
export const boardDone = (): number => flapDone(T.B_ROWS[T.B_ROWS.length - 1].text, ROW_AT + (T.B_ROWS.length - 1) * ROW_STEP);

// ---------- beat 4: 10,000 of the register, 1 square = 1,000 ----------
const COLS = 25;
const SQ = 28;
const PITCH = 34;
export const Share: React.FC<{t: number}> = ({t}) => {
  const s = t - T.H_FROM;
  const k = life(t, T.H_FROM, T.SUM_FROM, 0.4, 0.35);
  if (k <= 0) return null;
  const total = Math.ceil(T.REGISTER / 1000); // 220 squares, the last one 47% full
  const lit = Math.min(10, Math.floor(prog(s, 1.6, 3.0, CAMERA) * 10.99));
  const appear = prog(s, 0.3, 1.5, CAMERA);
  const shown = Math.round(total * appear);
  const num = Math.round(10000 * Math.min(1, Math.max(0, lit / 10)));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: 440, width: 860}}>
        <div style={{...kick, opacity: prog(s, 0.1, 0.45, ARRIVE)}}>{lit > 0 ? `${withCommas(num)} ` : ''}PELARIAN ROHINGYA</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 1, letterSpacing: -4, color: AMBER, marginTop: 6, ...rise(prog(s, 1.0, 1.4, ARRIVE), 16)}}>{T.H_BIG}</div>
        <div style={{...said(40), marginTop: 6, ...rise(prog(s, 1.5, 1.9, ARRIVE))}}>{T.H_LINE}</div>
      </div>
      <svg width={COLS * PITCH} height={10 * PITCH} style={{position: 'absolute', left: X0, top: 722}}>
        {Array.from({length: total}, (_, i) => {
          if (i >= shown) return null;
          const on = i < lit;
          const w = i === total - 1 ? SQ * ((T.REGISTER % 1000) / 1000) : SQ;
          return <rect key={i} x={(i % COLS) * PITCH} y={Math.floor(i / COLS) * PITCH} width={w} height={SQ} fill={on ? AMBER : '#5A5852'} />;
        })}
      </svg>
      <div style={{...chip, left: X0 - 16, top: 722 + 10 * PITCH + 10, color: INK, opacity: prog(s, 0.5, 0.9, ARRIVE)}}>{T.H_LEG}</div>
    </div>
  );
};
