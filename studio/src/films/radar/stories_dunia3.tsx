import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, EmblemChip, MONO, PAPER} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Head, Rule, SEASIA, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {offsetKm} from './fxWeather';
import {emblem} from './emblems';
import FIRMS from './dunia/firms_idn.json';

// RADAR DUNIA v3 after the second "double check" (24 Okt 2026 ~19:50). v2 errors: the typhoon eye was drawn over Taiwan, but
// CWA put Champi's centre offshore (260 km SE of Yilan 23 Okt 11:00, 170 km ENE of Yilan 24 Okt 10:00, Focus Taiwan) -> the eye
// now tracks those two positions east of the island; the FIRMS count used a box that cut off southern Java, Nusa Tenggara and
// eastern Indonesia while saying "di Indonesia" -> whole country 64,893 (17 to 23 Okt UTC); satellite named correctly (NOAA-20,
// data NASA FIRMS); Taiwan toll exact (CEOC: 1 dead, 527 injured, Saturday morning); Fahmi quote verified (Bernama 23 Okt id 2624610).
// v2 notes follow. Facts: research/radar_dunia_facts.md.
// Fixed from v1: arcs with travelling pulses read as "something moved to Malaysia" (evacuees, smoke, aid) -> no arcs; each stop's
// Malaysia link is an amber chip with the Malaysia emblem. Indonesia's side added (BNPB: assessing foreign offers of help).
// Taiwan updated (Bernama 24 Okt 16:56: Champi killed 1 and injured 500+ in Taiwan; the 2 Malaysians, both 57, in hospitals in
// Taichung and Miaoli, one already discharged). Seals use the standard `seals` (emblems.json; Malaysia = crescent and star).
// Reading time fixed for the Indonesia link. Bolder: real NASA FIRMS detections (VIIRS NOAA-20, 17 to 23 Okt, 45,909 points inside
// Indonesia west of 120E, our count; research/geo/firms/) appear day by day; the long flights start and end higher so the globe
// turns instead of smearing. Ending (user): "Berita dunia dalam 1 minit, berkaitan Malaysia. Selesai."

const OPEN: [number, number] = [0, 3.0];
const TW: [number, number] = [3.0, 8.8];
const GULF: [number, number] = [10.0, 17.6];
const KAL: [number, number] = [19.0, 28.0];
const CARD = 28.2;
const CARD_END = 32.4;
const SIGN: [number, number] = [32.6, 34.8];
const DUR = 35.0;
const OIL: [number, number] = [13.4, GULF[1]];
const FIRE_DAYS: [number, number] = [20.4, 23.0];

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag
const MY = emblem('Malaysia').file;

const TAIWAN: LL = [23.7, 121.0];
// CWA centre positions (Focus Taiwan): 260 km SE of Yilan, 23 Okt 11:00; 170 km ENE of Yilan, 24 Okt 10:00
const EYE_23: LL = offsetKm(24.69, 121.73, 260, -45);
const EYE_24: LL = offsetKm(24.69, 121.73, 170, 22.5);
const TAICHUNG: LL = [24.15, 120.67];
const MIAOLI: LL = [24.56, 120.82];
const IRAN: LL = [32.4, 53.7];

const StopTag: React.FC<{n: number; name: string; k: number}> = ({n, name, k}) =>
  k > 0 ? (
    <div style={{...SLOT, opacity: k, display: 'flex', alignItems: 'baseline', gap: 14}}>
      <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 2}}>{n}/3</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: C.ink}}>{name}</div>
    </div>
  ) : null;

/** Bottom chip; `my` marks the Malaysia link (amber, with the Malaysia emblem). */
const Chip: React.FC<{k: number; big: string; sub: string; my?: boolean; icon?: string}> = ({k, big, sub, my, icon}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: 830, ...chipBox, borderColor: my ? AMBER : DIM, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
      {my || icon ? <EmblemChip src={my ? MY : icon!} size={70} k={k} /> : null}
      <div>
        {my ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: AMBER}}>KAITAN MALAYSIA</div> : null}
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: my ? AMBER : C.ink}}>{big}</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{sub}</div>
      </div>
    </div>
  ) : null;

