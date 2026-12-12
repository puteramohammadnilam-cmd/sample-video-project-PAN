import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Arc3D, FlapBoard, LL} from './fxBold';

// Facts: research/radar_mas_sambung_facts.md (17 Okt 2026). Follow-up to the 384K RADAR of 13 Okt: MAS flies to and from
// Jeddah and Madinah again from 18 Okt after a safety and operational risk review (Bernama 17 Okt). People hit by the
// 12 to 17 Okt cancellations keep a full refund or a free date change within 30 days (MAG release). Look v2.

const KUL: LL = [2.7456, 101.7099];
const JHB: LL = [1.6413, 103.6697];
const JED: LL = [21.6796, 39.1565];
const MED: LL = [24.5534, 39.7051];

const OPEN: [number, number] = [0, 3.4];
const SAUDI: [number, number] = [6.0, 8.8];
const CARD = 9.0;
const CARD_END = 16.2;
const END: [number, number] = [16.4, 20.6];
const DUR = 22;
const LAND = 6.4;

/** In with ARRIVE, out with LEAVE (one scene at a time). */
const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 20px', boxSizing: 'border-box'};

/** The four routes come back: amber arcs drawn from Malaysia, a plane rides KL to Jeddah and lands. */
const Routes: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = span(t, 0, CARD + 0.2, 0.3);
  if (k <= 0) return null;
  const draw = (a: number) => ramp(t, a, a + 1.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={JHB} b={JED} hKm={1700} draw={draw(0.35)} live t={t} frame={frame} thin />
      <Arc3D proj={proj} a={JHB} b={MED} hKm={2100} draw={draw(0.45)} live t={t} frame={frame} thin />
      <Arc3D proj={proj} a={KUL} b={MED} hKm={2500} draw={draw(0.25)} live t={t} frame={frame} />
      <Arc3D proj={proj} a={KUL} b={JED} hKm={1900} draw={draw(0.15)} ride={0.02 + 0.98 * prog(t, 1.0, LAND, ARRIVE)} live t={t} frame={frame} />
    </div>
  );
};

const Opening: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OPEN, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 80, top: 790, width: 560, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox, display: 'flex', gap: 16, alignItems: 'center'}}>
      <div style={{width: 76, height: 76, borderRadius: '50%', background: '#F2F1EC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <Img src={staticFile('shared/assets/logo_mas_kite.svg')} style={{width: 54, height: 54, objectFit: 'contain'}} />
      </div>
      <div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>MALAYSIA AIRLINES, 17 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.12, color: C.ink, marginTop: 4}}>Sambung semula selepas semakan keselamatan</div>
      </div>
    </div>
  );
};

/** At Jeddah and Madinah: what the cancelled passengers get. */
const Refund: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SAUDI);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 520, right: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>DIBATALKAN 12 HINGGA 17 OKT?</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: AMBER, marginTop: 6}}>Full refund</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.2, color: C.ink, marginTop: 4}}>atau tukar tarikh tanpa caj dalam 30 hari</div>
    </div>
  );
};

/** Last beat: where to check. */
const End: React.FC<{t: number}> = ({t}) => {
  const k = life(t, END);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>SEBELUM KE LAPANGAN TERBANG</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.08, color: AMBER, marginTop: 8}}>Semak My Booking</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.25, color: C.ink, marginTop: 8}}>Kemas kini nombor telefon. Beli melalui ejen? Hubungi ejen anda.</div>
      <div style={{fontFamily: MONO, fontSize: 24, color: LBL, marginTop: 10}}>Live Chat atau 1 300 88 3000</div>
    </div>
  );
};

const MasMap: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Routes {...p} />
    <Opening t={p.t} />
    <Refund t={p.t} />
    <End t={p.t} />
  </div>
);

const MasCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="PAPAN BERLEPAS" tag="MULAI 18 OKT" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 50, top: 196}}>
      <FlapBoard
        t={t}
        frame={frame}
        rows={[
          {from: 'KL/JB', to: 'JEDDAH', status: 'DISAMBUNG', ok: true},
          {from: 'KL/JB', to: 'MADINAH', status: 'DISAMBUNG', ok: true},
          {from: 'JEDDAH', to: 'KL/JB', status: 'DISAMBUNG', ok: true},
          {from: 'MADINAH', to: 'KL/JB', status: 'DISAMBUNG', ok: true},
        ]}
      />
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 520, fontFamily: SANS, fontSize: 30, lineHeight: 1.3, opacity: ramp(t, 2.2, 2.5)}}>
      Penerbangan berjadual disambung semula selepas <b>semakan keselamatan dan penilaian risiko operasi</b>. Batal sebelum ini: 12 hingga 17 Okt.
    </div>
    <Band k={ramp(t, 3.4, 3.8)} big="SEMAK JADUAL" small="My Booking di laman web atau aplikasi MAS, Live Chat, 1 300 88 3000" />
  </div>
);

const WIDE = {lat: 14, lon: 71, alt: 28000, tilt: 4, head: 0};
const SAUDI_POSE = {lat: 23.0, lon: 40.3, alt: 2600, tilt: 16, head: 0};
export const mas2: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Umrah'},
  coverCard: {
    layout: 'B',
    kicker: 'MALAYSIA AIRLINES, 17 OKT',
    big: [{w: 'TERBANG'}, {w: 'SEMULA', s: 'a'}],
    sub: 'Jeddah dan Madinah, mulai 18 Okt',
    hero: {kind: 'image', src: 'shared/assets/mas_a330neo_9m-mno_2026_ccbysa.jpg', w: 1000, top: 960, rot: -2},
  },
  dur: DUR,
  date: '17//OKT//2026',
  tag: 'TERKINI',
  headSize: 88,
  head: [
    [{w: 'Jeddah, Madinah:', s: 'b'}],
    [{w: 'MAS terbang', s: 'b'}],
    [{w: 'semula', s: 'b'}, {w: '18 Okt', s: 'a'}],
  ],
  brief: 'Selepas batal 12 hingga 17 Okt. Semak My Booking dan kemas kini nombor telefon.',
  pill: 'MAS via Bernama',
  sources: [
    'bernama.com/bm/am/news.php?id=2621672',
    'bernama.com/en/general/news.php?id=2621652',
    'malaysiaaviationgroup.com.my (notis pembatalan 12 hingga 17 Okt)',
  ],
  barcode: ['PAKSI\\RADAR', '17.10.2026', 'KUL/JHB/JED/MED'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_saudi.png', maskB: 'asia_malaysia.png'},
    {tex: 'mideast.jpg', box: [34, 10, 60, 34], maskA: 'me_saudi.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
  ],
  cam: [
    {t: 0, ...WIDE},
    {t: 3.4, ...WIDE, lat: 15, lon: 68, alt: 26000},
    {t: 6.0, ...SAUDI_POSE},
    {t: 8.8, ...SAUDI_POSE, lat: 23.1, alt: 2500, tilt: 18, head: 3}, // near still while the pins land
    {t: CARD_END, ...WIDE},
    {t: 20.0, ...WIDE, lat: 13, lon: 74, alt: 27000},
    {t: DUR, ...WIDE},
  ],
  fillAlt: [5000, 20000],
  hl: {
    'asia_malaysia.png': light(0.3, CARD),
    'seasia_malaysia.png': light(0.3, CARD),
    'asia_saudi.png': light(3.6, CARD),
    'me_saudi.png': light(4.4, CARD),
  },
  badges: [],
  pins: [
    {lat: MED[0], lon: MED[1], from: 6.0, to: 8.8, label: 'MADINAH', sub: 'MULAI 18 OKT', side: 'left'},
    {lat: JED[0], lon: JED[1], from: LAND, to: 8.8, label: 'JEDDAH', sub: 'MULAI 18 OKT', side: 'right'},
  ],
  overlay: MasMap,
  hits: [LAND],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MALAYSIA AIRLINES VIA BERNAMA, 17 OKT 2026', Body: MasCard},
  cues: [
    {at: 0.15, sfx: 'whoosh', vol: 0.35},
    {at: 1.0, sfx: 'flyby', vol: 0.45},
    {at: 3.4, sfx: 'whoosh', vol: 0.35},
    {at: 6.0, sfx: 'ping', vol: 0.4},
    {at: LAND, sfx: 'impact', vol: 0.55},
    ...cardCues(CARD, CARD_END),
    {at: END[0] + 0.2, sfx: 'ping', vol: 0.35},
    {at: 20.6, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarMasSambung = makeRadar(mas2);
