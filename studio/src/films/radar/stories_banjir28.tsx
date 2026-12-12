// RADAR, 28 Nov 2026 (for ~23:50): two flood fronts on one Saturday. Sabah: 842 people (291 families) in 4 PPS in Beaufort,
// Sook and Nabawan as of 8 pm, up from 170 at noon and 534 at 4 pm (JPBN Sabah via Bernama, Sinar 21:19). KL: flash floods in
// Sentul, Setapak, Kampung Baru (Bernama via FMT 18:57): driver rescued from a trapped car near Sentul Medical Centre (call
// 4.01 pm, no injury); a parked car swept away in front of The Face Suites, Jalan Sultan Ismail (call 3.45 pm, owner not
// inside; JBPM KL via Kosmo 17:58). Shah Alam = Threads videos only, kept off. Facts: research/radar_banjir28_facts_A.md, _B.md.
// Template stories_hujan.tsx (two regions, hop). Hero: trend columns noon / 4 pm / 8 pm, rolling numbers. Cover B (Sarawak was A).
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

type LL = [number, number];
const MY = MY_VIEW;
const KL = stateView('Kuala Lumpur');
const SAB = {lat: 5.45, lon: 116.3, alt: 900, tilt: 0, head: 0};
const HOP = {lat: 4.6, lon: 109.0, alt: 6200, tilt: 0, head: 0};

const MOVE1: [number, number] = [2.2, 6.4]; // ≥3.9 s for the 80x zoom
const KL_TO = 15.0; // seal to 7.4, three chips (19 words) to 13
const PAN: [number, number] = [15.0, 22.0]; // hop halves 3.5 s each (zoom rule)
const SAB_TO = 28.4; // seal 17.0 to 19.6, three chips + head (12 words)
const TREND_AT = SAB_TO;
const TREND_S = 9.0; // 3 columns + 7 + 11 words
const SUM_FROM = TREND_AT + TREND_S;

const ASK = 'Bila patut bantuan sampai kepada 842 mangsa di Sabah?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '842 orang di 4 PPS di Sabah, setakat 8 malam.', src: 'JPBN SABAH'},
    {text: 'Dua kereta terperangkap di KL, tiada cedera.', src: 'BOMBA KL'},
  ],
  unknown: ['Angka Sabah selepas 8 malam.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 790;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

const Chip: React.FC<{name: string; note: string; sub?: string}> = ({name, note, sub}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, maxWidth: 520}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '3px 10px'}}>{note}</div>
    {sub ? <div style={{background: 'rgba(5,5,5,0.86)', color: INK, fontFamily: SANS, fontWeight: 600, fontSize: 26, padding: '4px 10px'}}>{sub}</div> : null}
  </div>
);
type Label = {name: string; note: string; sub?: string; at: LL; x: number; y: number; t0: number};
const Labels: React.FC<OverlayProps & {items: Label[]; from: number; to: number; head: string}> = ({t, proj, cover, items, from, to, head}) => {
  const k = life(t, from, to) * (1 - cover);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, top: 392, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,0.86)', padding: '8px 14px', ...rise(prog(s, 0.1, 0.4, ARRIVE), 8)}}>
        <span style={{width: 18, height: 18, borderRadius: 9, background: AMBER}} />
        <span style={{...kick, color: INK, fontSize: 24}}>{head}</span>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {items.map((it) => {
          const p = proj(it.at[0], it.at[1]);
          const a = prog(s, it.t0, it.t0 + 0.4, ARRIVE);
          return (
            <g key={it.name} opacity={a}>
              <line x1={it.x + 20} y1={it.y + 22} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
              <circle cx={p.x} cy={p.y} r={7} fill={AMBER} stroke="#fff" strokeWidth={2} />
            </g>
          );
        })}
      </svg>
      {items.map((it) => (
        <div key={it.name} style={{position: 'absolute', left: it.x, top: it.y, ...rise(prog(s, it.t0, it.t0 + 0.4, ARRIVE), 10)}}>
          <Chip name={it.name} note={it.note} sub={it.sub} />
        </div>
      ))}
    </div>
  );
};

