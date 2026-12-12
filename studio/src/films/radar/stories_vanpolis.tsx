// RADAR, 18 Nov 2026: Tue 17 Nov ~11.35 am a police van with 11 personnel (IPK Perak to Melaka, to collect police vehicles loaned
// for the Melaka state election) crashed at KM 352 PLUS southbound near Tapah after its rear-left tyre burst, police say. L/Kpl
// Muhammad Shahrul Alif Yaacob, 26, died; 4 seriously hurt, 6 lightly. All Sinar Harian (Perak police chief Datuk Mohd Alwi
// Zainal Abidin), SECONDARY. Facts: research/radar_vanpolis_facts.md. Spec: research/plan_18nov_batch.md section 1.
// LOCATION: OSM has no KM posts on this stretch. Fact check 18 Nov: KM 352 is NOT near Tapah town (Tapah I/C ~KM 327, Bidor ~340.3,
// Sungkai ~353.8; a 2023 crash at KM 352.1 was handled by Bidor fire station). Target = E1 southbound ~1.8 km north of the Sungkai
// interchange (Overpass node 3.9900,101.3199 / way 144869374, point 4.0034,101.3168), so the pin says "LOKASI ANGGARAN". Never: speed, driver, "kecuaian", detainees, widow photo, graphic words. Cover B. Kit: stealth 170.
// Hero (family JOURNEY STRIP): IPK Perak to Melaka rail, van stops at the KM 352 plate; Sinar photo with line 3; tally; tribute.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './vanpolis/dive.json';

type LL = [number, number];
const KM352: LL = [4.0034, 101.3168]; // E1 southbound ~1.8 km north of the Sungkai interchange (OSM way 144869374); estimated, see header
const OPEN = stateView('Perak');
const LANDED = {lat: KM352[0], lon: KM352[1], alt: 20, tilt: 0, head: 0};

const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-Perak view (calm intro)
const LAND = DIVE_FROM + 3.3;
const HERO_FROM = LAND + 2.4; // after the calm title card

// beat 1, journey strip + photo (T = seconds since HERO_FROM)
const L1_B = 3.6; // line 1, 10 words, 0.2 to L1_B
const L2_B = 7.3; // line 2, 10 words
const B1_S = 10.6; // line 3, 9 words, with the Sinar photo
const B2_S = 4.4; // tally
const B3_S = 7.4; // tribute (2 lines, 9 words each)
const HERO_S = B1_S + B2_S + B3_S;
const SUM_FROM = HERO_FROM + HERO_S + 0.1;

