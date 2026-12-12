// Beats for RADAR 'RM89.53 daripada RM100 cukai pendapatan: siapa bayar?' (post Thu 3 Dis 2026).
// PRIMARY: Hansard DR 30.11.2026 m.s. 148 (~6.00 ptg) + m.s. 150, Liew Chin Tong winding up the tax collection bill, answering Tebrau,
// then Tuaran (Madius Tangau). Group names are the minister's own ("kumpulan pembayar cukai ... T20"): never "20% pembayar cukai"
// or household T20 (the media "isi rumah" reading is wrong per Hansard). 89.53 is a 2021-2025 AVERAGE. B40 "tidak melebihi satu
// peratus" = tak lebih RM1 per RM100 (no exact figure; never print 0.27). Zahid's reason: The Star 23 Nov (translation).
// MOF 86% (chargeable income > RM100,000, 2023): written reply 11 Aug 2025 via The Star, a different measure. Fable plan MUSTs applied.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {CoinChip} from './Coins3D';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const HANSARD = 'SUMBER: HANSARD DEWAN RAKYAT, 30 NOV 2026, M.S. 148';

export const S = {
  head1: 'RM89.53 daripada setiap RM100',
  head2: 'cukai pendapatan individu datang daripada kumpulan T20.',
  head3: 'Kumpulan B40: tak lebih RM1.',
  brief: 'Purata 2021 hingga 2025, kata Timbalan Menteri Kewangan.',
};

// ---------- 1. the real page ----------
export const DOC = {
  kick: 'DEWAN RAKYAT, 30 NOV, 6 PETANG',
  a: 'Timbalan Menteri Kewangan, Liew Chin Tong, jawab Ahli Parlimen Tebrau.',
};
export const DOC_S = r20(0.5 + readS(wordsOf(DOC.a)) + 3.2);
export const DOC_CUES = {mark: 0.5 + readS(wordsOf(DOC.a)) - 0.4};
const MARKS: [number, number, number, number][] = [
  // left, top, width, height in % of the crop (hansard_crop.png 1255x275, 5 lines)
  [0, 40, 22, 20],
  [36, 60, 64, 20],
  [0, 80, 80, 20],
];
export const DocBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, DOC_S, 0.35, 0.3);
  if (k <= 0) return null;
  const push = prog(T, 0.3, DOC_S, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(DOC.kick)}
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 40)}}>{DOC.a}</div>
      <div style={{position: 'absolute', left: X - 20, top: 630, width: W + 40, background: '#FFF', boxShadow: '0 24px 50px rgba(0,0,0,0.6)', transform: `scale(${1 + 0.05 * push})`, transformOrigin: '50% 70%', ...rise(prog(T, 0.3, 0.8, ARRIVE))}}>
        <div style={{position: 'relative'}}>
          <Img src={staticFile('radar/cukait20/hansard_crop.png')} style={{width: '100%', display: 'block'}} />
          {MARKS.map(([l, t, w, h], i) => (
            <div key={i} style={{position: 'absolute', left: `${l}%`, top: `${t}%`, width: `${w * prog(T, DOC_CUES.mark + i * 0.45, DOC_CUES.mark + i * 0.45 + 0.5, ARRIVE)}%`, height: `${h}%`, background: AMBER, mixBlendMode: 'multiply', opacity: 0.85}} />
          ))}
        </div>
      </div>
      {src(HANSARD, 840, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 2. hero 3D coins: chips under the canvas ----------
const C = [
  'Kumpulan B40: tak lebih RM1.',
  'Kumpulan M40: RM10.20.',
  'Kumpulan T20: RM89.53.',
  'Ini cukai pendapatan individu sahaja. SST dan cukai lain tak termasuk.',
];
const cAt = C.reduce<number[]>((a, s, i) => [...a, i === 0 ? 0.8 : a[i - 1] + Math.max(readS(wordsOf(C[i - 1])) + 0.3, i === 3 ? 4.6 : 2.2)], []);
export const COINS_TEXT_S = r20(cAt[C.length - 1] + readS(wordsOf(C[C.length - 1])) + 1.4);
export const COIN_CHIPS: CoinChip[] = C.map((text, i) => ({
  text,
  src: i === 3 ? 'BAGI SETIAP RM100 YANG DIKUTIP. PURATA 2021 HINGGA 2025' : HANSARD,
  from: cAt[i],
  to: i === C.length - 1 ? COINS_TEXT_S + 0.4 : cAt[i + 1],
  amber: i === 2,
}));

// ---------- 3. why the number came out: two arguments, same treatment ----------
export const WHY = {
  kick: 'KENAPA ANGKA INI DIBACA DI DEWAN',
  liewWho: 'HUJAH LIEW CHIN TONG, DEWAN RAKYAT, 30 NOV',
  liew: '"Kita tidak harus membebankan B40 kerana kita bagi B40 bantuan." Dia tolak GST.',
  liewSrc: 'HANSARD M.S. 150',
  zahidWho: 'HUJAH AHMAD ZAHID HAMIDI, PENGERUSI BN, 22 NOV',
  zahid: 'BN mahu kembalikan GST jika menang. Katanya, GST lebih adil dan lebih fokus.',
  zahidSrc: 'THE STAR, 23 NOV (TERJEMAHAN), SINAR HARIAN',
};
const WB = 0.5 + readS(wordsOf(WHY.liew)) + 0.3;
export const WHY_S = r20(WB + readS(wordsOf(WHY.zahid)) + 1.4);
export const WHY_CUES = {b: WB};
const Arg: React.FC<{top: number; who: string; text: string; s: string; k: number}> = ({top, who, text, s, k}) => (
  <div style={{position: 'absolute', left: X, top, width: W, boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.9)', padding: '16px 22px', ...rise(k)}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>{who}</div>
    <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: INK}}>{text}</div>
    <div style={{marginTop: 8, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>{s}</div>
  </div>
);
export const WhyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WHY_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WHY.kick)}
      <Arg top={462} who={WHY.liewWho} text={WHY.liew} s={WHY.liewSrc} k={prog(T, 0.3, 0.7, ARRIVE)} />
      <Arg top={760} who={WHY.zahidWho} text={WHY.zahid} s={WHY.zahidSrc} k={prog(T, WB, WB + 0.4, ARRIVE)} />
    </div>
  );
};

// ---------- 4. the question that got the same number back ----------
export const ASKED = {
  kick: 'SOALAN AHLI PARLIMEN TUARAN',
  q: 'Berapa peratus rakyat Malaysia bayar cukai, dan berapa peratus tidak?',
  a: 'Jawapan di Dewan: angka 89.53% sekali lagi.',
};
const AB = 0.5 + readS(wordsOf(ASKED.q)) + 0.2;
export const ASKED_S = r20(AB + readS(wordsOf(ASKED.a)) + 1.3);
export const AskedBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ASKED_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(ASKED.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 52)}}>{ASKED.q}</div>
      <div style={{position: 'absolute', left: X, top: 700, width: W, ...big(prog(T, AB, AB + 0.4, ARRIVE), AMBER, 46)}}>{ASKED.a}</div>
      {src('SUMBER: HANSARD DEWAN RAKYAT, 30 NOV 2026, M.S. 150', 860, prog(T, AB, AB + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- ending (Fable pick; user: follow Fable) ----------
export const ASK = 'Apa patut jadi asas cukai kita: berapa kita dapat, atau berapa kita belanja?';
