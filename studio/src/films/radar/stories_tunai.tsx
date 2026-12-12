import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {ITEMS, T0, TunaiCanvas, carX, tunaiPose, tunaiProj} from './tunai/Tunai3D';

// Facts: research/radar_tunai_bsi_facts.md (28 Okt 2026). AKPS deputy DG (operations) Datuk Mohd Nasaruddin M. Nasir at AKPS BSI
// on 28 Okt (Bernama, Kosmo, AsiaOne): a Malaysian couple (41 and 42, business people from Johor) stopped at about 11.40 am on
// Tuesday 27 Okt at the CIQ Bangunan Sultan Iskandar car inspection zone heading to Woodlands, in a white Toyota Alphard; the
// driver behaved suspiciously and was told to open the storage and passenger seats; RM1,971,697 and SGD300,000 (total
// RM2,927,138.20) in three boxes, a paper bag and a black backpack in the rear passenger area; they said they were going on
// holiday, the real purpose is under investigation; cash and car seized and handed to JKDM, remand sought, Reg 55(1)(b) Customs
// Regulations 2019. Rules: BNM (AMLA s.28B) cash over USD10,000 to be declared to Customs, up to RM3 juta or 5 years or both;
// SPF/ICA (5 Okt 2026) over S$20,000 declared via MyICA within 72 h, up to S$50,000 or 3 years or both. Look v2, cover A (the
// post before was B). Hero device: split-flap, the declaration level against what was carried. Hero SFX: splitflap.
// v2 (2x double check 28 Okt): headline 'disyaki cuba bawa'; 'ditahan kira-kira 11.40'; AMLA penalty (old BNM 2016 statement)
// dropped for AKPS's own line, Customs Act 1967 (The Star); threshold as AKPS said it ('USD10,000 atau lebih'); 'paras wajib
// isytihar', not 'had' (carrying cash is fine if declared); no-record line added (Malay Mail); MyICA '72 jam sebelum
// menyeberang'; premise no longer answers the question; Alphard white, front three-quarter arrival; sharp map hold.
// Where the cash sat: Bernama 'ruang penumpang belakang', The Star 'front passenger area' (3D follows Bernama, ILUSTRASI).

// Calm intro (intro 'calm', user 28 Okt): Johor seal 0.15 to 2.75 s over a still map, one 2.05 s zoom, pins held sharp, take at T0.
const SEAL: [number, number] = [0.15, 2.75];
const ZOOM: [number, number] = [2.75, 4.8];
const PINS_AT = 4.4;
const TAKE: [number, number] = [T0, T0 + 9.6];
const DOOR: [number, number] = [T0 + 3.0, T0 + 4.0];
const LIT_AT = T0 + 4.2;
const WHO_AT = T0 + 5.4;
const FLAP: [number, number] = [16.2, 22.0];
const PHOTO = 22.2; // Kosmo photo of AKPS holding up their own photos of the cash and the Alphard (real artifact)
const CARD = 24.4;
const CARD_END = 31.8;
const ASK: [number, number] = [32.0, 35.8];
const DUR = 36.0;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

/** A label in the free slot above the 3D (left of the series tag), with a thin leader line down to the thing it names. */
const SLOT_TOP = 400;
const Tag: React.FC<{to: {x: number; y: number}; w: number; k: number; big: string; small?: string; amber?: boolean}> = ({to, w, k, big, small, amber}) => {
  if (k <= 0) return null;
  const col = amber ? AMBER : '#A9A8A2';
  const from = {x: 64 + 60, y: SLOT_TOP + (small ? 100 : 64)};
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={col} strokeWidth={2.5} strokeDasharray={`${Math.hypot(to.x - from.x, to.y - from.y) * k} 2000`} />
        <circle cx={to.x} cy={to.y} r={7} fill={col} opacity={k} />
      </svg>
      <div style={{position: 'absolute', left: 64, top: SLOT_TOP, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: '8px 14px', borderColor: amber ? AMBER : DIM}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: amber ? AMBER : C.ink}}>{big}</div>
        {small ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>{small}</div> : null}
      </div>
    </>
  );
};

