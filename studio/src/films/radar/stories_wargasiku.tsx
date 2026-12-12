// RADAR, Wed 25 Nov 2026: three men were arrested over an alleged assault on a 62-year-old man after a two-car collision in
// Lorong Ikhwan, Jalan Pasir Panjang, Kuala Terengganu (Mon 23 Nov, about 5 pm). Police statement by Kuala Terengganu police chief
// ACP Azli Mohd Noor, Tue 24 Nov; remand application at the Kuala Terengganu Magistrate's Court on Wed 25 Nov; probed under s.325
// Penal Code (voluntarily causing grievous hurt).
// Facts: research/plan_wargasiku.md. Advisor fixes W1 to W19 + B1 to B3 (research/plan_monyet_wargasiku_advisor.md) are BINDING.
// ALLEGATION ONLY: disyaki, dipercayai, kata polis, BELUM DIDAKWA; never three attackers, no ages on screen, no video frame.
// Hero = road diagram drawn on the real satellite map (no cut from the dive). Kit stealth 226. Cover C.
import React from 'react';
import {LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './wargasiku/dive.json';
import {ARREST_S, ArrestCard, ASK as ASK_W, CONTACT_AT, HERO_S, HeroBeat, LAW_S, LawCard, S, STAMP_CUE, rs} from './wargasiku/Beats';
import {life, wordsOf} from './sbpkk/Beats';

export const ASK = ASK_W;

type LL = [number, number];
const JN: LL = [5.3014, 103.1383]; // Lorong Ikhwan 2 meets Jalan Pasir Panjang (OSM)
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Terengganu');
const LANDED = pose(JN[0], JN[1] - 0.0019, 3.5, 690); // junction sits ~60 px right of centre so its label clears the left edge
const drift = (k: number) => ({...LANDED, alt: LANDED.alt * (1 - 0.04 * k)});

const RING: LL[] = Array.from({length: 36}, (_, i) => {
  const a = (i / 36) * Math.PI * 2;
  return [JN[0] + (2500 / 110574) * Math.sin(a), JN[1] + (2500 / (111320 * Math.cos((JN[0] * Math.PI) / 180))) * Math.cos(a)] as LL;
});

// ---------- timeline (story seconds) ----------
const DIVE_FROM = 2.75;
const LAND = DIVE_FROM + 3.5;
const PINS_HOLD = 1.2;
const HERO_FROM = LAND + PINS_HOLD;
const ARREST_FROM = HERO_FROM + HERO_S;
const LAW_FROM = ARREST_FROM + ARREST_S;
const SUM_FROM = LAW_FROM + LAW_S;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.known, src: S.knownSrc}], unknown: []};
const SUM_S = Math.ceil(Math.max(minSOf(KNOWN, ASK) + 0.3, rs(wordsOf(S.known, ASK)) + 0.5) * 10) / 10;
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round((SUM_TO + 0.1) * 20) / 20;

const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.28 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));

const Top: React.FC<OverlayProps> = ({t, proj}) => {
  const base = life(t, HERO_FROM - 0.2, LAW_FROM + LAW_S, 0.5, 0.35); // satellite to ~35 % under the diagram
  const text = life(t, ARREST_FROM - 0.1, LAW_FROM + LAW_S, 0.4, 0.3); // darker under the text cards
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.65)', opacity: base}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.9)', opacity: text}} />
      <HeroBeat t={t} from={HERO_FROM} to={ARREST_FROM} proj={proj} />
      <ArrestCard t={t} from={ARREST_FROM} to={LAW_FROM} />
      <LawCard t={t} from={LAW_FROM} to={SUM_FROM} />
    </>
  );
};

export const wargasiku: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 226},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'C',
    kicker: 'KUALA TERENGGANU, KENYATAAN POLIS 24 NOV',
    big: [{w: '3\u00a0DITAHAN', s: 'a'}, {w: 'KES\u00a0SERANG'}, {w: 'LELAKI\u00a062\u00a0TAHUN'}], // no-break spaces: never '62 / TAHUN'
    bigSize: 92,
    sub: 'Selepas kemalangan dua kereta di Kuala Terengganu, kata polis.',
    hero: {kind: 'image', src: 'radar/wargasiku/cover_hero.png', w: 800, top: 440},
  },
  dur: DUR,
  date: '23//NOV//2026',
  tag: 'KENYATAAN POLIS, 24 NOV',
  headSize: 50,
  head: [[{w: '3 lelaki ditahan,', s: 'a'}, {w: 'kes serang', s: 'b'}], [{w: 'lelaki 62 tahun selepas kemalangan.', s: 'b'}]], // T17: each man's role unknown
  brief: 'Kuala Terengganu, Isnin 23 Nov, kira-kira 5 petang.',
  pill: 'POLIS',
  sources: ['sinarharian.com.my/article/806022 (24 Nov 2026)', 'kosmo.com.my (24 Nov 2026)', 'lom.agc.gov.my (Akta 574, s.325)'],
  barcode: ['PAKSI\\RADAR', '24.11.2026', 'TERENGGANU'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED},
    {t: HERO_FROM, ...LANDED},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Terengganu', from: 0.15, to: DIVE_FROM, style: 'seal', tag: 'KENYATAAN POLIS, 24 NOV', lat: 4.85, lon: 102.65}],
  badges: [],
  pins: [{lat: JN[0], lon: JN[1], from: LAND - 0.3, to: HERO_FROM + 0.4, label: 'LORONG IKHWAN', sub: 'JALAN PASIR PANJANG, ISNIN 5 PTG', side: 'left'}],
  locator: {
    ladder: [
      {name: 'TERENGGANU', at: 0.3},
      {name: 'KUALA TERENGGANU', at: DIVE_FROM + 1.0},
    ],
    ring: {pts: RING, from: DIVE_FROM + 0.1, to: HERO_FROM + 0.4},
    anchors: [],
    until: HERO_FROM + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KETUA POLIS DAERAH KUALA TERENGGANU MELALUI SINAR HARIAN DAN KOSMO. AKTA 574: AGC. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND - 0.5, sfx: 'pin', vol: 0.18},
    {at: HERO_FROM + 0.1, sfx: 'cut', vol: 0.16},
    {at: HERO_FROM + CONTACT_AT, sfx: 'tick', vol: 0.16},
    {at: ARREST_FROM, sfx: 'cut', vol: 0.14},
    {at: ARREST_FROM + STAMP_CUE, sfx: 'pin', vol: 0.16},
    {at: LAW_FROM, sfx: 'cut', vol: 0.14},
    {at: SUM_FROM + 0.3, sfx: 'cut', vol: 0.14},
  ],
};

export const RadarWargaSiku = makeRadar(wargasiku);
