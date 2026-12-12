// RADAR, 10 Nov 2026 (for ~23:00): JPS flood warning for Pahang (PRABN poster "AMARAN BANJIR NEGERI PAHANG", ref
// JPS-PRABN-PHG-AB-09112026-2200_kemaskini_01, updated Tue 10 Nov 8.00 am): floods forecast from 1.00 am Wed 11 Nov to 11.59 pm
// Sat 14 Nov in Jerantut (Lembangan Sungai Pahang) and Rompin (Lembangan Sungai Rompin), low ground within 5 km of the river;
// trigger: MetMalaysia continuous-rain warning (Waspada) of Mon 9 Nov 8.30 am plus JPS flood models; "boleh berlaku lebih awal
// atau lewat". JPS Public InfoBanjir at 8.15 pm Tue: every Jerantut and Rompin station below its Waspada (alert) level, e.g.
// Sg. Pahang di Jerantut Feri 40.59 m (Waspada 45.00), Sg. Rompin di Kg. Aur 10.87 m (Waspada 14.00). Kept OFF screen: Endau and
// Pontian basins (8 Nov version only), PPS or evacuees (none found), hotlines (no official page seen), the rain field numbers.
// Facts: research/radar_rompin_facts.md. Poster: research/rompin_poster_*.jpg. Rivers: rompin/rivers.json (OSM).
// Open: whole Pahang with the orbit seal and both districts lit, the two named rivers drawn with district chips, then one dive to
// the Jerantut Feri gauge on Sungai Pahang. Hero: the two real gauges, water level against the Waspada line. Then the JPS poster
// with the window marked, the named kampung (in both the poster and HM/NST), summary: log. Cover B. Kit: tactical.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './jerantut/dive.json';
import RIVERS from './rompin/rivers.json';

type LL = [number, number];
// JPS station file (newrtureadings.json, id _CJRT0032): Sg. Pahang di Jerantut Feri
const GAUGE: LL = [3.959972, 102.426092];
const JERANTUT_TOWN: LL = [3.936659, 102.371955]; // OpenStreetMap
const KUALA_ROMPIN: LL = [2.80581, 103.488504]; // OpenStreetMap
const JERANTUT_C: LL = [4.243, 102.516]; // district centroid (geoBoundaries)
const ROMPIN_C: LL = [2.904, 103.477];
const TARGET = GAUGE;
const OPEN = stateView('Pahang');
const LANDED = {lat: 3.952, lon: 102.42, alt: 26, tilt: 34, head: 20};

const CHIPS_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const DIVE_FROM = 4.9; // chips fully up by 3.65, held 1.25 s on the still map
const LAND = DIVE_FROM + 3.1; // 1541 km to 26 km = 59x; diveRule needs 0.75 ln(59) = 3.06 s

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const GAUGE_AT = LAND + 1.5; // station pin held ≥1.2 s on the still landing first (introRule); gauges in the top slot (y 392 to 896), clear of the mission band
const LINE_AT = LAND + 2.35; // 7 words
const DOC_AT = LINE_AT + 3.1;
const DOC_S = 3.4; // 7 words + the card
const KAMP_AT = DOC_AT + DOC_S;
const KAMP_S = 5.6; // 9 place names, then 8 words up 3.4 s
const SUM_FROM = KAMP_AT + KAMP_S;

// The closing question: a draft until the user approves it (feedback-closing-question). Swap the text here only.
const ASK = 'Bila patut penduduk kawasan rendah dipindahkan?';
const ENTRIES = [
  {time: '8.15 MLM SELASA', text: 'Sungai bawah paras waspada.'},
  {time: '1 PAGI RABU', text: 'Tempoh ramalan banjir bermula.', live: true},
];
const LOG_SRC = 'JPS PRABN, JPS PUBLIC INFOBANJIR';
const STATUS: SummaryBeat = {kind: 'log', from: 0, to: 0, entries: ENTRIES, sources: LOG_SRC};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...ENTRIES.flatMap((e) => [e.time, e.text]), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.2) * 20) / 20;

