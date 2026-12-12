import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {A0, A1, B0, B1, BOARD, C0, C1, CRACK_MID, DIGGER, ENTRANCE, PontianCanvas, ROUTE_MID, SiteState, mixPose, pontianProj, truckX} from './pontian/Pontian3D';

// Facts: research/radar_pontian_sisa_facts.md (23 Okt 2026, claim table + contradictions at the end).
// Kosmo 23 Okt 8:42 am: residents (Ahmad Daud Saing, 59) say the machine that filled and levelled the land at the seized site in
// Kg Sungai Senai, Mukim Sungai Karang is gone; the entrance was blocked by 2 big boulders and a new route was apparently built to
// take it out; MPPn Yang Dipertua Sulaiman Ismail will send enforcement officers. MPPn seized 14 locations in 4 mukims on 21 Ogos
// (s.70A(1) Act 133). Backstory, Kosmo 8 Ogos: about 20 trailers almost every night (resident), night to early morning, about two
// years, houses cracked (residents); landowner allegedly provided machinery to level the waste; route via the Second Link (unnamed
// source). SWCorp Johor (Kosmo 24 Sep): 4 investigation papers on landowners, s.71 Act 672, fine RM10,000 to RM100,000, jail
// 6 months to 5 years or both. NEA (18 Ogos, via ST): Singapore does not allow C&D waste to be exported for disposal (NEA never
// said "halt"; that is SWCorp's account). Not used: CAP's "50 trucks", MCW's "sisa pertanian" (unverified), the Kempas arrests
// (a different case). Every resident claim is labelled DAKWA PENDUDUK. Look v2, cover layout A (3D still). ILUSTRASI 3D.

