// RADAR, 17 Nov 2026: 4,126 doctors left the Health Ministry (KKM) from 2024 to 30 Sep 2026, 1,280 of them specialists.
// Source: KKM written parliamentary reply dated 16 Nov to Zulkifli Ismail (PN-Jasin), The Star 17 Nov 08:30. Spec:
// research/build_17nov_batch2.md section 3. Hansard (parlimen.gov.my DR-17112026.pdf) not up yet: on screen "JAWAPAN BERTULIS 16 NOV".
// Never on screen: "brain drain", "exodus", the 21 Oct numbers, patient-impact claims, 4,126 over the grid, % turned into heads
// as a tracked destination (the grid is the recorded REASON for resigning, per 100). Open: Putrajaya orbit seal, calm dive to the
// ministry. Hero (family: unit grid): 100 doctor glyphs walk out of a door and queue behind four signs. Then the balance, the pay
// line with the Star clipping. Summary: panel. Cover A. Kit: stealth 169.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './doktorkkm/dive.json';

type LL = [number, number];
const KKM: LL = [2.94244, 101.7073]; // Kementerian Kesihatan Malaysia, Presint 1 (OpenStreetMap)
const OPEN = stateView('Putrajaya');
const LANDED = {lat: KKM[0] - 0.0012, lon: KKM[1], alt: 7, tilt: 0, head: 0};

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still Putrajaya view (calm intro)
const LAND = DIVE_FROM + 2.6;
const HERO_FROM = LAND + 2.3;

