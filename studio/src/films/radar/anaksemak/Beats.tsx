// On-screen layers for RADAR Anak / eDKK (21 Nov 2026): applicant card through the eDKK gate, three rows, the 10,452 figure with
// three states (seals), and the parent tip. Faceless cards, no names. Strings in timeline.ts.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {emblem} from '../emblems';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life} from '../sbpkk/Beats';
import * as T from './timeline';

const DIM = '#4A4944';
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const ez = (t: number, a: number, b: number) => prog(t, a, b, CAMERA);

/** Faceless applicant card: head and shoulders, name bars, no photo. */
const Card: React.FC<{x: number; y: number; w?: number; border: string; tag?: string; fill?: number}> = ({x, y, w = 250, border, tag, fill = 1}) => {
  const h = w * 0.9;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#15140F', border: `4px solid ${border}`, boxSizing: 'border-box', opacity: fill}}>
      <div style={{position: 'absolute', left: w * 0.1, top: h * 0.14, width: w * 0.26, height: w * 0.26, borderRadius: '50%', background: DIM}} />
      <div style={{position: 'absolute', left: w * 0.04, top: h * 0.5, width: w * 0.38, height: h * 0.3, borderRadius: '50% 50% 0 0', background: DIM}} />
      <div style={{position: 'absolute', left: w * 0.5, top: h * 0.2, width: w * 0.38, height: 10, background: DIM}} />
      <div style={{position: 'absolute', left: w * 0.5, top: h * 0.36, width: w * 0.28, height: 10, background: DIM}} />
      {tag ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, lineHeight: 1.05, letterSpacing: 0, color: LBL}}>{tag}</div> : null}
    </div>
  );
};

