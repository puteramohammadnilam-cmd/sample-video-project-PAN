import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {Ferry} from './fxCheck';
import {V3} from '../../components/three/Stage';
import {KapalCanvas, SACK_TOP, kapalBodies, kapalProj, orbit} from './kapal/Kapal3D';
import {assertPhysics} from '../../components/three/physics';

// Facts: research/radar_ketamin_kapal_facts.md (24 Okt 2026). JSJN director Datuk Hussein Omar Khan (Bernama 24 Okt 15:32):
// Indonesia seized 1.16 t of ketamine (1,160 packs, 58 sacks) on the tanker MT Global 168 (57 m, Mongolian flag) off Tanjung
// Balai Asahan on 20 Okt; the ship allegedly left a Pasir Gudang dock, refuelled at Port Klang and went to the Andaman Sea, where
// a ship-to-ship transfer is suspected and its AIS was off about 3 days; 8 crew held (7 Indonesians aged 25 to 71, one foreign
// national: JSJN says China, Antara/Kosmo say Taiwan, so "warga asing"); JSJN works with Polri on a possible syndicate in
// Malaysia and local involvement. Tracking points (Antara, Indonesian police): Perak coast and west of Penang 14 to 15 Okt, off
// Aceh, off Palian (southern Thailand) 16 Okt. Value Rp3.48 trillion, about RM786 juta (Kosmo, Indonesian police estimate).
// The route is drawn as ILUSTRASI through those points. No company name. Closing (user pick 24 Okt): 'Bila patut hasil siasatan
// sindiket ini didedahkan?'. Look v2, cover layout B (3D still). New: ship tracked on the map with an AIS blackout ghost leg, and
// an ink-3D tanker with patrol boats and the 58 sacks counted onto the deck.

const OPEN: [number, number] = [0, 4.6];
const ROUTE: [number, number] = [4.8, 15.0];
const SET: [number, number] = [15.2, 21.4];
const CARD = 21.6;
const CARD_END = 27.8;
const ASK: [number, number] = [28.0, 31.4];
const DUR = 31.6;
// route legs (absolute seconds)
const L1: [number, number] = [5.0, 6.8]; // Pasir Gudang to Port Klang
const L2: [number, number] = [6.8, 8.8]; // up the strait, off Aceh
const L3: [number, number] = [8.8, 11.4]; // Andaman Sea, AIS off (dashed)
const L4: [number, number] = [11.4, 13.0]; // south to Tanjung Balai
const SEIZE = 13.1;
// 3D set beats
const BOATS: [number, number] = [15.2, 21.4]; // sail in over the whole 3D beat: 40 m in 6 s is a boat's pace, 90 m in 1.6 s was not
const SACKS: [number, number] = [16.6, 19.4];
const VALUE_AT = 17.6;
const BAND_AT = 3.4; // seconds into the card

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.92)'}} />;

const PASIR_GUDANG: LL = [1.46, 103.9];
const PORT_KLANG: LL = [3.0, 101.39];
const PALIAN: LL = [7.15, 99.45];
const TJ_BALAI: LL = [2.97, 99.8];
const STS: LL = [7.5, 97.6];
// legs as lat/lon polylines (illustration through the reported points)
const LEG1: LL[] = [PASIR_GUDANG, [1.27, 103.75], [1.2, 103.45], [1.55, 102.95], [2.15, 101.95], [2.75, 101.25], [3.0, 101.25]];
const LEG2: LL[] = [[3.0, 101.25], [3.8, 100.75], [4.5, 100.4], [5.35, 100.05], [6.0, 99.3], [6.05, 97.6], [5.9, 96.7]];
const LEG3: LL[] = [[5.9, 96.7], [6.8, 96.9], STS, [7.4, 98.6], [7.1, 99.3]];
const LEG4: LL[] = [[7.1, 99.3], [6.3, 99.0], [5.4, 99.4], [4.3, 99.9], [3.15, 100.05]];

