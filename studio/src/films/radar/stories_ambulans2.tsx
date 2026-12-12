import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import ROAD from './ambulans/jsas.json';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {AmbCanvas, AmbState, ambA, ambB, ambProj, bikeA, carB, chase} from './ambulans/Ambulans3D';
import {V3} from '../../components/three/Stage';

// Facts: research/radar_ambulans_penang_facts.md (23 Okt 2026). Bernama 23 Okt 21:05: police (ACP Anuwal Ab Wahab, KPD Barat
// Daya) arrested a man suspected of blocking an ambulance on Jalan Sultan Azlan Shah, Sungai Tiram, after a 44 s video on the
// TikTok account MRCS Penang went viral; probe under s.43(1) Akta Pengangkutan Jalan 1987; blocking emergency vehicles can
// hinder life-saving. Penalty (first offence, court reports): fine up to RM10,000, jail up to 12 months (SECONDARY).
// Kaedah 9 (JSPT Bukit Aman, RTM 20 Ogos): on a siren or warning light, slow down, move aside or stop. What the rider did in
// the video is not described anywhere, so the 3D shows only a motorcycle in front of the ambulance, labelled ILUSTRASI.
// Closing (user pick 23 Okt): 'Apa hukuman yang patut untuk penghalang ambulans?'. Look v2, cover layout C (3D still).
// New devices: ink-3D ambulance with a flashing light bar and siren rings, a chase camera, and the give-way rule acted out.
// v2 after the user's "double check" (23 Okt ~22:15): card label KESALAHAN (read as guilt) -> DISIASAT ATAS; the real
// Jalan Sultan Azlan Shah from OSM (research/geo/jsas_osm.json, simplified to ambulans/jsas.json) drawn on a 3D Penang relief
// (penang.jpg/_h/_pg, z12); pin moved to the road's south end at Sungai Tiram; penalty card as a rolling RM10,000 and 12
// month blocks; bigger cover hero.

const OPEN: [number, number] = [0, 4.6];
const SET_A: [number, number] = [4.8, 11.0];
const SET_B: [number, number] = [11.2, 17.6];
const CARD = 17.8;
const CARD_END = 24.0;
const ASK: [number, number] = [24.2, 27.8];
const DUR = 28.0;
const A_AMB = SET_A[0] + 0.5;
const A_BIKE = SET_A[0] + 1.6;
const A_WHY = SET_A[0] + 2.0;
const A_HELD = SET_A[0] + 4.4;
const B_RULE = SET_B[0] + 0.6;
const B_GIVE = SET_B[0] + 2.2;
const BAND_AT = 2.8; // seconds into the card

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.92)'}} />;

const TIRAM: LL = [5.3191, 100.2888]; // south end of Jalan Sultan Azlan Shah at Sungai Tiram (OSM); the exact spot is not reported
const PENANG: [number, number, number, number] = [100.15, 5.22, 100.45, 5.52];
const ROAD_LL = ROAD as LL[];
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];

