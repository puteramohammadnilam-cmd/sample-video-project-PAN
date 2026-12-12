import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Brackets, clamp, ease, pop, smooth} from '../../components/lab/hud';
import {Stamp} from '../radar/fxBold';
import {ramp} from '../radar/ui';

// Greenpeace fact sheet p26 (research/jerebu_syarikat_facts.md): the 20 oil palm concessions with the most haze-source
// points, Aug to 1 Okt 2026. Group shown where the table gives one, else the concession name. KLK is the only Malaysian group.
type Row = {name: string; pts: number; my?: boolean};
const ROWS: Row[] = [
  {name: 'Makin', pts: 52},
  {name: 'Bumitama', pts: 48},
  {name: 'Palma Agro Lestari', pts: 40},
  {name: 'PT Abadi Mulia Sentosa', pts: 32},
  {name: 'Eagle High', pts: 32},
  {name: 'Central Cipta Murdaya', pts: 31},
  {name: 'Best Agro Plantation', pts: 29},
  {name: 'PT Sebukit Inter Nusa', pts: 26},
  {name: 'Austindo Nusantara Jaya', pts: 25},
  {name: 'Tunas Baru Lampung', pts: 20},
  {name: 'Pasifik Agro Sentosa', pts: 19},
  {name: 'KLK (PT MJSP)', pts: 19, my: true},
  {name: 'PT Campang Tiga', pts: 19},
  {name: 'Barito Pacific', pts: 18},
  {name: 'Goodhope Asia', pts: 17},
  {name: 'Mugan', pts: 14},
  {name: 'Kop. Tanjung Pawan Mandiri', pts: 12},
  {name: 'Cempaka Mas Abadi', pts: 11},
  {name: 'PT Sinar Fajar Dua Ribu Lestari', pts: 10},
  {name: 'PT Cipta Karsa Kahuripan', pts: 10},
];
const KLK = ROWS.findIndex((r) => r.my);
const TOP = 652;
const PITCH = 40;
const BAR_X = 520;
const BAR_W = 360;
export const BOARD = {rows: 0.3, klk: 2.9} as const;
export const BOARD2 = {sweep: 0.5, stamp: 2.2, top: 3.3} as const;

const FlagDot: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
    <Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{width: size * 0.72, height: size * 0.72, objectFit: 'contain'}} />
  </div>
);

