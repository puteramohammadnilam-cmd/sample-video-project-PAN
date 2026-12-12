// RADAR, 18 Nov 2026: Manila, Tue 17 Nov. Trump at the ASEAN-US Special Summit dinner (hosted by Marcos) named Anwar as co-broker of the
// Cambodia-Thailand peace accord (The Star 17 Nov, one outlet, no PMO transcript, no Anwar reply reported). Also in Manila the Quad (US, Japan,
// India, Australia) said it reached critical-minerals agreements, no details (Al Jazeera 17 Nov). Malaysia is not a Quad member.
// Accord: Kuala Lumpur, 26 Oct 2025, 47th ASEAN Summit (FMT 26 Oct 2025, Malay Mail, Bernama). Chip-licence item (FMT 17 Nov) is caption only.
// Spec: research/plan_18nov_batch.md section 4. Facts: research/radar_quadmanila_facts.md.
// Photo decision: the Star's Trump and Anwar photo is a FILE photo of 27 Oct 2025, so it is NOT used. Real artifact: EPA Quad photo.
// Never on screen: Isra*el, China as a target, Lynas or rare earths, "Malaysia dapat" claims, Trump's "10 months" line.
// Open: world view with Malaysia and the Philippines lit (orbit seals), one long zoom, dive to central Manila (venue not confirmed).
// Hero (family QUOTE + FLAG TABLE): the quote card, what happened after the accord (Star 26 Oct 2026), the Quad flag row. Summary: known. Cover B. Kit: tactical 173.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, maskHl} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './quadmanila/dive.json';

type LL = [number, number];
const MANILA: LL = [14.5896, 120.9822]; // central Manila (dive.json target); the dinner venue is not confirmed, so the pin says only MANILA
const WORLD_VIEW = {lat: 8, lon: 112, alt: 16000, tilt: 0, head: 0}; // Malaysia and the Philippines in one frame
const LANDED = {lat: MANILA[0] - 0.0012, lon: MANILA[1], alt: 7, tilt: 0, head: 0};

const SEAL_TO = 2.75;
const ZOOM_FROM = 2.8;
const MID_AT = ZOOM_FROM + 2.0;
const LAND = MID_AT + 5.4; // 9000 / 7 = 1285x: 0.75 · ln = 5.4 s
const HERO_FROM = LAND + 1.5;

// Hero beats (seconds from HERO_FROM), at most 3 words a second.
const A_S = 7.0; // quote card: 7-word line, 12-word Malay quote, 6-word accord row
const A_ROW = 4.4;
const D_AT = A_S - 0.05; // what happened after: 12-word line over four dated rows
const D_S = 5.4;
const B1_AT = D_AT + D_S; // Quad: 9-word line over the photo, four flags, Malaysia's dashed flag
const B1_S = 5.4;
const MY_AT = 3.2;
const HERO_S = B1_AT + B1_S;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Apa patut Malaysia minta daripada AS sekarang?'; // approved by the user
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Trump puji Anwar, lapor The Star', src: 'THE STAR'},
    {text: 'Trump kata Quad capai persetujuan mineral kritikal', src: 'AL JAZEERA'},
  ],
  unknown: ['Apa Malaysia dapat daripada sidang kemuncak ini.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf('Trump puji Anwar, lapor The Star', 'Trump kata Quad capai persetujuan mineral kritikal', 'Apa Malaysia dapat daripada sidang kemuncak ini', ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const flag = (file: string, w: number, h: number): React.ReactNode => (
  <Img src={staticFile(`shared/assets/${file}`)} style={{width: w, height: h, objectFit: 'contain', border: '2px solid #fff'}} />
);

