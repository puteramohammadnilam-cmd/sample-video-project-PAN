import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';
import {Callout} from './tnb/House3D';
import {CANVAS_H, CANVAS_TOP, PORTAL_PT, TrainCanvas, TrainIlus, trainPose, trainProj} from './ecrl/Train3D';

// Facts: research/radar_ecrl_tambang_facts.md (19 Okt 2026). MRL: Gombak to Kota Bharu from RM125 transit, RM147 express;
// Kuala Terengganu RM95, RM110; KotaSAS RM60, RM68; dynamic fares (time, demand, seats left) approved 16 Okt; sales mid
// November; service targeted mid December; express about 4 hours. Terowong Genting 16.39 km. Route line is approximate.
// Look v2, cover layout A (3D still).

const ROUTE: [number, number] = [0, 7.4];
const TRAIN: [number, number] = [7.4, 12.4];
const BOARD: [number, number] = [12.6, 17.4];
const DYN: [number, number] = [17.6, 21.4];
const CARD = 21.6;
const CARD_END = 27.2;
const ASK: [number, number] = [27.4, 30.4];
const DUR = 30.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)'}} />;

// approximate alignment through the main towns (labelled "laluan anggaran")
const LINE: [number, number][] = [
  [3.235, 101.722], [3.52, 101.91], [3.45, 102.38], [3.59, 102.77], [3.84, 103.27], [3.97, 103.4], [4.23, 103.42],
  [4.76, 103.41], [5.29, 103.13], [5.74, 102.5], [5.83, 102.4], [6.1, 102.27],
];
const cum = LINE.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - LINE[i - 1][0], p[1] - LINE[i - 1][1]) : 0], []);
const TOTAL = cum[cum.length - 1];
const along = (u: number): [number, number] => {
  const d = Math.max(0, Math.min(1, u)) * TOTAL;
  const i = Math.max(1, cum.findIndex((c) => c >= d));
  const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
  return [LINE[i - 1][0] + (LINE[i][0] - LINE[i - 1][0]) * k, LINE[i - 1][1] + (LINE[i][1] - LINE[i - 1][1]) * k];
};
const STOPS: {name: string; idx: number; fare?: string; side: 'left' | 'right'}[] = [
  {name: 'Gombak', idx: 0, side: 'right'},
  {name: 'KotaSAS', idx: 4, fare: 'RM60', side: 'left'},
  {name: 'Kuala Terengganu', idx: 8, fare: 'RM95', side: 'left'},
  {name: 'Kota Bharu', idx: 11, fare: 'RM125', side: 'left'},
];
const DRAW_A = 0.8;
const DRAW_B = 6.2;
const uAt = (t: number) => prog(t, DRAW_A, DRAW_B, CAMERA);

