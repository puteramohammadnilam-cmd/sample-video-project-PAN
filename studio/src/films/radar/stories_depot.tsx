// RADAR, 15 Nov 2026: a man, 41, died after he was believed shot three times at an oil storage depot in Bukit Mertajam,
// Penang, Saturday 14 Nov about 4.30 pm; the suspect, believed to be a colleague in his 40s, fled.
// Police: Penang police chief Datuk Dennis Lim Kwang Keng to Bernama (15 Nov 12.54 am, dateline 14 Nov): police are actively
// tracing the suspect; body sent for post-mortem; investigated under Section 302 Penal Code. Bernama: "di Bukit Tengah".
// Witness (unnamed coworker at the scene, Kosmo 12.04 pm and Utusan 11.49 am, 15 Nov): the suspect told him he had
// quarrelled with the victim; he told him to stop and go home on his motorcycle; first time the two fought; cause unknown.
// The quarrel is the WITNESS's account: on screen it sits under a SAKSI chip, never under POLIS (police gave no motive).
// Kosmo and Utusan place it at "Mukim 14, Bukit Minyak"; Bernama at Bukit Tengah. The pin carries Bernama's name as an area
// and the caption names both. Kwong Wah (single source: ~6 pm, Asas Jaya, job titles) is left out.
// Facts: research/radar_depot_facts.md. Saved pages and the photo: research/depot_src/.
// Open: whole Pulau Pinang with the orbit seal, one dive to Bukit Tengah (mission calm: a death). Hero: the real scene photo
// Bernama ran (ihsan orang awam, plate blurred by PAKSI), then a claims board SAKSI vs POLIS (claims board: none in the last 5).
// Summary: known (what is confirmed vs what police have not said). Cover A with the scene photo. Kit: tactical.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BOARD_AT, Board, Photo} from './depot/Scenes';
import DIVE from './depot/dive.json';

type LL = [number, number];
const BUKIT_TENGAH: LL = [5.366, 100.421]; // Nominatim suburb node "Bukit Tengah, Seberang Perai Tengah": the area Bernama names
const OPEN = stateView('Pulau Pinang');
const LANDED = {lat: BUKIT_TENGAH[0] - 0.006, lon: BUKIT_TENGAH[1], alt: 12, tilt: 0, head: 0}; // pin above centre, clear of the landing title

// Length: RADAR max 30 s; every beat is cut to its reading time at 3 words a second.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Penang view (calm intro)
const LAND = DIVE_FROM + 2.5; // 306 km to 12 km is 25.5x: 0.75 · ln = 2.43 s
const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then
const PHOTO_S = 4.0; // line 6 words from +0.3; the photo itself needs a beat to be read
const BOARD_FROM = HERO_FROM + PHOTO_S;
const BOARD_S = 8.4; // saksi 7 + 6 words, polis 4 + 7 words (24 words, 8.6 s at 3 w/s counted from +0.2), law line in at +5.2
const SUM_FROM = BOARD_FROM + BOARD_S;

const ASK = 'Bila polis patut beri kemas kini tentang suspek ini?'; // draft, the user picks before the final render
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Mangsa 41 tahun, dipercayai terkena tiga das tembakan.', src: 'BERNAMA, 14 NOV'}],
  unknown: ['Motif sebenar, polis belum umum.', 'Jenis senjata api.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => {
  const photo = life(t, HERO_FROM, BOARD_FROM, 0.3, 0.3);
  const board = life(t, BOARD_FROM + 0.05, SUM_FROM, 0.35, 0.3);
  return (
    <>
      {/* one scrim across both scenes, so the map does not flash between them */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: life(t, HERO_FROM, SUM_FROM, 0.4, 0.35)}} />
      {photo > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: photo}}>
          <Photo s={t - HERO_FROM} dur={PHOTO_S} />
        </div>
      ) : null}
      {board > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: board}}>
          <Board s={t - BOARD_FROM} />
        </div>
      ) : null}
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// the camera keeps turning under the photo and the board (no static frame)
const TIP = orbit(LANDED, HERO_FROM, BOARD_FROM, -12, 38);
const ROUND = orbit(TIP[TIP.length - 1], BOARD_FROM, SUM_FROM, 24, 42);
const ROUND_END = ROUND[ROUND.length - 1];

export const depot: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 154},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'A',
    kicker: 'BUKIT MERTAJAM, SABTU 14 NOV',
    big: [{w: 'SUSPEK', s: 'a'}, {w: 'MASIH DIBURU', s: 'b'}],
    sub: 'Lelaki 41 tahun maut ditembak di depoh simpanan minyak.',
    hero: {kind: 'image', src: 'radar/depot/scene.jpg', w: 1080, top: 200},
  },
  dur: DUR,
  date: '15//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Lelaki 41 tahun maut ditembak', s: 'a'}],
    [{w: 'di depoh minyak, polis buru suspek', s: 'b'}],
    [{w: 'dipercayai rakan sekerjanya.', s: 'b'}], // Bernama's hedge stays on screen (police have not named the suspect)
  ],
  brief: 'Di Bukit Mertajam, Sabtu, 14 November, kira-kira 4.30 petang. Suspek berusia 40-an lari selepas kejadian.',
  pill: 'BERNAMA',
  sources: ['bernama.com (15 Nov, 12.54 pg)', 'kosmo.com.my (15 Nov, 12.04 tgh)', 'utusan.com.my (15 Nov, 11.49 pg)'],
  barcode: ['PAKSI\\RADAR', '15.11.2026', 'BUKIT MERTAJAM'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: BUKIT_TENGAH, land: LAND, area: 'BUKIT MERTAJAM', place: 'SEBERANG PERAI TENGAH', region: 'PULAU PINANG', time: 'SABTU 14 NOV, 4.30 PTG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 12, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Pulau Pinang', from: 0.15, to: 2.75, style: 'orbit', tag: 'KES TEMBAK, 14 NOV'}],
  badges: [],
  pins: [{lat: BUKIT_TENGAH[0], lon: BUKIT_TENGAH[1], from: LAND - 0.3, to: HERO_FROM - 0.05, label: 'Bukit Tengah', sub: 'KAWASAN KEJADIAN', tone: 'amber', side: 'left'}], // left: the label would run under the series tag chip
  locator: {
    ladder: [
      {name: 'PULAU PINANG', at: 0.3},
      {name: 'SEBERANG PERAI TENGAH', at: DIVE_FROM + 1.3},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KETUA POLIS PULAU PINANG VIA BERNAMA; SAKSI VIA KOSMO DAN UTUSAN. FOTO: IHSAN ORANG AWAM VIA BERNAMA. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: BOARD_FROM + 0.05, sfx: 'cut', vol: 0.26},
    {at: BOARD_FROM + BOARD_AT.saksi, sfx: 'tick', vol: 0.2},
    {at: BOARD_FROM + BOARD_AT.polis, sfx: 'impact', vol: 0.24},
  ],
};

export const RadarDepot = makeRadar(depot);
