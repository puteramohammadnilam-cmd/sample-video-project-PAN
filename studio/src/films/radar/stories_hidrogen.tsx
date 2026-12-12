// FOKUS on the RADAR engine, built Sabtu 12 Dis 2026 (user pick #14 of the 24 h list; post after polls close, 5.30 ptg).
// Peg: Sumitomo cancels H2ornbill (Bloomberg 8 Dis via FMT/The Star), Premier 9 Dis Kanowit (Malay Mail), Dewan Negara 10 Dis
// (The Edge, Harian Metro), FMT 12 Dis analysts. Facts research/fokus_h2ornbill_agentA.md, _agentB.md, _verify.md.
// Hero: NEW FAMILY in the last 5 "globe flight: Bintulu → Jepun tanker with a price tag" (map layer below, ILUSTRASI LALUAN).
// Cover C (post before: B). Kit tactical 292; hero SFX 'ping' on the arrival in Jepun.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ASK, CLAIM_CUES, CLAIM_S, ClaimBeat, MONEY_CUES, MONEY_S, MoneyBeat, RAIL_CUES, RAIL_S, ROUTE_CUES, ROUTE_S, RailBeat, RouteText, S, SHIP,
  VIEWS_CUES, VIEWS_S, ViewsBeat,
} from './hidrogen/Beats';

type LL = [number, number];
const SWK = stateView('Sarawak');
const SEA = {lat: 42, lon: 127.6, alt: 36000, tilt: 0, head: 0}; // Bintulu lower left, Jepun upper right (checked on stills)
const HOLD = 2.9;
const ROUTE_AT = 8.8; // head (12 words) + brief (11) read over Sarawak from frame 0
const MOVE: [number, number] = [ROUTE_AT, ROUTE_AT + 3.4]; // slow pull-out, sine; the route draws during it
const CLAIM_AT = ROUTE_AT + ROUTE_S;
const MONEY_AT = CLAIM_AT + CLAIM_S;
const RAIL_AT = MONEY_AT + MONEY_S;
const VIEWS_AT = RAIL_AT + RAIL_S;
const SUM_FROM = VIEWS_AT + VIEWS_S;
const BINTULU: LL = [3.17, 113.04];

// Sea lane, ILUSTRASI: Bintulu → Laut China Selatan → Selat Luzon → Laut Filipina → pantai selatan Honshu
const LANE: LL[] = [
  BINTULU, [4.6, 113.6], [8.0, 114.6], [12.0, 116.0], [16.0, 118.2], [19.6, 120.4], [21.2, 121.4],
  [24.0, 124.0], [27.5, 128.0], [30.6, 132.0], [32.9, 135.0], [34.2, 137.6], [34.9, 139.4],
];
const JEPUN: LL = LANE[LANE.length - 1];

const STATUS: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'HIDROGEN SARAWAK, KINI',
  rows: [
    {k: 'H2ORNBILL, UNTUK JEPUN', v: 'Dibatalkan oleh Sumitomo', src: 'BLOOMBERG, 8 DIS'},
    {k: 'H2BISCUS, UNTUK KOREA', v: 'Masih dirancang, kapasiti dikecilkan', src: 'THE STAR, FMT'},
    {k: 'KEGUNAAN DOMESTIK', v: 'Loji Darul Hana, 4 tan sebulan', src: 'THE STAR, 9 DIS'},
  ],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.6, 10) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {ROUTE_AT, CLAIM_AT, MONEY_AT, RAIL_AT, VIEWS_AT, SUM_FROM, DUR, SHIP0: ROUTE_AT + SHIP[0], SHIP1: ROUTE_AT + SHIP[1]};

const INK = '#F2F0E8';
const LBL = '#A9A8A2';

/** Distance along the lane in degrees (flat, good enough to pace the ship evenly). */
const seg = LANE.slice(1).map((p, i) => Math.hypot(p[0] - LANE[i][0], (p[1] - LANE[i][1]) * Math.cos((p[0] * Math.PI) / 180)));
const total = seg.reduce((a, b) => a + b, 0);
const along = (f: number): LL => {
  let d = f * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const u = Math.min(1, d / seg[i]);
      return [LANE[i][0] + (LANE[i + 1][0] - LANE[i][0]) * u, LANE[i][1] + (LANE[i + 1][1] - LANE[i][1]) * u];
    }
    d -= seg[i];
  }
  return JEPUN;
};
const lanePts = (f: number, n = 90): LL[] => {
  const m = Math.max(2, Math.round(n * f));
  return Array.from({length: m}, (_, i) => along((i / (m - 1)) * f));
};

