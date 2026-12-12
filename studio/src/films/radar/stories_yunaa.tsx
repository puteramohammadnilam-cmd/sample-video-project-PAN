import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL} from './fxBold';
import {A0, A1, B0, B1, C0, C1, GANG, GANG_X, YunaaCanvas, mixPose, yunaaProj} from './yunaa/Yunaa3D';

// Facts: research/radar_yunaa_facts.md (22 Okt 2026). Bukit Aman CID director M. Kumar (Bernama 7.24 pm): Ops Angel, Klang
// Valley, 24 to 26 Sep; "Geng Yunaa", active since early 2024, 10 members aged 18 to 44 led by a local man of 30; 17 cases of
// prostitution and child trafficking for sexual exploitation; recruited local teens, foreigners and minors; advertised on
// Telegram, 20 to 30 offered a day; about 100 customers a day, RM150 each to the gang (RM15,000 a day, RM450,000 a month,
// ~RM5.4 juta a year, police estimate); 7 held under SOSMA, 2 already in custody (Kajang Prison, Henry Gurney School), 1 wanted;
// AGC agreed 9 be charged under s.130V(1) at PJ Sessions Court the next day (penalty 5 to 20 years per RTM). No victim is shown.
// Look v2, cover layout B. User asked for "extra creative, 3D as much as you can": three ink-3D sets (Yunaa3D.tsx).

