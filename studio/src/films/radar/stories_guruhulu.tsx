// RADAR, Mon 23 Nov 2026: a 48-year-old teacher in Hulu Terengganu was remanded 7 days (21 to 28 Nov) on suspicion of physical sexual
// assault on his pupil, 17, believed to have happened during a JPN Terengganu programme; report received 19 Nov 11.30 am, arrest
// 21 Nov 3 pm, probed under the Sexual Offences Against Children Act 2017 (s.14(a)). No charge yet; no JPN statement found by 20:15.
// Facts: research/radar_gurureman_facts.md + plan_guruhulu.md. Fable fixes binding: research/plan_guruhulu_advisor.md.
// SENSITIVE (minor): map stops at the district (no Kuala Telemong, no premises), no pin, no mission layer, no pictures of people,
// no gender of the pupil. Hero = calendar: case strip 19 to 28 Nov with one remand bar. Kit stealth 217. Cover B.
// ENDING: sign-off (police ask, JPN status, Talian Kasih), no question; ASK is an unused empty constant.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {Patch} from './globe';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './guruhulu/dive.json';
import {HULU_RING} from './guruhulu/ring';
import {ASK as ASK_UNUSED, CARD_S, CaseStrip, PoliceCard, S, SIGN_S, STRIP_S, SignOffCard} from './guruhulu/Beats';
import {life} from './sbpkk/Beats';

export const ASK = ASK_UNUSED;
export const SIGN_OFF = true;

const HULU: [number, number] = [5.0772, 102.8192]; // centre of the Hulu Terengganu district (ADM2 bounding box); NOT the premises
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Terengganu');
const DIST = pose(HULU[0], HULU[1], 125, 650);
const drift = (k: number) => ({...DIST, lat: DIST.lat + 0.03 * k, alt: DIST.alt * (1 - 0.12 * k)}); // visible slow push under the cards (Fable tell 2)

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.75;
const DIVE_FROM = 2.75;
const DIVE_TO = 5.3;
const HERO_FROM = DIVE_TO;
const STRIP_TO = HERO_FROM + STRIP_S;
const CARD_FROM = STRIP_TO;
const CARD_TO = CARD_FROM + CARD_S;
const SUM_FROM = CARD_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.known, src: S.knownSrc}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

// ---------- map patches: whole state + dive levels; each also carries the Hulu Terengganu district (maskB) ----------
const flat = ({height: _h, reliefKm: _r, ...p}: Patch & {height?: string}): Patch => p;
const DIST_COL: [number, number, number] = [1, 0.72, 0.1];
const NAMES = ['state', 'd1', 'd2', 'd3'];
// all dive levels stay loaded (each level cuts a hole for the next; dropping one left a grey box), but the camera stops at the district
const PATCHES: Patch[] = divePatches(DIVE as DiveSpec).map((p, i) => ({...flat(p), maskB: `guruhulu/dist_${NAMES[i]}.png`, colB: DIST_COL}));
const stateLit = (t: number) => 0.2 * (1 - prog(t, DIVE_FROM + 0.4, DIVE_FROM + 2.0, LEAVE));
const distLit = (t: number) => prog(t, 2.9, 3.9, ARRIVE) * (1 - 0.75 * life(t, HERO_FROM - 0.2, CARD_TO, 0.6, 0.5));
const HL: Record<string, (t: number) => number> = Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, stateLit]] : []), ...(p.maskB ? [[p.maskB, distLit]] : [])]));

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, CARD_TO, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: scrim}} />
      <CaseStrip t={t} from={HERO_FROM + 0.1} to={STRIP_TO} />
      <PoliceCard t={t} from={CARD_FROM} to={CARD_TO} />
    </>
  );
};
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;

export const guruhulu: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 217},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'B',
    kicker: 'HULU TERENGGANU, DILAPOR 23 NOV',
    big: [{w: 'GURU DIREMAN'}, {w: '7 HARI', s: 'a'}],
    bigSize: 120,
    sub: 'Polis siasat kes melibatkan pelajarnya, 17 tahun. Belum ada pertuduhan.',
    hero: {kind: 'map', pose: pose(HULU[0], HULU[1], 250, 1150), hl: Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, 0.2]] : []), ...(p.maskB ? [[p.maskB, 1]] : [])]))},
  },
  dur: DUR,
  date: '23//NOV//2026',
  tag: 'KES POLIS, DILAPOR 23 NOV',
  headSize: 52,
  head: [[{w: 'Seorang guru direman', s: 'b'}, {w: '7 hari', s: 'a'}], [{w: 'di Hulu Terengganu.', s: 'b'}]],
  brief: 'Polis siasat kes melibatkan pelajarnya, 17 tahun. Belum ada pertuduhan.',
  pill: 'POLIS',
  sources: ['buletintv3.my (23 Nov 2026, 5.43 ptg)', 'kosmo.com.my (23 Nov 2026, 3.32 ptg)', 'jkm.gov.my (Talian Kasih)'],
  barcode: ['PAKSI\\RADAR', '23.11.2026', 'TERENGGANU'],
  patches: [WORLD, ...PATCHES],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: DIVE_TO, ...DIST},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Terengganu', from: 0.15, to: SEAL_TO, style: 'seal', tag: 'KES POLIS, DILAPOR 23 NOV', lat: 4.85, lon: 102.65}], // moved ~110 px lower-left, clear of the series tag
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'TERENGGANU', at: 0.3},
      {name: 'HULU TERENGGANU', at: DIVE_FROM + 1.0},
    ],
    ring: {pts: HULU_RING, from: DIVE_FROM + 0.1, to: HERO_FROM + 0.4},
    anchors: [],
    until: HERO_FROM + 0.8,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard draws the real card over an opaque screen
    credit: 'SUMBER: KETUA POLIS DAERAH HULU TERENGGANU MELALUI BULETIN TV3 DAN KOSMO. TALIAN KASIH: JKM. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.22},
    {at: CARD_FROM, sfx: 'cut', vol: 0.14},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarGuruHulu = makeRadar(guruhulu);
