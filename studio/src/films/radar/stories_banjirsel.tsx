// RADAR, 18 Nov 2026 night: JPS's PRABN warns of floods in low-lying areas of Sepang, Kuala Langat (Sungai Langat basin) and Gombak
// (Sungai Selangor basin) from 4 pm Wed 18 Nov to 11.59 pm Sat 21 Nov. Primary: the PRABN poster JPS-PRABN-SEL-AB-18112026-1230 (public/radar/
// banjirsel/prabn.jpg). PPS numbers: JKM InfoBencana API (banjirsel/pps.ts, re-pull before render). Facts: research/radar_banjirsel_facts.md.
// Spec: research/plan_18nov_batch2.md section 1. Notes: research/build_banjirsel.md.
// Never on screen: Meru/Klang social-media floods, the Selayang death, the SAYS SMS claim, any flood depth or level, Kuala Selangor as part
// of this warning (it appears once, labelled as NOT in the warning). Pins only where Nominatim found the place (research/banjirsel_geo/);
// Persimpangan FT29/FT32 and Taman Dato' Hormat could not be pinned and stay text. Cover A. Kit: stealth 174.
// Hero (family DOCUMENT ZOOM): the real poster pushes in on the window line, then on each Daerah paragraph, while the map shows that district's pins.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {Patch} from './globe';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE_A from './banjirsel/dive.json';
import DIVE_B from './banjirselg/dive.json';
import {ActionChip, Line, Lines, PpsBeat, TextShade} from './banjirsel/Beats';
import {FRAME, Mark, PosterFrame, SourceTab, View} from './banjirsel/Poster';
import {INK, life, wordsOf} from './banjirsel/style';

type LL = [number, number];
export const ASK = 'Siapa patut pastikan amaran ini sampai ke setiap rumah?'; // user approved this exact wording, 18 Nov 2026

// ---------- places (Nominatim, 18 Nov 2026; research/banjirsel_geo/nominatim_18nov.txt) ----------
const TANJUNG: LL = [2.85303, 101.68293]; // Kampung Sri Tanjung, Dengkil
const MELUT: LL = [2.832, 101.6827]; // Kampung Orang Asli Sungai Melut
const PEREPAT: LL = [2.89933, 101.46184]; // Jalan Perepat, Teluk Panglima Garang
const CHEEDING: LL = [2.88700, 101.55145]; // Kampung Seri Cheeding
const CEMPEDAK: LL = [3.22175, 101.53175]; // Kampung Cempedak, Kuang
const KUANG: LL = [3.25543, 101.55318]; // Kuang
const RAHMAT: LL = [3.26308, 101.52501]; // Taman Rahmat Jaya
const RAWANG: LL = [3.3205, 101.5765]; // Pekan Rawang and Jalan Maxwell, 250 m apart: one pin

