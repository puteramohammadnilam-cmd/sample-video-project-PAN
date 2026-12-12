import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Arc3D, LL} from './fxBold';

// Facts: research/radar_mas_sambung_facts.md (v2 section, 17 Okt 2026). MAS flies to Jeddah and Madinah again from 18 Okt,
// but Wisma Putra's advice (14 Okt: postpone non-urgent travel to Saudi; 12 Okt, Tok Mat: postpone umrah for now) has no
// notice of being lifted as of 17 Okt. Riyadh's airport was attacked and has had no commercial flight since 10 Okt; Jeddah's
// is operating. v3 after the plain-viewer review (memory feedback-review-lessons): the why on screen, the umrah answer,
// Malaysia and Saudi both in frame, numbers with sentences, a slower 2-row card. Look v2, front cover card layout C.

const KUL: LL = [2.7456, 101.7099];
const JHB: LL = [1.6413, 103.6697];
const JED: LL = [21.6796, 39.1565];
const MED: LL = [24.5534, 39.7051];
const RUH: LL = [24.9576, 46.6988];

const OPEN: [number, number] = [0, 4.8];
const WHY: [number, number] = [6.8, 9.6];
const FAR: [number, number] = [9.8, 12.4];
const UMRAH: [number, number] = [12.6, 15.6];
const CARD = 15.8;
const CARD_END = 24.0;
const ASK: [number, number] = [24.2, 28.0];
const DUR = 28;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};

/** MAS routes light up from Malaysia; gone before the Saudi scenes so nothing crosses their labels. */
const Routes: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = span(t, 0, 5.2, 0.4);
  if (k <= 0) return null;
  const draw = (a: number) => ramp(t, a, a + 1.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={JHB} b={JED} hKm={1700} draw={draw(0.35)} live t={t} frame={frame} thin />
      <Arc3D proj={proj} a={JHB} b={MED} hKm={2100} draw={draw(0.45)} live t={t} frame={frame} thin />
      <Arc3D proj={proj} a={KUL} b={MED} hKm={2500} draw={draw(0.25)} live t={t} frame={frame} />
      <Arc3D proj={proj} a={KUL} b={JED} hKm={1900} draw={draw(0.15)} ride={0.02 + 0.98 * prog(t, 1.0, 4.6, ARRIVE)} live t={t} frame={frame} />
    </div>
  );
};

