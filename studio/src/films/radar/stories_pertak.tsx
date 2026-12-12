// RADAR, 10 Nov 2026: kepala air (water surge) at Lata Jebus, Kampung Pertak, Kuala Kubu Bharu, Hulu Selangor, late afternoon
// Mon 9 Nov. JBPM Selangor (Ashrul Riezal Asbar) via Sinar Harian 1.48 pm, Kosmo 12.19 pm, FMT 11.49 am: eight people swept
// away, five found dead along the river (first ~1.30 am, three at 9.20 am, one at 10.20 am), three still missing; the search
// widened about 3 km to Empangan Sungai Selangor. A survivor (19) told Sinar the weather was good and not raining, no early
// sign. JPS Public InfoBanjir: Kg. Pertak (F2) 4.5 mm for the whole of 9 Nov (daily total only). Bomba Selangor's own signs of a
// kepala air (Norazam Khamis via Sinar, 4 Sep 2022): river water changes colour, litter, branches and rocks drift, water level
// rises suddenly; leave for safer ground. Sungai Pertak has been on Bomba's hotspot list since that 2022 statement (Star 2023:
// hotspots 2020 to 2022). Nobody has said who manages the Lata Jebus campsite. Kept OFF screen (CONFLICT or single-source):
// surge time, nationality split, stranded count, "rain upstream" as cause, Jambatan Pertak and Senget bridge positions.
// Facts: research/radar_pertak_facts.md. Geo: research/radar_pertak_geo.md, pertak/river.json (OSM Sungai Luit).
// Open: whole Selangor with the orbit seal, one calm dive to Lata Jebus (west up, so the valley runs up the tall frame).
// Hero: the river drawn on the 3D relief from Lata Jebus down to the dam, with a slow pulse travelling the way the water went.
// Then the survivor's quote with the JPS figure, Bomba's signs as the viewer's decision, summary: known. Cover C. Kit: stealth.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './pertak/dive.json';
import RIVER from './pertak/river.json';

type LL = [number, number];
// OpenStreetMap points (research/radar_pertak_geo.md)
const LATA_JEBUS: LL = [3.56557, 101.74325]; // waterfall node, on Sungai Luit
const DAM: LL = [3.57675, 101.70228]; // Empangan Sungai Selangor, dam structure centroid
const TARGET = LATA_JEBUS;
const OPEN = stateView('Selangor');
// West up (head 90): the valley runs from Lata Jebus (lower centre) up to the dam, the whole search reach inside the stage band
const LANDED = {lat: 3.561, lon: 101.728, alt: 28, tilt: 32, head: 90};
const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.8; // 842 km to 28 km = 30x; diveRule needs 2.55 s

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const RIVER_AT = LAND + 0.5; // the line starts drawing while the landing title holds (y 900 to 1060 stay free until land + 2.3)
const DRAW_S = 2.85; // Lata Jebus to the dam
const DAM_AT = RIVER_AT + DRAW_S; // dam pin lands as the line reaches it
const L1_AT = LAND + 1.0; // 6 words
const L2_AT = L1_AT + 2.65; // 5 words
const HERO_END = L2_AT + 2.2;
const WEATHER_AT = HERO_END; // quote 6 words + line 9 words = 15
const WEATHER_S = 5.6;
const SIGNS_AT = WEATHER_AT + WEATHER_S; // 3 rows (9 words) + closing line (4)
const SIGNS_S = 5.0;
const SUM_FROM = SIGNS_AT + SIGNS_S;

// The closing question: a draft until the user approves it (feedback-closing-question). Swap the text here only.
const ASK = 'Bila patut kawasan panas kepala air seperti ini ditutup?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '5 maut, 3 masih dicari.', src: 'BOMBA SELANGOR, SELASA 10 NOV'}],
  unknown: ['Siapa urus tapak kem Lata Jebus.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.2) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- hero: Sungai Luit (the outlets' Sungai Pertak) from Lata Jebus down to the dam, on the relief ----------
