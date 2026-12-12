// RADAR, 10 Nov 2026 (for ~22:30): the KL High Court (Judge Aslam Zainuddin) set aside its 6 Nov discharge order and ordered Najib
// to serve the rest of his reduced six-year SRC term under house arrest at Jalan Langgak Duta, Taman Duta, from 10 Nov until
// 23 Aug 2028 (FMT BM 17:03, The Vibes 17:04, Saifuddin via FMT 19:39). Anthony Loke's resignation as Transport Minister took
// effect immediately (FMT 17:39, Kosmo 17:48); he first set that condition on 29 Sep and restated it Fri 6 Nov. Lawyer Shafee:
// conditions not known ("We are not entirely sure"). Kept OFF screen: Najib's arrival home (not reported by 20:23), the AGC's
// proposed return to Kajang on 24 Aug 2028 (a proposal, not reported order text), Kosmo's "baki enam tahun" (the six years is
// the whole term), any successor (none named). Facts: research/radar_najibtahanan_facts.md. Photos: research/najib_assets/.
// Open: whole KL with the orbit seal, one gentle dive to the court and Langgak Duta, 2 km apart. Hero: the six-year term as a
// calendar, Kajang part filled, the home part hatched. Then Loke. Summary: known (the conditions are the gap). Cover A. Kit: stealth.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './najibduta/dive.json';

type LL = [number, number];
const COURT: LL = [3.17775, 101.67036]; // Kompleks Mahkamah Kuala Lumpur (OSM)
const DUTA: LL = [3.15997, 101.67196]; // Jalan Langgak Duta, street centre (OSM); the house itself is not pinned
const TARGET: LL = [3.1689, 101.6712]; // between the two, so both sit on the 2.4 m patch
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: TARGET[0], lon: TARGET[1], alt: 19, tilt: 0, head: 0}; // court y ~450, Langgak Duta y ~825, above the mission band

const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-KL view (calm intro)
const LAND = DIVE_FROM + 2.4; // 139 km to 19 km = 7.3x; slow-camera floor 2.4 s

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const ORDER_AT = LAND + 2.35; // pins held on the still landing until the mission title clears
const ORDER_S = 4.8; // 11 words, up 4.5 s
const CAL_AT = ORDER_AT + ORDER_S;
const CAL_S = 6.2; // two 7-word halves, each lands with its bar fill (up 5.2 s and 4.0 s)
const LOKE_AT = CAL_AT + CAL_S;
const LOKE_S = 4.4; // 6 words + kicker + photo
const SUM_FROM = LOKE_AT + LOKE_S;

// The closing question: a draft until the user approves it (feedback-closing-question). Swap the text here only.
const ASK = 'Siapa patut jelaskan syarat tahanan rumah ini?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Tahanan rumah hingga 23 Ogos 2028.', src: 'MAHKAMAH TINGGI KL, SELASA 10 NOV'}],
  unknown: ['Syarat tahanan rumah belum didedahkan.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.2) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- the order (media reports of the hearing; no order document seen) ----------
const OrderScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ORDER_AT, CAL_AT);
  if (k <= 0) return null;
  const s = t - ORDER_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 460, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>MAHKAMAH TINGGI KL, SELASA 10 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 500, width: W0, ...said(54), ...rise(prog(s, 0.3, 0.7, ARRIVE), 12)}}>
        Mahkamah perintah Najib jalani <span style={{color: AMBER}}>baki hukuman di rumah,</span> Jalan Langgak Duta.
      </div>
      <div style={{position: 'absolute', left: X0, top: 770, display: 'flex', alignItems: 'center', gap: 14, ...rise(prog(s, 1.2, 1.6, ARRIVE), 8)}}>
        <div style={{width: 16, height: 16, background: LBL}} />
        <div style={{...kick, color: INK}}>PERINTAH 6 NOV DIBATALKAN</div>
      </div>
    </div>
  );
};

