import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Stamp} from './fxBold';
import {emblem} from './emblems';
import {Globe} from './globe';
import {CGK, JED, KUL, Routes3D, RoutesState, SIN} from './umrah/Routes3D';

// Facts: research/radar_umrah_transit_facts.md (28 Okt 2026; Antara 26 Okt 17:37 WIB is the first report). Indonesia's Deputy Haj and Umrah Minister Dahnil Anzar
// Simanjuntak, at his office in Jakarta on Monday 26 Okt (detik 27 Okt): umrah travel agents (PPIU) urged ("diimbau") to stop
// using transit flights via Malaysia and Singapore for now; "70 ribuan" Indonesian pilgrims transit there (no period given, so
// never "setahun"); reasons: the national economy and Garuda/Lion Air, and "lebih aman" direct to Jeddah or Madinah (CNN Indonesia).
// Malaysia's stake: Amal by MAS carried 25,000+ Indonesian pilgrims in 2024 (MAS release). No Malaysian response found by 28 Okt.
// Look v2, cover C (the post before was B). Hero device: globe flight, real three.js tubes in the globe scene (umrah/Routes3D):
// the two transit routes go grey and the direct Jakarta to Jeddah route lights amber with an airliner. Hero SFX: flyby.
// Real artifact: Antara's photo of the 26 Okt meeting with the PPIU (Asep Firmansyah) and his own words. v2 (double check 28 Okt):
// the card gives Malaysia's own 12 Okt umrah advice (The Star) and the hedge 'tiada kenyataan ditemui'; 70,000 says no period.

const WHO: [number, number] = [3.0, 8.2];
const ROUTE: [number, number] = [8.4, 16.6];
const T_DRAW: [number, number] = [9.2, 11.2]; // both transit routes draw while the camera pulls out
const COUNT_AT = 11.2; // after the pull-out lands, so the chip never rides the speed blur
const CUT_AT = 13.4; // "jangan dulu": the transit routes go grey
const D_DRAW: [number, number] = [13.8, 15.2];
const PLANE: [number, number] = [14.1, 17.1];
const TERUS_AT = 14.4;
const WHY: [number, number] = [16.8, 21.2];
const CARD = 21.4;
const CARD_END = 28.2;
const BAND_AT = 3.8; // card-local
const ASK: [number, number] = [28.4, 32.2];
const DUR = 32.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 600};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

/** Route state for the 3D layer, from story time. */
const routesAt = (t: number): RoutesState => {
  const on = prog(t, ROUTE[0], ROUTE[0] + 0.4, ARRIVE) * (1 - prog(t, ROUTE[1] + 0.2, ROUTE[1] + 0.8, LEAVE));
  return {
    transitDraw: prog(t, T_DRAW[0], T_DRAW[1], CAMERA),
    transitK: on,
    cut: prog(t, CUT_AT, CUT_AT + 0.5, STAMP),
    directDraw: prog(t, D_DRAW[0], D_DRAW[1], CAMERA),
    directK: on,
    // eased along the route (no instant start or stop) and faded in and out at the ends
    plane: t > PLANE[0] && t < PLANE[1] ? prog(t, PLANE[0], PLANE[1], CAMERA) * 0.94 + 0.03 : undefined,
    planeK: prog(t, PLANE[0], PLANE[0] + 0.35, ARRIVE) * (1 - prog(t, PLANE[1] - 0.35, PLANE[1], LEAVE)),
  };
};
const Scene: React.FC<{t: number; frame: number}> = ({t}) => <Routes3D t={t} st={routesAt(t)} />;