const OPEN: [number, number] = [0, 4.6];
const SET_A: [number, number] = [4.8, 11.0];
const SET_B: [number, number] = [11.2, 17.0];
const SET_C: [number, number] = [17.2, 21.6];
const CARD = 21.8;
const CARD_END = 26.2;
const ASK: [number, number] = [26.4, 29.0];
const DUR = 29.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '10px 18px', boxSizing: 'border-box'};
const KL: LL = [3.14, 101.69];
const Scrim: React.FC<{o?: number}> = ({o = 0.92}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${o})`}} />;
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];

/** A label with a leader line to a projected 3D point. */
const Callout: React.FC<{k: number; x: number; y: number; to: {x: number; y: number}; big?: string; text: string; hot?: boolean}> = ({k, x, y, to, big, text, hot}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={to.x} y1={to.y} x2={x} y2={y} stroke={hot ? AMBER : C.ink} strokeWidth={2.5} opacity={0.9} />
        <circle cx={to.x} cy={to.y} r={7} fill={hot ? AMBER : C.ink} />
      </svg>
      <div style={{position: 'absolute', left: Math.min(x, 1080 - 380), top: y - 10, ...chipBox, borderColor: hot ? AMBER : '#3A3A37', transform: `translateY(${(1 - k) * 14}px)`}}>
        {big ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: hot ? AMBER : C.ink}}>{big}</div> : null}
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: hot ? C.ink : LBL, marginTop: big ? 6 : 0}}>{text}</div>
      </div>
    </div>
  );
};

// ---------- 0 to 4.6 s: the place and the operation ----------
const Opening: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, width: 520, top: 330, opacity: k * prog(t, 1.2, 1.6, ARRIVE), ...chipBox, borderColor: AMBER, padding: '12px 20px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink}}>17 kes di Lembah Klang selesai.</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 6}}>OPS ANGEL, 24 HINGGA 26 SEP</div>
    </div>
  );
};

// ---------- the three 3D sets ----------
const Sets: React.FC<{t: number}> = ({t}) => {
  const kA = life(t, SET_A, 0.5, 0.35);
  const kB = life(t, SET_B, 0.5, 0.35);
  const kC = life(t, SET_C, 0.5, 0.35);
  const k = Math.max(kA, kB, kC);
  if (k <= 0) return null;
  const set = kA > 0 ? 'A' : kB > 0 ? 'B' : 'C';
  const pose = set === 'A' ? mixPose(A0, A1, prog(t, SET_A[0], SET_A[1], CAMERA)) : set === 'B' ? mixPose(B0, B1, prog(t, SET_B[0], SET_B[1], CAMERA)) : mixPose(C0, C1, prog(t, SET_C[0], SET_C[1], CAMERA));
  const cages = prog(t, 12.8, 14.4);
  const cash = prog(t, 17.7, 19.7);
  const P = yunaaProj(pose);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <YunaaCanvas t={t} pose={pose} set={set} cages={cages} cash={cash} phoneGlow={1} />
      <div style={{position: 'absolute', left: 64, top: 1000 - 26, fontFamily: MONO, fontSize: 18, color: LBL}}>ILUSTRASI 3D, TIADA MANGSA DILUKIS</div>
      {set === 'A' ? (
        <>
          <Callout k={c(5.6, SET_A[1])} x={64} y={580} to={P([0, 5.6, 0.6])} big="Telegram" text="SINDIKET IKLAN DI SINI" hot />
          <Callout k={c(7.0, SET_A[1])} x={600} y={760} to={P([1.2, 3.2, 0.6])} big="20 hingga 30" text="ORANG DITAWAR SEHARI" />
          <div style={{position: 'absolute', left: 64, right: 64, top: 880, ...chipBox, opacity: c(8.6, SET_A[1])}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: C.ink}}>Dikerah: remaja tempatan, warga asing, kanak-kanak bawah umur.</div>
          </div>
        </>
      ) : null}
      {set === 'B' ? (
        <>
          <Callout k={c(11.8, SET_B[1])} x={64} y={580} to={P([GANG_X, 2.0, 4])} big="Ketua, 30" text="LELAKI TEMPATAN" hot />
          <Callout k={c(13.0, SET_B[1])} x={600} y={580} to={P([GANG_X + 1.5, 2.4, 1.2])} big="7 ditahan" text="BAWAH SOSMA" hot />
          <Callout k={c(14.4, SET_B[1])} x={580} y={900} to={P([GANG_X + 3, 1.2, -1.8])} big="2" text="SUDAH DITAHAN, KES LAIN" />
          <Callout k={c(15.2, SET_B[1])} x={760} y={760} to={P(GANG[GANG.length - 1].p.map((v, i) => (i === 1 ? 1.4 : v)) as [number, number, number])} big="1" text="DIBURU" />
        </>
      ) : null}
      {set === 'C' ? (
        <>
          <div style={{position: 'absolute', left: 64, top: 570, ...chipBox, opacity: c(17.5, SET_C[1])}}>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>ANGGARAN POLIS</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink, marginTop: 4}}>100 pelanggan sehari, RM150 seorang</div>
          </div>
          <div style={{position: 'absolute', left: 64, top: 860, opacity: c(19.6, SET_C[1])}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: AMBER, lineHeight: 1}}>RM15,000 sehari</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, marginTop: 8, opacity: prog(t, 20.4, 20.8)}}>RM5.4 juta setahun</div>
          </div>
        </>
      ) : null}
    </div>
  );
};

// ---------- 26.4 to 29 s: the ask ----------
export const ASK_TEXT = {premise: 'SINDIKET IKLAN MANGSA, TERMASUK KANAK-KANAK, DI TELEGRAM', q: 'Siapa patut pantau iklan seperti ini di Telegram?'};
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

const YunaaOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Sets t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: tomorrow in court, and where to report ----------
export const COURT_ROWS: [string, string][] = [
  ['9 AHLI', 'Didakwa esok di Mahkamah Sesyen Petaling Jaya.'],
  ['SEKSYEN 130V(1)', 'Penjara 5 hingga 20 tahun jika sabit.'],
];
const CourtCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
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
      <Head title="ESOK DI MAHKAMAH" tag="23 OKT" t={t} frame={frame} />
      <Rule />
      {COURT_ROWS.map(([who, body], i) => row(205 + i * 200, 0.4 + i * 1.1, who, body))}
      <Band k={ramp(t, 2.8, 3.2)} big="LAPOR: 999" small="Kes kanak-kanak: Talian Kasih 15999." />
    </div>
  );
};

const VIEW = {lat: 3.12, lon: 101.6, alt: 420, tilt: 12, head: 0};
export const yunaa: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'BUKIT AMAN, 22 OKT',
    big: [{w: 'GENG YUNAA'}, {w: 'TUMPAS', s: 'a'}],
    sub: 'Kanak-kanak dieksploitasi, diiklan di Telegram',
    hero: {kind: 'image', src: 'radar/yunaa_cover.png', w: 1080, top: 860},
  },
  dur: DUR,
  date: '22//OKT//2026',
  tag: 'TERKINI',
  headSize: 66,
  head: [
    [{w: 'Geng Yunaa tumpas,', s: 'a'}],
    [{w: 'kanak-kanak dieksploitasi', s: 'b'}],
    [{w: 'melalui Telegram', s: 'b'}],
  ],
  brief: 'Polis: 17 kes pelacuran dan pemerdagangan kanak-kanak. Sembilan didakwa esok.',
  pill: 'Bernama, Utusan, RTM',
  sources: ['bernama.com/bm/jenayah_mahkamah/news.php?id=2624223', 'utusan.com.my/nasional/2026/10/sembilan-geng-yunaa-didakwa-esok', 'berita.rtm.gov.my (Op Angel, 22 Okt)'],
  barcode: ['PAKSI\\RADAR', '22.10.2026', 'LEMBAH KLANG'],
  patches: [WORLD, {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_selangor.png', maskB: 'pantaibarat_kl.png', colB: [1, 0.69, 0]}],
  cam: [
    {t: 0, lat: 3.6, lon: 101.5, alt: 1400, tilt: 6},
    {t: 0.5, lat: 3.6, lon: 101.5, alt: 1400, tilt: 6},
    {t: 3.2, ...VIEW},
    {t: DUR, ...VIEW, alt: 520},
  ],
  fillAlt: [100, 2000],
  hl: {
    'pantaibarat_selangor.png': (t) => 0.6 * span(t, 0.8, DUR - 0.6, 0.5),
    'pantaibarat_kl.png': (t) => 0.6 * span(t, 0.8, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [{lat: KL[0], lon: KL[1], from: 2.6, to: 4.7, label: 'Lembah Klang', sub: 'SELANGOR DAN KUALA LUMPUR', tone: 'amber', side: 'right'}],
  overlay: YunaaOverlay,
  hits: [1.0, 13.0, 19.6],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: BUKIT AMAN VIA BERNAMA, UTUSAN, RTM (22 OKT 2026)', Body: CourtCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.5},
    {at: 0.5, sfx: 'whoosh', vol: 0.3},
    {at: SET_A[0], sfx: 'whoosh', vol: 0.35},
    {at: 5.6, sfx: 'blip', vol: 0.3},
    {at: 7.0, sfx: 'type', vol: 0.3},
    {at: 8.6, sfx: 'type', vol: 0.3},
    {at: SET_B[0], sfx: 'whoosh', vol: 0.35},
    {at: 11.8, sfx: 'blip', vol: 0.3},
    {at: 13.0, sfx: 'impact', vol: 0.45},
    {at: 14.4, sfx: 'blip', vol: 0.25},
    {at: 15.2, sfx: 'blip', vol: 0.25},
    {at: SET_C[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({at: 17.8 + i * 0.24, sfx: 'tear', vol: 0.15})),
    {at: 19.6, sfx: 'impact', vol: 0.5},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarYunaa = makeRadar(yunaa);
