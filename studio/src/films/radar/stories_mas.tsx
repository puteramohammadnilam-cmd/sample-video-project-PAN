import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, EmblemChip, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {LightColumn} from './fx3d';
import {Arc3D, DayStrip, FlapBoard, LL} from './fxBold';

// Facts: research/radar_mas_jeddah_facts.md (checked 13 Okt 2026, ~20:30). MAS statement via Bernama: all KL & JB flights
// to/from Jeddah and Madinah cancelled 12–17 Okt as a precaution; refund or free rebooking within 30 days; Doha still flying.
// Music version: the user's own "Skins (Slowed + Reverb)" (108.5 BPM). Its drop (35.39 s in the file) lands as the camera
// reaches Malaysia (2.4 s); the key hits sit on its bar lines (2.4 + k × 2.213 s).

const KUL: LL = [2.7456, 101.7099];
const JHB: LL = [1.6413, 103.6697];
const JED: LL = [21.6796, 39.1565];
const MED: LL = [24.5534, 39.7051];
const DOH: LL = [25.2731, 51.6081];

const BEAT = 0.5532;
const beat = (k: number) => 2.4 + k * BEAT;
const CUT = beat(10); // 7.93: routes cancelled
const RUH_HIT = beat(16); // 11.25
const PHOTO = beat(22); // 14.57
const CARD = beat(26); // 16.78
const CARD_END = beat(38); // 23.42
const DUR = 27;

/** Anadolu tally via Bernama (5–11 Okt): attacks per Saudi airport. Jeddah and Madinah are not on it. */
const HIT = [
  {key: 'ruh', lat: 24.9576, lon: 46.6988, n: 5, value: '5×', label: 'RIYADH', at: RUH_HIT},
  {key: 'dmm', lat: 26.4712, lon: 49.7979, n: 2, value: '2×', label: 'DAMMAM', at: beat(17)},
  {key: 'ahb', lat: 18.2404, lon: 42.6566, n: 1, value: '1× SETIAP', label: 'ABHA · JAZAN · NAJRAN', at: beat(18)},
  {key: 'giz', lat: 16.9011, lon: 42.5858, n: 1, value: '1× SETIAP', label: 'ABHA · JAZAN · NAJRAN', at: beat(18) + 0.12},
  {key: 'eam', lat: 17.6114, lon: 44.4192, n: 1, value: '1× SETIAP', label: 'ABHA · JAZAN · NAJRAN', at: beat(18) + 0.24},
] as const;
const COL_KM = 45; // per attack
// Riyadh labels at its tip; Dammam and the southern trio use rail slots (tuned on stills) so nothing sits under the scope logo.
const SLOTS: Record<string, {x: number; y: number} | undefined> = {ruh: undefined, dmm: {x: 905, y: 500}, ahb: {x: 250, y: 700}, giz: {x: 250, y: 700}, eam: {x: 250, y: 700}};

const RouteMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const routes = span(t, 5.0, 10.4, 0.4);
  const draw = (a: number) => ramp(t, a, a + 2.0);
  const cut = (a: number) => ramp(t, a, a + 0.35);
  const ride = (a: number, b: number) => ramp(t, a, b) * 0.55;
  const rideK = 1 - ramp(t, CUT, CUT + 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      {routes > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: routes}}>
          <Arc3D proj={proj} a={JHB} b={JED} hKm={1700} draw={draw(5.35)} cut={cut(CUT + 0.12)} t={t} frame={frame} thin stamp="BATAL" stampAt={0.7} />
          <Arc3D proj={proj} a={JHB} b={MED} hKm={2100} draw={draw(5.45)} cut={cut(CUT + 0.18)} t={t} frame={frame} thin stamp="BATAL" stampAt={0.22} />
          <Arc3D proj={proj} a={KUL} b={JED} hKm={1900} draw={draw(5.17)} ride={t < CUT + 0.3 ? 0.02 + ride(5.4, CUT) : undefined} rideK={rideK} cut={cut(CUT)} t={t} frame={frame} stamp="BATAL" stampAt={0.55} />
          <Arc3D proj={proj} a={KUL} b={MED} hKm={2500} draw={draw(5.25)} ride={t < CUT + 0.3 ? 0.02 + ride(5.5, CUT) * 0.95 : undefined} rideK={rideK} cut={cut(CUT + 0.06)} t={t} frame={frame} stamp="BATAL" stampAt={0.38} />
          <Arc3D proj={proj} a={KUL} b={DOH} hKm={1500} draw={draw(5.6)} ride={t < 9.6 ? 0.02 + 0.98 * ramp(t, 5.8, 9.4) : undefined} live={t > 7.6} t={t} frame={frame} tag="DOHA: MASIH TERBANG" tagK={ramp(t, 8.5, 8.9)} />
        </div>
      ) : null}
      <SaudiStrikes t={t} frame={frame} proj={proj} />
    </div>
  );
};

