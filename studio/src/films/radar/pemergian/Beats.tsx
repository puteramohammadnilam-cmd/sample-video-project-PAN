// On-screen layers for RADAR pemergian (Fri 27 Nov 2026): two separate deaths on the same night, Thursday 26 Nov 2026.
// Hero = clock family: one real clock face for that night, hands move 6 -> ~9 (Abdul Gani Patail) and 9 -> 10.58 (Akhmal Asyraf).
// Every string traces to research/radar_pemergian_facts.md; Fable plan fixes (research/plan_pemergian.md + advisor notes) are
// binding: "Khamis 26 Nov" never "malam Khamis", "kira-kira 9 malam", the 2015 reason attributed to the government, Anwar did
// not name 1MDB, Akhmal's line says he died and gives no cause of death, single-source label on the Oman beats, no titles.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

export const S = {
  // Gani card (FMT EN 26 Nov 22:28: AG Dusuki "around 9pm", son Faezul Adzra to Bernama "Prince Court Medical Centre after an infection", 71)
  gMark: 'KIRA-KIRA 9 MALAM',
  gDay: 'KHAMIS, 26 NOV',
  gKick: 'PEGUAM NEGARA, 2002 HINGGA 2015',
  gName: 'Abdul Gani Patail',
  g1: 'Beliau meninggal dunia di Prince Court Medical Centre selepas jangkitan, menurut anaknya. Usia beliau 71 tahun.',
  gSrc: 'SUMBER: BERNAMA VIA FMT, 26 NOV',
  gCredit: 'GAMBAR: BERNAMA',
  // service + 1MDB (FMT EN 26 Nov first Sabahan; FMT BM 27 Nov 27 Julai 2015, health reasons, special task force on 1MDB)
  sSabah: 'Orang Sabah pertama yang menjadi Peguam Negara.',
  s1: 'Perkhidmatannya ditamatkan pada 27 Julai 2015.',
  s2: 'Kerajaan ketika itu memberi alasan kesihatan.',
  s3: 'Waktu itu beliau mengetuai pasukan khas yang menyiasat 1MDB.',
  sSrc: 'SUMBER: FMT, 26 DAN 27 NOV',
  // Anwar: FMT BM 27 Nov 11:21, verbatim, "dalam kenyataan mengucapkan takziah"; FMT: "Anwar tidak menamakan skandal berkenaan"
  tKick: 'TAKZIAH PERDANA MENTERI, 27 NOV',
  tQuote: '“Beliau teguh dengan pendirian dalam tempoh getir itu, sehingga akhirnya disingkirkan daripada jawatan.”',
  tName: 'Anwar Ibrahim',
  tRole: 'PERDANA MENTERI',
  tNote: 'Anwar tidak menyebut 1MDB dalam kenyataan ini.',
  tSrc: 'SUMBER: FMT, 27 NOV',
  // second mark (Kosmo 27 Nov 9.58 am: 6.58 pm Oman time, malam Jumaat; +4 h = 10.58 pm Malaysia, our sum)
  dKick: 'KHAMIS, 26 NOV, WAKTU MALAYSIA',
  dMark: '10.58 MALAM',
  dSub: '6.58 PTG WAKTU OMAN, LAPOR KOSMO',
  dSrc: 'WAKTU MALAYSIA DIKIRA PAKSI (+4 JAM)',
  omSrc: 'SUMBER: KOSMO, SINAR PLUS (PETIK THREADS SAIFUL NANG)', // hospitals + transfer
  // Akhmal card (Kosmo 26 Nov 2.44 pm + 27 Nov 9.58 am; rare.tv: travel channel on YouTube)
  aKick: 'PENGACARA RARETV, SALURAN TRAVEL DI YOUTUBE', // Sinar Plus + Siakap Keli 'pengacara'; Kosmo alone says CEO (caption only)
  aName: 'Akhmal Asyraf',
  aFull: 'MUHAMMAD AKHMAL ASYRAF MOHD',
  aMark: '10.58 MALAM, KHAMIS, 26 NOV',
  a1: 'Beliau meninggal dunia di hospital di Muscat selepas dirawat kerana demam dan jangkitan paru-paru.', // Sinar Plus wording 'selepas menerima rawatan'; no cause of death
  aQuote: '“Kami semua reda, Along.”', // brother Amal Mohd on Threads, via Sinar Plus 27 Nov 11:42 am (verbatim words)
  aBy: 'AMAL MOHD, ADIKNYA, DI THREADS',
  aSrc: 'SUMBER: KOSMO, SINAR PLUS (26, 27 NOV)',
  aCredit: 'GAMBAR: KOSMO',
  moved: 'DIPINDAHKAN',
  // sign-off (user OK'd the sign-off ending in the pitch)
  bye: 'Al-Fatihah buat Abdul Gani Patail dan Akhmal Asyraf.',
  f1: 'Abdul Gani dikebumikan di Putrajaya pada pagi Jumaat.', // Bernama via Malaysiakini 27 Nov (11.30 am; BH says 11.10, so no time on screen); BH + HMetro 27 Nov
  f2: 'Pengebumian Akhmal belum diumumkan setakat Jumaat petang.',
  sources:
    'SUMBER: BERNAMA VIA FMT (26, 27 NOV) DAN MALAYSIAKINI (27 NOV), FMT, BERITA HARIAN (27 NOV), KOSMO (26, 27 NOV), SINAR PLUS (27 NOV), THREADS KELUARGA DAN RAKANNYA. GAMBAR: BERNAMA, KOSMO, WIKIMEDIA COMMONS. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS.',
};

