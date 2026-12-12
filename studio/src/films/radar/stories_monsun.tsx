import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {CamPose, Globe, Patch, projector} from './globe';
import {Stamp} from './fxBold';

// Facts: research/radar_monsun_facts.md. MetMalaysia DG Dr Mohd Hisham Mohd Anip, statement 23 Okt: the north-east monsoon
// starts Tue 27 Okt and runs to Mac 2027; 3 to 5 episodes of continuous heavy rain Nov 2026 to Jan 2027 (flood risk near rivers
// and low ground); drier Jan to Mac with a very strong El Nino (heatwave risk); advice: myCuaca, met.gov.my, 1-300-22-1638.
// Columns: MetMalaysia long-range outlook (updated 5 Okt 2026, Lampiran 2), expected monthly rainfall by district, midpoint of
// the range; every value shown is classed "Purata" (within 20% of the long-term average). Closing (user pick 23 Okt):
// 'Apa persediaan banjir yang patut dibuat sekarang?'. Look v2, cover layout A (columns hero, rendered as a Still).
// New device: real-data rain columns on the globe that morph from November to December, and wind streams off the sea.

const OPEN: [number, number] = [0, 4.6];
const COLS: [number, number] = [4.8, 11.6];
const DEC: [number, number] = [11.8, 17.8];
const CARD = 18.0;
const CARD_END = 25.2;
const ASK: [number, number] = [25.4, 29.0];
const DUR = 29.2;
const RISE: [number, number] = [COLS[0] + 0.3, COLS[0] + 2.2];
const NOV_LBL = COLS[0] + 2.4;
const NOTE = COLS[0] + 3.4;
const MORPH: [number, number] = [DEC[0] + 0.4, DEC[0] + 1.9];
const DEC_LBL = DEC[0] + 2.0;
const BAND_AT = 3.6; // seconds into the card

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};

// ---------- data: MetMalaysia outlook (5 Okt 2026), expected monthly rainfall, mm [low, high] ----------
type District = {name: string; at: [number, number]; nov: [number, number]; dec: [number, number]};
const D: District[] = [
  {name: 'Besut, Setiu', at: [5.6, 102.65], nov: [630, 950], dec: [590, 890]},
  {name: 'Kuala Terengganu', at: [5.3, 103.1], nov: [590, 890], dec: [460, 690]},
  {name: 'Hulu Terengganu', at: [5.05, 102.85], nov: [570, 850], dec: [610, 920]},
  {name: 'Dungun, Kemaman', at: [4.5, 103.3], nov: [490, 730], dec: [570, 860]},
  {name: 'Kota Bharu', at: [6.05, 102.25], nov: [550, 820], dec: [460, 690]},
  {name: 'Jeli, Kuala Krai', at: [5.45, 101.95], nov: [340, 510], dec: [450, 670]},
  {name: 'Gua Musang', at: [4.85, 101.95], nov: [220, 320], dec: [190, 290]},
  {name: 'Kuantan, Pekan', at: [3.75, 103.25], nov: [290, 430], dec: [520, 780]},
  {name: 'Rompin', at: [2.8, 103.45], nov: [310, 460], dec: [450, 670]},
  {name: 'Mersing', at: [2.45, 103.8], nov: [270, 400], dec: [470, 710]},
  {name: 'Temerloh', at: [3.45, 102.4], nov: [190, 290], dec: [170, 250]},
  {name: 'Kuala Lumpur', at: [3.14, 101.69], nov: [300, 450], dec: [240, 360]},
  {name: 'Ipoh', at: [4.6, 101.08], nov: [240, 370], dec: [200, 300]},
  {name: 'Pulau Pinang', at: [5.4, 100.3], nov: [190, 290], dec: [90, 130]},
  {name: 'Alor Setar', at: [6.12, 100.37], nov: [180, 260], dec: [70, 110]},
  {name: 'Melaka', at: [2.2, 102.25], nov: [190, 290], dec: [120, 190]},
  {name: 'Johor Bahru', at: [1.55, 103.6], nov: [210, 320], dec: [210, 310]},
];
const KM_PER_MM = 0.12; // column height on the globe
const mid = ([a, b]: [number, number]) => (a + b) / 2;
// labelled columns per month (by name), each with a fixed rail slot so labels never collide
const NOV_TAGS = ['Kota Bharu', 'Besut, Setiu'];
const DEC_TAGS = ['Kuantan, Pekan', 'Mersing'];
// label boxes (top-left px) chosen per month so they sit clear of the bars, the HUD and the series tag
const NOV_SLOTS = [{x: 64, y: 330}, {x: 700, y: 640}];
const DEC_SLOTS = [{x: 520, y: 580}, {x: 700, y: 700}];