// ---------- 0 to 7.4 s: the line draws north, fares pop at each main stop ----------
const Route: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, ROUTE, 0.3, 0.4);
  if (k <= 0) return null;
  const u = uAt(t);
  const n = 80;
  const pts = Array.from({length: n + 1}, (_, i) => proj(...along((i / n) * u)));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const head = proj(...along(u));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={d} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        {u > 0 && u < 1 ? (
          <>
            <circle cx={head.x} cy={head.y} r={22} fill="none" stroke={AMBER} strokeWidth={3} opacity={0.6} />
            <circle cx={head.x} cy={head.y} r={11} fill="#FFF3CF" />
          </>
        ) : null}
      </svg>
      {STOPS.map((s) => {
        const p = proj(...LINE[s.idx]);
        const at = DRAW_A + (cum[s.idx] / TOTAL) * (DRAW_B - DRAW_A);
        const c = prog(t, at, at + 0.35, ARRIVE);
        const left = s.side === 'left';
        return (
          <div key={s.name} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(${left ? 'calc(-100% - 22px)' : '22px'}, -50%)`, opacity: c, display: 'flex', alignItems: 'center', gap: 10, flexDirection: left ? 'row-reverse' : 'row'}}>
            <div style={{...chipBox, padding: '8px 14px', borderColor: s.fare ? AMBER : '#3A3A37', whiteSpace: 'nowrap'}}>
              <div style={{fontFamily: MONO, fontSize: 22, color: LBL, letterSpacing: 1}}>{s.name.toUpperCase()}</div>
              {s.fare ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER, lineHeight: 1}}>{s.fare}</div> : null}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 300, opacity: prog(t, 1.0, 1.4, ARRIVE), fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>LALUAN ANGGARAN. HARGA TRANSIT DARI GOMBAK</div>
    </div>
  );
};

// ---------- 7.4 to 12.4 s: the train leaves the Genting tunnel (ink 3D) ----------
const TrainBeat: React.FC<{t: number}> = ({t}) => {
  const k = span(t, TRAIN[0], TRAIN[1], 0.35);
  if (k <= 0) return null;
  const pose = trainPose(prog(t, 7.4, 12.4, CAMERA));
  const front = -7 + 40 * prog(t, 7.6, 12.4);
  const P = trainProj(pose);
  const c = prog(t, 8.4, 8.8, ARRIVE) * (1 - prog(t, 12.0, 12.3, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: C.bg}} />
      <TrainCanvas pose={pose} front={front} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP + CANVAS_H - 120, height: 120, background: `linear-gradient(rgba(5,5,5,0), ${C.bg})`}} />
      <Callout k={c} x={330} y={420} to={P(PORTAL_PT)} big="16.39 km" text="Terowong Genting" />
      <div style={{position: 'absolute', left: 64, top: 900, opacity: c, fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink}}>Terowong rel terpanjang di Malaysia.</div>
      <TrainIlus k={c} y={300} />
    </div>
  );
};

// ---------- 12.6 to 17.4 s: departure board with both classes ----------
const Board: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BOARD);
  if (k <= 0) return null;
  const rows = [
    {to: 'KOTASAS', tr: 'RM60', ex: 'RM68'},
    {to: 'KUALA TERENGGANU', tr: 'RM95', ex: 'RM110'},
    {to: 'KOTA BHARU', tr: 'RM125', ex: 'RM147', hero: true},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, right: 64, top: 570, background: '#0E0E0C', border: '3px solid #3A3A37', padding: '22px 26px 26px'}}>
        <div style={{display: 'flex', fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>
          <span style={{flex: 1}}>DARI GOMBAK, SEHALA</span>
          <span style={{width: 160, textAlign: 'right'}}>TRANSIT</span>
          <span style={{width: 160, textAlign: 'right'}}>EKSPRES</span>
        </div>
        <div style={{height: 2, background: '#3A3A37', margin: '14px 0 8px'}} />
        {rows.map((r, i) => {
          const c = prog(t, 13.0 + i * 0.7, 13.35 + i * 0.7, ARRIVE);
          return (
            <div key={r.to} style={{display: 'flex', alignItems: 'baseline', padding: '12px 0', borderBottom: i < 2 ? '2px solid #22221F' : 'none', opacity: c, transform: `translateY(${(1 - c) * -12}px)`}}>
              <div style={{flex: 1, fontFamily: MONO, fontWeight: 700, fontSize: 32, color: r.hero ? AMBER : C.ink, letterSpacing: 1}}>{r.to}</div>
              <div style={{width: 160, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 44, color: r.hero ? AMBER : C.ink}}>{r.tr}</div>
              <div style={{width: 160, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 36, color: LBL}}>{r.ex}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 64, top: 930, opacity: prog(t, 15.4, 15.8, ARRIVE), fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL}}>Harga permulaan, kelas ekonomi. Kata MRL.</div>
    </div>
  );
};

// ---------- 17.6 to 21.4 s: what moves the price ----------
const Dynamic: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DYN);
  if (k <= 0) return null;
  const items = ['Masa perjalanan', 'Permintaan', 'Baki tempat duduk'];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 570}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: AMBER}}>TAMBANG DINAMIK, DILULUSKAN 16 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: C.ink, marginTop: 10}}>Harga berubah ikut:</div>
      </div>
      {items.map((it, i) => {
        const c = prog(t, 18.2 + i * 0.5, 18.55 + i * 0.5, ARRIVE);
        return (
          <div key={it} style={{position: 'absolute', left: 64, top: 690 + i * 70, opacity: c, transform: `translateX(${(1 - c) * -20}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 40, height: 40, border: `3px solid ${AMBER}`, display: 'grid', placeItems: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 26, color: AMBER}}>{i + 1}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink}}>{it}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 720, top: 760}}>
        <Stamp text="RM125 CUMA PERMULAAN" k={prog(t, 19.8, 20.1, STAMP)} size={30} rot={-8} />
      </div>
    </div>
  );
};