// river.json runs upstream to downstream; the reach drawn is Lata Jebus (a kept vertex) to the dam outlet, 6.8 river-km.
const river = RIVER as LL[];
const LJ_IDX = river.reduce((bi, p, i) => (Math.hypot(p[0] - LATA_JEBUS[0], p[1] - LATA_JEBUS[1]) < Math.hypot(river[bi][0] - LATA_JEBUS[0], river[bi][1] - LATA_JEBUS[1]) ? i : bi), 0);
const REACH = river.slice(LJ_IDX);
const PULSE_LEN = 0.06; // of the path
const PULSE_S = 2.6; // one pulse Lata Jebus to the dam: slow, the way the water carried people
const RiverReach: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, RIVER_AT, WEATHER_AT + 0.2, 0.3, 0.3) * (1 - cover);
  const draw = prog(t, RIVER_AT, RIVER_AT + DRAW_S, CAMERA);
  if (k <= 0 || draw <= 0) return null; // never a path at progress 0 (round caps leave dots)
  const pts = REACH.map(([la, lo]) => proj(la, lo));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const pos = (((t - RIVER_AT) / PULSE_S) % 1) * Math.max(0, draw - PULSE_LEN);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k, overflow: 'visible'}}>
      <path d={d} fill="none" stroke="rgba(5,5,5,0.7)" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      {draw > PULSE_LEN ? <path d={d} fill="none" stroke="#FFF3D6" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${PULSE_LEN} ${1 - PULSE_LEN}`} strokeDashoffset={-pos} opacity={0.95} /> : null}
    </svg>
  );
};

// Hero lines sit in the top-left slot (x 112 to 580), left of the river; the pins carry the place names.
const HERO_W = 468;
const HeroText: React.FC<{t: number}> = ({t}) => {
  const k = life(t, L1_AT, WEATHER_AT, 0.35, 0.3);
  if (k <= 0) return null;
  const k1 = prog(t, L1_AT, L1_AT + 0.4, ARRIVE) * (1 - prog(t, L2_AT - 0.35, L2_AT - 0.05, LEAVE));
  const k2 = prog(t, L2_AT, L2_AT + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, textShadow: '0 2px 12px rgba(5,5,5,0.9)'}}>
      {/* soft shade so cloud patches in the imagery never sit behind the type */}
      <div style={{position: 'absolute', left: 40, top: 360, width: 640, height: 220, background: 'radial-gradient(ellipse at 40% 50%, rgba(5,5,5,0.6), rgba(5,5,5,0) 70%)'}} />
      <div style={{position: 'absolute', left: X0, top: 402, width: HERO_W, ...kick, fontSize: 22, opacity: prog(t, L1_AT, L1_AT + 0.3, ARRIVE)}}>BOMBA SELANGOR, SELASA</div>
      <div style={{position: 'absolute', left: X0, top: 444, width: HERO_W, ...said(38), ...rise(k1, 10)}}>
        <span style={{color: AMBER}}>Lapan</span> dihanyutkan, lima ditemui sepanjang sungai.
      </div>
      <div style={{position: 'absolute', left: X0, top: 444, width: HERO_W, ...said(38), ...rise(k2, 10)}}>Pencarian kini sampai ke empangan.</div>
    </div>
  );
};

// ---------- weather: the survivor's words (a witness, not an official finding) and the JPS gauge for the whole day ----------
const WeatherScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WEATHER_AT, SIGNS_AT);
  if (k <= 0) return null;
  const s = t - WEATHER_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>MANGSA TERSELAMAT, VIA SINAR HARIAN</div>
      <div style={{position: 'absolute', left: X0 - 6, top: 468, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: AMBER, opacity: prog(s, 0.2, 0.5, ARRIVE)}}>“</div>
      <div style={{position: 'absolute', left: X0 + 84, top: 492, width: W0 - 84, ...said(46), ...rise(prog(s, 0.3, 0.7, ARRIVE), 10)}}>cuaca ketika itu baik dan tidak hujan”</div>
      <div style={{position: 'absolute', left: X0, top: 720, width: W0, ...kick, opacity: prog(s, 2.0, 2.3, ARRIVE)}}>STESEN JPS KG. PERTAK, ISNIN 9 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 760, width: W0, ...said(40), ...rise(prog(s, 2.2, 2.6, ARRIVE), 10)}}>
        Stesen JPS Kg. Pertak rekod cuma <span style={{color: AMBER}}>4.5 mm</span> hujan hari Isnin.
      </div>
      <div style={{position: 'absolute', left: X0, top: 870, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 2.6, 2.9)}}>JUMLAH SEHARI, JPS PUBLIC INFOBANJIR</div>
    </div>
  );
};

// ---------- decision: Bomba Selangor's own signs of a kepala air (2022), then what to do ----------
const SIGNS = ['Air berubah warna.', 'Sampah, ranting hanyut.', 'Air naik mendadak.'];
const ROW_Y = 500;
const ROW_H = 92;
const SignsScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SIGNS_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - SIGNS_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>TANDA KEPALA AIR, KATA BOMBA SELANGOR, 2022</div>
      {SIGNS.map((row, i) => {
        const r = prog(s, 0.4 + i * 0.55, 0.8 + i * 0.55, ARRIVE);
        return (
          <div key={row} style={{position: 'absolute', left: X0, top: ROW_Y + i * ROW_H, width: W0, display: 'flex', alignItems: 'center', gap: 22, ...rise(r, 12)}}>
            <div style={{width: 22, height: 22, background: AMBER, flexShrink: 0}} />
            <div style={{...said(44)}}>{row}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: ROW_Y + 3 * ROW_H + 30, width: W0, height: 3, background: LBL, opacity: prog(s, 2.4, 2.7)}} />
      <div style={{position: 'absolute', left: X0, top: ROW_Y + 3 * ROW_H + 64, width: W0, ...said(52, AMBER), ...rise(prog(s, 2.6, 3.0, ARRIVE), 12)}}>Terus keluar dari sungai.</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <HeroText t={t} />
    <Scrim k={life(t, WEATHER_AT, SUM_FROM)} />
    <WeatherScene t={t} />
    <SignsScene t={t} />
  </>
);

const selLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
const PINS_TO = WEATHER_AT + 0.2;
// Under every beat the camera drifts up the valley (moving background), never a big move (moveRule) and still enough for the calm rule.
const DRIFT_1 = {lat: 3.5625, lon: 101.7283, alt: 26.5, tilt: 32, head: 90};
const DRIFT_2 = {lat: 3.564, lon: 101.731, alt: 25, tilt: 32, head: 90};
const DRIFT_3 = {lat: 3.5655, lon: 101.734, alt: 23.5, tilt: 32, head: 88};
const DRIFT_4 = {lat: 3.566, lon: 101.737, alt: 22, tilt: 32, head: 86};

export const pertak: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 130},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'C',
    kicker: 'KEPALA AIR LATA JEBUS, HULU SELANGOR, 9 NOV',
    big: [{w: '5 MAUT,', s: 'a'}, {w: '3 HILANG', s: 'b'}],
    sub: 'Lapan dihanyutkan arus di Sungai Pertak. Pencarian sampai ke Empangan Sungai Selangor.',
    // camera a little south of the valley so the dam's label fits left of it and Lata Jebus's right of it
    hero: {kind: 'map', pose: {lat: 3.5655, lon: 101.734, alt: 45, tilt: 30, head: 90}, hl: {}, marks: [{lat: LATA_JEBUS[0], lon: LATA_JEBUS[1], label: 'Lata Jebus', side: 'right'}, {lat: DAM[0], lon: DAM[1], label: 'Empangan Sg. Selangor', side: 'left'}]},
  },
  dur: DUR,
  date: '09//NOV//2026',
  tag: 'TERKINI',
  headSize: 50,
  head: [
    [{w: '5 maut, 3 masih hilang,', s: 'a'}],
    [{w: 'kepala air di Lata Jebus,', s: 'b'}],
    [{w: 'Hulu Selangor, petang Isnin.', s: 'b'}],
  ],
  brief: 'Bomba Selangor dah senaraikan Sungai Pertak sebagai kawasan panas kepala air sejak 2022.',
  pill: 'BOMBA SELANGOR',
  sources: ['sinarharian.com.my (10 Nov, 1.48 ptg)', 'freemalaysiatoday.com (10 Nov, 11.49 pg)', 'kosmo.com.my (10 Nov, 12.19 ptg)', 'publicinfobanjir.water.gov.my (10 Nov, 2.00 ptg)', 'sinarharian.com.my (4 Sep 2022, tanda kepala air)'],
  barcode: ['PAKSI\\RADAR', '09.11.2026', 'LATA JEBUS, HULU SELANGOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, selLit),
  mission: {tone: 'calm', target: TARGET, land: LAND, place: 'LATA JEBUS', region: 'HULU SELANGOR', time: 'KEPALA AIR PETANG ISNIN, 9 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_END, ...DRIFT_1},
    {t: SIGNS_AT, ...DRIFT_2},
    {t: SUM_FROM, ...DRIFT_3},
    {t: DUR, ...DRIFT_4},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'KEPALA AIR PETANG ISNIN'}],
  badges: [],
  pins: [
    {lat: LATA_JEBUS[0], lon: LATA_JEBUS[1], from: LAND - 0.2, to: PINS_TO, label: 'Lata Jebus', sub: 'LOKASI KEJADIAN', side: 'right'},
    {lat: DAM[0], lon: DAM[1], from: DAM_AT, to: PINS_TO, label: 'Empangan Sungai Selangor', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'HULU SELANGOR', at: DIVE_FROM + 1.6},
    ],
    anchors: [],
    box: {at: TARGET, km: 3, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  overlay: RiverReach,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JBPM SELANGOR MELALUI SINAR HARIAN, FMT DAN KOSMO (10 NOV); SINAR HARIAN (4 SEP 2022, TANDA KEPALA AIR); JPS PUBLIC INFOBANJIR. SUNGAI: OPENSTREETMAP. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  // Muted cues, no hits on the deaths (tone: tragedy)
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.2, sfx: 'ping', vol: 0.26},
    {at: RIVER_AT, sfx: 'tick', vol: 0.22},
    {at: L1_AT, sfx: 'type', vol: 0.2},
    {at: DAM_AT, sfx: 'ping', vol: 0.24},
    {at: L2_AT, sfx: 'type', vol: 0.2},
    {at: WEATHER_AT + 0.1, sfx: 'cut', vol: 0.24},
    {at: WEATHER_AT + 0.3, sfx: 'type', vol: 0.2},
    {at: WEATHER_AT + 2.2, sfx: 'tick', vol: 0.22},
    {at: SIGNS_AT + 0.1, sfx: 'cut', vol: 0.24},
    ...SIGNS.map((_, i) => ({at: SIGNS_AT + 0.4 + i * 0.55, sfx: 'tick', vol: 0.22})),
    {at: SIGNS_AT + 2.6, sfx: 'type', vol: 0.2},
  ],
};

export const RadarPertak = makeRadar(pertak);
