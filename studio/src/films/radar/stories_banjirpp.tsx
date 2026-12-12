// RADAR, 7 Nov 2026 (posted after midnight): heavy rain since Saturday afternoon flooded five areas of Seberang Perai Tengah, Penang
// (district disaster committee via Bernama, FMT 22:17; The Star 9:29 PM): Seberang Jaya, Permatang Rawa, Tanah Liat, Mengkuang Titi,
// Jalan Baru; situation under control, several houses flooded, drainage problems in Seberang Jaya. Bomba: two trees fell in Perai
// (a taxi) and Mengkuang Titi (a Perodua Bezza), nobody hurt. JPS gauges, midnight to 10.45 pm: Kompleks Perai 76.0 mm, Bukit Berapit
// 74.5, Kubang Semang 69.0; JPS's own note says over 60 mm in 2 to 4 hours can bring flash floods. JKM portal: no relief centre open
// in Penang at 10.49 pm. Decision: PIAM says standard car policies don't cover fallen trees caused by nature (Special Perils add-on).
// Facts: research/radar_banjirpp_facts.md, snapshots research/banjirpp7nov/. Open: whole Penang with the orbit seal, one dive to SPT.
// Hero: data columns, JPS rain to scale against the 60 mm line. Real artifact: PIAM page screenshot. Summary: known. Cover C. Kit: stealth.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './banjirpp/dive.json';

type LL = [number, number];
// OpenStreetMap (Nominatim) points for the areas the district committee named
const SB_JAYA: LL = [5.39495, 100.40246];
const JLN_BARU: LL = [5.37433, 100.40703];
const P_RAWA: LL = [5.36889, 100.45023];
const T_LIAT: LL = [5.38405, 100.46343];
const M_TITI: LL = [5.4116, 100.49213];
const PERAI: LL = [5.38708, 100.38218]; // Bomba named the town only, so the pin is the town
const TARGET: LL = [5.39, 100.437];
const OPEN = stateView('Pulau Pinang');
const LANDED = {lat: TARGET[0], lon: 100.445, alt: 62, tilt: 0, head: 0}; // a little east of the dive centre: Perai to Mengkuang Titi fit
const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.5;

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const TREE_AT = LAND + 2.4; // five area pins held 2.6 s; mission rule keeps y 900 to 1060 free until land + 2.3
const RAIN_AT = TREE_AT + 3.6; // two pins, 9 words
const RAIN_S = 9.0; // kicker 9, names 6, line 15 words
const PIAM_AT = RAIN_AT + RAIN_S;
const PIAM_S = 8.6; // kicker 3, two lines 23 words
const SUM_FROM = PIAM_AT + PIAM_S;

