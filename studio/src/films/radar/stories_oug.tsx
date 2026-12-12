// RADAR, built Wed 2 Dis 2026 (user pick #7 from the 12:16 recent-news list, "do"): police (ACP Hoo Chang Hook, Brickfields) hunt a
// man, about 33, Myanmar national per police, suspected of a sexual assault on a pupil aged 8 in a school toilet in Taman OUG, KL,
// last week (FMT 27 Nov vs Utusan "Ahad lalu": shown as "minggu lalu"). Investigated under s.14(a) Act 792. Not arrested as of
// media reports 2 Dis. Facts research/radar_oug_facts.md, plan + Fable MUSTs research/plan_oug.md.
// SAFETY: map stops at neighbourhood level (no z16 patch, no map 'hd') so no school compound can be picked out; no school marker;
// child never drawn; offence word once (AreaText); nothing sexual on cover/hook/hashtags. Hero: case file (new family). Cover A. Kit tactical 255.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import FULL from './oug/dive.json';
import {ACT_CUES, ACT_S, ASK, AREA_S, ActCard, AreaMap, AreaText, OUG, S} from './oug/Beats';
import {FILE_CUES, FILE_S, FileStage} from './oug/File3D';

// ponytail: drop the finest (2.4 m) dive level on purpose; area level only (child-safety), so no 'hd' map.
const FULL_DIVE = FULL as DiveSpec;
const DIVE: DiveSpec = {...FULL_DIVE, patches: FULL_DIVE.patches.slice(0, 2), ground: FULL_DIVE.ground?.slice(0, 2)};
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: 3.0960, lon: 101.6650, alt: 24, tilt: 52, head: 12}; // tilted: ring + light column below the text block
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.2;
const AREA_AT = LAND + 0.5;
const FILE_AT = AREA_AT + AREA_S;
const ACT_AT = FILE_AT + FILE_S;
const SUM_FROM = ACT_AT + ACT_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Polis cari seorang lelaki. Belum ditahan.', src: 'POLIS BRICKFIELDS VIA FMT, UTUSAN, 2 DIS'},
    {text: 'Dua saksi sudah beri keterangan.', src: 'POLIS VIA FMT, 2 DIS'},
  ],
  unknown: ['Kaitan suspek dengan sekolah.', 'Kenyataan sekolah atau KPM.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE);
export const TIMES = {AREA_AT, FILE_AT, ACT_AT, SUM_FROM, DUR};

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: 'linear-gradient(180deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.78) 84%, rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE) * (1 - prog(t, FILE_AT, FILE_AT + 0.6, LEAVE))}} />
);
const Under: React.FC<OverlayProps> = (p) => (
  <>
    <TopShade {...p} />
    <AreaMap {...p} at={AREA_AT} to={FILE_AT + 0.2} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, FILE_AT - 0.3, FILE_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <AreaText t={t} at={AREA_AT} to={FILE_AT} />
      <FileStage T={t - FILE_AT} k={prog(t, FILE_AT - 0.2, FILE_AT + 0.3, ARRIVE) * (1 - prog(t, ACT_AT - 0.3, ACT_AT + 0.1, LEAVE))} />
      <ActCard T={t - ACT_AT} />
    </>
  );
};

export const oug: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 255},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'A',
    kicker: 'TAMAN OUG, KUALA LUMPUR. MINGGU LALU',
    big: [{w: 'KES DI TANDAS'}, {w: '\nSEKOLAH:'}, {w: '\nPOLIS CARI', s: 'a'}, {w: '\nSEORANG LELAKI', s: 'a'}],
    bigSize: 96,
    sub: 'Suspek belum ditahan. Polis minta orang ramai jangan buat spekulasi.',
    hero: {kind: 'map', pose: {...LANDED, alt: 34}, marks: []},
  },
  dur: DUR,
  date: '02//DIS//2026',
  tag: 'KATA POLIS BRICKFIELDS',
  headSize: 52,
  head: [[{w: S.head1, s: 'b'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'a'}]],
  brief: S.brief,
  pill: 'POLIS',
  sources: [
    'freemalaysiatoday.com (2 Dis, 9.32 dan 9.49 pagi): ACP Hoo Chang Hook, Ketua Polis Daerah Brickfields',
    'utusan.com.my (2 Dis, 10.04 pagi): talian polis',
    'Akta 792, seksyen 14 (lom.agc.gov.my)',
  ],
  barcode: ['PAKSI\\RADAR', '02.12.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: OUG, land: LAND, place: 'TAMAN OUG', region: 'KUALA LUMPUR', time: 'MINGGU LALU'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: AREA_AT, ...LANDED},
    ...orbit(LANDED, AREA_AT, DUR, 30),
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: OUG[0], lon: OUG[1], from: PIN_FROM, to: DIVE_FROM, label: 'Taman OUG', sub: 'KUALA LUMPUR', side: 'right'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.4},
      {name: 'TAMAN OUG', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: AREA_AT,
  },
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS BRICKFIELDS VIA FMT DAN UTUSAN. AKTA 792. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS, DOMAIN AWAM',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: FILE_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...FILE_CUES.turns.map((a) => ({at: FILE_AT + a, sfx: 'tick', vol: 0.14})),
    {at: FILE_AT + FILE_CUES.stamp, sfx: 'hit', vol: 0.2},
    {at: ACT_AT + ACT_CUES.tip, sfx: 'cut', vol: 0.14},
    {at: ACT_AT + ACT_CUES.warn, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarOug = makeRadar(oug);