// The state and dive1/2 levels carry the two districts as maskA (lit) and the state outline as maskB.
const RJ = ['rompin/rj_mask.png', 'rompin/rj_dive1_mask.png', 'rompin/rj_dive2_mask.png', 'rompin/rj_dive3_mask.png'];
const PATCHES = divePatches(DIVE as DiveSpec).map((p, i) => ({...p, maskA: RJ[i], maskB: p.maskA}));

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const WATER = '#6E93AE';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- open: the two named rivers and district chips on the whole-state view ----------
const pahang = (RIVERS['Sungai Pahang'] as LL[]).filter(([la]) => la > 3.74); // the reach inside Jerantut
const rompinR = RIVERS['Sungai Rompin'] as LL[];
const CHIPS_TO = DIVE_FROM + 0.6;
const Chip: React.FC<{name: string; note: string}> = ({name, note}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '3px 10px'}}>{note}</div>
  </div>
);
type ChipSpec = {name: string; note: string; at: LL; x: number; y: number; t0: number};
const CHIPS: ChipSpec[] = [
  {name: 'JERANTUT', note: 'LEMBANGAN SG. PAHANG', at: JERANTUT_C, x: 112, y: 470, t0: 0.15},
  {name: 'ROMPIN', note: 'LEMBANGAN SG. ROMPIN', at: ROMPIN_C, x: 500, y: 960, t0: 0.45},
];
const Open: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, CHIPS_FROM, CHIPS_TO) * (1 - cover);
  if (k <= 0) return null;
  const s = t - CHIPS_FROM;
  const draw = prog(s, 0.1, 1.1, CAMERA);
  const path = (pts: LL[]) => pts.map(([la, lo], i) => { const p = proj(la, lo); return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(' ');
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, top: 392, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,0.86)', padding: '8px 14px', ...rise(prog(s, 0.05, 0.35, ARRIVE), 8)}}>
        <span style={{width: 18, height: 18, borderRadius: 9, background: AMBER}} />
        <span style={{...kick, color: INK}}>AMARAN BANJIR JPS, 11 HINGGA 14 NOV</span>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {draw > 0
          ? [pahang, rompinR].map((pts, i) => (
              <g key={i}>
                <path d={path(pts)} fill="none" stroke="rgba(5,5,5,0.7)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
                <path d={path(pts)} fill="none" stroke={AMBER} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
              </g>
            ))
          : null}
        {CHIPS.map((c) => {
          const p = proj(c.at[0], c.at[1]);
          const a = prog(s, c.t0, c.t0 + 0.4, ARRIVE);
          return (
            <g key={c.name} opacity={a}>
              <line x1={c.x + 20} y1={c.y + 22} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
              <circle cx={p.x} cy={p.y} r={6} fill="#fff" />
            </g>
          );
        })}
      </svg>
      {CHIPS.map((c) => (
        <div key={c.name} style={{position: 'absolute', left: c.x, top: c.y, ...rise(prog(s, c.t0, c.t0 + 0.4, ARRIVE), 10)}}>
          <Chip name={c.name} note={c.note} />
        </div>
      ))}
    </div>
  );
};

