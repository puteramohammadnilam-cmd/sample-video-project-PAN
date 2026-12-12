// Beats for RADAR 'Polis cari suspek, murid 8 tahun dicabul di tandas sekolah, OUG' (post Wed 2 Dis 2026).
// Facts: research/radar_oug_facts.md, plan + advisor MUSTs research/plan_oug.md.
// SENSITIVE: child victim (never identified, never drawn), suspect not arrested or charged (disyaki, kata polis, BELUM DITAHAN),
// per-claim SUMBER lines, no school marker on the map, nationality once as police said it, no country flag or seal.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {useCurrentFrame} from 'remotion';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {LightColumn} from '../fx3d';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';

export {life, readS, wordsOf};
export type LL = [number, number];
export const OUG: LL = [3.0715, 101.669]; // Taman OUG (neighbourhood centre, not the school)
const GROUND_KM = 0.02;
const COL_KM = 0.9; // light column height on the map (km), drawing only
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 46): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});

export const S = {
  head1: 'Kes di tandas sekolah,',
  head2: 'Taman OUG: polis cari',
  head3: 'seorang lelaki.',
  brief: 'Suspek belum ditahan, setakat laporan media hari ini.',
};
const POLICE = 'SUMBER: KETUA POLIS BRICKFIELDS, VIA FMT DAN UTUSAN, 2 DIS';

// ---------- 1. landed map: the neighbourhood, no school marker ----------
export const AREA_LINE = 'Lelaki itu disyaki mencabul seorang murid berusia 8 tahun di tandas sebuah sekolah di sini, minggu lalu.';
export const AREA_S = r20(readS(wordsOf(AREA_LINE)) + 1.6);
const RING_KM = 0.7;
const KM_LAT = 1 / 110.57;
const KM_LON = 1 / (111.32 * Math.cos((OUG[0] * Math.PI) / 180));
export const AreaMap: React.FC<OverlayProps & {at: number; to: number}> = ({t, proj, at, to}) => {
  const frame = useCurrentFrame();
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  const base = proj(OUG[0], OUG[1], GROUND_KM);
  if (!base.visible) return null;
  const kr = prog(t, at + 0.2, at + 1.4, CAMERA);
  const ring = Array.from({length: 49}, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    return proj(OUG[0] + Math.sin(a) * RING_KM * KM_LAT, OUG[1] + Math.cos(a) * RING_KM * KM_LON, GROUND_KM);
  });
  const d = ring.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={d} fill={AMBER} fillOpacity={0.08 * kr} stroke={AMBER} strokeWidth={4} strokeDasharray="14 12" pathLength={1} style={{strokeDasharray: `${kr} 1`}} opacity={0.9} />
      </svg>
      <LightColumn base={base} top={proj(OUG[0], OUG[1], COL_KM)} k={prog(t, at + 1.4, at + 2.6, CAMERA)} t={t} value="TAMAN OUG" label="KAWASAN. NAMA SEKOLAH TIDAK DIDEDAHKAN" frame={frame} />
    </div>
  );
};
export const AreaText: React.FC<{t: number; at: number; to: number}> = ({t, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('KUALA LUMPUR, MINGGU LALU')}
      <div style={{position: 'absolute', left: X, top: 466, width: 840, ...big(prog(t, at + 0.1, at + 0.5, ARRIVE), INK, 42)}}>{AREA_LINE}</div>
      {src(POLICE, 640)}
    </div>
  );
};

// ---------- 2. hero: 3D case file, see File3D.tsx ----------

// ---------- 3. law + tip line (the viewer's action) ----------
export const LAW = {
  kick: 'DISIASAT BAWAH',
  line: 'Seksyen 14(a) Akta Kesalahan-Kesalahan Seksual terhadap Kanak-Kanak 2017.',
  pen: 'Jika sabit kesalahan: penjara sehingga 20 tahun dan boleh disebat.',
  src: 'SUMBER: AKTA 792, S.14. POLIS VIA FMT, 2 DIS',
};
export const TIP = {
  kick: 'ADA MAKLUMAT? HUBUNGI POLIS',
  nums: [
    {n: '03-2146 0585', l: 'TALIAN POLIS KUALA LUMPUR'},
    {n: '03-2297 9222', l: 'IPD BRICKFIELDS'},
  ],
  note: 'Polis minta orang ramai jangan buat spekulasi di media sosial.',
  warn: 'Jangan tuduh sesiapa. Jangan sebar nama sekolah.',
  src: 'SUMBER: POLIS VIA UTUSAN, 2 DIS',
};
const L1 = 0.4;
const P1 = L1 + readS(wordsOf(LAW.line)) + 0.3;
const T1 = P1 + readS(wordsOf(LAW.pen)) + 0.6;
const N1 = T1 + 0.8;
const NOTE_AT = N1 + 1.4;
const WARN_AT = NOTE_AT + readS(wordsOf(TIP.note)) + 0.3;
export const ACT_S = r20(WARN_AT + readS(wordsOf(TIP.warn)) + 1.4);
export const ACT_CUES = {law: L1, pen: P1, tip: T1, note: NOTE_AT, warn: WARN_AT};
export const ActCard: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ACT_S, 0.4, 0.35);
  if (k <= 0) return null;
  const lawOut = 1 - prog(T, T1 - 0.4, T1, ARRIVE);
  const kTip = prog(T, T1, T1 + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, opacity: lawOut}}>
        {kick(LAW.kick)}
        <div style={{position: 'absolute', left: X, top: 466, width: 840, ...big(prog(T, L1, L1 + 0.4, ARRIVE), INK, 42)}}>{LAW.line}</div>
        <div style={{position: 'absolute', left: X, top: 600, width: 840, ...big(prog(T, P1, P1 + 0.4, ARRIVE), AMBER, 48)}}>{LAW.pen}</div>
        {src(LAW.src, 790, prog(T, P1, P1 + 0.4, ARRIVE))}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: kTip}}>
        {kick(TIP.kick)}
        {TIP.nums.map((x, i) => {
          const kn = prog(T, N1 + i * 0.6, N1 + i * 0.6 + 0.35, ARRIVE);
          return (
            <div key={x.n} style={{position: 'absolute', left: X, top: 470 + i * 170, ...rise(kn)}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 84, letterSpacing: 1, color: INK, lineHeight: 1}}>{x.n}</div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL, marginTop: 10}}>{x.l}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: X, top: 820, width: 840, ...big(prog(T, NOTE_AT, NOTE_AT + 0.4, ARRIVE), INK, 38)}}>{TIP.note}</div>
        <div style={{position: 'absolute', left: X, top: 950, width: 840, ...big(prog(T, WARN_AT, WARN_AT + 0.4, ARRIVE), AMBER, 36)}}>{TIP.warn}</div>
        {src(TIP.src, 1086, kTip)}
      </div>
    </div>
  );
};

// ---------- 4. ending (needs user OK) ----------
export const ASK = 'Apa patut sekolah buat supaya murid selamat ketika ke tandas?';
