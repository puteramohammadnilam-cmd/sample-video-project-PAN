// RADAR PLKN, 16 Nov 2026: the hero is a real-date calendar (month pages, Monday first). Siri 4/2026 ran 3 Okt to 16 Nov = 45 days
// (solid amber). Zahid's 90 and 180 days are drawn as hollow dashed runs, counted by PAKSI as if they started on the same day
// (3 Okt): day 90 = 31 Dis 2026, day 180 = 31 Mac 2027 (checked with `cal`, research/radar_plkn_facts.md). No counter ever rolls
// to 180: the run is painted day by day and the stamp says the date. The camera slides down the pages, one month at a time.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL} from '../hpg/Targets';

const DARK = '#050505';
const MONTHS = ['JANUARI', 'FEBRUARI', 'MAC', 'APRIL', 'MEI', 'JUN', 'JULAI', 'OGOS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DISEMBER'];
const DOW = ['ISN', 'SEL', 'RAB', 'KHA', 'JUM', 'SAB', 'AHD']; // Monday first
const PAGES: {y: number; m: number}[] = [
  {y: 2026, m: 9},
  {y: 2026, m: 10},
  {y: 2026, m: 11},
  {y: 2027, m: 0},
  {y: 2027, m: 1},
  {y: 2027, m: 2},
];
const START = Date.UTC(2026, 9, 3); // Siri 4/2026, day 1 (Saturday)
export const dayNo = (y: number, m: number, d: number) => Math.round((Date.UTC(y, m, d) - START) / 864e5) + 1;
export const LAST = {solid: 45, d90: 90, d180: 180}; // 16 Nov, 31 Dis, 31 Mac

const X = 64;
const W = 880;
const COL = W / 7;
const ROW = 80;
const PAGE_H = 770; // slide distance between pages
const CHIP_Y = 372;
const HEAD_Y = 414;
const DOW_Y = 494;
const GRID_Y = 532;
const STATUS_Y = 1024;
export const CAL_TOP = 404; // scrim and window start

