// Beats for RADAR '46,384 PATI dihantar pulang' (Wed 2 Dis 2026). Facts: research/radar_patipulang_facts.md, plan research/plan_patipulang.md.
// Editorial: Malaysia-first (memory feedback-myanmar-stance). Counts: Saifuddin's written reply to Teresa Kok via FMT (1 Jan to 5 Okt 2026).
// Routes run from Malaysia to each country's centre (emblems.json), width to scale with the count; they are not real travel routes.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';

export {life, readS, wordsOf};
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const fmt = (n: number) => n.toLocaleString('en-US');

export const S = {
  head1: '46,384 PATI',
  head2: 'dihantar pulang dari Malaysia,',
  head3: '1 Jan hingga 5 Okt.',
  brief: 'Paling ramai ke Indonesia, kata Menteri Dalam Negeri.',
};

// ---------- 1. routes: biggest first ----------
export type Route = {place: string; label: string; n: number; lat: number; lon: number; side: 'left' | 'right'; dy: number};
export const MY: [number, number] = [3.9, 102.3];
export const ROUTES: Route[] = [
  {place: 'Indonesia', label: 'INDONESIA', n: 17438, lat: -0.971, lon: 114.147, side: 'right', dy: -70},
  {place: 'Myanmar', label: 'MYANMAR', n: 11569, lat: 21.679, lon: 95.949, side: 'right', dy: -10},
  {place: 'Bangladesh', label: 'BANGLADESH', n: 5717, lat: 24.302, lon: 89.775, side: 'left', dy: 20},
  {place: 'Filipina', label: 'FILIPINA', n: 3825, lat: 16.967, lon: 121.379, side: 'right', dy: 10},
  {place: 'Thailand', label: 'THAILAND', n: 1926, lat: 15.508, lon: 101.32, side: 'right', dy: 20},
];
export const TOTAL = 46384;
export const OTHERS = TOTAL - ROUTES.reduce((a, r) => a + r.n, 0); // 5,909, DIKIRA PAKSI
export const ROUTE_LINE = 'Paling ramai ke Indonesia, kemudian Myanmar dan Bangladesh.';
export const ROUTE_SRC = 'SUMBER: JAWAPAN BERTULIS KDN, LAPOR FMT 1 DIS';
const STEP = 1.05;
const DRAW = 0.75;
export const routeAt = (i: number) => 0.5 + i * STEP;
const LINE_AT = routeAt(ROUTES.length) + 0.3;
export const OTHERS_LINE = `Lagi ${fmt(OTHERS)} orang dari negara lain.`;
const OTHERS_AT = LINE_AT + readS(wordsOf(ROUTE_LINE)) + 0.2;
export const ROUTES_S = r20(OTHERS_AT + readS(wordsOf(OTHERS_LINE)) + 1.4);
const NOTE = 'GARISAN: NEGARA ASAL, BUKAN LALUAN. LEBAR IKUT JUMLAH';

const ribbon = (a: {x: number; y: number}, b: {x: number; y: number}) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const bow = 0.18;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx - dy * bow).toFixed(1)} ${(my + dx * bow).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};
const chipCss: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, letterSpacing: 1, lineHeight: 1.1, padding: '5px 12px', whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.88)', color: INK};