export const NIZWA: [number, number] = [22.933, 57.531];
export const MUSCAT: [number, number] = [23.588, 58.408];

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.14, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number) => life(s, at, 999, 0.4, 0.01);
const rs = (...s: string[]) => wordsOf(...s) / 3;
const r20 = (s: number) => Math.round(s * 20) / 20;
const mono = 'grayscale(1) contrast(1.05)';

// ---------- the clock: one real face for that night ----------
const MARK1 = 9; // around 9 pm (AG: "around 9pm")
const MARK2 = 10 + 58 / 60;
const polar = (cx: number, cy: number, r: number, hour: number) => {
  const a = ((hour % 12) / 12) * 2 * Math.PI - Math.PI / 2;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
const arc = (cx: number, cy: number, r: number, h0: number, h1: number) => {
  if (h1 - h0 < 0.01) return '';
  const [x0, y0] = polar(cx, cy, r, h0);
  const [x1, y1] = polar(cx, cy, r, h1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${h1 - h0 > 6 ? 1 : 0} 1 ${x1} ${y1}`;
};

/** h = clock time in hours (6 = 6 pm). The amber arc shows the evening from 6 pm to now; lit marks stay on the rim. */
const Clock: React.FC<{cx: number; cy: number; r: number; h: number; marks: {h: number; lit: number; amber: boolean}[]}> = ({cx, cy, r, h, marks}) => {
  const [hx, hy] = polar(cx, cy, r * 0.5, h);
  const [mx, my] = polar(cx, cy, r * 0.8, (h % 1) * 12);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={cx} cy={cy} r={r} fill="rgba(12,12,11,0.9)" stroke="#6A6963" strokeWidth={3} />
      {Array.from({length: 12}, (_, i) => {
        const [x0, y0] = polar(cx, cy, r * (i % 3 === 0 ? 0.84 : 0.9), i);
        const [x1, y1] = polar(cx, cy, r * 0.97, i);
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#8C8B84" strokeWidth={i % 3 === 0 ? 4 : 2} />;
      })}
      {[12, 3, 6, 9].map((n) => {
        const [x, y] = polar(cx, cy, r * 0.68, n);
        return (
          <text key={n} x={x} y={y + r * 0.06} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={r * 0.16} fill="#8C8B84">
            {n}
          </text>
        );
      })}
      <path d={arc(cx, cy, r * 1.08, 6, h)} stroke={AMBER} strokeWidth={Math.max(5, r * 0.045)} fill="none" strokeLinecap="round" opacity={0.85} />
      {marks.map((m, i) => {
        const [x, y] = polar(cx, cy, r * 1.08, m.h);
        return <circle key={i} cx={x} cy={y} r={Math.max(9, r * 0.07) * (0.6 + 0.4 * m.lit)} fill={m.amber ? AMBER : INK} stroke="#050505" strokeWidth={3} opacity={m.lit} />;
      })}
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={INK} strokeWidth={Math.max(7, r * 0.055)} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={INK} strokeWidth={Math.max(4, r * 0.03)} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={Math.max(8, r * 0.06)} fill={AMBER} />
    </svg>
  );
};

// ---------- 1. Gani card: clock to ~9 pm + portrait + death line ----------
const G_SWEEP: [number, number] = [0.3, 1.9];
const G_LINE = 2.2;
export const GANI_S = r20(G_LINE + rs(S.g1) + 1.5); // last-frame rule: last line read 1.5 s before the scene ends

export const GaniCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const h = 6 + (MARK1 - 6) * prog(T, G_SWEEP[0], G_SWEEP[1], CAMERA);
  const lit = prog(T, G_SWEEP[1] - 0.1, G_SWEEP[1] + 0.3, ARRIVE);
  const push = 1 + 0.04 * prog(T, 0, to - from, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{opacity: on(T, 0)}}>
        <Clock cx={X0 + 130} cy={600} r={125} h={h} marks={[{h: MARK1, lit, amber: true}]} />
      </div>
      <div style={{position: 'absolute', left: 660, top: 470, width: 300, height: 300, overflow: 'hidden', border: '3px solid #8C9690', boxSizing: 'border-box', ...rise(on(T, 0.2), 10)}}>
        <Img src={staticFile('radar/pemergian/gani_sq.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, filter: mono}} />
      </div>
      <div style={{position: 'absolute', left: 670, top: 726, ...kick, fontSize: 22, color: '#CFCDC5', background: 'rgba(5,5,5,0.7)', padding: '3px 8px', opacity: on(T, 0.4)}}>{S.gCredit}</div>
      <div style={{position: 'absolute', left: X0, top: 790, ...kick, color: AMBER, ...rise(lit, 8)}}>
        {S.gMark}, {S.gDay}
      </div>
      <div style={{position: 'absolute', left: X0, top: 824, fontFamily: SANS, fontWeight: 800, fontSize: 60, letterSpacing: -1.5, color: INK, ...rise(on(T, 0.5), 10)}}>{S.gName}</div>
      <div style={{position: 'absolute', left: X0, top: 900, ...kick, fontSize: 22, ...rise(on(T, 0.7), 6)}}>{S.gKick}</div>
      <div style={{position: 'absolute', left: X0, top: 944, width: 800, ...said, fontSize: 38, ...rise(on(T, G_LINE))}}>{S.g1}</div>
      <div style={{position: 'absolute', left: X0, top: 1096, ...kick, fontSize: 22, opacity: on(T, G_LINE + 0.6)}}>{S.gSrc}</div>
    </div>
  );
};

// ---------- 2. service bar 2002 to 2015 + the 2015 lines ----------
const BAR_Y = 650;
const BAR_W = 800;
const S_AT = [1.3, 0, 0];
S_AT[1] = S_AT[0] + rs(S.s1) + 0.25;
S_AT[2] = S_AT[1] + rs(S.s2) + 0.25;
export const SERVICE_S = r20(S_AT[2] + rs(S.s3) + 1.5);

export const ServiceCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const fill = prog(T, 0.3, 1.3, CAMERA);
  const endLit = prog(T, S_AT[0] - 0.1, S_AT[0] + 0.3, ARRIVE);
  const lines = [S.s1, S.s2, S.s3];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, display: 'flex', alignItems: 'center', gap: 22, ...rise(on(T, 0), 8)}}>
        <Img src={staticFile('shared/assets/emblem_sabah_pd.png')} style={{height: 96, width: 96, objectFit: 'contain'}} />
        <div style={{...said, fontSize: 40, width: 700}}>{S.sSabah}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BAR_Y - 64, ...kick, opacity: on(T, 0.4)}}>{S.gKick}</div>
      <div style={{position: 'absolute', left: X0, top: BAR_Y, width: BAR_W, height: 14, background: '#2C2B28', opacity: on(T, 0.4)}} />
      <div style={{position: 'absolute', left: X0, top: BAR_Y, width: BAR_W * fill, height: 14, background: '#CFCDC5'}} />
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', left: X0 + i * BAR_W - (i ? 64 : 0), top: BAR_Y + 26, ...kick, fontSize: 24, color: i && endLit > 0.5 ? AMBER : LBL, opacity: on(T, 0.5 + i * 1.2)}}>
          {i ? '2015' : '2002'}
        </div>
      ))}
      <div style={{position: 'absolute', left: X0 + BAR_W - 14, top: BAR_Y - 14, width: 28, height: 42, background: AMBER, opacity: endLit, transform: `scaleY(${0.4 + 0.6 * endLit})`}} />
      <div style={{position: 'absolute', right: 1080 - X0 - BAR_W, top: BAR_Y - 64, ...kick, color: AMBER, opacity: endLit}}>27 JULAI 2015</div>
      <div style={{position: 'absolute', left: X0, top: 744, width: 800, display: 'flex', flexDirection: 'column', gap: 24}}>
        {lines.map((l, i) => (
          <div key={i} style={{...said, fontSize: 38, color: i === 2 ? INK : '#E2E0D8', ...rise(on(T, S_AT[i]))}}>
            {l}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: 1090, ...kick, fontSize: 22, opacity: on(T, S_AT[0] + 0.6)}}>{S.sSrc}</div>
    </div>
  );
};

// ---------- 3. Anwar's tribute (verbatim Malay) ----------
const Q_AT = 0.4;
const N_AT = Q_AT + rs(S.tQuote) + 0.6;
export const TRIBUTE_S = r20(N_AT + rs(S.tNote) + 1.5);

export const TributeCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, ...kick, color: AMBER, ...rise(on(T, 0), 8)}}>{S.tKick}</div>
      <div style={{position: 'absolute', left: X0, top: 470, width: 800, ...said, fontSize: 56, lineHeight: 1.1, letterSpacing: -1, ...rise(on(T, Q_AT))}}>{S.tQuote}</div>
      <div style={{position: 'absolute', left: X0, top: 800, display: 'flex', alignItems: 'center', gap: 24, ...rise(on(T, Q_AT + 1.0), 10)}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', overflow: 'hidden', border: '3px solid #8C9690', boxSizing: 'border-box'}}>
          <Img src={staticFile('radar/samad/anwar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} />
        </div>
        <div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, letterSpacing: -0.5, color: INK}}>{S.tName}</div>
          <div style={{...kick, fontSize: 22, marginTop: 4}}>{S.tRole}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 960, width: 800, ...said, fontSize: 36, color: '#D6D4CB', ...rise(on(T, N_AT), 8)}}>{S.tNote}</div>
      <div style={{position: 'absolute', left: X0, top: 1062, ...kick, fontSize: 22, opacity: on(T, N_AT + 0.4)}}>{S.tSrc}</div>
    </div>
  );
};

// ---------- 4. the clock again, big: ~9 pm -> 10.58 pm (the camera flies to Oman underneath) ----------
const D_SWEEP: [number, number] = [0.4, 2.0];
export const DIAL_S = 3.8;

export const NightDial: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.4);
  if (k <= 0) return null;
  const T = t - from;
  const h = MARK1 + (MARK2 - MARK1) * prog(T, D_SWEEP[0], D_SWEEP[1], CAMERA);
  const lit = prog(T, D_SWEEP[1] - 0.1, D_SWEEP[1] + 0.3, ARRIVE);
  const row = (h0: string, name: string, amber: boolean, v: number) => (
    <div style={{display: 'flex', gap: 22, alignItems: 'baseline', ...rise(v, 8)}}>
      <span style={{...kick, fontSize: 26, color: amber ? AMBER : LBL, width: 300}}>{h0}</span>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: amber ? INK : '#9C9B94'}}>{name}</span>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, ...rise(on(T, 0), 8)}}>{S.dKick}</div>
      <Clock cx={540} cy={680} r={210} h={h} marks={[{h: MARK1, lit: 1, amber: false}, {h: MARK2, lit, amber: true}]} />
      <div style={{position: 'absolute', left: X0, top: 940, display: 'flex', flexDirection: 'column', gap: 12}}>
        {row(S.gMark, S.gName, false, on(T, 0.2))}
        {row(S.dMark, 'Akhmal Asyraf', true, lit)}
      </div>
      <div style={{position: 'absolute', left: X0 + 322, top: 1050, ...kick, fontSize: 22, color: AMBER, opacity: lit}}>{S.dSub}</div>
      <div style={{position: 'absolute', left: X0, top: 1090, ...kick, fontSize: 22, opacity: on(T, D_SWEEP[1] + 0.3)}}>{S.dSrc}</div>
    </div>
  );
};
export const MARK2_AT = D_SWEEP[1];
export const MARK1_AT = G_SWEEP[1];

// ---------- 5. Oman map: dashed transfer arrow Nizwa -> Muscat ----------
/** OMAN name chip beside the seal (the seal's ring text is too small to read on a phone). */
export const OmanChip: React.FC<{t: number; proj: Proj; from: number; to: number; at: [number, number]}> = ({t, proj, from, to, at}) => {
  const k = life(t, from, to, 0.4, 0.4);
  if (k <= 0) return null;
  const p = proj(at[0], at[1], 0);
  return (
    <div style={{position: 'absolute', left: p.x + 78, top: p.y - 38, height: 76, display: 'flex', alignItems: 'center', padding: '0 18px', background: 'rgba(5,5,5,0.78)', border: `2px solid ${AMBER}`, ...rise(k, 6)}}>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 1, color: INK}}>OMAN</span>
    </div>
  );
};

export const OmanArrow: React.FC<{t: number; proj: Proj; from: number; to: number}> = ({t, proj, from, to}) => {
  const k = life(t, from, to, 0.3, 0.4);
  if (k <= 0) return null;
  const T = t - from;
  const a = proj(NIZWA[0], NIZWA[1], 0);
  const b = proj(MUSCAT[0], MUSCAT[1], 0);
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const ux = (b.x - a.x) / len;
  const uy = (b.y - a.y) / len;
  const s = { x: a.x + ux * 26, y: a.y + uy * 26 };
  const e = { x: b.x - ux * 30, y: b.y - uy * 30 };
  const d = prog(T, 0, 1.2, CAMERA);
  const ex = s.x + (e.x - s.x) * d;
  const ey = s.y + (e.y - s.y) * d;
  const head = prog(T, 1.0, 1.3, ARRIVE);
  const mid = {x: (s.x + e.x) / 2, y: (s.y + e.y) / 2};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={s.x} y1={s.y} x2={ex} y2={ey} stroke={AMBER} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
        <polygon
          points={`${e.x},${e.y} ${e.x - ux * 24 - uy * 13},${e.y - uy * 24 + ux * 13} ${e.x - ux * 24 + uy * 13},${e.y - uy * 24 - ux * 13}`}
          fill={AMBER}
          opacity={head}
        />
      </svg>
      <div style={{position: 'absolute', left: mid.x + 26, top: mid.y + 6, ...kick, fontSize: 22, color: '#050505', background: AMBER, padding: '4px 10px', opacity: head}}>{S.moved}</div>
      <div style={{position: 'absolute', left: X0, top: 1080, width: 800, ...kick, fontSize: 22, lineHeight: 1.3, color: '#CFCDC5', background: 'rgba(5,5,5,0.72)', padding: '6px 10px', opacity: head}}>{S.omSrc}</div>
    </div>
  );
};

// ---------- 6. Akhmal card ----------
const A_LINE = 1.2;
const Q2_AT = A_LINE + rs(S.a1) + 0.3;
export const AKHMAL_S = r20(Q2_AT + rs(S.aQuote) + 1.5);

export const AkhmalCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const push = 1 + 0.04 * prog(T, 0, to - from, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, width: 290, height: 395, overflow: 'hidden', border: '3px solid #8C9690', boxSizing: 'border-box', ...rise(on(T, 0), 10)}}>
        <Img src={staticFile('radar/pemergian/akhmal_tight.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 40%', transform: `scale(${push})`, filter: mono}} />
      </div>
      <div style={{position: 'absolute', left: X0 + 8, top: 762, ...kick, fontSize: 22, color: '#CFCDC5', background: 'rgba(5,5,5,0.7)', padding: '3px 8px', opacity: on(T, 0.3)}}>{S.aCredit}</div>
      <div style={{position: 'absolute', left: X0 + 330, top: 486, width: 480, ...kick, color: AMBER, lineHeight: 1.35, ...rise(on(T, 0.2), 8)}}>{S.aMark}</div>
      <div style={{position: 'absolute', left: X0 + 330, top: 524, width: 480, fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1.04, letterSpacing: -1.2, color: INK, ...rise(on(T, 0.35), 10)}}>{S.aName}</div>
      <div style={{position: 'absolute', left: X0 + 330, top: 600, width: 480, ...kick, fontSize: 22, color: '#CFCDC5', ...rise(on(T, 0.5), 6)}}>{S.aFull}</div>
      <div style={{position: 'absolute', left: X0 + 330, top: 640, width: 480, ...kick, fontSize: 22, lineHeight: 1.35, ...rise(on(T, 0.6), 6)}}>{S.aKick}</div>
      <div style={{position: 'absolute', left: X0, top: 836, width: 800, ...said, fontSize: 38, ...rise(on(T, A_LINE))}}>{S.a1}</div>
      <div style={{position: 'absolute', left: X0, top: 976, ...rise(on(T, Q2_AT), 8)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER}}>{S.aQuote}</div>
        <div style={{...kick, fontSize: 22, marginTop: 4}}>{S.aBy}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 1072, width: 860, ...kick, fontSize: 22, lineHeight: 1.3, opacity: on(T, A_LINE + 0.4)}}>{S.aSrc}</div>
    </div>
  );
};

// ---------- 7. sign-off ----------
const B_AT = 0.5;
const F1_AT = B_AT + rs(S.bye) + 0.3;
const F2_AT = F1_AT + rs(S.f1) + 0.2;
const FOLLOW_AT = F1_AT + 0.8;
export const SIGN_S = r20(Math.max(FOLLOW_AT + 3.3, F2_AT + rs(S.f2) + 1.1));

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.5, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const push = 1.02 + 0.04 * prog(T, 0, to - from, CAMERA);
  const pic = (src: string, x: number, pos: string, name: string) => (
    <div style={{position: 'absolute', left: x, top: 360}}>
      <div style={{width: 400, height: 460, overflow: 'hidden', border: '3px solid #8C9690', boxSizing: 'border-box'}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${push})`, filter: mono}} />
      </div>
      <div style={{...kick, fontSize: 22, marginTop: 12, color: '#CFCDC5'}}>{name}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        {pic('radar/pemergian/gani_sq.jpg', X0, '50% 30%', 'ABDUL GANI PATAIL')}
        {pic('radar/pemergian/akhmal_head.jpg', X0 + 432, '50% 40%', 'AKHMAL ASYRAF')}
        <div style={{position: 'absolute', left: X0, top: 866, width: 800, fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1.04, letterSpacing: -1.5, color: INK, textWrap: 'balance', ...rise(life(T, B_AT, 99, 0.6, 0.01))}}>{S.bye}</div>
        <div style={{position: 'absolute', left: X0, top: 1076, width: 800, display: 'flex', flexDirection: 'column', gap: 12}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.16, color: '#D6D4CB', ...rise(life(T, F1_AT, 99, 0.5, 0.01), 10)}}>{S.f1}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.16, color: '#D6D4CB', ...rise(life(T, F2_AT, 99, 0.5, 0.01), 10)}}>{S.f2}</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: 1250, width: 800, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, ...rise(life(T, 0.8, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