const OPEN: [number, number] = [0, 4.2];
const SET_A: [number, number] = [4.4, 9.6];
const SET_B: [number, number] = [9.8, 14.8];
const SET_C: [number, number] = [15.0, 21.0];
const CARD = 21.2;
const CARD_END = 27.4;
const ASK: [number, number] = [27.6, 30.4];
const DUR = 30.6;
// beats inside the sets (absolute seconds)
const A_TRUCKS = SET_A[0] + 0.6;
const A_CRACK = SET_A[0] + 2.2;
const A_WHEN = SET_A[0] + 3.4;
const B_DIG = SET_B[0] + 0.5;
const B_TAPE = SET_B[0] + 1.7;
const B_STAMP = SET_B[0] + 3.2;
const B_CHIP = SET_B[0] + 3.6;
const C_GHOST = SET_C[0] + 0.5;
const C_ROCKS = SET_C[0] + 1.9;
const C_ROUTE = SET_C[0] + 3.3;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '10px 18px', boxSizing: 'border-box'};
const Scrim: React.FC<{o?: number}> = ({o = 0.92}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${o})`}} />;

// Kg Sungai Senai (OSM village centroid, not the exact dump site), Second Link CIQ, Tuas checkpoint, Singapore
const SENAI: LL = [1.4456, 103.4687];
const CIQ: LL = [1.3776, 103.5989];
const TUAS: LL = [1.3484, 103.6358];
const SG: LL = [1.345, 103.665]; // pin at Tuas, west Singapore, so Pontian and Singapore share the frame
const SELATAN: [number, number, number, number] = [100.6, 1.2, 104.6, 4.3];

/** A label with a leader line to a projected 3D point. */
const Callout: React.FC<{k: number; x: number; y: number; to: {x: number; y: number}; big?: string; text: string; hot?: boolean}> = ({k, x, y, to, big, text, hot}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={to.x} y1={to.y} x2={x} y2={y} stroke={hot ? AMBER : C.ink} strokeWidth={2.5} opacity={0.9} />
        <circle cx={to.x} cy={to.y} r={7} fill={hot ? AMBER : C.ink} />
      </svg>
      <div style={{position: 'absolute', left: Math.min(x, 1080 - 430), top: y - 10, ...chipBox, borderColor: hot ? AMBER : '#3A3A37', transform: `translateY(${(1 - k) * 14}px)`}}>
        {big ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: hot ? AMBER : C.ink}}>{big}</div> : null}
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: hot ? C.ink : LBL, marginTop: big ? 6 : 0}}>{text}</div>
      </div>
    </div>
  );
};

// ---------- 0 to 4.2 s: the route residents describe, Second Link to the village ----------
const ROUTE: LL[] = [TUAS, CIQ, [1.41, 103.55], [1.435, 103.5], SENAI];
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const draw = prog(t, 1.4, 3.2, CAMERA);
  const pts = ROUTE.map(([la, lo]) => proj(la, lo));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const mid = pts[2];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={d} fill="none" stroke={AMBER} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} opacity={0.95} />
      </svg>
      <div style={{position: 'absolute', left: mid.x + 24, top: mid.y + 30, opacity: prog(t, 2.8, 3.2, ARRIVE), fontFamily: MONO, fontSize: 22, color: C.ink, background: 'rgba(5,5,5,0.85)', padding: '4px 10px'}}>LALUAN TRELER, DAKWA SUMBER</div>
    </div>
  );
};

// ---------- the 3D sets ----------
const siteAt = (t: number, set: 'B' | 'C'): SiteState =>
  set === 'B'
    ? {gone: 0, rocks: 0, tape: prog(t, B_TAPE, B_TAPE + 1.4), board: prog(t, B_STAMP - 0.4, B_STAMP), ghost: 0, route: 0, dig: 0.5 + 0.5 * Math.sin((t - SET_B[0]) * 2.2)}
    : {gone: prog(t, C_GHOST - 0.3, C_GHOST + 0.5), rocks: prog(t, C_ROCKS, C_ROCKS + 0.5), tape: 1, board: 1, ghost: prog(t, C_GHOST, C_GHOST + 0.6), route: prog(t, C_ROUTE, C_ROUTE + 1.5), dig: 0.4};

const Sets: React.FC<{t: number}> = ({t}) => {
  const kA = life(t, SET_A, 0.5, 0.35);
  const kB = life(t, SET_B, 0.5, 0.35);
  const kC = life(t, SET_C, 0.5, 0.35);
  const k = Math.max(kA, kB, kC);
  if (k <= 0) return null;
  const set = kA > 0 ? 'A' : kB > 0 ? 'B' : 'C';
  const pose = set === 'A' ? mixPose(A0, A1, prog(t, SET_A[0], SET_A[1], CAMERA)) : set === 'B' ? mixPose(B0, B1, prog(t, SET_B[0], SET_B[1], CAMERA)) : mixPose(C0, C1, prog(t, SET_C[0], SET_C[1], CAMERA));
  const P = pontianProj(pose);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const site = siteAt(t, set === 'B' ? 'B' : 'C');
  const board = P([BOARD[0], 3.8, BOARD[2]]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <PontianCanvas t={t} pose={pose} set={set === 'A' ? 'A' : 'B'} crack={prog(t, A_CRACK - 0.2, A_CRACK + 1.0)} {...site} />
      <div style={{position: 'absolute', left: 64, top: 318, fontFamily: MONO, fontSize: 18, color: LBL}}>ILUSTRASI 3D, BUKAN TAPAK SEBENAR</div>
      {set === 'A' ? (
        <>
          <Callout k={c(A_TRUCKS, SET_A[1])} x={64} y={420} to={P([truckX(t, 1) + 2, 3.4, 1.5])} big="Kira-kira 20 treler" text="HAMPIR SETIAP MALAM, DAKWA PENDUDUK" hot />
          <Callout k={c(A_CRACK, SET_A[1])} x={620} y={590} to={P(CRACK_MID)} big="Rumah retak" text="DAKWA PENDUDUK" />
          <div style={{position: 'absolute', left: 64, top: 900, ...chipBox, opacity: c(A_WHEN, SET_A[1])}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: C.ink}}>Waktu malam, sejak kira-kira 2 tahun.</div>
          </div>
        </>
      ) : null}
      {set === 'B' ? (
        <>
          <Callout k={c(B_DIG, SET_B[1])} x={64} y={420} to={P([DIGGER[0], 4.5, DIGGER[2]])} big="Jentera ratakan sisa" text="DIDAKWA DISEDIAKAN PEMILIK TANAH" />
          <div style={{position: 'absolute', left: board.x, top: board.y - 40}}>
            <Stamp text="DISITA 21 OGOS" k={prog(t, B_STAMP, B_STAMP + 0.5)} size={34} />
          </div>
          <div style={{position: 'absolute', left: 64, top: 880, ...chipBox, opacity: c(B_CHIP, SET_B[1])}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: C.ink}}>MPPn sita 14 lokasi di 4 mukim.</div>
          </div>
        </>
      ) : null}
      {set === 'C' ? (
        <>
          <Callout k={c(C_GHOST, SET_C[1])} x={64} y={420} to={P([DIGGER[0], 4.5, DIGGER[2]])} big="Jentera tiada lagi" text="DAKWA PENDUDUK" hot />
          <Callout k={c(C_ROCKS + 0.3, SET_C[1])} x={64} y={850} to={P([ENTRANCE[0], 1.6, ENTRANCE[2] + 1.4])} big="2 batu besar" text="SEKAT PINTU MASUK" />
          <Callout k={c(C_ROUTE, SET_C[1])} x={640} y={860} to={P(ROUTE_MID)} big="Laluan baharu?" text="DIDAKWA DIBINA" hot />
        </>
      ) : null}
    </div>
  );
};

// ---------- the ask (user pick 23 Okt: name the 9 Malaysian firms SWCorp listed to NEA, 17 Ogos) ----------
// premise: SWCorp's list of 9 firms to NEA (17 Ogos, NEA: all Malaysian); Zainal Fitri declined to name them on 12 Ogos and said
// the names would be revealed later (CNA, 21 Ogos)
export const ASK_TEXT = {premise: 'SWCORP: 9 SYARIKAT MALAYSIA TERLIBAT, NAMA AKAN DIDEDAH KEMUDIAN (OGOS)', q: 'Bila patut 9 syarikat ini dinamakan?'};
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

const PontianOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Sets t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the investigation so far ----------
export const CASE_ROWS: [string, string][] = [
  ['SWCORP JOHOR', '4 kertas siasatan terhadap pemilik tanah.'],
  ['JIKA SABIT', 'Denda hingga RM100,000, penjara hingga 5 tahun.'],
];
const CaseCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SIASATAN KINI" tag="23 OKT" t={t} frame={frame} />
      <Rule />
      {CASE_ROWS.map(([who, body], i) => row(205 + i * 200, 0.4 + i * 1.4, who, body))}
      <Band k={ramp(t, 3.4, 3.8)} big="NEA SINGAPURA" small="Sisa binaan tidak boleh dieksport untuk dilupus." />
    </div>
  );
};

const VIEW = {lat: 1.42, lon: 103.58, alt: 260, tilt: 18, head: 0};
export const pontian: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Johor'},
  coverCard: {
    layout: 'A',
    kicker: 'TAPAK SISA BINAAN, PONTIAN',
    big: [{w: 'JENTERA'}, {w: 'GHAIB?', s: 'a'}],
    sub: 'Tapak sudah disita sejak 21 Ogos',
    hero: {kind: 'image', src: 'radar/pontian_cover.png', w: 1080, top: 300},
  },
  dur: DUR,
  date: '23//OKT//2026',
  tag: 'TERKINI',
  headSize: 66,
  head: [
    [{w: 'Sisa Singapura di Pontian:', s: 'b'}],
    [{w: 'jentera hilang', s: 'a'}],
    [{w: 'dari tapak disita', s: 'b'}],
  ],
  brief: 'Penduduk dakwa laluan baharu dibina untuk keluarkannya. MPPn akan siasat.',
  pill: 'Kosmo',
  sources: [
    'kosmo.com.my/2026/10/23/jentera-ghaib-dari-tapak-buangan-sisa-binaan-singapura',
    'kosmo.com.my/2026/08/08/sisa-binaan-singapura-buang-di-malaysia',
    'kosmo.com.my/2026/09/24/sisa-tidak-boleh-dibuang-di-tepi-jalan-sungai',
  ],
  barcode: ['PAKSI\\RADAR', '23.10.2026', 'PONTIAN'],
  patches: [WORLD, {tex: 'selatan.jpg', box: SELATAN, height: 'selatan_h.png', reliefKm: 14, maskA: 'selatan_johor.png'}],
  cam: [
    {t: 0, lat: 1.7, lon: 103.6, alt: 420, tilt: 8},
    {t: 0.5, lat: 1.7, lon: 103.6, alt: 420, tilt: 8},
    {t: 3.0, ...VIEW},
    {t: DUR, ...VIEW, alt: 290},
  ],
  fillAlt: [60, 800],
  // Johor lit only in the wide opening: up close the mask's river cut-outs read as amber blobs
  hl: {'selatan_johor.png': (t) => 0.5 * span(t, 0.3, 2.0, 0.5)},
  badges: [],
  pins: [
    {lat: SENAI[0], lon: SENAI[1], from: 1.0, to: 4.3, label: 'Sungai Senai', sub: 'PONTIAN', tone: 'amber', side: 'left'},
    {lat: SG[0], lon: SG[1], from: 1.4, to: 4.3, label: 'Singapura', side: 'right', icon: 'flag_singapore_pd.svg'},
  ],
  overlay: PontianOverlay,
  hits: [1.0, B_STAMP, C_ROCKS + 0.5],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: SWCORP JOHOR VIA KOSMO (24 SEP), NEA VIA THE STRAITS TIMES (18 OGOS)', Body: CaseCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.5},
    {at: 0.5, sfx: 'whoosh', vol: 0.3},
    {at: 1.4, sfx: 'decode', vol: 0.25},
    {at: SET_A[0], sfx: 'whoosh', vol: 0.35},
    {at: A_TRUCKS, sfx: 'blip', vol: 0.3},
    {at: A_CRACK, sfx: 'tear', vol: 0.3},
    {at: SET_B[0], sfx: 'whoosh', vol: 0.35},
    {at: B_DIG, sfx: 'blip', vol: 0.3},
    {at: B_TAPE, sfx: 'type', vol: 0.25},
    {at: B_STAMP, sfx: 'impact', vol: 0.5},
    {at: SET_C[0], sfx: 'whoosh', vol: 0.35},
    {at: C_GHOST, sfx: 'decode', vol: 0.3},
    {at: C_ROCKS + 0.5, sfx: 'impact', vol: 0.5},
    {at: C_ROUTE, sfx: 'decode', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarPontian = makeRadar(pontian);

/** Cover hero: the site after (ghost excavator, boulders, new route), canvas only, rendered as a Still. */
export const PontianCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <PontianCanvas t={0} pose={mixPose(C0, C1, 0.7)} set="B" crack={0} {...siteAt(SET_C[1] - 0.5, 'C')} />
  </div>
);
