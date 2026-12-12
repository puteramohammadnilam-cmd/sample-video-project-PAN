import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {KmRing, LightningBolt, Pictogram, Rain, StormClouds, offsetKm} from './fxWeather';

// Facts: research/radar_petir_pasirmas_facts.md (checked 13 Okt 2026). Somber story: no name or photo of the boy on screen,
// no phonk. The strike point and storm centre are illustrative points inside Pasir Mas district.

const STRIKE = {lat: 6.03, lon: 102.13};
const STORM = {lat: 6.07, lon: 102.2};
const RING_KM = 16; // MetMalaysia: kilat boleh menyambar sehingga 16 km dari pusat ribut petir
const EDGE_ANG = -110; // where the second (illustrative) bolt lands on the ring
const BOLT1 = 4.3;
const BOLT2 = 10.2;

/** Bolt flicker 0..1 for the sheet-lightning glow in the clouds. */
const flickAt = (t: number) => (t < 0 || t > 0.5 ? 0 : t < 0.08 ? 1 : t < 0.14 ? 0.2 : t < 0.24 ? 0.95 : 1 - (t - 0.24) / 0.26);

/** Sky under the pins and badges: clouds that light up with each bolt, and rain. */
const PetirSky: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const b1 = flickAt(t - BOLT1);
  const b2 = flickAt(t - BOLT2);
  const litX = b1 >= b2 ? proj(STRIKE.lat, STRIKE.lon).x : proj(...offsetKm(STORM.lat, STORM.lon, RING_KM, EDGE_ANG)).x;
  return (
    <>
      <StormClouds t={t} k={span(t, 2.2, 14.4, 0.8) * vis} lit={Math.max(b1, b2 * 0.7)} litX={litX} />
      <Rain t={t} k={span(t, 2.8, 14.4, 0.8) * vis} />
    </>
  );
};

const PetirMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const ringK = ramp(t, 8.0, 9.2) * (1 - ramp(t, 11.2, 11.6));
  const edge = proj(...offsetKm(STORM.lat, STORM.lon, RING_KM, EDGE_ANG));
  const centre = proj(STORM.lat, STORM.lon);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <KmRing proj={proj} lat={STORM.lat} lon={STORM.lon} km={RING_KM} k={ringK} ang={EDGE_ANG} label="ZON BAHAYA KILAT" sub="HINGGA 16 KM DARI PUSAT RIBUT" frame={frame} />
      {ringK > 0 ? (
        <div style={{position: 'absolute', left: centre.x, top: centre.y - 16, transform: 'translate(-50%, -100%)', opacity: ramp(ringK, 0.5, 1), fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.ink, background: 'rgba(5,5,5,0.78)', padding: '2px 8px', whiteSpace: 'nowrap'}}>
          {decode('PUSAT RIBUT', ramp(ringK, 0.5, 1), frame, 61)}
        </div>
      ) : null}
      {t > BOLT2 && ringK > 0 ? (
        <div style={{position: 'absolute', left: edge.x, top: edge.y + 22, transform: 'translateX(-50%)', opacity: ramp(t, BOLT2 + 0.2, BOLT2 + 0.5), fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 10px', whiteSpace: 'nowrap'}}>
          {decode('WALAU HUJAN RENYAI', ramp(t, BOLT2 + 0.2, BOLT2 + 0.8), frame, 63)}
        </div>
      ) : null}
      <LightningBolt to={proj(STRIKE.lat, STRIKE.lon)} t={t - BOLT1} seed={3} />
      <LightningBolt to={edge} t={t - BOLT2} seed={8} />
    </div>
  );
};

