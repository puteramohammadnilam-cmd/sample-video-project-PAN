import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Arc3D, LL, Stamp} from './fxBold';

// Facts: research/radar_sarawak_bubar_facts.md (23 Okt 2026, claim table). Abang Johari, special press conference 23 Okt: DUN
// Sarawak dissolved effective Monday 26 Okt with the Yang di-Pertua Negeri's consent (Art. 21(2)); polls within 60 days (Art.
// 21(4)); SPR waiting for the official notice, then a special meeting sets the dates. 82 seats now; the 17 extra seats (99) "may
// not be ready" for this PRN (SPR via the deputy minister in the DUN, Bernama 14 Okt). Melaka: nomination 31 Okt, polling 14 Nov.
// No domestic postal vote for Sarawak voters in the peninsula: SPR is still studying it, due 2027 (Kulasegaran, Dewan Rakyat
// 14 Jul). 200,000+ is MP Kelvin Yii's estimate (27 Mac), labelled as such. Day 60 = 25 Dis is our arithmetic, shown as
// "hari ke-60", not as an SPR date. Closing (user pick 23 Okt): 'Bila patut undi pos dalam negara dibuka?'.
// Look v2, cover layout B (map hero). New device: a real three-month calendar that sweeps the 60 days, Melaka dates ringed.

