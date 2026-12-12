import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {emblem} from './emblems';
import {SLOPE, STREET_MID, SlopeCanvas, slopePose, slopeProj} from './tanah/Slope3D';

// Facts: research/radar_tanah_runtuh_paya_terubong_facts.md (25 Okt 2026). Sunday morning a landslide buried the back of a
// house in Lebuh Rambai 13, Taman Seri Rambai, Paya Terubong (JBPM call 8.36 am); a 73-year-old man died, two others got out
// themselves. MBPP mayor Datuk A Rajendran: stop-work order on the nearby road and apartment project (under way over a year),
// five houses advised to move, the project consultant does the assessments. ADUN Wong Hon Wai: no link to the project can be
// stated yet. State infrastructure exco Zairil Khir Johari (Utusan, Sinar 801864): slope stabilisation was under way, part
// unfinished, "bahagian yang belum siap itulah yang mengalami tanah runtuh", cause still under investigation. MetMalaysia: continuous rain alert for all of Penang until Monday. History: Tanjung Bungah 21 Okt 2017 (11
// dead, construction site), Bukit Kukus, Paya Terubong 19 Okt 2018 (9 dead, paired-road site). Not on screen: the victim's
// name and job, the developer, any claim that the project caused the slide. Look v2, cover layout B (3D still). New: real
// 3D hillside from terrain tiles with 10 m contours and OSM buildings, and a true-scale cross-section of the slope.

const OPEN: [number, number] = [0, 3.4];
const SLOPE_B: [number, number] = [3.4, 14.6];
const STOP: [number, number] = [14.8, 21.2];
const CARD = 21.4;
const CARD_END = 29.4;
const ASK: [number, number] = [29.6, 33.4];
const DUR = 33.6;
// slope beats
const CHIP_A: [number, number] = [3.9, 7.6];
const CHIP_B: [number, number] = [7.4, 10.6];
const PROF: [number, number] = [10.2, 14.6]; // the line climbs the slope first (10.4 to 11.6), the panel follows at 11.2
const SLAM = 15.0;
const BAND_AT = 5.0; // seconds into the card: the rain line reads for 3 s

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag
const Scrim: React.FC<{a?: number}> = ({a = 0.94}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const PAYA_TERUBONG: LL = [5.3813, 100.2782];
const PENANG: [number, number, number, number] = [100.15, 5.22, 100.45, 5.52];
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];
const VIEW = {lat: 5.37, lon: 100.29, alt: 34, tilt: 30, head: 0};
const OPEN_VIEW = {lat: 5.52, lon: 100.4, alt: 300, tilt: 8, head: 0}; // Penang sits lower-left, its emblem clear of the series tag

// ---------- 3.4 to 13.4 s: the real hillside, the street, the slope ----------
const ProfilePanel: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [PROF[0] + 1.0, PROF[1]], 0.4, 0.3);
  if (k <= 0) return null;
  const draw = prog(t, PROF[0] + 1.1, PROF[0] + 2.1, CAMERA);
  const p = SLOPE.profile;
  const W = 540;
  const Hh = W * (170 / 400); // true scale: 400 m across, 170 m up
  const X = (d: number) => (d / 400) * W;
  const Y = (h: number) => Hh - (h / 170) * Hh;
  const shown = p.slice(0, Math.max(2, Math.ceil(draw * p.length)));
  const d = shown.map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ');
  const rise = Math.round((p[p.length - 1][1] - p[0][1]) / 10) * 10;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 600, ...chipBox, padding: '14px 22px', opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
      <div style={{display: 'flex', gap: 22, alignItems: 'flex-end'}}>
        <svg width={W} height={Hh + 30} style={{flexShrink: 0, overflow: 'visible'}}>
          <line x1={0} y1={Hh} x2={W} y2={Hh} stroke={DIM} strokeWidth={2} />
          <path d={`${d} L${X(shown[shown.length - 1][0]).toFixed(1)},${Hh} L0,${Hh} Z`} fill="rgba(255,176,0,0.12)" />
          <path d={d} fill="none" stroke={AMBER} strokeWidth={4} strokeLinejoin="round" />
          {/* the row of houses at the foot */}
          <rect x={-2} y={Y(p[0][1]) - 26} width={22} height={26} fill={C.ink} />
          <path d={`M-6 ${Y(p[0][1]) - 26} L9 ${Y(p[0][1]) - 40} L24 ${Y(p[0][1]) - 26} Z`} fill={C.ink} />
          <text x={0} y={Hh + 26} fill={LBL} fontFamily={MONO} fontSize={22}>JALAN</text>
          <text x={W} y={Hh + 26} fill={LBL} fontFamily={MONO} fontSize={22} textAnchor="end">400 M</text>
        </svg>
        <div style={{paddingBottom: 30}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.15, color: C.ink}}>
            Bukit di belakang naik kira-kira <span style={{color: AMBER}}>{rise} m</span> dalam 400 m
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>SKALA SEBENAR. ANGGARAN PAKSI, DATA SRTM (2000), BUKAN UKURAN RASMI</div>
        </div>
      </div>
    </div>
  );
};

const SlopeBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SLOPE_B, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = slopePose(prog(t, SLOPE_B[0], SLOPE_B[1], CAMERA));
  const P = slopeProj(pose);
  const street = prog(t, SLOPE_B[0] + 0.4, SLOPE_B[0] + 1.0, ARRIVE);
  const prof = prog(t, PROF[0] + 0.2, PROF[0] + 1.4, CAMERA);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const sm = P([STREET_MID[0], STREET_MID[1] + 1.5, STREET_MID[2]]);
  const lblK = c(SLOPE_B[0] + 0.9, CHIP_B[0] + 0.2); // gone before the bottom chip comes in
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.97} />
      <SlopeCanvas pose={pose} street={street} prof={prof} />
      <div style={{position: 'absolute', left: 64, top: 318, fontFamily: MONO, fontSize: 22, color: LBL}}>BUKIT DI PAYA TERUBONG, 3D DARI DATA RUPA BUMI</div>
      <div style={{...SLOT, ...chipBox, opacity: c(...CHIP_A), transform: `translateY(${(1 - c(...CHIP_A)) * 14}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: AMBER}}>AHAD PAGI, 25 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink, marginTop: 6}}>Tanah runtuh timbus bahagian belakang sebuah rumah</div>
      </div>
      {lblK > 0 ? (
        <div style={{position: 'absolute', left: Math.max(64, Math.min(sm.x - 180, 1080 - 64 - 380)), top: sm.y + 44, width: 380, opacity: lblK, ...chipBox, padding: '8px 14px', borderColor: AMBER}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink}}>Lebuh Rambai 13</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 2}}>TAMAN SERI RAMBAI</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 40, right: 40, top: 780, ...chipBox, opacity: c(...CHIP_B), transform: `translateY(${(1 - c(...CHIP_B)) * 14}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.15, color: C.ink}}>Lelaki 73 tahun maut. Dua lagi selamatkan diri.</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>BOMBA TERIMA PANGGILAN 8.36 PAGI</div>
      </div>
      <ProfilePanel t={t} />
    </div>
  );
};

// ---------- 13.6 to 19 s: the stop-work order ----------
const StopBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, STOP, 0.4, 0.35);
  if (k <= 0) return null;
  const row = (at: number, who: string, body: string, hot = false) => {
    const kk = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{opacity: kk, transform: `translateX(${(1 - kk) * -20}px)`, marginTop: 18}}>
        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: hot ? AMBER : LBL}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink, marginTop: 4}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 330, top: 452}}>
        <Stamp text="ARAHAN HENTI KERJA" k={prog(t, SLAM, SLAM + 0.45, STAMP)} size={40} rot={-6} />
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 548}}>
        {row(SLAM + 0.4, 'DATUK BANDAR MBPP', 'Ke atas projek jalan dan pangsapuri berhampiran. 5 rumah dinasihat pindah.', true)}
        {row(SLAM + 1.8, 'EXCO INFRASTRUKTUR NEGERI', 'Kerja penstabilan cerun belum siap. Bahagian yang belum siap itulah yang runtuh.')}
        {row(SLAM + 3.4, 'SIASATAN', 'Punca sebenar belum dipastikan.')}
      </div>
    </div>
  );
};

// ---------- the ask (user OK 25 Okt) ----------
export const ASK_TEXT = {premise: 'DATUK BANDAR MBPP: PERUNDING PROJEK BERTANGGUNGJAWAB MEMBUAT PENILAIAN (25 OKT)', lines: ['Siapa patut pantau cerun', 'dekat projek pembinaan?']};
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

const TanahOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <SlopeBeat t={p.t} />
    <StopBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: deadly landslides in Penang, October ----------
