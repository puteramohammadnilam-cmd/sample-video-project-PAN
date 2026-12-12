import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Rule, SEASIA, WORLD} from './card';
import {Arc3D, LL, Stamp} from './fxBold';
import {Callout} from './tnb/House3D';
import {CANVAS_H, CANVAS_TOP, CityCanvas, HERO, cityPose, cityProj} from './bbintang/City3D';

// Facts: research/radar_bbintang_ai_facts.md (18 Okt 2026). KL police (Datuk Fadil Marsus, 17 Okt): the viral video of
// Bangladeshis gathering in Bukit Bintang to demand self-rule for Comilla is footage of the 1 Jan 2022 New Year celebration
// there, edited with AI; the chants were about the Comilla issue in 2022; the Yayasan Selangor building behind looks old
// and run-down; no gathering recorded in Bukit Bintang from January to October 2026. Look v2, front cover card layout C.

const BB: LL = [3.1463, 101.7111];
const COMILLA: LL = [23.4607, 91.1809];

const OPEN: [number, number] = [0, 4.4];
const CITY: [number, number] = [4.2, 11.0];
const ARC: [number, number] = [11.2, 15.0];
const ZERO: [number, number] = [15.2, 18.4];
const CARD = 18.6;
const CARD_END = 25.6;
const ASK: [number, number] = [25.8, 28.8];
const DUR = 29.0;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};

// ---------- 0 to 4.4 s: the claim, stamped ----------
const Opening: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OPEN, 0.35, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, right: 64, top: 640, ...chipBox, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>DAKWAAN TULAR</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: C.ink, marginTop: 8}}>Warga Bangladesh berhimpun di Bukit Bintang, tuntut kuasa sendiri untuk Comilla.</div>
      </div>
      <div style={{position: 'absolute', left: 700, top: 860}}>
        <Stamp text="TIDAK BENAR" k={prog(t, 1.6, 1.9, STAMP)} size={46} rot={-7} />
      </div>
    </div>
  );
};