type Tip = {kind: 'building' | 'car' | 'tree' | 'water' | 'pole' | 'crouch'; ok: 'yes' | 'no' | 'warn'; title: string; sub: string};
const TIPS: Tip[] = [
  {kind: 'building', ok: 'yes', title: 'BANGUNAN KUKUH', sub: 'Masuk segera'},
  {kind: 'car', ok: 'yes', title: 'DALAM KERETA', sub: 'Tutup tingkap'},
  {kind: 'tree', ok: 'no', title: 'BAWAH POKOK', sub: 'Atau pondok kecil'},
  {kind: 'water', ok: 'no', title: 'DI AIR / BOT', sub: 'Naik ke darat'},
  {kind: 'pole', ok: 'no', title: 'TIANG, PAGAR', sub: 'Jauhi objek tinggi'},
  {kind: 'crouch', ok: 'warn', title: 'TERPERANGKAP?', sub: 'Cangkung, kepala antara lutut'},
];

const Mark: React.FC<{ok: Tip['ok']}> = ({ok}) => (
  <div style={{position: 'absolute', right: -8, top: -8, width: 40, height: 40, borderRadius: '50%', background: ok === 'yes' ? AMBER : PAPER.ink, color: ok === 'yes' ? PAPER.ink : AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, border: '3px solid #ECEAE3'}}>
    {ok === 'yes' ? '✓' : ok === 'no' ? '✕' : '!'}
  </div>
);

const GuruhCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="DENGAR GURUH?" tag="METMALAYSIA" t={t} frame={frame} />
    <Rule />
    {TIPS.map((tip, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const k = ramp(t, 0.4 + i * 0.35, 0.8 + i * 0.35);
      return (
        <div key={tip.kind} style={{position: 'absolute', left: 64 + col * 418, top: 204 + row * 206, width: 400, display: 'flex', gap: 22, alignItems: 'center', opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
          <div style={{position: 'relative', flexShrink: 0, width: 116, height: 116, borderRadius: 18, border: `4px solid ${PAPER.ink}`, background: tip.ok === 'yes' ? 'rgba(255,176,0,0.28)' : 'rgba(13,13,12,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Pictogram kind={tip.kind} size={84} />
            {tip.ok === 'no' ? <svg width={116} height={116} style={{position: 'absolute', inset: -4}}><line x1={14} y1={102} x2={102} y2={14} stroke={PAPER.ink} strokeWidth={5} /></svg> : null}
            <Mark ok={tip.ok} />
          </div>
          <div>
            <div style={{fontSize: 27, fontWeight: 800, lineHeight: 1.1}}>{tip.title}</div>
            <div style={{fontSize: 21, color: PAPER.mid, marginTop: 6, lineHeight: 1.2}}>{tip.sub}</div>
          </div>
        </div>
      );
    })}
    <Band k={ramp(t, 3.9, 4.25)} big="GURUH = BERLINDUNG" small="Kilat boleh sambar hingga 16 km dari pusat ribut, walau hujan renyai - KP MetMalaysia" />
  </div>
);

const ALOR_GAJAH = {lat: 2.38, lon: 102.21};

const petir: Story = {
  dur: 28,
  date: '13//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: 'PELAJAR'}, {w: '14 TAHUN', s: 'a'}],
    [{w: 'MAUT', s: 'b'}, {w: 'DIPERCAYAI'}],
    [{w: 'DISAMBAR PETIR', s: 'a'}],
  ],
  brief: 'Pelajar Tingkatan 2 maut dipercayai disambar petir ketika membawa joran dalam hujan lebat di Kg Tasek Berangan, Repek, Pasir Mas, petang Isnin (12 Okt). Menurut sepupunya, 12, dua rakan di belakang turut terjatuh.',
  pill: 'BH · Utusan · Malay Mail',
  sources: [
    'bharian.com.my/berita/kes/2026/10/1666930/pelajar-tingkatan-dua-maut-disambar-petir-di-pasir-mas',
    'utusan.com.my/berita/2026/10/pelajar-maut-disambar-petir-semasa-memancing/',
    'malaymail.com/news/malaysia/2026/08/03/protect-yourself-from-lightning-metmalaysia-debunks-dangerous-thunderstorm-myths/229412',
  ],
  barcode: ['PAKSI\\RADAR', '13.10.2026', 'PASIR MAS/KEL'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png', maskB: 'seasia_kelantan.png'},
    {tex: 'kelantan.jpg', box: [101.1, 4.1, 102.9, 6.3], height: 'kelantan_h.png', reliefKm: 25, maskA: 'kelantan_my.png', maskB: 'kelantan_pasirmas.png'},
  ],
  cam: [
    {t: 0, lat: 5.5, lon: 108, alt: 26000},
    {t: 2.6, lat: 5.9, lon: 102.15, alt: 620, tilt: 32, head: -12},
    {t: 4.2, lat: 5.95, lon: 102.15, alt: 520, tilt: 40, head: -6},
    {t: 7.6, lat: 6.0, lon: 102.17, alt: 330, tilt: 44, head: 2},
    {t: 9.6, lat: 6.03, lon: 102.19, alt: 230, tilt: 44, head: 8},
    {t: 11.2, lat: 6.03, lon: 102.19, alt: 225, tilt: 44, head: 12},
    {t: 13.4, lat: 3.9, lon: 102.3, alt: 2900, tilt: 14, head: 4},
    {t: 14.6, lat: 3.9, lon: 102.3, alt: 2950, tilt: 13, head: 4},
    {t: 23.0, lat: 4.3, lon: 102.2, alt: 2500, tilt: 10, head: 2},
    {t: 25.4, lat: 4.4, lon: 102.6, alt: 2900, tilt: 4, head: 0},
    {t: 28, lat: 5.5, lon: 108, alt: 26000},
  ],
  hl: {
    'seasia_malaysia.png': light(1.0, 26.6),
    'seasia_kelantan.png': light(1.6, 12.0),
    'kelantan_my.png': light(1.0, 26.6),
    'kelantan_pasirmas.png': light(BOLT1, 12.0),
  },
  badges: [
    {...STRIKE, dx: -250, dy: 130, on: [[4.9, 8.0]], label: 'TINGKATAN 2', big: '14', unit: 'TAHUN', sub: 'MAUT DIPERCAYAI', slam: true},
    {lat: 4.3, lon: 102.2, on: [[23.2, 25.4]], label: 'MUSIM PERALIHAN', big: 'OKT', unit: '- NOV', sub: 'PETIR PALING KERAP', icon: 'logo_metmalaysia_mark.png', slam: true},
  ],
  pins: [
    {...STRIKE, from: 4.6, to: 8.0, label: 'PASIR MAS', sub: '12 OKT · ~4.30 PTG'},
    {...STRIKE, from: 11.8, to: 14.6, label: 'PASIR MAS', sub: '12 OKT · PELAJAR, 14'},
    {...ALOR_GAJAH, from: 12.4, to: 14.6, label: 'ALOR GAJAH', sub: 'SEBELUM INI · PEMAIN BOLA', tone: 'ink'},
  ],
  hits: [BOLT1, BOLT2, 23.25],
  underlay: PetirSky,
  overlay: PetirMap,
  card: {from: 14.6, to: 23.0, credit: 'SUMBER: METMALAYSIA · KP METMALAYSIA VIA MALAY MAIL', Body: GuruhCard},
  cues: [
    {at: 2.6, sfx: 'rainbed', vol: 0.32},
    {at: BOLT1 - 0.05, sfx: 'thunder', vol: 0.9},
    {at: 8.0, sfx: 'ping', vol: 0.45},
    {at: BOLT2 - 0.05, sfx: 'thunder', vol: 0.6},
    {at: 11.4, sfx: 'whoosh', vol: 0.35},
    {at: 12.4, sfx: 'blip', vol: 0.4},
    ...cardCues(14.6, 23.0),
    {at: 23.25, sfx: 'impact', vol: 0.6},
    {at: 25.4, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarPetir = makeRadar(petir);
// Atmospheric version: CC BY 3.0 "Passion (Atmosphere Phonk)" by Alexi Action (Wikimedia Commons), its slow intro only.
export const RadarPetirAtmos = makeRadar({...petir, music: {src: 'phonk_07_passion_atmosphere.mp3', start: 2.0, vol: 0.45}});
