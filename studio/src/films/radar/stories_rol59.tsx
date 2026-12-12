// RADAR, built Sat 5 Dis 2026 (user pick #1 "do no.1" from the 01:00 recent-news list; "consult with fable all your questions",
// "make 3d elements", DBP standard Malay). PM Anwar, 4 Dis (after Friday prayers, USJ 9): 59 KL lots set aside for River of Life in
// 2017 are taken back because conditions were not met; small lots -> green space, others for the people, mainly low income.
// Facts research/radar_rol59_facts.md, plan + Fable MUSTs research/plan_rol59.md. Hero: 3D counting board (ink-line, ILUSTRASI).
// KL whole-state open, dive to the Klang-Gombak confluence (project area, NOT a lot). Cover B. Kit stealth 268.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './rol59/dive.json';
import {ASK, AREA_CUES, AREA_S, AreaMap, AreaText, LOT_CHIPS, PERTEMUAN, S} from './rol59/Beats';
import {LOTS_LEN, LOT_CUES, LotsStage} from './rol59/Lots3D';

const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: 3.1300, lon: 101.6957, alt: 6.2, tilt: 48, head: 8};
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.4;
const AREA_AT = LAND + 0.5;
const LOTS_AT = AREA_AT + AREA_S;
const SUM_FROM = LOTS_AT + LOTS_LEN;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Sebanyak 59 lot tanah kembali menjadi milik kerajaan.', src: 'PERDANA MENTERI MELALUI BERNAMA, 4 DIS'},
    {text: 'Menteri Hannah Yeoh sedang mengkaji kegunaan lot tersebut.', src: 'BERNAMA, 4 DIS'},
  ],
  unknown: ['Lokasi, keluasan dan penerima 59 lot itu.', 'Syarat yang tidak dipatuhi.', 'Nasib 7 lot yang telah dilupuskan.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 10) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {AREA_AT, LOTS_AT, SUM_FROM, DUR};

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 700, background: 'linear-gradient(180deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.78) 84%, rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE) * (1 - prog(t, LOTS_AT, LOTS_AT + 0.6, LEAVE))}} />
);
const Under: React.FC<OverlayProps> = (p) => (
  <>
    <TopShade {...p} />
    <AreaMap {...p} at={AREA_AT} to={LOTS_AT + 0.2} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => {
  const photo = prog(t, AREA_AT + AREA_CUES.photo - 0.2, AREA_AT + AREA_CUES.photo + 0.3, ARRIVE);
  const cards = Math.max(0.6 * photo, prog(t, LOTS_AT - 0.3, LOTS_AT + 0.1, ARRIVE)) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <AreaText t={t} at={AREA_AT} to={LOTS_AT} />
      <LotsStage T={t - LOTS_AT} k={prog(t, LOTS_AT - 0.2, LOTS_AT + 0.3, ARRIVE) * (1 - prog(t, SUM_FROM - 0.3, SUM_FROM + 0.1, LEAVE))} chips={LOT_CHIPS} />
    </>
  );
};

export const rol59: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 268},
  label: {series: 'RADAR', topic: 'Tanah'},
  coverCard: {
    layout: 'B',
    kicker: 'TANAH SUNGAI NADI KEHIDUPAN',
    big: [{w: '59 LOT TANAH'}, {w: '\nDIAMBIL', s: 'a'}, {w: '\nSEMULA', s: 'a'}],
    bigSize: 120,
    sub: 'Kabinet memutuskannya kerana syarat tidak dipatuhi.',
    hero: {kind: 'image', src: 'radar/rol59/cover_hero.png', w: 1080, top: 760},
  },
  dur: DUR,
  date: '04//DIS//2026',
  tag: 'KATA PERDANA MENTERI',
  headSize: 52,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'BERNAMA',
  sources: [
    'bernama.com (4 Dis): Perdana Menteri selepas solat Jumaat, Masjid Al-Falah USJ 9',
    'freemalaysiatoday.com (4 Dis): 59 lot River of Life diambil semula',
    'Laporan Ketua Audit Negara 2/2024 (dipetik The Star, Malay Mail, FMT)',
  ],
  barcode: ['PAKSI\\RADAR', '04.12.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'full', target: PERTEMUAN, land: LAND, place: 'PERTEMUAN SUNGAI KLANG DAN GOMBAK', region: 'KUALA LUMPUR', time: '4 DIS 2026'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: AREA_AT, ...LANDED},
    ...orbit(LANDED, AREA_AT, DUR, 30),
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.4},
      {name: 'MASJID JAMEK', at: DIVE_FROM + 1.9},
    ],
    anchors: [],
    until: AREA_AT,
  },
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, FMT, EDGEPROP (4 DIS 2026). LKAN 2/2024 DIPETIK THE STAR, MALAY MAIL. PAPAN 59 LOT: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: AREA_AT + AREA_CUES.photo, sfx: 'cut', vol: 0.14},
    {at: LOTS_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: LOTS_AT + LOT_CUES.lift, sfx: 'tick', vol: 0.14},
    {at: LOTS_AT + LOT_CUES.grow, sfx: 'tick', vol: 0.14},
    {at: LOTS_AT + LOT_CUES.flip, sfx: 'whoosh', vol: 0.16},
    {at: LOTS_AT + LOT_CUES.stamp, sfx: 'impact', vol: 0.24},
    {at: LOTS_AT + LOT_CUES.tree, sfx: 'tick', vol: 0.12},
    {at: LOTS_AT + LOT_CUES.house, sfx: 'tick', vol: 0.12},
  ],
};

export const RadarRol59 = makeRadar(rol59);