// ---------- hero: the six-year term on a true-scale calendar, 2022 to 2029 ----------
const Y0 = 2022;
const Y1 = 2029;
const xYear = (y: number) => X0 + ((y - Y0) / (Y1 - Y0)) * W0;
const IN = 2022 + 234 / 365; // 23 Aug 2022 (day 235)
const NOW = 2026 + 313 / 365; // 10 Nov 2026 (day 314)
const OUT = 2028 + 235 / 366; // 23 Aug 2028 (day 236, leap year)
const BAR_Y = 640;
const BAR_H = 72;
const CalendarScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CAL_AT, LOKE_AT);
  if (k <= 0) return null;
  const s = t - CAL_AT;
  const kaj = prog(s, 0.4, 1.6, CAMERA);
  const home = prog(s, 1.8, 2.6, CAMERA);
  const ruler = prog(s, 0.1, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 460, width: W0, ...kick, opacity: prog(s, 0.05, 0.35, ARRIVE)}}>HUKUMAN SRC SELEPAS PENGAMPUNAN 2024: 6 TAHUN</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <pattern id="hatch" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={14} height={14} fill="rgba(255,176,0,0.18)" />
            <line x1={0} y1={0} x2={0} y2={14} stroke={AMBER} strokeWidth={5} />
          </pattern>
        </defs>
        <rect x={xYear(IN)} y={BAR_Y} width={xYear(OUT) - xYear(IN)} height={BAR_H} fill={DIM} fillOpacity={0.5} stroke={LBL} strokeWidth={2} opacity={ruler} />
        <rect x={xYear(IN)} y={BAR_Y} width={(xYear(NOW) - xYear(IN)) * kaj} height={BAR_H} fill={AMBER} />
        <rect x={xYear(NOW)} y={BAR_Y} width={(xYear(OUT) - xYear(NOW)) * home} height={BAR_H} fill="url(#hatch)" stroke={AMBER} strokeWidth={home > 0 ? 3 : 0} />
        {Array.from({length: Y1 - Y0 + 1}, (_, i) => (
          <line key={i} x1={xYear(Y0 + i)} y1={BAR_Y + BAR_H + 10} x2={xYear(Y0 + i)} y2={BAR_Y + BAR_H + 24} stroke={LBL} strokeWidth={2} opacity={ruler} />
        ))}
        <line x1={xYear(NOW)} y1={BAR_Y - 34} x2={xYear(NOW)} y2={BAR_Y + BAR_H + 6} stroke={INK} strokeWidth={4} opacity={prog(s, 1.5, 1.8)} />
      </svg>
      {Array.from({length: Y1 - Y0 + 1}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: xYear(Y0 + i) - 40, width: 80, top: BAR_Y + BAR_H + 28, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: ruler}}>{Y0 + i}</div>
      ))}
      <div style={{position: 'absolute', left: xYear(IN), top: BAR_Y - 40, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: INK, opacity: prog(s, 0.3, 0.6)}}>23 OGOS 2022</div>
      <div style={{position: 'absolute', left: xYear(NOW) - 150, width: 300, top: BAR_Y - 70, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: INK, opacity: prog(s, 1.5, 1.8)}}>10 NOV 2026</div>
      <div style={{position: 'absolute', left: xYear(OUT) - 200, width: 200, top: BAR_Y - 40, textAlign: 'right', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: INK, opacity: prog(s, 2.4, 2.7)}}>23 OGOS 2028</div>
      <div style={{position: 'absolute', left: xYear(IN) + 14, top: BAR_Y + 22, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: '#050505', opacity: prog(s, 1.2, 1.5)}}>PENJARA KAJANG</div>
      <div style={{position: 'absolute', left: xYear(NOW) + 12, top: BAR_Y + 22, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK, textShadow: '0 1px 6px rgba(5,5,5,0.9)', opacity: prog(s, 2.3, 2.6)}}>RUMAH</div>
      <div style={{position: 'absolute', left: X0, top: 830, width: W0, ...said(44), ...rise(prog(s, 1.0, 1.4, ARRIVE), 10)}}>
        <span style={{color: AMBER}}>4 tahun 2 bulan</span> di Penjara Kajang.
      </div>
      <div style={{position: 'absolute', left: X0, top: 885, width: W0, ...said(44), ...rise(prog(s, 2.2, 2.6, ARRIVE), 10)}}>
        Baki <span style={{color: AMBER}}>1 tahun 9 bulan</span> di rumah.
      </div>
      <div style={{position: 'absolute', left: X0 - 10, top: 980, padding: '4px 10px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#DAD8D0', opacity: prog(s, 2.8, 3.1)}}>
        HUKUMAN 1MDB 15 TAHUN BERMULA SELEPAS ITU. RAYUAN BELUM SELESAI.
      </div>
    </div>
  );
};

// ---------- Loke: resignation effective the same day ----------
const PHOTO_H = 340;
const LokeScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LOKE_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - LOKE_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.05, 0.35, ARRIVE)}}>ANTHONY LOKE, MENTERI PENGANGKUTAN, SELASA</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: W0, height: PHOTO_H, overflow: 'hidden', borderRadius: 4, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', ...rise(prog(s, 0.15, 0.55, ARRIVE), 12)}}>
        <Img src={staticFile('radar/najibtahanan/loke_mm.jpg')} style={{width: W0, height: PHOTO_H, objectFit: 'cover', objectPosition: '50% 30%', filter: 'grayscale(1)'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 480 + PHOTO_H + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.4, 0.7)}}>GAMBAR: MALAY MAIL</div>
      <div style={{position: 'absolute', left: X0, top: 870, width: W0, ...said(46), ...rise(prog(s, 0.7, 1.1, ARRIVE), 10)}}>
        Loke letak jawatan, <span style={{color: AMBER}}>berkuat kuasa serta-merta.</span>
      </div>
      <div style={{position: 'absolute', left: X0 - 10, top: 990, padding: '4px 10px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#DAD8D0', opacity: prog(s, 1.8, 2.1)}}>
        SYARAT ITU DIA UMUMKAN SEJAK 29 SEPTEMBER
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, ORDER_AT, SUM_FROM)} />
    <OrderScene t={t} />
    <CalendarScene t={t} />
    <LokeScene t={t} />
  </>
);

const klLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const PINS_TO = ORDER_AT + 0.2;
// Under every beat the camera drifts slowly south over Duta (moving background), never a big move (moveRule).
const DRIFT_1 = {lat: 3.168, lon: 101.6714, alt: 18, tilt: 0, head: 0};
const DRIFT_2 = {lat: 3.167, lon: 101.6716, alt: 17, tilt: 0, head: 0};
const DRIFT_3 = {lat: 3.166, lon: 101.6718, alt: 16, tilt: 0, head: 0};
const DRIFT_4 = {lat: 3.165, lon: 101.672, alt: 15, tilt: 0, head: 0};

export const najibtahanan: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 132},
  label: {series: 'RADAR', topic: 'Najib'},
  coverCard: {
    layout: 'A',
    kicker: 'MAHKAMAH TINGGI KL, SELASA 10 NOV',
    big: [{w: 'NAJIB:', s: 'a'}, {w: 'TAHANAN RUMAH', s: 'b'}],
    sub: 'Hingga 23 Ogos 2028, kata mahkamah. Anthony Loke letak jawatan hari sama.',
    hero: {kind: 'image', src: 'radar/najibtahanan/cover_pair_top.jpg', w: 1080, top: 510}, // faces below the series tag, above the words at 1040
  },
  dur: DUR,
  date: '10//NOV//2026',
  tag: 'TERKINI',
  headSize: 50,
  head: [
    [{w: 'Najib jalani baki hukuman', s: 'a'}],
    [{w: 'di rumah hingga 23 Ogos 2028,', s: 'b'}],
    [{w: 'Loke letak jawatan.', s: 'b'}],
  ],
  brief: 'Syarat tahanan rumah belum didedahkan. Peguam Najib sendiri kata belum pasti.',
  pill: 'MAHKAMAH TINGGI KL',
  sources: ['freemalaysiatoday.com (10 Nov, 5.03 ptg)', 'freemalaysiatoday.com (10 Nov, 5.39 ptg)', 'kosmo.com.my (10 Nov, 5.48 ptg)', 'thevibes.com (10 Nov, 5.04 ptg)', 'nst.com.my (14 Okt, 1MDB)'],
  barcode: ['PAKSI\\RADAR', '10.11.2026', 'JALAN DUTA, KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, klLit),
  mission: {tone: 'full', target: TARGET, land: LAND, place: 'JALAN DUTA', region: 'KUALA LUMPUR', time: 'PERINTAH BAHARU, SELASA 10 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ORDER_AT, ...LANDED}, // still under the pins
    {t: CAL_AT, ...DRIFT_1},
    {t: LOKE_AT, ...DRIFT_2},
    {t: SUM_FROM, ...DRIFT_3},
    {t: DUR, ...DRIFT_4},
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'orbit', tag: 'PERINTAH BAHARU MAHKAMAH'}],
  badges: [],
  pins: [
    {lat: COURT[0], lon: COURT[1], from: LAND - 0.5, to: PINS_TO, label: 'Kompleks Mahkamah KL', sub: 'PERINTAH BAHARU', side: 'left'},
    {lat: DUTA[0], lon: DUTA[1], from: LAND - 0.2, to: PINS_TO, label: 'Jalan Langgak Duta', sub: 'TAHANAN RUMAH', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: 0.3},
      {name: 'JALAN DUTA', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: TARGET, km: 3, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT (10 NOV, 5.03 PTG DAN 5.39 PTG), KOSMO DAN BERNAMA (10 NOV), THE VIBES (10 NOV), NST (14 OKT, 1MDB). GAMBAR: MALAY MAIL. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.5, sfx: 'ping', vol: 0.26},
    {at: ORDER_AT + 0.1, sfx: 'cut', vol: 0.26},
    {at: ORDER_AT + 0.3, sfx: 'type', vol: 0.2},
    {at: ORDER_AT + 1.2, sfx: 'tick', vol: 0.22},
    {at: CAL_AT + 0.1, sfx: 'cut', vol: 0.26},
    {at: CAL_AT + 0.4, sfx: 'tick', vol: 0.24},
    {at: CAL_AT + 1.5, sfx: 'hit', vol: 0.3},
    {at: CAL_AT + 1.8, sfx: 'tick', vol: 0.24},
    {at: CAL_AT + 1.0, sfx: 'type', vol: 0.2},
    {at: CAL_AT + 2.2, sfx: 'type', vol: 0.2},
    {at: LOKE_AT + 0.1, sfx: 'cut', vol: 0.26},
    {at: LOKE_AT + 0.7, sfx: 'type', vol: 0.2},
  ],
};

export const RadarNajibTahanan = makeRadar(najibtahanan);
