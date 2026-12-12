// RADAR, posted 4 Nov 2026: Kampung Melayu Subang flooded on 2 Nov after 116.5 mm of rain in about an hour. The MB's Friday review covers state projects "including several contracts
// awarded as early as 2015 that remain incomplete" (not said to be in this village, so the screen says "kontrak projek negeri"), Ramanan says the RM700 juta projects are 30 to 60% done and due in 2029, and the reports open on Friday 6 Nov. Facts: research/radar_subang_facts.md.
// Whole-Selangor opening, one dive to the village, tone calm (victims). River and affected roads drawn from OSM, the real flooded house (Kosmo), then the hero:
// a true-scale calendar rail, 2015 to 2029, filling up to today. Summary: known. Hero device: calendar (none in the last 5). Cover B. Hero SFX: rain.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './subang/dive.json';
import {RIVER, ROADS} from './subang/geo';

type LL = [number, number];
const VILLAGE: LL = [3.1565, 101.5345]; // OSM: Jalan Jati, Jalan Merbau, Jalan Resak
const GROUND_KM = 0.023; // state_tex.py dive, ground at target
const OPEN = stateView('Selangor');
const LANDED = {lat: 3.158, lon: 101.5375, alt: 10, tilt: 30, head: 0}; // north of the village, so the roads and river sit under the text
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.4; // diveRule: 85x needs 3.3 s
const RAIN_AT = LAND + 0.6;
const RAIN_S = 4.8;
const HOUSE_AT = RAIN_AT + RAIN_S;
const HOUSE_S = 6.0;
const RAIL_AT = HOUSE_AT + HOUSE_S;
const RAIL_S = 9.6;
const SUM_FROM = RAIL_AT + RAIL_S;