const SaudiStrikes: React.FC<{t: number; frame: number; proj: OverlayProps['proj']}> = ({t, frame, proj}) => {
  const k = span(t, 10.6, PHOTO + 0.1, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {HIT.map((h) => (
        <LightColumn key={h.key} base={proj(h.lat, h.lon)} top={proj(h.lat, h.lon, h.n * COL_KM)} k={ramp(t, h.at, h.at + 0.8)} t={t} value={h.value} label={h.label} frame={frame} slot={SLOTS[h.key]} />
      ))}
      <HeaderChip t={t} frame={frame} />
    </div>
  );
};

/** Top rail headline for the Saudi beat: the tally, with the Saudi emblem. */
const HeaderChip: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = ramp(t, 10.9, 11.5);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 112, top: 316, transform: `translateY(${(1 - k) * -20}px)`, opacity: k, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 16px 6px 6px', fontFamily: MONO, whiteSpace: 'nowrap'}}>
      <EmblemChip src="emblem_saudi_pd.svg" size={70} k={k} />
      <div>
        <div style={{fontSize: 30, fontWeight: 800, color: AMBER, lineHeight: 1}}>{decode('10 SERANGAN · 5 LAPANGAN', k, frame, 97)}</div>
        <div style={{fontSize: 17, color: C.ink, marginTop: 6, letterSpacing: 1}}>ARAB SAUDI · 5–11 OKT · 20 MAUT (ANADOLU)</div>
      </div>
    </div>
  );
};

const MasCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="PAPAN BERLEPAS" tag="MAS · 13 OKT" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 50, top: 196}}>
      <FlapBoard
        t={t}
        frame={frame}
        rows={[
          {from: 'KL/JB', to: 'JEDDAH', status: 'BATAL'},
          {from: 'KL/JB', to: 'MADINAH', status: 'BATAL'},
          {from: 'JEDDAH', to: 'KL/JB', status: 'BATAL'},
          {from: 'MADINAH', to: 'KL/JB', status: 'BATAL'},
          {from: 'KL', to: 'DOHA', status: 'BEROPERASI', ok: true},
        ]}
      />
    </div>
    <div style={{position: 'absolute', left: 64, top: 556, fontSize: 22, fontWeight: 800, letterSpacing: 2, opacity: ramp(t, 2.1, 2.4)}}>
      DIBATALKAN <span style={{background: AMBER, padding: '0 8px'}}>12–17 OKT</span> <span style={{color: PAPER.mid, fontWeight: 400}}>· setakat ini</span>
    </div>
    <div style={{position: 'absolute', left: 64, top: 600, opacity: ramp(t, 2.2, 2.5)}}>
      <DayStrip t={t} at={2.4} days={[{d: '12', w: 'ISN'}, {d: '13', w: 'SEL'}, {d: '14', w: 'RAB'}, {d: '15', w: 'KHA'}, {d: '16', w: 'JUM'}, {d: '17', w: 'SAB'}]} />
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 742, fontSize: 21, lineHeight: 1.3, opacity: ramp(t, 3.4, 3.7)}}>
      Langkah berjaga-jaga selepas siri serangan di lapangan terbang Saudi. <b>Jeddah & Madinah tidak diserang.</b>
    </div>
    <Band k={ramp(t, 3.9, 4.25)} big="REFUND PENUH" small="atau tukar tarikh percuma dalam 30 hari dari tarikh asal · My Booking · 1 300 88 3000" />
  </div>
);