// Beat 1, unit grid (T = seconds since HERO_FROM)
const L1_B = 5.0; // line 1 (8 words) 0.2 to 5.0, line 2 (8 words) 5.0 to B1_S
const B1_S = 8.6;
const B2_S = 5.4; // 9 words
const B3_S = 4.6; // 12 words
const HERO_S = B1_S + B2_S + B3_S;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Apa patut KKM ubah supaya doktor kekal?'; // draft, user approves before final render
const STATUS: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  rows: [
    {k: 'TINGGALKAN KKM', v: '4,126 doktor, hingga 30 Sep 2026.', src: 'JAWAPAN BERTULIS KKM'},
    {k: 'TIDAK DINYATAKAN', v: 'Maksud "sebab peribadi", dan kesan pada masa menunggu pesakit.'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(STATUS.kind === 'panel' ? (STATUS.title ?? '') : '', ...(STATUS.kind === 'panel' ? STATUS.rows.flatMap((r) => [r.k, r.v]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// ---------- beat 1: the unit grid ----------
type Tier = {name: string; n: number; color: string; start: number; gap: number; ring?: boolean};
const TIERS: Tier[] = [
  {name: 'SWASTA', n: 51, color: AMBER, start: 0.3, gap: 0.05},
  {name: 'PERIBADI', n: 37, color: INK, start: 2.9, gap: 0.05},
  {name: 'LAIN-LAIN', n: 9, color: '#8A8982', start: 4.6, gap: 0.09},
  {name: 'LUAR NEGARA', n: 3, color: INK, start: 5.4, gap: 0.15, ring: true},
];
const PER_ROW = 19;
const GX = 342; // first glyph column
const GP = 32; // column pitch
const GW = 28;
const GH = 46;
const RP = 54; // row pitch
const TOP = 632; // the stage ends at y 1100: the engine's headline block owns y 1140 and below
const DOOR = {x: 36, w: 50, y: 632, h: 420};
const WALK = 0.7;
type Slot = {tier: number; i: number; x: number; y: number; at: number};
const layout = (): {slots: Slot[]; plaques: {y: number; h: number; tier: number}[]} => {
  let y = TOP;
  const slots: Slot[] = [];
  const plaques: {y: number; h: number; tier: number}[] = [];
  TIERS.forEach((tr, ti) => {
    const rows = Math.ceil(tr.n / PER_ROW);
    plaques.push({y, h: rows * RP - (RP - GH), tier: ti});
    for (let i = 0; i < tr.n; i++) slots.push({tier: ti, i, x: GX + (i % PER_ROW) * GP, y: y + Math.floor(i / PER_ROW) * RP, at: tr.start + i * tr.gap});
    y += rows * RP + 14;
  });
  return {slots, plaques};
};
const {slots: SLOTS, plaques: PLAQUES} = layout();
const DOOR_Y = TOP + DOOR.h / 2 - GH / 2;

const Doc: React.FC<{color: string; x: number; y: number; k: number}> = ({color, x, y, k}) => (
  <svg width={GW} height={GH} viewBox="0 0 34 58" style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, k * 4)}}>
    <circle cx={17} cy={8.5} r={8.5} fill={color} />
    <rect x={3} y={19} width={28} height={28} rx={8} fill={color} />
    <rect x={7} y={44} width={9} height={14} rx={3} fill={color} />
    <rect x={18} y={44} width={9} height={14} rx={3} fill={color} />
    <rect x={15} y={19} width={4} height={14} fill="#050505" opacity={0.55} />
  </svg>
);

const Grid: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B1_S, 0.45, 0.35);
  if (k <= 0) return null;
  const ringK = prog(T, 6.5, 7.1, ARRIVE);
  const luarSlots = SLOTS.filter((s) => s.tier === 3);
  const lp = PLAQUES[3];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 590, ...kick, fontSize: 26, color: INK}}>SEBAB DIREKOD, SETIAP 100 YANG LETAK JAWATAN</div>
      <div style={{position: 'absolute', left: DOOR.x, top: 596, width: DOOR.w, textAlign: 'center', ...kick, color: AMBER, fontSize: 26}}>KKM</div>
      <div style={{position: 'absolute', left: DOOR.x, top: DOOR.y, width: DOOR.w, height: DOOR.h, background: '#15191C', border: '3px solid #3A3A38', borderRadius: '10px 0 0 10px'}} />
      <div style={{position: 'absolute', left: DOOR.x + 10, top: DOOR_Y - 18, width: DOOR.w - 4, height: GH + 36, background: 'linear-gradient(90deg, rgba(255,176,0,0.55), rgba(255,176,0,0))', borderRadius: 4}} />
      {PLAQUES.map((p, i) => {
        const tr = TIERS[i];
        const arrived = SLOTS.filter((s) => s.tier === i && T >= s.at + WALK).length;
        const shown = prog(T, tr.start - 0.1, tr.start + 0.3, ARRIVE);
        const tall = p.h > 100;
        return (
          <div key={i} style={{position: 'absolute', left: 96, top: p.y, width: 232, height: p.h, background: 'rgba(5,5,5,0.88)', border: `3px solid ${tr.color === INK ? 'rgba(242,240,232,0.5)' : tr.color}`, borderRadius: 8, opacity: shown, display: 'flex', flexDirection: tall ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: tall ? 0 : 14}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: tall ? 64 : 36, lineHeight: 1, color: tr.color === '#8A8982' ? INK : tr.color, fontVariantNumeric: 'tabular-nums'}}>{arrived}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 0.5, color: INK}}>{tr.name}</div>
          </div>
        );
      })}
      {SLOTS.map((s, i) => {
        const w = prog(T, s.at, s.at + WALK, ARRIVE);
        if (w <= 0) return null;
        const x = DOOR.x + DOOR.w + (s.x - DOOR.x - DOOR.w) * w;
        const y = DOOR_Y + (s.y - DOOR_Y) * w - Math.sin(w * Math.PI) * 10;
        return <Doc key={i} color={TIERS[s.tier].color} x={x} y={y} k={w} />;
      })}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: lp.y - 8,
          width: GX + 3 * GP + 4 - 88,
          height: lp.h + 16,
          border: `4px solid ${AMBER}`,
          borderRadius: 14,
          opacity: ringK,
          boxShadow: `0 0 ${24 * ringK}px rgba(255,176,0,0.45)`,
        }}
      />
      <div style={{display: 'none'}}>{luarSlots.length}</div>
    </div>
  );
};

// ---------- beat 2: the balance ----------
const Balance: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B2_S, 0.45, 0.35);
  if (k <= 0) return null;
  const a = prog(T, 0.5, 2.3, ARRIVE);
  const b = prog(T, 1.8, 3.0, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 640, ...rise(Math.min(1, a * 3))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, letterSpacing: -4, lineHeight: 1, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{fmt(2298 * a)}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK, marginTop: 10}}>DIWARTAKAN SEBAGAI PAKAR BAHARU</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 880, ...rise(Math.min(1, b * 3))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, letterSpacing: -4, lineHeight: 1, color: INK, fontVariantNumeric: 'tabular-nums'}}>{fmt(9212 * b)}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK, marginTop: 10}}>PAKAR BERKHIDMAT, 30 SEP 2026</div>
      </div>
    </div>
  );
};

