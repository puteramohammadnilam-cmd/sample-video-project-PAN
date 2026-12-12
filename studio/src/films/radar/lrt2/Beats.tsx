import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';

// RADAR Dua insiden landasan LRT (28 Nov 2026). Facts: research/radar_lrt2_facts.md. Plan: research/plan_lrt2.md +
// plan_lrt2_advisor.md (Fable, 9 MUST applied). Hero, NEW family "platform section": a side view of platform and track
// (ILUSTRASI). Rapid KL gave no order for PIES, power cut and brake, so they light together as one unnumbered group.
// PIES is a status chip (no sensor at the fall point). The train stays at the frame edge (no distance claimed).
// The passenger is helped out by an officer and stays lying on the platform (condition unknown). Physics: no passing
// through the platform, no jumps.

export const KERINCHI: [number, number] = [3.11549, 101.66849];
export const PANDAN: [number, number] = [3.13023, 101.73898];
export const MALURI: [number, number] = [3.12327, 101.72695];

export const S = {
  pjKick: 'PANDAN JAYA, JUMAAT PAGI',
  pj1: 'Polis: seorang lelaki warga China masuk ke landasan dari luar.',
  pjFine: 'Denda sehingga RM500 jika sabit kesalahan.',
  pj2: 'Rapid KL putuskan kuasa sekejap untuk tahan dia. Laluan Ampang lewat sedikit.',
  pjSrc1: 'SUMBER: POLIS AMPANG JAYA (THE STAR, 27 NOV). AKTA KERETAPI 1991, SEKSYEN 62',
  pjSrc2: 'SUMBER: RAPID KL (KOSMO, 27 NOV)',
  pjTime: 'MASA: RAPID KL KATA SEKITAR 9.30 PAGI, POLIS KATA 11.34 PAGI',
  advKick: 'NASIHAT RAPID KL',
  adv1: 'Rasa kurang sihat? Minta bantuan polis bantuan atau petugas stesen.',
  adv2: 'Sentiasa berdiri di belakang garisan kuning.',
  adv3: 'Jangan masuk kawasan landasan. Kata Rapid KL, ia sangat berbahaya.',
};

export const ROW1 = {at: 0.6, time: '4.40 PTG', text: 'Seorang penumpang dilaporkan pitam, lalu jatuh ke landasan.'};
export const GROUP = {
  at: 3.4,
  head: 'LANGKAH KESELAMATAN, KATA RAPID KL',
  items: ['Sistem henti kecemasan platform (PIES) diaktifkan.', 'Kuasa ke landasan diputuskan sementara.', 'Brek kecemasan ketika tren menghampiri stesen.'],
};
export const ROW3 = {at: 9.0, text: 'Pegawai stesen bantu dia keluar dari landasan, dan bawa ke bilik kecemasan untuk rawatan awal.'};
export const HERO_S = 13.8;

const INK = '#F2F0E8';
const RED = '#E5484D';
const OFFICER = '#9FB4C7';
const PLAT = {x0: 40, x1: 600, top: 660, bottom: 850};
const BED = 850;
const RAIL_Y = 830;
const POWER_Y = 812;
const TRAIN = {w: 560, h: 200, from: 1120, stop: 950};

/** A neutral figure (no face): head + body, standing at rot 0, lying at rot 90. */
const Figure: React.FC<{x: number; y: number; rot: number; tone: string}> = ({x, y, rot, tone}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle cx={0} cy={-128} r={20} fill={tone} />
    <rect x={-22} y={-104} width={44} height={104} rx={18} fill={tone} />
  </g>
);

const Tag: React.FC<{x: number; y: number; s: string; o: number; c?: string}> = ({x, y, s, o, c = INK}) => (
  <text x={x} y={y} fill={c} opacity={o} style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1}}>{s}</text>
);

