// RADAR, Fri 27 Nov 2026: two brothers, 10 and 6, died after the motorcycle they rode with their eldest brother (18) crashed
// on the way home from school at Kampung Bechah, Tendong, Pasir Mas, Thu 26 Nov about 2 pm. Police (KPD Pasir Mas ACP Mazlan
// Hassan, Sinar 806303 21:00): bike "dipercayai hilang kawalan", grazed a lamp post on the left of the road, then hit a hole;
// "punca sebenar ... masih dalam siasatan". The pothole is NOT the established cause: no "lubang ragut nyawa" framing.
// Facts: research/radar_lubangpasirmas_facts.md. Plan + Fable fixes (binding): research/plan_lubangpasirmas*.md.
// SENSITIVE (minors, deaths): ages only, no names, no school, no route line, no exact spot, no generated scene picture.
// Hero = new family "road sketch": police sequence as 3 numbered marks on a top-down sketch. Kit stealth 234. Cover B.
// ENDING: sign-off ("Punca sebenar masih disiasat polis." / "Takziah buat keluarga mereka."), no question. User OK needed.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './beradikpasirmas/dive.json';
import {PlaceChip, S, SIGN_CUES, SIGN_S, SKETCH_CUES, SKETCH_S, SignOffCard, SketchBeat, WHO_CUES, WHO_S, WhoBeat} from './beradikpasirmas/Beats';
import {life} from './sbpkk/Beats';

export const ASK = ''; // unused: sign-off ending
export const SIGN_OFF = true;

const BECHAH: [number, number] = [6.0725, 102.197]; // OSM hamlet point; the crash point on the road is NOT reported
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Kelantan');
const CLOSE = pose(BECHAH[0], BECHAH[1], 5, 880);
const drift = (k: number) => ({...CLOSE, lat: CLOSE.lat + 0.002 * k, alt: CLOSE.alt * (1 - 0.05 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 3.7;
const DIVE_TO = 7.6; // 3.9 s dive (diveRule 0.75 ln(zoom))
const CHIP_FROM = DIVE_TO + 0.35; // after the box leaves
const HERO_FROM = 10.6; // head (7 words) + brief (15 words) read by now; place chip read
const SKETCH_TO = HERO_FROM + SKETCH_S;
const WHO_TO = SKETCH_TO + WHO_S; // PDRM photo beat cut (Fable stills MUST 1)
const SUM_FROM = WHO_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.end1, src: 'POLIS'}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

// ---------- map: Kelantan whole state, dive to Kampung Bechah, Tendong ----------
const flat = ({height: _h, reliefKm: _r, ...p}: ReturnType<typeof divePatches>[number]) => p;
const PATCHES = divePatches(DIVE as DiveSpec).map(flat);
const lit = (t: number) => 0.32 * prog(t, 0.3, 1.1, ARRIVE) * (1 - prog(t, SEAL_TO, DIVE_TO - 0.4, LEAVE));
const HL = maskHl(PATCHES, lit);

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, SUM_FROM + 0.2, 0.5, 0.35);
  return (
    <>
      <PlaceChip t={t} from={CHIP_FROM} to={HERO_FROM - 0.05} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: scrim}} />
      <SketchBeat t={t} from={HERO_FROM} to={SKETCH_TO} />
      <WhoBeat t={t} from={SKETCH_TO} to={WHO_TO} />
    </>
  );
};
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;

export const beradikpasirmas: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 234},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'B',
    kicker: 'PASIR MAS, KELANTAN, 26 NOV',
    big: [{w: 'DUA BERADIK'}, {w: 'MAUT', s: 'a'}],
    bigSize: 128,
    sub: '10 dan 6 tahun. Motosikal terbabas ketika pulang dari sekolah.',
    hero: {kind: 'map', pose: {...CLOSE, alt: CLOSE.alt * 1.6}, hl: {}},
  },
  dur: DUR,
  date: '26//NOV//2026',
  tag: 'PASIR MAS, KHAMIS 26 NOV',
  headSize: 58,
  head: [[{w: 'Dua beradik, 10 dan 6 tahun,', s: 'b'}], [{w: 'maut di Pasir Mas.', s: 'a'}]],
  brief: 'Motosikal yang mereka naiki bersama abang sulung terbabas ketika pulang dari sekolah, Khamis 26 November.',
  brief2: {at: HERO_FROM, text: 'Punca sebenar masih disiasat polis.'}, // pinned from the sketch on (Fable SHOULD)
  pill: 'SINAR HARIAN',
  sources: ['sinarharian.com.my (26 Nov 2026)', 'utusanmelayuplus.com (26 Nov 2026)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'KELANTAN'],
  patches: [WORLD, ...PATCHES],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: SEAL_TO, ...OPEN},
    {t: DIVE_TO, ...CLOSE, pan: 0.35},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Kelantan', from: 0.15, to: SEAL_TO, style: 'orbit', name: 'KELANTAN, PASIR MAS'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'KELANTAN', at: SEAL_TO + 0.3},
      {name: 'PASIR MAS', at: SEAL_TO + 1.6},
      {name: 'KAMPUNG BECHAH, TENDONG', at: DIVE_TO - 0.6},
    ],
    box: {at: BECHAH, km: 1.4, from: SEAL_TO + 0.15, to: DIVE_TO + 0.05}, // gone before the place chip lands (stills 9.6)
    anchors: [],
    until: HERO_FROM + 0.4,
    top: 308,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: SignOffCard draws the real ending over an opaque screen
    credit: 'SUMBER: POLIS DAERAH PASIR MAS (SINAR HARIAN, UTUSAN MELAYU PLUS, 26 NOV); BAPA MANGSA (SINAR HARIAN, 26 NOV). LAMBANG: WIKIMEDIA COMMONS. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.18},
    {at: SEAL_TO + 0.2, sfx: 'whoosh', vol: 0.2},
    {at: HERO_FROM, sfx: 'cut', vol: 0.14},
    ...SKETCH_CUES.marks.map((m) => ({at: HERO_FROM + m, sfx: 'tick', vol: 0.12})),
    {at: HERO_FROM + SKETCH_CUES.stamp, sfx: 'blip', vol: 0.14}, // hero SFX: soft blip on PUNCA SEBENAR MASIH DISIASAT (no impact)
    {at: SKETCH_TO, sfx: 'cut', vol: 0.14},
    ...WHO_CUES.rows.map((r) => ({at: SKETCH_TO + r, sfx: 'tick', vol: 0.1})),
    {at: SUM_FROM + SIGN_CUES.end2, sfx: 'blip', vol: 0.1},
  ],
};

export const RadarBeradikPasirMas = makeRadar(beradikpasirmas);