const mono = (size: number, color: string): React.CSSProperties => ({fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const life = (t: number, a: number, b: number, i = 0.3, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

type Kind = 'none' | 'solid' | 'd90' | 'd180';
const kindOf = (n: number): Kind => (n < 1 ? 'none' : n <= LAST.solid ? 'solid' : n <= LAST.d90 ? 'd90' : n <= LAST.d180 ? 'd180' : 'none');
const STAMPS: Record<number, string> = {1: 'MULA', 45: 'HARI 45', 90: 'HARI 90', 180: 'HARI 180'};

/** Timeline of one calendar phase, in seconds since the phase starts. */
export type Phase = {
  chip: string;
  /** continuous page index (0 = Okt 2026 ... 5 = Mac 2027) */
  page: (s: number) => number;
  /** 0..1 progress of the painted run on a page, for the solid and hollow kinds */
  paint: (pageIdx: number, kind: 'solid' | 'hollow', s: number) => number;
  /** seconds at which the stamp on day n lands */
  stamp: Record<number, number>;
  status: {from: number; to: number; text: string; hot?: string}[];
  statusPx: number;
  /** a big stamp laid over the grid */
  big?: {from: number; text: string};
  len: number;
};

const slide = (s: number, a: number, b: number, from: number, to: number) => from + (to - from) * prog(s, a, b, CAMERA);

const Cell: React.FC<{y: number; m: number; d: number; col: number; row: number; paintSolid: number; paintHollow: number; rank: number; total: number; stampK: number}> = ({y, m, d, col, row, paintSolid, paintHollow, rank, total, stampK}) => {
  const n = dayNo(y, m, d);
  const kind = kindOf(n);
  const p = kind === 'solid' ? paintSolid : kind === 'none' ? 0 : paintHollow;
  const on = kind !== 'none' && p * total > rank + 0.5 ? 1 : 0;
  const st = STAMPS[n];
  const stamped = st && kind !== 'none' && stampK > 0;
  const hollow = kind === 'd90' || kind === 'd180';
  const edge = kind === 'd180' ? 'rgba(255,176,0,0.62)' : AMBER;
  return (
    <div style={{position: 'absolute', left: col * COL, top: row * ROW, width: COL, height: ROW, boxSizing: 'border-box', padding: 3}}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          borderTop: '2px solid rgba(242,240,232,0.16)',
          background: on && kind === 'solid' ? AMBER : on && hollow ? 'rgba(255,176,0,0.1)' : 'transparent',
          outline: on && hollow ? `3px dashed ${edge}` : 'none',
          outlineOffset: -3,
        }}
      >
        <div style={{position: 'absolute', left: 8, top: 4, fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1, color: on && kind === 'solid' ? DARK : on ? INK : 'rgba(242,240,232,0.62)'}}>{d}</div>
        {stamped ? (
          <div style={{position: 'absolute', left: 4, bottom: 4, ...mono(19, kind === 'solid' ? DARK : AMBER), letterSpacing: 0, opacity: stampK, transform: `scale(${1 + 0.35 * (1 - stampK)})`, transformOrigin: 'left bottom'}}>{st}</div>
        ) : null}
      </div>
    </div>
  );
};

const Page: React.FC<{idx: number; s: number; phase: Phase}> = ({idx, s, phase}) => {
  const {y, m} = PAGES[idx];
  const first = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7; // Monday = 0
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const solidDays = Array.from({length: count}, (_, i) => i + 1).filter((d) => kindOf(dayNo(y, m, d)) === 'solid');
  const hollowDays = Array.from({length: count}, (_, i) => i + 1).filter((d) => ['d90', 'd180'].includes(kindOf(dayNo(y, m, d))));
  const pS = phase.paint(idx, 'solid', s);
  const pH = phase.paint(idx, 'hollow', s);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: HEAD_Y, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, letterSpacing: -1.5, color: INK, whiteSpace: 'nowrap'}}>
        {MONTHS[m]} <span style={{color: LBL}}>{y}</span>
      </div>
      <div style={{position: 'absolute', left: X, top: DOW_Y, width: W, display: 'flex'}}>
        {DOW.map((w) => (
          <div key={w} style={{width: COL, ...mono(22, LBL)}}>
            {w}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X, top: GRID_Y, width: W, height: 6 * ROW}}>
        {Array.from({length: count}, (_, i) => i + 1).map((d) => {
          const k = kindOf(dayNo(y, m, d));
          const list = k === 'solid' ? solidDays : hollowDays;
          const n = dayNo(y, m, d);
          const at = phase.stamp[n];
          const stampK = at === undefined ? 0 : prog(s, at, at + 0.45, STAMP);
          return <Cell key={d} y={y} m={m} d={d} col={(first + d - 1) % 7} row={Math.floor((first + d - 1) / 7)} paintSolid={pS} paintHollow={pH} rank={Math.max(0, list.indexOf(d))} total={list.length} stampK={stampK} />;
        })}
      </div>
    </>
  );
};