const ASK = 'Siapa patut tanggung kos kereta dihempap pokok?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Lima kawasan dinaiki air. Situasi terkawal.', src: 'JAWATANKUASA BENCANA DAERAH'},
    {text: 'Tiada PPS dibuka setakat 11.24 malam.', src: 'PORTAL JKM'},
  ],
  unknown: ['Berapa rumah dinaiki air.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- hero: JPS rain since midnight, columns to scale against JPS's own 60 mm flash-flood line ----------
const GAUGES = [
  {name: 'Kompleks Perai', mm: 76.0},
  {name: 'Bukit Berapit', mm: 74.5},
  {name: 'Kubang Semang', mm: 69.0},
];
const MM_MAX = 80;
const BASE_Y = 940; // sentence 488 to 576 above, value labels start at 599
const COL_H = 300; // px for MM_MAX
const COL_W = 150;
const COL_GAP = 70;
const LINE_MM = 60;
const yOf = (mm: number) => BASE_Y - (mm / MM_MAX) * COL_H;
const RainScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RAIN_AT, PIAM_AT);
  if (k <= 0) return null;
  const s = t - RAIN_AT;
  const lineK = prog(s, 2.4, 2.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>HUJAN SABTU HINGGA 10.45 MLM, STESEN JPS</div>
      {GAUGES.map((g, i) => {
        const x = X0 + i * (COL_W + COL_GAP);
        const grow = prog(s, 0.5 + i * 0.35, 1.9 + i * 0.35, ARRIVE);
        const h = (g.mm / MM_MAX) * COL_H * grow;
        return (
          <React.Fragment key={g.name}>
            <div style={{position: 'absolute', left: x, top: BASE_Y - h, width: COL_W, height: h, background: lineK > 0.5 ? AMBER : INK, opacity: 0.92}} />
            <div style={{position: 'absolute', left: x, top: BASE_Y - h - 56, width: COL_W, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK, opacity: prog(grow, 0.15, 0.4)}}>
              {(g.mm * grow).toFixed(1)}
              <span style={{fontSize: 24, fontWeight: 700, color: LBL}}> mm</span>
            </div>
            <div style={{position: 'absolute', left: x - 10, top: BASE_Y + 12, width: COL_W + 20, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.05, color: LBL, opacity: prog(s, 0.3, 0.6)}}>{g.name}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: X0 - 8, top: BASE_Y, width: 3 * COL_W + 2 * COL_GAP + 16, height: 3, background: LBL}} />
      <div style={{position: 'absolute', left: X0 - 8, top: yOf(LINE_MM), width: (3 * COL_W + 2 * COL_GAP + 16) * lineK, borderTop: '4px dashed #F2F0E8'}} />
      <div style={{position: 'absolute', left: X0 + 3 * COL_W + 2 * COL_GAP + 22, top: yOf(LINE_MM) - 20, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: INK, opacity: lineK}}>60 mm</div>
      <div style={{position: 'absolute', left: X0, top: 488, width: W0, ...said(40), ...rise(prog(s, 3.0, 3.4, ARRIVE), 10)}}>
        JPS kata, hujan lebih <span style={{color: AMBER}}>60 mm</span> dalam 2 hingga 4 jam boleh bawa banjir kilat.
      </div>
    </div>
  );
};

// ---------- decision: the insurance line, on PIAM's own page ----------
// Two real crops of piam.org.my (7 Nov): the logo strip and the Special Perils paragraph (taken at 190% for sharp type).
const CARD_Y = 480;
const CARD_W = 640;
const LOGO_H = 60;
const PARA_SC = CARD_W / 600;
const PARA_H = Math.round(270 * PARA_SC);
const CARD_H = LOGO_H + 12 + PARA_H;
// The three lines up to "nature.", source pixels of piam_para.png
const MARKS = [
  {top: 86, left: 22, width: 556},
  {top: 124, left: 22, width: 556},
  {top: 162, left: 22, width: 420},
];
const MARK_H = 32;
const PiamScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PIAM_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - PIAM_AT;
  const textY = CARD_Y + CARD_H + 44;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>KERETA DIHEMPAP POKOK?</div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y, width: CARD_W, height: CARD_H, overflow: 'hidden', borderRadius: 6, background: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', ...rise(prog(s, 0.2, 0.6, ARRIVE), 18)}}>
        <Img src={staticFile('banjirpp/piam_logo.png')} style={{position: 'absolute', left: 0, top: 0, height: LOGO_H, display: 'block'}} />
        <div style={{position: 'absolute', left: 0, top: LOGO_H + 12, width: CARD_W, height: PARA_H}}>
          <Img src={staticFile('banjirpp/piam_para.png')} style={{width: CARD_W, height: PARA_H, display: 'block'}} />
          {MARKS.map((m, i) => (
            <div key={i} style={{position: 'absolute', left: m.left * PARA_SC, top: m.top * PARA_SC, height: MARK_H * PARA_SC, width: m.width * PARA_SC * prog(s, 0.9 + i * 0.3, 1.3 + i * 0.3, ARRIVE), background: 'rgba(255,176,0,0.42)', mixBlendMode: 'multiply'}} />
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y + CARD_H + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.5, 0.8)}}>TANGKAPAN SKRIN PIAM.ORG.MY, 7 NOV</div>
      <div style={{position: 'absolute', left: X0, top: textY, width: W0, ...said(36), ...rise(prog(s, 1.6, 2.0, ARRIVE), 10)}}>
        Polisi kereta biasa tak cover kerosakan akibat pokok tumbang kerana bencana alam, kata PIAM.
      </div>
      <div style={{position: 'absolute', left: X0, top: textY + 128, width: W0, ...said(36), ...rise(prog(s, 4.8, 5.2, ARRIVE), 10)}}>
        Semak sama ada polisi awak ada tambahan <span style={{color: AMBER}}>Special Perils</span>.
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, RAIN_AT, SUM_FROM)} />
    <RainScene t={t} />
    <PiamScene t={t} />
  </>
);

const ppLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
const AREA_TO = TREE_AT + 0.2;
const TREE_TO = RAIN_AT + 0.2;

