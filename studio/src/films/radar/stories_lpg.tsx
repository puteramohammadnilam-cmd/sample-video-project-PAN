import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {LpgCanvas, RIG_BIG, RIG_SMALL, STOCK_N, TRACK, lpgPose, lpgProj} from './lpg/Lpg3D';

// Facts: research/radar_lpg_sepang_facts.md (27 Okt 2026). KPDN Selangor (director Muhamad Hanif Asa'ari, Op Tiris 4.0)
// raided a store in an oil palm estate at Sungai Pelek, Sepang at 9 am on Tuesday 27 Okt, after a month of intelligence:
// hidden, covered only by black netting, about 100 m from the main road with one way in; gas moved from subsidised 14 kg
// cylinders into 50 kg ones for commercial use, with hoses and ice packs, suspected sold to industry below market price;
// 207 cylinders (14 and 50 kg) and a bonded lorry seized, RM120,000; 3 men held (2 foreign workers, 1 suspected premises
// owner); supply believed from licensed wholesalers around Banting, Tanjung Sepat and Sungai Pelek; KPDN has audited 2 of
// about 50 licensed wholesalers since early October (48 left). All via Sinar Harian, whose reporter joined the raid
// (SECONDARY, one outlet). Look v2, cover B (the post before was A). Hero device: 3D diorama, palm-estate decanting store
// in one take (road, track, store, rig, stock). Hero SFX: airbrake (a gas hiss) on the transfer.

const OPEN: [number, number] = [0, 3.6];
const ESTATE: [number, number] = [3.6, 8.6];
const DECANT: [number, number] = [8.6, 16.6];
const SEIZED: [number, number] = [16.8, 21.2];
const CARD = 21.4;
const CARD_END = 28.2;
const ASK: [number, number] = [28.4, 32.6];
const DUR = 32.8;
// beats inside the take
const MEASURE: [number, number] = [4.8, 6.4]; // the 100 m measure draws along the track
const PHOTO: [number, number] = [8.8, 11.1]; // the real store (Sinar Harian) while the camera dives in
const LABELS_AT = 11.2;
const FLOW: [number, number] = [11.8, 14.6]; // gas moves from four 14 kg cylinders into one 50 kg
const RATIO_AT = 12.2;
const COUNT: [number, number] = [17.4, 19.4];
const LORRY_AT = 19.4;
const BAND_AT = 3.8; // seconds into the card

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

/** A callout box near a projected point, kept inside the free band: clear of the series tag (x > 640 above y 572) and the text block (below 870). */
const place = (p: {x: number; y: number}, w: number, h: number, dx: number, dy: number) => {
  const left = Math.min(1016 - w, Math.max(64, p.x + dx));
  let top = Math.min(870 - h, Math.max(400, p.y + dy));
  if (left + w > 640 && top < 572) top = 572;
  return {left, top};
};
const Callout: React.FC<{p: {x: number; y: number}; w: number; h: number; dx: number; dy: number; k: number; big: string; small?: string; amber?: boolean}> = ({p, w, h, dx, dy, k, big, small, amber}) => {
  if (k <= 0) return null;
  const at = place(p, w, h, dx, dy);
  return (
    <div style={{position: 'absolute', ...at, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: '8px 14px', borderColor: amber ? AMBER : DIM}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.1, color: amber ? AMBER : C.ink}}>{big}</div>
      {small ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>{small}</div> : null}
    </div>
  );
};

// ---------- 3.6 to 20.6 s: one 3D take, road to store to rig to stock ----------
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [ESTATE[0], SEIZED[1]], 0.5, 0.35);
  if (k <= 0) return null;
  const pose = lpgPose(t);
  const P = lpgProj(pose);
  const measure = prog(t, MEASURE[0], MEASURE[1], CAMERA) * (1 - prog(t, DECANT[0], DECANT[0] + 0.6, LEAVE));
  const flowK = prog(t, FLOW[0], FLOW[1], CAMERA);
  const flow = t >= FLOW[0] && t <= FLOW[1] + 0.3 ? 1 : 0;
  const lit = prog(t, COUNT[0], COUNT[1], CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.88} />
      <LpgCanvas pose={pose} measure={measure} k={flowK} flow={flow} lit={lit} lorry={t >= LORRY_AT ? 1 : 0} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      <EstateText t={t} P={P} />
      <DecantText t={t} P={P} />
      <SeizedText t={t} />
    </div>
  );
};