export const Cal: React.FC<{t: number; from: number; phase: Phase}> = ({t, from, phase}) => {
  const to = from + phase.len;
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const pg = phase.page(s);
  const near = [Math.floor(pg), Math.ceil(pg)].filter((v, i, a) => a.indexOf(v) === i && v >= 0 && v < PAGES.length);
  const big = phase.big;
  const bigK = big ? prog(s, big.from, big.from + 0.5, STAMP) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1130, background: 'rgba(5,5,5,0.9)'}} />
      <div style={{position: 'absolute', left: X, top: CHIP_Y, ...mono(24, AMBER)}}>{phase.chip}</div>
      <div style={{position: 'absolute', left: 0, top: CAL_TOP, width: 1080, height: STATUS_Y - CAL_TOP - 6, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -CAL_TOP}}>
          {near.map((idx) => (
            <div key={idx} style={{position: 'absolute', left: 0, top: (idx - pg) * PAGE_H}}>
              <Page idx={idx} s={s} phase={phase} />
            </div>
          ))}
        </div>
      </div>
      {big ? (
        <div style={{position: 'absolute', left: 90, top: 700, opacity: bigK, transform: `rotate(-5deg) scale(${1 + 0.4 * (1 - bigK)})`, transformOrigin: 'center', border: `6px solid ${AMBER}`, background: 'rgba(5,5,5,0.9)', padding: '10px 28px'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 78, lineHeight: 1, letterSpacing: -1.5, color: AMBER, whiteSpace: 'nowrap'}}>{big.text}</div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- phase A: what exists today (Okt, Nov, 45 days solid) ----------
export const PHASE_A: Phase = {
  chip: 'PLKN SIRI 4/2026: TARIKH SEBENAR',
  len: 5.2,
  statusPx: 48,
  page: (s) => slide(s, 2.4, 3.0, 0, 1),
  paint: (idx, kind, s) => (kind !== 'solid' ? 0 : idx === 0 ? prog(s, 0.5, 1.3, CAMERA) : idx === 1 ? prog(s, 3.2, 3.8, CAMERA) : 0),
  stamp: {1: 0.8, 45: 3.9},
  status: [
    {from: 0.3, to: 2.4, text: 'Kumpulan terakhir 2026 mula 3 Okt', hot: '3 Okt'},
    {from: 3.8, to: 5.2, text: 'Tamat 16 Nov: 45 hari', hot: '45 hari'},
  ],
};

// ---------- phase B: the proposal as hollow runs (Nov, Dis, Jan, Feb, Mac) ----------
export const PHASE_B: Phase = {
  chip: 'CONTOH SAHAJA: KALAU LATIHAN MULA 3 OKT',
  len: 9.2,
  statusPx: 44,
  page: (s) => 1 + slide(s, 1.6, 2.1, 0, 1) + slide(s, 4.5, 4.9, 0, 1) + slide(s, 5.35, 5.75, 0, 1) + slide(s, 6.2, 6.6, 0, 1),
  paint: (idx, kind, s) => {
    if (idx === 1) return kind === 'solid' ? 1 : prog(s, 0.4, 0.9, CAMERA);
    if (kind !== 'hollow') return 0;
    if (idx === 2) return prog(s, 2.2, 2.8, CAMERA);
    if (idx === 3) return prog(s, 4.95, 5.25, CAMERA);
    if (idx === 4) return prog(s, 5.8, 6.1, CAMERA);
    if (idx === 5) return prog(s, 6.65, 7.0, CAMERA);
    return 0;
  },
  stamp: {90: 2.9, 180: 7.1},
  status: [
    {from: 2.2, to: 4.5, text: 'Kalau 90 hari: sampai 31 Dis,\nkira-kira 3 bulan', hot: '90 hari'},
    {from: 6.65, to: 9.2, text: 'Kalau 180 hari: sampai 31 Mac,\nhampir 6 bulan', hot: '180 hari'},
  ],
  big: {from: 7.8, text: 'BELUM DIPUTUSKAN'},
};

/** The status line lives in the front layer (above the text block's dark floor, which dimmed it at y ~1024). */
export const CalStatus: React.FC<{t: number; from: number; phase: Phase}> = ({t, from, phase}) => {
  const k = life(t, from, from + phase.len, 0.35, 0.3);
  const s = t - from;
  const st = phase.status.find((x) => s >= x.from && s < x.to);
  if (k <= 0 || !st) return null;
  const stK = prog(s, st.from, st.from + 0.35, ARRIVE) * (1 - prog(s, st.to - 0.25, st.to, LEAVE)) * k;
  const parts = st.hot && st.text.includes(st.hot) ? st.text.split(st.hot) : [st.text];
  return (
    <div style={{position: 'absolute', left: X, top: STATUS_Y, width: 880, opacity: stK, transform: `translateY(${(1 - stK) * 14}px)`, fontFamily: SANS, fontWeight: 800, fontSize: phase.statusPx, lineHeight: 1.06, letterSpacing: -0.8, color: INK, whiteSpace: 'pre-line'}}>
      {parts.length === 2 ? (
        <>
          {parts[0]}
          <span style={{color: AMBER}}>{st.hot}</span>
          {parts[1]}
        </>
      ) : (
        st.text
      )}
    </div>
  );
};