// ---------- 3.0 to 13.2 s: one 3D take, the Alphard rolls in, the door opens, the cash ----------
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TAKE, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = tunaiPose(t);
  const P = tunaiProj(pose);
  const c = (a: number, b = TAKE[1]) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const door = prog(t, DOOR[0], DOOR[1], ARRIVE);
  const x = carX(t);
  const who = c(WHO_AT);
  const [bx, by, bz] = ITEMS[0].at;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.86} />
      <TunaiCanvas pose={pose} t={t} door={door} lit={t >= LIT_AT ? 1 : 0} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      <Tag to={P([x + 1.0, 1.95, 0.9] as V3)} w={540} k={c(T0 + 0.6, DOOR[0])} big="Toyota Alphard putih" small="ZON PEMERIKSAAN, ARAH WOODLANDS" />
      <Tag to={P([x - 0.1, 1.5, 0.95] as V3)} w={560} k={c(DOOR[0], LIT_AT + 0.2)} big="Pemandu nampak mencurigakan" small="PEGAWAI ARAH BUKA TEMPAT DUDUK" />
      <Tag to={P([x + bx, by + 0.64, bz + 0.2] as V3)} w={560} k={c(LIT_AT + 0.2)} big="3 kotak, beg kertas, beg galas" small="SEMUA BERISI WANG TUNAI" amber />
      {who > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 760, ...chipBox, padding: '12px 22px', opacity: who, transform: `translateY(${(1 - who) * 12}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink}}>Suami isteri, 41 dan 42 tahun</div>
          {t >= WHO_AT + 1.0 ? <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: C.ink, marginTop: 6, opacity: c(WHO_AT + 1.0)}}>Kata mereka: nak bercuti ke Singapura.</div> : null}
          {t >= WHO_AT + 1.8 ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4, opacity: c(WHO_AT + 1.8)}}>SEMAKAN AWAL AKPS: TIADA REKOD SALAH LAKU</div> : null}
        </div>
      ) : null}
    </div>
  );
};

// ---------- 13.4 to 19.6 s: the board, the limit against what was carried ----------
const GLYPHS = 'ABCDEFGHJKLMNOPRSTUVWXYZ0123456789';
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const CW = 33;
const CH = 60;
const Flap: React.FC<{ch: string; lockAt: number; t: number; frame: number; seed: number; accent: boolean}> = ({ch, lockAt, t, frame, seed, accent}) => {
  const flipping = t < lockAt;
  const shown = t < lockAt - 0.55 ? ' ' : flipping ? GLYPHS[Math.floor(rnd(seed, Math.floor(frame / 3)) * GLYPHS.length)] : ch;
  return (
    <div style={{position: 'relative', width: CW, height: CH, background: '#161615', borderRadius: 3, overflow: 'hidden', boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 37, color: accent ? AMBER : '#F2F1EC'}}>{shown}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: CH / 2 - 1, height: 2, background: '#050505'}} />
    </div>
  );
};
const Field: React.FC<{s: string; n: number; start: number; t: number; frame: number; seed: number; accent: boolean; right?: boolean}> = ({s, n, start, t, frame, seed, accent, right}) => (
  <div style={{display: 'flex', gap: 2}}>
    {(right ? s.padStart(n) : s.padEnd(n)).slice(0, n).split('').map((c, i) => <Flap key={i} ch={c} lockAt={start + i * 0.05 + rnd(i, seed) * 0.15} t={t} frame={frame} seed={seed * 31 + i} accent={accent} />)}
  </div>
);
export const BOARD_ROWS: {label: string; value: string; accent: boolean}[] = [
  {label: 'WAJIB ISYTIHAR', value: 'RM40,800', accent: false},
  {label: 'DIBAWA', value: 'RM2,927,138', accent: true},
];
const FlapBeat: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, FLAP, 0.4, 0.35);
  if (k <= 0) return null;
  const bt = t - FLAP[0];
  const c = (a: number) => prog(t, FLAP[0] + a, FLAP[0] + a + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, maxWidth: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>CIQ BSI, 27 OKT</div>
      <div style={{position: 'absolute', left: 64, top: 432, maxWidth: 560, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.08, color: C.ink}}>Wang tunai dalam Alphard itu</div>
      <div style={{position: 'absolute', left: 64, top: 590, width: 952, background: '#0B0B0A', padding: '16px 18px 18px', boxSizing: 'border-box', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.35)'}}>
        {BOARD_ROWS.map((r, i) => {
          const at = 0.5 + i * 0.9;
          return (
            <div key={r.label} style={{display: 'flex', justifyContent: 'space-between', marginTop: i ? 12 : 0}}>
              <Field s={r.label} n={14} start={at} t={bt} frame={frame} seed={i * 2 + 5} accent={false} />
              <Field s={r.value} n={11} start={at + 0.2} t={bt} frame={frame} seed={i * 2 + 6} accent={r.accent} right />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 768, fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: LBL, opacity: c(2.8)}}>DIBAWA: RM1,971,697 DAN SGD300,000</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 808, ...chipBox, padding: '10px 20px', borderColor: AMBER, opacity: c(3.6), transform: `translateY(${(1 - c(3.6)) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: AMBER}}>Hampir 72 kali paras wajib isytihar</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>KIRAAN PAKSI. WAJIB JIKA USD10,000 ATAU LEBIH, KATA AKPS</div>
      </div>
    </div>
  );
};