const OPEN: [number, number] = [0, 4.8];
const CAL: [number, number] = [5.0, 12.6];
const FLY: [number, number] = [12.8, 20.2];
const CARD = 20.4;
const CARD_END = 27.0;
const ASK: [number, number] = [27.2, 30.8];
const DUR = 31.0;
// calendar beats (absolute seconds)
const CAL_IN = CAL[0] + 0.1;
const DAY0 = CAL[0] + 0.9; // 26 Okt slams
const SWEEP: [number, number] = [CAL[0] + 1.5, CAL[0] + 4.9];
const MELAKA_AT = SWEEP[0] + ((19 - 1) / 59) * (SWEEP[1] - SWEEP[0]); // when the sweep reaches 14 Nov (day 19)
const DAY60 = SWEEP[1] + 0.1;
const SPR_AT = CAL[0] + 4.6;
// flight beats
const ARC_IN = FLY[0] + 2.0;
const CHIP1 = FLY[0] + 2.2;
const CHIP2 = FLY[0] + 4.2;
const BAND_AT = 2.6; // seconds into the card
const KL_OFF = ARC_IN + 1.6; // KL label fades, plane departs

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{o?: number}> = ({o = 0.9}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${o})`}} />;

const KUCHING: LL = [1.5639, 110.346]; // Bangunan DUN Sarawak, Petra Jaya
const KL: LL = [3.139, 101.687];

// ---------- 0 to 4.8 s: the dissolution stamp over Sarawak (fixed screen spot: the camera is still settling) ----------
const Opening: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 560, top: 640, opacity: k}}>
      <Stamp text="BUBAR 26 OKT" k={prog(t, 3.2, 3.65, STAMP)} size={46} rot={-7} />
    </div>
  );
};

// ---------- 5 to 12.6 s: the 60 days on a real calendar ----------
type Cell = {m: number; d: number; n: number}; // month index (9 = Okt), day, days after dissolution (0 = 26 Okt)
const MONTHS = [
  {m: 9, name: 'OKTOBER', days: 31},
  {m: 10, name: 'NOVEMBER', days: 30},
  {m: 11, name: 'DISEMBER', days: 31},
];
const DAY_MS = 86400000;
const BUBAR_MS = Date.UTC(2026, 9, 26);
const cellsOf = (m: number, days: number): Cell[] => Array.from({length: days}, (_, i) => ({m, d: i + 1, n: Math.round((Date.UTC(2026, m, i + 1) - BUBAR_MS) / DAY_MS)}));
const mondayOffset = (m: number) => (new Date(Date.UTC(2026, m, 1)).getUTCDay() + 6) % 7;
const WEEK = ['I', 'S', 'R', 'K', 'J', 'S', 'A'];
const CELL = 40;
const MONTH_W = CELL * 7;
const MONTH_GAP = 41;
const CAL_X = 64 + (952 - (MONTH_W * 3 + MONTH_GAP * 2)) / 2;
const CAL_Y = 676; // first row of day cells (the series tag owns the top right down to y ~560)
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag
const MELAKA_DAYS = [
  {m: 9, d: 31},
  {m: 10, d: 14},
];
const fillAt = (n: number) => SWEEP[0] + ((n - 1) / 59) * (SWEEP[1] - SWEEP[0]);

const DayCell: React.FC<{c: Cell; x: number; y: number; t: number}> = ({c, x, y, t}) => {
  const inWin = c.n >= 1 && c.n <= 60;
  const f = c.n === 0 ? prog(t, DAY0, DAY0 + 0.35, STAMP) : inWin ? prog(t, fillAt(c.n), fillAt(c.n) + 0.25, ARRIVE) : 0;
  const melaka = MELAKA_DAYS.some((md) => md.m === c.m && md.d === c.d);
  const mk = melaka ? prog(t, fillAt(c.n) + 0.1, fillAt(c.n) + 0.5, ARRIVE) : 0;
  const last = c.n === 60 ? prog(t, DAY60, DAY60 + 0.4, STAMP) : 0;
  const solid = c.n === 0;
  const bg = solid ? `rgba(255,176,0,${f})` : `rgba(255,176,0,${0.2 * f})`;
  const fg = solid && f > 0.5 ? C.bg : inWin && f > 0.5 ? C.ink : c.n < 0 || c.n > 60 ? DIM : '#6E6D68';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CELL - 4, height: CELL - 4, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, color: fg, transform: `scale(${solid ? 1 + 0.25 * (1 - f) * (f > 0 ? 1 : 0) : 1})`}}>
      {c.d}
      {mk > 0 ? <div style={{position: 'absolute', inset: -5, border: `3px solid ${C.ink}`, borderRadius: '50%', opacity: mk, transform: `scale(${1.4 - 0.4 * mk})`}} /> : null}
      {last > 0 ? <div style={{position: 'absolute', inset: -6, border: `4px solid ${AMBER}`, opacity: last, transform: `scale(${1.6 - 0.6 * last})`}} /> : null}
    </div>
  );
};

const Calendar: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CAL);
  if (k <= 0) return null;
  const inK = prog(t, CAL_IN, CAL_IN + 0.5, ARRIVE);
  const mel = prog(t, MELAKA_AT + 0.2, MELAKA_AT + 0.6, ARRIVE);
  const head = inK * (1 - prog(t, SPR_AT - 0.35, SPR_AT - 0.05, LEAVE));
  const spr = prog(t, SPR_AT, SPR_AT + 0.4, ARRIVE);
  const cellXY = (mi: number, c: Cell) => {
    const slot = mondayOffset(c.m) + c.d - 1;
    return {x: CAL_X + mi * (MONTH_W + MONTH_GAP) + (slot % 7) * CELL, y: CAL_Y + Math.floor(slot / 7) * CELL};
  };
  const last = cellXY(2, {m: 11, d: 25, n: 60});
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{...SLOT, opacity: head}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>PRN MESTI DIADAKAN DALAM</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1, color: AMBER, marginTop: 10}}>60 HARI</div>
      </div>
      {MONTHS.map((mo, mi) => (
        <div key={mo.name} style={{opacity: inK, transform: `translateY(${(1 - inK) * 16}px)`}}>
          <div style={{position: 'absolute', left: CAL_X + mi * (MONTH_W + MONTH_GAP), top: CAL_Y - 82, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.ink}}>{mo.name}</div>
          {WEEK.map((w, wi) => (
            <div key={wi} style={{position: 'absolute', left: CAL_X + mi * (MONTH_W + MONTH_GAP) + wi * CELL, top: CAL_Y - 44, width: CELL - 4, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: LBL}}>{w}</div>
          ))}
          {cellsOf(mo.m, mo.days).map((c) => {
            const {x, y} = cellXY(mi, c);
            return <DayCell key={c.d} c={c} x={x} y={y} t={t} />;
          })}
        </div>
      ))}
      <div style={{position: 'absolute', left: CAL_X - 6, top: CAL_Y + 5 * CELL + 8, opacity: prog(t, DAY0 + 0.2, DAY0 + 0.6, ARRIVE), fontFamily: MONO, fontSize: 22, color: AMBER}}>▲ 26 OKT: BUBAR</div>
      <div style={{position: 'absolute', left: last.x + CELL / 2, top: last.y + CELL + 12}}>
        <Stamp text="HARI KE-60" k={prog(t, DAY60 + 0.15, DAY60 + 0.55, STAMP)} size={30} rot={-6} />
      </div>
      <div style={{position: 'absolute', left: CAL_X - 6, top: CAL_Y + 6 * CELL + 14, opacity: mel, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 30, height: 30, border: `3px solid ${C.ink}`, borderRadius: '50%', boxSizing: 'border-box'}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink}}>PRN Melaka: calon 31 Okt, undi 14 Nov</div>
      </div>
      <div style={{...SLOT, opacity: spr, transform: `translateY(${(1 - spr) * 14}px)`, ...chipBox, borderColor: AMBER}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: C.ink}}>Tarikh mengundi belum ditetapkan. SPR akan adakan mesyuarat khas.</div>
      </div>
    </div>
  );
};

// ---------- 12.8 to 19.6 s: voters in the peninsula fly home ----------
const Flight: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = life(t, FLY, 0.3, 0.35);
  if (k <= 0) return null;
  const draw = prog(t, ARC_IN, ARC_IN + 1.4, CAMERA);
  const ride = prog(t, KL_OFF + 0.35, FLY[1] - 0.3); // the plane leaves once the KL label is gone, so it never crosses it
  const mid = proj(2.9, 104.3, 420); // under the flat west half of the arc, clear of its descent
  const c1 = life(t, [CHIP1, FLY[1]]);
  const c2 = life(t, [CHIP2, FLY[1]]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={KL} b={KUCHING} hKm={420} draw={draw} ride={ride > 0 && ride < 1 ? ride : undefined} t={t} frame={frame} />
      <div style={{position: 'absolute', left: mid.x - 150, top: mid.y + 60, width: 300, textAlign: 'center', opacity: prog(t, ARC_IN + 1.0, ARC_IN + 1.4, ARRIVE), fontFamily: MONO, fontSize: 24, color: C.ink, background: 'rgba(5,5,5,0.85)', padding: '4px 10px'}}>KIRA-KIRA 980 KM</div>
      <div style={{position: 'absolute', left: 64, right: 64, bottom: 1920 - 952, opacity: c1, transform: `translateY(${(1 - c1) * 14}px)`, ...chipBox, borderColor: AMBER}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER}}>200,000+</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.15, color: C.ink, marginTop: 8}}>pengundi Sarawak tinggal di Semenanjung</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>ANGGARAN AHLI PARLIMEN BANDAR KUCHING</div>
        {c2 > 0 ? (
          <div style={{opacity: c2, borderTop: `2px solid ${DIM}`, marginTop: 12, paddingTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: C.ink}}>Tiada undi pos. Mereka perlu pulang mengundi.</div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- the ask (user pick 23 Okt) ----------
// premise: SPR is still studying domestic cross-region postal voting, due 2027 (Kulasegaran, Dewan Rakyat 14 Jul 2026)
export const ASK_TEXT = {premise: 'KAJIAN UNDI POS SPR DIJANGKA SIAP 2027', q: 'Bila patut undi pos dalam negara dibuka?'};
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

const SwkOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Calendar t={p.t} />
    <Flight {...p} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what a Sarawak voter does now ----------
export const DO_ROWS: [string, string][] = [
  ['SEMAK SEKARANG', 'Nama dan pusat mengundi anda di MySPR Semak.'],
];
const DoCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 54, lineHeight: 1.12, marginTop: 12}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="PENGUNDI SARAWAK" tag="23 OKT" t={t} frame={frame} />
      <Rule />
      {DO_ROWS.map(([who, body], i) => row(250 + i * 190, 0.4 + i * 1.3, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="82 KERUSI DUN" small="Tambahan 17 kerusi mungkin tak sempat, kata SPR." />
    </div>
  );
};

const SWK: [number, number, number, number] = [109.5, 0.8, 115.8, 5.2];
const VIEW = {lat: 2.5, lon: 111.8, alt: 2200, tilt: 22, head: 0};
const WIDE = {lat: 1.8, lon: 106.0, alt: 4800, tilt: 6, head: 0}; // arc sits high, the voter chip takes the bottom
export const swkbubar: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'PRN'},
  coverCard: {
    layout: 'B',
    kicker: 'PRN SARAWAK KE-13',
    big: [{w: 'DUN SARAWAK'}, {w: 'BUBAR', s: 'a'}],
    sub: 'Berkuat kuasa Isnin 26 Okt, PRN dalam 60 hari',
    hero: {kind: 'map', pose: {lat: 3.4, lon: 112.9, alt: 3000, tilt: 10, head: 0}, hl: {'seasia_sarawak.png': 0.8, 'swk_swk.png': 0.8}, marks: [{lat: KUCHING[0], lon: KUCHING[1], label: 'Kuching', side: 'right'}]},
  },
  dur: DUR,
  date: '23//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'DUN Sarawak bubar', s: 'b'}],
    [{w: 'Isnin, 26 Okt', s: 'a'}],
  ],
  brief: 'PRN mesti diadakan dalam 60 hari. SPR belum tetapkan tarikh.',
  pill: 'Utusan Sarawak, Sinar Harian, Bernama',
  sources: [
    'utusansarawak.com.my/prn-dun-sarawak-bubar-isnin-ini',
    'sinarharian.com.my/article/801628',
    'bernama.com/bm/wilayah/news.php?id=2620080',
    'freemalaysiatoday.com/category/bahasa/tempatan/2026/07/14/spr-kaji-pelaksanaan-undi-pos-domestik-rentas-wilayah',
  ],
  barcode: ['PAKSI\\RADAR', '23.10.2026', 'KUCHING'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sarawak.png'}, {tex: 'swk.jpg', box: SWK, height: 'swk_h.png', reliefKm: 10, maskA: 'swk_swk.png'}],
  cam: [
    {t: 0, lat: 2.6, lon: 112.4, alt: 4200, tilt: 6, head: 0},
    {t: 0.4, lat: 2.6, lon: 112.4, alt: 4200, tilt: 6, head: 0},
    {t: 3.0, ...VIEW},
    {t: CAL[1] - 0.2, ...VIEW, lon: 111.4, alt: 1900, head: -4},
    {t: FLY[0] + 2.0, ...WIDE},
    {t: DUR, ...WIDE, alt: 5000},
  ],
  fillAlt: [100, 5000],
  hl: {
    'seasia_sarawak.png': light(0.6, DUR - 0.6),
    'swk_swk.png': (t) => light(2.0, DUR - 0.6)(t) * (1 - 0.5 * ramp(t, 3.4, 4.4)),
  },
  badges: [],
  pins: [
    {lat: KUCHING[0], lon: KUCHING[1], from: 1.4, to: 4.9, label: 'Kuching', sub: 'DIUMUM 23 OKT', tone: 'amber', side: 'right', icon: 'flag_sarawak_ccbysa.svg'},
    {lat: KL[0], lon: KL[1], from: FLY[0] + 1.8, to: KL_OFF, label: 'Kuala Lumpur', tone: 'ink', side: 'right', icon: 'flag_malaysia_pd.svg'},
    {lat: KUCHING[0], lon: KUCHING[1], from: FLY[0] + 2.8, to: FLY[1] + 0.1, label: 'Kuching', tone: 'amber', side: 'left', icon: 'flag_sarawak_ccbysa.svg'},
  ],
  overlay: SwkOverlay,
  hits: [3.2, DAY0],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: SPR VIA BERNAMA (14 OKT), UTUSAN SARAWAK DAN SINAR HARIAN (23 OKT)', Body: DoCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.4, sfx: 'ping', vol: 0.35},
    {at: 3.2, sfx: 'impact', vol: 0.55},
    {at: CAL[0], sfx: 'whoosh', vol: 0.35},
    {at: CAL_IN, sfx: 'decode', vol: 0.25},
    {at: DAY0, sfx: 'impact', vol: 0.45},
    {at: SWEEP[0], sfx: 'type', vol: 0.3},
    {at: MELAKA_AT, sfx: 'blip', vol: 0.35},
    {at: DAY60 + 0.15, sfx: 'tear', vol: 0.4},
    {at: SPR_AT, sfx: 'type', vol: 0.3},
    {at: FLY[0], sfx: 'whoosh', vol: 0.4},
    {at: ARC_IN, sfx: 'decode', vol: 0.3},
    {at: CHIP1, sfx: 'ping', vol: 0.35},
    {at: CHIP2, sfx: 'type', vol: 0.3},
    // cardCues, with the band's impact moved up to BAND_AT so the band reads for 4 s
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarSwkBubar = makeRadar(swkbubar);
