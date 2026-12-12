// Beats for RADAR 'Panjat rangka cermin KLIA' (29 Nov 2026). Facts: research/radar_kliaclimb_facts.md + plan_kliapanjat.md (verbatim
// police lines via Kosmo/FMT/The Star). Advisor MUST fixes applied (research/plan_kliapanjat_advisor.md): 4.56 is the incident time,
// not the climb; no minute count; the friend's account on its own card with a not-a-diagnosis line; full sentences; no "kini".
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {FollowPill} from '../../../components/silent/Follow';

export {life, readS, wordsOf};
export type LL = [number, number];
/** KLIA Terminal 1 satellite building (OSM relation 4504617, centre). */
export const SATELIT: LL = [2.748, 101.7132];
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 856;
const SRC = 'SUMBER: KETUA POLIS DAERAH KLIA, 29 NOV, VIA KOSMO, FMT DAN THE STAR';
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});

export const S = {
  head1: 'Lelaki warga Nepal panjat rangka cermin KLIA,',
  head2: 'kira-kira sejam sebelum',
  head3: 'jadual penerbangan pulangnya.',
  brief: 'Polis kata dia dibawa ke Hospital Kajang dan ditempatkan di wad psikiatrik.',
};

// ---------- 1. the real artifact: a still from the viral video ----------
export const STILL_S = 4.6; // kicker + credit, 16 words (advisor)
export const StillBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, STILL_S, 0.4, 0.35);
  if (k <= 0) return null;
  const drift = 1 + 0.02 * prog(T, 0, STILL_S, (x) => x); // slow push, no zoom on him (advisor)
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('VIDEO TULAR, SABTU 28 NOV')}
      <div style={{position: 'absolute', left: 54, top: 462, width: 972, height: 572, overflow: 'hidden', border: '2px solid #3A3A37'}}>
        <Img src={staticFile('kliapanjat/video_still.jpg')} style={{width: 972, height: 648, marginTop: -38, objectFit: 'cover', transform: `scale(${drift})`}} />
      </div>
      {src('VIDEO: THREADS (SYAMDUT). TANGKAPAN LAYAR: FMT. WAJAH DIKABURKAN OLEH PAKSI.', 1050)}
    </div>
  );
};

// ---------- 2. time rail: incident 4.56 pm -> scheduled flight 6.00 pm ----------
const RAIL = {a: {time: '4.56 PTG', text: 'Kejadian berlaku di bangunan satelit KLIA.'}, b: {time: '6.00 PTG', text: 'Jadual penerbangannya pulang ke Nepal.'}, note: 'LEBIH KURANG SEJAM, DIKIRA PAKSI'};
const RAIL_B = readS(wordsOf(RAIL.a.text)) + 0.6;
export const RAIL_S = Math.round((RAIL_B + readS(wordsOf(RAIL.b.text, RAIL.note)) + 1.4) * 20) / 20;
export const RAIL_CUES = {b: RAIL_B};
const PlaneGlyph: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <svg width={64} height={64} viewBox="0 0 24 24" style={{position: 'absolute', left: x - 32, top: y - 32, opacity: k}}>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="none" stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
  </svg>
);
export const RailBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RAIL_S, 0.4, 0.35);
  if (k <= 0) return null;
  const [xa, xb, y] = [190, 890, 760];
  const ka = prog(T, 0.2, 0.6, ARRIVE);
  const draw = prog(T, RAIL_B - 0.6, RAIL_B + 0.6, ARRIVE);
  const kb = prog(T, RAIL_B, RAIL_B + 0.4, ARRIVE);
  const kn = prog(T, RAIL_B + 0.5, RAIL_B + 0.9, ARRIVE);
  const stop = (x: number, kk: number, time: string, text: string, align: 'left' | 'right') => (
    <div style={{position: 'absolute', left: align === 'left' ? x - 40 : x - 400 + 40, top: y + 46, width: 400, textAlign: align, ...rise(kk)}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, letterSpacing: 1, color: AMBER}}>{time}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.16, color: INK, marginTop: 8}}>{text}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('KATA POLIS')}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={xa} y1={y} x2={xa + (xb - xa) * draw} y2={y} stroke="#8C8C88" strokeWidth={4} strokeDasharray="14 10" />
        <circle cx={xa} cy={y} r={14 * ka} fill={AMBER} />
      </svg>
      <PlaneGlyph x={xb} y={y} k={kb} />
      <div style={{position: 'absolute', left: (xa + xb) / 2 - 300, top: y - 74, width: 600, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: '#CFCDC5', opacity: kn}}>{RAIL.note}</div>
      {stop(xa, ka, RAIL.a.time, RAIL.a.text, 'left')}
      {stop(xb, kb, RAIL.b.time, RAIL.b.text, 'right')}
      {src(SRC, 1050, ka)}
    </div>
  );
};

