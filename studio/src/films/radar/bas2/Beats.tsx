// Beats for RADAR 'Dua kemalangan bas dalam sehari' (post Thu 3 Dis 2026).
// Facts: research/radar_bas2_perak_facts.md (JBPM Perak, Sabarodzi Nor Ahmad, via Sinar Harian 2 Dis 8.33 pg, FMT, RTM, Utusan),
// research/radar_bas2_johor_facts.md (JBPM Johor via Harian Metro 3 Dis 8.20 pg, NST). Seat belt rule: JPJ via Paultan 30 Jun 2025,
// The Star 3 Jul 2025, Utusan 13 Jul 2025 (penalty figures conflict, RM300 vs RM2,000, so none is shown). No police statement on
// either crash as of 3 Dis morning: no cause beyond Bomba's "dipercayai terbabas", no names, no operator.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {CrashChip} from './Crash3D';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});

export const S = {
  head1: 'Dua kemalangan bas dalam sehari.',
  head2: 'Perak: bas ekspres terbalik, seorang maut.',
  head3: 'Johor: bas bertembung treler, 11 cedera ringan.',
  brief: 'Rabu 2 Dis, kata Bomba.',
};

const chips = (lines: string[], src: string, amber: number[], start = 0.5): {chips: CrashChip[]; len: number} => {
  const at = lines.reduce<number[]>((a, s, i) => [...a, i === 0 ? start : a[i - 1] + readS(wordsOf(lines[i - 1])) + 0.15], []);
  const len = r20(at[at.length - 1] + readS(wordsOf(lines[lines.length - 1])) + 1.2);
  return {len, chips: lines.map((text, i) => ({text, src, from: at[i], to: i === lines.length - 1 ? len + 0.4 : at[i + 1], amber: amber.includes(i)}))};
};

// ---------- Perak, 3.20 am ----------
export const PERAK = chips(
  [
    'Bas ekspres Kuala Lumpur ke Hatyai dipercayai terbabas, lalu terbalik ke dalam longkang, kata Bomba.',
    'Seorang penumpang wanita warga Indonesia tersepit di bawah bas dan meninggal dunia.',
    'Sembilan penumpang lain, pemandu dan konduktor terselamat.',
  ],
  'SUMBER: BOMBA PERAK, VIA SINAR HARIAN, FMT, RTM',
  [1],
);

// ---------- Johor, 7.25 pm ----------
export const JOHOR = chips(
  [
    'Bas coaster bertembung dengan treler yang bawa muatan pasir.',
    'Pemandu bas, 31 tahun, tersepit di tempat duduk. Bomba keluarkan dia dengan peralatan khas.',
    '11 penumpang cedera ringan. Pemandu treler tidak cedera.',
  ],
  'SUMBER: BOMBA JOHOR, VIA HARIAN METRO, NST',
  [1],
);

// ---------- the hop between the two crashes ----------
export const HOP_S = 8.6; // rise to Malaysia, hold under the Johor seal, dive
export const HopNote: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HOP_S, 0.4, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X, top: 412, width: W, opacity: k}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>KIRA-KIRA 16 JAM KEMUDIAN <span style={{color: LBL}}>(DIKIRA PAKSI)</span></div>
      <div style={{marginTop: 10, display: 'inline-block', background: 'rgba(5,5,5,0.86)', padding: '6px 14px', ...big(prog(T, 0.3, 0.7, ARRIVE), INK, 44)}}>Rabu 2 Dis, 7.25 malam. Johor.</div>
      <div style={{marginTop: 10, display: 'block', width: 'fit-content', background: 'rgba(5,5,5,0.86)', padding: '6px 14px', ...big(prog(T, 1.2, 1.6, ARRIVE), LBL, 36)}}>Dua kejadian berasingan.</div>
    </div>
  );
};

// ---------- the useful part: seat belts on express buses ----------
export const BELT = {
  kick: 'UNTUK PENUMPANG BAS EKSPRES',
  a: 'Sejak 1 Julai 2025, JPJ wajibkan pemandu dan penumpang bas ekspres dan bas persiaran pakai tali pinggang keledar.',
  b: 'Untuk bas yang dibina sejak 2020. Tidak diketahui sama ada bas di Perak termasuk.',
  c: 'Laporan kedua-dua kes tidak nyatakan sama ada penumpang memakai tali pinggang.',
  src: 'SUMBER: JPJ VIA PAULTAN (30 JUN 2025), THE STAR, UTUSAN',
};
const BB = 0.5 + readS(wordsOf(BELT.a)) + 0.2;
const BC = BB + readS(wordsOf(BELT.b)) + 0.2;
export const BELT_S = r20(BC + readS(wordsOf(BELT.c)) + 1.3);
export const BELT_CUES = {b: BB, c: BC};
export const BeltBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, BELT_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>{BELT.kick}</div>
      <div style={{position: 'absolute', left: X, top: 462, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.9)', padding: '18px 24px', ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 46)}}>{BELT.a}</div>
      <div style={{position: 'absolute', left: X, top: 790, width: W, ...big(prog(T, BB, BB + 0.4, ARRIVE), AMBER, 40)}}>{BELT.b}</div>
      <div style={{position: 'absolute', left: X, top: 880, width: W, ...big(prog(T, BC, BC + 0.4, ARRIVE), LBL, 36)}}>{BELT.c}</div>
      <div style={{position: 'absolute', left: X, top: 1040, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, opacity: prog(T, 0.6, 1.0, ARRIVE)}}>{BELT.src}</div>
    </div>
  );
};

// ---------- ending (Fable picks; user: follow Fable) ----------
export const ASK = 'Apa patut kita semak dulu sebelum bas mula bergerak?'; // Fable pick