const Drawing: React.FC<{T: number}> = ({T}) => {
  // fall: an arc over the platform edge onto the track bed (lying, rot 90)
  const f = prog(T, ROW1.at + 0.6, ROW1.at + 1.8, CAMERA);
  // rescue: the officer walks to the edge, then the passenger is lifted back onto the platform surface, still lying
  const walk = prog(T, ROW3.at, ROW3.at + 1.0, CAMERA);
  const up = prog(T, ROW3.at + 1.0, ROW3.at + 2.8, CAMERA);
  const restX = 470;
  const fx = 560 + f * 160 + up * (restX - 720);
  const lift = Math.sin(Math.PI * f) * 40 + Math.sin(Math.PI * up) * 90;
  const lyingTrack = BED - 22;
  const lyingPlat = PLAT.top - 22;
  const fy = (1 - up) * (PLAT.top + f * (lyingTrack - PLAT.top)) + up * lyingPlat - lift;
  const rot = 90 * f;
  const g = prog(T, GROUP.at, GROUP.at + 0.5, ARRIVE);
  const off = prog(T, GROUP.at + 0.8, GROUP.at + 1.5, LEAVE);
  const tr = prog(T, GROUP.at + 0.4, GROUP.at + 2.6, ARRIVE);
  const tx = TRAIN.from + (TRAIN.stop - TRAIN.from) * tr;
  const officer = prog(T, ROW3.at - 0.2, ROW3.at + 0.3, ARRIVE);
  const ox = 200 + walk * 340;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={PLAT.x0} y={PLAT.top} width={PLAT.x1 - PLAT.x0} height={PLAT.bottom - PLAT.top} fill="#22221F" stroke="#3A3A36" strokeWidth={3} />
      <rect x={PLAT.x1 - 64} y={PLAT.top - 6} width={40} height={8} fill="#E8C400" />
      <Tag x={PLAT.x0 + 24} y={PLAT.top + 48} s="PLATFORM" o={0.7} c="#A9A8A2" />
      <Tag x={PLAT.x1 - 236} y={PLAT.top + 48} s="GARISAN KUNING" o={0.9} c="#E8C400" />
      <rect x={PLAT.x1} y={BED} width={1080 - PLAT.x1} height={14} fill="#3A3A36" />
      <rect x={PLAT.x1 + 20} y={RAIL_Y} width={1080 - PLAT.x1 - 20} height={8} fill="#8C8C88" />
      <rect x={PLAT.x1 + 20} y={POWER_Y} width={1080 - PLAT.x1 - 20} height={8} fill={off > 0.5 ? '#55544F' : AMBER} />
      <Tag x={PLAT.x1 + 30} y={BED + 40} s={off > 0.5 ? 'KUASA DIPUTUSKAN' : 'BEKALAN KUASA'} o={1} c={off > 0.5 ? INK : AMBER} />
      {/* train: only its nose, at the right edge of the frame */}
      <g opacity={tr > 0 ? 1 : 0}>
        <rect x={tx} y={BED - 10 - TRAIN.h} width={TRAIN.w} height={TRAIN.h} rx={26} fill="#3B3B38" stroke="#5A5A55" strokeWidth={3} />
        <rect x={tx + 24} y={BED - 10 - TRAIN.h + 40} width={70} height={80} rx={10} fill="#151514" />
      </g>
      <Tag x={TRAIN.stop - 10} y={BED - TRAIN.h - 50} s="TREN" o={g} />
      <Tag x={PLAT.x1 + 10} y={BED - TRAIN.h - 16} s="JARAK, ARAH: TIDAK DINYATAKAN" o={g * 0.85} c="#A9A8A2" />
      <g opacity={officer}>
        <Figure x={ox} y={PLAT.top} rot={0} tone={OFFICER} />
      </g>
      <Tag x={ox - 120} y={PLAT.top + 130} s="PEGAWAI STESEN" o={officer} c={OFFICER} />
      <Figure x={fx} y={fy} rot={rot} tone={INK} />
    </svg>
  );
};

export const Platform: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HERO_S, 0.45, 0.35);
  if (k <= 0) return null;
  const g = prog(T, GROUP.at, GROUP.at + 0.5, ARRIVE);
  const r1 = prog(T, ROW1.at, ROW1.at + 0.4, ARRIVE);
  const r3 = prog(T, ROW3.at, ROW3.at + 0.4, ARRIVE);
  const now = T >= ROW3.at ? 3 : T >= GROUP.at ? 2 : 1;
  const row = (on: boolean): React.CSSProperties => ({fontFamily: SANS, fontWeight: on ? 800 : 600, fontSize: on ? 34 : 26, lineHeight: 1.18, color: INK, opacity: on ? 1 : 0.5});
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>KERINCHI, LALUAN KELANA JAYA</div>
      <div style={{position: 'absolute', left: 112, top: 452, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: '#0C0C0B', background: '#CFCDC5', padding: '2px 10px'}}>ILUSTRASI</div>
      {/* PIES status chip, away from the figure */}
      <div style={{position: 'absolute', left: 300, top: 446, opacity: g, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(5,5,5,0.9)', border: `2px solid ${RED}`, padding: '8px 16px'}}>
        <div style={{width: 16, height: 16, borderRadius: 8, background: RED}} />
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.5, color: INK}}>PIES: DIAKTIFKAN</div>
      </div>
      <Drawing T={T} />
      <div style={{position: 'absolute', left: 112, top: 905, width: 820}}>
        <div style={{...row(now === 1), opacity: r1, display: now >= 2 ? 'none' : undefined}}>
          <span style={{color: AMBER}}>{ROW1.time}: </span>
          {ROW1.text}
        </div>
        {g > 0 && now < 3 ? (
          <div style={{marginTop: 0, opacity: g}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: AMBER}}>{GROUP.head}</div>
            {GROUP.items.map((s) => (
              <div key={s} style={{...row(now === 2), opacity: 1, fontSize: now > 1 ? 31 : 26, marginTop: 2}}>{`• ${s}`}</div>
            ))}
          </div>
        ) : null}
        {r3 > 0 ? <div style={{...row(now === 3), opacity: r3, marginTop: 0}}>{ROW3.text}</div> : null}
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: '#A9A8A2', marginTop: 12, opacity: prog(T, 1.2, 1.6)}}>SUMBER: KENYATAAN RAPID KL, 27 NOV (KOSMO, THE STAR). "PITAM" IKUT LAPORAN AKHBAR</div>
      </div>
    </div>
  );
};

/** A compact text card inside the stage (y 412 to ~1080, the head block sits below it). */
export type CardRow = {at: number; node: React.ReactNode};
export const StageCard: React.FC<{T: number; dur: number; kick: string; rows: CardRow[]; top?: number}> = ({T, dur, kick, rows, top = 470}) => {
  const k = life(T, 0, dur, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>{kick}</div>
      <div style={{position: 'absolute', left: 112, top, width: 800, display: 'flex', flexDirection: 'column', gap: 22}}>
        {rows.map((r, i) => {
          const v = prog(T, r.at, r.at + 0.4, ARRIVE);
          return (
            <div key={i} style={{opacity: v, transform: `translateY(${(1 - v) * 10}px)`, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.2, letterSpacing: -0.6, color: INK}}>{r.node}</div>
          );
        })}
      </div>
    </div>
  );
};