// ---------- the ask (user pick, 28 Okt) ----------
export const ASK_TEXT = {premise: 'AKPS: TUJUAN SEBENAR WANG MASIH DISIASAT', lines: ['Siapa patut semak dari', 'mana wang ini datang?']};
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

const TunaiOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Take t={p.t} />
    <FlapBeat t={p.t} frame={p.frame} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the rule on each side of the Causeway ----------
export const CARD_ROWS: [string, string][] = [
  ['KELUAR MALAYSIA', 'USD10,000 atau lebih (kira-kira RM40,800): isytihar kepada Kastam.'],
  ['MASUK SINGAPURA', 'Lebih SGD20,000: isytihar dalam MyICA, dalam 72 jam sebelum menyeberang.'],
  ['TAK ISYTIHAR', 'Boleh disiasat dan didakwa di bawah Akta Kastam 1967, kata AKPS.'],
];
const TunaiCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="NAK BAWA TUNAI?" tag="PERATURAN" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(215 + i * 255, 0.4 + i * 1.9, tag, body))}
    </div>
  );
};

const BSI: LL = [1.4626, 103.7645];
const WOODLANDS: LL = [1.4457, 103.769];
const OPEN_VIEW = {lat: 1.50, lon: 103.74, alt: 55, tilt: 10, head: 0}; // JB, the Causeway and Singapore's north shore, held still under the seal
const VIEW = {lat: 1.462, lon: 103.763, alt: 25, tilt: 22, head: 0}; // pins sit mid-frame, clear of the date and the series tag
export const tunai: Story = {
  motion: 'grammar',
  look: 'v2',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Johor'},
  coverCard: {
    layout: 'A',
    kicker: 'CIQ BSI, JOHOR BAHRU, 27 OKT',
    big: [{w: 'RM2.9 JUTA', s: 'a'}, {w: 'TUNAI'}],
    sub: 'dalam Alphard menuju Singapura, tidak diisytihar',
    hero: {kind: 'image', src: 'radar/tunai/cover3d.png', w: 1080, top: 520},
  },
  dur: DUR,
  date: '28//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Pasangan ditahan di BSI,', s: 'b'}],
    [{w: 'disyaki cuba bawa tunai', s: 'b'}],
    [{w: 'RM2.9 juta', s: 'a'}, {w: 'ke Singapura', s: 'b'}],
  ],
  brief: 'Wang dalam Alphard tidak diisytihar. Ditahan Selasa, 27 Okt, kira-kira 11.40 pagi.',
  pill: 'Bernama, Kosmo',
  sources: [
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2626742',
    'thestar.com.my/news/nation/2026/10/28/akps-nabs-couple-with-nearly-rm3mil-in-undeclared-cash',
    'police.gov.sg/Media-Hub/News/2026/10/20261005_multi_agency_enforcement_operations_at_various_checkpoints',
  ],
  barcode: ['PAKSI\\RADAR', '28.10.2026', 'CIQ BSI'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18},
    {tex: 'jb_sat.jpg', box: [103.35, 1.15, 104.15, 1.75]}, // sharp at the intro zooms (Sentinel-2 cloudless, EOX, CC BY 4.0)
  ],
  // The map keeps moving under every beat (feedback-moving-background): a slow glide in so the pins stay sharp, then drifts.
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: ZOOM[0], ...OPEN_VIEW}, // still under the seal
    {t: ZOOM[1], ...VIEW}, // one gentle zoom, 2.2x
    {t: T0, ...VIEW}, // still while the pins read
    {t: TAKE[1], lat: 1.45, lon: 103.75, alt: 14, tilt: 30, head: -8},
    {t: FLAP[1], lat: 1.47, lon: 103.78, alt: 20, tilt: 26, head: 8},
    {t: CARD_END, lat: 1.46, lon: 103.76, alt: 30, tilt: 16, head: -4},
    {t: DUR, lat: 1.48, lon: 103.74, alt: 40, tilt: 12, head: 0},
  ],
  fillAlt: [10, 3000],
  hl: {},
  seals: [{place: 'Johor', from: SEAL[0], to: SEAL[1], style: 'fill'}],
  badges: [],
  pins: [
    {lat: BSI[0], lon: BSI[1], from: PINS_AT, to: T0 + 0.1, label: 'CIQ BSI', sub: 'JOHOR BAHRU', tone: 'amber', side: 'left', icon: emblem('Johor').file},
    {lat: WOODLANDS[0], lon: WOODLANDS[1], from: PINS_AT, to: T0 + 0.1, label: 'Woodlands', sub: 'SINGAPURA', tone: 'ink', side: 'right', icon: emblem('Singapura').file},
  ],
  overlay: TunaiOverlay,
  hits: [],
  photo: {from: PHOTO, to: CARD, src: 'akps_bsi_wang_28okt.jpg', tag: 'AKPS TUNJUK GAMBAR WANG DAN ALPHARD, 28 OKT', credit: 'FOTO: RAJA JAAFAR ALI, KOSMO!', h: 820},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: AKPS DI SIDANG MEDIA 28 OKT VIA BERNAMA, KOSMO DAN THE STAR; SPF DAN ICA (5 OKT). FOTO: KOSMO! 3D: ILUSTRASI', Body: TunaiCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: PINS_AT, sfx: 'ping', vol: 0.32},
    {at: PINS_AT + 0.3, sfx: 'ping', vol: 0.22},
    {at: TAKE[0], sfx: 'passby', vol: 0.4},
    {at: T0 + 2.4, sfx: 'airbrake', vol: 0.3},
    {at: DOOR[0], sfx: 'whoosh', vol: 0.26},
    {at: LIT_AT, sfx: 'decode', vol: 0.3},
    {at: WHO_AT, sfx: 'type', vol: 0.24},
    {at: FLAP[0], sfx: 'whoosh', vol: 0.32},
    {at: FLAP[0] + 0.5, sfx: 'splitflap', vol: 0.5},
    {at: FLAP[0] + 1.4, sfx: 'splitflap', vol: 0.5},
    {at: FLAP[0] + 3.6, sfx: 'stamp', vol: 0.4},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: CARD + 4.2, sfx: 'stamp', vol: 0.35},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarTunaiBsi = makeRadar(tunai);

/** Cover hero source: the Alphard stopped with its door open and the cash lit, canvas only (cropped to radar/tunai/cover3d.png). */
export const TunaiCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <TunaiCanvas pose={{pos: [-1.2, 3.4, 6.6], target: [-0.2, 0.7, 0], fov: 42}} t={8} door={1} lit={1} />
  </div>
);
