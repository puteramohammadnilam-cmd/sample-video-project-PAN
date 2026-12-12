// RADAR, Mon 7 Dis 2026: the MH370 search resumed Sun 6 Dis (Ocean Infinity, vessel Armada 86-05), "intermittently over a
// cumulative period of 60 days" (Transport Ministry statement Mon 7 Dis via The Star; Al Jazeera). Contract extended to 30 Jun
// 2027, no find no fee, US$70m only if found (Al Jazeera, AFP/Reuters). Zone 15,000 km2; 7,571 km2 searched in Mac 2025 and
// 31 Dis 2025 to 23 Jan 2026, no findings (AAIB update 8 Mac 2026 via The Star). Facts research/radar_mh370_facts.md.
// Fable plan review applied (MUSTs 1-10): lebih 12 tahun, 60 hari terkumpul, 239 orang di dalam pesawat (not penumpang), why the
// south (ministry line), soft hatched zone ILUSTRASI BUKAN SKALA SEBENAR (exact zone not published), flat 2D sweep board (new
// family "area board"), BELUM DICARI not "akan dicari", Perlis DIKIRA PAKSI, history rail cut, no riser/hit as hero SFX.
// Real artifact: Laurent Errera's 2011 photo of the aircraft itself, 9M-MRO (Wikimedia Commons, CC BY-SA 2.0). Tone calm.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {emblem} from './emblems';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

type LL = [number, number];
const KLIA: LL = [2.7456, 101.7099];
const IGARI: LL = [6.9358, 103.5853]; // waypoint where secondary radar contact was lost (Safety Investigation Report, 2018)
const PEK: LL = [40.0801, 116.5846];
const PERTH: LL = [-31.9523, 115.8613];
const ZONE: LL = [-31.0, 97.5]; // ILLUSTRATIVE only: the ministry did not publish the zone; drawn soft, not to scale

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));

// ---------- timeline (story seconds) ----------
const SEAL: [number, number] = [0.15, 2.75];
const PINS_AT = 2.9;
const FLY: [number, number] = [3.4, 5.4];
const GONE_AT = FLY[1] + 0.3;
const PHOTO: [number, number] = [7.0, 10.4];
const GLIDE: [number, number] = [10.4, 13.4];
const SEA: [number, number] = [13.0, 19.0]; // zone + ship sweep + why-here line
const SEA_LINE2 = SEA[0] + 2.6;
const BOARD: [number, number] = [19.2, 29.7];
const B_RECT = BOARD[0] + 0.9;
const B_SWEEP: [number, number] = [BOARD[0] + 1.6, BOARD[0] + 3.6];
const B_LEFT = BOARD[0] + 5.0;
const B_PERLIS = BOARD[0] + 6.8;
const MONEY: [number, number] = [29.9, 36.9];
const M_STAMP = MONEY[0] + 0.4;
const M_FEE = MONEY[0] + 1.6;
const M_DATE = MONEY[0] + 4.0;
const SUM_FROM = MONEY[1] + 0.2;

// ---------- closing summary (question pending the user's OK) ----------
const ASK = 'Apakah yang patut dilakukan kerajaan jika MH370 masih belum ditemui selepas Jun 2027?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Kerajaan hanya membayar jika bangkai pesawat ditemui.', src: 'AL JAZEERA (AFP, REUTERS)'},
    {text: 'Carian 2014 hingga 2017 dan 2018 tidak menemui bangkai utama.', src: 'AL JAZEERA (AFP, REUTERS)'},
  ],
  unknown: ['Lokasi tepat zon carian', 'Tarikh pencarian tamat'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {FLY, PHOTO, SEA, BOARD, MONEY, SUM_FROM, DUR};

// ---------- shared bits ----------
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const GREY = '#6E6D68';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.9)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.82}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);
const Src: React.FC<{text: string}> = ({text}) => <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>SUMBER: {text}</div>;
const Own: React.FC = () => (
  <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 1.5, color: C.bg, background: AMBER, padding: '3px 10px', marginLeft: 14, verticalAlign: 'middle'}}>DIKIRA PAKSI</span>
);
const Line: React.FC<{k: number; size?: number; amber?: boolean; children: React.ReactNode}> = ({k, size = 50, amber, children}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, color: amber ? AMBER : C.ink, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>{children}</div>
);

