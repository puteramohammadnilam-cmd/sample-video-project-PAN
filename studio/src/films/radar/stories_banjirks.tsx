// RADAR, 7 Nov 2026: media reported 4,068 flood evacuees in Selangor and Perak on Saturday afternoon (Bernama via FMT, Malay Mail;
// The Star "more than 4,000"), the Selangor part read off JKM's InfoBencana portal. At 6.23 PM the portal still showed Selangor 4,498
// people; at 6.36 PM it showed 496, after two Kuala Selangor schools dropped: Sekolah Agama Batu 8 Ijok 3,145 to 73, SK Parit Mahang
// 799 to 74 (both back near their 9 am counts, 67 and 62). At 6.23 the Ijok row listed 808 babies from 107 families. Perak stayed 332.
// No JKM explanation found, so the screen reports what the portal showed and when, never "salah" or "dibetulkan".
// Facts: research/radar_banjir7nov_facts.md, snapshots research/banjir7nov_jkm/. Open: whole Selangor with the orbit seal, one dive to
// the two schools (light open, 30 s cap). Hero: split-flap board, 6.23 vs 6.36 PM. Summary: log of the day. Cover A. Kit: stealth (data probe).
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {FlapBoard, FlapRow} from './fxBold';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './banjirks/dive.json';

type LL = [number, number];
// JKM portal coordinates (pusat-buka.php)
const IJOK: LL = [3.31286, 101.40139]; // Sekolah Agama Batu 8 Ijok
const MAHANG: LL = [3.28164, 101.37562]; // SK Parit Mahang, Jeram
const TARGET: LL = [3.316, 101.387];
const OPEN = stateView('Selangor');
const LANDED = {lat: TARGET[0], lon: TARGET[1], alt: 80, tilt: 0, head: 0}; // both schools between the date and the mission title
const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.5; // 842 km to 80 km is 10.5x: diveRule wants 1.8 s, slow-camera floor 2.4 s

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const BOARD_AT = LAND + 2.35; // mission rule: y 900 to 1060 stays free until land + 2.3
const BOARD_S = 10.2; // the board is names and figures; kicker, heads and line are 22 words
const SUM_FROM = BOARD_AT + BOARD_S;

const ASK = 'Bila patut JKM jelaskan perubahan angka ini?';
const ENTRIES = [
  {time: '9 PAGI', text: 'Selangor dan Perak: 1,404 orang, lapor Bernama.'},
  {time: '5.21 PTG', text: 'Bernama lapor 4,068 orang.'},
  {time: '6.36 PTG', text: 'Portal JKM: 828 orang.', live: true},
];
const LOG_SRC = 'BERNAMA, PORTAL INFOBENCANA JKM';
const STATUS: SummaryBeat = {kind: 'log', from: 0, to: 0, entries: ENTRIES, sources: LOG_SRC};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...ENTRIES.flatMap((e) => [e.time, e.text]), LOG_SRC, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const KICK_Y = 456;
const BODY_Y = 500;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

// ---------- hero: the portal's people counts at 6.23 and 6.36 PM on a split-flap board ----------
// Changed rows lock in amber; Perak, unchanged, stays white.
const ROWS: FlapRow[] = [
  {from: 'SEK AGAMA IJOK', to: '3,145', status: '73', ok: false},
  {from: 'SK PARIT MAHANG', to: '799', status: '74', ok: false},
  {from: 'SELANGOR', to: '4,498', status: '496', ok: false},
  {from: 'PERAK', to: '332', status: '332', ok: true},
];
const BOARD_SCALE = 0.95;
const LINE_AT = 3.0;
const BoardScene: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, BOARD_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - BOARD_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>MANGSA DI PPS, PORTAL JKM, SABTU</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, transformOrigin: '0 0', transform: `scale(${BOARD_SCALE})`, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>
        <FlapBoard rows={ROWS} t={s} frame={frame} cols={[16, 6, 6]} heads={['ORANG', '6.23 PTG', '6.36 PTG']} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 800, width: W0, ...said(42), ...rise(prog(s, LINE_AT, LINE_AT + 0.4, ARRIVE), 10)}}>
        Pukul 6.23, portal catat <span style={{color: AMBER}}>808 bayi</span> di Ijok, daripada 107 keluarga.
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t, frame}) => (
  <>
    <Scrim k={life(t, BOARD_AT, SUM_FROM)} />
    <BoardScene t={t} frame={frame} />
  </>
);

const selLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
const PIN_TO = BOARD_AT + 0.2;

export const banjirks: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 122},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'A',
    kicker: 'MANGSA BANJIR SELANGOR DAN PERAK',
    big: [{w: 'LEBIH 4,000?', s: 'b'}, {w: 'PORTAL: 828', s: 'a'}],
    bigSize: 110,
    sub: 'Portal JKM pada 6.36 petang. Angka dua sekolah di Kuala Selangor berubah dalam 13 minit.',
    hero: {kind: 'map', pose: {...LANDED, alt: 95}, hl: {}, marks: [{lat: IJOK[0], lon: IJOK[1], label: 'Sek. Agama Batu 8 Ijok', side: 'left'}, {lat: MAHANG[0], lon: MAHANG[1], label: 'SK Parit Mahang', side: 'right'}]},
  },
  dur: DUR,
  date: '07//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Lebih 4,000 mangsa banjir?', s: 'b'}],
    [{w: 'Pukul 6.36, portal JKM tunjuk 828', s: 'a'}],
    [{w: 'orang di PPS Selangor dan Perak.', s: 'b'}],
  ],
  brief: 'Media lapor 4,068 petang tadi. Angka portal kemudian berubah, penjelasan JKM belum kami jumpa.',
  pill: 'PORTAL JKM',
  sources: ['infobencanajkmv2.jkm.gov.my (7 Nov, 6.23 dan 6.36 ptg)', 'bernama.com (7 Nov, 5.21 ptg)', 'malaymail.com (7 Nov)', 'freemalaysiatoday.com (7 Nov)', 'thesun.my (7 Nov)'],
  barcode: ['PAKSI\\RADAR', '07.11.2026', 'KUALA SELANGOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, selLit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'IJOK DAN JERAM', place: 'IJOK, JERAM', region: 'KUALA SELANGOR', time: 'PPS DIBUKA 5 DAN 6 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: BOARD_AT, ...LANDED},
    {t: DUR, ...LANDED, alt: LANDED.alt * 0.88},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'PPS BANJIR MASIH DIBUKA'}],
  badges: [],
  pins: [
    {lat: IJOK[0], lon: IJOK[1], from: LAND - 0.2, to: PIN_TO, label: 'Sek. Agama Batu 8 Ijok', sub: 'PPS BANJIR', side: 'left'},
    {lat: MAHANG[0], lon: MAHANG[1], from: LAND + 0.1, to: PIN_TO, label: 'SK Parit Mahang', sub: 'PPS BANJIR', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'KUALA SELANGOR', at: DIVE_FROM + 1.6},
    ],
    anchors: [],
    box: {at: TARGET, km: 14, from: 0.4, to: LAND + 0.4},
    until: BOARD_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: PORTAL INFOBENCANA JKM (6.23 DAN 6.36 PTG), BERNAMA, MALAY MAIL, FMT, THE SUN. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: LAND - 0.2, sfx: 'ping', vol: 0.28},
    {at: LAND + 0.1, sfx: 'ping', vol: 0.28},
    ...ROWS.map((_, i) => ({at: BOARD_AT + 0.5 + i * 0.32, sfx: 'type', vol: 0.26})),
    {at: BOARD_AT + 2.2, sfx: 'impact', vol: 0.42},
    {at: BOARD_AT + LINE_AT, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarBanjirKs = makeRadar(banjirks);