export const banjirpp: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 124},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'C',
    kicker: 'BANJIR KILAT, PULAU PINANG',
    big: [{w: '5 KAWASAN', s: 'a'}, {w: 'DINAIKI AIR', s: 'b'}],
    sub: 'Seberang Perai Tengah, Sabtu. Dua pokok hempap kereta, tiada yang cedera.',
    hero: {kind: 'map', pose: {...LANDED, alt: 100}, hl: {}, marks: [{lat: SB_JAYA[0], lon: SB_JAYA[1], label: 'Seberang Jaya', side: 'right'}, {lat: M_TITI[0], lon: M_TITI[1], label: 'Mengkuang Titi', side: 'left'}]},
  },
  dur: DUR,
  date: '07//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Banjir kilat di 5 kawasan', s: 'b'}],
    [{w: 'Seberang Perai Tengah', s: 'a'}],
    [{w: 'selepas hujan lebat Sabtu.', s: 'b'}],
  ],
  brief: 'Dua pokok hempap kereta, tiada yang cedera. Tiada PPS dibuka setakat 11.24 malam.',
  pill: 'BOMBA, JPS',
  sources: ['freemalaysiatoday.com (7 Nov, 10.17 mlm)', 'thestar.com.my (7 Nov, 9.29 mlm)', 'publicinfobanjir.water.gov.my (7 Nov, 10.45 mlm)', 'infobencanajkmv2.jkm.gov.my (7 Nov, 11.24 mlm)', 'piam.org.my'],
  barcode: ['PAKSI\\RADAR', '07.11.2026', 'SEBERANG PERAI TENGAH'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, ppLit),
  mission: {tone: 'calm', target: TARGET, land: LAND, place: 'SEBERANG PERAI TENGAH', region: 'PULAU PINANG', time: 'HUJAN LEBAT SEJAK PETANG SABTU'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: RAIN_AT, ...LANDED, alt: LANDED.alt * 0.92},
    {t: DUR, ...LANDED, lon: LANDED.lon - 0.01, alt: LANDED.alt * 0.82},
  ],
  seals: [{place: 'Pulau Pinang', from: 0.15, to: 2.75, style: 'orbit', tag: 'BANJIR KILAT SABTU'}],
  badges: [],
  pins: [
    {lat: SB_JAYA[0], lon: SB_JAYA[1], from: LAND - 0.2, to: AREA_TO, label: 'Seberang Jaya', side: 'right'},
    {lat: JLN_BARU[0], lon: JLN_BARU[1], from: LAND - 0.05, to: AREA_TO, label: 'Jalan Baru', side: 'left'},
    {lat: P_RAWA[0], lon: P_RAWA[1], from: LAND + 0.1, to: AREA_TO, label: 'Permatang Rawa', side: 'right'},
    {lat: T_LIAT[0], lon: T_LIAT[1], from: LAND + 0.25, to: AREA_TO, label: 'Tanah Liat', side: 'right'},
    {lat: M_TITI[0], lon: M_TITI[1], from: LAND + 0.4, to: AREA_TO, label: 'Mengkuang Titi', side: 'left'},
    {lat: PERAI[0], lon: PERAI[1], from: TREE_AT, to: TREE_TO, label: 'Perai', sub: 'POKOK HEMPAP TEKSI', side: 'right'},
    {lat: M_TITI[0], lon: M_TITI[1], from: TREE_AT + 0.3, to: TREE_TO, label: 'Mengkuang Titi', sub: 'POKOK HEMPAP PERODUA BEZZA', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'PULAU PINANG', at: 0.3},
      {name: 'SEBERANG PERAI TENGAH', at: DIVE_FROM + 1.6},
    ],
    anchors: [],
    box: {at: TARGET, km: 14, from: 0.4, to: LAND + 0.4},
    until: TREE_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA DAN FMT (JAWATANKUASA BENCANA DAERAH SPT, BOMBA PULAU PINANG), THE STAR, JPS PUBLIC INFOBANJIR, PORTAL INFOBENCANA JKM, PIAM. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...[0, 0.15, 0.3, 0.45, 0.6].map((d) => ({at: LAND - 0.2 + d, sfx: 'ping', vol: 0.24})),
    {at: TREE_AT, sfx: 'impact', vol: 0.36},
    {at: TREE_AT + 0.3, sfx: 'impact', vol: 0.32},
    ...GAUGES.map((_, i) => ({at: RAIN_AT + 0.5 + i * 0.35, sfx: 'tick', vol: 0.28})),
    {at: RAIN_AT + 2.4, sfx: 'hit', vol: 0.4},
    {at: PIAM_AT + 0.2, sfx: 'type', vol: 0.26},
    {at: PIAM_AT + 0.9, sfx: 'tick', vol: 0.28},
  ],
};

export const RadarBanjirPp = makeRadar(banjirpp);