const mas: Story = {
  dur: DUR,
  date: '13//OKT//2026',
  tag: 'DUNIA → MALAYSIA',
  headSize: 60,
  head: [
    [{w: 'MAS BATAL', s: 'a'}, {w: 'SEMUA', s: 'b'}],
    [{w: 'KE JEDDAH &', s: 'b'}, {w: 'MADINAH', s: 'a'}],
    [{w: '12–17 OKT', s: 'a'}, {w: 'SETAKAT INI'}],
  ],
  brief: 'MAS batal semua penerbangan KL & JB ke/dari Jeddah dan Madinah, 12–17 Okt, langkah berjaga-jaga selepas serangan di lapangan terbang Saudi. Refund penuh atau tukar tarikh percuma dalam 30 hari. Doha masih beroperasi.',
  pill: 'MAS via Bernama',
  sources: [
    'utusan.com.my/nasional/2026/10/malaysia-airlines-batal-penerbangan-ke-jeddah-dan-madinah/',
    'mediaselangor.com/en/2026/10/400986',
    'bernama.com/en/world/news.php?id=2618857',
  ],
  barcode: ['PAKSI\\RADAR', '13.10.2026', 'KUL/JHB/JED/MED'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_saudi.png', maskB: 'asia_malaysia.png'},
    {tex: 'mideast.jpg', box: [34, 10, 60, 34], maskA: 'me_saudi.png', maskB: 'me_qatar.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
  ],
  cam: [
    {t: 0, lat: 15, lon: 90, alt: 26000},
    {t: 2.4, lat: 3.6, lon: 102.4, alt: 4200, tilt: 15},
    {t: 4.6, lat: 3.5, lon: 102.2, alt: 4000, tilt: 18, head: -3},
    {t: 7.4, lat: 16, lon: 71, alt: 27000},
    {t: 9.1, lat: 16.5, lon: 70, alt: 26000},
    {t: 11.4, lat: 21.6, lon: 43.0, alt: 6200, tilt: 14},
    {t: PHOTO, lat: 21.65, lon: 43.0, alt: 5900, tilt: 18, head: 3},
    {t: CARD_END - 0.6, lat: 3.6, lon: 102.4, alt: 4200, tilt: 15},
    {t: 25.4, lat: 3.7, lon: 102.4, alt: 4500, tilt: 12},
    {t: DUR, lat: 15, lon: 90, alt: 26000},
  ],
  fillAlt: [5000, 20000],
  hl: {
    'asia_malaysia.png': (t) => light(1.0, 7.0)(t) + light(CARD_END, 25.6)(t),
    'seasia_malaysia.png': (t) => light(1.0, 7.0)(t) + light(CARD_END, 25.6)(t),
    'asia_saudi.png': light(6.6, PHOTO),
    'me_saudi.png': light(10.4, PHOTO),
    'me_qatar.png': light(8.2, PHOTO),
  },
  badges: [
    {lat: 4.4, lon: 105.6, on: [[2.45, 4.9]], label: 'MALAYSIA AIRLINES', sub: 'BATAL 12–17 OKT', img: {src: 'logo_mas_kite.svg', fit: 'emblem'}},
    {lat: 4.4, lon: 105.6, on: [[CARD_END + 0.05, 25.9]], label: 'PENUMPANG MAS', big: '30', unit: 'HARI', sub: 'TUKAR TARIKH PERCUMA', icon: 'logo_mas_kite.svg', slam: true},
  ],
  pins: [
    {lat: KUL[0], lon: KUL[1], from: 2.6, to: 5.3, label: 'KLIA', sub: 'KUALA LUMPUR', side: 'left', icon: 'flag_malaysia_pd.svg'},
    {lat: JHB[0], lon: JHB[1], from: 2.95, to: 5.3, label: 'SENAI', sub: 'JOHOR BAHRU', side: 'right'},
    {lat: JED[0], lon: JED[1], from: 11.7, to: PHOTO, label: 'JEDDAH', sub: 'TIDAK DISERANG', side: 'right', tone: 'ink'},
    {lat: MED[0], lon: MED[1], from: 12.0, to: PHOTO, label: 'MADINAH', sub: 'TIDAK DISERANG', side: 'right', tone: 'ink'},
  ],
  hits: [CUT, RUH_HIT, CARD_END],
  overlay: RouteMap,
  photo: {from: PHOTO, to: CARD, src: 'mas_a330neo_9m-mno_2026_ccbysa.jpg', tag: 'MALAYSIA AIRLINES · FOTO FAIL', credit: 'FOTO FAIL 2026: BAHNFREND · CC BY-SA 4.0'},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MAS VIA BERNAMA · 13 OKT 2026', Body: MasCard},
  cues: [
    {at: 2.4, sfx: 'impact', vol: 0.5},
    {at: 2.6, sfx: 'ping', vol: 0.45},
    {at: 2.95, sfx: 'blip', vol: 0.35},
    {at: 4.7, sfx: 'whoosh', vol: 0.4},
    {at: 5.4, sfx: 'flyby', vol: 0.5},
    {at: CUT, sfx: 'impact', vol: 0.7},
    {at: CUT + 0.12, sfx: 'decode', vol: 0.3},
    {at: 8.5, sfx: 'blip', vol: 0.4},
    {at: 9.2, sfx: 'whoosh', vol: 0.35},
    {at: RUH_HIT, sfx: 'impact', vol: 0.65},
    {at: beat(17), sfx: 'impact', vol: 0.4},
    {at: beat(18), sfx: 'impact', vol: 0.35},
    {at: 11.7, sfx: 'ping', vol: 0.35},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END),
    {at: CARD + 0.9, sfx: 'type', vol: 0.3},
    {at: CARD + 2.4, sfx: 'blip', vol: 0.3},
    {at: CARD_END, sfx: 'impact', vol: 0.6},
    {at: 25.5, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarMas = makeRadar(mas);
export const RadarMasSkins = makeRadar({...mas, music: {src: 'user/skins_slowed_reverb.mp3', start: 35.39 - 2.4, vol: 0.6}});