/** Gate: two pillars and a lintel with the register name. */
const Gate: React.FC<{x: number; y: number; h: number; small?: boolean; glow?: number}> = ({x, y, h, small, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: small ? 70 : 150, height: h}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 12, height: h, background: AMBER, boxShadow: `0 0 ${24 * glow}px ${AMBER}`}} />
    <div style={{position: 'absolute', right: 0, top: 0, width: 12, height: h, background: AMBER, boxShadow: `0 0 ${24 * glow}px ${AMBER}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 12, background: AMBER}} />
    {small ? null : <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 1, color: AMBER}}>{T.GATE}</div>}
  </div>
);

export const BeatA: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const GX = 465;
  const cx = 112 + (GX + 75 - 130 - 112) * ez(s, 0.6, 1.8) + 250 * ez(s, 2.0, 3.4); // card walks to the gate, through it, stops past it
  const mid = Math.abs(cx + 130 - (GX + 75)) < 130 ? 1 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Gate x={GX} y={460} h={220} glow={mid} />
      <div style={{position: 'absolute', left: GX - 110, width: 370, top: 712, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, lineHeight: 1.1, letterSpacing: 0, color: LBL, opacity: life(s, 0.4, 99, 0.4, 0.01)}}>{T.GATE_SUB}</div>
      <Card x={cx} y={460} w={260} border={mid ? AMBER : INK} tag={T.CARD_TAG} />
      <div style={{position: 'absolute', left: X0, top: 810, width: 790, ...kick, ...rise(life(s, 0.9, 99, 0.4, 0.01))}}>{T.A_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 885, width: 790, ...said, fontSize: 44, ...rise(life(s, 1.0, 99, 0.4, 0.01))}}>{T.A_LINE_1}</div>
      <div style={{position: 'absolute', left: X0, top: 1000, width: 800, ...said, fontSize: 40, ...rise(life(s, 4.2, 99, 0.4, 0.01))}}>{amber(T.A_LINE_2)}</div>
      <div style={{position: 'absolute', left: X0, top: 1070, width: 860, ...kick, opacity: life(s, 4.2, 99, 0.4, 0.01)}}>{T.A_SRC}</div>
    </div>
  );
};

export const BeatB: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const rowAt = [0.3, 3.4, 6.5];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, ...kick}}>{T.B_KICK}</div>
      {T.B_ROWS.map((r, i) => {
        const v = life(s, rowAt[i], 99, 0.4, 0.01);
        const y = 460 + i * 230;
        const pass = ez(s, rowAt[i] + 0.2, rowAt[i] + 1.0);
        const hit = r.tone === 'amber';
        return (
          <div key={r.head} style={{position: 'absolute', left: X0, top: y, width: 790, height: 210, borderTop: `2px solid ${DIM}`, ...rise(v)}}>
            <Card x={-50 + 50 * pass} y={30} w={130} border={hit && pass > 0.9 ? AMBER : INK} fill={hit ? 1 : 1 - 0.55 * pass} />
            <Gate x={150} y={22} h={150} small />
            <div style={{position: 'absolute', left: 250, top: 20, width: 540}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: hit ? AMBER : LBL}}>{r.head}</div>
              <div style={{...said, fontSize: 40, marginTop: 6}}>{r.text}</div>
              <div style={{display: 'inline-block', marginTop: 10, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, padding: '2px 10px', background: hit ? AMBER : 'transparent', color: hit ? '#050505' : LBL, border: `2px solid ${hit ? AMBER : DIM}`}}>{r.tag}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 460 + 2 * 230, width: 790, borderTop: `2px solid ${DIM}`, paddingTop: 14, ...rise(life(s, rowAt[2], 99, 0.4, 0.01))}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: LBL}}>{T.B_NOTE_HEAD}</div>
        <div style={{...said, fontSize: 40, marginTop: 6}}>{amber(T.B_NOTE)}</div>
      </div>
    </div>
  );
};

export const BeatC: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const n = Math.round(T.C_NUM * ez(s, 0.3, 1.5)); // lands at 1.5 s, holds to the end of the beat
  const max = T.C_STATES[0].n;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, width: 700, whiteSpace: 'pre-line', ...kick}}>{T.C_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 480, fontFamily: SANS, fontWeight: 800, fontSize: 160, letterSpacing: -4, color: AMBER, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>{n.toLocaleString('en-US')}</div>
      <div style={{position: 'absolute', left: X0, top: 665, width: 790, ...said, fontSize: 36, ...rise(life(s, 1.6, 99, 0.4, 0.01))}}>{T.C_NOTE}</div>
      {T.C_STATES.map((st, i) => {
        const v = life(s, 2.8 + i * 0.5, 99, 0.4, 0.01);
        const e = emblem(st.place);
        const w = 560 * (st.n / max) * ez(s, 2.8 + i * 0.5, 3.6 + i * 0.5);
        const y = 800 + i * 105;
        return (
          <div key={st.place} style={{position: 'absolute', left: X0, top: y, width: 790, height: 100, opacity: v}}>
            <Img src={staticFile(`shared/assets/${e.file}`)} style={{position: 'absolute', left: 0, top: 6, width: 76, height: 88, objectFit: 'contain'}} />
            <div style={{position: 'absolute', left: 100, top: 0, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK}}>{st.label}</div>
            <div style={{position: 'absolute', left: 100, top: 52, width: Math.max(w, 1), height: 30, background: i === 0 ? AMBER : '#B5B4AD'}} />
            <div style={{position: 'absolute', left: 100 + Math.max(w, 1) + 14, top: 46, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: INK, fontVariantNumeric: 'tabular-nums'}}>{st.n.toLocaleString('en-US')}</div>
          </div>
        );
      })}
    </div>
  );
};

export const BeatD: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, width: 790, ...kick, ...rise(life(s, 0.1, 99, 0.4, 0.01))}}>{T.D1_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 490, width: 790, ...said, fontSize: 48, ...rise(life(s, 0.4, 99, 0.4, 0.01))}}>{T.D1_LINE}</div>
      <div style={{position: 'absolute', left: X0, top: 760, width: 790, ...kick, ...rise(life(s, 4.4, 99, 0.4, 0.01))}}>{T.D_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 810, width: 790, ...said, fontSize: 54, ...rise(life(s, 4.6, 99, 0.4, 0.01))}}>{amber(T.D_LINE)}</div>
    </div>
  );
};
