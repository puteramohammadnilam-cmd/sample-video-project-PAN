// RADAR, Fri 20 Nov 2026: second Orang Asli man killed near Sungai Siput, Perak, in two months (Wed 18 Nov); Perhilitan shot the tiger it
// believes did both (~1.30 am Thu 19 Nov) and says it fired in self-defence. Facts: research/radar_harimausiput_facts.md.
// Spec: research/plan_20nov_batch3.md section 2 + "v2 after Fable advisor review" (binding).
// Open: Perak whole state (orbit-free seal), seamless dive to the two places, pins "lokasi anggaran", measured line (FMT's ~16 km, not
// recomputed). Hero: three-date rail on the relief map. Then claims board (siapa kata apa) + masthead strip, facts beat with the
// credited paw print, advice + hotline, closing board. No tiger drawing, no carcass, no names, no injury detail.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './harimausiput/dive.json';
import {ADVICE_S, ASK, AdviceBeat, CLAIMS_S, ClaimsBoard, ClosingBoard, FACTS_S, FactsBeat, HERO_L, HERO_S, HeroBeat, S, life} from './harimausiput/Beats';
import {AMBER, MONO} from './ui';

export {ASK};
const PATCHES = divePatches(DIVE as DiveSpec);
const OPEN = stateView('Perak');
const BAWONG: [number, number] = [5.001, 101.139]; // Kampung Orang Asli Bawong (OSM Nominatim), approximate
const TAKUNG: [number, number] = [5.0157, 101.264]; // Pos Perwor (SK Pos Perwor, OSM Nominatim); Kampung Takung itself not geocoded, approximate
const MID: [number, number] = [5.0084, 101.2015];
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const DIST = pose(MID[0], MID[1] + 0.0022, 40, 925);
const pan = (dLon: number, dLat: number) => ({...DIST, lon: DIST.lon + dLon, lat: DIST.lat + dLat});
const drift = (k: number) => ({...DIST, lat: DIST.lat + 0.0035 * k, alt: DIST.alt * (1 - 0.03 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.75;
const DIVE_FROM = 2.75;
const DIVE_TO = 5.3;
const PIN_FROM = DIVE_TO + 0.1;
const LINE_FROM = DIVE_TO + 1.0;
const HERO_FROM = DIVE_TO + 1.8; // pins fully shown >= 1.2 s over a still map before the first story beat
const PIN_SWAP = HERO_FROM + 0.1 + HERO_L[0];
const CL_A = HERO_FROM + HERO_S;
const CL_B = CL_A + CLAIMS_S;
const FA_B = CL_B + FACTS_S;
const AD_B = FA_B + ADVICE_S;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.knownA, src: 'PERHILITAN, SINAR HARIAN, RTM'}], unknown: [S.unknown]};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, 7.7);
const SUM_FROM = AD_B;
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = Math.max(life(t, HERO_FROM - 0.1, HERO_FROM + HERO_S, 0.5, 0.3) * 0.5, life(t, CL_A - 0.1, AD_B, 0.5, 0.35) * 0.7);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: scrim, WebkitMaskImage: `linear-gradient(180deg, #000 0, #000 ${t < CL_A - 0.1 ? 62 : 100}%, transparent ${t < CL_A - 0.1 ? 72 : 100}%)`}} />
      <HeroBeat T={t - HERO_FROM} />
      <ClaimsBoard t={t} from={CL_A} to={CL_B} />
      <FactsBeat t={t} from={CL_B} to={FA_B} />
      <AdviceBeat t={t} from={FA_B} to={AD_B} />
    </>
  );
};

