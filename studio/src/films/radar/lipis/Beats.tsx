import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {FollowPill} from '../../../components/silent/Follow';

// RADAR Kuala Lipis (28 Nov 2026): fire at Perumahan Kilang Sawit Kechau 6 + car into a ravine, Jalan Utama Kampung Berchang.
// Facts: research/radar_lipis_facts.md (both Sinar Harian, both JBPM Pahang statements). Plan + advisor: research/plan_lipis*.md.
// Hero, NEW family "dispatch log": a Bomba log sheet (real Bomba Pahang photo on top, timed rows typing in under it),
// plus a house tally strip for the fire.

/** Approximate places (OSM via Photon). Kechau 6 housing spot is NOT confirmed: area pin only. */
export const BERCHANG: [number, number] = [4.21603, 101.95772]; // SK Berchang
export const KECHAU6: [number, number] = [4.2353, 101.9904]; // Padang Tengku (Ladang FELDA Kechau 06 postal area), tentative
export const BBP_LIPIS: [number, number] = [4.17854, 102.04622];

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 820;
const PHOTO_H = 300;
const LEAD = 1.2; // photo first, rows after

export type LogRow = {time: string; text: string};

/** Row start times at reading speed, after the photo lead. */
export const rowTimes = (rows: LogRow[]) => {
  let at = LEAD;
  return rows.map((r) => {
    const a = at;
    at += readS(wordsOf(r.text)) + 0.15;
    return a;
  });
};
export const logS = (rows: LogRow[]) => {
  const ts = rowTimes(rows);
  return Math.round((ts[ts.length - 1] + readS(wordsOf(rows[rows.length - 1].text)) + 1.4) * 10) / 10;
};

