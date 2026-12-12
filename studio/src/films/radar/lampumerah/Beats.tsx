// On-screen layers for RADAR Lampu merah (21 Nov 2026), v2 after the Fable stills review. One column = one junction: the light the
// police say the offender ran (red, never stated as fact), the victim line, the section. A location strip above the columns carries the
// two places and the "kurang 10 jam" link. Strings trace to research/radar_lampumerah_facts.md. No impact frame, names, plates, dashcam.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

export {life, wordsOf};
const DIM = '#4A4944';
const RED = '#FF4A44';
const GREEN = '#2BC15E';
const SOFT = '#D6D4CB'; // small attributed lines: brighter than LBL for contrast
const COL_W = 390;
const GAP = 38;
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.08, letterSpacing: -0.5, color: INK};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.4, lineHeight: 1.25, color: SOFT};
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

export const ASK = 'Berapa patut hukuman bagi pemandu yang langgar lampu merah sampai orang mati?'; // user's line, word for word (21 Nov)
// AGC (lom.agc.gov.my) unreachable: headings from the 2013 reprint of Act 333 (mot.gov.my), no penalty figure.
export const PREMISE = ['Seksyen 41(1): memandu melulu atau berbahaya sehingga menyebabkan kematian (kes Jelatek).', 'Seksyen 43: memandu cuai (kes Kampar).'];
export const PREMISE_SRC = 'AKTA 333, CETAKAN SEMULA 2013 (MOT.GOV.MY)';
export const UNKNOWN = 'Belum diketahui sama ada pemandu akan didakwa.';
export const LAMP_CAP = 'Dipercayai langgar lampu merah, kata polis';

type Col = {x: number; place: string; when: string; line: [string, string]; sec: string; foot: string; victimGreen?: string};
export const COLS: [Col, Col] = [
  {x: X0, place: 'Kampar, Perak', when: 'JUMAAT 20 NOV, 3.45 PTG', line: ['Pelajar 19 tahun', 'cedera, patah kaki'], sec: 'Disiasat: seksyen 43', foot: 'Pemandu, 48 tahun, ditahan, kata polis Kampar.'},
  {x: X0 + COL_W + GAP, place: 'Jalan Jelatek, KL', when: 'SABTU 21 NOV, ~1 PAGI', line: ['Penunggang 43 tahun', 'meninggal dunia'], sec: 'Disiasat: seksyen 41(1)', foot: 'Pemandu, 32 tahun, warga Libya, ditahan, kata polis KL.', victimGreen: 'Hijau bagi penunggang'},
];
export const COL_A = 10.8; // each column gets its own read at about 3 w/s (small mono labels included)
export const COL_B = 11.6;
const OFF_B = 0.3 + COL_A;
export const HERO_S = Math.round((OFF_B + COL_B) * 20) / 20;

const Head: React.FC<{on: number}> = ({on}) => (
  <div style={{width: 84, height: 198, borderRadius: 20, background: '#121212', border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly'}}>
    {['red', 'amber', 'green'].map((id) => {
      const lit = id === 'red';
      return <div key={id} style={{width: 46, height: 46, borderRadius: 23, background: lit ? RED : '#262626', opacity: lit ? 0.25 + 0.75 * on : 1, boxShadow: lit ? `0 0 ${46 * on}px ${RED}` : 'none'}} />;
    })}
  </div>
);

const Column: React.FC<{c: Col; T: number; len: number}> = ({c, T, len}) => {
  const k = life(T, 0, len, 0.35, 0.3);
  const v = (a: number) => life(T, a, 99, 0.35, 0.01);
  return (
    <div style={{position: 'absolute', left: c.x, top: 0, width: COL_W, opacity: k}}>
      <div style={{position: 'absolute', left: 0, top: 580}}>
        <Head on={prog(T, 0.3, 0.6, ARRIVE)} />
      </div>
      <div style={{position: 'absolute', left: 106, top: 580, width: COL_W - 106, ...small, color: RED, fontWeight: 800, ...rise(v(0.4), 8)}}>DIPERCAYAI LANGGAR<br />LAMPU MERAH,<br />KATA POLIS</div>
      {c.victimGreen ? (
        <div style={{position: 'absolute', left: 106, top: 706, width: COL_W - 106, display: 'flex', alignItems: 'center', gap: 10, ...small, color: GREEN, ...rise(v(5.6), 8)}}>
          <div style={{width: 20, height: 20, borderRadius: 10, background: GREEN, flex: 'none'}} />
          {c.victimGreen.toUpperCase()}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 792, width: COL_W, ...small, color: AMBER, ...rise(v(2.3), 8)}}>{c.when}</div>
      <div style={{position: 'absolute', left: 0, top: 826, width: COL_W, ...said, ...rise(v(3.8))}}>
        {c.line[0]}
        <br />
        {c.line[1]}
      </div>
      <div style={{position: 'absolute', left: 0, top: 930, ...rise(v(7.0)), border: `3px solid ${AMBER}`, padding: '5px 14px', fontFamily: SANS, fontWeight: 800, fontSize: 31, letterSpacing: -0.4, color: INK}}>{c.sec}</div>
      <div style={{position: 'absolute', left: 0, top: 1008, width: COL_W, ...small, ...rise(v(8.0), 6)}}>{c.foot}</div>
    </div>
  );
};

/** Two places and the link carrying the gap, above the columns. */
const Strip: React.FC<{T: number; len: number}> = ({T, len}) => {
  const k = life(T, 0, len, 0.4, 0.3);
  const cx = [X0 + COL_W / 2, X0 + COL_W + GAP + COL_W / 2];
  const draw = prog(T, 0.3, 1.2, ARRIVE);
  const lab = prog(T, 0.9, 1.3, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {COLS.map((c, i) => (
        <div key={c.place} style={{position: 'absolute', left: cx[i] - 190, width: 380, top: 450, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 0.5, color: INK}}>{c.place}</div>
      ))}
      <div style={{position: 'absolute', left: cx[0], width: cx[1] - cx[0], top: 510, height: 6, background: DIM}} />
      <div style={{position: 'absolute', left: cx[0], width: (cx[1] - cx[0]) * draw, top: 510, height: 6, background: AMBER}} />
      {cx.map((x) => (
        <div key={x} style={{position: 'absolute', left: x - 15, top: 498, width: 30, height: 30, borderRadius: 15, background: AMBER, border: '4px solid #050505', boxSizing: 'border-box', boxShadow: `0 0 0 3px ${AMBER}`}} />
      ))}
      <div style={{position: 'absolute', left: (cx[0] + cx[1]) / 2 - 130, width: 260, top: 536, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1, background: AMBER, color: '#050505', padding: '2px 0', ...rise(lab, 8)}}>KURANG 10 JAM</div>
      <div style={{position: 'absolute', left: X0 + COL_W + GAP / 2 - 1, top: 580, width: 2, height: 510, background: DIM}} />
    </div>
  );
};

export const HeroBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HERO_S, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Strip T={T} len={HERO_S} />
      <Column c={COLS[0]} T={T - 0.3} len={HERO_S} />
      <Column c={COLS[1]} T={T - OFF_B} len={HERO_S} />
    </div>
  );
};
