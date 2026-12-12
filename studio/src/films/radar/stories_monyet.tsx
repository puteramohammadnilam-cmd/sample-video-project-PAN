// RADAR, Wed 25 Nov 2026: a five-month-old boy was hurt on the face at home in Sungai Buloh, Sunday 22 Nov about 8.18 pm, believed
// attacked by a wild monkey that came in through an open window and left the same way (police, Tue 24 Nov). Taken to Hospital
// Sungai Buloh; case referred to Perhilitan. Perhilitan's DG says a capture operation is proposed from Wednesday to next Tuesday
// (25 Nov to 1 Dis) around Kampung Paya Jaras Tengah, animals to be released to their habitat (Sinar, single source).
// Facts: research/plan_monyet.md (verbatim) + radar_monyet_facts.md. Advisor fixes binding: research/plan_monyet_wargasiku_advisor.md (M1 to M20).
// SENSITIVE (minor): stop at district level (no roof can be picked out), area ring >= 1.5 km wide, no pin, no mission layer.
// Hero = floor plan (ILUSTRASI). The plan shrinks into the area ring (M15), then the operation strip. Kit tactical 225. Cover B.
// ENDING: sign-off (status + Perhilitan hotline), no question (Q3); needs the user's OK.
import React from 'react';
import {LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {AMBER, MONO} from './ui';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './monyet/dive.json';
import {FloorPlan, HOSP_S, HospCard, OP_S, OpCard, PLAN_S, SIGN_S, STATUS, SignOffCard} from './monyet/Beats';
import {life} from './sbpkk/Beats';

export const ASK = '';
export const SIGN_OFF = true;

type LL = [number, number];
const AREA: LL = [3.2003, 101.5459]; // Paya Jaras (OSM suburb centre); NOT the house
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Selangor');
const Y_RING = 665; // screen y of the area centre once landed = the floor plan's centre, so the plan shrinks straight into the ring
const LANDED = pose(AREA[0], AREA[1], 9, Y_RING); // ~9 m a pixel: district level, no single roof readable
const drift = (k: number) => ({...LANDED, lat: LANDED.lat + 0.002 * k, alt: LANDED.alt * (1 - 0.08 * k)});

// ~1 km radius ring round the area (>= 1.5 km wide, Q1)
const RING: LL[] = Array.from({length: 40}, (_, i) => {
  const a = (i / 40) * Math.PI * 2;
  return [AREA[0] + (1000 / 110574) * Math.sin(a), AREA[1] + (1000 / (111320 * Math.cos((AREA[0] * Math.PI) / 180))) * Math.cos(a)] as LL;
});

// ---------- timeline (story seconds) ----------
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + 2.5;
const HOLD = 0.7; // ring held on a still map before the hero
const HERO_FROM = LAND + HOLD;
const HOSP_FROM = HERO_FROM + PLAN_S;
const OP_FROM = HOSP_FROM + HOSP_S;
const OP_TO = OP_FROM + OP_S;
const SUM_FROM = OP_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: STATUS, src: 'POLIS DAN PERHILITAN, 24 NOV'}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.25 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => {
  // dark under the plan, light while the plan flies into the ring and the hospital card sits over the map, dark again for the strip
  const base = 0.35 * life(t, HERO_FROM - 0.1, OP_TO, 0.5, 0.35);
  const plan = 0.47 * life(t, HERO_FROM - 0.1, HOSP_FROM - 0.1, 0.5, 0.8);
  const op = 0.47 * life(t, OP_FROM - 0.2, OP_TO, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: base + plan + op}} />
      {/* S2: the ring is the incident area, never the hospital */}
      <div style={{position: 'absolute', left: 340, width: 400, top: Y_RING - 150, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: AMBER, textShadow: '0 0 8px #000, 0 0 3px #000', opacity: life(t, LAND - 0.3, HERO_FROM + 0.25, 0.4, 0.3) + life(t, HOSP_FROM - 0.3, OP_FROM + 0.3, 0.4, 0.3)}}>KAWASAN KEJADIAN</div>
      <FloorPlan t={t} from={HERO_FROM} to={HOSP_FROM} target={[540, Y_RING]} />
      <HospCard t={t} from={HOSP_FROM} to={OP_FROM} />
      <OpCard t={t} from={OP_FROM} to={OP_TO} />
    </>
  );
};
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;

export const monyet: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 225},
  label: {series: 'RADAR', topic: 'Hidupan Liar'},
  coverCard: {
    layout: 'B',
    kicker: 'SUNGAI BULOH, KENYATAAN POLIS 24 NOV', // S6
    big: [{w: 'MONYET\u00a0LIAR'}, {w: 'MASUK\u00a0RUMAH'}, {w: 'BAYI\u00a05\u00a0BULAN', s: 'a'}, {w: 'CEDERA', s: 'a'}], // no-break spaces keep each pair on its own line
    bigSize: 92,
    sub: 'Monyet dipercayai masuk melalui tingkap terbuka, kata polis.',
    hero: {kind: 'map', pose: pose(AREA[0], AREA[1], 40, 1150), hl: Object.fromEntries(PATCHES.filter((p) => p.maskA).map((p) => [p.maskA as string, 0.22]))},
  },
  dur: DUR,
  date: '22//NOV//2026',
  tag: 'KENYATAAN POLIS, 24 NOV',
  headSize: 52,
  head: [[{w: 'Bayi 5 bulan cedera di muka,', s: 'b'}], [{w: 'dipercayai diserang', s: 'b'}, {w: 'monyet liar.', s: 'a'}]],
  brief: 'Sungai Buloh, Ahad, 22 Nov, kira-kira 8.18 malam.',
  pill: 'POLIS',
  sources: ['sinarharian.com.my (24 Nov 2026, 8.35 pagi dan 11.09 mlm)', 'utusan.com.my (24 Nov 2026, 2.07 ptg)', 'wildlife.gov.my (talian Perhilitan)'],
  barcode: ['PAKSI\\RADAR', '24.11.2026', 'SELANGOR'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED},
    {t: HERO_FROM, ...LANDED},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'seal', tag: 'KENYATAAN POLIS, 24 NOV', lat: 3.0, lon: 101.35}], // S4: lower-left, clear of the series tag
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'SUNGAI BULOH', at: DIVE_FROM + 1.0},
    ],
    ring: {pts: RING, from: DIVE_FROM + 0.1, to: OP_FROM + 0.3},
    anchors: [],
    until: OP_FROM + 0.3,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard draws the real card over an opaque screen
    credit: 'SUMBER: KETUA POLIS DAERAH SUNGAI BULOH MELALUI SINAR HARIAN DAN UTUSAN, KETUA PENGARAH PERHILITAN MELALUI SINAR HARIAN. TALIAN: WILDLIFE.GOV.MY. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.22},
    {at: HERO_FROM, sfx: 'cut', vol: 0.14},
    {at: OP_FROM, sfx: 'tick', vol: 0.16},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarMonyet = makeRadar(monyet);