const Tag: React.FC<{x: number; y: number; k: number; price: string; note: string; hot: boolean; top?: number; right?: boolean}> = ({x, y, k, price, note, hot, top, right}) => (
  <div style={{position: 'absolute', ...(x > 560 && !right ? {right: 1080 - x + 30} : {left: x + 30}), top: top ?? (y < 900 ? y + 20 : y - 150), opacity: k, background: hot ? AMBER : '#050505', border: `3px solid ${AMBER}`, padding: '8px 16px', boxShadow: '0 10px 24px rgba(0,0,0,0.55)'}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: hot ? '#050505' : AMBER}}>{note}</div>
    <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 56, lineHeight: 1, color: hot ? '#050505' : INK}}>{price}</div>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: hot ? '#050505' : LBL}}>SEKILOGRAM</div>
  </div>
);
const Place: React.FC<{x: number; y: number; k: number; name: string; side?: 'l' | 'r'}> = ({x, y, k, name, side = 'r'}) => (
  <div style={{position: 'absolute', top: y - 22, ...(side === 'r' ? {left: x + 20} : {right: 1080 - x + 20}), opacity: k, background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
);

/** The hero on the map: the lane draws during the pull-out, the tanker sails it; price tags only at the two sourced ends (RM20 Bintulu, RM50 Jepun). */
const Lane: React.FC<OverlayProps> = ({t, proj}) => {
  const T = t - ROUTE_AT;
  const k = prog(T, 0.2, 0.7) * (1 - prog(t, CLAIM_AT - 0.3, CLAIM_AT + 0.4, LEAVE));
  if (k <= 0) return null;
  const draw = prog(T, 0.4, MOVE[1] - ROUTE_AT, (u) => 0.5 - Math.cos(Math.PI * u) / 2);
  const ship = prog(T, SHIP[0], SHIP[1], (u) => 0.5 - Math.cos(Math.PI * u) / 2);
  const pts = lanePts(draw).map(([la, lo]) => proj(la, lo)).filter((p) => p.visible);
  const sp = proj(...along(ship));
  const b = proj(...BINTULU);
  const j = proj(...JEPUN);
  const landed = prog(T, SHIP[1] - 0.1, SHIP[1] + 0.3, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <polyline points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="none" stroke={AMBER} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
        <circle cx={b.x} cy={b.y} r={11} fill={AMBER} />
        <circle cx={j.x} cy={j.y} r={11} fill={INK} opacity={prog(T, MOVE[1] - ROUTE_AT - 0.4, MOVE[1] - ROUTE_AT)} />
        <circle cx={j.x} cy={j.y} r={11 + 30 * landed} fill="none" stroke={AMBER} strokeWidth={3} opacity={(1 - landed) * prog(T, SHIP[1] - 0.1, SHIP[1])} />
        {ship > 0 || T >= SHIP[0] ? (
          <g transform={`translate(${sp.x} ${sp.y})`} opacity={prog(T, SHIP[0] - 0.3, SHIP[0])}>
            <circle r={16} fill="#050505" stroke={AMBER} strokeWidth={4} />
            <circle r={6} fill={AMBER} />
          </g>
        ) : null}
      </svg>
      <Place x={b.x} y={b.y} k={prog(T, 0.3, 0.7)} name="BINTULU" side="l" />
      <Place x={j.x} y={j.y} k={prog(T, MOVE[1] - ROUTE_AT - 0.4, MOVE[1] - ROUTE_AT)} name="JEPUN" side="l" />
      {/* only the two sourced ends carry a price: Borneo Post's estimate at Bintulu, the SEDC chairman's figure in Jepun */}
      <Tag x={b.x} y={b.y} top={b.y - 60} right k={prog(T, SHIP[0] - 0.4, SHIP[0], ARRIVE)} price="RM20" note="DI SARAWAK, KURANG" hot={false} />
      <Tag x={j.x} y={j.y} top={j.y + 34} k={landed > 0 ? Math.min(1, landed) : 0} price="RM50" note="DI JEPUN, KIRA-KIRA" hot />
      <div style={{position: 'absolute', left: 112, top: 1090, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: '#050505', background: AMBER, padding: '4px 12px', opacity: prog(T, 1.0, 1.4)}}>ILUSTRASI LALUAN</div>
    </div>
  );
};

const Over: React.FC<OverlayProps> = (p) => <Lane {...p} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CLAIM_AT - 0.3, CLAIM_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <RouteText T={t - ROUTE_AT} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: cards}} />
      <ClaimBeat T={t - CLAIM_AT} />
      <MoneyBeat T={t - MONEY_AT} />
      <RailBeat T={t - RAIL_AT} />
      <ViewsBeat T={t - VIEWS_AT} />
    </>
  );
};

const SWK_PATCH = {...statePatch('Sarawak'), show: 'swk_show'};
const swkLit = (t: number) => 0.5 * prog(t, 0.2, 1.0, ARRIVE) * (1 - 0.6 * prog(t, MOVE[0], MOVE[1], LEAVE));