/** One table, two readings: phase 'ya' lights KLK only; phase 'tapi' lights the 19 others and the #1 row. */
const Leaderboard: React.FC<{t: number; phase: 'ya' | 'tapi'}> = ({t, phase}) => {
  const ya = phase === 'ya';
  const klkK = ya ? ease(t, BOARD.klk, BOARD.klk + 0.4) : 1;
  const swing = ya ? 0 : smooth(t, 0, 3.0);
  const topK = ya ? 0 : pop(t, BOARD2.top, BOARD2.top + 0.35);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, perspective: 2400}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 1050px', transform: `rotateX(${ya ? 14 - 10 * ease(t, 0, 2.5) : 4}deg) rotateY(${ya ? -10 + 8 * ease(t, 0, 2.5) : -2 + 9 * swing}deg) scale(${ya ? 0.96 + 0.04 * ease(t, 0, 2.5) : 1 - 0.03 * swing})`}}>
        <div style={{position: 'absolute', left: 72, top: TOP - 44, fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: C.mid}}>KONSESI SAWIT, TITIK SUMBER ASAP (OGOS HINGGA 1 OKT)</div>
        {ROWS.map((r, i) => {
          const enter = ya ? ease(t, BOARD.rows + i * 0.07, BOARD.rows + i * 0.07 + 0.5) : 1;
          const lit = r.my ? klkK : ya ? 0 : ease(t, BOARD2.sweep + (i > KLK ? i - 1 : i) * 0.06, BOARD2.sweep + (i > KLK ? i - 1 : i) * 0.06 + 0.25);
          const dimmed = ya ? 1 - 0.6 * klkK * (r.my ? 0 : 1) : r.my ? 0.55 : 0.35 + 0.65 * lit;
          const y = TOP + i * PITCH;
          const isTop = i === 0 && !ya;
          const barCol = r.my ? (ya ? ACCENT : 'transparent') : ya ? '#5E5D58' : lit > 0.5 ? C.ink : '#3A3A37';
          return (
            <div key={r.name} style={{position: 'absolute', left: 72, top: y, width: W - 144, height: PITCH - 6, display: 'flex', alignItems: 'center', opacity: enter * dimmed, transform: `translateX(${(1 - enter) * -40}px)`}}>
              <div style={{width: 44, fontFamily: MONO, fontSize: 18, color: r.my ? ACCENT : C.mid}}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{width: BAR_X - 72 - 44 - 16, fontFamily: SANS, fontSize: 24, fontWeight: r.my ? 800 : 600, color: r.my ? ACCENT : C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{r.name}</div>
              <div style={{position: 'absolute', left: BAR_X - 72, top: 6, height: PITCH - 18, width: (BAR_W * r.pts * enter) / 52, background: barCol, border: r.my && !ya ? `2px solid ${ACCENT}` : 'none', boxSizing: 'border-box', boxShadow: r.my && ya ? '0 0 30px rgba(255,176,0,0.5)' : isTop && topK > 0 ? `0 0 0 ${3 * topK}px ${ACCENT}` : 'none'}} />
              <div style={{position: 'absolute', left: BAR_X - 72 + (BAR_W * r.pts) / 52 + 12, fontFamily: MONO, fontSize: 21, fontWeight: 500, color: r.my || isTop ? ACCENT : C.ink, opacity: enter}}>{r.pts}</div>
            </div>
          );
        })}
        {klkK > 0 ? (
          <>
            <Brackets x={60} y={TOP + KLK * PITCH - 8} w={W - 120} h={PITCH + 8} size={18} o={ya ? klkK : 0.5} />
            <div style={{position: 'absolute', left: BAR_X + (BAR_W * 19) / 52 + 60, top: TOP + KLK * PITCH - 16, opacity: klkK, transform: `scale(${0.6 + 0.4 * klkK})`, transformOrigin: '0 50%', display: 'flex', alignItems: 'center', gap: 10}}>
              <FlagDot size={56} />
              <div style={{fontFamily: MONO, fontSize: 18, color: ACCENT, lineHeight: 1.2}}>KUMPULAN<br />MALAYSIA</div>
            </div>
          </>
        ) : null}
        {topK > 0 ? (
          <div style={{position: 'absolute', left: BAR_X + BAR_W + 60, top: TOP - 12, opacity: topK, fontFamily: MONO, fontSize: 18, color: ACCENT, lineHeight: 1.2}}>NO. 1<br />52 TITIK</div>
        ) : null}
      </div>
    </div>
  );
};

export const Board: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return <Leaderboard t={(frame - at(id)) / fps} phase="ya" />;
};

export const Board2: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const n = Math.round(19 * ramp(t, BOARD2.sweep, BOARD2.sweep + 19 * 0.06 + 0.25));
  return (
    <AbsoluteFill>
      <Leaderboard t={t} phase="tapi" />
      <div style={{position: 'absolute', left: 700, top: 860}}>
        <Stamp text="BUKAN MALAYSIA" k={interpolate(t, [BOARD2.stamp, BOARD2.stamp + 0.35], [0, 1], clamp)} size={52} rot={-7} />
      </div>
      <div style={{position: 'absolute', left: 72, top: TOP + 20 * PITCH + 10, display: 'flex', alignItems: 'baseline', gap: 16, opacity: ease(t, BOARD2.sweep, BOARD2.sweep + 0.3)}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: -2}}>{n}</span>
        <span style={{fontFamily: MONO, fontSize: 22, color: C.mid}}>DARIPADA 20 BUKAN KUMPULAN MALAYSIA</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L07: the 10 most-burned concessions in Kalimantan, Jan to Jul 2026 (The Jakarta Post, 11 Sep 2026) ----------
type Tile = {name: string; ha: number; owner: string};
const TILES: Tile[] = [
  {name: 'PT Arrtu Energie Resources', ha: 978, owner: 'Tempatan'},
  {name: 'PT Mitra Andalan Sejahtera', ha: 802, owner: 'Tempatan'},
  {name: 'PT Lestari Alam Raya', ha: 710, owner: 'Tempatan'},
  {name: 'PT Laman Mining', ha: 640, owner: 'Tidak dinyatakan'},
  {name: 'PT Hutan Ketapang Industri', ha: 629, owner: 'Singapura'},
  {name: 'PT Sumatera Unggul Makmur II', ha: 573, owner: 'Tidak dinyatakan'},
  {name: 'PT Mayangkara Tanaman Industri', ha: 556, owner: 'Jepun'},
  {name: 'PT Buana Megatama Jaya', ha: 546, owner: 'Pembekal APP'},
  {name: 'PT Sebukit Inter Nusa', ha: 526, owner: 'Tidak dinyatakan'},
  {name: 'PT Limpah Sejahtera', ha: 519, owner: 'Singapura'},
];
const T_TOP = 650;
const T_H = 142;
const T_W = 456;
export const BURN = {tiles: 0.3, scan: [1.6, 4.0] as [number, number], zero: 4.3} as const;