const ASK = 'Bila patut PDRM umum hasil siasatan nahas ini?'; // draft, user approves before final render
const LOG: SummaryBeat = {
  kind: 'log',
  from: 0,
  to: 0,
  entries: [
    {time: 'KIRA-KIRA 11.35 PAGI', text: 'Van terbabas di KM 352 PLUS, arah selatan.'},
    {time: 'SELASA 17 NOV', text: 'Menteri Dalam Negeri arahkan rawatan terbaik dan kebajikan dipercepat.'},
  ],
  sources: 'SINAR HARIAN, 17 NOV',
};
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Siasatan awal polis: tayar belakang kiri dipercayai pecah.', src: 'KETUA POLIS PERAK'},
    {text: 'Menteri Dalam Negeri arahkan rawatan terbaik untuk yang cedera.', src: 'SINAR HARIAN, 17 NOV'},
  ],
  unknown: ['Apa yang buat tayar itu pecah.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const LOG_WORDS = wordsOf(...(LOG.kind === 'log' ? LOG.entries.flatMap((e) => [e.time, e.text]) : []));
const KNOWN_WORDS = wordsOf(...(KNOWN.kind === 'known' ? [...KNOWN.known.map((k) => k.text), ...KNOWN.unknown] : []), ASK);
const LOG_S = Math.ceil(Math.max(minSOf(LOG), LOG_WORDS / 3 + 0.3) * 10) / 10;
const KNOWN_FROM = SUM_FROM; // the log beat was dropped: its engine minimum alone is ~8 s and pushed the film to 49 s
void LOG_S;
const SUM_TO = KNOWN_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), KNOWN_WORDS / 3 + 0.6) * 10) / 10 + 1.0;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 768; // right edge x 880, clear of TikTok's rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- beat 1: the journey strip ----------
const RAIL_Y = 730;
const PLATE_K = 0.28; // KM 352 about a quarter of the way
const plateX = X0 + PLATE_K * W0;
const Van: React.FC<{x: number}> = ({x}) => (
  <svg width={120} height={64} viewBox="0 0 120 64" style={{position: 'absolute', left: x - 60, top: RAIL_Y - 64}}>
    <rect x={4} y={8} width={112} height={42} rx={9} fill={INK} />
    <rect x={76} y={14} width={32} height={18} rx={4} fill="#15191C" />
    <rect x={14} y={14} width={52} height={18} rx={4} fill="#15191C" />
    <rect x={4} y={36} width={112} height={6} fill={AMBER} />
    <circle cx={30} cy={52} r={9} fill="#050505" stroke={INK} strokeWidth={3} />
    <circle cx={90} cy={52} r={9} fill="#050505" stroke={INK} strokeWidth={3} />
  </svg>
);
const Plate: React.FC<{k: number; pulse: number}> = ({k, pulse}) => (
  <div style={{position: 'absolute', left: plateX - 62, top: RAIL_Y + 26, width: 124, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
    <div style={{height: 14, width: 6, background: LBL, margin: '0 auto'}} />
    <div style={{background: '#0B6B3A', border: `4px solid ${INK}`, borderRadius: 8, textAlign: 'center', padding: '6px 0 8px', boxShadow: `0 0 ${26 * pulse}px rgba(255,176,0,${0.7 * pulse})`}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: 2}}>KM</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1, color: INK}}>352</div>
    </div>
  </div>
);
const Journey: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, 7.45, 0.45, 0.4);
  if (k <= 0) return null;
  const draw = prog(T, 0.3, 1.0, ARRIVE);
  const drive = prog(T, 0.9, 3.4, ARRIVE);
  const vx = X0 + PLATE_K * W0 * drive;
  const plateK = prog(T, 0.8, 1.3, ARRIVE);
  const arrived = prog(T, 3.4, 3.9, ARRIVE);
  const pulse = arrived * (0.6 + 0.4 * Math.sin(Math.max(0, T - 3.4) * 3.2));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <line x1={X0} y1={RAIL_Y} x2={X0 + W0 * draw} y2={RAIL_Y} stroke={DIM} strokeWidth={10} strokeLinecap="round" />
        <line x1={X0} y1={RAIL_Y} x2={vx} y2={RAIL_Y} stroke={AMBER} strokeWidth={10} strokeLinecap="round" />
        <circle cx={X0} cy={RAIL_Y} r={14} fill={INK} opacity={draw} />
        <circle cx={X0 + W0} cy={RAIL_Y} r={14} fill={INK} opacity={draw} />
      </svg>
      <Van x={vx} />
      <div style={{position: 'absolute', left: X0, top: RAIL_Y + 150, ...kick, color: INK, opacity: draw}}>IPK PERAK, IPOH</div>
      <div style={{position: 'absolute', left: X0 + W0 - 300, width: 300, top: RAIL_Y + 150, textAlign: 'right', ...kick, color: INK, opacity: draw}}>MELAKA</div>
      <Plate k={plateK} pulse={pulse} />
      <div style={{position: 'absolute', left: plateX - 20, top: RAIL_Y + 160 + 40, width: 600, ...rise(arrived, 8)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>KIRA-KIRA 11.35 PAGI</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: RAIL_Y + 300, ...kick, opacity: arrived}}>LEBUHRAYA PLUS, ARAH SELATAN</div>
    </div>
  );
};

const PH_W = 700;
const PH_H = Math.round((670 / 1000) * PH_W);
const Photo: React.FC<{T: number}> = ({T}) => {
  const k = life(T, L2_B + 0.1, B1_S, 0.5, 0.35);
  if (k <= 0) return null;
  const s = T - L2_B;
  return (
    <div style={{position: 'absolute', left: X0, top: 624, width: PH_W, height: PH_H, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, boxShadow: '0 16px 34px rgba(0,0,0,0.55)', outline: `2px solid ${DIM}`, overflow: 'hidden'}}>
      <Img src={staticFile('radar/vanpolis/crash.png')} style={{width: PH_W, height: PH_H, display: 'block', transform: `scale(${1 + 0.03 * prog(s, 0, 3.4)})`}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, background: 'rgba(5,5,5,0.85)', color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, padding: '6px 12px'}}>GAMBAR: SINAR HARIAN</div>
    </div>
  );
};