// ---------- 3 to 8.2 s: the meeting itself (Antara photo, 26 Okt) and his own words ----------
export const QUOTE = 'Sementara ini jangan dulu memilih penerbangan transit seperti ke Bandara Malaysia maupun Singapura.';
const WhoBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHO, 0.3, 0.3);
  if (k <= 0) return null;
  const pk = prog(t, WHO[0] + 0.1, WHO[0] + 0.5, ARRIVE);
  const qk = prog(t, WHO[0] + 0.7, WHO[0] + 1.1, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, top: 392, width: 736, height: 308, overflow: 'hidden', border: `2px solid ${DIM}`, opacity: pk, transform: `translateY(${(1 - pk) * 14}px)`}}>
        <Img src={staticFile('radar/umrah/antara_rapat_crop.jpg')} style={{width: 736, height: 308, objectFit: 'cover', objectPosition: '30% 40%', display: 'block', transform: `scale(${1.04 + 0.08 * prog(t, WHO[0], WHO[1])})`, transformOrigin: '34% 52%'}} />
        <div style={{position: 'absolute', left: 0, bottom: 0, background: 'rgba(5,5,5,0.85)', padding: '4px 12px', fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.ink}}>KEMENHAJ, JAKARTA, 26 OKT</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 716, ...chipBox, borderColor: AMBER, padding: '14px 22px', opacity: qk, transform: `translateY(${(1 - qk) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.18, color: C.ink}}>“{QUOTE}”</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.2, color: AMBER, marginTop: 8, lineHeight: 1.3}}>DAHNIL ANZAR SIMANJUNTAK, TIMBALAN MENTERI HAJI DAN UMRAH INDONESIA</div>
      </div>
    </div>
  );
};

// ---------- 8.8 to 17 s: the routes (the 3D layer draws them; this layer labels them) ----------
const RouteBeat: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, ROUTE, 0.4, 0.3);
  if (k <= 0) return null;
  const c1 = life(t, [COUNT_AT, TERUS_AT - 0.1], 0.4, 0.3);
  const n = prog(t, COUNT_AT + 0.2, COUNT_AT + 1.4, ARRIVE);
  const c2 = life(t, [TERUS_AT, ROUTE[1]], 0.4, 0.3);
  const hub = proj(KUL[0], KUL[1]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {hub.visible ? (
        <div style={{position: 'absolute', left: hub.x - 330, top: hub.y - 20}}>
          <Stamp text="JANGAN DULU" k={prog(t, CUT_AT, CUT_AT + 0.4, STAMP)} size={36} rot={-6} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 64, right: 64, bottom: 1920 - 952, opacity: c1, transform: `translateY(${(1 - c1) * 14}px)`, ...chipBox}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginBottom: 4}}>KIRA-KIRA</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 6}}>
          {n >= 1 ? (
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1, color: AMBER}}>70,000</div>
          ) : (
            <RollingNumber value={70 * n} digits={2} size={72} color={AMBER} />
          )}
          {n < 1 ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1, color: AMBER}}>,000</div> : null}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: C.ink, marginTop: 8}}>jemaah umrah Indonesia transit di Malaysia dan Singapura</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>CATATAN KEMENHAJ, TEMPOH TIDAK DINYATAKAN</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, bottom: 1920 - 952, opacity: c2, transform: `translateY(${(1 - c2) * 14}px)`, ...chipBox, borderColor: AMBER}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>INDONESIA SARAN, BUKAN LARANGAN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, color: C.ink, marginTop: 6}}>
          Terbang <span style={{color: AMBER}}>terus</span> ke Jeddah atau Madinah
        </div>
      </div>
    </div>
  );
};

// ---------- 17.2 to 21.6 s: the two reasons he gave ----------
export const WHY_ROWS: [string, string, string][] = [
  ['SEBAB 1', 'Ekonomi Indonesia', 'Penumpang untuk Garuda dan Lion Air'],
  ['SEBAB 2', '“Lebih aman”', 'Walaupun Arab Saudi kata umrah masih selamat'],
];
const WhyBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHY, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, maxWidth: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, opacity: prog(t, WHY[0] + 0.1, WHY[0] + 0.5, ARRIVE)}}>KATA DAHNIL, DUA SEBAB</div>
      {WHY_ROWS.map(([tag, big, small], i) => {
        const rk = prog(t, WHY[0] + 0.4 + i * 1.2, WHY[0] + 0.8 + i * 1.2, ARRIVE);
        return (
          <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: 570 + i * 170, opacity: rk, transform: `translateX(${(1 - rk) * -24}px)`, ...chipBox, padding: '14px 22px'}}>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: AMBER}}>{tag}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: C.ink, marginTop: 6}}>{big}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.2, color: C.ink, marginTop: 6}}>{small}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- the ask (user pick, 28 Okt) ----------
export const ASK_TEXT = {premise: 'INDONESIA MINTA AGENSI UMRAH ELAK TRANSIT BUAT MASA INI', lines: ['Siapa patut jawab', 'imbauan Indonesia ini?']};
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

const UmrahOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <WhoBeat t={p.t} />
    <RouteBeat {...p} />
    <WhyBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what it means ----------
export const CARD_ROWS: [string, string][] = [
  ['NASIHAT MALAYSIA, 12 OKT', 'Menteri Luar: tangguh umrah ke Arab Saudi buat sementara.'],
  ['KEPENTINGAN MALAYSIA', 'Amal by MAS bawa lebih 25,000 jemaah Indonesia pada 2024, kata MAS.'],
];
export const BAND = {big: 'TIADA KENYATAAN', small: 'Belum ditemui daripada kerajaan, MAHB atau MAS, setakat 28 Okt.'};
const UmrahCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 54, lineHeight: 1.12, marginTop: 12}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="APA MAKNANYA" tag="26 OKT" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(215 + i * 270, 0.4 + i * 1.6, tag, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big={BAND.big} small={BAND.small} />
    </div>
  );
};

const JKT_VIEW = {lat: -6.0, lon: 106.75, alt: 1500, tilt: 16, head: 0};
const WIDE = {lat: 7.0, lon: 84.0, alt: 36500, tilt: 8, head: 0};
export const umrah: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Umrah'},
  coverCard: {
    layout: 'C',
    kicker: 'INDONESIA, 26 OKT',
    big: [{w: 'JANGAN DULU'}, {w: 'TRANSIT', s: 'a'}],
    sub: 'di Malaysia dan Singapura, kata Indonesia kepada jemaah umrahnya',
    hero: {kind: 'image', src: 'radar/umrah/cover_routes.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '28//OKT//2026',
  tag: 'TERKINI',
  headSize: 70,
  head: [
    [{w: 'Indonesia minta jemaah', s: 'b'}],
    [{w: 'umrah jangan dulu transit', s: 'b'}],
    [{w: 'di', s: 'b'}, {w: 'Malaysia,', s: 'a'}, {w: 'Singapura', s: 'b'}],
  ],
  brief: 'Kira-kira 70,000 jemaah mereka transit di dua negara ini. Mereka disaran terbang terus.',
  pill: 'Antara, CNN Indonesia, detik',
  sources: [
    'antaranews.com/berita/5812563/kemenhaj-minta-travel-umrah-tidak-transit-ke-malaysia-dan-singapura',
    'cnnindonesia.com/ekonomi/20261027190209-92-1420262/alasan-wamenhaj-imbau-jamaah-umrah-tak-transit-di-malaysia-singapura',
    'detik.com/hikmah/haji-dan-umrah/d-8725371/bantu-ekonomi-nasional-travel-umrah-diimbau-tak-transit-di-malaysia-singapura',
    'thestar.com.my/news/nation/2026/10/12/malaysians-advised-to-postpone-umrah-trips-amid-security-concerns',
    'malaysiaairlines.com/au/en/mh-media-centre/news-releases/2025/umrah-partnerships-indonesia-1447h.html',
  ],
  barcode: ['PAKSI\\RADAR', '28.10.2026', 'JAKARTA JEDDAH'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_saudi.png', maskB: 'asia_malaysia.png'},
    {tex: 'mideast.jpg', box: [34, 10, 60, 34], maskA: 'me_saudi.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'},
  ],
  // The camera keeps moving under every beat (feedback-moving-background); the pull-out runs 2.6 s (feedback-slower-camera).
  cam: [
    {t: 0, lat: -3.0, lon: 108.5, alt: 9000, tilt: 6, head: 0},
    {t: 0.6, lat: -3.0, lon: 108.5, alt: 9000, tilt: 6, head: 0},
    {t: WHO[0], ...JKT_VIEW},
    {t: WHO[1], ...JKT_VIEW, lat: -5.7, lon: 106.4, alt: 2100, head: -5},
    {t: T_DRAW[0] + 1.8, ...WIDE},
    {t: ROUTE[1], ...WIDE, lat: 7.4, lon: 83.1, alt: 35000, tilt: 10, head: 2},
    {t: CARD_END, ...WIDE, lat: 5.6, lon: 83.0, alt: 37500},
    {t: DUR, ...WIDE, lat: 5.0, lon: 84.0, alt: 38500, head: -2},
  ],
  fillAlt: [1500, 20000],
  hl: {
    'seasia_idn.png': (t) => 0.7 * span(t, 0.2, ROUTE[1], 0.5),
    'seasia_malaysia.png': (t) => 0.45 * span(t, T_DRAW[0], ROUTE[1], 0.5),
    'asia_malaysia.png': (t) => 0.45 * span(t, T_DRAW[0], ROUTE[1], 0.5),
    'asia_saudi.png': light(T_DRAW[0] + 0.8, WHY[1]),
    'me_saudi.png': light(T_DRAW[0] + 0.8, WHY[1]),
  },
  seals: [{place: 'Indonesia', from: 0.2, to: 1.8, style: 'fill'}],
  badges: [],
  pins: [
    {lat: CGK[0], lon: CGK[1], from: 2.0, to: WHO[0] + 0.2, label: 'Jakarta', sub: 'DIUMUM 26 OKT', tone: 'amber', side: 'right', icon: emblem('Indonesia').file},
    {lat: KUL[0], lon: KUL[1], from: T_DRAW[0] + 0.6, to: CUT_AT, label: 'KLIA', tone: 'ink', side: 'left', icon: emblem('Malaysia').file},
    {lat: SIN[0], lon: SIN[1], from: T_DRAW[0] + 0.8, to: CUT_AT, label: 'Changi', tone: 'ink', side: 'right', icon: emblem('Singapura').file},
    {lat: JED[0], lon: JED[1], from: T_DRAW[1] - 0.2, to: 15.6, label: 'Jeddah', tone: 'ink', side: 'right', icon: emblem('Arab Saudi').file},
  ],
  scene3d: Scene,
  overlay: UmrahOverlay,
  hits: [CUT_AT],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KEMENHAJ VIA ANTARA (26 OKT), CNN INDONESIA DAN DETIK (27 OKT); MENTERI LUAR VIA THE STAR (12 OKT); AMAL BY MALAYSIA AIRLINES. FOTO: ASEP FIRMANSYAH, ANTARA', Body: UmrahCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 2.0, sfx: 'ping', vol: 0.32},
    {at: WHO[0] + 0.2, sfx: 'type', vol: 0.25},
    {at: WHO[0] + 0.6, sfx: 'type', vol: 0.25},
    {at: ROUTE[0], sfx: 'whoosh', vol: 0.35},
    {at: T_DRAW[0], sfx: 'decode', vol: 0.3},
    {at: COUNT_AT + 0.2, sfx: 'counter_roll', vol: 0.32},
    {at: CUT_AT, sfx: 'impact', vol: 0.55},
    {at: D_DRAW[0], sfx: 'decode', vol: 0.3},
    {at: PLANE[0], sfx: 'flyby', vol: 0.5},
    {at: TERUS_AT, sfx: 'blip', vol: 0.28},
    {at: WHY[0], sfx: 'whoosh', vol: 0.32},
    {at: WHY[0] + 0.4, sfx: 'type', vol: 0.25},
    {at: WHY[0] + 1.6, sfx: 'type', vol: 0.25},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarUmrahTransit = makeRadar(umrah);

/** Cover hero source (render to public/radar/umrah/cover_routes.png): the grey transit routes, the amber direct route and the plane. */
const COVER_POSE = {lat: 9.0, lon: 78.0, alt: 30000, tilt: 10, head: 0};
export const UmrahCoverStill: React.FC = () => (
  <Globe patches={umrah.patches} pose={COVER_POSE} hl={{'seasia_idn.png': 0.8, 'asia_saudi.png': 0.9, 'me_saudi.png': 0.9, 'seasia_malaysia.png': 0.45, 'asia_malaysia.png': 0.45}} fillAlt={umrah.fillAlt}>
    <Routes3D t={16.6} st={{transitDraw: 1, transitK: 1, cut: 1, directDraw: 1, directK: 1, plane: 0.62}} />
  </Globe>
);