/** Thin amber light bars standing on the map; `rise` grows them, `m` 0 = November, 1 = December. */
const Columns: React.FC<{proj: Proj; rise: number; m: number; tags: string[]; tagK: number}> = ({proj, rise, m, tags, tagK}) => {
  const bars = D.map((d, i) => {
    const mm = mid(d.nov) + (mid(d.dec) - mid(d.nov)) * m;
    const k = Math.max(0, Math.min(1, rise * 1.6 - i * 0.035));
    const b = proj(d.at[0], d.at[1], 0);
    const tp = proj(d.at[0], d.at[1], mm * KM_PER_MM * k);
    return {d, b, tp, mm, k};
  }).sort((p, q) => p.b.y - q.b.y); // far first
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="rainbar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={AMBER} stopOpacity={0.95} />
          <stop offset="1" stopColor={AMBER} stopOpacity={0.35} />
        </linearGradient>
      </defs>
      {bars.map(({d, b, tp, mm, k}) =>
        k > 0 && b.visible ? (
          <g key={d.name}>
            <ellipse cx={b.x} cy={b.y} rx={13} ry={5} fill={AMBER} opacity={0.5} />
            <line x1={b.x} y1={b.y} x2={tp.x} y2={tp.y} stroke="url(#rainbar)" strokeWidth={mm > 500 ? 16 : 11} strokeLinecap="round" />
            <circle cx={tp.x} cy={tp.y} r={5} fill="#FFF6DA" opacity={tags.includes(d.name) ? tagK : 0.6} />
          </g>
        ) : null,
      )}
    </svg>
  );
};

/** Rail labels for the tagged columns, with leader lines down to the column tips. */
const Tags: React.FC<{proj: Proj; m: number; tags: string[]; slots: {x: number; y: number}[]; k: number; month: 'nov' | 'dec'}> = ({proj, m, tags, slots, k, month}) => {
  if (k <= 0) return null;
  const items = tags
    .map((n) => D.find((d) => d.name === n)!)
    .map((d) => ({d, tip: proj(d.at[0], d.at[1], (mid(d.nov) + (mid(d.dec) - mid(d.nov)) * m) * KM_PER_MM)}));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {items.map(({d, tip}, i) => (
          <line key={d.name} x1={slots[i].x + 140} y1={slots[i].y + 40} x2={tip.x} y2={tip.y} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" />
        ))}
      </svg>
      {items.map(({d}, i) => {
        const [lo, hi] = d[month];
        return (
          <div key={d.name} style={{position: 'absolute', left: slots[i].x, top: slots[i].y, width: 280, ...chipBox, padding: '8px 14px', borderColor: AMBER}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1, color: AMBER}}>{`${lo}–${hi} mm`}</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 6}}>{d.name.toUpperCase()}</div>
          </div>
        );
      })}
    </div>
  );
};