/** The measured line between the two approximate places: FMT's figure, drawn on the map, label kept verbatim. */
const LineLayer: React.FC<OverlayProps> = ({t, proj}) => {
  const k = prog(t, LINE_FROM, LINE_FROM + 0.6, ARRIVE) * (1 - prog(t, CL_A - 0.3, CL_A, LEAVE));
  if (k <= 0) return null;
  const a = proj(BAWONG[0], BAWONG[1]);
  const b = proj(TAKUNG[0], TAKUNG[1]);
  const draw = prog(t, LINE_FROM, LINE_FROM + 0.9, ARRIVE);
  const e = {x: a.x + (b.x - a.x) * draw, y: a.y + (b.y - a.y) * draw};
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M${a.x} ${a.y}L${e.x} ${e.y}`} stroke="rgba(5,5,5,0.85)" strokeWidth={9} strokeDasharray="14 10" fill="none" />
        <path d={`M${a.x} ${a.y}L${e.x} ${e.y}`} stroke="#F2F0E8" strokeWidth={4} strokeDasharray="14 10" fill="none" />
      </svg>
      <div style={{position: 'absolute', left: mx - 230, top: my - 120, width: 460, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 1, background: AMBER, color: '#050505', padding: '4px 10px', opacity: prog(t, LINE_FROM + 0.5, LINE_FROM + 1.0, ARRIVE)}}>kira-kira 16 km (FMT)</div>
    </div>
  );
};

const Front: React.FC<OverlayProps> = ({t}) => <ClosingBoard t={t} from={SUM_FROM} to={SUM_TO} />;
const Overlay: React.FC<OverlayProps> = (p) => <LineLayer {...p} />;

export const harimausiput: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 202},
  label: {series: 'RADAR', topic: 'Harimau'},
  coverCard: {
    layout: 'B',
    kicker: 'SUNGAI SIPUT, PERAK',
    big: [{w: '2 MAUT', s: 'a'}, {w: 'DALAM 2 BULAN'}],
    bigSize: 112,
    sub: 'Harimau ditembak 19 Nov',
    hero: {kind: 'map', pose: {...OPEN}, hl: Object.fromEntries(PATCHES.flatMap((p) => (p.maskA ? [[p.maskA, 1]] : [])))},
  },
  relief: diveRelief(DIVE as DiveSpec),
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'SUNGAI SIPUT, PERAK',
  headSize: 56,
  head: [[{w: '2 maut.', s: 'b'}, {w: '2 bulan.', s: 'b'}, {w: '16 km.', s: 'a'}]],
  brief: 'Perhilitan tembak harimau yang dipercayai bunuh dua lelaki Orang Asli.',
  pill: 'PERHILITAN',
  sources: [
    'berita.rtm.gov.my (20 Nov 2026, 5.46 ptg)',
    'sinarharian.com.my/article/805414 (20 Nov) dan 805370 (19 Nov)',
    'utusan.com.my (20 Nov, 4.54 ptg)',
    'freemalaysiatoday.com (20 Nov, 5.41 ptg)',
    'bernama.com (19 Nov, 9.01 pagi)',
    'thevibes.com (19 Nov)',
  ],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'PERAK'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, (t) => 0.2 * (1 - prog(t, DIVE_FROM + 0.4, DIVE_FROM + 2.0, LEAVE))),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: DIVE_TO, ...DIST, pan: 0.35},
    {t: CL_A, ...drift(1)},
    {t: CL_A + 4.6, ...pan(-0.06, 0.005)},
    {t: CL_B, ...pan(0.05, 0.004)},
    {t: CL_B + 3.2, ...pan(0.02, 0.03)},
    {t: FA_B + 2.6, ...pan(-0.04, 0.03)},
    {t: AD_B, ...pan(-0.04, 0.03)},
    {t: DUR, ...pan(-0.05, 0.028)},
  ],
  seals: [{place: 'Perak', from: 0.15, to: SEAL_TO, style: 'seal', tag: 'SUNGAI SIPUT, 18 NOV'}],
  badges: [],
  pins: [
    {lat: TAKUNG[0], lon: TAKUNG[1], from: PIN_FROM, to: PIN_SWAP, label: 'Takung', sub: 'lokasi anggaran', side: 'right'},
    {lat: BAWONG[0], lon: BAWONG[1], from: PIN_FROM, to: PIN_SWAP, label: 'Bawong', sub: 'lokasi anggaran', side: 'left', tone: 'ink'},
    {lat: BAWONG[0], lon: BAWONG[1], from: PIN_SWAP, to: CL_A, label: 'Bawong', sub: 'lokasi anggaran', side: 'left'},
    {lat: TAKUNG[0], lon: TAKUNG[1], from: PIN_SWAP, to: CL_A, label: 'Takung', sub: 'lokasi anggaran', side: 'right', tone: 'ink'},
  ],
  locator: {
    ladder: [
      {name: 'SUNGAI SIPUT', at: DIVE_FROM + 1.0},
    ],
    box: {at: MID, km: 14, from: DIVE_FROM + 0.2, to: DIVE_TO + 0.4},
    anchors: [],
    until: HERO_FROM + 0.8,
  },
  overlay: Overlay,
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: ClosingBoard draws the real board over an opaque band
    credit: 'SUMBER: PERHILITAN VIA RTM, SINAR HARIAN, UTUSAN, FMT. BERNAMA, THE VIBES, THE STAR. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: PIN_FROM, sfx: 'blip', vol: 0.16},
    {at: HERO_FROM, sfx: 'cut', vol: 0.16},
    {at: CL_A, sfx: 'cut', vol: 0.16},
    {at: CL_B, sfx: 'cut', vol: 0.16},
    {at: FA_B, sfx: 'cut', vol: 0.14},
    {at: AD_B + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarHarimauSiput = makeRadar(harimausiput);