// ---------- 27.4 to 30.4 s: the ask ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>HARGA MUSIM PUNCAK BELUM DIUMUMKAN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Siapa patut pastikan tambang tak melambung musim perayaan?</div>
    </div>
  );
};

const EcrlOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Route {...p} />
    <TrainBeat t={p.t} />
    <Board t={p.t} />
    <Dynamic t={p.t} />
    <Ask t={p.t} />
  </div>
);

const HomeCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.16, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="BALIK KAMPUNG?" tag="19 OKT" t={t} frame={frame} />
      <Rule />
      {row(205, 0.4, 'TIKET', 'Dijual pertengahan November, laman rasmi ECRL.')}
      {row(380, 1.5, 'TREN', 'Disasar mula pertengahan Disember.')}
      {row(530, 2.6, 'DISKAUN', '50% kanak-kanak, warga emas, OKU, pesara. 40% pelajar.')}
      <Band k={ramp(t, 4.0, 4.4)} big="EKSPRES KIRA-KIRA 4 JAM" small="Gombak ke Kota Bharu, kata MRL." />
    </div>
  );
};

const VIEW = {lat: 4.62, lon: 102.9, alt: 2300, tilt: 14, head: 0};
export const ecrl: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'A',
    kicker: 'TAMBANG ECRL DIUMUMKAN',
    big: [{w: 'KOTA BHARU'}, {w: 'RM125', s: 'a'}],
    sub: 'Harga permulaan. Tambang dinamik.',
    hero: {kind: 'image', src: 'radar/ecrl_cover.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '19//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'ECRL ke Kota Bharu', s: 'b'}],
    [{w: 'bermula RM125,', s: 'a'}],
    [{w: 'harga boleh berubah', s: 'b'}],
  ],
  brief: 'Tiket dijual pertengahan November. Tren disasar mula pertengahan Disember.',
  pill: 'Utusan, FMT',
  sources: [
    'utusan.com.my/terkini/2026/10/tambang-ecrl-ke-kota-bharu-bermula-rm125-sehala',
    'freemalaysiatoday.com (19 Okt 2026)',
    'bernama.com/en/general/news.php?id=2622360',
  ],
  barcode: ['PAKSI\\RADAR', '19.10.2026', 'GOMBAK'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_ecrl.png'},
    {tex: 'pahang.jpg', box: [100.9, 2.3, 104.6, 5.0], height: 'pahang_h.png', reliefKm: 30, maskA: 'pahang_ecrl.png'},
    {tex: 'kelantan.jpg', box: [101.1, 4.1, 102.9, 6.3], height: 'kelantan_h.png', reliefKm: 25, maskA: 'kelantan_ecrl.png'},
  ],
  cam: [
    {t: 0, ...VIEW},
    {t: DUR, ...VIEW, alt: 2200},
  ],
  fillAlt: [100, 3000],
  hl: {
    'seasia_ecrl.png': (t) => 0.35 * span(t, 0.2, DUR - 0.6, 0.5),
    'pahang_ecrl.png': (t) => 0.35 * span(t, 0.2, DUR - 0.6, 0.5),
    'kelantan_ecrl.png': (t) => 0.35 * span(t, 0.2, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [],
  overlay: EcrlOverlay,
  hits: [6.2, 13.0, 19.8],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MALAYSIA RAIL LINK (MRL), 19 OKT 2026, VIA UTUSAN, FMT, BERNAMA', Body: HomeCard},
  cues: [
    {at: 0.8, sfx: 'whoosh', vol: 0.35},
    {at: 2.6, sfx: 'ping', vol: 0.32},
    {at: 4.7, sfx: 'ping', vol: 0.32},
    {at: 6.2, sfx: 'impact', vol: 0.5},
    {at: TRAIN[0], sfx: 'whoosh', vol: 0.4},
    {at: 8.4, sfx: 'blip', vol: 0.3},
    {at: BOARD[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2].map((i) => ({at: 13.0 + i * 0.7, sfx: 'decode', vol: 0.26})),
    {at: DYN[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2].map((i) => ({at: 18.2 + i * 0.5, sfx: 'type', vol: 0.28})),
    {at: 19.8, sfx: 'impact', vol: 0.5},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarEcrlTambang = makeRadar(ecrl);