// ---------- 4.2 to 11 s: back to New Year 2022 in Bukit Bintang ----------
const CityBeat: React.FC<{t: number}> = ({t}) => {
  const k = span(t, CITY[0], CITY[1], 0.35);
  if (k <= 0) return null;
  const pose = cityPose(prog(t, 4.4, 11.0, CAMERA));
  const P = cityProj(pose);
  const year = 2026 - 4 * prog(t, 4.8, 6.0, CAMERA);
  const dk = prog(t, 4.6, 5.0, ARRIVE);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const scan = prog(t, 8.7, 9.9);
  const heroPt = P([HERO[0], HERO[1] + 1, HERO[2]]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: C.bg}} />
      <CityCanvas t={t} pose={pose} fire={t - 5.6} heroBeam={prog(t, 6.6, 7.2, ARRIVE)} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP + CANVAS_H - 120, height: 120, background: `linear-gradient(rgba(5,5,5,0), ${C.bg})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP, height: 80, background: `linear-gradient(${C.bg}, rgba(5,5,5,0))`}} />
      {/* when the footage is really from */}
      <div style={{position: 'absolute', left: 64, top: 350, opacity: dk * (1 - prog(t, 10.6, 11.0)), transform: `translateY(${(1 - dk) * 16}px)`, ...chipBox, borderColor: AMBER}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>RAKAMAN ASAL</div>
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 14, marginTop: 6, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER}}>
          <span>1 Jan</span>
          <RollingNumber value={year} digits={4} size={64} color={AMBER} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: C.ink, marginTop: 8}}>Sambutan tahun baharu</div>
      </div>
      <Callout k={c(6.8, 11.0)} x={540} y={910} to={heroPt} text="Polis: bangunan Yayasan Selangor di latar masih lama dan usang" hero />
      {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP + scan * CANVAS_H - 6, height: 12, background: AMBER, boxShadow: `0 0 40px 12px rgba(255,176,0,0.55)`}} /> : null}
      <div style={{position: 'absolute', left: 560, top: 650}}>
        <Stamp text="DISUNTING GUNA AI" k={prog(t, 9.0, 9.3, STAMP) * (1 - prog(t, 10.7, 11.0))} size={38} rot={-6} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 300, opacity: k * prog(t, 4.6, 5.0), fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: LBL}}>3D DARI PETA OSM, BUNGA API ILUSTRASI</div>
    </div>
  );
};

// ---------- 11.2 to 15 s: what the chants were about ----------
const Comilla: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = life(t, ARC);
  if (k <= 0) return null;
  const k2 = prog(t, ARC[0] + 1.2, ARC[0] + 1.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={BB} b={COMILLA} hKm={2600} draw={prog(t, ARC[0] + 0.2, ARC[0] + 1.4, CAMERA)} live t={t} frame={frame} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 810, opacity: k2, transform: `translateY(${(1 - k2) * 16}px)`, ...chipBox, borderColor: AMBER}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>LAUNGAN DALAM VIDEO</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: C.ink, marginTop: 8}}>Isu Comilla di Bangladesh, <span style={{color: AMBER}}>2022</span></div>
      </div>
    </div>
  );
};

// ---------- 15.2 to 18.4 s: nothing recorded this year ----------
const MONTHS = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt'];
const Zero: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ZERO);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 600, opacity: k, ...chipBox, borderColor: AMBER}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>PERHIMPUNAN DI BUKIT BINTANG, 2026</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginTop: 14}}>
        {MONTHS.map((m, i) => {
          const kk = prog(t, ZERO[0] + 0.3 + i * 0.12, ZERO[0] + 0.6 + i * 0.12, ARRIVE);
          return (
            <div key={m} style={{border: '2px solid #3A3A37', padding: '8px 0', textAlign: 'center', opacity: kk, transform: `scale(${0.9 + 0.1 * kk})`}}>
              <div style={{fontFamily: MONO, fontSize: 22, color: LBL}}>{m}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, lineHeight: 1.1}}>0</div>
            </div>
          );
        })}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER, marginTop: 14, opacity: prog(t, ZERO[0] + 1.6, ZERO[0] + 2.0, ARRIVE)}}>Polis: tiada perhimpunan direkod.</div>
    </div>
  );
};

// ---------- 25.8 to 28.8 s: who answers for it ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 640, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>VIDEO INI TULAR BEBERAPA HARI SEBELUM DINAFIKAN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Siapa patut bertanggungjawab bila video AI palsu tular?</div>
    </div>
  );
};

const BbOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening t={p.t} />
    <Comilla {...p} />
    <Ask t={p.t} />
  </div>
);
/** Unblurred layer (the map's speed blur skips it): the 3D city hides the long fly-out, the month strip rides the dive back. */
const BbTop: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <CityBeat t={p.t} />
    <Zero t={p.t} />
  </div>
);

const DoCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.18, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 30, color: PAPER.mid, marginTop: 6}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SEBELUM KONGSI" tag="TIP PAKSI" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, 'PERTAMA', 'Semak tarikh dan tempat asal video.')}
      {row(360, 1.6, 'KEDUA', 'Cari kenyataan polis, atau semak di sebenarnya.my.')}
      {row(560, 2.8, 'KETIGA', 'Tak pasti? Jangan kongsi.')}
      <Band k={ramp(t, 4.4, 4.8)} big="VIDEO LAMA 2022" small="Disunting guna AI, kata Polis Kuala Lumpur." />
    </div>
  );
};

const KL = {lat: 3.114, lon: 101.744, alt: 95, tilt: 26, head: 0};
const MID = {lat: 8.4, lon: 98.0, alt: 20000, tilt: 0, head: 0};
export const bbintang: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'SemakFakta'},
  coverCard: {
    layout: 'C',
    kicker: 'SEMAK FAKTA: DEMO BANGLADESH DI BUKIT BINTANG',
    big: [{w: 'VIDEO'}, {w: 'PALSU', s: 'a'}],
    sub: 'Rakaman tahun baharu 2022, disunting guna AI',
    hero: {kind: 'image', src: 'radar/bbintang_cover.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '18//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 80,
  head: [
    [{w: "'Demo Bangladesh'", s: 'b'}],
    [{w: 'di Bukit Bintang', s: 'b'}],
    [{w: 'PALSU', s: 'a'}],
  ],
  brief: 'Rakaman tahun baharu 2022, disunting guna AI.',
  pill: 'Polis KL',
  sources: [
    'bernama.com/en/crime_courts/news.php?id=2621872',
    'sinarharian.com.my/article/800873',
    'freemalaysiatoday.com/category/nation/2026/10/17/2022-new-year-s-day-video-twisted-into-bangladeshi-protest-in-kl',
  ],
  barcode: ['PAKSI\\RADAR', '18.10.2026', 'BUKIT BINTANG'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_bangladesh.png', maskB: 'asia_malaysia.png', colB: [1, 0.69, 0]},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_kl.png'},
  ],
  cam: [
    {t: 0, ...KL},
    {t: 4.0, ...KL, lat: 3.13, lon: 101.7, alt: 70, tilt: 28},
    {t: 10.6, ...MID},
    {t: ARC[1], ...MID, alt: 19000},
    {t: 17.8, ...KL, alt: 110},
    {t: CARD_END, ...KL, alt: 120},
    {t: DUR, ...KL, lat: 3.13, alt: 105},
  ],
  fillAlt: [60, 20000],
  hl: {
    'sel15_kl.png': (t) => 0.55 * (span(t, 0.2, 4.6, 0.4) + span(t, 15.4, DUR - 0.6, 0.5)),
    'asia_bangladesh.png': (t) => 0.6 * span(t, 11.0, 15.2, 0.5),
    'asia_malaysia.png': (t) => 0.35 * span(t, 11.0, 15.2, 0.5),
  },
  badges: [],
  pins: [
    {lat: BB[0], lon: BB[1], from: 0.4, to: 4.2, label: 'Bukit Bintang', tone: 'amber', side: 'left'},
    {lat: COMILLA[0], lon: COMILLA[1], from: 11.8, to: 15.0, label: 'COMILLA', sub: 'BANGLADESH', side: 'left', icon: 'flag_bangladesh_pd.svg'},
    {lat: BB[0], lon: BB[1], from: 11.5, to: 15.0, label: 'KUALA LUMPUR', side: 'right', icon: 'flag_malaysia_pd.svg'},
  ],
  overlay: BbOverlay,
  top: BbTop,
  hits: [1.6, 4.2, 9.0],
  card: {from: CARD, to: CARD_END, credit: 'TIP PAKSI. FAKTA: POLIS KUALA LUMPUR VIA BERNAMA, SINAR HARIAN, FMT', Body: DoCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.6, sfx: 'impact', vol: 0.6},
    {at: 4.2, sfx: 'whoosh', vol: 0.45},
    {at: 4.8, sfx: 'decode', vol: 0.3},
    {at: 5.6, sfx: 'impact', vol: 0.35},
    {at: 6.3, sfx: 'impact', vol: 0.3},
    {at: 7.1, sfx: 'impact', vol: 0.3},
    {at: 6.8, sfx: 'ping', vol: 0.35},
    {at: 8.7, sfx: 'whoosh', vol: 0.3},
    {at: 9.0, sfx: 'impact', vol: 0.55},
    {at: ARC[0] + 0.2, sfx: 'whoosh', vol: 0.35},
    {at: ARC[0] + 1.2, sfx: 'ping', vol: 0.35},
    ...[0, 1, 2, 3, 4].map((i) => ({at: ZERO[0] + 0.3 + i * 0.24, sfx: 'blip', vol: 0.25})),
    {at: ZERO[0] + 1.6, sfx: 'ping', vol: 0.35},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarBbintangAi = makeRadar(bbintang);