/** Typhoon: four cloud bands spiralling into the eye over Taiwan, turning slowly. */
const Spiral: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0) return null;
  const spin = -t * 22;
  // the eye moves along the two CWA positions, offshore east of Taiwan
  const u = prog(t, TW[0] + 0.4, TW[1] - 1.0, CAMERA);
  const eye: LL = [EYE_23[0] + (EYE_24[0] - EYE_23[0]) * u, EYE_23[1] + (EYE_24[1] - EYE_23[1]) * u];
  const p23 = proj(...EYE_23);
  const p24 = proj(...EYE_24);
  const pe = proj(...eye);
  const arms = [0, 90, 180, 270].map((a0) =>
    Array.from({length: 40}, (_, i) => proj(...offsetKm(eye[0], eye[1], 40 + i * 11, a0 + spin + i * 9)))
      .map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(' '),
  );
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <defs>
        <filter id="cloudblur2" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      {arms.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#F2F1EC" strokeWidth={46} strokeLinecap="round" opacity={0.16} filter="url(#cloudblur2)" />
          <path d={d} fill="none" stroke="#F2F1EC" strokeWidth={5} strokeLinecap="round" opacity={0.45} strokeDasharray="30 18" strokeDashoffset={-t * 40} />
        </g>
      ))}
      <line x1={p23.x} y1={p23.y} x2={p24.x} y2={p24.y} stroke={AMBER} strokeWidth={3} strokeDasharray="8 8" />
      {[{p: p23, d: '23 OKT'}, {p: p24, d: '24 OKT'}].map(({p, d}) => (
        <g key={d}>
          <circle cx={p.x} cy={p.y} r={7} fill={AMBER} />
          {/* a date label gives way when the eye sits on its point (the eye label says it then) */}
          {Math.hypot(p.x - pe.x, p.y - pe.y) > 60 ? <text x={p.x - 14} y={p.y + 8} fill={C.ink} fontFamily={MONO} fontSize={22} textAnchor="end">{d}</text> : null}
        </g>
      ))}
      <circle cx={pe.x} cy={pe.y} r={16} fill="none" stroke={AMBER} strokeWidth={4} />
      <text x={pe.x - 22} y={pe.y + 38} fill={AMBER} fontFamily={MONO} fontSize={22} textAnchor="end">PUSAT TAUFAN</text>
    </svg>
  );
};

/** Pulse rings over Iran, no route implied. */
const Pulse: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0) return null;
  const c = proj(...IRAN);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {[0, 1, 2].map((i) => {
        const f = (t * 0.7 + i / 3) % 1;
        return <circle key={i} cx={c.x} cy={c.y} r={30 + f * 180} fill="none" stroke={AMBER} strokeWidth={4} opacity={0.8 * (1 - f)} />;
      })}
    </svg>
  );
};

/** NASA FIRMS detections inside Indonesia, 17 to 23 Okt, appearing day by day (cells of 0.12 deg, dot size by count). */
type Firms = {days: string[]; perDay: number[]; total: number; cells: [number, number, number, number][]};
const F = FIRMS as unknown as Firms;
const dayNow = (t: number) => Math.min(6, Math.floor(prog(t, FIRE_DAYS[0], FIRE_DAYS[1]) * 7));
const Fires: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0 || t < FIRE_DAYS[0]) return null;
  const d = dayNow(t);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {F.cells.map(([la, lo, n, first], i) => {
        if (first > d) return null;
        const p = proj(la, lo);
        if (!p.visible) return null;
        const fresh = first === d ? 1 : 0;
        return <circle key={i} cx={p.x} cy={p.y} r={1.6 + Math.sqrt(n) * 0.55} fill={AMBER} opacity={0.55 + 0.4 * fresh} />;
      })}
    </svg>
  );
};

