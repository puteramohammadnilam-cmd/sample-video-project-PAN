// RADAR, Fri 27 Nov 2026: a 24-year-old Tawau man went out to buy roti canai without his MyKad, was arrested on suspicion of being
// a foreigner (Sat 11 Oct), pleaded guilty in the Sessions Court to entering Malaysia without a valid pass (Mon 20 Oct, 5 months +
// deportation), JPN fingerprints confirmed him a citizen (Thu 5 Nov), and the High Court set aside the conviction on the
// prosecution's own revision (Wed 25 Nov). First report: Daily Express (Sabah), 25 Nov. Facts: research/radar_mykad_facts.md,
// research/radar_mykad_law.md. Plan + Fable fixes (binding): research/plan_mykad.md + advisor notes.
// Hero = NEW family "ID card" (empty dashed MyKad slot + fingerprint lock) on a true-spacing date rail. Kit stealth 239. Cover C.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import DIVE from './mykad/dive.json';
import {ART_S, ArtifactCard, HERO_CUES, HERO_S, KNOW_S, KnowCard, RailHero} from './mykad/Beats';
import {life} from './sbpkk/Beats';

export const ASK = 'Siapa akan jelaskan 20 hari tambahan itu?'; // Fable pick; needs the user's OK before the final render

const COURT: [number, number] = [4.24487, 117.89034]; // OSM courthouse "Mahkamah Tawau" (way 509267140)
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Sabah');
const CLOSE = pose(COURT[0], COURT[1], 6, 700);
const drift = (k: number) => ({...CLOSE, lat: CLOSE.lat + 0.002 * k, alt: CLOSE.alt * (1 - 0.06 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 3.0;
const DIVE_TO = 7.6; // diveRule: whole Sabah to Tawau town
const HERO_FROM = DIVE_TO + 1.6; // court pin held ≥ 1.2 s on a still map
const HERO_TO = HERO_FROM + HERO_S;
const ART_TO = HERO_TO + ART_S;
const KNOW_TO = ART_TO + KNOW_S;
const SUM_FROM = KNOW_TO;
const SUM_S = 9.5;
const DUR = Math.round((SUM_FROM + SUM_S) * 20) / 20;

// ---------- map: Sabah whole state, dive to Tawau ----------
const flat = ({height: _h, reliefKm: _r, ...p}: ReturnType<typeof divePatches>[number]) => p;
const PATCHES = divePatches(DIVE as DiveSpec).map(flat);
const lit = (t: number) => 0.32 * prog(t, 0.3, 1.1, ARRIVE) * (1 - prog(t, SEAL_TO, DIVE_TO - 0.4, LEAVE));
const HL = maskHl(PATCHES, lit);

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, SUM_FROM + 0.2, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: scrim}} />
      <RailHero t={t} from={HERO_FROM} to={HERO_TO} />
      <ArtifactCard t={t} from={HERO_TO} to={ART_TO} />
      <KnowCard t={t} from={ART_TO} to={KNOW_TO} />
    </>
  );
};

export const mykad: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 239},
  label: {series: 'RADAR', topic: 'Mahkamah'},
  coverCard: {
    layout: 'C',
    kicker: 'TAWAU, SABAH, 25 NOV',
    big: [{w: 'TANPA MYKAD,'}, {w: 'DIPENJARA', s: 'a'}, {w: 'SEBAGAI WARGA ASING'}],
    bigSize: 104,
    sub: 'Keluar beli roti canai. Rupanya dia warganegara Malaysia.',
    hero: {kind: 'map', pose: {...CLOSE, alt: CLOSE.alt * 1.8}, hl: {}},
  },
  dur: DUR,
  date: '25//NOV//2026',
  tag: 'TAWAU, DAILY EXPRESS 25 NOV',
  headSize: 54,
  head: [[{w: 'Keluar beli roti canai tanpa MyKad,', s: 'b'}], [{w: 'lelaki Tawau dipenjara', s: 'b'}], [{w: 'sebagai warga asing.', s: 'a'}]],
  brief: 'Mahkamah Tinggi bebaskan dia pada 25 November. Dia sebenarnya warganegara Malaysia.',
  pill: 'DAILY EXPRESS',
  sources: ['dailyexpress.com.my (25, 26 Nov 2026)', 'therakyatpost.com (27 Nov 2026)', 'says.com (18 Feb 2021)', 'nst.com.my (4 Feb 2026)'],
  barcode: ['PAKSI\\RADAR', '25.11.2026', 'TAWAU'],
  patches: [WORLD, ...PATCHES],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: SEAL_TO, ...OPEN},
    {t: DIVE_TO, ...CLOSE, pan: 0.35},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Sabah', from: 0.15, to: SEAL_TO, style: 'orbit', name: 'TAWAU, SABAH'}],
  badges: [],
  pins: [{lat: COURT[0], lon: COURT[1], from: DIVE_TO - 0.2, to: HERO_FROM + 0.3, label: 'Mahkamah Tawau', sub: 'JALAN MERDEKA', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SABAH', at: SEAL_TO + 0.3},
      {name: 'TAWAU', at: SEAL_TO + 1.8},
      {name: 'MAHKAMAH TAWAU', at: DIVE_TO - 0.6},
    ],
    box: {at: COURT, km: 1.6, from: SEAL_TO + 0.15, to: DIVE_TO + 0.05},
    anchors: [],
    until: HERO_FROM + 0.4,
    top: 308,
  },
  top: Top,
  summary: {
    beats: [
      {
        kind: 'known',
        from: SUM_FROM,
        to: SUM_FROM + SUM_S,
        known: [{text: 'JPN sahkan dia warganegara pada 5 Nov. Dia dibebaskan pada 25 Nov.', src: 'DAILY EXPRESS, 25 NOV'}],
        unknown: ['Kenapa dia mengaku salah, dan kenapa masih ditahan 20 hari selepas disahkan.'], // no-statement line moved to the caption (length)
      },
    ],
    ask: ASK,
    credit: 'SUMBER: DAILY EXPRESS (25, 26 NOV), THE RAKYAT POST (27 NOV), SAYS (18 FEB 2021), NST (4 FEB 2026). LAMBANG: WIKIMEDIA COMMONS. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.18},
    {at: SEAL_TO + 0.2, sfx: 'whoosh', vol: 0.2},
    {at: HERO_FROM, sfx: 'cut', vol: 0.14},
    ...HERO_CUES.stops.map((s) => ({at: HERO_FROM + s, sfx: 'tick', vol: 0.12})),
    {at: HERO_FROM + HERO_CUES.lock, sfx: 'decode', vol: 0.18}, // hero SFX: decode on the fingerprint lock
    {at: HERO_TO, sfx: 'cut', vol: 0.14},
    {at: ART_TO, sfx: 'cut', vol: 0.14},
  ],
};

export const RadarMykad = makeRadar(mykad);