type P = {x: number; y: number};
const pathD = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
/** Point and screen heading at fraction u along projected points. */
const along = (pts: P[], u: number): {p: P; head: number} => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
  const total = L.reduce((a, b) => a + b, 0) || 1;
  let d = Math.min(1, Math.max(0, u)) * total;
  for (let i = 0; i < L.length; i++) {
    if (d <= L[i] || i === L.length - 1) {
      const k = L[i] ? Math.min(1, d / L[i]) : 0;
      const [a, b] = [pts[i], pts[i + 1]];
      return {p: {x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k}, head: (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI};
    }
    d -= L[i];
  }
  return {p: pts[pts.length - 1], head: 0};
};

const Leg: React.FC<{pts: P[]; draw: number}> = ({pts, draw}) =>
  draw > 0 ? <path d={pathD(pts)} fill="none" stroke={AMBER} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} opacity={0.95} /> : null;

// ---------- 4.8 to 13.8 s: the ship's route ----------
const Route: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, ROUTE, 0.3, 0.4);
  if (k <= 0) return null;
  const P = (ll: LL[]) => ll.map(([la, lo]) => proj(la, lo));
  const legs = [LEG1, LEG2, LEG3, LEG4].map(P);
  const spans = [L1, L2, L3, L4];
  const u = spans.map(([a, b]) => prog(t, a, b, CAMERA));
  const cur = Math.max(0, u.findIndex((x) => x < 1));
  const on = u[3] >= 1 ? {p: legs[3][legs[3].length - 1], head: 180} : along(legs[cur], u[cur]);
  const dark = cur === 2 && u[2] > 0 && u[2] < 1;
  const sts = proj(...STS);
  const ghost = life(t, [L3[0] + 0.5, L3[1] + 0.2]);
  const chip = (txt: string, sub: string, kk: number, hot?: boolean) =>
    kk > 0 ? (
      <div style={{position: 'absolute', left: 64, right: 64, top: 820, ...chipBox, borderColor: hot ? AMBER : DIM, opacity: kk, transform: `translateY(${(1 - kk) * 14}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: hot ? AMBER : C.ink}}>{txt}</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{sub}</div>
      </div>
    ) : null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Leg pts={legs[0]} draw={u[0]} />
        <Leg pts={legs[1]} draw={u[1]} />
        {u[2] > 0 ? <path d={pathD(legs[2].slice(0, Math.max(2, Math.ceil(u[2] * legs[2].length))))} fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="10 12" opacity={0.75} /> : null}
        <Leg pts={legs[3]} draw={u[3]} />
      </svg>
      {ghost > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ghost * 0.6}}>
          <Ferry at={{x: sts.x + 40, y: sts.y - 10}} head={200} k={1} t={t} size={70} />
        </div>
      ) : null}
      <div style={{position: 'absolute', inset: 0, opacity: dark ? 0.35 : 1}}>
        <Ferry at={on.p} head={on.head} k={1} t={t} size={80} />
      </div>
      {chip('Isi minyak di Pelabuhan Klang', 'KATA JSJN', life(t, [L1[1] - 0.4, L2[1]]))}
      {chip('Isyarat lokasi dimatikan kira-kira 3 hari', 'DISYAKI PINDAH MUATAN DI LAUT ANDAMAN', life(t, [L3[0] + 0.2, L3[1] + 0.4]), true)}
      {chip('Dirampas di perairan Tanjung Balai', 'SUMATERA UTARA, 20 OKT', life(t, [L4[1] - 0.2, ROUTE[1]]))}
      {t > SEIZE - 0.1
        ? (() => {
            const s = proj(...TJ_BALAI);
            return (
              <div style={{position: 'absolute', left: s.x + 120, top: s.y + 30}}>
                <Stamp text="DIRAMPAS" k={prog(t, SEIZE, SEIZE + 0.45, STAMP)} size={42} rot={-6} />
              </div>
            );
          })()
        : null}
      <div style={{position: 'absolute', left: 64, top: 318, fontFamily: MONO, fontSize: 22, color: LBL, background: 'rgba(5,5,5,0.85)', padding: '2px 8px'}}>LALUAN ILUSTRASI, IKUT LAPORAN POLIS</div>
    </div>
  );
};

// ---------- 14 to 20.2 s: the tanker, the boats, the sacks ----------
const up = (p: V3, h: number): V3 => [p[0], p[1] + h, p[2]];
const Set3D: React.FC<{t: number}> = ({t}) => {
  assertPhysics('RADAR Ketamin 3D', kapalBodies((tt) => prog(tt, BOATS[0], BOATS[1], CAMERA)), SET);
  const k = life(t, SET, 0.5, 0.35);
  if (k <= 0) return null;
  const a = 0.55 + 0.7 * prog(t, SET[0], SET[1], CAMERA);
  const pose = orbit(a, 72 - 10 * prog(t, SET[0], SET[1], CAMERA), 28);
  const P = kapalProj(pose);
  const boats = prog(t, BOATS[0], BOATS[1], CAMERA);
  const sacks = 58 * prog(t, SACKS[0], SACKS[1], CAMERA);
  const c = (s: number) => prog(t, s, s + 0.4, ARRIVE) * (1 - prog(t, SET[1] - 0.3, SET[1], LEAVE));
  const tip = P(up(SACK_TOP, 0));
  const value = Math.round(786 * prog(t, VALUE_AT, VALUE_AT + 1.6, CAMERA));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <KapalCanvas t={t} pose={pose} sacks={sacks} boats={boats} />
      <div style={{position: 'absolute', left: 64, top: 318, fontFamily: MONO, fontSize: 22, color: LBL}}>ILUSTRASI 3D, BUKAN KAPAL SEBENAR</div>
      <div style={{...SLOT, ...chipBox, opacity: c(SET[0] + 0.4)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: C.ink}}>Kapal tangki 57 meter</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>BENDERA MONGOLIA, 8 ANAK KAPAL DITAHAN</div>
      </div>
      {sacks > 0.5 ? (
        <div style={{position: 'absolute', inset: 0, opacity: c(SACKS[0])}}>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <line x1={tip.x} y1={tip.y} x2={700} y2={640} stroke={AMBER} strokeWidth={2.5} />
            <circle cx={tip.x} cy={tip.y} r={7} fill={AMBER} />
          </svg>
          <div style={{position: 'absolute', left: 700, top: 600, ...chipBox, borderColor: AMBER, width: 316}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: AMBER}}>{Math.min(58, Math.round(sacks))} guni</div>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, marginTop: 6}}>1,160 BUNGKUS, 1.16 TAN</div>
          </div>
        </div>
      ) : null}
      {value > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 860, ...chipBox, opacity: c(VALUE_AT)}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1, color: C.ink}}>RM{value} juta</div>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>ANGGARAN POLIS INDONESIA</div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- the ask (user pick 24 Okt) ----------
export const ASK_TEXT = {premise: 'BUKIT AMAN SIASAT KEMUNGKINAN SINDIKET BEROPERASI DI MALAYSIA (24 OKT)', q: 'Bila patut hasil siasatan sindiket ini didedahkan?'};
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

const KetaminOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Route {...p} />
    <Set3D t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the Malaysian side ----------
export const PROBE_ROWS: [string, string][] = [
  ['BUKIT AMAN', 'Bekerjasama dengan polis Indonesia (Polri).'],
  ['SIASAT', 'Kemungkinan sindiket di Malaysia dan penglibatan rakyat tempatan.'],
];
const ProbeCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SIASATAN JSJN" tag="24 OKT" t={t} frame={frame} />
      <Rule />
      {PROBE_ROWS.map(([who, body], i) => row(215 + i * 175, 0.4 + i * 1.3, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="8 DITAHAN" small="7 warga Indonesia, seorang warga asing." />
    </div>
  );
};

const OPEN_VIEW = {lat: 2.6, lon: 101.9, alt: 2600, tilt: 8, head: 0};
export const ketamin: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'DIRAMPAS INDONESIA, 20 OKT',
    big: [{w: 'KETAMIN'}, {w: '1.16 TAN', s: 'a'}],
    sub: 'Kapal didakwa bertolak dari Pasir Gudang',
    hero: {kind: 'image', src: 'radar/ketamin_cover.png', w: 1080, top: 420},
  },
  dur: DUR,
  date: '24//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Ketamin 1.16 tan', s: 'a'}],
    [{w: 'atas kapal dari', s: 'b'}],
    [{w: 'Pasir Gudang', s: 'b'}],
  ],
  brief: 'Dirampas Indonesia 20 Okt. Bukit Aman kini siasat kaitan sindiket di Malaysia.',
  pill: 'Bernama, Antara, Kosmo',
  sources: ['bernama.com/bm/news.php?id=2624992', 'en.antaranews.com/news/437507', 'kosmo.com.my/2026/10/23/indonesia-rampas-ketamin-lebih-rm786-juta'],
  barcode: ['PAKSI\\RADAR', '24.10.2026', 'SELAT MELAKA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, lat: 3.4, lon: 101.6, alt: 3600, tilt: 6, head: 0},
    {t: 0.4, lat: 3.4, lon: 101.6, alt: 3600, tilt: 6, head: 0},
    {t: 3.0, ...OPEN_VIEW},
    {t: ROUTE[0], ...OPEN_VIEW},
    {t: 7.0, lat: 3.6, lon: 100.8, alt: 2900, tilt: 8, head: 0},
    // the Andaman leg sits mid-frame, below the HUD and the series tag
    {t: 9.2, lat: 7.2, lon: 98.4, alt: 3300, tilt: 8, head: 0},
    {t: 11.6, lat: 6.0, lon: 99.4, alt: 3100, tilt: 8, head: 0},
    {t: 14.0, lat: 3.4, lon: 100.0, alt: 1700, tilt: 12, head: 0},
    {t: DUR, lat: 3.4, lon: 100.0, alt: 1900, tilt: 12, head: 0},
  ],
  fillAlt: [200, 5000],
  hl: {'seasia_malaysia.png': (t) => 0.3 * ramp(t, 0.4, 1.2)},
  badges: [],
  pins: [
    {lat: PASIR_GUDANG[0], lon: PASIR_GUDANG[1], from: 1.0, to: 6.2, label: 'Pasir Gudang', sub: 'BERTOLAK, KATA JSJN', tone: 'amber', side: 'left', icon: 'flag_malaysia_pd.svg'},
    {lat: TJ_BALAI[0], lon: TJ_BALAI[1], from: 1.8, to: 4.9, label: 'Tanjung Balai', sub: 'DIRAMPAS 20 OKT', tone: 'amber', side: 'right'},
    {lat: PORT_KLANG[0], lon: PORT_KLANG[1], from: 6.2, to: 8.8, label: 'Pelabuhan Klang', tone: 'ink', side: 'right'},
    {lat: PALIAN[0], lon: PALIAN[1], from: 10.2, to: 12.2, label: 'Palian, Thailand', sub: 'DIKESAN 16 OKT', tone: 'ink', side: 'left'},
  ],
  overlay: KetaminOverlay,
  hits: [SEIZE],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: JSJN BUKIT AMAN VIA BERNAMA (24 OKT); POLIS INDONESIA VIA ANTARA DAN KOSMO (23 OKT)', Body: ProbeCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.0, sfx: 'ping', vol: 0.35},
    {at: 1.8, sfx: 'ping', vol: 0.3},
    {at: ROUTE[0], sfx: 'whoosh', vol: 0.35},
    {at: L1[0], sfx: 'decode', vol: 0.25},
    {at: L1[1] - 0.4, sfx: 'blip', vol: 0.3},
    {at: L3[0] + 0.2, sfx: 'decode', vol: 0.35},
    {at: L4[0], sfx: 'whoosh', vol: 0.3},
    {at: SEIZE, sfx: 'impact', vol: 0.55},
    {at: SET[0], sfx: 'whoosh', vol: 0.4},
    {at: BOATS[0], sfx: 'blip', vol: 0.3},
    {at: SACKS[0], sfx: 'type', vol: 0.35},
    {at: VALUE_AT, sfx: 'decode', vol: 0.3},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarKetamin = makeRadar(ketamin);

/** Cover hero: the tanker with the sacks on deck and the boats alongside, canvas only, rendered as a Still. */
export const KetaminCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <KapalCanvas t={2} pose={orbit(0.9, 58, 22, 38)} sacks={58} boats={1} />
  </div>
);
