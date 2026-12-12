// RADAR, 16 Nov 2026 (section C of research/spec_radar_16nov.md): Citaglobal's AI data centre park at Gebeng Industrial Estate,
// Kuantan, Pahang. Bursa announcement GA1-16112026-00064 (16 Nov): the DCTF approval (13 Aug 2026, MITI letter 7 Sep) is
// conditional on TIZA AI securing an OFF-GRID supply for a maximum demand of up to 1,300 MW; Citaglobal New Energy, TNB Genco and
// TIZA AI signed a non-binding one-year MoU on 16 Nov to study it. Scale: Star 28 Oct 2026 (2,346 MW contracted, 1,374 MW in use).
// Facts: research/fokus_gebeng_dc_facts.md (PRIMARY section). The lot (PT 25082) is NOT geolocated: the whole estate is framed and
// labelled, never a lot pin. No shareholder names or chart, no royal reference, no investment value on screen.
// Open: whole Pahang with the orbit seal, one dive to the estate (box = whole estate), dossier, filing (condition), scale bars with the
// 1,300 MW chip, filing (non-binding), known summary. Cover C. Kit: stealth.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {Dossier, dossierCues, dossierMinS} from './mission/Dossier';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Chip, FilingA, FilingB} from './gebeng/Filing';
import {ScaleScene} from './gebeng/Scale';
import {A, B2, B2_S, B3, CHIP_FROM, CHIP_TO, D1, D1_S, DIVE_FROM, LAND, SUM_FROM, life} from './gebeng/shared';
import {LBL} from './gebeng/shared';
import {MONO} from './ui';
import DIVE from './gebeng/dive.json';

type LL = [number, number];
const ESTATE: LL = [3.98, 103.3787]; // centre of the OSM bbox of Gebeng Industrial Estate (lat 3.9594 to 4.0006, lon 103.3566 to 103.4007)
const ESTATE_S = 3.9594; // south edge of that bbox
const KUANTAN: LL = [3.7974, 103.3219];
const OPEN = stateView('Pahang');
// the map centre of a tall stage sits at y 630: the estate (4.9 x 4.6 km) fills y 390 to 870, clear of the landing title below it
const LANDED = {lat: ESTATE[0], lon: ESTATE[1], alt: 36, tilt: 0, head: 0};

const ROWS = [
  {k: 'KELULUSAN DCTF', v: '13 OGOS 2026'},
  {k: 'TANAH (KIRA-KIRA 100 HEKTAR)', v: '246.98 EKAR'},
  {k: 'TIZA AI', v: 'PIHAK BERKAITAN CITAGLOBAL'},
];
const STAMP = 'MOU 16 NOV';

const ASK = 'Bila patut rakyat tahu sumber elektriknya?'; // draft, the user picks before the final render
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Janakuasa gas, solar dan bateri sedang dikaji.', src: 'PENGUMUMAN CITAGLOBAL KEPADA BURSA'}],
  unknown: ['Sumber elektrik muktamad belum diputuskan.', 'MoU tidak halang bekalan grid sementara.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
const SCRIM_END = B2 + B2_S;

if (dossierMinS(ROWS.length, STAMP) > D1_S) throw new Error(`dossier needs ${dossierMinS(ROWS.length, STAMP)} s`);

/** Under the locator box: the lot is not public, so the label says so. */
const LotNote: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, LAND + 0.2, D1, 0.4, 0.4);
  if (k <= 0) return null;
  const p = proj(ESTATE_S, ESTATE[1]);
  return (
    <div style={{position: 'absolute', left: p.x - 260, width: 520, top: p.y + 14, textAlign: 'center', opacity: k}}>
      <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL, background: 'rgba(5,5,5,0.85)', padding: '4px 12px'}}>LOKASI LOT BELUM DIDEDAHKAN</span>
    </div>
  );
};