/** A label with a leader line to a projected 3D point. */
const Callout: React.FC<{k: number; x: number; y: number; to: {x: number; y: number}; big: string; text: string; hot?: boolean}> = ({k, x, y, to, big, text, hot}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={to.x} y1={to.y} x2={x + 20} y2={y + 30} stroke={hot ? AMBER : C.ink} strokeWidth={2.5} opacity={0.9} />
        <circle cx={to.x} cy={to.y} r={7} fill={hot ? AMBER : C.ink} />
      </svg>
      <div style={{position: 'absolute', left: x, top: y, ...chipBox, borderColor: hot ? AMBER : DIM, transform: `translateY(${(1 - k) * 14}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: hot ? AMBER : C.ink}}>{big}</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: hot ? C.ink : LBL, marginTop: 6}}>{text}</div>
      </div>
    </div>
  );
};

// ---------- 0 to 4.6 s: the real road (OSM) drawn on the 3D relief, south end at Sungai Tiram ----------
const RoadLine: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const draw = prog(t, 1.6, 3.4, CAMERA);
  const pts = ROAD_LL.map(([la, lo]) => proj(la, lo));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const mid = pts[Math.floor(pts.length * 0.55)];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={d} fill="none" stroke={AMBER} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} opacity={0.25} />
        <path d={d} fill="none" stroke={AMBER} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      </svg>
      {/* label to the left of the road's middle, clear of the series tag (top right) */}
      <div style={{position: 'absolute', right: 1080 - (mid.x - 26), top: mid.y - 18, opacity: prog(t, 3.0, 3.4, ARRIVE), fontFamily: MONO, fontSize: 22, color: C.ink, background: 'rgba(5,5,5,0.85)', padding: '4px 10px', whiteSpace: 'nowrap'}}>JALAN SULTAN AZLAN SHAH</div>
    </div>
  );
};

// ---------- the two 3D sets ----------
const up = (p: V3, h: number): V3 => [p[0], p[1] + h, p[2]];
const stateAt = (t: number): AmbState & {k: number} => {
  const kA = life(t, SET_A, 0.5, 0.35);
  const kB = life(t, SET_B, 0.5, 0.35);
  if (kA > 0) {
    const s = t - SET_A[0];
    const back = 13 - 2.5 * prog(t, SET_A[0], SET_A[1], CAMERA);
    return {k: kA, t, set: 'A', s, held: prog(t, A_HELD, A_HELD + 0.4, ARRIVE), pose: chase(ambA(s), back, -9, 7, 40)};
  }
  const s = t - SET_B[0];
  return {k: kB, t, set: 'B', s, held: 0, pose: chase(ambB(s), 15, -12, 9.5)};
};

const Sets: React.FC<{t: number}> = ({t}) => {
  const st = stateAt(t);
  if (st.k <= 0) return null;
  const P = ambProj(st.pose);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: st.k}}>
      <Scrim />
      <AmbCanvas {...st} />
      <div style={{position: 'absolute', left: 64, top: 318, fontFamily: MONO, fontSize: 22, color: LBL}}>ILUSTRASI 3D, BUKAN RAKAMAN SEBENAR</div>
      {st.set === 'A' ? (
        <>
          <Callout k={c(A_AMB, SET_A[1])} x={64} y={420} to={P(up(ambA(st.s), 2.9))} big="Ambulans" text="DI BELAKANG MOTOSIKAL" />
          <Callout k={c(A_BIKE, SET_A[1])} x={600} y={600} to={P(up(bikeA(st.s), 1.9))} big="Penunggang" text="DISYAKI HALANG LALUAN" hot />
          <div style={{position: 'absolute', left: 64, right: 64, top: 860, ...chipBox, opacity: c(A_WHY, SET_A[1])}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: C.ink}}>Polis: halang laluan boleh jejas usaha selamatkan nyawa.</div>
          </div>
          {(() => {
            const b = P(up(bikeA(st.s), 1.2));
            return (
              <div style={{position: 'absolute', left: b.x + 40, top: b.y + 70}}>
                <Stamp text="DITAHAN 23 OKT" k={prog(t, A_HELD, A_HELD + 0.45)} size={40} rot={-6} />
              </div>
            );
          })()}
        </>
      ) : (
        <>
          <div style={{...SLOT, ...chipBox, borderColor: AMBER, opacity: c(B_RULE, SET_B[1]), transform: `translateY(${(1 - c(B_RULE, SET_B[1])) * 14}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>PERATURAN JALAN RAYA (KAEDAH 9)</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.18, color: C.ink, marginTop: 8}}>Dengar siren atau nampak lampu amaran: perlahan, ke tepi atau berhenti.</div>
          </div>
          <Callout k={c(B_GIVE, SET_B[1])} x={600} y={860} to={P(up(carB(st.s, 1), 1.5))} big="Beri laluan" text="KE TEPI, PERLAHAN" hot />
        </>
      )}
    </div>
  );
};

// ---------- the ask (user pick 23 Okt) ----------
export const ASK_TEXT = {premise: 'HUKUMAN SEKARANG: SEKSYEN 43(1)', q: 'Apa hukuman yang patut untuk penghalang ambulans?'};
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

const AmbOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <RoadLine {...p} />
    <Sets t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the law (v2: the maximum penalty as a rolling fine and 12 month blocks) ----------
const MONTHS_AT = 2.0;
const LawCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k1 = prog(t, 0.4, 0.75, ARRIVE);
  const k2 = prog(t, 1.4, 1.75, ARRIVE);
  const fine = 10 * prog(t, 1.6, 2.8, CAMERA); // thousands, so the comma stays put: RM10,000
  const tag = (txt: string) => <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{txt}</div>;
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SEKSYEN 43(1)" tag="AKTA 333" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, right: 64, top: 205, opacity: k1, transform: `translateX(${(1 - k1) * -24}px)`}}>
        {tag('DISIASAT ATAS')}
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.14, marginTop: 10}}>Memandu tanpa cermat.</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 360, opacity: k2}}>
        {tag('JIKA SABIT, HINGGA')}
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 34, marginTop: 14}}>
          <div>
            <div style={{display: 'flex', alignItems: 'flex-end', visibility: fine > 0 ? 'visible' : 'hidden'}}>
              {/* plain counter in RM500 steps: odometer wheels left a gap after the narrow "1" */}
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1, color: PAPER.ink, fontVariantNumeric: 'tabular-nums'}}>RM{(Math.round(fine * 2) * 500).toLocaleString('en-US')}</span>
            </div>
            <div style={{fontSize: 24, letterSpacing: 2, color: PAPER.mid, marginTop: 6}}>DENDA</div>
          </div>
          <div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 30px)', gap: 6}}>
              {Array.from({length: 12}, (_, i) => {
                const f = prog(t, MONTHS_AT + i * 0.08, MONTHS_AT + i * 0.08 + 0.15, ARRIVE);
                return <div key={i} style={{width: 30, height: 30, background: PAPER.ink, opacity: 0.15 + 0.85 * f, transform: `scale(${0.6 + 0.4 * f})`}} />;
              })}
            </div>
            <div style={{fontSize: 24, letterSpacing: 2, color: PAPER.mid, marginTop: 8}}>12 BULAN PENJARA</div>
          </div>
        </div>
      </div>
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="BELUM DIDAKWA" small="Siasatan polis masih berjalan." />
    </div>
  );
};

