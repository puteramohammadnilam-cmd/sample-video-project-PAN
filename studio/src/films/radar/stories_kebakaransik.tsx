// RADAR, Sat 21 Nov 2026: two young siblings (16 months and 3 years) died in a fire early Saturday at Kampung Teloi Tua, Sik, Kedah.
// Bomba early finding: no gas cylinders found in the burned building, the gas store next door not involved; cause under investigation;
// Bomba to review CCTV from nearby buildings; a neighbour claims an explosion sound (Bomba has not confirmed). Facts: research/radar_kebakaransik_facts.md.
// Spec: research/plan_21nov_batch.md section 2 + "v2 after Fable advisor review" (binding): hero = claims board DISAHKAN / BELUM DISAHKAN.
// SENSITIVE (minors, death): no names, no scene photo ("foto tular"), no flames, no "rentung", no "berpelukan", no family details,
// NO exact pin (Sik district lit only), no clock times (Sinar's 6.11 call vs 6.27 arrival disagree), no 994 line (no official advice found),
// soft cues only, no impact. Open: whole Kedah with the state seal, one slow dive to the Sik district lit. Kit: stealth 207. Cover B.
// ENDING: SIGN_OFF "Takziah kepada keluarga." (user approved), no question; ASK is an unused empty constant.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {Patch} from './globe';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './kebakaransik/dive.json';
import {SIK_RING} from './kebakaransik/ring';
import {ASK as ASK_UNUSED, BOARD_S, ClaimsBoard, S, SignOffCard} from './kebakaransik/Beats';
import {life} from './sbpkk/Beats';

export const ASK = ASK_UNUSED;
export const SIGN_OFF = true;

const SIK: [number, number] = [5.985, 100.863]; // centre of the Sik district (ADM2 bounding box); NOT the fire site
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Kedah');
const DIST = pose(SIK[0], SIK[1], 108, 640);
const drift = (k: number) => ({...DIST, lat: DIST.lat + 0.006 * k, alt: DIST.alt * (1 - 0.035 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.75;
const DIVE_FROM = 2.75;
const DIVE_TO = 5.3;
const HERO_FROM = DIVE_TO;
const BOARD_TO = HERO_FROM + BOARD_S;
const SUM_FROM = BOARD_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.known, src: 'BOMBA, POLIS, 21 NOV'}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, 3.6);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

// ---------- map patches: whole state, three dive levels; each also carries the Sik district (maskB) ----------
const flat = ({height: _h, reliefKm: _r, ...p}: Patch & {height?: string}): Patch => p;
const DIST_COL: [number, number, number] = [1, 0.72, 0.1];
const NAMES = ['state', 'd1', 'd2', 'd3'];
const PATCHES: Patch[] = divePatches(DIVE as DiveSpec).map((p, i) => ({...flat(p), maskB: `kebakaransik/dist_${NAMES[i]}.png`, colB: DIST_COL}));
const stateLit = (t: number) => 0.2 * (1 - prog(t, DIVE_FROM + 0.4, DIVE_FROM + 2.0, LEAVE));
const distLit = (t: number) => 1 * prog(t, 2.9, 3.9, ARRIVE);
const HL: Record<string, (t: number) => number> = Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, stateLit]] : []), ...(p.maskB ? [[p.maskB, distLit]] : [])]));

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, BOARD_TO, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.6)', opacity: scrim}} />
      <ClaimsBoard t={t} from={HERO_FROM + 0.1} to={BOARD_TO} />
    </>
  );
};
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM} to={DUR} followAt={DUR - 4.1} />;

export const kebakaransik: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 207},
  label: {series: 'RADAR', topic: 'Kebakaran'},
  coverCard: {
    layout: 'B',
    kicker: 'KEBAKARAN DI SIK, KEDAH \u00B7 21 NOV',
    big: [{w: 'DUA BERADIK'}, {w: 'MENINGGAL', s: 'a'}],
    bigSize: 120,
    sub: 'Apa yang Bomba sahkan dan belum',
    hero: {kind: 'map', pose: pose(SIK[0], SIK[1], 250, 1150), hl: Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, 0.2]] : []), ...(p.maskB ? [[p.maskB, 1]] : [])]))},
  },
  dur: DUR,
  date: '21//NOV//2026',
  tag: 'KENYATAAN BOMBA, 21 NOV',
  headSize: 52,
  head: [[{w: 'Dua beradik', s: 'b'}, {w: 'meninggal', s: 'a'}, {w: 'dalam kebakaran di Sik.', s: 'b'}], [{w: 'Ini yang Bomba sahkan dan belum.', s: 'b'}]],
  brief: 'Bomba akan semak CCTV berdekatan.',
  pill: 'BOMBA DAN POLIS',
  sources: ['sinarharian.com.my (21 Nov 2026)', 'kosmo.com.my (21 Nov 2026)'],
  barcode: ['PAKSI\\RADAR', '21.11.2026', 'KEDAH'],
  patches: [WORLD, ...PATCHES],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: DIVE_TO, ...DIST},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Kedah', from: 0.15, to: SEAL_TO, style: 'seal', tag: 'KES KEBAKARAN, 21 NOV'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'KEDAH', at: 0.3},
      {name: 'SIK', at: DIVE_FROM + 1.0},
    ],
    ring: {pts: SIK_RING, from: DIVE_FROM + 0.1, to: HERO_FROM + 0.4},
    anchors: [],
    until: HERO_FROM + 0.8,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard (Beats.tsx) draws the real card over an opaque screen
    credit: 'SUMBER: BOMBA JBPM KEDAH DAN POLIS DAERAH SIK VIA SINAR HARIAN. JIRAN VIA KOSMO. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: HERO_FROM, sfx: 'cut', vol: 0.16},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarKebakaranSik = makeRadar(kebakaransik);
