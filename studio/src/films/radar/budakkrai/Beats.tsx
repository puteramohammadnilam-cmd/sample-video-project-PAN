// On-screen layers for RADAR budakkrai (Mon 23 Nov 2026): search dial (hero), search card with the real Sinar photo, sign-off card.
// SENSITIVE (missing minor): no name, no photo of the child, no house location, no caregiver detail, no drowning wording.
// Every string traces to research/radar_budakkrai_facts.md; Fable fixes in research/plan_budakkrai_advisor.md are binding.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {FPS} from '../../../lib/theme';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const ASK = ''; // unused: this film ends on the sign-off, no question

// One constant for the status time, so a Monday update swaps it everywhere (Fable fix 6).
export const STATUS = {
  short: 'malam Ahad',
  long: 'laporan 11.11 malam Ahad',
  dial: '11.11 MLM',
  note: 'LAPORAN SINAR HARIAN', // never "terkini": the film is watched on Monday (Fable stills fix 1)
  src: 'BOMBA VIA SINAR HARIAN, 22 NOV',
};

export const S = {
  b1time: '4 PTG',
  b1note: 'KIRA-KIRA',
  b1: 'Dia dipercayai hilang ketika bermain di halaman rumah. Keluarga mencari di sekitar rumah.', // Sinar 805737 (halaman, kira-kira 4 ptg; family searched near the house)
  b2time: '6.37 PTG',
  b2note: 'PANGGILAN KECEMASAN',
  b2: 'Bomba terima panggilan dan mula operasi mencari.', // Sinar 805732 (call 6.37 ptg, 9 anggota dihantar, SAR), 805737 (Pusat Gerakan Operasi)
  b3time: STATUS.dial,
  b3note: STATUS.note,
  b3: 'Setakat laporan ini, operasi mencari diteruskan.', // Sinar 805737 "Sehingga kini operasi mencari masih diteruskan"
  c1: 'Sebuah kolam ikan kira-kira 50 meter dari rumah sudah dikeringkan. Dia tidak ditemui di situ.', // Sinar 805737: dua kolam, satu berpagar; satu (3 m) sudah dikeringkan
  c2: 'Hutan berhampiran juga diperiksa.', // Kosmo + Sinar 805737 "hutan berdekatan"
  c3: 'Polis dan orang awam turut membantu.', // Kosmo "kerjasama Polis Diraja Malaysia dan orang awam"
  credit: 'FOTO: SINAR HARIAN',
  known: `Setakat ${STATUS.long}, dia belum ditemui.`, // Sinar 805737 pub 11.11 pm "Setakat ini mangsa belum ditemui"
  appeal: 'Ada maklumat? Hubungi balai polis terdekat atau 999.',
  hope: 'Semoga dia ditemui selamat.',
  sources: 'SUMBER: BOMBA KUALA KRAI VIA SINAR HARIAN DAN KOSMO, 22 NOV. FOTO: SINAR HARIAN.',
};

export const TICK_SFX = 'pnros/sfxn/tick2.mp3'; // hero sound outside the sound kit: one soft mark per dial row (never a ticking bed)

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- hero: search dial ----------
// Blocks are read at 3 words a second; the 2nd and 3rd blocks are short, so they get a 2.6 s floor.
const B = [S.b1, S.b2, S.b3].map((s) => Math.max(readS(wordsOf(s)), 2.6));
const B0 = 0.35;
const BSTART = [B0, B0 + B[0], B0 + B[0] + B[1]];
export const DIAL_S = Math.round((BSTART[2] + B[2] + 0.3) * 20) / 20;
export const dialMarks = BSTART; // seconds from the dial's start at which each block lands

const ang = (h: number, m: number) => ((h % 12) + m / 60) * 30; // degrees clockwise from 12
const A4 = ang(4, 0);
const A637 = ang(6, 37);
const A1111 = ang(11, 11);
const CX = X0 + 168;
const CY = 610;
const R = 158;
const pt = (a: number, r = R): [number, number] => [CX + r * Math.sin((a * Math.PI) / 180), CY - r * Math.cos((a * Math.PI) / 180)];
const arcPath = (a0: number, a1: number, r = R) => {
  const [x0, y0] = pt(a0, r);
  const [x1, y1] = pt(a1, r);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};

