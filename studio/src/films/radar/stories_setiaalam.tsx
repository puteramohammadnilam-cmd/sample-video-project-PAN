// RADAR, built Wed 2 Dis 2026 morning (user pick #1 from the 06:47 recent-news list, "make content"): flash flood at SK Setia Alam,
// Shah Alam, Tue 1 Dis. Afternoon-session pupils stuck at school from 4.30 pm; Bomba got the call at 9 pm; all out by 11 pm (Hamdan
// Hamzah, JBPM Selangor, via Utusan 2 Dis 12.50 am, single outlet); 20 still being brought out by 4x4 (JBPM via Sinar, Kosmo, Bernama).
// The 80/60 (viral) and 631/65 (Utusan narration) counts are not shown. Facts research/radar_setiaalam_facts.md, plan + advisor fixes
// research/plan_setiaalam.md. Hero: depth ruler + evening dial (clock family, not in the last 5). Cover A. Kit tactical 253.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './setiaalam/dive.json';
import {ASK, CLOCK_CUES, CLOCK_S, ClockBeat, DEPTH_CUES, DEPTH_S, DepthBeat, PARK_S, ParkMap, ParkText, S, SCHOOL} from './setiaalam/Beats';

const OPEN = stateView('Selangor');
const LANDED = {lat: 3.1160, lon: 101.4528, alt: 18, tilt: 30, head: 0}; // school and Institut Kesihatan Negara both under the text
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.4;
const PARK_AT = LAND + 0.6;
const DEPTH_AT = PARK_AT + PARK_S;
const CLOCK_AT = DEPTH_AT + DEPTH_S;
const SUM_FROM = CLOCK_AT + CLOCK_S;
// advisor MUST 6: time-stamped status lines; "air surut" not sourced to the 3.20 pm Media Selangor stamp
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Tiada kecederaan dilaporkan setakat malam tadi.', src: 'SINAR HARIAN, 1 DIS, 10.43 MLM'},
    {text: 'Laporan media berbeza, dari 80 hingga 631 murid.', src: 'SINAR, KOSMO (TULAR) DAN UTUSAN'},
  ],
  unknown: ['Jumlah rasmi murid yang terkandas.', 'Status sesi sekolah hari ini, setakat 7.30 pagi.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {PARK_AT, DEPTH_AT, CLOCK_AT, SUM_FROM, DUR};

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 790, background: 'linear-gradient(180deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.78) 84%, rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE) * (1 - prog(t, DEPTH_AT, DEPTH_AT + 0.6, LEAVE))}} />
);
const Under: React.FC<OverlayProps> = (p) => (
  <>
    <TopShade {...p} />
    <ParkMap {...p} at={PARK_AT} to={DEPTH_AT + 0.2} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, DEPTH_AT - 0.3, DEPTH_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      {/* the landed map keeps orbiting under the cards (moving background) */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <ParkText t={t} at={PARK_AT} to={DEPTH_AT} />
      <DepthBeat T={t - DEPTH_AT} />
      <ClockBeat T={t - CLOCK_AT} />
    </>
  );
};

export const setiaalam: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 253},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'A',
    kicker: 'SK SETIA ALAM, SHAH ALAM. SELASA 1 DIS',
    big: [{w: 'TERKANDAS HINGGA'}, {w: '11 MALAM', s: 'a'}],
    sub: 'Banjir kilat di sekolah. Bomba bawa keluar 20 murid yang masih tinggal dengan 4x4.',
    hero: {kind: 'map', pose: {lat: 3.0985, lon: 101.4535, alt: 7, tilt: 32, head: 0}, marks: [{lat: SCHOOL[0], lon: SCHOOL[1], label: 'SK Setia Alam', sub: 'SHAH ALAM', side: 'right'}]},
  },
  dur: DUR,
  date: '01//DIS//2026',
  tag: 'SELASA 1 DIS, PETANG',
  headSize: 52,
  head: [[{w: S.head1, s: 'b'}], [{w: S.head2, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'KATA BOMBA',
  sources: [
    'utusan.com.my (2 Dis, 12.50 pagi): Hamdan Hamzah, JBPM Selangor',
    'sinarharian.com.my, kosmo.com.my (1 Dis, 10.42 dan 10.43 mlm)',
    'freemalaysiatoday.com / Bernama (1 Dis, 11.44 mlm)',
    'bharian.com.my, mediaselangor.com (1 Dis)',
  ],
  barcode: ['PAKSI\\RADAR', '01.12.2026', 'SHAH ALAM'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: SCHOOL, land: LAND, place: 'SK SETIA ALAM', region: 'SHAH ALAM, SELANGOR', time: 'SELASA 1 DIS, PETANG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: PARK_AT, ...LANDED},
    ...orbit(LANDED, PARK_AT, DUR, 36),
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: SCHOOL[0], lon: SCHOOL[1], from: PIN_FROM, to: DIVE_FROM, label: 'SK Setia Alam', sub: 'SHAH ALAM', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: DIVE_FROM + 0.4},
      {name: 'SHAH ALAM', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: PARK_AT,
  },
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JBPM SELANGOR VIA UTUSAN, SINAR HARIAN, KOSMO, BERNAMA, BERITA HARIAN. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: PARK_AT + 1.0, sfx: 'blip', vol: 0.16},
    {at: DEPTH_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: DEPTH_AT + DEPTH_CUES.water, sfx: 'riser', vol: 0.24},
    {at: CLOCK_AT + 0.1, sfx: 'whoosh', vol: 0.16},
    ...CLOCK_CUES.rows.map((a, i) => ({at: CLOCK_AT + a, sfx: i === CLOCK_CUES.rows.length - 1 ? 'blip' : 'tick', vol: 0.14})),
  ],
};

export const RadarSetiaAlam = makeRadar(setiaalam);
