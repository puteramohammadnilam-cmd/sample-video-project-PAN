// RADAR, 16 Nov 2026 night: KPDN Pulau Pinang raided a warehouse in Kampung Selamat, Tasek Gelugor (Monday 16 Nov, afternoon) and
// seized 27,000 bottles of hair dye (RM1.08 juta) that carried a Halal Malaysia logo without a valid certificate: the certificate in the
// promotions belonged to another company. KPDN estimates almost 600,000 bottles were already sold online. Spokesman: S. Jegan,
// Pengarah KPDN Pulau Pinang. Facts: research/radar_pewarna_facts.md. The warehouse address is not public: the dive lands on the
// kampung, never a building. Never on screen: brand name, "haram", China, detainees, any penalty, the RM24 juta calc.
// Photos: Kosmo raid photo and RTM frame, brand text blurred by PAKSI (kosmo_rampasan_blur.jpg, rtm_rampas_blur.jpg); the JAKIM
// portal screenshot (jakim_portal.png). Open: whole Pulau Pinang orbit seal, dive to the kampung (mission full), photo + scale beat
// (one photo becomes 22 tiles: 600,000 / 27,000 = 22.2, PAKSI's division), why + what to do, summary (known). Cover A. Kit: tactical.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './pewarna/dive.json';

type LL = [number, number];
const KAMPUNG: LL = [5.5055, 100.5214]; // Kampung Selamat, Tasek Gelugor (dive target); the warehouse address is not public
const OPEN = stateView('Pulau Pinang');
const LANDED = {lat: KAMPUNG[0] - 0.0015, lon: KAMPUNG[1], alt: 9, tilt: 0, head: 0}; // kampung-wide, ~3 km across; pin above centre

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.8; // 306 km to 9 km is 34x: 0.75 · ln = 2.6 s
const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then

// Beat 1, photo + scale (kicker RAMPASAN KPDN): line a 11 words, line b 10 words
const B1_A = 4.3;
const B1_S = 8.5;
// Beat 2, why + what to do: line a 9 words, line b 11 words
const B2_A = 3.7;
const B2_S = 8.2;
const HERO_S = B1_S + B2_S;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Siapa patut tapis logo halal jualan online?'; // draft, the user picks before the final render
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '27,000 botol dirampas. Pekerja ditahan untuk bantu siasatan.', src: 'PENGARAH KPDN PULAU PINANG, 16 NOV'}],
  unknown: ['Jenama produk tidak disebut KPDN.', 'Pemilik syarikat masih dikesan.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const chip: React.CSSProperties = {position: 'absolute', padding: '4px 10px', background: 'rgba(5,5,5,0.82)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- beat 1: the raid photo, then 22 tiles ----------
const PHOTO = 'radar/pewarna/kosmo_crop.jpg'; // the sharp middle of the blurred Kosmo photo, 826 x 688
const PHOTO_BIG: [number, number, number, number] = [0, 600, 1080, 420]; // x, y, w, h of the full-width window
const TILE_W = 96;
const TILE_H = 82;
const GAP = 6;
const COLS = 6;
const TILES = 22; // 600,000 / 27,000 = 22.2, rounded down to the whole tiles (the original is the first)
const GRID_X = X0;
const GRID_Y = 590;
const tileXY = (i: number): [number, number] => [GRID_X + (i % COLS) * (TILE_W + GAP), GRID_Y + Math.floor(i / COLS) * (TILE_H + GAP)];
const GRID_BOTTOM = tileXY(COLS * 3)[1] + TILE_H; // 4 rows
const SHRINK_AT = B1_A;
const SHRINK_S = 0.6;
const TILE_FROM = SHRINK_AT + SHRINK_S + 0.1;
const TILE_STEP = 0.1;
const GRID_DONE = TILE_FROM + (TILES - 1) * TILE_STEP;

const Photo: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B1_S, 0.4, 0.3);
  if (k <= 0) return null;
  const sh = prog(T, SHRINK_AT, SHRINK_AT + SHRINK_S, ARRIVE);
  const [tx, ty] = tileXY(0);
  const [bx, by, bw, bh] = PHOTO_BIG;
  const x = lerp(bx, tx, sh);
  const y = lerp(by, ty, sh);
  const w = lerp(bw, TILE_W, sh);
  const h = lerp(bh, TILE_H, sh);
  const chips = life(T, 0.4, SHRINK_AT, 0.3, 0.25);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', outline: sh > 0.6 ? `${Math.max(2, 4 * sh)}px solid ${AMBER}` : 'none', outlineOffset: 0}}>
        <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', display: 'block'}} />
      </div>
      {chips > 0 ? (
        <>
          <div style={{...chip, left: X0, top: PHOTO_BIG[1] + 18, opacity: chips, fontSize: 28, color: AMBER, background: 'rgba(5,5,5,0.86)'}}>27,000 BOTOL</div>
          <div style={{...chip, left: X0, top: PHOTO_BIG[1] + PHOTO_BIG[3] - 54, opacity: chips}}>FOTO: KOSMO!, LOGO JENAMA DIKABURKAN PAKSI</div>
        </>
      ) : null}
    </div>
  );
};

