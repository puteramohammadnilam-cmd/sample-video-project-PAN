// RADAR, 8 Nov 2026: an elderly couple died at KM 242 of the North-South Expressway (PLUS) southbound, Rembau, on Saturday 7 Nov
// about 5.20 pm. Rembau district police chief Supt Ngiam Ooi Ming (Kosmo 12.04 am, Sinar/Bernama 12.19 am): a Proton Saga driven
// by a 20-year-old (Cheras to Port Dickson) ran into the drain on the left after a group of motorcyclists riding in a convoy was
// believed to cut in front of it suddenly; the man, 75, died at the scene, his wife, 70, about 8 pm; a woman passenger, 21, badly
// hurt; the driver unhurt; both who died were the driver's family. Police are tracing the riders, ask for dashcam footage, and
// investigate under s.41(1) Road Transport Act 1987. Facts: research/radar_konvoi_facts.md. KM 242 placed from the E2 chainage
// (Pedas Linggi I/C at KM 240.0, Wikipedia junction list) along the OSM southbound carriageway: about 2 km before that exit.
// Open: whole Negeri Sembilan with the orbit seal, one dive to KM 242. Hero: top-down lane diagram (ILUSTRASI) of the cut-in and
// the swerve, over the moving real road. Real artifact: reader photo via Kosmo, cropped to the car, plate blurred. Summary: known.
// Cover B. Kit: stealth (victims).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './konvoi/dive.json';

type LL = [number, number];
const KM242: LL = [2.5876, 102.0364]; // E2 chainage 242 on the OSM southbound line, about ±0.5 km
const PEDAS_LINGGI: LL = [2.56937, 102.04091]; // southbound exit to Pedas Linggi, KM 240.0
const TARGET = KM242;
const OPEN = stateView('Negeri Sembilan');
const LANDED = {lat: 2.5795, lon: 102.0386, alt: 19, tilt: 0, head: 0}; // KM 242 (y about 460) and the Pedas Linggi exit (about 840) clear of the title card
const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.6;

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const HERO_AT = LAND + 2.35; // pin and 2 km line held still; the landing title (land to land + 2.3) is gone
const HERO_S = 6.0; // kicker 5, labels 3, line 14 words; the swerve itself shows the car leaving the road
const PEOPLE_AT = HERO_AT + HERO_S;
const PEOPLE_S = 5.0; // one line 12 words from +0.6, photo credit
const ACT_AT = PEOPLE_AT + PEOPLE_S;
const ACT_S = 3.9; // kicker 4, question 3, line 5 words + number
const SUM_FROM = ACT_AT + ACT_S;