// ---------- hero: two real JPS gauges, water level against the Waspada line (true scale per gauge) ----------
// Both gauges span 12 m, so 1 m is the same height on each (4.41 m and 3.13 m compare honestly).
type Gauge = {river: string; station: string; now: number; waspada: number; amaran: number; bahaya: number; lo: number; hi: number; x: number};
const GAUGES: Gauge[] = [
  {river: 'SG. PAHANG', station: 'JERANTUT FERI', now: 40.59, waspada: 45.0, amaran: 47.0, bahaya: 49.0, lo: 38, hi: 50, x: 140},
  {river: 'SG. ROMPIN', station: 'KG. AUR', now: 10.87, waspada: 14.0, amaran: 15.0, bahaya: 16.0, lo: 5.5, hi: 17.5, x: 500},
];
const COL_TOP = 510;
const COL_H = 290;
const COL_W = 84;
const GaugeCol: React.FC<{g: Gauge; s: number}> = ({g, s}) => {
  const y = (m: number) => COL_TOP + COL_H * (1 - (m - g.lo) / (g.hi - g.lo));
  const fill = prog(s, 0.4, 1.3, CAMERA);
  const level = g.lo + (g.now - g.lo) * fill;
  const gapK = prog(s, 1.4, 1.8, ARRIVE);
  const lines = [
    {m: g.waspada, name: 'WASPADA', c: AMBER},
    {m: g.amaran, name: 'AMARAN', c: LBL},
    {m: g.bahaya, name: 'BAHAYA', c: LBL},
  ];
  const gap = (g.waspada - g.now).toFixed(2);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <rect x={g.x} y={COL_TOP} width={COL_W} height={COL_H} fill={DIM} fillOpacity={0.55} stroke={LBL} strokeWidth={2} />
        <rect x={g.x + 2} y={y(level)} width={COL_W - 4} height={COL_TOP + COL_H - 2 - y(level)} fill={WATER} />
        {lines.map((l) => (
          <line key={l.name} x1={g.x - 10} y1={y(l.m)} x2={g.x + COL_W + 10} y2={y(l.m)} stroke={l.c} strokeWidth={l.name === 'WASPADA' ? 4 : 2} strokeDasharray={l.name === 'WASPADA' ? undefined : '8 6'} opacity={prog(s, 0.2, 0.5)} />
        ))}
        <g opacity={gapK}>
          <line x1={g.x + COL_W + 22} y1={y(g.waspada) + 4} x2={g.x + COL_W + 22} y2={y(g.now) - 4} stroke={AMBER} strokeWidth={3} />
          <path d={`M${g.x + COL_W + 14} ${y(g.waspada) + 14} l8 -10 l8 10`} fill="none" stroke={AMBER} strokeWidth={3} />
        </g>
      </svg>
      {lines.map((l) => (
        <div key={l.name} style={{position: 'absolute', left: g.x + COL_W + 40, top: y(l.m) - 16, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: l.c, opacity: prog(s, 0.2, 0.5), display: l.name === 'WASPADA' && gapK > 0 ? 'none' : 'block'}}>{l.name}</div>
      ))}
      <div style={{position: 'absolute', left: g.x + COL_W + 40, top: (y(g.waspada) + y(g.now)) / 2 - 40, ...rise(gapK, 8)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: AMBER}}>{gap} m</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, marginTop: 6}}>LAGI KE WASPADA</div>
      </div>
      <div style={{position: 'absolute', left: g.x - 10, top: COL_TOP - 74, width: 330, opacity: prog(s, 0.1, 0.4)}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK}}>{g.river}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>{g.station}</div>
      </div>
      <div style={{position: 'absolute', left: g.x - 10, top: COL_TOP + COL_H + 10, width: 340, fontFamily: MONO, fontWeight: 700, fontSize: 22, lineHeight: 1.2, color: LBL, opacity: gapK}}>
        <div>BACAAN {g.now.toFixed(2)} M</div>
        <div>WASPADA {g.waspada.toFixed(2)} M</div>
      </div>
    </>
  );
};
const GaugeScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, GAUGE_AT, DOC_AT + 0.2);
  if (k <= 0) return null;
  const s = t - GAUGE_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {/* local panel: the map keeps moving round it (moving background); right edge x 840, clear of the series tag */}
      <div style={{position: 'absolute', left: 88, top: 392, width: 752, height: 504, background: 'rgba(5,5,5,0.8)', borderRadius: 6}} />
      <div style={{position: 'absolute', left: X0, top: 404, width: W0, ...kick, opacity: prog(s, 0.05, 0.35, ARRIVE)}}>ARAS SUNGAI, JPS, SELASA 8.15 MLM</div>
      {GAUGES.map((g) => <GaugeCol key={g.station} g={g} s={s} />)}
      <div style={{position: 'absolute', left: X0, top: 950, width: W0, textShadow: '0 2px 12px rgba(5,5,5,0.95)', ...said(46), ...rise(prog(t, LINE_AT, LINE_AT + 0.4, ARRIVE), 10)}}>
        Malam ini, sungai masih <span style={{color: AMBER}}>bawah paras waspada.</span>
      </div>
      <div style={{position: 'absolute', left: X0 - 10, top: 1066, padding: '4px 10px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#DAD8D0', opacity: prog(t, LINE_AT + 0.4, LINE_AT + 0.7)}}>
        SEMUA STESEN JPS DI JERANTUT DAN ROMPIN, 8 HINGGA 8.15 MLM
      </div>
    </div>
  );
};