// ---------- camera: one view per cluster, pins in the band y 715 to 880 (above the text shade) ----------
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Selangor');
const LANGAT = pose(2.8655, 101.535, 62, 880);
const GOMBAK = pose(3.2711, 101.5508, 72, 860);
const drift = (p: typeof LANGAT, k: number) => ({...p, lat: p.lat + 0.004 * k, alt: p.alt * (1 - 0.04 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.75;
const W_A = 3.6; // window beat (after the series tag shrinks to a chip, 3.0 to 3.6)
const W_B = W_A + 5.4;
const LAND = W_B + 2.4; // dive down to the Langat cluster
const L_A = LAND + 0.1;
const L_B = L_A + 6.2;
const M2_B = L_B + 2.0; // slow pan north to Gombak
const G_A = M2_B + 0.1;
const G_B = G_A + 4.3;
const F_A = G_B + 0.1; // footer + app
const F_B = F_A + 7.9;
const P_A = F_B + 0.1; // PPS
const P_S = 11.6;
const SUM_FROM = P_A + P_S;

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Amaran dikeluarkan sebagai poster di laman web JPS.', src: 'JPS (PRABN), 18 NOV, 12.30 TGH'}],
  unknown: ['Paras banjir yang dijangka.'],
};
const KNOWN_WORDS = wordsOf(...(KNOWN.kind === 'known' ? [...KNOWN.known.map((k) => k.text), ...KNOWN.unknown] : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), KNOWN_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;

// ---------- map patches: whole state, then the Gombak and Langat nested levels; every level also carries the 3 districts (maskB) ----------
const flat = ({height: _h, reliefKm: _r, ...p}: Patch & {height?: string}): Patch => p;
const DIST_COL: [number, number, number] = [1, 0.72, 0.1];
const withDist = (p: Patch, name: string): Patch => ({...flat(p), maskB: `banjirsel/dist_${name}.png`, colB: DIST_COL});
const A = divePatches(DIVE_A as DiveSpec);
const B = divePatches(DIVE_B as DiveSpec);
const PATCHES: Patch[] = [withDist(A[0], 'state'), withDist(B[1], 'b1'), withDist(A[1], 'a1'), withDist(A[2], 'a2'), withDist(A[3], 'a3'), withDist(B[2], 'b2'), withDist(B[3], 'b3')];
const stateLit = (t: number) => 0.26 * (1 - prog(t, W_B, W_B + 1.6, LEAVE));
const distLit = (t: number) => 0.7 * prog(t, 2.9, 3.9, ARRIVE);
const HL: Record<string, (t: number) => number> = Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, stateLit]] : []), ...(p.maskB ? [[p.maskB, distLit]] : [])]));

const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- the poster, view by view (poster px, 1600 x 1679) ----------
const V_WIN: View[] = [
  {t: 0, cx: 800, cy: 340, s: 0.62},
  {t: 1.2, cx: 800, cy: 340, s: 0.62},
  {t: 2.4, cx: 1038, cy: 608, s: 1.0},
];
const M_WIN: Mark[] = [
  {x: 541, y: 566, w: 965, h: 40, from: 2.6},
  {x: 544, y: 608, w: 958, h: 5, from: 2.8, line: true},
];
const V_LAN: View[] = [
  {t: 0, cx: 1092, cy: 743, s: 0.95},
  {t: 3.1, cx: 1092, cy: 743, s: 0.95},
  {t: 3.8, cx: 1092, cy: 956, s: 0.9},
];
const M_LAN: Mark[] = [
  {x: 600, y: 672, w: 945, h: 152, from: 0.4},
  {x: 600, y: 860, w: 945, h: 190, from: 4.0},
];
const V_GOM: View[] = [{t: 0, cx: 1092, cy: 1157, s: 0.95}];
const M_GOM: Mark[] = [{x: 600, y: 1096, w: 945, h: 136, from: 0.4}];
const V_FOOT: View[] = [{t: 0, cx: 1260, cy: 1617, s: 1.5}];
const APP_FROM = 4.7; // the poster frame only comes back for the app badges (the footer sentence is too small to read on a phone)
const M_FOOT: Mark[] = [{x: 1268, y: 1574, w: 316, h: 36, from: 0.5}];