const VIEW = {lat: 5.335, lon: 100.305, alt: 40, tilt: 30, head: 0};
export const ambulans2: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'JalanRaya'},
  coverCard: {
    layout: 'C',
    kicker: 'SUNGAI TIRAM, PULAU PINANG',
    big: [{w: 'HALANG'}, {w: 'AMBULANS', s: 'a'}],
    sub: 'Penunggang motosikal ditahan polis, 23 Okt',
    hero: {kind: 'image', src: 'radar/ambulans_cover2.png', w: 1080, top: 640},
  },
  dur: DUR,
  date: '23//OKT//2026',
  tag: 'TERKINI',
  headSize: 72,
  head: [
    [{w: 'Halang ambulans', s: 'a'}],
    [{w: 'di Pulau Pinang,', s: 'b'}],
    [{w: 'penunggang ditahan', s: 'b'}],
  ],
  brief: 'Video 44 saat tular di TikTok. Polis tahan lelaki itu 23 Okt.',
  pill: 'Bernama',
  sources: [
    'bernama.com/bm/news.php?id=2624768',
    'hmetro.com.my/mutakhir/2026/10/1427011',
    'berita.rtm.gov.my/kes/senarai-berita-kes/senarai-artikel/lampu-amaran-khas-bukan-lesen-abai-keselamatan-pengguna-jalan-raya-lain-jspt',
  ],
  barcode: ['PAKSI\\RADAR', '23.10.2026', 'PULAU PINANG'],
  patches: [WORLD, {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_penang.png'}, {tex: 'penang.jpg', box: PENANG, height: 'penang_h.png', reliefKm: 3, maskA: 'penang_pg.png'}],
  cam: [
    {t: 0, lat: 5.0, lon: 100.6, alt: 900, tilt: 6, head: 0},
    {t: 0.4, lat: 5.0, lon: 100.6, alt: 900, tilt: 6, head: 0},
    {t: 3.4, ...VIEW},
    {t: DUR, ...VIEW, alt: 52, head: 6},
  ],
  fillAlt: [20, 1200],
  // the state lights in the wide view, then fades as the camera enters it (else the frame goes beige)
  hl: {'pantaibarat_penang.png': (t) => 0.55 * ramp(t, 0.5, 1.2) * (1 - ramp(t, 2.0, 3.0)), 'penang_pg.png': (t) => 0.5 * ramp(t, 0.5, 1.2) * (1 - ramp(t, 2.0, 3.0))},
  badges: [],
  pins: [{lat: TIRAM[0], lon: TIRAM[1], from: 2.6, to: 4.7, label: 'Sungai Tiram', sub: 'BAYAN LEPAS', tone: 'amber', side: 'left'}],
  overlay: AmbOverlay,
  hits: [A_HELD],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS VIA BERNAMA (23 OKT); HUKUMAN: LAPORAN MAHKAMAH (SINAR HARIAN)', Body: LawCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.2, sfx: 'ping', vol: 0.35},
    {at: SET_A[0], sfx: 'whoosh', vol: 0.4},
    {at: A_AMB, sfx: 'blip', vol: 0.3},
    {at: A_BIKE, sfx: 'blip', vol: 0.35},
    {at: A_WHY, sfx: 'type', vol: 0.3},
    {at: A_HELD, sfx: 'impact', vol: 0.55},
    {at: SET_B[0], sfx: 'whoosh', vol: 0.4},
    {at: B_RULE, sfx: 'type', vol: 0.3},
    {at: B_GIVE, sfx: 'ping', vol: 0.35},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarAmbulansV2 = makeRadar(ambulans2);

/** Cover hero: set A at the arrest beat (ambulance held behind the rider, amber ring), canvas only, rendered as a Still. */
export const AmbulansCoverStillV2: React.FC = () => {
  const s = 4.0;
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg}}>
      <AmbCanvas t={1.3} set="A" s={s} held={1} pose={chase(ambA(s), 7.5, -6.5, 4.2, 40)} />
    </div>
  );
};