const Dot: React.FC<{a: number; k: number; color: string; pulse?: number}> = ({a, k, color, pulse = 0}) => {
  const [x, y] = pt(a);
  return (
    <g opacity={k}>
      {pulse > 0 ? <circle cx={x} cy={y} r={14 + 16 * pulse} fill="none" stroke={color} strokeWidth={3} opacity={1 - pulse} /> : null}
      <circle cx={x} cy={y} r={13} fill={color} stroke="#050505" strokeWidth={4} />
    </g>
  );
};

export const SearchDial: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v = (i: number) => life(T, BSTART[i], i < 2 ? BSTART[i + 1] : 999, 0.4, 0.3); // one block at a time
  const face = prog(T, 0, 0.6, ARRIVE);
  // the amber arc measures the SEARCH only: 6.37 PTG to 11.11 MLM (Fable fix 1); nothing is drawn from 4 to 6.37
  const sweep = prog(T, BSTART[1] + 0.2, BSTART[2] + 0.4, ARRIVE);
  const aNow = A637 + (A1111 - A637) * sweep;
  const pulseAt = (s: number) => (T > s ? ((T - s) % 1.6) / 1.6 : 0);
  const pulse = pulseAt(BSTART[2] + 0.5);
  const cur = T < BSTART[1] ? 0 : T < BSTART[2] ? 1 : 2; // the mark of the block on screen pulses softly, so the hold is never a still frame
  const blocks = [
    {time: S.b1time, note: S.b1note, text: S.b1},
    {time: S.b2time, note: S.b2note, text: S.b2},
    {time: S.b3time, note: S.b3note, text: S.b3},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, color: AMBER, ...rise(face, 8)}}>AHAD 22 NOV, KUALA KRAI</div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={face}>
          <circle cx={CX} cy={CY} r={R} fill="rgba(5,5,5,0.55)" stroke="#4A4944" strokeWidth={3} />
          {Array.from({length: 12}, (_, i) => {
            const [x0, y0] = pt(i * 30, R - 4);
            const [x1, y1] = pt(i * 30, R - (i % 3 === 0 ? 26 : 16));
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i % 3 === 0 ? '#8A8984' : '#4A4944'} strokeWidth={i % 3 === 0 ? 4 : 3} strokeLinecap="round" />;
          })}
          {[12, 3, 6, 9].map((n) => {
            const [x, y] = pt(n * 30, R - 52);
            return (
              <text key={n} x={x} y={y + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={LBL}>
                {n}
              </text>
            );
          })}
        </g>
        {sweep > 0 ? <path d={arcPath(A637, aNow)} fill="none" stroke={AMBER} strokeWidth={12} strokeLinecap="round" /> : null}
        <Dot a={A4} k={life(T, BSTART[0], 999, 0.4, 0.01)} color={INK} pulse={cur === 0 ? pulseAt(BSTART[0] + 0.5) : 0} />
        <Dot a={A637} k={life(T, BSTART[1], 999, 0.4, 0.01)} color={AMBER} pulse={cur === 1 ? pulseAt(BSTART[1] + 0.5) : 0} />
        <Dot a={A1111} k={life(T, BSTART[2] + 0.3, 999, 0.4, 0.01)} color={AMBER} pulse={pulse} />
      </svg>
      {/* readout right of the dial: the time of the block on screen */}
      {blocks.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: CX + R + 50, top: 528, width: 420, opacity: v(i)}}>
          <div style={{...kick, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: LBL}}>{b.note}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 72, letterSpacing: 1, color: i === 0 ? INK : AMBER, marginTop: 6}}>{b.time}</div>
        </div>
      ))}
      {blocks.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: X0, top: 818, width: 800, ...said, ...rise(v(i))}}>
          {b.text}
        </div>
      ))}
      {BSTART.map((s, i) => (
        <Sequence key={i} from={Math.round((from + s) * FPS)} durationInFrames={FPS}>
          <Audio src={staticFile(TICK_SFX)} volume={0.22} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- search card: real photo + three rows ----------
const C = [S.c1, S.c2, S.c3].map((s) => readS(wordsOf(s)));
const C0 = 0.7;
const CEARLY = 0.4; // each later row lands 0.4 s before the previous row's full reading time
const CSTART = [C0, C0 + C[0] - CEARLY, C0 + C[0] + C[1] - 2 * CEARLY];
export const CARD_S = Math.round((CSTART[2] + C[2] + 1.5) * 20) / 20; // last row fully read >= 1.5 s before the card leaves
const PHOTO_W = 360;
const PHOTO_H = Math.round((PHOTO_W * 638) / 568);

export const SearchCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v = (i: number) => life(T, CSTART[i], 999, 0.4, 0.01);
  const ph = prog(T, 0, 0.6, ARRIVE);
  const push = 1.04 + 0.05 * prog(T, 0, to - from, (x) => x); // slow push-in so the photo is never a still frame
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 438, ...kick, color: AMBER, ...rise(ph, 8)}}>OPERASI MENCARI</div>
      {/* the whole photo (568 x 638 crop, Bomba half only), shown at native-ish size so it stays sharp; rows in the column beside it */}
      <div style={{position: 'absolute', left: X0, top: 484, width: PHOTO_W, height: PHOTO_H, overflow: 'hidden', borderRadius: 6, opacity: ph, boxShadow: '0 18px 40px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile('radar/budakkrai/bomba.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', transform: `scale(${push})`, transformOrigin: '55% 60%'}} />
        <div style={{position: 'absolute', left: 12, bottom: 12, padding: '4px 10px', background: 'rgba(5,5,5,0.72)', ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#D8D6CC'}}>{S.credit}</div>
      </div>
      <div style={{position: 'absolute', left: X0 + PHOTO_W + 40, top: 484, width: 940 - (X0 + PHOTO_W + 40), display: 'flex', flexDirection: 'column', gap: 22}}>
        <div style={{...said, fontSize: 40, ...rise(v(0))}}>{S.c1}</div>
        <div style={{...said, fontSize: 40, ...rise(v(1))}}>{S.c2}</div>
        <div style={{...said, fontSize: 40, ...rise(v(2))}}>{S.c3}</div>
      </div>
    </div>
  );
};

// ---------- sign-off: status, appeal, hope ----------
const K_AT = 0.25;
const A_AT = K_AT + readS(wordsOf(S.known)) - 0.8;
const H_AT = A_AT + readS(wordsOf(S.appeal)) - 0.4;
const FOLLOW_AT = H_AT + 0.9; // the follow pill lands after the hope line (Fable stills note 10)
export const SIGN_S = Math.round((FOLLOW_AT + 3.3) * 20) / 20;

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 560, width: 780, ...said, fontSize: 44, ...rise(life(T, K_AT, 99, 0.5, 0.01))}}>{S.known}</div>
        <div style={{position: 'absolute', left: X0, top: 676, width: 780, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: LBL, opacity: life(T, K_AT + 0.3, 99, 0.5, 0.01)}}>{STATUS.src}</div>
        <div style={{position: 'absolute', left: X0, top: 770, width: 780, ...said, fontSize: 56, color: AMBER, ...rise(life(T, A_AT, 99, 0.5, 0.01))}}>{S.appeal}</div>
        <div style={{position: 'absolute', left: X0, top: 1000, width: 780, ...said, fontSize: 48, ...rise(life(T, H_AT, 99, 0.5, 0.01))}}>{S.hope}</div>
        <div style={{position: 'absolute', left: X0, top: 1150, width: 800, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, color: LBL, ...rise(life(T, 0.6, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
