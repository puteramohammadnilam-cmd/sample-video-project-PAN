// RADAR, Sun 22 Nov 2026: two women died after being thrown from a gold Mercedes-Benz at KM 34 Lebuhraya Persekutuan towards Kuala Lumpur, about
// 5.30 am Sat 21 Nov (police told about 7 am). The car lost control, hit the embankment on the left shoulder and spun (police, preliminary); the
// rear-seat passengers, local women in their 20s and 30s, were thrown out through the rear windscreen; the driver, a local man believed 20s, fled
// and is being traced. s.41(1) Road Transport Act 1987. ACP Shamsudin Mamat, IPD Petaling Jaya. Facts + claim table: research/radar_tercampak_facts.md.
// Spec: research/plan_22nov_batch.md section 1 + advisor notes (binding): only the stated sequence in the 3D take, ILUSTRASI label for the whole
// take, core kit sounds only and soft (no impact, no glass), no phonk, no question, witness appeal card, "Takziah kepada keluarga." Cover B, kit tactical 211.
// KM 34 is not located by any source (IPD Petaling Jaya handled it): the OSM Federal Highway inside Petaling Jaya is lit, the label says so, no pin.
// Night open (crash 5.30 am, NASA VIIRS lights), whole Selangor orbit seal, one dive to the middle of the lit segment, mission calm.
import React from 'react';
import {prog, LEAVE} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {CrashStage, HERO_LEN, T_STOP} from './tercampak/Crash3D';
import {CLOSE_S, ClosingCard, KM_S, KmChip, RoadLine, S, life} from './tercampak/Beats';
import DIVE from './tercampak/dive.json';

export const SIGN_OFF = S.signOff; // no question (advisor + coordinator)
type LL = [number, number];
const TARGET: LL = [3.0848, 101.6236]; // middle of the lit Petaling Jaya segment (OSM ways, lon 101.591 to 101.656), not KM 34 itself
const OPEN = stateView('Selangor');
const LANDED = {lat: TARGET[0], lon: TARGET[1], alt: 9, tilt: 0, head: 0};
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.ceil(Math.max(2.4, 0.75 * Math.log(OPEN.alt / LANDED.alt)) * 10 + 1) / 10; // diveRule
const KM_FROM = LAND - 1.5;
const HERO_FROM = Math.max(LAND + 2.4, KM_FROM + KM_S + 0.2); // landing title gone, caveat read
const SUM_FROM = HERO_FROM + HERO_LEN + 0.1;
const DUR = Math.round((SUM_FROM + CLOSE_S) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const KNOWN: SummaryBeat = {kind: 'known', from: SUM_FROM, to: DUR, known: [{text: S.driver, src: 'IPD PETALING JAYA, 21 NOV'}], unknown: [S.unknown]};
void minSOf;

const Top: React.FC<OverlayProps> = ({t, proj}) => {
  const hk = life(t, HERO_FROM, HERO_FROM + HERO_LEN, 0.5, 0.4);
  return (
    <>
      <RoadLine t={t} proj={proj} from={LAND - 0.2} to={HERO_FROM + 0.2} />
      <KmChip t={t} from={KM_FROM} to={HERO_FROM} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.9)', opacity: hk * 0.95}} />
      <CrashStage T={t - HERO_FROM} k={hk} />
    </>
  );
};
// the closing card carries its own night map (slow drift east along the lit road), so the engine's summary layer under it never shows
const closePose = (k: number) => ({...LANDED, lon: LANDED.lon + 0.018 * k, alt: LANDED.alt * (1 + 0.06 * k)});
const Front: React.FC<OverlayProps> = ({t}) => <ClosingCard t={t} from={SUM_FROM} to={DUR} followAt={DUR - 4.1} patches={[WORLD, ...PATCHES]} pose={closePose} />;
const lit = (t: number) => 0.25 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));

export const tercampak: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 211},
  label: {series: 'RADAR', topic: 'JalanRaya'},
  night: () => 1,
  coverCard: {
    layout: 'B',
    kicker: 'LEBUHRAYA PERSEKUTUAN, SABTU 21 NOV',
    big: [{w: '2 WANITA MAUT'}, {w: 'TERCAMPAK', s: 'a'}],
    bigSize: 112,
    sub: 'Pemandu Mercedes lari. Polis sedang mengesan.',
    hero: {kind: 'map', pose: {...LANDED, alt: 14}, hl: {}},
  },
  dur: DUR,
  date: '22//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [[{w: '2 wanita maut tercampak', s: 'a'}], [{w: 'dari Mercedes-Benz,', s: 'b'}], [{w: 'pemandu lari.', s: 'b'}]],
  brief: 'Polis cari pemandu Mercedes-Benz warna emas selepas dua wanita maut di Lebuhraya Persekutuan.',
  pill: 'POLIS',
  sources: [
    'bernama.com (21 Nov, kenyataan IPD Petaling Jaya)',
    'kosmo.com.my (21 Nov)',
    'freemalaysiatoday.com (21 Nov)',
    'buletintv3.my (21 Nov)',
  ],
  barcode: ['PAKSI\\RADAR', '22.11.2026', 'KM 34'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'LEBUHRAYA PERSEKUTUAN', place: 'LEBUHRAYA PERSEKUTUAN', region: 'PETALING JAYA, SELANGOR', time: 'SABTU 21 NOV, KIRA-KIRA 5.30 PAGI'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    {t: SUM_FROM, ...LANDED},
    {t: DUR, ...LANDED, lon: LANDED.lon + 0.018, alt: LANDED.alt * 1.06},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'LEBUHRAYA PERSEKUTUAN, SABTU 21 NOV'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'PETALING JAYA', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    until: LAND + 0.6,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [KNOWN],
    ask: '.', // placeholder: no question. The engine needs a non-empty ask; ClosingCard (tercampak/Beats.tsx) covers it with an opaque card
    credit: 'SUMBER: IPD PETALING JAYA VIA BERNAMA, KOSMO, FMT, BULETIN TV3 (21 NOV). ILUSTRASI: LUKISAN PAKSI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. CAHAYA MALAM: NASA GIBS (VIIRS BLACK MARBLE)',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.14},
    {at: HERO_FROM + T_STOP + 0.4, sfx: 'blip', vol: 0.14},
    {at: SUM_FROM + 0.3, sfx: 'cut', vol: 0.14},
  ],
};

export const RadarTercampak = makeRadar(tercampak);