const L1 = 'JPS ramal kemungkinan banjir dari Rabu, 18 November, 4 petang hingga Sabtu, 21 November, 11.59 malam.'; // 15 words
const L2 = 'Kawasan rendah dalam 5 km sekitar lembangan Sungai Langat.'; // 8
const L3 = 'Kawasan rendah dalam 5 km sekitar lembangan Sungai Selangor.'; // 8
const L4 = 'JPS kata banjir boleh berlaku lebih awal atau lewat daripada masa ini.'; // 12
const L5 = 'JPS minta penduduk berwaspada dan ikut arahan pihak berkuasa.'; // 9
const LINES: Line[] = [
  {a: W_A + 0.3, b: W_B, kicker: 'AMARAN JPS (PRABN), 18 NOV, 12.30 TGH', node: <>JPS ramal kemungkinan banjir dari {amber('Rabu, 18 November, 4 petang')} hingga {amber('Sabtu, 21 November, 11.59 malam.')}</>},
  {a: L_A + 0.3, b: L_B, kicker: 'SEPANG DAN KUALA LANGAT', node: <>Kawasan rendah dalam {amber('5\u00a0km')} sekitar {amber('lembangan Sungai Langat.')}</>},
  {a: G_A + 0.3, b: G_B, kicker: 'GOMBAK', node: <>Kawasan rendah dalam {amber('5\u00a0km')} sekitar {amber('lembangan Sungai Selangor.')}</>},
  {a: F_A + 0.2, b: F_A + APP_FROM, kicker: 'KATA JPS', node: <>JPS kata banjir {amber('boleh berlaku lebih awal atau lewat')} daripada masa ini.</>},
  {a: F_A + APP_FROM, b: F_B, kicker: 'KATA JPS', node: <>JPS minta penduduk {amber('berwaspada')} dan ikut arahan pihak berkuasa.</>},
];
const LINE_WORDS = [L1, L2, L3, L4, L5].map((s) => wordsOf(s));

const Top: React.FC<OverlayProps> = ({t}) => {
  const posterK = Math.max(life(t, W_A, W_B, 0.5, 0.4), life(t, L_A, L_B, 0.5, 0.4), life(t, G_A, G_B, 0.5, 0.4), life(t, F_A + APP_FROM, F_B, 0.5, 0.4));
  return (
    <>
      <TextShade k={posterK} />
      <SourceTab k={posterK} text="SUMBER: JPS (PRABN), 18 NOV 2026, 12.30 TGH" />
      <PosterFrame T={t - W_A} keys={V_WIN} marks={M_WIN} k={life(t, W_A, W_B, 0.5, 0.4)} frame={{...FRAME, h: 120}} />
      <PosterFrame T={t - L_A} keys={V_LAN} marks={M_LAN} k={life(t, L_A, L_B, 0.5, 0.4)} />
      <PosterFrame T={t - G_A} keys={V_GOM} marks={M_GOM} k={life(t, G_A, G_B, 0.5, 0.4)} />
      <PosterFrame T={t - F_A - APP_FROM} keys={V_FOOT} marks={M_FOOT} k={life(t, F_A + APP_FROM, F_B, 0.5, 0.4)} />
      <Lines t={t} items={LINES} />
      <ActionChip k={life(t, F_A + APP_FROM + 0.8, F_B, 0.4, 0.4)} />
      <PpsBeat T={t - P_A} len={P_S} />
    </>
  );
};
void INK;
void MONO;
void FRAME;