const ASK = 'Siapa patut pantau kontrak tebatan yang lewat?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Jumaat 6 Nov: laporan projek dan semakan kontrak.', src: 'ANWAR, MB SELANGOR'},
    {text: 'Kerja dibahagi antara persekutuan dan negeri.', src: 'R. RAMANAN, MP SUNGAI BULOH'},
  ],
  unknown: ['Kontrak mana, dan di mana.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), 8.8) * 10) / 10; // 24 words: words / 3 + 0.6
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, marginTop: 8});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 790, background: 'linear-gradient(180deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.78) 84%, rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- 2 Nov on the map: the river and the affected roads, drawn from OSM ----------
const pathOf = (proj: OverlayProps['proj'], seg: [number, number][]) => seg.map(([la, lo], i) => {
  const p = proj(la, lo, GROUND_KM);
  return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
}).join(' ');
const ROAD_TAGS: {name: string; at: LL; side: 'left' | 'right'}[] = [
  {name: 'JALAN MERBAU', at: [3.153, 101.5329], side: 'left'},
  {name: 'JALAN JATI', at: [3.1535, 101.5364], side: 'right'},
];
const Rain: React.FC<OverlayProps> = ({t, proj}) => {
  const a = RAIN_AT;
  const end = HOUSE_AT + 0.1;
  const k = life(t, a, end, 0.35, 0.3);
  if (k <= 0) return null;
  const river = prog(t, a + 1.4, a + 3.0, CAMERA); // the landing title clears at land + 2.3
  const roads = prog(t, a + 2.2, a + 3.4, CAMERA);
  const tag = prog(t, a + 3.2, a + 3.6, ARRIVE);
  const riverTag = proj(3.1468, 101.5478, GROUND_KM);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, clipPath: 'inset(716px 0 770px 0)'}}>
        {river > 0 && RIVER.map((seg, i) => <path key={i} d={pathOf(proj, seg)} fill="none" stroke={AMBER} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${river} 1`} />)}
        {roads > 0 && Object.values(ROADS).flatMap((segs, i) => segs.map((seg, j) => <path key={`${i}${j}`} d={pathOf(proj, seg)} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} pathLength={1} strokeDasharray={`${roads} 1`} />))}
      </svg>
      {riverTag.visible ? <div style={{position: 'absolute', right: 1080 - riverTag.x + 18, top: riverTag.y - 18, ...kick, fontSize: 24, color: '#050505', background: AMBER, padding: '3px 10px', opacity: prog(t, a + 2.6, a + 3.0, ARRIVE)}}>SUNGAI DAMANSARA</div> : null}
      {ROAD_TAGS.map((r) => {
        const p = proj(r.at[0], r.at[1], GROUND_KM);
        return p.visible ? <div key={r.name} style={{position: 'absolute', ...(r.side === 'right' ? {left: p.x + 16} : {right: 1080 - p.x + 16}), top: p.y - 18, ...kick, fontSize: 24, color: INK, background: 'rgba(5,5,5,0.85)', padding: '3px 10px', opacity: tag}}>{r.name}</div> : null;
      })}
    </div>
  );
};
const RainText: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RAIN_AT, HOUSE_AT, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 112, top: 500, width: 818, opacity: k}}>
      <div style={kick}>ISNIN 2 NOV, KATA ADUN KOTA DAMANSARA</div>
      <div style={said(76)}>Hujan <span style={{color: AMBER}}>116.5 mm</span></div>
      <div style={{...said(46), marginTop: 2}}>dalam kira-kira sejam.</div>
      <div style={{...said(38), opacity: prog(t, RAIN_AT + 1.6, RAIN_AT + 2.0, ARRIVE)}}>Dua sungai melimpah: Pelempas, Damansara.</div>
    </div>
  );
};

// ---------- the real flooded house ----------
const House: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HOUSE_AT, RAIL_AT);
  if (k <= 0) return null;
  const line = prog(t, HOUSE_AT + 0.8, HOUSE_AT + 1.15, ARRIVE);
  const push = 1 + 0.05 * prog(t, HOUSE_AT, RAIL_AT);
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', left: 112, top: 490, width: 818, opacity: k}}>
        <div style={kick}>KAMPUNG MELAYU SUBANG. FOTO: KOSMO</div>
        <div style={{position: 'relative', marginTop: 10, width: 818, height: 400, overflow: 'hidden', background: '#111'}}>
          <Img src={staticFile('radar/subang/rumah.jpg')} style={{position: 'absolute', left: 0, top: -220, width: 818, transform: `scale(${push})`, transformOrigin: '50% 70%'}} />
        </div>
        <div style={{...said(44), marginTop: 16, opacity: line, transform: `translateY(${(1 - line) * 12}px)`}}>
          <span style={{color: AMBER}}>789 penduduk</span> terjejas setakat 3 Nov, kata polis. Ini banjir keempat dalam <span style={{whiteSpace: 'nowrap'}}>kira-kira</span> sebulan, kata MP Sungai Buloh.
        </div>
      </div>
    </>
  );
};

// ---------- hero: the calendar rail, 2015 to 2029, to true scale ----------
const R_TOP = 548;
const R_BOT = 1108;
const yearY = (y: number) => R_TOP + ((y - 2015) / (2029 - 2015)) * (R_BOT - R_TOP);
const TODAY = 2026 + 10 / 12; // 4 Nov 2026
type Row = {year: number; when: string; text: string; y: number; at: number; hot?: boolean; open?: boolean};
const ROWS: Row[] = [
  {year: 2015, when: '2015', text: 'Kontrak projek negeri seawal tahun ini masih belum siap, kata MB.', y: 540, at: 0.5, hot: true},
  {year: 2022, when: 'JAN 2022', text: 'Fasa 1 Sungai Pelempas siap, RM25.98 juta.', y: 700, at: 2.9},
  {year: TODAY, when: '3 NOV, KATA RAMANAN, MP SUNGAI BULOH', text: 'Dua projek sungai, RM700 juta, kerja 30 hingga 60% siap.', y: 860, at: 5.0},
  {year: 2029, when: '2029, KATA RAMANAN', text: 'Dua projek itu dijangka siap.', y: 1018, at: 7.2, open: true, hot: true},
];
const RAIL_X = 136;
const TEXT_X = 214;
const Rail: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RAIL_AT, SUM_FROM);
  if (k <= 0) return null;
  const a = RAIL_AT;
  const fill = yearY(2015 + prog(t, a + 0.4, a + 5.2, CAMERA) * (TODAY - 2015));
  const rest = prog(t, a + 5.2, a + 7.2, CAMERA);
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: k}}>
        <div style={{position: 'absolute', left: 112, top: 490, ...kick}}>TEBATAN BANJIR, IKUT TAHUN</div>
        <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={RAIL_X} y1={R_TOP} x2={RAIL_X} y2={R_BOT} stroke="#3A3A37" strokeWidth={6} />
          <line x1={RAIL_X} y1={R_TOP} x2={RAIL_X} y2={fill} stroke={AMBER} strokeWidth={10} strokeLinecap="round" />
          <line x1={RAIL_X} y1={yearY(TODAY)} x2={RAIL_X} y2={yearY(TODAY) + (R_BOT - yearY(TODAY)) * rest} stroke={AMBER} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" opacity={0.9} />
          {Array.from({length: 15}, (_, i) => <line key={i} x1={RAIL_X - 11} x2={RAIL_X + 11} y1={yearY(2015 + i)} y2={yearY(2015 + i)} stroke="#6E6D68" strokeWidth={2} />)}
          {ROWS.map((r) => {
            const c = prog(t, a + r.at, a + r.at + 0.3, ARRIVE);
            return <path key={r.when} d={`M${RAIL_X} ${yearY(r.year)} L${RAIL_X + 34} ${yearY(r.year)} L${TEXT_X - 14} ${r.y + 14}`} fill="none" stroke={r.hot ? AMBER : '#8C8B85'} strokeWidth={3} opacity={c} />;
          })}
          {ROWS.map((r) => {
            const c = prog(t, a + r.at, a + r.at + 0.3, ARRIVE);
            return <circle key={r.when} cx={RAIL_X} cy={yearY(r.year)} r={11} fill={r.open ? '#050505' : AMBER} stroke={AMBER} strokeWidth={4} opacity={c} />;
          })}
        </svg>
        {ROWS.map((r) => {
          const c = prog(t, a + r.at, a + r.at + 0.35, ARRIVE);
          return (
            <div key={r.when} style={{position: 'absolute', left: TEXT_X, top: r.y, width: 716, opacity: c, transform: `translateY(${(1 - c) * 12}px)`}}>
              <div style={{...kick, color: AMBER}}>{r.when}</div>
              <div style={{...said(42, r.hot ? AMBER : INK), marginTop: 4}}>{r.text}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

const Under: React.FC<OverlayProps> = (p) => (
  <>
    <TopShade {...p} />
    <Rain {...p} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <RainText t={t} />
    <House t={t} />
    <Rail t={t} />
  </>
);

export const subang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'B',
    kicker: 'KAMPUNG MELAYU SUBANG',
    big: [{w: 'BANJIR LAGI,', s: 'b'}, {w: 'ADA KONTRAK 2015', s: 'a'}, {w: 'BELUM SIAP', s: 'b'}],
    sub: 'MB semak kontrak projek negeri pada Jumaat, 6 Nov. Dua projek RM700 juta dijangka siap 2029.',
    bigSize: 108,
    hero: {kind: 'image', src: 'radar/subang/rumah.jpg', w: 900, top: 900},
  },
  dur: DUR,
  date: '04//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Kampung Melayu Subang banjir lagi,', s: 'b'}],
    [{w: 'MB semak kontrak sejak 2015', s: 'a'}],
    [{w: 'yang masih belum siap', s: 'b'}],
  ],
  brief: 'Anwar minta laporan projek RM700 juta, Jumaat 6 Nov.',
  pill: 'MEDIA SELANGOR',
  sources: ['mediaselangor.com (3 Nov)', 'kosmo.com.my (3 Nov)', 'thesun.my (3 Nov)', 'berita.rtm.gov.my (3 Nov)', 'thestar.com.my (2022)'],
  barcode: ['PAKSI\\RADAR', '04.11.2026', 'SHAH ALAM'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: VILLAGE, land: LAND, place: 'KAMPUNG MELAYU SUBANG', region: 'SELANGOR', time: 'BANJIR KILAT, 2 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: RAIN_AT, ...LANDED},
    ...orbit(LANDED, RAIN_AT, DUR, 36),
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'seal', lat: 2.62, lon: 100.72, size: 170}],
  badges: [],
  pins: [
    {lat: VILLAGE[0], lon: VILLAGE[1], from: 0.8, to: DIVE_FROM, label: 'Kampung Melayu Subang', sub: 'BANJIR KILAT, 2 NOV', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: DIVE_FROM + 0.4},
      {name: 'SHAH ALAM', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: RAIN_AT,
  },
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: MEDIA SELANGOR, KOSMO, THE SUN, RTM, THE STAR. FOTO: KOSMO. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.8, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: RAIN_AT, sfx: 'rain', vol: 0.36},
    {at: HOUSE_AT + 0.05, sfx: 'scan', vol: 0.24},
    {at: RAIL_AT + 0.4, sfx: 'chart', vol: 0.26},
    ...ROWS.map((r) => ({at: RAIL_AT + r.at, sfx: 'blip', vol: 0.3})),
  ],
};

export const RadarSubang = makeRadar(subang);