export const hidrogen: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 292},
  label: {series: 'FOKUS', topic: 'Ekonomi'},
  coverCard: {
    layout: 'C',
    kicker: 'SUMITOMO MENGESAHKAN, 8 DIS',
    big: [{w: 'RM8.5 BILION', s: 'a'}, {w: '\nPROJEK HIDROGEN'}, {w: '\nDIBATALKAN'}],
    bigSize: 92,
    sub: 'Nilai anggaran Bloomberg. Sarawak kata hidrogen diteruskan.',
    hero: {kind: 'image', src: 'radar/h2/plate_site.png', w: 1240, top: 0, tag: {text: 'ILUSTRASI', x: 112, y: 1590}},
  },
  dur: DUR,
  date: '12//DIS//2026',
  tag: 'SARAWAK, SABTU 12 DIS',
  headSize: 54,
  head: [[{w: S.head1, s: 'b'}], [{w: S.head2, s: 'a'}]],
  brief: S.brief,
  pill: 'FMT',
  sources: [
    'freemalaysiatoday.com (8 Dis): Sumitomo-backed RM8.5bil Sarawak hydrogen project scrapped (Bloomberg)',
    'thestar.com.my (9 Dis): Sarawak staying the course on hydrogen despite setbacks',
    'malaymail.com (9 Dis): Sarawak to press ahead with hydrogen plans, says Abang Johari',
    'theedgemalaysia.com (10 Dis), hmetro.com.my: Dewan Negara, tiada implikasi kewangan',
    'freemalaysiatoday.com (9 dan 12 Dis): DAP Sarawak; penganalisis',
    'theborneopost.com (27 Mei 2026): SEDC Energy kepada Nikkei Asia',
    'sumitomocorp.com (18 Dis 2023): H2ornbill, 90,000 tan setahun',
  ],
  barcode: ['PAKSI\\FOKUS', '12.12.2026', 'SARAWAK'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sarawak.png'}, SWK_PATCH],
  hl: {
    'seasia_sarawak.png': swkLit,
    'states/sarawak_mask.png': swkLit,
    swk_show: (t) => 1 - prog(t, MOVE[0], MOVE[0] + 1.2) + prog(t, SUM_FROM - 3.2, SUM_FROM - 1.6),
  },
  cam: [
    {t: 0, ...SWK},
    {t: MOVE[0], ...SWK},
    {t: MOVE[1], ...SEA},
    {t: CLAIM_AT - 0.3, ...SEA}, // still under the Jepun seal (calm-intro rule); the ship moves instead
    {t: SUM_FROM - 3.4, ...SEA, lat: 20, lon: 118, alt: SEA.alt * 0.45},
    {t: SUM_FROM, ...SWK},
    {t: DUR, ...SWK, alt: SWK.alt * 0.92},
  ],
  seals: [
    {place: 'Sarawak', from: 0.15, to: HOLD, style: 'orbit', tag: 'PROJEK HIDROGEN BINTULU'},
    {place: 'Jepun', from: MOVE[1] + 0.05, to: CLAIM_AT - 0.3, style: 'seal', lat: 37.2, lon: 138.6, size: 84},
  ],
  badges: [],
  pins: [{lat: BINTULU[0], lon: BINTULU[1], from: 3.3, to: ROUTE_AT + 0.3, label: 'BINTULU', sub: 'TAPAK PROJEK H2ORNBILL'}],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BLOOMBERG VIA FMT DAN THE STAR (8-9 DIS), MALAY MAIL (9 DIS), THE EDGE (10 DIS), BORNEO POST, SUMITOMO. FOTO: BERNAMA, WIKIMEDIA COMMONS. LALUAN DAN TAPAK: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 3.3, sfx: 'tick', vol: 0.18},
    {at: MOVE[0], sfx: 'whoosh', vol: 0.22},
    {at: ROUTE_AT + ROUTE_CUES.ship, sfx: 'blip', vol: 0.18},
    {at: ROUTE_AT + ROUTE_CUES.land, sfx: 'ping', vol: 0.3},
    {at: ROUTE_AT + ROUTE_CUES.l5, sfx: 'tick', vol: 0.15},
    {at: CLAIM_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: CLAIM_AT + CLAIM_CUES.sa, sfx: 'stamp', vol: 0.24},
    {at: CLAIM_AT + CLAIM_CUES.sb, sfx: 'stamp', vol: 0.2},
    {at: MONEY_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...MONEY_CUES.rows.map((s) => ({at: MONEY_AT + s, sfx: 'tick', vol: 0.14})),
    {at: RAIL_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...RAIL_CUES.stops.map((s) => ({at: RAIL_AT + s, sfx: 'tick', vol: 0.15})),
    {at: VIEWS_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...VIEWS_CUES.rows.map((s) => ({at: VIEWS_AT + s, sfx: 'tick', vol: 0.13})),
    {at: VIEWS_AT + VIEWS_CUES.last, sfx: 'blip', vol: 0.16},
  ],
};

export const FokusHidrogen = makeRadar(hidrogen);