const Tiles: React.FC<{T: number}> = ({T}) => {
  const k = life(T, TILE_FROM - 0.1, B1_S, 0.2, 0.3);
  if (k <= 0) return null;
  const lab = life(T, GRID_DONE + 0.3, B1_S, 0.4, 0.3);
  const right = life(T, GRID_DONE + 0.55, B1_S, 0.4, 0.3);
  const rx = GRID_X + COLS * (TILE_W + GAP) + 24;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {Array.from({length: TILES - 1}, (_, n) => {
        const i = n + 1;
        const a = prog(T, TILE_FROM + n * TILE_STEP, TILE_FROM + n * TILE_STEP + 0.18, ARRIVE);
        const [x, y] = tileXY(i);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: TILE_W, height: TILE_H, overflow: 'hidden', opacity: 0.42 * a, transform: `scale(${0.88 + 0.12 * a})`}}>
            <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', display: 'block'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: GRID_X, top: GRID_BOTTOM + 18, ...kick, fontSize: 26, color: INK, opacity: lab}}>1 GAMBAR = 27,000 BOTOL</div>
      <div style={{position: 'absolute', left: rx, top: GRID_Y, width: 1080 - rx - 40, opacity: right, ...rise(right)}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, whiteSpace: 'nowrap', color: LBL, lineHeight: 1.35}}>HAMPIR 600,000 UNIT,</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, lineHeight: 1.35}}>KIRA-KIRA</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -1, lineHeight: 1.05, color: AMBER, marginTop: 6}}>22 KALI</div>
      </div>
    </div>
  );
};

// ---------- beat 2: Jegan's words, then the JAKIM portal in a phone frame ----------
const RTM_X = 600;
const RTM_Y = 486;
const RTM_W = 440;
const RTM_H = Math.round((RTM_W * 350) / 600);

const Jegan: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B2_A, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: RTM_X, top: RTM_Y, width: RTM_W, height: RTM_H, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile('radar/pewarna/rtm_rampas_blur.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: `scale(${1 + 0.04 * prog(T, 0, B2_A)})`, transformOrigin: '45% 40%'}} />
      </div>
      <div style={{...chip, left: RTM_X, top: RTM_Y + RTM_H + 10, width: RTM_W - 20, lineHeight: 1.3, color: INK}}>S. JEGAN, PENGARAH KPDN PULAU PINANG</div>
      <div style={{...chip, left: RTM_X, top: RTM_Y + RTM_H + 94, width: RTM_W - 20, lineHeight: 1.3, fontSize: 22}}>FOTO: BERITA RTM, LOGO JENAMA DIKABURKAN PAKSI</div>
    </div>
  );
};

const PHONE_W = 856;
const PHONE_X = X0;
const PHONE_Y = 700;
const BEZEL = 16;
const WIN_W = PHONE_W - BEZEL * 2;
const WIN_H = 190;
const IMG_W = WIN_W;
const IMG_H = Math.round((IMG_W * 200) / 1568);
const FIELD = {x: 893 / 1568, y: 164 / 200, w: 424 / 1568, h: 33 / 200}; // the Search box, as fractions of the screenshot
const BTN = {x: 1320 / 1568, y: 167 / 200, w: 208 / 1568, h: 28 / 200};

const Phone: React.FC<{T: number}> = ({T}) => {
  const a = B2_A;
  const k = life(T, a + 0.15, B2_S, 0.4, 0.3);
  if (k <= 0) return null;
  const s = T - a;
  const e = prog(s, 0.4, B2_S - a - 0.5, ARRIVE); // slow push-in on the search row
  const push = lerp(1.45, 1.68, e); // the page title and the whole search row stay in the window
  const left = lerp(487 / 1568, 600 / 1568, e); // left edge of the view, as a fraction of the screenshot
  const tx = -left * IMG_W * push;
  const ring = prog(s, 2.4, 3.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: PHONE_X, top: PHONE_Y, width: PHONE_W, height: WIN_H + BEZEL * 2, borderRadius: 38, background: '#0C0C0C', border: '3px solid #3A3A38', boxShadow: '0 24px 60px rgba(0,0,0,0.65)'}}>
        <div style={{position: 'absolute', left: 14, top: '50%', width: 8, height: 54, marginTop: -27, borderRadius: 4, background: '#222'}} />
        <div style={{position: 'absolute', left: BEZEL, top: BEZEL, width: WIN_W, height: WIN_H, borderRadius: 20, overflow: 'hidden', background: '#0C0C0C'}}>
          <div style={{position: 'absolute', left: 0, top: WIN_H - IMG_H * push, width: IMG_W, height: IMG_H, transform: `translateX(${tx}px) scale(${push})`, transformOrigin: '0 0'}}>
            <Img src={staticFile('radar/pewarna/jakim_portal.png')} style={{width: '100%', height: '100%', display: 'block'}} />
            {[FIELD, BTN].map((r, i) => (
              <div key={i} style={{position: 'absolute', left: `${r.x * 100}%`, top: `${r.y * 100}%`, width: `${r.w * 100}%`, height: `${r.h * 100}%`, border: `${3 / push}px solid ${AMBER}`, borderRadius: 3, opacity: ring}} />
            ))}
          </div>
        </div>
      </div>
      <div style={{...chip, left: X0, top: PHONE_Y + WIN_H + BEZEL * 2 + 18, background: 'none', paddingLeft: 0}}>TANGKAP LAYAR: PORTAL HALAL MALAYSIA, JAKIM</div>
    </div>
  );
};