// ---------- beat 3: the pay rises + the Star clipping ----------
const STEP_H = [200, 200 * 1.08, 200 * 1.08 * 1.07]; // true scale: +8% then +7%
const Pay: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B3_S, 0.45, 0.35);
  if (k <= 0) return null;
  const steps = [
    {x: 112, label: 'SEBELUM', pct: ''},
    {x: 392, label: '1 DIS 2024', pct: '+8%'},
    {x: 672, label: '1 JAN 2026', pct: '+7%'},
  ];
  const base = 1010;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: X0, top: 640, ...kick, color: INK}}>PELARASAN GAJI PENJAWAT AWAM (SSPA)</div>
      {steps.map((s, i) => {
        const g = prog(T, 0.3 + i * 0.6, 0.9 + i * 0.6, ARRIVE);
        const h = STEP_H[i] * g;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: s.x, top: base - h, width: 240, height: h, background: i === 0 ? '#6E6D68' : AMBER, opacity: i === 0 ? 1 : 0.92}} />
            {s.pct ? <div style={{position: 'absolute', left: s.x, top: base - STEP_H[i] - 68, width: 240, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 60, color: AMBER, opacity: g}}>{s.pct}</div> : null}
            <div style={{position: 'absolute', left: s.x, top: base + 12, width: 240, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, opacity: g}}>{s.label}</div>
          </React.Fragment>
        );
      })}
      </div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [0.2, L1_B, 'IKUT JAWAPAN KKM', <>Sebab paling banyak: peluang di {amber('sektor swasta,')} 51.4%.</>],
    [L1_B, B1_S, 'IKUT JAWAPAN KKM', <>Kerja atau menetap di {amber('luar negara')} cuma 2.9%.</>],
    [B1_S + 0.1, B1_S + B2_S, 'TEMPOH SAMA', <>{amber('2,298 pegawai perubatan')} diwartakan pakar baharu. Kini {amber('9,212 pakar')} berkhidmat.</>],
    [B1_S + B2_S + 0.1, HERO_S, 'KATA KKM', <>Gaji naik {amber('8%')} pada Dis 2024, dan {amber('7%')} lagi pada Jan 2026.</>],
  ];
  return (
    <>
      {items.map(([a, b, k, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: 900, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  return (
    <>
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
          <Grid T={T} />
          <Balance T={T - B1_S} />
          <Pay T={T - B1_S - B2_S} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30);
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [36, 590, 1040, 1100];

export const doktorkkm: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 169},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'A',
    kicker: 'JAWAPAN BERTULIS PARLIMEN, DILAPORKAN 17 NOV',
    big: [{w: '4,126', s: 'a'}, {w: 'DOKTOR TINGGALKAN KKM', s: 'b'}],
    bigSize: 104,
    sub: 'Sejak 2024. Lebih separuh sebab peluang di sektor swasta, ikut jawapan KKM.',
    hero: {kind: 'image', src: 'radar/doktorkkm/cover_star.png', w: 940, top: 470, rot: -2},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: '4,126 doktor', s: 'a'}, {w: 'tinggalkan KKM', s: 'b'}],
    [{w: 'sejak 2024, termasuk 1,280 pakar.', s: 'b'}],
  ],
  brief: '1,651 pegawai perubatan kontrak dan 1,195 tetap letak jawatan, ikut jawapan bertulis KKM di Parlimen.',
  pill: 'KKM',
  sources: ['thestar.com.my (17 Nov, jawapan bertulis KKM 16 Nov)'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'KESIHATAN'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: KKM, land: LAND, place: 'KEMENTERIAN KESIHATAN', region: 'PUTRAJAYA', time: 'JAWAPAN BERTULIS 16 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Putrajaya', from: 0.15, to: 2.75, style: 'orbit', tag: 'JAWAPAN BERTULIS KKM'}],
  badges: [],
  pins: [{lat: KKM[0], lon: KKM[1], from: LAND - 0.3, to: HERO_FROM - 0.45, label: 'KKM', sub: 'JAWAPAN BERTULIS 16 NOV', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'PUTRAJAYA', at: 0.3},
      {name: 'KEMENTERIAN', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: KKM, km: 0.35, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JAWAPAN BERTULIS KEMENTERIAN KESIHATAN DI PARLIMEN, 16 NOV, DILAPORKAN THE STAR (17 NOV). KLIP BERITA: REKAAN SEMULA PAKSI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    ...[0.3, 1.0, 1.7, 2.4].map((d) => ({at: HERO_FROM + d, sfx: 'tick', vol: 0.14})),
    {at: HERO_FROM + 2.9, sfx: 'blip', vol: 0.2},
    {at: HERO_FROM + 5.4, sfx: 'blip', vol: 0.22},
    {at: HERO_FROM + 6.6, sfx: 'impact', vol: 0.24},
    {at: HERO_FROM + B1_S, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + B1_S + 0.5, sfx: 'blip', vol: 0.22},
    {at: HERO_FROM + B1_S + 2.2, sfx: 'blip', vol: 0.22},
    {at: HERO_FROM + B1_S + B2_S, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + B1_S + B2_S + 2.6, sfx: 'ping', vol: 0.2},
  ],
};

export const RadarDoktorKkm = makeRadar(doktorkkm);