const pinTone = {tone: 'amber' as const};
export const banjirsel: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 174},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'A',
    kicker: 'AMARAN JPS, RABU 18 NOV',
    big: [{w: 'AMARAN BANJIR:', s: 'a'}, {w: 'SEPANG, KUALA LANGAT, GOMBAK'}],
    bigSize: 96,
    sub: 'Hingga Sabtu, 21 November, 11.59 malam.',
    hero: {kind: 'image', src: 'radar/banjirsel/cover_poster.jpg', w: 1000, top: 560},
  },
  dur: DUR,
  date: '18//NOV//2026',
  tag: 'AMARAN JPS',
  headSize: 52,
  head: [
    [{w: 'JPS beri amaran banjir', s: 'a'}],
    [{w: 'di Sepang, Kuala Langat', s: 'b'}],
    [{w: 'dan Gombak.', s: 'b'}],
  ],
  brief: 'Kawasan rendah dalam 5 km sekitar lembangan Sungai Langat dan Sungai Selangor, kata JPS.',
  pill: 'JPS (PRABN)',
  sources: [
    'publicinfobanjir.water.gov.my (JPS-PRABN-SEL-AB-18112026-1230, 18 Nov 12.30 tgh)',
    'infobencanajkmv2.jkm.gov.my (PPS, 18 Nov 8.58 mlm)',
  ],
  barcode: ['PAKSI\\RADAR', '18.11.2026', 'SELANGOR'],
  patches: [WORLD, ...PATCHES],
  hl: HL,
  mission: {tone: 'calm', target: [2.8655, 101.572], land: LAND, area: 'SEPANG, KUALA LANGAT, GOMBAK', place: 'SELANGOR', region: 'SEPANG, KUALA LANGAT, GOMBAK', time: 'RABU 18 NOV, 4 PETANG HINGGA SABTU 21 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: SEAL_TO, ...OPEN},
    {t: W_B, ...OPEN, alt: OPEN.alt * 0.96},
    {t: LAND, ...LANGAT, pan: 0.35},
    {t: L_B, ...drift(LANGAT, 1)},
    {t: M2_B, ...GOMBAK},
    {t: G_B, ...drift(GOMBAK, 1)},
    {t: P_A, ...drift(GOMBAK, 1.5)},
    {t: DUR, ...drift(GOMBAK, 2.6)},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'AMARAN BANJIR JPS'}],
  badges: [],
  pins: [
    {lat: TANJUNG[0], lon: TANJUNG[1], from: L_A + 2.4, to: L_B, label: 'Kg Sri Tanjung', side: 'left', ...pinTone},
    {lat: MELUT[0], lon: MELUT[1], from: L_A + 2.8, to: L_B, label: 'Kg Orang Asli Sg Melut', side: 'left', ...pinTone},
    {lat: PEREPAT[0], lon: PEREPAT[1], from: L_A + 3.6, to: L_B, label: 'Jalan Perepat', side: 'left', ...pinTone},
    {lat: CHEEDING[0], lon: CHEEDING[1], from: L_A + 4.0, to: L_B, label: 'Kg Sri Cheeding', side: 'right', ...pinTone},
    {lat: RAWANG[0], lon: RAWANG[1], from: G_A + 1.0, to: G_B, label: 'Pekan Rawang', side: 'right', ...pinTone},
    {lat: KUANG[0], lon: KUANG[1], from: G_A + 1.4, to: G_B, label: 'Kuang', side: 'right', ...pinTone},
    {lat: RAHMAT[0], lon: RAHMAT[1], from: G_A + 1.8, to: G_B, label: 'Taman Rahmat Jaya', side: 'left', ...pinTone},
    {lat: CEMPEDAK[0], lon: CEMPEDAK[1], from: G_A + 2.2, to: G_B, label: 'Kampung Cempedak', side: 'left', ...pinTone},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'SEPANG, KUALA LANGAT', at: LAND},
    ],
    anchors: [],
    box: {at: [3.2711, 101.5508], km: 12, from: L_B - 0.2, to: M2_B + 0.4},
    until: G_B,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JPS (PRABN), 18 NOV 2026, 12.30 TGH. PPS: JKM INFOBENCANA, 18 NOV, 8.58 MALAM. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.4},
    {at: W_A + 0.2, sfx: 'cut', vol: 0.36},
    {at: W_A + 2.6, sfx: 'tick', vol: 0.34},
    {at: W_B - 2.4, sfx: 'dive', vol: 0.5},
    {at: L_A + 2.4, sfx: 'pin', vol: 0.34},
    {at: L_A + 2.8, sfx: 'pin', vol: 0.3},
    {at: L_A + 3.6, sfx: 'pin', vol: 0.34},
    {at: L_A + 4.0, sfx: 'pin', vol: 0.3},
    {at: L_B, sfx: 'whoosh', vol: 0.36},
    ...[1.0, 1.4, 1.8, 2.2].map((d) => ({at: G_A + d, sfx: 'pin', vol: 0.3})),
    {at: F_A + APP_FROM, sfx: 'cut', vol: 0.34},
    {at: F_A + APP_FROM + 0.5, sfx: 'tick', vol: 0.34},
    {at: P_A, sfx: 'cut', vol: 0.36},
    ...[0, 1, 2, 3].map((i) => ({at: P_A + 0.4 + i * 0.9, sfx: 'type', vol: 0.28})),
  ],
};

export const RadarBanjirSel = makeRadar(banjirsel);
void LINE_WORDS;