const ASK = 'Siapa patut kawal konvoi motosikal di lebuh raya?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Bukit Aman kata setiap konvoi perlu dimaklumkan kepada polis.', src: 'JSPT BUKIT AMAN, 10 JULAI 2025'}],
  unknown: ['Sama ada konvoi ini dimaklumkan kepada polis.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
// No relief: the Pedas stretch is flat lowland, and the z17 road patch has no height map to stack on.
const PATCHES = [
  ...divePatches(DIVE as DiveSpec).map(({height: _h, reliefKm: _r, ...p}) => p),
  {tex: 'konvoi/hero17.jpg', box: [102.029, 2.577, 102.044, 2.599] as [number, number, number, number]},
];

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- hero: top-down lane diagram of the police account (ILUSTRASI) ----------
// Traffic runs down the screen (south). The driver's right (median) is screen left, the left shoulder and drain screen right.
const ROAD_TOP = 486;
const ROAD_BOT = 1004;
const MEDIAN_X = 128;
const LANE_W = 96;
const LANE_X = [MEDIAN_X + 14, MEDIAN_X + 14 + LANE_W, MEDIAN_X + 14 + 2 * LANE_W]; // lane 3 (fast), 2, 1 left edges
const EDGE_X = LANE_X[2] + LANE_W; // left edge line
const DRAIN_X = EDGE_X + 34;
const DRAIN_W = 30;
const laneMid = (i: number) => LANE_X[i] + LANE_W / 2;
const CAR_Y = 690;
const CAR_LEN = 104;
const V0 = 420; // px/s the road moves under the car
const SWERVE = 3.0; // s into the scene: the car reacts to the first rider cutting in
const STOP_S = 1.8; // braking time
const BIKE_V = 190; // px/s the riders gain on the car while it holds speed
const BIKES = 4; // ILUSTRASI: the police gave no number
const BIKE_GAP = 64;
const BIKE_LEN = 46;
// Road distance travelled by the car (px), smooth braking after the swerve.
const roll = (s: number) => {
  if (s <= SWERVE) return V0 * s;
  const tau = Math.min(s - SWERVE, STOP_S);
  return V0 * SWERVE + V0 * tau - (V0 * tau * tau) / (2 * STOP_S);
};
const carSpeed = (s: number) => (s <= SWERVE ? V0 : V0 * Math.max(0, 1 - (s - SWERVE) / STOP_S));
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
// Rider i: screen y gains on the car, plus whatever the car loses by braking; cuts into lane 2 once its tail clears the car's nose.
const braked = (s: number) => (s <= SWERVE ? 0 : V0 * (s - SWERVE) - (roll(s) - V0 * SWERVE)); // road the car gives up by braking
const bikeY = (i: number, s: number) => 330 - BIKE_GAP * i + BIKE_V * (s - 0.4) + braked(s);
const cutAt = (i: number) => 0.4 + (CAR_Y + CAR_LEN / 2 + 26 + BIKE_LEN / 2 - 330 + BIKE_GAP * i) / BIKE_V;
const bikeX = (i: number, s: number) => laneMid(0) + (laneMid(1) - laneMid(0)) * ease((s - cutAt(i)) / 0.6);
// The car: lane 2, then a smooth pull to the left (screen right) into the drain, nose turned, stopping as it gets there.
const carX = (s: number) => laneMid(1) + (DRAIN_X + DRAIN_W / 2 - laneMid(1)) * ease((s - SWERVE) / 1.6);
const carHead = (s: number) => 180 - 32 * ease((s - SWERVE) / 1.0) + 10 * ease((s - SWERVE - 1.0) / 0.8); // nose turns into the drain, then eases

// Top-view car in the real car's colour (the reader photo shows a red Saga); same proportions as fxStreet's CarTop, no beams.
const CAR_RED = '#B8282C';
const RedCar: React.FC<{x: number; y: number; head: number; k: number}> = ({x, y, head, k}) => {
  const w = CAR_LEN * 0.46;
  return (
    <svg width={w} height={CAR_LEN} viewBox="0 0 46 100" style={{position: 'absolute', left: x - w / 2, top: y - CAR_LEN / 2, transform: `rotate(${head}deg)`, opacity: k, filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.8))'}}>
      <rect x={2} y={2} width={42} height={96} rx={11} fill={CAR_RED} stroke="#050505" strokeWidth={3} />
      <rect x={7} y={20} width={32} height={15} rx={4} fill="#1E1E1C" />
      <rect x={8} y={40} width={30} height={34} rx={3} fill="#8E1C20" />
      <rect x={7} y={78} width={32} height={10} rx={3} fill="#1E1E1C" />
    </svg>
  );
};

const Bike: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <rect x={-8} y={-BIKE_LEN / 2} width={16} height={BIKE_LEN} rx={8} fill={AMBER} stroke="#050505" strokeWidth={3} />
    <circle cx={0} cy={2} r={7} fill="#050505" />
  </g>
);

const RoadScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HERO_AT, PEOPLE_AT);
  if (k <= 0) return null;
  const s = t - HERO_AT;
  const draw = prog(s, 0.05, 0.5, ARRIVE);
  const off = roll(s) % 80;
  const bikesK = prog(s, 0.4, 0.8, ARRIVE);
  const tagK = prog(s, 0.8, 1.1, ARRIVE) * (1 - prog(s, 1.6, 1.9, LEAVE)); // only while the riders are still behind the car: the label never meets it
  const lead = {x: bikeX(0, s), y: bikeY(0, s)};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 442, width: W0, ...kick, fontSize: 23, whiteSpace: 'nowrap', opacity: prog(s, 0.1, 0.4, ARRIVE)}}>ILUSTRASI. LORONG, BILANGAN MOTOSIKAL TAK DIDEDAH</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="roadclip">
            <rect x={MEDIAN_X - 4} y={ROAD_TOP} width={DRAIN_X + DRAIN_W + 30 - MEDIAN_X} height={ROAD_BOT - ROAD_TOP} />
          </clipPath>
          <pattern id="drain" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={12} height={12} fill="#2A2926" />
            <rect width={4} height={12} fill="#55534D" />
          </pattern>
        </defs>
        <g clipPath="url(#roadclip)" opacity={draw}>
          <rect x={MEDIAN_X} y={ROAD_TOP} width={EDGE_X + 34 - MEDIAN_X} height={ROAD_BOT - ROAD_TOP} fill="#1B1A18" />
          <rect x={MEDIAN_X - 4} y={ROAD_TOP} width={10} height={ROAD_BOT - ROAD_TOP} fill={LBL} />
          <rect x={EDGE_X} y={ROAD_TOP} width={4} height={ROAD_BOT - ROAD_TOP} fill={INK} opacity={0.85} />
          <rect x={DRAIN_X} y={ROAD_TOP} width={DRAIN_W} height={ROAD_BOT - ROAD_TOP} fill="url(#drain)" />
          <rect x={DRAIN_X + DRAIN_W} y={ROAD_TOP} width={30} height={ROAD_BOT - ROAD_TOP} fill="#24301F" />
          {[1, 2].map((i) =>
            Array.from({length: 9}, (_, j) => <rect key={`${i}-${j}`} x={LANE_X[i] - 2} y={ROAD_TOP - 80 + j * 80 - off} width={4} height={40} fill={INK} opacity={0.55} />),
          )}
          {Array.from({length: BIKES}, (_, i) => (
            <Bike key={i} x={bikeX(i, s)} y={bikeY(i, s)} k={bikesK} />
          ))}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, clipPath: `inset(${ROAD_TOP}px 0 ${1920 - ROAD_BOT}px 0)`}}>
        <RedCar x={carX(s)} y={CAR_Y} head={carHead(s)} k={draw} />
      </div>
      <div style={{position: 'absolute', left: laneMid(1) - 80, top: CAR_Y + CAR_LEN / 2 + 12, width: 160, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: INK, opacity: prog(s, 0.5, 0.8) * (1 - prog(s, 2.3, 2.6))}}><span style={{background: '#1B1A18', padding: '2px 6px'}}>PEMANDU, 20</span></div>
      <div style={{position: 'absolute', left: Math.min(lead.x + 18, EDGE_X - 10), top: Math.min(ROAD_BOT - 40, Math.max(ROAD_TOP + 4, lead.y - 64)), fontFamily: MONO, fontWeight: 800, fontSize: 22, color: AMBER, opacity: tagK * prog(lead.y, ROAD_TOP + 40, ROAD_TOP + 90) * (1 - prog(lead.y, ROAD_BOT - 120, ROAD_BOT - 60))}}>KONVOI</div>
      <div style={{position: 'absolute', left: DRAIN_X - 6, top: ROAD_BOT + 8, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: LBL, opacity: prog(s, 0.4, 0.7) * draw}}>LONGKANG</div>
      <div style={{position: 'absolute', left: MEDIAN_X, top: ROAD_BOT + 8, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: LBL, opacity: prog(s, 0.4, 0.7) * draw}}>ARAH SELATAN ↓</div>
      <div style={{position: 'absolute', left: 560, top: 500, width: 340, ...said(36), ...rise(prog(s, 0.4, 0.8, ARRIVE), 10)}}>
        Polis kata <span style={{color: AMBER}}>konvoi motosikal</span> dipercayai memotong dan masuk ke depan kereta secara mengejut.
      </div>
    </div>
  );
};

// ---------- real artifact: the car as a reader photographed it (Kosmo), cropped to the car, plate blurred ----------
const PHOTO_W = 420;
const PHOTO_H = Math.round((PHOTO_W * 520) / 480);
const PeopleScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PEOPLE_AT, ACT_AT);
  if (k <= 0) return null;
  const s = t - PEOPLE_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>KM 242, SABTU 7 NOV, KIRA-KIRA 5.20 PETANG</div>
      <div style={{position: 'absolute', left: X0, top: 486, width: PHOTO_W, height: PHOTO_H, overflow: 'hidden', borderRadius: 4, boxShadow: '0 18px 40px rgba(0,0,0,0.6)', ...rise(prog(s, 0.15, 0.55, ARRIVE), 18)}}>
        <Img src={staticFile('konvoi/saga.jpg')} style={{width: PHOTO_W, height: PHOTO_H, display: 'block', transform: `scale(${1.04 - 0.04 * prog(s, 0, PEOPLE_S)})`}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 486 + PHOTO_H + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.4, 0.7)}}>FOTO: IHSAN PEMBACA, KOSMO</div>
      <div style={{position: 'absolute', left: X0 + PHOTO_W + 40, top: 500, width: 900 - (X0 + PHOTO_W + 40), ...said(36), ...rise(prog(s, 0.6, 1.0, ARRIVE), 10)}}>
        Lelaki <span style={{color: AMBER}}>75 tahun</span> maut di lokasi. Isterinya, 70, meninggal dunia kira-kira 8 malam.
      </div>
    </div>
  );
};

// ---------- decision: the police appeal ----------
const ActScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ACT_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - ACT_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 460, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>RAYUAN POLIS DAERAH REMBAU</div>
      <div style={{position: 'absolute', left: X0, top: 520, width: W0, ...said(64, AMBER), ...rise(prog(s, 0.1, 0.5, ARRIVE), 14)}}>Ada rakaman dashcam?</div>
      <div style={{position: 'absolute', left: X0, top: 610, width: W0, ...said(40), ...rise(prog(s, 0.5, 0.9, ARRIVE), 10)}}>Hubungi Bahagian Trafik IPD Rembau.</div>
      <div style={{position: 'absolute', left: X0, top: 668, fontFamily: MONO, fontWeight: 800, fontSize: 72, letterSpacing: 2, color: INK, ...rise(prog(s, 0.8, 1.2, ARRIVE), 10)}}>06-685 2222</div>
      <div style={{position: 'absolute', left: X0, top: 760, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 1.0, 1.3)}}>TALIAN UTAMA IPD REMBAU, DIREKTORI PDRM</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, HERO_AT, SUM_FROM)} />
    <RoadScene t={t} />
    <PeopleScene t={t} />
    <ActScene t={t} />
  </>
);