const Top: React.FC<OverlayProps> = (p) => {
  const {t} = p;
  const scrim = prog(t, D1 - 0.1, D1 + 0.4, ARRIVE) * (1 - prog(t, SCRIM_END - 0.3, SCRIM_END, LEAVE));
  return (
    <>
      <LotNote {...p} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: scrim}} />
      <Dossier t={t} from={D1} to={D1 + D1_S} kind="TAPAK" title="TAMAN PUSAT DATA AI, GEBENG" img={{src: 'radar/gebeng/print_sat.jpg', credit: 'IMEJ: ESRI, MAXAR'}} rows={ROWS} stamp={STAMP} />
      <FilingA t={t} />
      <ScaleScene t={t} />
      <FilingB t={t} />
      <Chip t={t} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, D1, SUM_FROM, 30, 30); // the map keeps turning slowly under the cards
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const gebeng: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 163},
  label: {series: 'RADAR', topic: 'Ekonomi'},
  coverCard: {
    layout: 'C',
    kicker: 'PENGUMUMAN BURSA, 16 NOV',
    big: [{w: '1,300 MW', s: 'a'}, {w: 'PUSAT DATA AI DI GEBENG', s: 'b'}],
    bigSize: 104,
    sub: 'Syarat kelulusan: cari bekalan elektrik sendiri, off-grid.',
    hero: {kind: 'image', src: 'radar/gebeng/cover_sat.jpg', w: 1080, top: 0}, // Esri z16 of the whole estate, outline and label drawn in
  },
  dur: DUR,
  date: '16//NOV//2026',
  tag: 'MOU DITANDATANGANI ISNIN 16 NOV',
  headSize: 52,
  head: [
    [{w: 'Taman pusat data AI', s: 'b'}, {w: 'di Gebeng', s: 'a'}],
    [{w: 'mesti cari bekalan elektrik sendiri.', s: 'b'}],
  ],
  brief: 'Permintaan maksimumnya sehingga 1,300 MW. TNB Genco tandatangan MoU untuk kaji janakuasanya.',
  pill: 'BURSA',
  sources: ['bursamalaysia.com (Citaglobal, 16 Nov)', 'thestar.com.my (16 Nov)', 'thestar.com.my (28 Okt)'],
  barcode: ['PAKSI\\RADAR', '16.11.2026', 'KUANTAN'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: ESTATE, land: LAND, area: 'KAWASAN PERINDUSTRIAN GEBENG', place: 'KAWASAN PERINDUSTRIAN GEBENG', region: 'KUANTAN, PAHANG', time: 'ISNIN 16 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: D1, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Pahang', from: 0.15, to: 2.75, style: 'orbit', tag: 'PUSAT DATA AI, 16 NOV'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'PAHANG', at: 0.3},
      {name: 'KUANTAN', at: DIVE_FROM + 1.4},
      {name: 'GEBENG', at: DIVE_FROM + 2.4},
    ],
    anchors: [{name: 'KUANTAN', at: KUANTAN, from: DIVE_FROM + 0.8, to: DIVE_FROM + 2.9, dist: '21 KM GARIS LURUS\nDARI KAWASAN INI', origin: {at: ESTATE, from: DIVE_FROM + 1.2}}],
    box: {at: ESTATE, km: 2.4, from: LAND - 0.2, to: D1},
    until: D1,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: PENGUMUMAN CITAGLOBAL BERHAD KEPADA BURSA MALAYSIA, 16 NOV; THE STAR (28 OKT). TANGKAP LAYAR: BURSA MALAYSIA. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: D1, sfx: 'cut', vol: 0.28},
    ...dossierCues({from: D1, rows: ROWS, stamp: STAMP}),
    {at: A, sfx: 'cut', vol: 0.26},
    {at: A + 0.6, sfx: 'tick', vol: 0.22},
    {at: A + 2.2, sfx: 'tick', vol: 0.22},
    {at: CHIP_FROM, sfx: 'whoosh', vol: 0.3},
    {at: CHIP_TO, sfx: 'impact', vol: 0.3},
    {at: B3 + 0.5, sfx: 'tick', vol: 0.2},
    {at: B2, sfx: 'cut', vol: 0.26},
    {at: B2 + 0.6, sfx: 'tick', vol: 0.22},
    {at: B2 + 1.5, sfx: 'tick', vol: 0.22},
    {at: B2 + 3.4, sfx: 'tick', vol: 0.22},
  ],
};

export const RadarGebeng = makeRadar(gebeng);