type Proj = ReturnType<typeof lpgProj>;
const EstateText: React.FC<{t: number; P: Proj}> = ({t, P}) => {
  const c = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, ESTATE[1] + 0.1, ESTATE[1] + 0.4, LEAVE));
  return (
    <>
      <Callout p={P([0, 3.2, 0] as V3)} w={440} h={60} dx={-220} dy={-110} k={c(4.4)} big="Stor ditutup jaring hitam" />
      <Callout p={P(TRACK[2])} w={470} h={96} dx={30} dy={-40} k={c(MEASURE[1] - 0.2)} big="100 m dari jalan utama" small="ANGGARAN, SATU LALUAN MASUK" amber />
    </>
  );
};

const DecantText: React.FC<{t: number; P: Proj}> = ({t, P}) => {
  const c = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, DECANT[1] - 0.3, DECANT[1], LEAVE));
  const mid = RIG_SMALL[1];
  const photo = prog(t, PHOTO[0], PHOTO[0] + 0.4, ARRIVE) * (1 - prog(t, PHOTO[1] - 0.3, PHOTO[1], LEAVE));
  const ratio = c(RATIO_AT);
  const why = c(RATIO_AT + 1.2);
  return (
    <>
      {photo > 0 ? (
        <div style={{...SLOT, ...chipBox, padding: 10, opacity: photo, transform: `translateY(${(1 - photo) * 14}px)`}}>
          <div style={{width: 440, height: 295, overflow: 'hidden'}}>
            <Img src={staticFile('radar/lpg/stor.jpg')} style={{width: 440, height: 295, objectFit: 'cover', display: 'block', transform: `scale(${1.04 + 0.06 * prog(t, PHOTO[0], PHOTO[1])})`, transformOrigin: '30% 60%'}} />
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>STOR SEBENAR. FOTO: SINAR HARIAN</div>
        </div>
      ) : null}
      <Callout p={P([mid[0] + 0.25, 0.8, mid[2]] as V3)} w={300} h={96} dx={-240} dy={-190} k={c(LABELS_AT)} big="14 kg subsidi" small="TONG RUMAH" />
      <Callout p={P([RIG_BIG[0], 1.5, RIG_BIG[2]] as V3)} w={400} h={96} dx={40} dy={-80} k={c(LABELS_AT + 0.4)} big="50 kg komersial" small="DIISI GUNA HOS DAN AIS" />
      {ratio > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 742, ...chipBox, padding: '12px 22px', opacity: ratio, transform: `translateY(${(1 - ratio) * 12}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: C.ink}}>
            Satu tong <span style={{color: AMBER}}>50 kg</span> diisi gas dari kira-kira <span style={{color: AMBER}}>3.6 tong</span> subsidi
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6, opacity: why}}>DISYAKI DIJUAL KE INDUSTRI</div>
        </div>
      ) : null}
    </>
  );
};

const SeizedText: React.FC<{t: number}> = ({t}) => {
  const c = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, SEIZED[1] - 0.3, SEIZED[1], LEAVE));
  const count = c(COUNT[0] - 0.2);
  const n = Math.round(prog(t, COUNT[0], COUNT[1], CAMERA) * STOCK_N);
  return (
    <>
      {count > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 742, ...chipBox, padding: '12px 22px', opacity: count, transform: `translateY(${(1 - count) * 12}px)`, display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 210, flexShrink: 0, textAlign: 'right'}}>
            {t >= COUNT[1] ? (
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER}}>{STOCK_N}</div>
            ) : (
              <RollingNumber value={n} digits={3} size={92} color={AMBER} />
            )}
          </div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink}}>tong disita, dan sebuah lori</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 4, opacity: c(COUNT[0] + 1.0)}}>Nilai keseluruhan RM120,000. Tiga lelaki ditahan.</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------- the ask (user pick, 27 Okt) ----------
export const ASK_TEXT = {premise: 'BEKALAN DIPERCAYAI DARI PEMBORONG BERLESEN', lines: ['Siapa patut tarik lesen', 'pemborong yang bekal?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const LpgOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Take t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: where the gas came from ----------
export const CARD_ROWS: [string, string][] = [
  ['BEKALAN DIPERCAYAI DARI', 'Pemborong berlesen sekitar Banting, Tanjung Sepat dan Sungai Pelek.'],
  ['AUDIT KPDN SEJAK AWAL OKT', '2 pemborong berlesen di Selangor sudah diaudit. 48 lagi belum.'],
];
const LpgCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SIAPA BEKAL?" tag="KPDN" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(215 + i * 230, 0.4 + i * 1.6, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="LAPOR KPDN" small="WhatsApp 019-848 8000 atau 1-800-886-800" />
    </div>
  );
};

const SUNGAI_PELEK: LL = [2.65, 101.7167];
const OPEN_VIEW = {lat: 3.05, lon: 101.5, alt: 260, tilt: 6, head: 0};
const VIEW = {lat: 2.66, lon: 101.72, alt: 40, tilt: 24, head: 0};
export const lpg: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'KPDN SELANGOR SERBU, 27 OKT',
    big: [{w: '207 TONG', s: 'a'}, {w: 'DISITA'}],
    sub: 'Gas subsidi dipindah dalam stor tersorok di ladang sawit',
    hero: {kind: 'image', src: 'radar/lpg/cover3d.png', w: 1080, top: 420},
  },
  dur: DUR,
  date: '27//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Gas subsidi dipindah', s: 'a'}],
    [{w: 'dalam stor tersorok,', s: 'b'}],
    [{w: 'ladang sawit Sepang', s: 'b'}],
  ],
  brief: 'Gas tong rumah 14 kg dipindah ke tong 50 kg komersial. KPDN serbu 9 pagi.',
  pill: 'Sinar Harian',
  sources: ['sinarharian.com.my/article/802157', 'sinarharian.com.my/article/802158'],
  barcode: ['PAKSI\\RADAR', '27.10.2026', 'SUNGAI PELEK'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_sel.png'},
  ],
  // The map keeps moving under every beat (feedback-moving-background): hold for the seal, one 2.4 s dive, then long drifts.
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.2, ...OPEN_VIEW},
    {t: 3.6, ...VIEW},
    {t: 8.6, lat: 2.64, lon: 101.7, alt: 34, tilt: 30, head: -8},
    {t: 16.6, lat: 2.68, lon: 101.74, alt: 30, tilt: 30, head: 8},
    {t: 21.2, lat: 2.66, lon: 101.72, alt: 44, tilt: 24, head: 0},
    {t: 28.2, lat: 2.7, lon: 101.68, alt: 60, tilt: 16, head: -6},
    {t: DUR, lat: 2.72, lon: 101.66, alt: 80, tilt: 12, head: 0},
  ],
  fillAlt: [30, 3000],
  hl: {'sel15_sel.png': (t) => 0.45 * span(t, 0.2, ESTATE[0] + 0.4, 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4)},
  seals: [{place: 'Selangor', from: 0.2, to: 1.4, style: 'fill'}],
  badges: [],
  pins: [{lat: SUNGAI_PELEK[0], lon: SUNGAI_PELEK[1], from: 1.8, to: ESTATE[0] + 0.2, label: 'Sungai Pelek', sub: 'SEPANG', tone: 'amber', side: 'right', icon: emblem('Selangor').file}],
  overlay: LpgOverlay,
  hits: [LORRY_AT],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KPDN SELANGOR VIA SINAR HARIAN (27 OKT). TALIAN ADUAN: KPDN. FOTO: SINAR HARIAN. 3D: ILUSTRASI', Body: LpgCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.8, sfx: 'ping', vol: 0.32},
    {at: ESTATE[0], sfx: 'whoosh', vol: 0.38},
    {at: 4.4, sfx: 'type', vol: 0.25},
    {at: MEASURE[0], sfx: 'decode', vol: 0.26},
    {at: MEASURE[1] - 0.2, sfx: 'ping', vol: 0.3},
    {at: DECANT[0], sfx: 'whoosh', vol: 0.32},
    {at: PHOTO[0], sfx: 'scan', vol: 0.26},
    {at: LABELS_AT, sfx: 'type', vol: 0.25},
    {at: FLOW[0], sfx: 'airbrake', vol: 0.45},
    {at: RATIO_AT, sfx: 'type', vol: 0.25},
    {at: SEIZED[0], sfx: 'whoosh', vol: 0.3},
    
    {at: COUNT[0], sfx: 'counter_roll', vol: 0.32},
    {at: LORRY_AT, sfx: 'impact', vol: 0.45},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarLpg = makeRadar(lpg);

/** Cover hero source: the store from above with the stock and the lorry lit, canvas only (cropped to radar/lpg/cover3d.png). */
export const LpgCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <LpgCanvas pose={{pos: [-15, 13, 20], target: [0.4, 0.4, 0.4], fov: 44}} measure={0} k={0.55} flow={1} lit={1} lorry={1} />
  </div>
);
