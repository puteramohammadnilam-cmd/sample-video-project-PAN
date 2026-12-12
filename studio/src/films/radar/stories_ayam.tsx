import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, TAG_CHIP_CLEAR, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Locator} from './fxLocator';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {AyamBox, AyamCanvas, KNIFE, ayamPose, ayamProj} from './ayam/Ayam3D';
import PETALING from './ayam/petaling_ring.json';

// Facts: research/radar_ayam_puchong_facts.md. Raid (Op Taring Chiller, PDRM Bukit Aman WCB/PSK with JAIS, JAKIM, JAS
// Selangor, PKD Petaling) at about 12.40 am Friday 30 Okt on a chicken warehouse in Puchong: 6,555 kg in 468 packs (about
// RM85,400) seized; 12 Bangladeshi and Pakistani men held under the Immigration Act; meat supplied to eateries, grocers and
// supermarkets in Damansara, Bangi, Puchong, Cheras, Putra Perdana, Putrajaya and elsewhere (police, The Star / Kosmo 30
// Okt). MAIS chairman Datuk Salehuddin Saidin (Bernama 31 Okt): initial checks found the stunning voltage too high, so the
// birds died before slaughter ("seolah-olah mereka menyembelih bangkai"); run since 2004 without a valid halal certificate;
// closed 2 weeks under health provisions; restaurants told to stop using the company's chicken. No business named. Look v2, stage tall, locator dive, calm intro, cover B (the RADAR before was A). Hero device: gauge, the
// stunning-voltage dial swinging from PENGSAN into MATI over an ink-line water-bath line (new family). Hero SFX: vibrate (a
// buzz) on the needle, the two posts before were rain and ballot.

const TAKE: [number, number] = [7.0, 27.6];
const HALL: [number, number] = [7.0, 12.0];
const STUN: [number, number] = [12.0, 22.8];
const SEIZED: [number, number] = [22.8, 27.6];
const SUPPLY: [number, number] = [27.6, 34.8];
const CARD = 35.0;
const CARD_END = 43.0;
const ASK: [number, number] = [43.2, 47.4];
const DUR = 47.6;
// beats inside the take (reading time: each chip holds its words at about 3 a second)
const PHOTO: [number, number] = [7.2, 10.4]; // the real warehouse (Kosmo) while the camera pushes in
const SINCE_AT = 7.4;
const GAUGE_AT = 13.6;
const NEEDLE: [number, number] = [14.2, 15.8];
const ZAP_AT = 15.4; // the needle crosses into MATI
const DIED_AT = 15.8;
const QUOTE: [number, number] = [19.4, 22.8];
const COUNT: [number, number] = [23.8, 25.2];
const BAND_AT = 5.2; // seconds into the card

// stage 'tall': the free band runs y 400 to 1060; the tag chip keeps x > 840 above TAG_CHIP_CLEAR
const BOX: AyamBox = {top: 360, h: 860};
const BAND_BOTTOM = 1060;
const CHIP_TOP = 920;
const ASK_TOP = 760;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.97)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const place = (p: {x: number; y: number}, w: number, h: number, dx: number, dy: number) => {
  const left = Math.min(1016 - w, Math.max(64, p.x + dx));
  let top = Math.min(BAND_BOTTOM - h, Math.max(400, p.y + dy));
  if (left + w > 840 && top < TAG_CHIP_CLEAR) top = TAG_CHIP_CLEAR;
  return {left, top};
};
const Callout: React.FC<{p: {x: number; y: number}; w: number; h: number; dx: number; dy: number; k: number; big: string; small?: string; amber?: boolean}> = ({p, w, h, dx, dy, k, big, small, amber}) => {
  if (k <= 0) return null;
  const at = place(p, w, h, dx, dy);
  return (
    <div style={{position: 'absolute', ...at, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: '8px 14px', borderColor: amber ? AMBER : DIM}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.1, color: amber ? AMBER : C.ink}}>{big}</div>
      {small ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4, whiteSpace: 'pre-line'}}>{small}</div> : null}
    </div>
  );
};
const BottomChip: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>{children}</div>
  ) : null;