// ---------- beat A: the quote card ----------
const QuoteCard: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, A_S, 0.25, 0.2);
  if (k <= 0) return null;
  const c = prog(T, 0.4, 0.9, ARRIVE);
  const row = prog(T, A_ROW, A_ROW + 0.5, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 616, width: 800, padding: '16px 26px', background: 'rgba(5,5,5,0.82)', borderLeft: `6px solid ${AMBER}`, ...rise(c)}}>
        <div style={{...kick, fontSize: 22}}>TRUMP, MAJLIS MAKAN MALAM</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, lineHeight: 1.25, color: LBL, marginTop: 8}}>
          "... Prime Minister Anwar and I brokered a historic peace agreement between Cambodia and Thailand ..."
        </div>
        <div style={{...kick, fontSize: 22, color: AMBER, marginTop: 14}}>TERJEMAHAN</div>
        <div style={{...said, fontSize: 38, marginTop: 6}}>Perdana Menteri Anwar dan saya merundingkan perjanjian damai bersejarah antara Kemboja dan Thailand.</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 966, width: 810, display: 'flex', alignItems: 'center', gap: 16, ...rise(row)}}>
        {flag('flag_kemboja_pd.png', 66, 44)}
        {flag('flag_thailand_pd.png', 66, 44)}
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.15, color: INK}}>
          {amber('26 Okt 2025,')} Kuala Lumpur
        </div>
      </div>
    </div>
  );
};

// ---------- beat B: the Quad ----------
const QUAD = [
  {f: 'flag_jepun_pd.png', n: 'JEPUN'},
  {f: 'flag_india_pd.png', n: 'INDIA'},
  {f: 'flag_amerika_syarikat_pd.png', n: 'AS'},
  {f: 'flag_australia_pd.png', n: 'AUSTRALIA'},
];
const QuadBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, B1_S, 0.25, 0.2);
  if (k <= 0) return null;
  const photo = prog(T, 0.3, 0.9, ARRIVE);
  const my = prog(T, MY_AT, MY_AT + 0.5, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 630, width: 810, height: 220, overflow: 'hidden', border: '3px solid #3A3A38', opacity: photo}}>
        <Img src={staticFile('radar/quadmanila/aljazeera_quad_epa.jpg')} style={{width: 810, height: 608, marginTop: -175, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 856, ...kick, fontSize: 22, opacity: photo}}>FOTO: EPA, MELALUI AL JAZEERA</div>
      <div style={{position: 'absolute', left: X0, top: 888, display: 'flex', gap: 24, alignItems: 'flex-start'}}>
        {QUAD.map((q, i) => {
          const a = prog(T, 1.0 + i * 0.35, 1.4 + i * 0.35, ARRIVE);
          return (
            <div key={q.n} style={{width: 140, ...rise(a)}}>
              {flag(q.f, 140, 52)}
              <div style={{...kick, fontSize: 24, color: INK, marginTop: 4}}>{q.n}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: X0, top: 988, display: 'flex', alignItems: 'center', gap: 14, ...rise(my)}}>
        <div style={{outline: '3px dashed #8A8982', outlineOffset: 3, width: 56, height: 36, display: 'flex'}}>{flag('flag_malaysia_pd.svg', 56, 36)}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: AMBER}}>Malaysia bukan anggota Quad.</div>
      </div>
    </div>
  );
};

// ---------- beat D: what happened after the accord ----------
const AFTER = [
  {d: '26 OKT 2025', t: 'Perjanjian ditandatangani di KL'},
  {d: '7 DIS 2025', t: 'Pertempuran tercetus semula', hot: true},
  {d: '27 DIS 2025', t: 'Pusingan kedua tamat', hot: true},
  {d: '26 OKT 2026', t: 'Damai masih jauh, lapor ANN'},
];
const After: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, D_S, 0.25, 0.2);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {AFTER.map((r, i) => {
        const a = prog(T, 0.4 + i * 0.5, 0.8 + i * 0.5, ARRIVE);
        return (
          <div key={r.d} style={{position: 'absolute', left: X0, top: 628 + i * 84, width: 810, height: 70, display: 'flex', alignItems: 'center', gap: 20, padding: '0 18px', background: 'rgba(5,5,5,0.7)', borderLeft: `6px solid ${r.hot ? AMBER : '#3A3A38'}`, ...rise(a, 10)}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: r.hot ? AMBER : LBL, width: 210}}>{r.d}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: INK}}>{r.t}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 976, ...kick, fontSize: 22, opacity: prog(T, 2.4, 2.9, ARRIVE)}}>PHNOM PENH POST (ANN), MELALUI THE STAR, 26 OKT 2026</div>
    </div>
  );
};

