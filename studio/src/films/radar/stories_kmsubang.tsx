// RADAR, built Tue 1 Dis 2026 night for a Wed 2 Dis 7-8 am post (user pick #1 from the 22:27 recent-news list, angle reworked with the
// advisor): Sungai Damansara at the JPS Kampung Melayu Subang station rose from 14.58 m (3.20 pm) to 18.39 m (4.30 pm), about 1 m over the
// 17.4 m danger line (JPS JSON, station 3115084_); MBSA named Jalan Jati and Jalan Merbau among the flooded roads (Sinar Harian 8.35 pm).
// Then the November promises and their status: bund +0.5 to 1 m (allocation to be sought, 4 Nov), deepening Sungai Pelempas (to start
// 12 Nov), temporary retention pond (planned, 3 Nov); no completion date found for any. Facts research/kmsubang_facts.md, plan + advisor
// research/plan_kmsubang.md. Hero: ink-line 3D set (kmsubang/Bank3D.tsx), promises only, no river-over-bund. Cover C. Kit stealth 252.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './subang/dive.json';
import {BankStage, HERO_LEN, T_END_LINE} from './kmsubang/Bank3D';
import {ASK, GAUGE_CUES, GAUGE_S, GaugeBeat, ROADS_S, RoadsMap, RoadsText, S, VILLAGE, life} from './kmsubang/Beats';

const OPEN = stateView('Selangor');
const LANDED = {lat: 3.158, lon: 101.5375, alt: 10, tilt: 30, head: 0}; // as the 4 Nov post: roads and river sit under the text
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.4; // diveRule: 85x needs 3.3 s
const ROADS_AT = LAND + 0.6;
const GAUGE_AT = ROADS_AT + ROADS_S;
const HERO_AT = GAUGE_AT + GAUGE_S;
const SUM_FROM = HERO_AT + HERO_LEN;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Untuk aduan, hubungi MBSA di 03-5510 5811.', src: 'MBSA VIA SINAR HARIAN, 1 DIS'},
    {text: 'Projek tebatan besar dijangka siap 2029.', src: 'R. RAMANAN, MP SUNGAI BULOH, THE STAR 3 NOV'},
  ],
  unknown: ['Bila ban, sungai dan kolam akan siap.', 'Punca air naik di dua jalan itu.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), 8.0) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {ROADS_AT, GAUGE_AT, HERO_AT, SUM_FROM, DUR};

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 790, background: 'linear-gradient(180deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.78) 84%, rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE) * (1 - prog(t, GAUGE_AT, GAUGE_AT + 0.6, LEAVE))}} />
);
const Under: React.FC<OverlayProps> = (p) => (
  <>
    <TopShade {...p} />
    <RoadsMap {...p} at={ROADS_AT} to={GAUGE_AT + 0.2} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = life(t, GAUGE_AT - 0.3, SUM_FROM + 0.4, 0.4, 0.3);
  const hk = life(t, HERO_AT, SUM_FROM, 0.5, 0.4);
  return (
    <>
      {/* the landed map keeps orbiting under the cards (moving background); the 3D take gets a near-opaque scrim */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: hk * 0.92}} />
      <RoadsText t={t} at={ROADS_AT} to={GAUGE_AT} />
      <GaugeBeat T={t - GAUGE_AT} />
      <BankStage T={t - HERO_AT} k={hk} />
    </>
  );
};

export const kmsubang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 252},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'C',
    kicker: 'ILUSTRASI. KAMPUNG MELAYU SUBANG, 1 DIS',
    big: [{w: 'SUNGAI ATAS PARAS'}, {w: 'BAHAYA LAGI', s: 'a'}],
    bigSize: 120,
    sub: 'Kampung Melayu Subang, 1 Dis. Tiga kerja segera diumumkan November, tiada tarikh siap.',
    hero: {kind: 'image', src: 'kmsubang/cover3d.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '01//DIS//2026',
  tag: 'SELASA 1 DIS, PETANG',
  headSize: 52,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'DATA JPS',
  sources: [
    'publicinfobanjir.water.gov.my (JPS, stesen 3115084, 1 Dis)',
    'sinarharian.com.my (1 Dis, 8.35 mlm): senarai jalan MBSA',
    'thestar.com.my (2, 3, 4 Nov)',
    'bernama.com (11 Nov)',
    'berita.rtm.gov.my (3 Nov)',
  ],
  barcode: ['PAKSI\\RADAR', '01.12.2026', 'SHAH ALAM'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: VILLAGE, land: LAND, place: 'KAMPUNG MELAYU SUBANG', region: 'SHAH ALAM, SELANGOR', time: 'SELASA 1 DIS, PETANG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ROADS_AT, ...LANDED},
    ...orbit(LANDED, ROADS_AT, DUR, 36),
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: VILLAGE[0], lon: VILLAGE[1], from: PIN_FROM, to: DIVE_FROM, label: 'Kampung Melayu Subang', sub: 'SHAH ALAM', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: DIVE_FROM + 0.4},
      {name: 'SHAH ALAM', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: ROADS_AT,
  },
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JPS (PUBLIC INFOBANJIR), MBSA VIA SINAR HARIAN, THE STAR, BERNAMA, RTM. ILUSTRASI: LUKISAN PAKSI. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: ROADS_AT + 0.8, sfx: 'blip', vol: 0.16},
    {at: GAUGE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: GAUGE_AT + GAUGE_CUES.rise, sfx: 'riser', vol: 0.26},
    {at: GAUGE_AT + GAUGE_CUES.over, sfx: 'blip', vol: 0.18},
    {at: HERO_AT + 0.2, sfx: 'whoosh', vol: 0.16},
    {at: HERO_AT + T_END_LINE - 0.4, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarKmSubang = makeRadar(kmsubang);