/** North-east wind off the South China Sea: dashed streams that flow onto the east coast. */
const WIND: [number, number][][] = [
  [[8.6, 106.6], [7.4, 104.8], [6.2, 103.0]],
  [[7.8, 107.4], [6.4, 105.4], [5.2, 103.6]],
  [[7.0, 108.0], [5.6, 106.0], [4.1, 103.9]],
  [[6.0, 108.4], [4.6, 106.4], [3.0, 104.3]],
];
const Wind: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {WIND.map((w, i) => {
        const pts = w.map(([la, lo]) => proj(la, lo));
        const d = `M${pts[0].x},${pts[0].y} Q${pts[1].x},${pts[1].y} ${pts[2].x},${pts[2].y}`;
        const end = pts[2];
        const prev = pts[1];
        const a = (Math.atan2(end.y - prev.y, end.x - prev.x) * 180) / Math.PI;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={C.ink} strokeWidth={3} strokeDasharray="18 22" strokeDashoffset={-t * 60 - i * 9} opacity={0.75} />
            <path d="M0,0 L-18,-9 L-18,9 Z" fill={C.ink} opacity={0.85} transform={`translate(${end.x},${end.y}) rotate(${a})`} />
          </g>
        );
      })}
    </svg>
  );
};

const MonsunOverlay: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const open = life(t, OPEN, 0.3, 0.4);
  const cols = Math.max(life(t, COLS, 0.3, 0), life(t, [DEC[0], DEC[1]], 0, 0.35));
  const rise = prog(t, RISE[0], RISE[1], CAMERA);
  const m = prog(t, MORPH[0], MORPH[1], CAMERA);
  const novTag = life(t, [NOV_LBL, DEC[0] + 0.3]);
  const decTag = life(t, [DEC_LBL, DEC[1]]);
  const month = t < DEC[0] + 0.4 ? 'NOVEMBER' : 'DISEMBER';
  const head = life(t, [COLS[0] + 0.4, DEC[1]]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <Wind proj={proj} t={t} k={Math.max(open, 0.5 * cols)} />
      {open > 0 ? (
        <div style={{position: 'absolute', left: 560, top: 700, opacity: open}}>
          <Stamp text="MULA 27 OKT" k={prog(t, 3.0, 3.45, STAMP)} size={44} rot={-6} />
        </div>
      ) : null}
      {cols > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: cols}}>
          <Columns proj={proj} rise={rise} m={m} tags={m < 0.5 ? NOV_TAGS : DEC_TAGS} tagK={Math.max(novTag, decTag)} />
          <Tags proj={proj} m={m} tags={NOV_TAGS} slots={NOV_SLOTS} k={novTag} month="nov" />
          <Tags proj={proj} m={m} tags={DEC_TAGS} slots={DEC_SLOTS} k={decTag} month="dec" />
          <div style={{position: 'absolute', left: 64, right: 64, bottom: 1920 - 952, ...chipBox, opacity: head}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1, color: AMBER}}>{month}</div>
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>JANGKAAN JUMLAH HUJAN</div>
            </div>
            <div style={{position: 'relative', height: 40, marginTop: 10}}>
              <div style={{position: 'absolute', inset: 0, fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: C.ink, opacity: life(t, [NOTE, DEC[0] + 0.2])}}>Semua dalam julat biasa musim ini, kata MetMalaysia.</div>
              <div style={{position: 'absolute', inset: 0, fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: C.ink, opacity: life(t, [DEC_LBL + 0.6, DEC[1]])}}>Hujan di Kuantan dan Mersing pula naik.</div>
            </div>
          </div>
        </div>
      ) : null}
      <Ask t={t} />
    </div>
  );
};

// ---------- the ask (user pick 23 Okt) ----------
export const ASK_TEXT = {premise: 'METMALAYSIA: 3 HINGGA 5 EPISOD HUJAN LEBAT, NOV HINGGA JAN', q: 'Apa persediaan banjir yang patut dibuat sekarang?'};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>{ASK_TEXT.q}</div>
    </div>
  );
};