// ---------- the gauge: stunning voltage, PENGSAN (stunned, alive) to MATI (dead before the knife) ----------
const G = {w: 460, r: 150, cx: 230, cy: 190};
const MATI_FROM = 0.58; // share of the arc; schematic, no voltage numbers are public
const polar = (u: number, r: number) => {
  const a = Math.PI * (1 - u);
  return [G.cx + r * Math.cos(a), G.cy - r * Math.sin(a)];
};
const arc = (u0: number, u1: number, r: number) => {
  const [x0, y0] = polar(u0, r);
  const [x1, y1] = polar(u1, r);
  return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
};
const Gauge: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, GAUGE_AT, GAUGE_AT + 0.4, ARRIVE) * (1 - prog(t, STUN[1] - 0.3, STUN[1], LEAVE));
  if (k <= 0) return null;
  const u = 0.12 + 0.74 * prog(t, NEEDLE[0], NEEDLE[1], CAMERA);
  const hot = u >= MATI_FROM;
  const [nx, ny] = polar(u, G.r - 18);
  return (
    <div style={{position: 'absolute', left: 64, top: 420, width: G.w, opacity: k, transform: `translateY(${(1 - k) * 12}px)`, ...chipBox, padding: '12px 0 10px', borderColor: hot ? AMBER : DIM}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL, paddingLeft: 18}}>VOLTAN RENJATAN</div>
      <svg width={G.w - 4} height={210} viewBox={`0 0 ${G.w} 210`} style={{display: 'block'}}>
        <path d={arc(0, MATI_FROM, G.r)} stroke="#6E6D68" strokeWidth={22} fill="none" />
        <path d={arc(MATI_FROM, 1, G.r)} stroke={AMBER} strokeWidth={22} fill="none" opacity={hot ? 1 : 0.55} />
        <line x1={G.cx} y1={G.cy} x2={nx} y2={ny} stroke={hot ? AMBER : C.ink} strokeWidth={7} strokeLinecap="round" />
        <circle cx={G.cx} cy={G.cy} r={12} fill={hot ? AMBER : C.ink} />
      </svg>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '0 18px', marginTop: -6, fontFamily: SANS, fontWeight: 800, fontSize: 30}}>
        <span style={{color: LBL}}>PENGSAN</span>
        <span style={{color: AMBER, opacity: hot ? 1 : 0.6}}>MATI</span>
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, padding: '10px 18px 0', lineHeight: 1.3}}>
        POLIS: AYAM MESTI MASIH
        <br />
        HIDUP SELEPAS RENJATAN
      </div>
    </div>
  );
};

// ---------- 6.6 to 23.2 s: one 3D take, hall to bath to chiller ----------
type Proj = ReturnType<typeof ayamProj>;
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TAKE, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = ayamPose(t);
  const P = ayamProj(pose, BOX);
  const zap = t >= ZAP_AT && t < SEIZED[0] ? 1 : 0;
  const lit = prog(t, COUNT[0], COUNT[1], CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.88} />
      <AyamCanvas box={BOX} pose={pose} t={t} zap={zap} lit={lit} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      <HallText t={t} P={P} />
      <StunText t={t} />
      <SeizedText t={t} />
    </div>
  );
};

const HallText: React.FC<{t: number; P: Proj}> = ({t, P}) => {
  const out = (b: number) => 1 - prog(t, b - 0.3, b, LEAVE);
  const photo = prog(t, PHOTO[0], PHOTO[0] + 0.4, ARRIVE) * out(PHOTO[1]);
  const since = prog(t, SINCE_AT, SINCE_AT + 0.4, ARRIVE) * out(HALL[1]);
  return (
    <>
      {photo > 0 ? (
        <div style={{position: 'absolute', left: 64, top: 420, ...chipBox, padding: 10, opacity: photo, transform: `translateY(${(1 - photo) * 14}px)`}}>
          <div style={{width: 440, height: 295, overflow: 'hidden'}}>
            <Img src={staticFile('radar/ayam/gudang_kanan.jpg')} style={{width: 440, height: 295, objectFit: 'cover', display: 'block', transform: `scale(${1.04 + 0.06 * prog(t, PHOTO[0], PHOTO[1])})`, transformOrigin: '40% 50%'}} />
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>PREMIS SEBENAR. FOTO VIA KOSMO</div>
        </div>
      ) : null}
      <Callout p={P([KNIFE[0] + 3, 3.6, -2] as V3)} w={360} h={60} dx={-40} dy={-110} k={prog(t, 7.6, 8.0, ARRIVE) * out(HALL[1])} big="Gudang ayam, Puchong" />
      <BottomChip k={since}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>
          Beroperasi sejak <span style={{color: AMBER}}>2004</span>, kata MAIS
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 6}}>Polis: dipercayai tiada sijil halal yang sah.</div>
      </BottomChip>
    </>
  );
};

