// RADAR, Tue 24 Nov 2026: the US Commerce Department's BIS added 7 entities to its Entity List (final rule FR Doc 2026-23999, filed
// public inspection Mon 23 Nov 4.15 pm ET, published Wed 25 Nov): MSFusion Sdn. Bhd., PT Megaspeed International and Speedmatrix Sdn Bhd
// under Malaysia; three under Singapore; one under Thailand. Reason: "significant risk ... diversion of advanced computing commodities to
// unauthorized end uses or end users"; licence for all items subject to the EAR, presumption of denial. 7 unique Malaysian addresses,
// 5 in Johor; MSFusion at Eko Galleria B0341, PT Megaspeed and Speedmatrix at B0342 (Blok B).
// Facts: research/plan_entitylist.md (claim table), research/radar_blacklist_primary.md, rule text research/blacklist_src/.
// Advisor fixes (binding): research/plan_entitylist_advisor.md. Risk assessment, not a charge: said on screen.
// Hero DOCUMENT ZOOM (none in the last 5). Open: SEA wide, three orbit seals. Johor whole-state view + dive to the Eko Galleria complex
// (box on the complex only, no unit or company tags on the satellite). No mission layer (companies, not suspects). Cover A. Kit stealth 220 (investigation).
import React from 'react';
import {LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './entitylist/dive.json';
import {DocBeat, EkoRows, JohorDots, WhoCard} from './entitylist/Beats';
import * as T from './entitylist/timeline';
import {life} from './sbpkk/Beats';

export const ASK = T.ASK;
const TAN15 = Math.tan((15 * Math.PI) / 180);
/** Pose with the target lat/lon drawn yPin px down the frame at mpp ground metres per pixel (trafikpg). */
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Johor');
const MPP = 1.8;
const LANDED = pose(T.EKO[0], T.EKO[1], MPP, 680); // complex at y ~680: D2 above it, the table rows below it
const OPEN_END = {...OPEN, alt: OPEN.alt * 0.94}; // slow push under the document (no static frame)
const DRIFT = {...LANDED, alt: LANDED.alt * 0.93};

const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN};
const SUM_WORDS = [...T.SUM_KNOWN.map((k) => k.text), ...T.SUM_UNKNOWN, T.ASK].join(' ').split(/\s+/).length;
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
const johorLit = (t: number) => 0.28 * (1 - prog(t, T.DIVE_FROM + 0.6, T.DIVE_FROM + 2.0, LEAVE));

const Over: React.FC<OverlayProps> = (p) => <JohorDots {...p} />;

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    {/* one scrim across the document beats, a second under the who-card (the map shows between them) */}
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: life(t, T.DOC_FROM - 0.1, T.MAP_FROM + 0.1, 0.45, 0.45)}} />
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: life(t, T.E_FROM - 0.1, T.SUM_FROM + 0.2, 0.4, 0.4)}} />
    <DocBeat t={t} />
    <EkoRows t={t} from={T.LAND + 0.1} to={T.E_FROM} />
    <WhoCard t={t} from={T.E_FROM} to={T.SUM_FROM} />
  </>
);

export const entitylist: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 220},
  label: {series: 'RADAR', topic: 'Teknologi'},
  coverCard: {
    layout: 'A',
    kicker: 'SENARAI ENTITI AMERIKA, 23 NOV',
    big: [{w: 'AS SENARAI HITAM'}, {w: '3 SYARIKAT', s: 'a'}, {w: 'BERALAMAT DI MALAYSIA'}],
    bigSize: 92,
    sub: 'Lima daripada tujuh alamat yang disenaraikan di Johor.',
    hero: {
      kind: 'map',
      pose: {...OPEN},
      hl: Object.fromEntries(PATCHES.filter((p) => p.maskA).slice(0, 1).map((p) => [p.maskA as string, 0.25])),
      marks: [
        {lat: T.EKO[0], lon: T.EKO[1], label: 'Iskandar Puteri', side: 'left'},
        {lat: 1.4634, lon: 103.7625, label: 'Johor Bahru', side: 'right'},
      ],
    },
  },
  dur: DUR,
  date: '23//NOV//2026',
  tag: 'PERATURAN AS, 23 NOV',
  headSize: 50,
  head: [[{w: 'Amerika senarai hitam', s: 'b'}], [{w: '3 syarikat beralamat di Malaysia.', s: 'a'}]],
  brief: 'Atas risiko cip dan komputer canggih dilencongkan.',
  pill: 'BIS',
  sources: [
    'public-inspection.federalregister.gov/2026-23999.pdf (23 Nov)',
    'freemalaysiatoday.com (13 dan 24 Nov)',
    'thestar.com.my (14 dan 24 Nov, Reuters)',
  ],
  barcode: ['PAKSI\\RADAR', '24.11.2026', 'JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, johorLit),
  cam: [
    {t: 0, ...OPEN},
    {t: T.SEAL_TO, ...OPEN},
    {t: T.DIVE_FROM, ...OPEN_END},
    {t: T.LAND, ...LANDED, pan: 0.35},
    {t: T.E_FROM, ...DRIFT},
    ...orbit(DRIFT, T.E_FROM, DUR, 18, 36),
  ],
  seals: [
    {place: 'Johor', from: 0.15, to: 2.75, style: 'seal'}, // seal style draws no tag: the 5-of-7 line is a chip (JohorDots)
  ],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'JOHOR', at: 0.3},
      {name: 'ISKANDAR PUTERI', at: T.DIVE_FROM + 1.6},
      {name: 'EKO GALLERIA', at: T.DIVE_FROM + 3.0},
    ],
    box: {at: T.EKO, km: 0.22, from: T.DIVE_FROM + 2.6, to: T.E_FROM + 0.2},
    // Johor Bahru as the known place: the dive carries a measured line to it until the box takes over
    anchors: [{name: 'JOHOR BAHRU', at: [1.4634, 103.7625], from: T.MAP_FROM, to: T.DIVE_FROM + 2.8, dist: '16 KM', origin: {at: T.EKO, from: T.DIVE_FROM + 0.8}}],
    until: T.E_FROM,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: T.SUM_FROM, to: SUM_TO}],
    ask: T.ASK,
    credit: T.CREDIT,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: T.DOC_FROM, sfx: 'cut', vol: 0.22},
    {at: T.DOC_FROM + 0.6, sfx: 'type', vol: 0.14},
    {at: T.DOC_FROM + 2.0, sfx: 'type', vol: 0.14},
    {at: T.DOC_FROM + T.B_S + 0.5, sfx: 'type', vol: 0.14},
    {at: T.DOC_FROM + T.B_S + 5.6, sfx: 'type', vol: 0.16},
    {at: T.DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: T.LAND - 0.3, sfx: 'ping', vol: 0.22},
    {at: T.E_FROM, sfx: 'cut', vol: 0.2},
    {at: T.SUM_FROM + 0.3, sfx: 'cut', vol: 0.18},
  ],
};

export const RadarEntityList = makeRadar(entitylist);