// ---------- beat 2: the tally ----------
const ROWS: {n: number; label: string; color: string}[] = [
  {n: 11, label: 'DALAM VAN', color: INK},
  {n: 1, label: 'MAUT', color: LBL},
  {n: 4, label: 'CEDERA PARAH, HOSPITAL SLIM RIVER', color: INK},
  {n: 6, label: 'CEDERA RINGAN', color: INK},
];
const Tally: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B2_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {ROWS.map((r, i) => {
        const a = prog(T, 0.3 + i * 0.55, 0.9 + i * 0.55, ARRIVE);
        const y = 650 + i * 110;
        return (
          <div key={i} style={{position: 'absolute', left: X0, top: y, width: W0, height: 98, borderTop: `3px solid ${DIM}`, ...rise(a, 10)}}>
            <div style={{position: 'absolute', left: 0, top: 6, width: 170, fontFamily: SANS, fontWeight: 800, fontSize: 84, letterSpacing: -2, lineHeight: 1, color: r.color, fontVariantNumeric: 'tabular-nums'}}>{Math.round(r.n * a)}</div>
            <div style={{position: 'absolute', left: 190, top: 34, width: W0 - 190, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 0.5, color: INK}}>{r.label}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- beat 3: the quiet tribute ----------
const Tribute: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.2, B3_S, 0.6, 0.4);
  if (k <= 0) return null;
  const a = prog(T, 0.5, 1.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 700, width: 4, height: 250, background: INK, opacity: 0.5 * a}} />
      <div style={{position: 'absolute', left: X0 + 32, top: 700, ...rise(a, 12)}}>
        <div style={{...kick, color: INK, fontSize: 30}}>LANS KOPERAL</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.02, letterSpacing: -1.5, color: INK, marginTop: 12}}>Muhammad Shahrul<br />Alif Yaacob</div>
      </div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const b2 = B1_S;
  const b3 = B1_S + B2_S;
  const items: [number, number, string, React.ReactNode][] = [
    [0.2, L1_B, 'KATA KETUA POLIS PERAK', <>Van bawa {amber('11 anggota polis')} dari IPK Perak ke Melaka.</>],
    [L1_B, L2_B, 'KATA KETUA POLIS PERAK', <>Mereka nak ambil semula kenderaan polis yang dipinjamkan semasa {amber('PRN Melaka.')}</>],
    [L2_B, B1_S, 'PUNCA AWAL, IKUT POLIS', <>{amber('Tayar belakang kiri dipercayai pecah,')} van langgar penghadang tengah.</>],
    [b2 + 0.1, b3, 'KATA POLIS', <>Seorang maut. Empat cedera parah, enam cedera ringan.</>],
    [b3 + 0.1, b3 + 3.7, 'ANGGOTA YANG MAUT', <>Berusia 26 tahun, bertugas di IPD Batu Gajah, berasal dari Tumpat, Kelantan.</>],
    [b3 + 3.7, HERO_S, 'LAPOR SINAR HARIAN', <>Dia tinggalkan isteri dan anak lelaki berusia 6 bulan.</>],
  ];
  return (
    <>
      {items.map(([a, b, k, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: 800, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  return k > 0 ? (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <Journey T={T} />
      <Photo T={T} />
      <Tally T={T - B1_S} />
      <Tribute T={T - B1_S - B2_S} />
      <Lines T={T} />
    </>
  ) : null;
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// moving background under every beat: a slow drift south-east along the expressway, never a big move (moveRule)
const drift = (k: number) => ({...LANDED, lat: KM352[0] - 0.0036 * k, lon: KM352[1] + 0.0013 * k, alt: 20 - 2.4 * k});
const STAGE_RECT: [number, number, number, number] = [36, 590, 1040, 1100];

export const vanpolis: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 170},
  label: {series: 'RADAR', topic: 'JalanRaya'},
  coverCard: {
    layout: 'B',
    kicker: 'LEBUHRAYA PLUS, SELASA 17 NOV',
    big: [{w: 'VAN POLIS TERBABAS'}, {w: 'DI KM 352', s: 'a'}],
    bigSize: 88,
    sub: 'Tayar belakang kiri dipercayai pecah. Seorang anggota maut, 4 cedera parah.',
    hero: {kind: 'image', src: 'radar/vanpolis/crash.png', w: 1040, top: 800},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'Tayar van polis dipercayai pecah', s: 'a'}, {w: 'di KM 352 PLUS.', s: 'b'}],
    [{w: 'Seorang anggota maut.', s: 'b'}],
  ],
  brief: 'Van bawa 11 anggota dari IPK Perak ke Melaka, kata Ketua Polis Perak.',
  pill: 'POLIS PERAK',
  sources: [
    'sinarharian.com.my/article/805015 (17 Nov)',
    'sinarharian.com.my/article/805040 (17 Nov)',
    'sinarharian.com.my/article/805039 (17 Nov)',
    'sinarharian.com.my/article/805061 (17 Nov)',
    'kosmo.com.my/2026/11/17/mereka-ke-melaka-untuk-ambil-kenderaan-dipinjamkan-untuk-prn',
  ],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'PERAK'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: KM352, land: LAND, place: 'KM 352, LEBUHRAYA PLUS', region: 'PERAK', area: 'ANTARA BIDOR DAN SUNGKAI', time: 'SELASA 17 NOV, KIRA-KIRA 11.35 PAGI'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED}, // still under the pin and the title card
    {t: HERO_FROM + L2_B, ...drift(0.3)},
    {t: HERO_FROM + B1_S + B2_S, ...drift(0.6)},
    {t: SUM_FROM, ...drift(0.8)},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Perak', from: 0.15, to: 2.75, style: 'orbit', tag: 'VAN POLIS TERBABAS'}],
  badges: [],
  pins: [{lat: KM352[0], lon: KM352[1], from: LAND - 0.3, to: HERO_FROM - 0.2, label: 'KM 352, ARAH SELATAN', sub: 'LOKASI ANGGARAN', side: 'right'}],
  locator: {
    ladder: [
      {name: 'PERAK', at: 0.3},
      {name: 'SUNGKAI', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: KM352, km: 3, from: 0.4, to: LAND + 0.4, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [
      {...KNOWN, from: KNOWN_FROM, to: SUM_TO},
    ],
    ask: ASK,
    credit: 'SUMBER: SINAR HARIAN DAN KOSMO, 17 NOV (KENYATAAN KETUA POLIS PERAK, MENTERI DALAM NEGERI). GAMBAR: SINAR HARIAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  // quiet piece (death): no hits, soft cues only; levels follow the 11 Nov calm story
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.44},
    {at: DIVE_FROM + 0.1, sfx: 'dive', vol: 0.5},
    {at: LAND - 0.3, sfx: 'pin', vol: 0.4},
    {at: HERO_FROM, sfx: 'cut', vol: 0.36},
    {at: HERO_FROM + 0.4, sfx: 'type', vol: 0.32},
    {at: HERO_FROM + 3.4, sfx: 'tick', vol: 0.34},
    {at: HERO_FROM + L1_B + 0.2, sfx: 'type', vol: 0.3},
    {at: HERO_FROM + L2_B + 0.2, sfx: 'type', vol: 0.3},
    {at: HERO_FROM + B1_S, sfx: 'cut', vol: 0.34},
    ...[0.3, 0.85, 1.4, 1.95].map((d) => ({at: HERO_FROM + B1_S + d, sfx: 'tick', vol: 0.3})),
    {at: HERO_FROM + B1_S + B2_S, sfx: 'cut', vol: 0.3},
    {at: HERO_FROM + B1_S + B2_S + 0.4, sfx: 'type', vol: 0.28},
    {at: HERO_FROM + B1_S + B2_S + 3.8, sfx: 'type', vol: 0.28},
  ],
};

export const RadarVanPolis = makeRadar(vanpolis);