/** The lines (y 376 to ~600): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [0, A_S, 'SIDANG KEMUNCAK KHAS ASEAN-AS, MANILA', <>Trump sebut nama {amber('Anwar,')} lapor The Star.</>],
    [D_AT, B1_AT, 'APA BERLAKU SELEPAS ITU', <>{amber('Pertempuran tercetus semula')} pada 7 Disember 2025. Pusingan kedua tamat 27 Disember.</>],
    [B1_AT, HERO_S, 'DI MANILA JUGA', <>Trump kata Quad capai {amber('persetujuan mineral kritikal.')}</>],
  ];
  return (
    <>
      {items.map(([a, b, k, node], i) => {
        const v = life(T, a, b, 0.25, 0.2);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, width: 820, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: 830, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const SmallB: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.3, B1_S, 0.3, 0.2);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', left: X0, top: 574, ...kick, fontSize: 24, color: INK, ...rise(k, 8)}}>Butiran persetujuan tidak dinyatakan.</div>;
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <QuoteCard T={T} />
      <After T={T - D_AT} />
      <QuadBeat T={T - B1_AT} />
      <SmallB T={T - B1_AT} />
      <Lines T={T} />
    </>
  );
};

const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30);
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [40, 600, 1040, 1020];
const lit = (_t: number) => 0;

export const quadmanila: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 173},
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'B',
    kicker: 'MANILA, 17 NOV, LAPOR THE STAR',
    big: [{w: 'TRUMP PUJI', s: 'a'}, {w: 'ANWAR'}],
    bigSize: 128,
    sub: 'Atas damai Kemboja dan Thailand. Trump kata Quad capai persetujuan mineral kritikal.',
    hero: {kind: 'image', src: 'radar/quadmanila/cover_fail_photo.jpg', w: 860, top: 810},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'Di Manila,', s: 'b'}, {w: 'Trump puji Anwar', s: 'a'}],
    [{w: 'atas damai Kemboja', s: 'b'}],
    [{w: 'dan Thailand, lapor The Star.', s: 'b'}],
  ],
  brief: 'Di majlis makan malam ASEAN-AS. Trump juga kata Quad capai persetujuan mineral kritikal.',
  pill: 'THE STAR',
  sources: ['thestar.com.my (17 Nov; 26 Okt, Phnom Penh Post melalui ANN)', 'aljazeera.com (17 Nov)'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'MANILA'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA}, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: MANILA, land: LAND, place: 'MANILA', region: 'FILIPINA', time: 'SELASA 17 NOV', plain: true},
  cam: [
    {t: 0, ...WORLD_VIEW},
    {t: ZOOM_FROM, ...WORLD_VIEW},
    {t: MID_AT, lat: 13, lon: 119.5, alt: 9000, tilt: 0, head: 0},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [
    {place: 'Malaysia', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'PM ANWAR'},
    {place: 'Filipina', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'TUAN RUMAH'},
  ],
  badges: [],
  pins: [{lat: MANILA[0], lon: MANILA[1], from: LAND - 0.3, to: HERO_FROM + 0.2, label: 'Manila', sub: 'FILIPINA', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'ASIA TENGGARA', at: 0.3},
      {name: 'MANILA', at: MID_AT + 2.8},
    ],
    anchors: [],
    box: {at: MANILA, km: 0.35, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: THE STAR (17 NOV), PHNOM PENH POST (ANN) MELALUI THE STAR (26 OKT 2026), AL JAZEERA (17 NOV, 9 DIS 2025), FMT (26 OKT 2025). FOTO QUAD: EPA, MELALUI AL JAZEERA. GAMBAR FAIL (27 OKT 2025): PEJABAT PERDANA MENTERI, MELALUI THE STAR. TERJEMAHAN: PAKSI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: ZOOM_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + 0.5, sfx: 'type', vol: 0.2},
    {at: HERO_FROM + A_ROW, sfx: 'blip', vol: 0.22},
    {at: HERO_FROM + D_AT, sfx: 'cut', vol: 0.26},
    ...[0.4, 0.9, 1.4, 1.9].map((d) => ({at: HERO_FROM + D_AT + d, sfx: 'blip', vol: 0.18})),
    {at: HERO_FROM + B1_AT, sfx: 'cut', vol: 0.26},
    ...[1.0, 1.35, 1.7, 2.05].map((d) => ({at: HERO_FROM + B1_AT + d, sfx: 'blip', vol: 0.18})),
  ],
};

export const RadarQuadManila = makeRadar(quadmanila);