/** Map layer: ribbons + count chips. at = beat start (story s). */
export const RoutesMap: React.FC<OverlayProps & {at: number; to: number}> = ({t, proj, at, to}) => {
  const k = life(t, at, to, 0.3, 0.4);
  if (k <= 0) return null;
  const T = t - at;
  const o = proj(MY[0], MY[1], 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {ROUTES.map((r, i) => {
          const p = proj(r.lat, r.lon, 0);
          const d = prog(T, routeAt(i), routeAt(i) + DRAW, CAMERA);
          if (d <= 0 || !p.visible) return null;
          const w = 5 + 30 * (r.n / ROUTES[0].n);
          return <path key={r.place} d={ribbon(o, p)} fill="none" stroke={AMBER} strokeOpacity={0.88} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={`${d} 1`} />;
        })}
        <circle cx={o.x} cy={o.y} r={12} fill={INK} stroke="#050505" strokeWidth={4} />
      </svg>
      {ROUTES.map((r, i) => {
        const p = proj(r.lat, r.lon, 0);
        const kc = prog(T, routeAt(i) + DRAW - 0.1, routeAt(i) + DRAW + 0.25, ARRIVE);
        if (kc <= 0 || !p.visible) return null;
        const pos: React.CSSProperties = r.side === 'right' ? {left: p.x + 40} : {right: 1080 - p.x + 40};
        return (
          <div key={r.place} style={{position: 'absolute', top: p.y + r.dy - 22, ...pos, ...chipCss, opacity: kc}}>
            <div style={{fontSize: 22, color: LBL}}>{r.label}</div>
            <div style={{fontSize: 30, color: AMBER}}>{fmt(r.n)}</div>
          </div>
        );
      })}
    </div>
  );
};
export const RoutesText: React.FC<{t: number; at: number; to: number}> = ({t, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  const T = t - at;
  const big: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5, color: INK};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('DIHANTAR PULANG, 1 JAN HINGGA 5 OKT 2026')}
      <div style={{position: 'absolute', left: X, top: 462, width: 840, ...big, ...rise(prog(T, LINE_AT, LINE_AT + 0.4, ARRIVE))}}>{ROUTE_LINE}</div>
      <div style={{position: 'absolute', left: X, top: 568, width: 840, ...big, fontSize: 36, color: LBL, ...rise(prog(T, OTHERS_AT, OTHERS_AT + 0.4, ARRIVE))}}>{OTHERS_LINE}</div>
      {src(NOTE, 1086, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};
export const RoutesSrc: React.FC<{t: number; at: number; to: number}> = ({t, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  return k > 0 ? src(ROUTE_SRC, 626, k * prog(t - at, OTHERS_AT, OTHERS_AT + 0.4, ARRIVE)) : null;
};
export const ROUTE_CUES = ROUTES.map((_, i) => routeAt(i));

// ---------- 2. cost card: what holding detainees costs, who pays for returns ----------
type CostLine = {text: string; src: string; amber?: boolean};
// advisor MUSTs: RM1.87 juta is the cost of holding detainees on 31 Mac, NOT of sending them home (said on screen); no annualising;
// the unverified "Myanmar pays" line is replaced by the 29 Sep navy-ship fact; "tidak jumpa angka rasmi", never "belum didedahkan".
export const COST = {
  big: 'RM1.87 JUTA SEHARI',
  bigSub: 'Kos jaga 20,775 tahanan di depoh imigresen pada 31 Mac. Ini bukan kos hantar pulang.',
  bigSrc: 'SUMBER: JABATAN IMIGRESEN VIA UTUSAN, 15 MEI',
  lines: [
    {text: '1,476 warga Myanmar pulang dengan kapal tentera laut Myanmar pada 29 Sep.', src: 'KDN, JAWAPAN PARLIMEN, VIA THE STAR 17 NOV'},
    {text: 'Kos hantar pulang tahun ini: PAKSI tidak jumpa angka rasmi.', src: 'SEMAKAN PAKSI, 2 DIS', amber: true},
  ] as CostLine[],
};
const C0 = 0.3;
const C1 = C0 + 0.6 + readS(wordsOf(COST.bigSub)) + 0.4;
const C2 = C1 + readS(wordsOf(COST.lines[0].text)) + 0.4;
export const COST_S = r20(C2 + readS(wordsOf(COST.lines[1].text)) + 1.6);
export const COST_CUES = {big: C0, l1: C1, l2: C2};
export const CostCard: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, COST_S, 0.4, 0.35);
  if (k <= 0) return null;
  const kBig = prog(T, C0, C0 + 0.45, ARRIVE);
  const kSub = prog(T, C0 + 0.5, C0 + 0.9, ARRIVE);
  const at = [C1, C2];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('KOS KEPADA MALAYSIA')}
      <div style={{position: 'absolute', left: X, top: 462, fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -2, color: AMBER, ...rise(kBig)}}>{COST.big}</div>
      <div style={{position: 'absolute', left: X, top: 572, width: 830, fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.16, color: INK, ...rise(kSub)}}>{COST.bigSub}</div>
      {src(COST.bigSrc, 678, kSub)}
      {COST.lines.map((l, i) => {
        const kl = prog(T, at[i], at[i] + 0.4, ARRIVE);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 780 + i * 150, width: 830, ...rise(kl)}}>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.14, color: l.amber ? AMBER : INK}}>{l.text}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 6}}>SUMBER: {l.src}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 3. ending ----------
export const ASK = 'Siapa patut tanggung kos hantar pulang PATI?';
