// RADAR, Mon 23 Nov 2026: a boy aged 20 months (setahun 8 bulan) went missing at about 4 pm Sunday 22 Nov while playing in the yard
// of his home at Kampung Bechah Salak, Kuala Krai, Kelantan. Bomba got the emergency call at 6.37 pm; the fish pond about 50 m away was
// drained, nearby forest searched, police and villagers helping; as of the Sinar report at 11.11 pm he had not been found.
// Facts: research/radar_budakkrai_facts.md. Plan: research/plan_budakkrai.md + Fable fixes research/plan_budakkrai_advisor.md (binding).
// SENSITIVE (missing minor): no name, no child photo, no house pin or kampung label (map stops at the Kuala Krai district), no caregiver
// detail, no drowning wording, soft cues only. No mission layer: its coordinates and ground-height readouts would read as the home's
// location. Hero = clock: search dial (amber arc = the search only, 6.37 PTG to 11.11 MLM). Kit stealth 214. Cover B.
// ENDING: sign-off (appeal + "Semoga dia ditemui selamat."), no question; ASK is an unused empty constant.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {Patch} from './globe';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './budakkrai/dive.json';
import {KRAI_RING} from './budakkrai/ring';
import {ASK as ASK_UNUSED, CARD_S, DIAL_S, S, SIGN_S, STATUS, SearchCard, SearchDial, SignOffCard} from './budakkrai/Beats';
import {life} from './sbpkk/Beats';

export const ASK = ASK_UNUSED;
export const SIGN_OFF = true;

const KRAI: [number, number] = [5.431, 102.115]; // centre of the Kuala Krai district (ADM2 bounding box); NOT the home
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Kelantan');
const DIST = pose(KRAI[0], KRAI[1], 112, 640);
const drift = (k: number) => ({...DIST, lat: DIST.lat + 0.008 * k, alt: DIST.alt * (1 - 0.04 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.75;
const DIVE_FROM = 2.75;
const DIVE_TO = 5.3;
const HERO_FROM = DIVE_TO;
const DIAL_TO = HERO_FROM + DIAL_S;
const CARD_FROM = DIAL_TO;
const CARD_TO = CARD_FROM + CARD_S;
const SUM_FROM = CARD_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.known, src: STATUS.src}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

// ---------- map patches: whole state + dive levels; each also carries the Kuala Krai district (maskB) ----------
const flat = ({height: _h, reliefKm: _r, ...p}: Patch & {height?: string}): Patch => p;
const DIST_COL: [number, number, number] = [1, 0.72, 0.1];
const NAMES = ['state', 'd1', 'd2', 'd3'];
const PATCHES: Patch[] = divePatches(DIVE as DiveSpec).map((p, i) => ({...flat(p), maskB: `budakkrai/dist_${NAMES[i]}.png`, colB: DIST_COL}));
const stateLit = (t: number) => 0.2 * (1 - prog(t, DIVE_FROM + 0.4, DIVE_FROM + 2.0, LEAVE));
// the district outline drops to 0.25 under the dial and the photo card, so it never tangles with the hero (Fable stills fix 5)
const distLit = (t: number) => prog(t, 2.9, 3.9, ARRIVE) * (1 - 0.75 * life(t, HERO_FROM - 0.2, CARD_TO, 0.6, 0.5));
const HL: Record<string, (t: number) => number> = Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, stateLit]] : []), ...(p.maskB ? [[p.maskB, distLit]] : [])]));

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, CARD_TO, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: scrim}} />
      <SearchDial t={t} from={HERO_FROM + 0.1} to={DIAL_TO} />
      <SearchCard t={t} from={CARD_FROM} to={CARD_TO} />
    </>
  );
};
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;

export const budakkrai: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 214},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'B',
    kicker: 'KUALA KRAI, KELANTAN, 22 NOV',
    big: [{w: 'BUDAK 20 BULAN'}, {w: 'HILANG', s: 'a'}],
    bigSize: 108, // 108 keeps "BUDAK 20 BULAN" on one line (BIG_W 920), HILANG on the next
    sub: `Belum ditemui setakat ${STATUS.short}`,
    hero: {kind: 'map', pose: pose(KRAI[0], KRAI[1], 250, 1150), hl: Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, 0.2]] : []), ...(p.maskB ? [[p.maskB, 1]] : [])]))},
  },
  dur: DUR,
  date: '22//NOV//2026',
  tag: 'KENYATAAN BOMBA, 22 NOV',
  headSize: 52,
  head: [[{w: 'Budak lelaki 20 bulan', s: 'b'}, {w: 'hilang', s: 'a'}], [{w: 'di Kuala Krai.', s: 'b'}]],
  brief: `Setakat ${STATUS.short}, dia belum ditemui.`,
  pill: 'BOMBA DAN POLIS',
  sources: ['sinarharian.com.my (22 Nov 2026)', 'kosmo.com.my (22 Nov 2026)'],
  barcode: ['PAKSI\\RADAR', '22.11.2026', 'KELANTAN'],
  patches: [WORLD, ...PATCHES],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: DIVE_TO, ...DIST},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Kelantan', from: 0.15, to: SEAL_TO, style: 'seal', tag: 'KES KEHILANGAN, 22 NOV'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'KELANTAN', at: 0.3},
      {name: 'KUALA KRAI', at: DIVE_FROM + 1.0},
    ],
    ring: {pts: KRAI_RING, from: DIVE_FROM + 0.1, to: HERO_FROM + 0.4},
    anchors: [],
    until: HERO_FROM + 0.8,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard (Beats.tsx) draws the real card over an opaque screen
    credit: 'SUMBER: BOMBA KUALA KRAI VIA SINAR HARIAN DAN KOSMO. FOTO: SINAR HARIAN. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: CARD_FROM, sfx: 'cut', vol: 0.14},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarBudakKrai = makeRadar(budakkrai);