const StunText: React.FC<{t: number}> = ({t}) => {
  const out = (b: number) => 1 - prog(t, b - 0.3, b, LEAVE);
  const died = prog(t, DIED_AT, DIED_AT + 0.4, ARRIVE) * out(QUOTE[0]);
  const quote = prog(t, QUOTE[0], QUOTE[0] + 0.4, ARRIVE) * out(STUN[1]);
  return (
    <>
      <Gauge t={t} />
      <BottomChip k={died}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>
          Voltan dipercayai terlalu tinggi. Ayam <span style={{color: AMBER}}>mati sebelum disembelih.</span>
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>PEMERIKSAAN AWAL, KATA MAIS</div>
      </BottomChip>
      <BottomChip k={quote}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: AMBER}}>“Seolah-olah mereka menyembelih bangkai.”</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>DATUK SALEHUDDIN SAIDIN, PENGERUSI MAIS</div>
      </BottomChip>
    </>
  );
};

const SeizedText: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, SEIZED[0] + 0.8, SEIZED[0] + 1.2, ARRIVE) * (1 - prog(t, SEIZED[1] - 0.3, SEIZED[1], LEAVE));
  if (k <= 0) return null;
  const tonnes = 6.5 * prog(t, COUNT[0], COUNT[1], CAMERA);
  return (
    <BottomChip k={k}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: 200, flexShrink: 0, textAlign: 'right'}}>
          {t < COUNT[0] + 0.1 ? null : t >= COUNT[1] ? (
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER}}>6.5</div>
          ) : (
            <RollingNumber value={tonnes} digits={1} decimals={1} size={92} color={AMBER} />
          )}
        </div>
        <div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink}}>tan ayam mentah disita</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 4, opacity: prog(t, COUNT[0] + 0.8, COUNT[0] + 1.2, ARRIVE)}}>
            12 lelaki Bangladesh dan Pakistan ditahan.
          </div>
        </div>
      </div>
    </BottomChip>
  );
};

// ---------- 27.6 to 33.6 s: back on the map, where the chicken went (police list; no business named) ----------
const Supply: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [SUPPLY[0] + 2.6, SUPPLY[1]]); // lands after the climb, so the speed blur never smears it
  const named = prog(t, SUPPLY[0] + 3.4, SUPPLY[0] + 3.8, ARRIVE);
  if (k <= 0) return null;
  return (
    <BottomChip k={k}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>
        Dipercayai dibekal ke <span style={{color: AMBER}}>kedai makan, kedai runcit, pasar raya</span>
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6, opacity: named}}>KATA POLIS. TIADA NAMA DIDEDAHKAN</div>
    </BottomChip>
  );
};