/** One official signal per row: MAS says fly, Wisma Putra says postpone (the amber hero). */
const Signal: React.FC<{k: number; icon: string; iconBg: string; who: string; line: string; tag: string; hero?: boolean}> = ({k, icon, iconBg, who, line, tag, hero}) => (
  <div style={{opacity: k, transform: `translateX(${(1 - k) * -30}px)`, ...chipBox, display: 'flex', alignItems: 'center', gap: 16, borderColor: hero ? AMBER : '#3A3A37'}}>
    <div style={{width: 72, height: 72, borderRadius: '50%', background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden'}}>
      <Img src={staticFile(`shared/assets/${icon}`)} style={{width: 50, height: 50, objectFit: 'contain'}} />
    </div>
    <div style={{flex: 1}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>{who}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.15, color: C.ink, marginTop: 2}}>{line}</div>
    </div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: hero ? C.bg : C.ink, background: hero ? AMBER : 'transparent', border: hero ? 'none' : `2px solid ${C.ink}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>{tag}</div>
  </div>
);
const Signals: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OPEN, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 690, opacity: k, display: 'flex', flexDirection: 'column', gap: 12}}>
      <Signal k={prog(t, 0.3, 0.7, ARRIVE)} icon="logo_mas_kite.svg" iconBg="#F2F1EC" who="MALAYSIA AIRLINES" line="Jeddah, Madinah mulai 18 Okt" tag="TERBANG" />
      <Signal k={prog(t, 1.8, 2.2, ARRIVE)} icon="flag_malaysia_pd.svg" iconBg="#0B0B0A" who="WISMA PUTRA" line="Umrah, tangguh dulu" tag="TANGGUH" hero />
    </div>
  );
};

/** A plain sentence chip for the Saudi scenes. */
const Say: React.FC<{k: number; kicker: string; line: React.ReactNode; small?: string; top: number; left?: number}> = ({k, kicker, line, small, top, left = 64}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left, right: 64, top, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>{kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.12, color: C.ink, marginTop: 6}}>{line}</div>
      {small ? <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: LBL, marginTop: 8}}>{small}</div> : null}
    </div>
  ) : null;

/** Riyadh to Jeddah and Madinah, drawn when the "far away" scene starts. */
const Legs: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const k = life(t, FAR);
  if (k <= 0) return null;
  const r = proj(...RUH);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {[JED, MED].map((to, i) => {
        const p = proj(...to);
        const d = prog(t, FAR[0] + 0.1 + i * 0.3, FAR[0] + 0.8 + i * 0.3, ARRIVE);
        return <line key={i} x1={r.x} y1={r.y} x2={r.x + (p.x - r.x) * d} y2={r.y + (p.y - r.y) * d} stroke={C.ink} strokeWidth={3} strokeDasharray="10 9" />;
      })}
    </svg>
  );
};

const Saudi: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => (
  <>
    <Legs t={t} proj={proj} />
    <Say k={life(t, WHY)} top={690} kicker="KENAPA?" line={<>Lapangan terbang Riyadh <span style={{color: AMBER}}>diserang</span>.</>} small="Tiada penerbangan komersial sejak 10 Okt." />
    <Say k={life(t, FAR)} top={760} left={440} kicker="JEDDAH" line="Lapangan terbang beroperasi." small="MAS mula semula 18 Okt." />
    <Say k={life(t, UMRAH)} top={640} kicker="UMRAH?" line={<>Menteri Luar: <span style={{color: AMBER}}>tangguh dulu</span> buat sementara.</>} small="Nasihat 14 Okt: tangguh perjalanan yang tidak mendesak ke Arab Saudi." />
  </>
);

/** Last beat: the open question. */
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 660, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>SETAKAT 17 OKT, NASIHAT ITU BELUM DITARIK BALIK</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Bila patut Wisma Putra semak semula nasihat tangguh umrah?</div>
    </div>
  );
};

const MasMap: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Routes {...p} />
    <Signals t={p.t} />
    <Saudi t={p.t} proj={p.proj} />
    <Ask t={p.t} />
  </div>
);

const DoCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: React.ReactNode, small: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.18, marginTop: 10}}>{body}</div>
        <div style={{fontFamily: SANS, fontSize: 28, color: PAPER.mid, marginTop: 8}}>{small}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="APA PATUT BUAT" tag="17 OKT" t={t} frame={frame} />
      <Rule />
      {row(210, 0.4, 'TIKET MAS 12 HINGGA 17 OKT BATAL?', <>Full refund, atau tukar tarikh tanpa caj dalam 30 hari.</>, 'My Booking atau 1 300 88 3000')}
      {row(520, 2.4, 'SUDAH DI ARAB SAUDI?', <>Daftar e-Konsular supaya kedutaan boleh hubungi anda.</>, 'Laman e-Konsular Kementerian Luar')}
      <Band k={ramp(t, 4.6, 5.0)} big="TANYA AGENSI" small="Beli pakej umrah? Semak dengan agensi sebelum bertolak." />
    </div>
  );
};

const WIDE = {lat: 2.7, lon: 70.4, alt: 36000, tilt: 4, head: 0};
const SAUDI_POSE = {lat: 24.5, lon: 44.2, alt: 4200, tilt: 14, head: 0};
export const mas3: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Umrah'},
  coverCard: {
    layout: 'C',
    kicker: 'MAS TERBANG 18 OKT, TAPI',
    big: [{w: 'TANGGUH', s: 'a'}, {w: 'DULU'}],
    sub: 'kata Wisma Putra',
    hero: {
      kind: 'map',
      pose: {lat: 23.6, lon: 43.0, alt: 4200, tilt: 10},
      hl: {'me_saudi.png': 1, 'asia_saudi.png': 1},
    },
  },
  dur: DUR,
  date: '17//OKT//2026',
  tag: 'TERKINI',
  headSize: 84,
  head: [
    [{w: 'MAS terbang,', s: 'b'}],
    [{w: 'Wisma Putra kata', s: 'b'}],
    [{w: 'tangguh', s: 'a'}, {w: 'dulu', s: 'b'}],
  ],
  brief: 'Ada penerbangan. Tapi kerajaan nasihat tangguh umrah.',
  pill: 'MAS, Wisma Putra',
  sources: [
    'bernama.com/bm/am/news.php?id=2621672',
    'berita.rtm.gov.my (Kementerian Luar, 14 Okt)',
    'aerocorner.com (Riyadh NOTAM, 17 Okt)',
  ],
  barcode: ['PAKSI\\RADAR', '17.10.2026', 'KUL/JED/MED/RUH'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_saudi.png', maskB: 'asia_malaysia.png'},
    {tex: 'mideast.jpg', box: [34, 10, 60, 34], maskA: 'me_saudi.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
  ],
  cam: [
    {t: 0, ...WIDE},
    {t: 4.6, ...WIDE, lat: 3.5, lon: 69.5, alt: 34500},
    {t: 7.2, ...SAUDI_POSE},
    {t: 12.4, ...SAUDI_POSE, lat: 24.55, alt: 4100, tilt: 15, head: 2}, // near still: the why and the distances
    {t: 15.6, ...SAUDI_POSE, lat: 24.6, lon: 44.0, alt: 4300},
    {t: CARD_END, ...WIDE},
    {t: 26.0, ...WIDE, lat: 2.2, lon: 71.2, alt: 35000},
    {t: DUR, ...WIDE},
  ],
  fillAlt: [5000, 20000],
  hl: {
    'asia_malaysia.png': light(0.3, 4.6),
    'seasia_malaysia.png': light(0.3, 4.6),
    'asia_saudi.png': light(4.4, CARD),
    'me_saudi.png': light(5.2, CARD),
  },
  badges: [],
  pins: [
    {lat: RUH[0], lon: RUH[1], from: 6.9, to: 12.4, label: 'RIYADH', sub: 'DITUTUP', side: 'right'},
    {lat: JED[0], lon: JED[1], from: 9.9, to: 12.4, label: 'JEDDAH', sub: '852 KM DARI RIYADH', side: 'right', tone: 'ink'},
    {lat: MED[0], lon: MED[1], from: 10.2, to: 12.4, label: 'MADINAH', sub: '708 KM DARI RIYADH', side: 'right', tone: 'ink'},
  ],
  overlay: MasMap,
  hits: [1.8, WHY[0]],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MAS VIA BERNAMA, KEMENTERIAN LUAR VIA RTM', Body: DoCard},
  cues: [
    {at: 0.15, sfx: 'whoosh', vol: 0.35},
    {at: 0.3, sfx: 'ping', vol: 0.4},
    {at: 1.1, sfx: 'flyby', vol: 0.4},
    {at: 1.8, sfx: 'impact', vol: 0.55},
    {at: 4.6, sfx: 'whoosh', vol: 0.35},
    {at: WHY[0], sfx: 'impact', vol: 0.55},
    {at: FAR[0], sfx: 'ping', vol: 0.35},
    {at: UMRAH[0], sfx: 'ping', vol: 0.4},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
    {at: 26.0, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarMasSambungV2 = makeRadar(mas3);