/** The lines (y 412 to ~700): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, number, React.ReactNode][] = [
    [
      0.1,
      B1_A,
      'RAMPASAN KPDN',
      940,
      <>
        KPDN rampas {amber('27,000 botol,')} bernilai RM1.08 juta, di sebuah gudang.
      </>,
    ],
    [
      B1_A,
      B1_S,
      'RAMPASAN KPDN',
      940,
      <>
        Tapi KPDN anggar hampir {amber('600,000 unit')} sudah dijual dalam talian.
      </>,
    ],
    [
      B1_S + 0.1,
      B1_S + B2_A,
      'KATA KPDN',
      470,
      <>
        Sijil halal dalam promosi produk itu {amber('milik syarikat lain.')}
      </>,
    ],
    [
      B1_S + B2_A,
      HERO_S,
      'APA AWAK BOLEH BUAT',
      940,
      <>
        Sebelum beli, semak nama syarikat dan produk di {amber('portal halal JAKIM.')}
      </>,
    ],
  ];
  return (
    <>
      {items.map(([a, b, k, w, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: w, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      {/* one scrim across both beats, so the map does not flash under them; the map keeps turning behind it */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <Photo T={T} />
      <Tiles T={T} />
      <Jegan T={T - B1_S} />
      <Phone T={T - B1_S} />
      <Lines T={T} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30); // the map keeps turning slowly under the beats
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [40, PHOTO_BIG[1], 1040, PHOTO_BIG[1] + PHOTO_BIG[3] - 40]; // the photo's frame

export const pewarna: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 161},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'A',
    kicker: 'KPDN PULAU PINANG, ISNIN 16 NOV',
    big: [{w: '27,000 BOTOL', s: 'a'}, {w: 'PEWARNA RAMBUT', s: 'b'}],
    bigSize: 112,
    sub: 'Logo halal tanpa sijil sah, kata KPDN. Hampir 600,000 unit sudah dijual dalam talian.',
    hero: {kind: 'image', src: 'radar/pewarna/kosmo_crop.jpg', w: 1080, top: 0},
  },
  dur: DUR,
  date: '16//NOV//2026',
  tag: 'ISNIN 16 NOV',
  headSize: 52,
  head: [
    [{w: '27,000 botol', s: 'a'}, {w: 'pewarna rambut', s: 'b'}],
    [{w: 'berlogo halal dirampas di Tasek Gelugor.', s: 'b'}],
  ],
  brief: 'KPDN Pulau Pinang kata logo itu digunakan tanpa sijil halal yang sah.',
  pill: 'KPDN',
  sources: ['kosmo.com.my (16 Nov, 8.06 mlm)', 'malaymail.com (16 Nov, 8.05 mlm)', 'berita.rtm.gov.my (16 Nov, 9.38 mlm)', 'buletintv3.my (16 Nov)', 'halal.gov.my'],
  barcode: ['PAKSI\\RADAR', '16.11.2026', 'TASEK GELUGOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: KAMPUNG, land: LAND, place: 'KAMPUNG SELAMAT', region: 'TASEK GELUGOR, PULAU PINANG', time: 'ISNIN 16 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Pulau Pinang', from: 0.15, to: 2.75, style: 'orbit', tag: 'RAMPASAN KPDN, 16 NOV'}],
  badges: [],
  pins: [{lat: KAMPUNG[0], lon: KAMPUNG[1], from: LAND - 0.3, to: HERO_FROM - 0.45, label: 'Kampung Selamat', sub: 'SERBUAN KPDN DI SEBUAH GUDANG', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'PULAU PINANG', at: 0.3},
      {name: 'SEBERANG PERAI', at: DIVE_FROM + 1.2},
      {name: 'TASEK GELUGOR', at: DIVE_FROM + 2.2},
    ],
    anchors: [],
    box: {at: KAMPUNG, km: 0.45, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: PENGARAH KPDN PULAU PINANG VIA KOSMO!, MALAY MAIL, BERITA RTM DAN BULETIN TV3. FOTO: KOSMO!, BERITA RTM (LOGO JENAMA DIKABURKAN PAKSI). TANGKAP LAYAR: PORTAL HALAL MALAYSIA, JAKIM. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + SHRINK_AT, sfx: 'whoosh', vol: 0.2},
    ...[0, 3, 6, 9, 12, 15, 18].map((n) => ({at: HERO_FROM + TILE_FROM + n * TILE_STEP, sfx: 'tick', vol: 0.16})),
    {at: HERO_FROM + GRID_DONE + 0.55, sfx: 'impact', vol: 0.24},
    {at: HERO_FROM + B1_S, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + B1_S + B2_A, sfx: 'cut', vol: 0.22},
  ],
};

export const RadarPewarna = makeRadar(pewarna);