const Ember: React.FC<{size: number; seed: number; t: number}> = ({size, seed, t}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0}}>
    <defs>
      <radialGradient id={`em${seed}`} cx="45%" cy="55%">
        <stop offset="0" stopColor="#FFB000" stopOpacity={0.9} />
        <stop offset="0.45" stopColor="#7A3A00" stopOpacity={0.9} />
        <stop offset="1" stopColor="#1A1A18" />
      </radialGradient>
    </defs>
    <rect width={100} height={100} fill={`url(#em${seed})`} />
    {Array.from({length: 14}, (_, i) => {
      const a = Math.sin(seed * 9.1 + i * 3.7) * 0.5 + 0.5;
      const b = Math.sin(seed * 4.3 + i * 7.9) * 0.5 + 0.5;
      return <circle key={i} cx={8 + a * 84} cy={8 + b * 84} r={2 + 2 * a} fill="#FFE2A0" opacity={0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 6 + i))} />;
    })}
  </svg>
);

export const Burn10: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const scanY = T_TOP - 10 + (5 * T_H + 20) * ramp(t, BURN.scan[0], BURN.scan[1]);
  const scanOn = t > BURN.scan[0] && t < BURN.scan[1] + 0.2;
  const zero = pop(t, BURN.zero, BURN.zero + 0.35);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: T_TOP - 44, fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: C.mid}}>KAWASAN TERBAKAR, KALIMANTAN, JAN HINGGA JUL 2026</div>
      {TILES.map((tl, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 72 + col * (T_W + 24);
        const y = T_TOP + row * T_H;
        const k = ease(t, BURN.tiles + i * 0.08, BURN.tiles + i * 0.08 + 0.4);
        const scanned = t > BURN.scan[0] && scanY > y + T_H / 2;
        const side = 40 + 76 * Math.sqrt(tl.ha / 978);
        return (
          <div key={tl.name} style={{position: 'absolute', left: x, top: y, width: T_W, height: T_H - 14, opacity: k, transform: `scale(${0.9 + 0.1 * k})`, background: 'rgba(255,255,255,0.04)', border: `1px solid ${scanned ? 'rgba(255,176,0,0.55)' : 'rgba(255,255,255,0.12)'}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', boxSizing: 'border-box'}}>
            <div style={{width: 116, display: 'flex', justifyContent: 'center'}}>
              <Ember size={side} seed={i + 1} t={t} />
            </div>
            <div style={{flex: 1, minWidth: 0}}>
              <div style={{fontFamily: SANS, fontSize: 42, fontWeight: 800, color: C.ink, lineHeight: 1, letterSpacing: -1}}>
                {tl.ha} <span style={{fontSize: 22, fontWeight: 600, color: C.mid}}>ha</span>
              </div>
              <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{tl.name}</div>
              <div style={{display: 'inline-block', marginTop: 8, fontFamily: MONO, fontSize: 16, letterSpacing: 1, padding: '2px 8px', color: scanned ? C.bg : C.ink, background: scanned ? C.ink : 'transparent', border: `1px solid ${C.ink}`}}>{tl.owner.toUpperCase()}</div>
            </div>
          </div>
        );
      })}
      {scanOn ? (
        <div style={{position: 'absolute', left: 60, width: W - 120, top: scanY, height: 4, background: ACCENT, boxShadow: '0 0 30px 8px rgba(255,176,0,0.45)'}}>
          <div style={{position: 'absolute', right: 0, top: -30, fontFamily: MONO, fontSize: 18, color: ACCENT, letterSpacing: 2}}>CARI SYARIKAT MALAYSIA</div>
        </div>
      ) : null}
      {zero > 0 ? (
        <div style={{position: 'absolute', left: 72, top: T_TOP + 5 * T_H + 8, display: 'flex', alignItems: 'center', gap: 20, background: 'rgba(5,5,5,0.94)', border: `3px solid ${ACCENT}`, padding: '10px 24px 10px 12px', transform: `scale(${1.4 - 0.4 * zero})`, transformOrigin: '0 50%', opacity: Math.min(1, zero * 3)}}>
          <FlagDot size={64} />
          <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 800, color: C.ink}}>SYARIKAT MALAYSIA</div>
          <div style={{fontFamily: SANS, fontSize: 84, fontWeight: 800, color: ACCENT, lineHeight: 1}}>0</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