/** Oil vs pump: the barrel price rises, the Malaysian pump stays at RM1.99, the subsidy fills the gap. */
const OilPanel: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OIL, 0.45, 0.35);
  if (k <= 0) return null;
  const rise = prog(t, OIL[0] + 0.3, OIL[0] + 1.6, CAMERA);
  const gap = prog(t, OIL[0] + 1.6, OIL[0] + 2.8, CAMERA);
  const show = prog(t, OIL[0] + 1.3, OIL[0] + 1.7, ARRIVE);
  const H = 300;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 520, height: 430, opacity: k, ...chipBox, padding: '18px 24px'}}>
      <div style={{position: 'absolute', left: 24, top: 18, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>HARGA DUNIA NAIK, HARGA PAM TETAP</div>
      <div style={{position: 'absolute', left: 40, bottom: 70, width: 150, height: H, border: `2px solid ${DIM}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: H * (0.45 + 0.55 * rise), background: C.ink, opacity: 0.85}} />
      </div>
      <div style={{position: 'absolute', left: 40, bottom: 22, width: 150, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: LBL}}>MINYAK MENTAH</div>
      <div style={{position: 'absolute', left: 200, top: 70, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink, opacity: show}}>USD120–130</div>
      <div style={{position: 'absolute', left: 200, top: 122, fontFamily: MONO, fontSize: 22, color: LBL, opacity: show}}>SETONG, KATA ANWAR</div>
      <div style={{position: 'absolute', right: 40, bottom: 70, width: 220, height: H * 0.45, border: `3px solid ${AMBER}`, background: 'rgba(255,176,0,0.12)'}} />
      <div style={{position: 'absolute', right: 40, bottom: 70 + H * 0.45 + 10, width: 220, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 52, color: AMBER}}>RM1.99</div>
      <div style={{position: 'absolute', right: 40, bottom: 18, width: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: MONO, fontSize: 22, color: LBL}}>
        <EmblemChip src={MY} size={40} k={1} />
        RON95, KEKAL
      </div>
      {gap > 0 ? <div style={{position: 'absolute', right: 40, bottom: 70 + H * 0.45 + 74, width: 220, height: (H * 0.55 - 74) * gap, background: `repeating-linear-gradient(45deg, ${AMBER} 0 10px, transparent 10px 20px)`, opacity: 0.8}} /> : null}
      <div style={{position: 'absolute', left: 200, top: 190, width: 300, opacity: gap, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: AMBER}}>Subsidi RM42–45 bilion setahun</div>
      <div style={{position: 'absolute', left: 200, top: 278, width: 300, opacity: gap, fontFamily: MONO, fontSize: 22, color: LBL}}>DITANGGUNG KERAJAAN</div>
    </div>
  );
};

/** Hotspot counter: rolls with the days (each day's total added as its dots appear). */
const FireCount: React.FC<{t: number; k: number}> = ({t, k}) => {
  if (k <= 0 || t < FIRE_DAYS[0]) return null;
  const d = dayNow(t);
  const n = F.perDay.slice(0, d + 1).reduce((a, b) => a + b, 0);
  const day = ['17', '18', '19', '20', '21', '22', '23'][d];
  return (
    <div style={{position: 'absolute', left: 64, top: 470, width: 560, opacity: k, ...chipBox, borderColor: AMBER}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('en-US')}</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.ink}}>{day} OKT</div>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, lineHeight: 1.2, color: C.ink, marginTop: 6}}>titik panas dikesan satelit di seluruh Indonesia</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 4}}>17 HINGGA 23 OKT, DATA NASA FIRMS, KIRAAN PAKSI</div>
    </div>
  );
};

/** Two sides of the help offer, each with its emblem. */
const HelpChip: React.FC<{k: number}> = ({k}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: 740, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, ...chipBox, borderColor: AMBER}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: AMBER}}>KAITAN MALAYSIA</div>
      {[
        {src: MY, who: 'Malaysia', txt: 'Belum terima jawapan penuh', sub: 'FAHMI, 23 OKT'},
        {src: emblem('Indonesia').file, who: 'Indonesia', txt: 'Masih nilai tawaran bantuan', sub: 'BNPB, 24 OKT'},
      ].map((r) => (
        <div key={r.who} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10}}>
          <EmblemChip src={r.src} size={58} k={k} />
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.1, color: C.ink}}>
              {r.who}: {r.txt}
            </div>
            <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 2}}>{r.sub}</div>
          </div>
        </div>
      ))}
    </div>
  ) : null;

/** Map-bound effects (move and blur with the camera). */
const Dunia2Overlay: React.FC<OverlayProps> = ({t, proj, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    <Spiral proj={proj} t={t} k={life(t, TW, 0.3, 0.35)} />
    <Pulse proj={proj} t={t} k={life(t, [GULF[0] + 1.6, OIL[0] + 0.3], 0.4, 0.3)} />
    <Fires proj={proj} t={t} k={life(t, KAL, 0.3, 0.35)} />
  </div>
);

/** Words, never blurred. */
const Dunia2Top: React.FC<OverlayProps> = ({t, cover}) => {
  const sign = life(t, SIGN, 0.4, 0.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <StopTag n={1} name="Taiwan" k={life(t, TW)} />
      <Chip k={life(t, [3.6, 6.6])} big="Taufan Champi: 1 maut, 527 cedera" sub="DI TAIWAN, SETAKAT SABTU PAGI" />
      <Chip k={life(t, [6.6, 10.0])} big="2 rakyat Malaysia cedera ringan" sub="SEORANG SUDAH KELUAR HOSPITAL" my />
      <StopTag n={2} name="Iran" k={life(t, GULF)} />
      <Chip k={life(t, [GULF[0] + 0.6, OIL[0]])} big="Trump beri amaran operasi tentera baharu" sub="KE ATAS IRAN JIKA ENGGAN BERUNDING" icon={emblem('Amerika Syarikat').file} />
      <OilPanel t={t} />
      <StopTag n={3} name="Indonesia" k={life(t, KAL)} />
      <FireCount t={t} k={life(t, [FIRE_DAYS[0], KAL[1]])} />
      <Chip k={life(t, [FIRE_DAYS[0] + 0.2, 23.6])} big="BNPB: 22,595 hektar masih dipadam" sub="SETAKAT 22 OKT, PALING BESAR KALIMANTAN TENGAH" />
      <HelpChip k={life(t, [23.6, KAL[1]])} />
      {sign > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 600, opacity: sign, transform: `translateY(${(1 - sign) * 20}px)`, ...chipBox, padding: '20px 24px'}}>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>BERITA DUNIA DALAM 1 MINIT</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: C.ink, marginTop: 8}}>Berkaitan Malaysia.</div>
          <div style={{position: 'relative', height: 110, marginTop: 10}}>
            <Stamp text="SELESAI" k={prog(t, SIGN[0] + 0.5, SIGN[0] + 0.95, STAMP)} size={64} rot={-6} style={{left: 190, top: 55}} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- card: the three links ----------
export const RECAP_ROWS: [string, string][] = [
  ['TAIWAN', '2 rakyat Malaysia cedera ringan.'],
  ['IRAN', 'Minyak naik, RON95 kekal RM1.99.'],
  ['INDONESIA', 'Tawaran bantuan belum dijawab penuh.'],
];
const RecapCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="KAITAN MALAYSIA" tag="24 OKT" t={t} frame={frame} />
    <Rule />
    {RECAP_ROWS.map(([who, body], i) => {
      const k = prog(t, 0.3 + i * 0.9, 0.65 + i * 0.9, ARRIVE);
      return (
        <div key={who} style={{position: 'absolute', left: 64, right: 64, top: 205 + i * 165, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
          <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.12, marginTop: 8}}>{body}</div>
        </div>
      );
    })}
  </div>
);

const WIDE = {lat: 12, lon: 100, alt: 14000, tilt: 0, head: 0};
export const dunia3: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'C',
    kicker: 'TAIWAN, IRAN, INDONESIA',
    big: [{w: '3 BERITA'}, {w: 'DUNIA', s: 'a'}],
    sub: 'Apa kaitan dengan Malaysia?',
    hero: {kind: 'map', pose: {lat: 10, lon: 108, alt: 12000, tilt: 0, head: 0}, hl: {'seasia_malaysia.png': 0.7, 'asia_malaysia.png': 0.7}},
  },
  dur: DUR,
  date: '24//OKT//2026',
  tag: 'DUNIA',
  headSize: 80,
  head: [
    [{w: '3 berita dunia,', s: 'b'}],
    [{w: 'apa kaitan', s: 'b'}],
    [{w: 'Malaysia?', s: 'a'}],
  ],
  brief: 'Taiwan, Iran dan Indonesia. Setiap satu ada kesan kepada rakyat Malaysia.',
  pill: 'Bernama, Focus Taiwan, NASA FIRMS',
  sources: ['focustaiwan.tw/society/202610240004', 'bernama.com/bm/news.php?id=2625039', 'bernama.com/bm/news.php?id=2625022', 'bernama.com/bm/news.php?id=2624610', 'firms.modaps.eosdis.nasa.gov'],
  barcode: ['PAKSI\\RADAR', '24.10.2026', 'DUNIA'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'}, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, ...WIDE},
    {t: 0.4, ...WIDE},
    // framed east of the island so the offshore eye track sits mid-frame, clear of the series tag
    {t: 3.0, lat: 23.9, lon: 122.9, alt: 3000, tilt: 18, head: 0},
    {t: 7.6, lat: 24.0, lon: 122.9, alt: 2900, tilt: 18, head: 0},
    // the long flights start and end higher, so the globe turns rather than smears
    {t: 10.0, lat: 32.6, lon: 54.5, alt: 3600, tilt: 14, head: 0},
    {t: 12.4, lat: 32.6, lon: 54.5, alt: 2800, tilt: 14, head: 0},
    {t: 16.6, lat: 32.6, lon: 54.5, alt: 3000, tilt: 14, head: 0},
    {t: 19.0, lat: -0.6, lon: 110.5, alt: 4600, tilt: 22, head: 0},
    {t: KAL[1], lat: -0.6, lon: 110.5, alt: 4300, tilt: 22, head: 0},
    {t: DUR, lat: -0.6, lon: 110.5, alt: 4400, tilt: 22, head: 0},
  ],
  fillAlt: [400, 14000],
  hl: {},
  seals: [
    // nudged north of the emblem registry's centre so the ring clears the bottom chip
    {place: 'Taiwan', from: 3.2, to: 5.0, size: 230, lat: 24.4, lon: 120.9},
    {place: 'Iran', from: 10.2, to: 11.8, size: 250, lat: 33.0, lon: 54.6},
    {place: 'Indonesia', from: 19.2, to: 20.6, size: 260},
  ],
  badges: [],
  pins: [
    {lat: (MIAOLI[0] + TAICHUNG[0]) / 2, lon: (MIAOLI[1] + TAICHUNG[1]) / 2, from: 6.2, to: 7.9, label: 'Taichung, Miaoli', sub: '2 RAKYAT MALAYSIA DIRAWAT', tone: 'amber', side: 'right'},
  ],
  overlay: Dunia2Overlay,
  top: Dunia2Top,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: BERNAMA (23 HINGGA 24 OKT), BNPB, NASA FIRMS', Body: RecapCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.35},
    {at: 3.2, sfx: 'decode', vol: 0.3},
    {at: 3.6, sfx: 'type', vol: 0.3},
    {at: 6.6, sfx: 'ping', vol: 0.35},
    {at: 7.6, sfx: 'whoosh', vol: 0.4},
    {at: 10.2, sfx: 'decode', vol: 0.3},
    {at: GULF[0] + 0.6, sfx: 'type', vol: 0.3},
    {at: OIL[0], sfx: 'type', vol: 0.3},
    {at: OIL[0] + 1.6, sfx: 'blip', vol: 0.35},
    {at: 16.6, sfx: 'whoosh', vol: 0.4},
    {at: 19.2, sfx: 'decode', vol: 0.3},
    {at: FIRE_DAYS[0], sfx: 'type', vol: 0.3},
    {at: 23.6, sfx: 'ping', vol: 0.35},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: SIGN[0] + 0.5, sfx: 'impact', vol: 0.5},
  ],
};

export const RadarDuniaV3 = makeRadar(dunia3);