// ---------- the ask (draft, user to OK in paksi-audit) ----------
export const ASK_TEXT = {premise: 'NAMA SYARIKAT BELUM DIDEDAHKAN', lines: ['Bila patut nama', 'pembekal ini didedahkan?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: ASK_TOP, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Take t={p.t} />
    <Supply t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what happens now ----------
export const CARD_ROWS: [string, string][] = [
  ['SEBELUM INI, KATA POLIS', '3 hingga 4 kali diserbu dan diperiksa JAIS dan agensi lain.'],
  ['PREMIS DITUTUP', '2 minggu, di bawah peruntukan kesihatan.'],
  ['RESTORAN DIMINTA', 'Berhenti guna ayam syarikat ini.'],
];
const AyamCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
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
      <Head title="APA SETERUSNYA?" tag="POLIS, MAIS" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(205 + i * 205, 0.4 + i * 1.6, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="LAPOR JAIS" small="atau JAKIM, atau polis" />
    </div>
  );
};

// ---------- map: locator dive to Puchong ----------
const PUCHONG: [number, number] = [3.03, 101.62];
/** Areas police named for where the chicken went (The Star / Kosmo, 30 Okt); Putra Perdana sits 3 km from Putrajaya and is left
 * to the sentence. Town centres, not delivery points. */
const SUPPLIED: {label: string; at: [number, number]; side: 'left' | 'right'}[] = [
  {label: 'Damansara', at: [3.14, 101.62], side: 'left'},
  {label: 'Cheras', at: [3.09, 101.74], side: 'right'},
  {label: 'Bangi', at: [2.96, 101.77], side: 'right'},
  {label: 'Putrajaya', at: [2.93, 101.69], side: 'left'},
];
/** Damansara to Putrajaya (23 km) between y ~410 and ~860, above the bottom chip; at this height the z12 patch is sharp enough. */
const SUPPLY_VIEW = {lat: 3.035, lon: 101.695, alt: 190, tilt: 4, head: 0};
const KLCC: [number, number] = [3.1579, 101.7123]; // Puchong to KLCC: 18 km great circle
// head -20 (north-east turned up): KLCC rides up the middle, clear of the tag chip top right
const OPEN = {lat: 3.15, lon: 101.59, alt: 225, tilt: 6, head: -20};
const VIEW = {lat: 3.035, lon: 101.62, alt: 40, tilt: 24, head: -20}; // Puchong at the stage's middle, clear of the tag
const WIDE_BOX: [number, number, number, number] = [101.17, 2.4, 102.07, 3.75];
const SAT_BOX: [number, number, number, number] = [101.42, 2.72, 101.82, 3.25];
const STAGE_RECT: [number, number, number, number] = [64, 490, 1016, 1100]; // top corners clear of the tag chip

const LOC: Locator = {
  ladder: [
    {name: 'MALAYSIA', at: 0.2},
    {name: 'SELANGOR', at: 0.6},
    {name: 'PETALING', at: 3.3},
    {name: 'PUCHONG', at: 4.3},
  ],
  ring: {pts: PETALING as [number, number][], from: 2.7, to: 4.8},
  box: {at: PUCHONG, km: 4, from: 4.2, to: 7.0, into: {at: 6.0, rect: STAGE_RECT}},
  anchors: [{name: 'KLCC', at: KLCC, from: 3.2, to: 6.4, dist: '18 KM DARI\nPUCHONG', origin: {at: PUCHONG, from: 4.3}}],
  until: 7.0,
};

export const ayam: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'SERBUAN DI PUCHONG, 30 OKT',
    big: [{w: '6.5 TAN', s: 'a'}, {w: 'AYAM DISITA'}],
    sub: 'Ayam dipercayai mati direnjat sebelum disembelih, kata MAIS',
    hero: {kind: 'image', src: 'radar/ayam/cover3d.png', w: 1080, top: 420},
  },
  dur: DUR,
  date: '30//OKT//2026',
  tag: 'TERKINI',
  headSize: 64,
  head: [
    [{w: 'Ayam dipercayai mati', s: 'a'}],
    [{w: 'direnjat sebelum disembelih,', s: 'b'}],
    [{w: 'premis Puchong diserbu', s: 'b'}],
  ],
  brief: '6.5 tan ayam disita, 12 lelaki warga asing ditahan. Restoran diminta henti guna ayamnya.',
  pill: 'Bernama',
  sources: ['bernama.com/bm (MAIS, 31 Okt)', 'thestar.com.my (polis, 30 Okt)', 'kosmo.com.my (30 Okt)'],
  barcode: ['PAKSI\\RADAR', '30.10.2026', 'PUCHONG'],
  // Sentinel-2 cloudless 2016, EOX, CC BY 4.0; Selangor masks rasterised from geoBoundaries ADM1 full detail (mys_adm1_full)
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_sel.png'},
    {tex: 'puchong_wide.jpg', box: WIDE_BOX, maskA: 'puchong_wide_sel.png'},
    {tex: 'puchong_sat.jpg', box: SAT_BOX, maskA: 'puchong_sel.png', show: 'puchong_sat'},
  ],
  // calm intro: still under the seal, one 2.5 s dive, still under the pin, then long drifts under every beat
  cam: [
    {t: 0, ...OPEN},
    {t: 2.8, ...OPEN},
    {t: 5.3, ...VIEW},
    {t: HALL[1], lat: 3.01, lon: 101.6, alt: 34, tilt: 30, head: -8},
    {t: STUN[1], lat: 3.04, lon: 101.64, alt: 30, tilt: 30, head: 8},
    {t: SUPPLY[0], lat: 3.02, lon: 101.62, alt: 44, tilt: 24, head: 0},
    {t: SUPPLY[0] + 2.6, ...SUPPLY_VIEW}, // pull up to the Klang Valley (2.6 s) as the supplied areas pin on
    {t: SUPPLY[1], ...SUPPLY_VIEW, lat: 3.04, alt: 198},
    {t: CARD_END, lat: 3.05, lon: 101.68, alt: 220, tilt: 4, head: -4},
    {t: DUR, lat: 3.06, lon: 101.67, alt: 240, tilt: 4, head: 0},
  ],
  fillAlt: [30, 3000],
  hl: (() => {
    const sel = (t: number) => 0.45 * span(t, 0.2, TAKE[0] + 0.4, 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4);
    return {'sel15_sel.png': sel, 'puchong_wide_sel.png': sel, 'puchong_sel.png': sel, puchong_sat: (t: number) => prog(t, 3.7, 4.5) * (1 - prog(t, SUPPLY[0] + 0.4, SUPPLY[0] + 1.8))};
  })(),
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [
    {lat: PUCHONG[0], lon: PUCHONG[1], from: 4.6, to: 6.8, label: 'Puchong', sub: 'PETALING', tone: 'amber', side: 'left', icon: emblem('Selangor').file},
    {lat: PUCHONG[0], lon: PUCHONG[1], from: SUPPLY[0] + 0.2, to: SUPPLY[1], label: 'Puchong', sub: 'GUDANG', tone: 'amber', side: 'right'},
    ...SUPPLIED.map((p, i) => ({lat: p.at[0], lon: p.at[1], from: SUPPLY[0] + 2.0 + i * 0.3, to: SUPPLY[1], label: p.label, tone: 'ink' as const, side: p.side})),
  ],
  locator: LOC,
  overlay: Overlay,
  hits: [ZAP_AT],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS VIA THE STAR, KOSMO (30 OKT), BERNAMA (31 OKT); MAIS VIA BERNAMA (31 OKT). FOTO VIA KOSMO. 3D DAN DAIL: ILUSTRASI', Body: AyamCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.0, sfx: 'whoosh', vol: 0.3},
    {at: 4.6, sfx: 'ping', vol: 0.32},
    {at: TAKE[0], sfx: 'whoosh', vol: 0.38},
    {at: PHOTO[0], sfx: 'scan', vol: 0.24},
    {at: SINCE_AT, sfx: 'type', vol: 0.25},
    {at: STUN[0], sfx: 'whoosh', vol: 0.32},
    {at: GAUGE_AT, sfx: 'blip', vol: 0.3},
    {at: NEEDLE[0], sfx: 'scan', vol: 0.22},
    {at: ZAP_AT, sfx: 'vibrate', vol: 0.5},
    {at: DIED_AT, sfx: 'type', vol: 0.25},
    {at: QUOTE[0], sfx: 'type', vol: 0.28},
    {at: SEIZED[0], sfx: 'whoosh', vol: 0.3},
    {at: COUNT[0], sfx: 'counter_roll', vol: 0.32},
    {at: COUNT[0] + 0.8, sfx: 'type', vol: 0.22},
    {at: SUPPLY[0], sfx: 'whoosh', vol: 0.3},
    ...SUPPLIED.map((_, i) => ({at: SUPPLY[0] + 2.0 + i * 0.3, sfx: 'blip', vol: 0.18})),
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarAyam = makeRadar(ayam);

/** Cover hero source: the line from above with the bath lit and the chiller crates amber, canvas only (cropped to radar/ayam/cover3d.png). */
export const AyamCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <AyamCanvas box={{top: 0, h: 1920}} pose={{pos: [-13, 11, 16], target: [0.5, 0.6, 0], fov: 40}} t={14} zap={1} lit={1} />
  </div>
);