// ---------- 6.2 to 9.6 s: the aircraft itself (real photo) ----------
const PhotoBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PHOTO[0], PHOTO[1]);
  if (k <= 0) return null;
  const drift = prog(t, PHOTO[0], PHOTO[1]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} a={0.7} />
      <div style={{position: 'absolute', left: 64, top: 470, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>PENERBANGAN MH370, KUALA LUMPUR KE BEIJING</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 515, height: 380, overflow: 'hidden', border: `2px solid ${DIM}`}}>
        <Img src={staticFile('radar/mh370/9m-mro.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.04 * drift})`, filter: 'saturate(0.75)'}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 907, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>FOTO: LAURENT ERRERA, 2011, CC BY-SA 2.0</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 952}}>
        <Line k={prog(t, PHOTO[0] + 0.5, PHOTO[0] + 0.9, ARRIVE)} size={46}>Pesawat 9M-MRO ini membawa <span style={{color: AMBER}}>239 orang</span>.</Line>
      </div>
    </div>
  );
};

// ---------- 12.2 to 18.2 s: the zone (soft, illustrative) and Armada 86-05 sweeping it ----------
const ZONE_R = 120; // px, NOT to scale
const Ship: React.FC<{x: number; y: number; head: number}> = ({x, y, head}) => (
  <svg width={60} height={60} style={{position: 'absolute', left: x - 30, top: y - 30, transform: `rotate(${head}deg)`, filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.8))'}}>
    <path d="M30 6 L40 22 L40 50 L20 50 L20 22 Z" fill={C.ink} stroke={C.bg} strokeWidth={2} />
    <rect x={25} y={30} width={10} height={10} fill={AMBER} />
  </svg>
);
const SeaBeat: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, SEA[0], SEA[1], 0.6, 0.4);
  if (k <= 0) return null;
  const c = proj(ZONE[0], ZONE[1]);
  if (!c.visible) return null;
  // lawnmower track inside the soft zone: 5 legs, 1.0 s each
  const legs = 5;
  const sweepT = Math.max(0, Math.min(legs - 0.001, (t - (SEA[0] + 0.6)) / 1.0));
  const leg = Math.floor(sweepT);
  const f = sweepT - leg;
  const w = ZONE_R * 1.3;
  const rowY = (i: number) => c.y - ZONE_R * 0.6 + (i * ZONE_R * 1.2) / (legs - 1);
  const dir = leg % 2 === 0 ? 1 : -1;
  const sx = c.x + dir * (-w / 2 + w * f);
  const sy = rowY(leg);
  const done = Array.from({length: leg + 1}, (_, i) => {
    const y = rowY(i);
    const d = i % 2 === 0 ? 1 : -1;
    const end = i < leg ? 1 : f;
    return {x1: c.x - (d * w) / 2, x2: c.x + d * (-w / 2 + w * end), y};
  });
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id="mhHatch" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={14} stroke={AMBER} strokeWidth={3} opacity={0.45} />
          </pattern>
          <radialGradient id="mhSoft">
            <stop offset="0.55" stopColor="#fff" stopOpacity={1} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <mask id="mhMask">
            <circle cx={c.x} cy={c.y} r={ZONE_R * 1.25} fill="url(#mhSoft)" />
          </mask>
        </defs>
        <circle cx={c.x} cy={c.y} r={ZONE_R * 1.25} fill="url(#mhHatch)" mask="url(#mhMask)" />
        {done.map((d, i) => (
          <line key={i} x1={d.x1} y1={d.y} x2={d.x2} y2={d.y} stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" opacity={0.75} />
        ))}
      </svg>
      <Ship x={sx} y={sy} head={dir > 0 ? 90 : -90} />
      <div style={{position: 'absolute', left: c.x - 230, top: c.y + ZONE_R * 1.2 + 6, width: 460, textAlign: 'center', fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>
        ZON CARIAN. ILUSTRASI, BUKAN SKALA SEBENAR
      </div>
      <div style={{position: 'absolute', left: sx + 34, top: sy - 46, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.85)', padding: '2px 8px', whiteSpace: 'nowrap'}}>ARMADA 86-05</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 460, ...chipBox, opacity: prog(t, SEA[0] + 0.5, SEA[0] + 0.9, ARRIVE)}}>
        <Line k={prog(t, SEA[0] + 0.5, SEA[0] + 0.9, ARRIVE)} size={42}>Lautan Hindi selatan: kawasan paling berkemungkinan pesawat ditemui.</Line>
        <Src text="KEMENTERIAN PENGANGKUTAN VIA THE STAR, 7 DIS" />
        {t >= SEA_LINE2 ? (
          <div style={{marginTop: 14}}>
            <Line k={prog(t, SEA_LINE2, SEA_LINE2 + 0.4, ARRIVE)} size={42} amber>60 hari secara terkumpul, berselang-seli.</Line>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- 18.4 to 27.4 s: area board, one flat rectangle, a continuous sweep fill ----------
const RX = 64;
const RW = 952;
const RY = 620;
const RH = 200;
const SEARCHED = 7571 / 15000; // 0.505
const Board: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BOARD[0], BOARD[1], 0.5, 0.35);
  if (k <= 0) return null;
  const rect = prog(t, B_RECT - 0.4, B_RECT, ARRIVE);
  const sw = SEARCHED * prog(t, B_SWEEP[0], B_SWEEP[1], ARRIVE);
  const left = prog(t, B_LEFT, B_LEFT + 0.5, ARRIVE);
  const doneX = RX + RW * sw;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} a={0.86} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 470}}>
        <Line k={prog(t, BOARD[0] + 0.2, BOARD[0] + 0.6, ARRIVE)} size={54}>Zon carian: 15,000 km²</Line>
        <Src text="AAIB, KEMENTERIAN PENGANGKUTAN VIA THE STAR, 8 MAC 2026" />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: rect}}>
        <defs>
          <pattern id="mhLeft" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={16} stroke={AMBER} strokeWidth={4} opacity={0.55 * left} />
          </pattern>
        </defs>
        <rect x={RX} y={RY} width={RW} height={RH} fill="url(#mhLeft)" />
        <rect x={RX} y={RY} width={RW * sw} height={RH} fill={GREY} />
        {sw > 0 && sw < SEARCHED - 0.001 ? <rect x={doneX - 3} y={RY - 8} width={6} height={RH + 16} fill={C.ink} /> : null}
        <rect x={RX} y={RY} width={RW} height={RH} fill="none" stroke={left > 0 ? AMBER : C.ink} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: RX + 20, top: RY + 20, width: RW * SEARCHED - 40, opacity: prog(t, B_SWEEP[1] - 0.6, B_SWEEP[1], ARRIVE)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: C.ink}}>SUDAH DICARI</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.ink, marginTop: 6}}>7,571 km²</div>
      </div>
      <div style={{position: 'absolute', left: RX + RW * SEARCHED + 20, top: RY + 20, width: RW * (1 - SEARCHED) - 40, opacity: left}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: AMBER}}>BELUM DICARI</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: AMBER, marginTop: 6}}>7,429 km²</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: RY + RH + 30}}>
        <Line k={prog(t, B_SWEEP[0] + 0.6, B_SWEEP[0] + 1.0, ARRIVE)} size={40}>Dicari pada Mac 2025, dan Dis 2025 hingga Jan 2026. Tiada penemuan.</Line>
        {t >= B_LEFT ? (
          <div style={{marginTop: 18}}>
            <Line k={left} size={40} amber>
              Kira-kira separuh zon belum dicari.<Own />
            </Line>
          </div>
        ) : null}
        {t >= B_PERLIS ? (
          <div style={{marginTop: 12}}>
            <Line k={prog(t, B_PERLIS, B_PERLIS + 0.4, ARRIVE)} size={40}>Kira-kira 9 kali keluasan Perlis.</Line>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- 27.6 to 34.4 s: who pays ----------
const Money: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MONEY[0], MONEY[1], 0.5, 0.35);
  if (k <= 0) return null;
  const st = prog(t, M_STAMP, M_STAMP + 0.25, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} a={0.86} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 480, display: 'flex', justifyContent: 'center'}}>
        <div style={{border: `6px solid ${AMBER}`, padding: '16px 28px', transform: `rotate(-3deg) scale(${1.25 - 0.25 * st})`, opacity: st}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.0, color: AMBER, textAlign: 'center'}}>
            TIADA PENEMUAN,
            <br />
            TIADA BAYARAN
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 720}}>
        {t >= M_FEE ? (
          <div style={{...chipBox}}>
            <Line k={prog(t, M_FEE, M_FEE + 0.4, ARRIVE)} size={42}>
              Kerajaan hanya membayar Ocean Infinity <span style={{color: AMBER}}>US$70 juta</span> jika bangkai pesawat ditemui.
            </Line>
            <Src text="AL JAZEERA (AFP, REUTERS), 7 DIS" />
          </div>
        ) : null}
        {t >= M_DATE ? (
          <div style={{...chipBox, marginTop: 16}}>
            <Line k={prog(t, M_DATE, M_DATE + 0.4, ARRIVE)} size={42}>Perjanjian dilanjutkan hingga 30 Jun 2027.</Line>
            <Src text="THE STAR, 7 DIS" />
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <PhotoBeat t={p.t} />
    <SeaBeat {...p} />
    <Board t={p.t} />
    <Money t={p.t} />
  </div>
);

// ---------- camera ----------
const OPEN = {lat: 24.0, lon: 109.0, alt: 24000, tilt: 0, head: 0}; // KL at the bottom, Beijing at the top, one still frame
const MID = {lat: -18.0, lon: 104.0, alt: 17000, tilt: 0, head: 0}; // Malaysia at the top, the southern Indian Ocean below
const SEA_VIEW = {lat: -28.4, lon: 99.5, alt: 9000, tilt: 6, head: 0}; // zone left of centre, Perth to the right

export const mh370: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 272},
  label: {series: 'RADAR', topic: 'Penerbangan'},
  coverCard: {
    layout: 'B',
    kicker: 'LAUTAN HINDI SELATAN, AHAD 6 DIS',
    big: [{w: 'PENCARIAN MH370'}, {w: '\nDISAMBUNG SEMULA', s: 'a'}],
    bigSize: 100,
    sub: 'Kapal Armada 86-05 mencari selama 60 hari secara terkumpul. Bayaran hanya jika pesawat ditemui.',
    hero: {kind: 'image', src: 'radar/mh370/9m-mro.jpg', w: 860, top: 830},
  },
  dur: DUR,
  date: '07//DIS//2026',
  tag: 'ISNIN 7 DIS',
  headSize: 56,
  head: [
    [{w: 'Pencarian MH370', s: 'a'}],
    [{w: 'disambung semula, lebih', s: 'b'}],
    [{w: '12 tahun selepas hilang.', s: 'b'}],
  ],
  brief: 'Kapal Armada 86-05 mula mencari Ahad, 6 Dis, selama 60 hari terkumpul.',
  pill: 'KENYATAAN KEMENTERIAN PENGANGKUTAN',
  sources: [
    'thestar.com.my/news/nation/2026/12/07/malaysia-resumes-deep-sea-for-mh370',
    'thestar.com.my/news/nation/2026/03/08/search-for-mh370-covers-7571-sq-km-but-wreckage-remains-elusive',
    'aljazeera.com/news/2026/12/7/search-for-missing-malaysia-airlines-flight-mh370-resumes',
  ],
  barcode: ['PAKSI\\RADAR', '07.12.2026', 'MH370'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  fillAlt: [20, 30000],
  hl: {'seasia_malaysia.png': (t) => 0.75 * life(t, 0.1, GLIDE[1], 0.5, 0.8)},
  cam: [
    {t: 0, ...OPEN},
    {t: PHOTO[0] + 0.3, ...OPEN}, // still under the seal, the pins, the flight and the vanish pin
    {t: PHOTO[1], ...OPEN, alt: OPEN.alt * 1.05}, // slight pull under the photo
    {t: GLIDE[1], ...MID}, // slow glide south, 3 s
    {t: GLIDE[1] + 1.4, ...MID}, // hold: Perth pin on a still map
    {t: SEA[1], ...SEA_VIEW}, // drift in over the zone under the sweep
    {t: BOARD[1], ...SEA_VIEW, lat: SEA_VIEW.lat - 1.2, alt: SEA_VIEW.alt * 0.92, head: 3},
    {t: DUR, ...SEA_VIEW, lat: SEA_VIEW.lat - 2.0, alt: SEA_VIEW.alt * 0.86, head: -2},
  ],
  seals: [{place: 'Malaysia', from: SEAL[0], to: SEAL[1], lat: 3.4, lon: 108.2}],
  badges: [],
  pins: [
    {lat: KLIA[0], lon: KLIA[1], from: PINS_AT, to: PHOTO[0] + 0.1, label: 'KUALA LUMPUR', sub: 'BERLEPAS 8 MAC 2014', side: 'left'},
    {lat: PEK[0], lon: PEK[1], from: PINS_AT + 0.3, to: PHOTO[0] + 0.1, label: 'BEIJING', sub: 'DESTINASI', side: 'left', tone: 'ink', icon: emblem('China').file},
    {lat: IGARI[0], lon: IGARI[1], from: FLY[1] - 0.3, to: PHOTO[0] + 0.1, label: 'HILANG DARI RADAR AWAM', sub: '8 MAC 2014, 1.21 PAGI', side: 'right'},
    {lat: PERTH[0], lon: PERTH[1], from: GLIDE[1] - 0.6, to: SEA[0] + 2.4, label: 'PERTH', sub: 'AUSTRALIA', side: 'left', tone: 'ink', icon: emblem('Australia').file},
  ],
  flights: [{path: [KLIA, IGARI], from: FLY[0], to: FLY[1], hold: 0.4, hero: true}],
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KEMENTERIAN PENGANGKUTAN VIA THE STAR (7 DIS 2026, 8 MAC 2026); AL JAZEERA (7 DIS); LAPORAN SIASATAN KESELAMATAN MH370 (2018). FOTO: LAURENT ERRERA, CC BY-SA 2.0. LUAS PERLIS 821 KM²: KERAJAAN NEGERI PERLIS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.28},
    {at: PINS_AT, sfx: 'ping', vol: 0.22},
    {at: FLY[0], sfx: 'flyby', vol: 0.3},
    {at: PHOTO[0], sfx: 'whoosh', vol: 0.22},
    {at: GLIDE[0], sfx: 'whoosh', vol: 0.3},
    {at: SEA[0] + 0.6, sfx: 'scan', vol: 0.3},
    {at: SEA[0] + 0.7, sfx: 'type', vol: 0.2},
    {at: BOARD[0], sfx: 'cut', vol: 0.2},
    {at: B_SWEEP[0], sfx: 'scan', vol: 0.26},
    {at: B_LEFT, sfx: 'tick', vol: 0.2},
    {at: M_STAMP, sfx: 'stamp', vol: 0.34},
    {at: M_FEE, sfx: 'type', vol: 0.2},
  ],
};

export const RadarMh370 = makeRadar(mh370);