// ---------- card: the season in two phases ----------
export const PHASE_ROWS: [string, string][] = [
  ['NOV HINGGA JAN', 'Fasa hujan lebat. Risiko banjir dekat sungai.'],
  ['JAN HINGGA MAC', 'Lebih kering. Risiko gelombang haba, El Niño.'],
];
const PhaseCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="MONSUN 2026/27" tag="METMALAYSIA" t={t} frame={frame} />
      <Rule />
      {PHASE_ROWS.map(([who, body], i) => row(215 + i * 175, 0.4 + i * 1.2, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="SEMAK AMARAN" small="App myCuaca, met.gov.my, talian 1-300-22-1638." />
    </div>
  );
};

// November frames the north-east coast, December pans south with the rain (Kuantan, Mersing); both keep the column tips
// below the HUD and left of the series tag
const VIEW = {lat: 6.2, lon: 103.1, alt: 1700, tilt: 35, head: 0};
const VIEW_DEC = {lat: 4.3, lon: 103.6, alt: 1700, tilt: 35, head: 0};
const PATCHES: Patch[] = [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}];
const FILL: [number, number] = [200, 4000];
export const monsun: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Cuaca'},
  coverCard: {
    layout: 'A',
    kicker: 'METMALAYSIA, MONSUN TIMUR LAUT',
    big: [{w: 'MULA'}, {w: 'SELASA', s: 'a'}],
    sub: 'Hujan lebat 3 hingga 5 episod, November hingga Januari',
    hero: {kind: 'image', src: 'radar/monsun_cover.png', w: 1080, top: 120},
  },
  dur: DUR,
  date: '24//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Monsun Timur Laut', s: 'b'}],
    [{w: 'mula Selasa, 27 Okt', s: 'a'}],
  ],
  brief: '3 hingga 5 episod hujan lebat dijangka, November hingga Januari.',
  pill: 'MetMalaysia',
  sources: [
    'mediaselangor.com/ms/2026/10/402861',
    'bharian.com.my/berita/nasional/2026/10/1682539',
    'met.gov.my/data/climate/tinjauancuacajangkapanjang.pdf',
  ],
  barcode: ['PAKSI\\RADAR', '24.10.2026', 'MALAYSIA'],
  patches: PATCHES,
  cam: [
    {t: 0, lat: 4.6, lon: 104.6, alt: 3800, tilt: 6, head: 0},
    {t: 0.4, lat: 4.6, lon: 104.6, alt: 3800, tilt: 6, head: 0},
    {t: 3.0, lat: 4.2, lon: 103.6, alt: 2600, tilt: 12, head: 0},
    {t: COLS[0] + 2.4, ...VIEW},
    {t: MORPH[0], ...VIEW},
    {t: MORPH[0] + 2.4, ...VIEW_DEC},
    {t: DUR, ...VIEW_DEC, alt: 1800},
  ],
  fillAlt: FILL,
  hl: {'seasia_malaysia.png': (t) => 0.35 * ramp(t, 0.4, 1.2)},
  badges: [],
  pins: [],
  overlay: MonsunOverlay,
  hits: [3.0],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KENYATAAN KP METMALAYSIA 23 OKT; TINJAUAN CUACA JANGKA PANJANG (5 OKT)', Body: PhaseCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.0, sfx: 'impact', vol: 0.5},
    {at: COLS[0], sfx: 'whoosh', vol: 0.35},
    {at: RISE[0], sfx: 'decode', vol: 0.3},
    {at: NOV_LBL, sfx: 'blip', vol: 0.35},
    {at: NOTE, sfx: 'type', vol: 0.3},
    {at: MORPH[0], sfx: 'whoosh', vol: 0.3},
    {at: DEC_LBL, sfx: 'blip', vol: 0.35},
    {at: DEC_LBL + 0.6, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarMonsun = makeRadar(monsun);

/** Cover hero: the November columns on the globe, no UI, rendered as a Still. */
const COVER_POSE: CamPose = {lat: 6.0, lon: 102.9, alt: 1500, tilt: 38, head: 0};
export const MonsunCoverStill: React.FC = () => {
  const proj = projector(COVER_POSE);
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg}}>
      <Globe patches={PATCHES} pose={COVER_POSE} hl={{'seasia_malaysia.png': 0.3}} fillAlt={FILL} />
      <Wind proj={proj} t={0.6} k={0.6} />
      <Columns proj={proj} rise={1} m={0} tags={NOV_TAGS} tagK={1} />
    </div>
  );
};