export const LogSheet: React.FC<{T: number; kick: string; photo: string; credit: string; pos?: string; rows: LogRow[]; note?: string; slideAt?: number}> = ({T, kick, photo, credit, pos = '50% 50%', rows, note, slideAt}) => {
  const dur = logS(rows);
  const k = life(T, 0, dur, 0.45, 0.35);
  if (k <= 0) return null;
  const ts = rowTimes(rows);
  const img = prog(T, 0.15, 0.7, ARRIVE);
  const push = 1 + 0.05 * prog(T, 0, dur, CAMERA);
  const top = 462 + PHOTO_H + 64;
  // long logs: the photo slides away when row 3 starts, rows move up into its place (transform + opacity only)
  const slide = slideAt !== undefined ? prog(T, ts[slideAt] - 0.5, ts[slideAt] + 0.1, CAMERA) : 0;
  const lift = slide * (PHOTO_H + 46);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>{kick}</div>
      <div style={{position: 'absolute', left: X, top: 462, width: W, height: PHOTO_H, overflow: 'hidden', opacity: img * (1 - Math.min(1, slide * 2.5)), transform: `translateY(${-slide * 40}px)`, border: '2px solid #2A2A28', boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile(photo)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${push})`}} />
      </div>
      <div style={{position: 'absolute', left: X, top: 462 + PHOTO_H + 8, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, opacity: img * (1 - Math.min(1, slide * 2.5))}}>{credit}</div>
      {/* log sheet: a thin rail on the left, one tick per row */}
      <div style={{position: 'absolute', left: X, top, width: W, transform: `translateY(${-lift}px)`}}>
        {rows.map((r, i) => {
          const v = prog(T, ts[i], ts[i] + 0.4, ARRIVE);
          const chars = Math.round(r.time.length * prog(T, ts[i], ts[i] + 0.35));
          return (
            <div key={i} style={{display: 'flex', gap: 22, alignItems: 'flex-start', marginBottom: 12, opacity: v, transform: `translateY(${(1 - v) * 10}px)`}}>
              <div style={{width: 200, flex: 'none', fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: 1.45, color: AMBER, borderLeft: `3px solid ${v > 0.95 ? AMBER : '#3A3A36'}`, paddingLeft: 14}}>{r.time.slice(0, chars)}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.22, letterSpacing: -0.4, color: INK}}>{r.text}</div>
            </div>
          );
        })}
        {note ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 6, opacity: prog(T, ts[ts.length - 1] + 0.6, ts[ts.length - 1] + 1.0, ARRIVE)}}>{note}</div> : null}
      </div>
    </div>
  );
};

/** House tally: the row of 4 houses drawn as one burnt row (no per-house damage: the source does not say which house is which),
 * then damage, people and vehicles as plain sentences. */
export const TALLY = {
  damage: 'Dua rumah musnah sepenuhnya, dua lagi 90% dan 80%.',
  people: 'Tiga rumah ada penghuni, satu kosong. Semua 11 penghuni selamat.',
  cars: 'Lima kenderaan turut musnah: dua kereta, tiga motosikal.', // caption only (length)
};
const T_DMG = 1.3;
const T_PPL = T_DMG + readS(wordsOf(TALLY.damage));
const T_CAR = T_PPL + readS(wordsOf(TALLY.people));
export const TALLY_S = Math.round((T_CAR + 1.0) * 10) / 10;

export const Tally: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TALLY_S, 0.4, 0.35);
  if (k <= 0) return null;
  const bw = 176;
  const gap = (W - 4 * bw) / 3;
  const burn = prog(T, 0.4, 1.4, CAMERA);
  const line = (at: number, node: React.ReactNode, top: number, size: number) => {
    const v = prog(T, at, at + 0.45, ARRIVE);
    return <div style={{position: 'absolute', left: X, top, width: W, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.15, letterSpacing: -0.5, color: INK, opacity: v, transform: `translateY(${(1 - v) * 10}px)`}}>{node}</div>;
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>4 RUMAH, SATU DERETAN</div>
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} width={bw} height={170} style={{position: 'absolute', left: X + i * (bw + gap), top: 466}}>
          <polygon points={`0,52 ${bw / 2},6 ${bw},52`} fill="#2A2A28" stroke={INK} strokeWidth={3} />
          <rect x={10} y={52} width={bw - 20} height={110} fill="#1A1A18" stroke={INK} strokeWidth={3} />
          <rect x={12} y={54} width={bw - 24} height={106 * burn} fill="#3A2A1A" />
        </svg>
      ))}
      <div style={{position: 'absolute', left: X, top: 648, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>RUMAH SEPARUH KEKAL, 20 X 30 KAKI SETIAP SATU. LAKARAN, BUKAN IKUT SKALA</div>
      {line(T_DMG, TALLY.damage, 712, 40)}
      {line(T_PPL, <>Tiga rumah ada penghuni, satu kosong. Semua <span style={{color: AMBER}}>11 penghuni selamat</span>.</>, 830, 44)}
      <div style={{position: 'absolute', left: X, top: 1062, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, opacity: prog(T, T_DMG, T_DMG + 0.4)}}>SUMBER: BOMBA PAHANG, LAPORAN SINAR HARIAN</div>
    </div>
  );
};

// ---------- sign-off (Fable pick C, user OK needed): condolences + update promise, no question ----------
export const END = {
  e1: 'Takziah kepada keluarga mangsa di Kampung Berchang.',
  e2: 'Bomba belum nyatakan punca. Kami kemas kini bila ada.',
  src: 'SUMBER: BOMBA PAHANG, LAPORAN SINAR HARIAN (28 NOV). TIADA KENYATAAN POLIS DITEMUI SETAKAT SABTU PAGI.',
};
const E2_AT = readS(wordsOf(END.e1)) + 0.1;
const FOLLOW_AT = E2_AT + readS(wordsOf(END.e2)) + 0.2;
const PILL_S = 2.2;
export const SIGN_S = Math.round((FOLLOW_AT + PILL_S + 0.2) * 20) / 20;
export const SIGN_CUES = {end2: E2_AT};

const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 14}px)`});

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const p1 = prog(T, 0.25, 0.75, ARRIVE);
  const p2 = prog(T, E2_AT, E2_AT + 0.5, ARRIVE);
  const drift = 1 + 0.025 * prog(T, 0, SIGN_S, (x) => x);
  const f = T - FOLLOW_AT;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${drift})`, transformOrigin: '10% 45%'}}>
        <div style={{position: 'absolute', left: X, top: 600, width: W, ...said, ...rise(p1)}}>{END.e1}</div>
        <div style={{position: 'absolute', left: X, top: 820, width: W, ...said, fontSize: 52, color: AMBER, ...rise(p2)}}>{END.e2}</div>
        <div style={{position: 'absolute', left: X, top: 1010, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, opacity: p1}}>{END.src}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{f > 0 && f < PILL_S ? <FollowPill t={f} dur={PILL_S} floor /> : null}</div>
    </div>
  );
};
