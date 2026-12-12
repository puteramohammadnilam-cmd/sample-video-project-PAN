// RADAR, Mon 23 Nov 2026: two viral claims in 16 days that police in Penang took money. 6 Nov, Puncak Erskine, Jalan Fettes,
// Tanjung Tokong: a video claims two mobile-patrol officers took money from a group; the officer lodged a police report denying it.
// 22 Nov, Relau: a social media user claims a traffic officer extorted them at a roadblock; police received a report and are
// investigating. Both cases: Timur Laut police chief ACP Abdul Rozak Muhammad, probed as fitnah under s.500 Penal Code and
// s.233 CMA 1998, with the officers' SOP and discipline also in scope; no outcome announced yet.
// Facts: research/radar_trafikpg_facts.md. Plan: research/plan_trafikpg.md + Fable fixes research/plan_trafikpg_advisor.md (binding).
// ALLEGATIONS ONLY: no viral footage or photo (police asked the public not to share), no officer faces, no uploader identity,
// never "pemuat naik disiasat". No mission layer (no lock-on readouts over a police allegation). Relau = area ring, not a point.
// Hero = claims board: DAKWAAN vs POLIS, one case card at a time with the real Sinar headline crop. Kit tactical 215. Cover A.
import React from 'react';
import {LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './trafikpg/dive.json';
import {ASK as ASK_PG, BOARD_S, CaseBoard, NET_S, NetCard, S, SPRM_S, SprmCard, TWIST_S, TwistCard} from './trafikpg/Beats';
import {life} from './sbpkk/Beats';

export const ASK = ASK_PG;

type LL = [number, number];
const TT: LL = [5.4515, 100.3048]; // Jalan Fettes, Tanjung Tokong (OSM)
const RELAU: LL = [5.3388, 100.2751]; // Relau, Bukit Jambul (OSM); exact roadblock spot not given, so an area ring
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Pulau Pinang');
const MID: LL = [(TT[0] + RELAU[0]) / 2, (TT[1] + RELAU[1]) / 2];
const LANDED = pose(MID[0], MID[1], 26, 700);
const drift = (k: number) => ({...LANDED, lat: LANDED.lat + 0.004 * k, lon: LANDED.lon + 0.003 * k, alt: LANDED.alt * (1 - 0.06 * k)});

// circle of ~1.2 km around Relau for the area ring
const RING: LL[] = Array.from({length: 36}, (_, i) => {
  const a = (i / 36) * Math.PI * 2;
  return [RELAU[0] + (1200 / 110574) * Math.sin(a), RELAU[1] + (1200 / (111320 * Math.cos((RELAU[0] * Math.PI) / 180))) * Math.cos(a)] as LL;
});

// ---------- timeline (story seconds) ----------
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + 2.5;
const PINS_HOLD = 1.3; // pins fully shown on a still map before the first story beat
const BOARD_FROM = LAND + PINS_HOLD;
const TWIST_FROM = BOARD_FROM + BOARD_S;
const NET_FROM = TWIST_FROM + TWIST_S;
const SPRM_FROM = NET_FROM + NET_S;
const SUM_FROM = SPRM_FROM + SPRM_S;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: 'Polis sahkan kedua-dua kes sedang disiasat.', src: 'KENYATAAN POLIS, 6 DAN 22 NOV'}], unknown: [S.unknown]};
const SUM_S = Math.ceil(Math.max(minSOf(KNOWN, ASK), ('Polis sahkan kedua-dua kes sedang disiasat. ' + S.unknown + ' ' + ASK).split(/\s+/).length / 3 + 0.6) * 10) / 10;
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.28 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: life(t, BOARD_FROM - 0.15, SUM_FROM, 0.5, 0.35)}} />
    <CaseBoard t={t} from={BOARD_FROM} />
    <TwistCard t={t} from={TWIST_FROM} to={NET_FROM} />
    <NetCard t={t} from={NET_FROM} to={SPRM_FROM} />
    <SprmCard t={t} from={SPRM_FROM} to={SUM_FROM} />
  </>
);

export const trafikpg: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 215},
  label: {series: 'RADAR', topic: 'Integriti'},
  coverCard: {
    layout: 'A',
    kicker: 'PULAU PINANG, TULAR 6 DAN 22 NOV',
    big: [{w: '2'}, {w: 'DAKWAAN', s: 'a'}, {w: 'RASUAH TERHADAP POLIS'}],
    bigSize: 90, // breaks as 2 DAKWAAN RASUAH / TERHADAP POLIS (BIG_W 920)
    sub: 'Kes disiasat sebagai fitnah. SOP anggota juga disiasat.',
    hero: {
      kind: 'map',
      pose: {...pose(MID[0], MID[1], 34, 640), lon: MID[1] + 0.0123}, // map nudged ~40 px left, clear of the tag
      hl: Object.fromEntries(PATCHES.filter((p) => p.maskA).map((p) => [p.maskA as string, 0.25])),
      marks: [
        {lat: TT[0], lon: TT[1], label: 'Tanjung Tokong', side: 'left'},
        {lat: RELAU[0], lon: RELAU[1], label: 'Relau', side: 'right'},
      ],
    },
  },
  dur: DUR,
  date: '22//NOV//2026',
  tag: 'KENYATAAN POLIS, 6 DAN 22 NOV',
  headSize: 52,
  head: [[{w: 'Dua dakwaan rasuah', s: 'a'}, {w: 'terhadap polis', s: 'b'}], [{w: 'di Pulau Pinang, dalam 16 hari.', s: 'b'}]],
  brief: 'Polis siasat kes sebagai fitnah, dan juga SOP anggota.',
  pill: 'POLIS',
  sources: ['sinarharian.com.my (6 dan 22 Nov 2026)', 'freemalaysiatoday.com (22 Nov 2026)', 'malaymail.com (7 Nov 2026, Bernama)'],
  barcode: ['PAKSI\\RADAR', '22.11.2026', 'PULAU PINANG'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: BOARD_FROM, ...LANDED},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Pulau Pinang', from: 0.15, to: 2.75, style: 'seal', tag: 'DAKWAAN TULAR, 6 DAN 22 NOV'}],
  badges: [],
  pins: [{lat: TT[0], lon: TT[1], from: DIVE_FROM + 1.2, to: BOARD_FROM + 0.4, label: 'TANJUNG TOKONG', sub: 'TULAR 6 NOV', side: 'left'}],
  locator: {
    ladder: [
      {name: 'PULAU PINANG', at: 0.3},
      {name: 'GEORGE TOWN', at: DIVE_FROM + 1.0},
    ],
    ring: {pts: RING, from: DIVE_FROM + 0.1, to: BOARD_FROM + 0.4},
    anchors: [{name: 'RELAU, TULAR 22 NOV', at: RELAU, from: DIVE_FROM + 1.2, to: BOARD_FROM + 0.4}],
    until: BOARD_FROM + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SINAR HARIAN (6 DAN 22 NOV), FMT (22 NOV), BERNAMA VIA MALAY MAIL (7 NOV), PORTAL ADUAN SPRM. FOTO: SINAR HARIAN. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: LAND - 0.5, sfx: 'pin', vol: 0.2},
    {at: BOARD_FROM, sfx: 'cut', vol: 0.22},
    {at: TWIST_FROM, sfx: 'cut', vol: 0.2},
    {at: NET_FROM, sfx: 'cut', vol: 0.18},
    {at: SPRM_FROM, sfx: 'tick', vol: 0.2},
    {at: SUM_FROM + 0.3, sfx: 'cut', vol: 0.18},
  ],
};

export const RadarTrafikPg = makeRadar(trafikpg);