export const HISTORY: [string, string][] = [
  ['21 OKT 2017', 'Tanjung Bungah: 11 maut di tapak pembinaan.'],
  ['19 OKT 2018', 'Bukit Kukus, Paya Terubong: 9 maut di tapak jalan.'],
  ['25 OKT 2026', 'Seri Rambai: 1 maut, punca belum diketahui.'],
];
const HistoryCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, when: string, body: string, hot: boolean) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={when} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: hot ? AMBER : PAPER.ink, color: hot ? PAPER.ink : AMBER, display: 'inline-block', padding: '3px 12px'}}>{when}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="TANAH RUNTUH" tag="OKTOBER" t={t} frame={frame} />
      <Rule />
      {HISTORY.map(([when, body], i) => row(205 + i * 190, 0.4 + i * 1.1, when, body, i === HISTORY.length - 1))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="HUJAN HINGGA ISNIN" small="Seluruh Pulau Pinang, kata MetMalaysia." />
    </div>
  );
};

export const tanah: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Cuaca'},
  coverCard: {
    layout: 'B',
    kicker: 'PAYA TERUBONG, 25 OKT',
    big: [{w: 'TANAH RUNTUH'}, {w: '1 MAUT', s: 'a'}],
    sub: 'Henti kerja, punca disiasat',
    hero: {kind: 'image', src: 'radar/tanah_cover.png', w: 1080, top: 420},
  },
  dur: DUR,
  date: '25//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Tanah runtuh maut', s: 'b'}],
    [{w: 'di Paya Terubong,', s: 'b'}],
    [{w: 'punca disiasat', s: 'a'}],
  ],
  brief: 'Lelaki 73 tahun tertimbus di rumahnya. Projek berhampiran diarah henti kerja.',
  pill: 'Bomba, MBPP, MetMalaysia',
  sources: [
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2625269',
    'hmetro.com.my/mutakhir/2026/10/1427630',
    'sinarharian.com.my/article/801864',
    'utusan.com.my/nasional/2026/10/arahan-henti-kerja-projek-kondominium-jalan-susulan-tanah-runtuh',
    'bernama.com/bm/news.php?id=2625267',
  ],
  barcode: ['PAKSI\\RADAR', '25.10.2026', 'PAYA TERUBONG'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_penang.png'},
    {tex: 'penang.jpg', box: PENANG, height: 'penang_h.png', reliefKm: 3, maskA: 'penang_pg.png'},
  ],
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.5, ...OPEN_VIEW}, // hold while the Penang emblem shows, then dive (about 9x lower in 2.6 s)
    {t: 4.1, ...VIEW},
    {t: DUR, ...VIEW, alt: 40},
  ],
  fillAlt: [20, 2000],
  hl: {
    'penang_pg.png': (t) => 0.4 * span(t, 0.2, SLOPE_B[0] + 0.4, 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4),
    'pantaibarat_penang.png': (t) => 0.35 * span(t, 0.2, 3.0, 0.4),
  },
  seals: [{place: 'Pulau Pinang', from: 0.2, to: 1.5, style: 'fill'}],
  badges: [],
  pins: [{lat: PAYA_TERUBONG[0], lon: PAYA_TERUBONG[1], from: 1.8, to: SLOPE_B[0] + 0.2, label: 'Paya Terubong', sub: 'TAMAN SERI RAMBAI', tone: 'amber', side: 'right', icon: emblem('Pulau Pinang').file}],
  overlay: TanahOverlay,
  hits: [SLAM],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: BOMBA, METMALAYSIA VIA BERNAMA; MBPP VIA HARIAN METRO, SINAR HARIAN; EXCO NEGERI VIA UTUSAN, SINAR HARIAN (25 OKT); ARKIB 2017, 2018', Body: HistoryCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.8, sfx: 'ping', vol: 0.35},
    {at: SLOPE_B[0], sfx: 'whoosh', vol: 0.4},
    {at: CHIP_A[0], sfx: 'type', vol: 0.3},
    {at: CHIP_B[0], sfx: 'blip', vol: 0.3},
    {at: PROF[0] + 0.2, sfx: 'decode', vol: 0.28},
    {at: STOP[0], sfx: 'whoosh', vol: 0.35},
    {at: SLAM, sfx: 'impact', vol: 0.55},
    ...[0.4, 1.8, 3.4].map((d) => ({at: SLAM + d, sfx: 'type', vol: 0.28})),
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarTanah = makeRadar(tanah);

/** Cover hero: the hillside with the street lit and the profile line, canvas only. */
export const TanahCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <SlopeCanvas pose={slopePose(0.6)} street={1} prof={1} top={0} h={1100} />
  </div>
);