// ---------- the real poster: JPS PRABN, updated Tue 8.00 am, with the window marked ----------
const CARD_W = W0;
const CARD_SC = CARD_W / 1537; // poster_card.png (1537 x 482): title, update line, paragraph, window line
const CARD_H = Math.round(482 * CARD_SC);
const CARD_Y = 480;
const MARK = {left: 478, top: 432, width: 1052, height: 42}; // "11 November 2026, 01:00 pagi hingga 14 November 2026, 11:59 malam"
const DocScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DOC_AT, KAMP_AT);
  if (k <= 0) return null;
  const s = t - DOC_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>POSTER JPS PRABN, DIKEMAS KINI SELASA 8 PAGI</div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y, width: CARD_W, height: CARD_H, overflow: 'hidden', borderRadius: 4, background: '#fff', boxShadow: '0 14px 30px rgba(0,0,0,0.5)', ...rise(prog(s, 0.2, 0.6, ARRIVE), 14)}}>
        <Img src={staticFile('radar/rompin/poster_card.png')} style={{width: CARD_W, height: CARD_H, display: 'block'}} />
        <div style={{position: 'absolute', left: MARK.left * CARD_SC, top: MARK.top * CARD_SC, height: MARK.height * CARD_SC, width: MARK.width * CARD_SC * prog(s, 0.5, 1.1, ARRIVE), background: 'rgba(255,176,0,0.45)', mixBlendMode: 'multiply'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y + CARD_H + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.5, 0.8)}}>POSTER RASMI, JPS PUBLIC INFOBANJIR</div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y + CARD_H + 70, width: W0, ...said(48, AMBER), ...rise(prog(s, 0.6, 1.0, ARRIVE), 10)}}>
        Banjir boleh berlaku lebih awal, kata JPS.
      </div>
    </div>
  );
};

// ---------- where: the named places (in both the poster and HM/NST), then JPS's own instruction ----------
const PLACES: {name: string; river: string; rows: string[]}[] = [
  {name: 'JERANTUT', river: 'SG. PAHANG', rows: ['Taman Ria', 'Felda Gelanggi 1 & 3', 'Kg. Baharu', 'Kg. Besul', 'Kg. Jerangsang']},
  {name: 'ROMPIN', river: 'SG. ROMPIN', rows: ['Kg. Aur', 'Kg. Meripoh', 'Kg. Tebu Hitam', 'Kg. Sarang Tiong']},
];
const KampScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, KAMP_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - KAMP_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>ANTARA KAWASAN YANG DISENARAIKAN JPS</div>
      {PLACES.map((p, c) => (
        <div key={p.name} style={{position: 'absolute', left: X0 + c * 410, top: 496, width: 380}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK, letterSpacing: 2, ...rise(prog(s, 0.2 + c * 0.3, 0.6 + c * 0.3, ARRIVE), 8)}}>{p.name}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, marginBottom: 14, opacity: prog(s, 0.3 + c * 0.3, 0.6 + c * 0.3)}}>{p.river}</div>
          {p.rows.map((r, i) => (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 14, height: 58, ...rise(prog(s, 0.5 + c * 0.3 + i * 0.18, 0.85 + c * 0.3 + i * 0.18, ARRIVE), 8)}}>
              <div style={{width: 14, height: 14, background: AMBER, flexShrink: 0}} />
              <div style={{...said(36)}}>{r}</div>
            </div>
          ))}
        </div>
      ))}
      <div style={{position: 'absolute', left: X0, top: 900, width: W0, height: 3, background: LBL, opacity: prog(s, 1.9, 2.2)}} />
      <div style={{position: 'absolute', left: X0, top: 930, width: W0, ...said(44, AMBER), ...rise(prog(s, 2.1, 2.5, ARRIVE), 10)}}>
        Penduduk diminta berwaspada dan ikut arahan pihak berkuasa.
      </div>
      <div style={{position: 'absolute', left: X0, top: 1060, width: W0, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 2.6, 2.9)}}>
        INFO SEMASA: APP MYPUBLICINFOBANJIR. SENARAI PENUH DALAM POSTER JPS.
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <GaugeScene t={t} />
    <Scrim k={life(t, DOC_AT, SUM_FROM)} />
    <DocScene t={t} />
    <KampScene t={t} />
  </>
);

const lit = (t: number) => 0.85 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
const outline = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
const PINS_TO = GAUGE_AT + 0.05; // gone before the gauge panel covers the top slot
// Under every beat the camera drifts along the river (moving background), never a big move (moveRule).
const DRIFT_1 = {lat: 3.954, lon: 102.423, alt: 24.5, tilt: 34, head: 22};
const DRIFT_2 = {lat: 3.956, lon: 102.426, alt: 23, tilt: 34, head: 25};
const DRIFT_3 = {lat: 3.958, lon: 102.429, alt: 21.5, tilt: 34, head: 28};