const KL_LABELS: Label[] = [
  {name: 'JALAN SULTAN ISMAIL', note: '3.45 PTG', sub: 'Kereta dihanyutkan arus, pemilik tiada di dalam.', at: [3.1625, 101.7045], x: 112, y: 480, t0: 0.6},
  {name: 'SENTUL', note: '4.01 PTG', sub: 'Pemandu kereta terperangkap diselamatkan Bomba.', at: [3.1805, 101.6905], x: 420, y: 660, t0: 2.4},
  {name: 'KAMPUNG BARU', note: '4.34 PTG', sub: 'APM pantau Kampung Periuk.', at: [3.1655, 101.7000], x: 112, y: 860, t0: 4.2},
];
const SAB_LABELS: Label[] = [
  {name: 'BEAUFORT', note: '300 ORANG', at: [5.3473, 115.7456], x: 112, y: 500, t0: 0.6},
  {name: 'SOOK', note: '281 ORANG', at: [5.14, 116.28], x: 560, y: 520, t0: 1.3},
  {name: 'NABAWAN', note: '261 ORANG', at: [4.98, 116.44], x: 600, y: 860, t0: 2.0},
];

const Regions: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, 0.9, MOVE1[0] + 0.3) * (1 - cover);
  if (k <= 0) return null;
  const tags: {txt: string; at: LL}[] = [
    {txt: 'KUALA LUMPUR', at: [3.6, 100.9]},
    {txt: 'SABAH', at: [6.4, 116.9]},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {tags.map((g) => {
        const p = proj(g.at[0], g.at[1]);
        return (
          <div key={g.txt} style={{position: 'absolute', left: p.x - 120, width: 240, top: p.y - 16, textAlign: 'center'}}>
            <span style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '3px 10px'}}>{g.txt}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- hero: the Sabah count at noon, 4 pm, 8 pm, columns to scale ----------
const STEPS = [
  {time: '12 TGH', n: 170, at: 0.6},
  {time: '4 PTG', n: 534, at: 1.6},
  {time: '8 MLM', n: 842, at: 2.6},
];
const COL_BASE = 1000;
const COL_H = 290;
const Trend: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TREND_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - TREND_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 456, ...kick}}>MANGSA DI PPS, SABAH · SABTU 28 NOV · JPBN SABAH</div>
      <div style={{position: 'absolute', left: X0, top: 500, width: W0, ...said(50)}}>
        Bertambah <span style={{color: AMBER}}>hampir lima kali ganda</span> sejak tengah hari.
      </div>
      {STEPS.map((c, i) => {
        const g = prog(s, c.at, c.at + 0.9, ARRIVE);
        const h = (c.n / 842) * COL_H * g;
        const x = X0 + 30 + i * 260;
        const hot = i === STEPS.length - 1;
        return (
          <div key={c.time}>
            <div style={{position: 'absolute', left: x, top: COL_BASE - h, width: 170, height: h, background: hot ? AMBER : INK, opacity: hot ? 1 : 0.75}} />
            <div style={{position: 'absolute', left: x - 20, width: 210, top: COL_BASE - h - 62, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 52, color: hot ? AMBER : INK, opacity: Math.min(1, g * 2)}}>
              {(g > 0.995 ? c.n : Math.round(c.n * g)).toLocaleString('en-US')}
            </div>
            <div style={{position: 'absolute', left: x - 20, width: 210, top: COL_BASE + 12, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL, opacity: prog(s, 0.3, 0.6)}}>{c.time}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: COL_BASE + 56, width: W0, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: INK, opacity: prog(s, 3.8, 4.3, ARRIVE)}}>
        291 keluarga, termasuk 313 kanak-kanak dan bayi.
      </div>
    </div>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={MOVE1[0]} />
    <Regions {...p} />
    <Labels {...p} items={KL_LABELS} from={MOVE1[1] + 0.4} to={KL_TO} head="KUALA LUMPUR, SABTU PETANG · LOKASI ANGGARAN" />
    <Labels {...p} items={SAB_LABELS} from={PAN[1] - 0.4} to={SAB_TO} head="SABAH, SETAKAT 8 MALAM · 4 PPS" />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, TREND_AT, SUM_FROM)} />
    <Trend t={t} />
  </>
);