const n9Lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
// Under the hero and after it the camera glides south along the real carriageway (moving background).
const ROAD_A = {lat: 2.5840, lon: 102.0373, alt: 16}; // drifts, never a big move (moveRule): zoom under 2x, pan under 0.3 frame
const ROAD_B = {lat: 2.5890, lon: 102.0362, alt: 13.5};

export const konvoi: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 125},
  label: {series: 'RADAR', topic: 'Jalan Raya'},
  coverCard: {
    layout: 'B',
    kicker: 'NAHAS PLUS, REMBAU, SABTU 7 NOV',
    big: [{w: '2 MAUT', s: 'a'}, {w: 'DI PLUS', s: 'b'}],
    sub: 'Suami isteri warga emas. Polis kata kereta dipercayai elak konvoi motosikal.',
    hero: {kind: 'map', pose: {lat: 2.6033, lon: 102.0364, alt: 12, tilt: 0, head: 0}, hl: {}, marks: [{lat: KM242[0], lon: KM242[1], label: 'KM 242', side: 'right'}]},
  },
  dur: DUR,
  date: '08//NOV//2026',
  tag: 'TERKINI',
  headSize: 50,
  head: [
    [{w: 'Suami isteri warga emas maut', s: 'b'}],
    [{w: 'selepas kereta dipercayai elak', s: 'b'}],
    [{w: 'konvoi motosikal', s: 'a'}, {w: 'di PLUS.', s: 'b'}],
  ],
  brief: 'Polis kata konvoi itu dipercayai potong masuk secara mengejut di Rembau. Penunggangnya sedang dikesan.',
  pill: 'POLIS REMBAU',
  sources: ['bernama.com (8 Nov, 12.27 pg)', 'kosmo.com.my (8 Nov, 12.04 pg)', 'rmp.gov.my (direktori IPD Rembau)', 'thestar.com.my (10 Jul 2025, Bernama)'],
  barcode: ['PAKSI\\RADAR', '08.11.2026', 'PLUS KM 242'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, n9Lit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'KM 242, PLUS ARAH SELATAN', place: 'KM 242, PLUS ARAH SELATAN', region: 'REMBAU, NEGERI SEMBILAN', time: 'SABTU 7 NOV, KIRA-KIRA 5.20 PETANG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_AT, ...LANDED}, // still: the pin and the 2 km line held
    {t: PEOPLE_AT, ...LANDED, ...ROAD_A},
    {t: DUR, ...LANDED, ...ROAD_B},
  ],
  seals: [{place: 'Negeri Sembilan', from: 0.15, to: 2.75, style: 'orbit', tag: 'NAHAS PLUS, SABTU 7 NOV'}],
  badges: [],
  pins: [{lat: KM242[0], lon: KM242[1], from: LAND - 0.2, to: HERO_AT + 0.2, label: 'KM 242', sub: 'ARAH SELATAN', side: 'right'}],
  locator: {
    ladder: [
      {name: 'NEGERI SEMBILAN', at: 0.3},
      {name: 'REMBAU', at: DIVE_FROM + 1.6},
    ],
    anchors: [{name: 'Exit Pedas Linggi', at: PEDAS_LINGGI, from: LAND + 0.1, to: HERO_AT + 0.2, dist: 'KIRA-KIRA 2 KM', origin: {at: KM242, from: LAND + 0.3}}],
    box: {at: TARGET, km: 5, from: DIVE_FROM - 0.1, to: LAND + 0.4}, // after the seal: its name chip sits on the target
    until: HERO_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS DAERAH REMBAU MELALUI BERNAMA DAN KOSMO, JSPT BUKIT AMAN MELALUI BERNAMA (10 JULAI 2025), DIREKTORI PDRM. FOTO: IHSAN PEMBACA, KOSMO. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: LAND - 0.2, sfx: 'ping', vol: 0.3},
    {at: HERO_AT + 0.4, sfx: 'tick', vol: 0.24},
    {at: HERO_AT + cutAt(0), sfx: 'whoosh', vol: 0.3},
    {at: HERO_AT + SWERVE + 0.9, sfx: 'impact', vol: 0.34},
    {at: PEOPLE_AT + 0.2, sfx: 'type', vol: 0.24},
    {at: ACT_AT + 0.1, sfx: 'hit', vol: 0.36},
  ],
};

export const RadarKonvoi = makeRadar(konvoi);