export const rompin: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 131},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'B',
    kicker: 'AMARAN BANJIR JPS, RABU HINGGA SABTU',
    big: [{w: 'JERANTUT,', s: 'a'}, {w: 'ROMPIN', s: 'a'}],
    sub: 'Kawasan rendah dalam lingkungan 5\u00a0km di sekitar lembangan Sungai Pahang dan Sungai Rompin.',
    // pose: 300 px/deg (395 px/deg at 1000 km), both districts in y 660 to 1360, between the cover text and the series tag
    hero: {kind: 'map', pose: {lat: 4.87, lon: 103.207, alt: 1317, tilt: 0, head: 0}, hl: {...Object.fromEntries(RJ.map((m) => [m, 0.95])), ...Object.fromEntries(PATCHES.map((p) => [p.maskB as string, 0.3]))}, marks: [{lat: JERANTUT_TOWN[0], lon: JERANTUT_TOWN[1], label: 'Jerantut', side: 'right'}, {lat: KUALA_ROMPIN[0], lon: KUALA_ROMPIN[1], label: 'Kuala Rompin', side: 'left'}]},
  },
  dur: DUR,
  date: '10//NOV//2026',
  tag: 'TERKINI',
  headSize: 50,
  head: [
    [{w: 'Banjir diramal di Jerantut', s: 'a'}],
    [{w: 'dan Rompin, mula 1 pagi Rabu', s: 'b'}],
    [{w: 'hingga Sabtu, kata JPS.', s: 'b'}],
  ],
  brief: 'Terutama kawasan rendah dalam lingkungan 5\u00a0km di sekitar lembangan Sungai Pahang dan Sungai Rompin.',
  pill: 'JPS PRABN',
  sources: ['publicinfobanjir.water.gov.my (poster PRABN, 10 Nov, 8.00 pg)', 'publicinfobanjir.water.gov.my (aras air, 10 Nov, 8.15 mlm)', 'hmetro.com.my (10 Nov, 12.16 tgh)', 'nst.com.my (10 Nov, 11.34 pg)'],
  barcode: ['PAKSI\\RADAR', '10.11.2026', 'JERANTUT, ROMPIN'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: {...Object.fromEntries(RJ.map((m) => [m, lit])), ...Object.fromEntries(PATCHES.map((p) => [p.maskB as string, outline]))},
  mission: {tone: 'full', target: TARGET, land: LAND, place: 'JERANTUT FERI', region: 'SUNGAI PAHANG, JERANTUT', time: 'STESEN ARAS AIR JPS'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: GAUGE_AT, ...LANDED}, // still under the station pin
    {t: KAMP_AT, ...DRIFT_1},
    {t: SUM_FROM, ...DRIFT_2},
    {t: DUR, ...DRIFT_3},
  ],
  seals: [{place: 'Pahang', from: 0.15, to: 2.75, style: 'orbit', tag: 'AMARAN BANJIR JPS'}],
  badges: [],
  pins: [
    {lat: GAUGE[0], lon: GAUGE[1], from: LAND - 0.7, to: PINS_TO, label: 'Stesen Jerantut Feri', sub: 'ARAS AIR SG. PAHANG', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'PAHANG', at: 0.3},
      {name: 'JERANTUT', at: DIVE_FROM + 1.6},
    ],
    anchors: [],
    box: {at: TARGET, km: 3, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  overlay: Open,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JPS PRABN (POSTER AMARAN BANJIR PAHANG, 10 NOV, 8.00 PAGI); JPS PUBLIC INFOBANJIR (ARAS AIR 10 NOV, 8.15 MLM); HARIAN METRO, NST. SUNGAI: OPENSTREETMAP. SEMPADAN DAERAH: GEOBOUNDARIES, ANGGARAN. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: CHIPS_FROM + 0.1, sfx: 'tick', vol: 0.24},
    {at: CHIPS_FROM + 0.3, sfx: 'blip', vol: 0.24},
    {at: CHIPS_FROM + 0.7, sfx: 'blip', vol: 0.24},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: GAUGE_AT + 0.5, sfx: 'scan', vol: 0.26},
    {at: GAUGE_AT + 1.4, sfx: 'blip', vol: 0.26},
    {at: LINE_AT, sfx: 'type', vol: 0.2},
    {at: DOC_AT + 0.1, sfx: 'cut', vol: 0.26},
    {at: DOC_AT + 0.5, sfx: 'type', vol: 0.2},
    {at: DOC_AT + 0.6, sfx: 'tick', vol: 0.24},
    {at: KAMP_AT + 0.1, sfx: 'cut', vol: 0.26},
    ...[0, 1].map((c) => ({at: KAMP_AT + 0.2 + c * 0.3, sfx: 'tick', vol: 0.22})),
    {at: KAMP_AT + 2.1, sfx: 'type', vol: 0.2},
  ],
};

export const RadarRompin = makeRadar(rompin);