// ---------- 3. what happened next, per police ----------
const AFTER = ['Dia dibawa ke balai polis Terminal 1, kemudian ke wad psikiatrik Hospital Kajang untuk rawatan lanjut.', 'Kedutaan Nepal sudah dimaklumkan.'];
const afterAt = AFTER.reduce<number[]>((acc, _, i) => [...acc, i === 0 ? 0.1 : acc[i - 1] + readS(wordsOf(AFTER[i - 1])) - 0.15], []);
export const AFTER_S = Math.round((afterAt[AFTER.length - 1] + readS(wordsOf(AFTER[AFTER.length - 1])) + 0.9) * 20) / 20;
export const AFTER_CUES = afterAt;
// ---------- 4. the friend's account, on its own card ----------
const FRIEND = 'Seorang rakannya beritahu polis, dia ada masalah mental sejak beberapa bulan lepas dan enggan terima rawatan.';
const FRIEND_NOTE = 'Ini cerita rakannya, bukan pengesahan doktor.';
export const FRIEND_S = Math.round((readS(wordsOf(FRIEND, FRIEND_NOTE)) + 1.2) * 20) / 20;

const Rows: React.FC<{T: number; rows: string[]; at: number[]}> = ({T, rows, at}) => (
  <div style={{position: 'absolute', left: X, top: 476, width: W, display: 'flex', flexDirection: 'column', gap: 26}}>
    {rows.map((r, i) => (
      <div key={i} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.18, letterSpacing: -0.5, color: INK, ...rise(prog(T, at[i], at[i] + 0.4, ARRIVE))}}>{r}</div>
    ))}
  </div>
);
export const AfterBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, AFTER_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('SELEPAS ITU, KATA POLIS')}
      <Rows T={T} rows={AFTER} at={afterAt} />
      {src(SRC, 1050)}
    </div>
  );
};
export const FriendBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, FRIEND_S, 0.4, 0.35);
  if (k <= 0) return null;
  const kn = prog(T, readS(wordsOf(FRIEND)) - 0.2, readS(wordsOf(FRIEND)) + 0.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('KATA RAKANNYA, MENURUT POLIS', 412, '#CFCDC5')}
      <div style={{position: 'absolute', left: X, top: 476, width: W, fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.18, letterSpacing: -0.5, color: INK, ...rise(prog(T, 0.1, 0.5, ARRIVE))}}>{FRIEND}</div>
      <div style={{position: 'absolute', left: X, top: 860, width: W, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: '#CFCDC5', borderLeft: `4px solid ${AMBER}`, paddingLeft: 20, ...rise(kn)}}>{FRIEND_NOTE}</div>
      {src(SRC, 1050)}
    </div>
  );
};

// ---------- 5. sign-off (advisor pick B, reworked; user OK needed): police appeal + where to get support. No question. ----------
export const END = {
  e1: 'Polis minta orang ramai jangan buat spekulasi tentang kejadian ini.',
  e2: 'Untuk sokongan emosi, anda boleh telefon Talian HEAL 15555, setiap hari 8 pagi hingga 12 malam.',
  src: 'SUMBER: KETUA POLIS DAERAH KLIA (29 NOV). TALIAN HEAL 15555: KEMENTERIAN KESIHATAN MELALUI THE STAR (22 OKT 2026).',
};
const E2_AT = readS(wordsOf(END.e1)) + 0.1;
const FOLLOW_AT = E2_AT + readS(wordsOf(END.e2)) + 0.4;
const PILL_S = 2.2;
export const SIGN_S = Math.round((FOLLOW_AT + PILL_S + 0.2) * 20) / 20;
export const SIGN_CUES = {end2: E2_AT};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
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
        <div style={{position: 'absolute', left: X, top: 560, width: 820, ...said, ...rise(p1)}}>{END.e1}</div>
        <div style={{position: 'absolute', left: X, top: 820, width: 820, ...said, fontSize: 48, color: AMBER, ...rise(p2)}}>{END.e2}</div>
        <div style={{position: 'absolute', left: X, top: 1080, width: 820, fontFamily: MONO, fontWeight: 600, fontSize: 22, lineHeight: 1.3, letterSpacing: 1, color: LBL, opacity: p1}}>{END.src}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{f > 0 && f < PILL_S ? <FollowPill t={f} dur={PILL_S} floor /> : null}</div>
    </div>
  );
};