const SEL_PATCH = statePatch('Selangor');
const KL_PATCH = statePatch('Kuala Lumpur');
const SAB_PATCH = statePatch('Sabah');

export const banjir28: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  // map: 'hd' off: no mid-zoom texture between seasia and the state patches tonight (midnight deadline)
  kit: {style: 'tactical', seed: 247},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'B',
    kicker: 'BANJIR, SABTU 28 NOV',
    big: [{w: '842 ORANG', s: 'a'}, {w: 'DI PPS SABAH'}],
    bigSize: 130,
    sub: 'Banjir kilat juga landa Kuala Lumpur pada petang yang sama.',
    hero: {kind: 'map', pose: {...SAB, lat: SAB.lat + 0.35, alt: 1100}, hl: {'states/sabah_mask.png': 0.12}},
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: '842 orang di PPS di Sabah,', s: 'a'}],
    [{w: 'banjir kilat di Kuala Lumpur.', s: 'b'}],
  ],
  brief: 'Dua banjir, satu hari. Angka Sabah setakat 8 malam Sabtu.',
  pill: 'BOMBA, JPBN',
  sources: ['sinarharian.com.my (28 Nov, 9.19 mlm, Bernama)', 'freemalaysiatoday.com (28 Nov, 6.57 ptg, Bernama)', 'kosmo.com.my (28 Nov, 5.58 ptg)'],
  barcode: ['PAKSI\\RADAR', '28.11.2026', 'KL, SABAH'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}, SEL_PATCH, KL_PATCH, SAB_PATCH],
  hl: {
    'seasia_malaysia.png': (t) => 0.3 * prog(t, 0.1, 0.8, ARRIVE) * (1 - prog(t, MOVE1[0], MOVE1[1], LEAVE)),
    'states/sabah_mask.png': (t) => 0.18 * prog(t, PAN[1], PAN[1] + 0.6, ARRIVE),
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE1[0], ...MY},
    {t: MOVE1[1], ...KL},
    {t: KL_TO, ...KL, alt: KL.alt * 0.92},
    {t: (PAN[0] + PAN[1]) / 2, ...HOP},
    {t: PAN[1], ...SAB},
    {t: SAB_TO, ...SAB, lon: SAB.lon + 0.05, alt: SAB.alt * 0.95},
    {t: DUR, ...SAB, lon: SAB.lon + 0.15, alt: SAB.alt * 0.85},
  ],
  seals: [
    {place: 'Kuala Lumpur', from: MOVE1[1], to: MOVE1[1] + 2.6},
    {place: 'Sabah', from: PAN[1], to: PAN[1] + 2.6},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JPBN SABAH VIA BERNAMA (SINAR HARIAN, 28 NOV 9.19 MLM); BOMBA DAN APM VIA BERNAMA (FMT, 28 NOV); BOMBA KL VIA KOSMO. LOKASI ANGGARAN. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: MOVE1[0] + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: MOVE1[1], sfx: 'ping', vol: 0.3},
    ...KL_LABELS.map((l) => ({at: MOVE1[1] + 0.4 + l.t0, sfx: 'tick', vol: 0.26})),
    {at: PAN[0] + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: PAN[1], sfx: 'ping', vol: 0.3},
    ...SAB_LABELS.map((l) => ({at: PAN[1] - 0.4 + l.t0, sfx: 'tick', vol: 0.26})),
    ...STEPS.map((c) => ({at: TREND_AT + c.at, sfx: 'tick', vol: 0.3})),
    {at: TREND_AT + 2.6, sfx: 'impact', vol: 0.34},
  ],
};

export const RadarBanjir28 = makeRadar(banjir28);
