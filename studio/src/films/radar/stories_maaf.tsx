// RADAR Jerebu, 16 Nov 2026: Prabowo apologised to Malaysia and Singapore for the haze at the 49th ASEAN Summit plenary,
// Manila, Sunday 15 Nov, in his own voice: "I would like to apologise to my neighbouring countries, Malaysia and Singapore",
// then "It is not our fault, but once again we apologise." (Setpres official video DgeyNaPHYLg, 7:29 and 7:53; three Whisper
// models agree). Same speech: harshest El Nino in 50 years, 17 concessions revoked, 11 companies indicted, 104 under police
// investigation. Haze now: DOE APIMS 16 Okt 7 am, 33 stations unhealthy (Pasir Gudang 205) vs 16 Nov 7 am, none (Tangkak 63).
// Facts: research/radar_maaf_facts.md. Clips and cover frame: research/maaf_src/.
// Open: wide Malaysia, Singapore, Indonesia with three seals (calm), then his two clips (hero 1, his voice), the rest of his
// speech as a numbers board while the camera moves to the peninsula, then every APIMS station flipping Okt to Nov (hero 2).
// Summary: log (time order: Okt peak, apology, today). Cover B with the Setpres frame (the two before were C, A). Kit: stealth.
// Length 34 s, over the 30 s default on purpose: 11.6 s of his own voice plus the haze-now answer (feedback-radar-over-30-ask).
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BOARD_AT, Board, CLIPS, Clips, ST_AT, Stations} from './maaf/Scenes';

const WIDE = {lat: 1.2, lon: 106.0, alt: 4300, tilt: 0, head: 0}; // peninsula, Singapore, Sumatra and west Kalimantan above the text block
const PEN = {lat: 5.2, lon: 102.1, alt: 3500, tilt: 0, head: 0}; // tall stage centres the map at y ~642: Perlis ~500, Pasir Gudang ~1076

// Length: reading time 3 words a second + 0.6 s per beat.
const OPEN_TO = 2.8; // three seals 0.15 to 2.75 on the still wide view (calm intro)
const CLIP_A = 2.9;
const CLIP_B = CLIP_A + CLIPS.a.len + 0.05; // hard cut inside the same card
const BOARD_FROM = CLIP_B + CLIPS.b.len + 0.1;
const BOARD_S = 7.2; // 'Kata Prabowo' 2 + El Nino 6 + rows 4, 3, 4 = 19 words (6.3 s + 0.6), last row in at 3.7
const ST_FROM = BOARD_FROM + BOARD_S;
const ST_S = 6.4; // 11 words + two date chips; the new line lands at flip + 0.9 and holds 2.9 s
const SUM_FROM = ST_FROM + ST_S;
const MOVE: [number, number] = [BOARD_FROM + 1.0, ST_FROM - 0.2]; // wide to peninsula under the board's scrim

const ASK = 'Kalau bukan salah Indonesia, siapa patut bertanggungjawab?'; // user pick, 16 Nov
const ASK_HOLD = 1.0; // the question stays ≥ 6 s after it finishes typing (reading-time rule)
const LOG: SummaryBeat = {
  kind: 'log',
  from: 0,
  to: 0,
  entries: [
    {time: '16 OKT, 7 PG', text: 'Pasir Gudang 205.'},
    {time: '15 NOV', text: 'Prabowo minta maaf di Manila.'},
    {time: '16 NOV, 7 PG', text: 'Tiada stesen tidak sihat.', live: true},
  ],
  sources: 'DOE APIMS, VIDEO RASMI SETPRES',
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(LOG.kind === 'log' ? LOG.entries.map((e) => e.text) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(LOG, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.2) * 20) / 20;

const Over: React.FC<OverlayProps> = ({t, proj}) => (
  <>
    <Board t={t} from={BOARD_FROM} to={ST_FROM + 0.15} />
    <Stations t={t} from={ST_FROM} to={SUM_FROM + 0.2} proj={proj} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => <Clips t={t} a={CLIP_A} b={CLIP_B} />;

export const maaf: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 157},
  label: {series: 'RADAR', topic: 'Jerebu'},
  coverCard: {
    layout: 'B',
    kicker: 'SIDANG ASEAN, MANILA, 15 NOV',
    big: [{w: 'PRABOWO', s: 'b'}, {w: 'MINTA MAAF', s: 'a'}, {w: 'KEPADA MALAYSIA', s: 'b'}],
    bigSize: 116,
    sub: "Tapi dia kata, 'bukan salah kami'.",
    hero: {kind: 'image', src: 'radar/maaf/cover_setpres.jpg', w: 1080, top: 900},
  },
  dur: DUR,
  date: '15//NOV//2026',
  tag: 'JEREBU, KAITAN MALAYSIA',
  headSize: 46,
  head: [
    [{w: 'Prabowo minta maaf', s: 'a'}, {w: 'kepada', s: 'b'}],
    [{w: 'Malaysia atas jerebu:', s: 'b'}],
    [{w: "'Bukan salah kami.'", s: 'b'}],
  ],
  brief: 'Dalam video rasmi Sidang Kemuncak ASEAN di Manila, Ahad, 15 November.',
  pill: 'ASEAN',
  sources: ['youtu.be/DgeyNaPHYLg (Sekretariat Presiden, 15 Nov)', 'reuters.com (15 Nov)', 'eqms.doe.gov.my (APIMS, 16 Okt dan 16 Nov, 7 pg)', 'asmc.asean.org (16 Nov)'],
  barcode: ['PAKSI\\RADAR', '16.11.2026', 'MANILA, MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105.0, 7.2]}],
  hl: {},
  cam: [
    {t: 0, ...WIDE},
    {t: OPEN_TO, ...WIDE},
    {t: MOVE[0], ...WIDE, lat: WIDE.lat + 0.25, alt: WIDE.alt * 0.95}, // slow drift under the clip card
    {t: MOVE[1], ...PEN},
    {t: SUM_FROM, ...PEN, lat: PEN.lat + 0.05, alt: PEN.alt * 0.97},
    {t: DUR, ...PEN, lat: PEN.lat + 0.12, alt: PEN.alt * 0.92},
  ],
  seals: [
    {place: 'Malaysia', from: 0.15, to: 2.75, lat: 4.4, lon: 102.0, size: 140},
    {place: 'Singapura', from: 0.15, to: 2.75, lat: 1.35, lon: 103.82, size: 96},
    {place: 'Indonesia', from: 0.15, to: 2.75, lat: 0.0, lon: 109.2, size: 140}, // west Kalimantan, clear of TikTok's right rail
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...LOG, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: VIDEO RASMI SEKRETARIAT PRESIDEN INDONESIA (15 NOV), REUTERS (15 NOV), DOE APIMS (16 OKT DAN 16 NOV, 7 PAGI), ASMC (16 NOV). TERJEMAHAN: PAKSI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ: SENTINEL-2 CLOUDLESS (EOX), CC BY 4.0',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: CLIP_A, sfx: 'cut', vol: 0.22},
    {at: CLIP_B, sfx: 'cut', vol: 0.18},
    {at: BOARD_FROM, sfx: 'cut', vol: 0.26},
    ...BOARD_AT.rows.map((r) => ({at: BOARD_FROM + r, sfx: 'tick', vol: 0.2})),
    {at: MOVE[0] + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: ST_FROM, sfx: 'scan', vol: 0.24},
    {at: ST_FROM + ST_AT.flip, sfx: 'stamp', vol: 0.34},
  ],
};

export const RadarMaaf = makeRadar(maaf);
