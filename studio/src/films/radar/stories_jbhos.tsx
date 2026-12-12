// RADAR, Khamis 10 Dis 2026 (user pick #11 from the 16:47 recent-news list): a 13-year-old girl in Johor Bahru says her
// father beat her with a rubber hose for nearly 10 minutes because she talked to a male neighbour. ONLY SOURCE: FMT 10 Dis
// 15:17 (research/jbhos_facts.md). Police (Ketua Polis Daerah Johor Bahru Selatan, Azrul Hisham Shaffei) only confirmed the
// report and that it is being investigated. Everything else is her or her family's account, so every line says "dakwa" or
// names the teller, and every claim carries a SUMBER chip (feedback-cite-every-claim).
// Minor + abuse, flag-safe (paksi-flagged-posts): no person, no hose, no injury picture, no name, no school, no home pin;
// the pin is the district (Johor Bahru), not her house or the station. Help line on screen and in the caption.
// Not shown: the event date (unknown), the father's status (unknown), names, the hospital, where she lives now, the 11 years apart.
// Fable review 10 Dis (6.5/10) applied: district-height map, no pin, attributed RAWATAN, full penalty + 'seksyen belum dinyatakan'.
// Hero: NEW FAMILY case file (a tabbed folder: DAKWAAN, RAWATAN, POLIS; the POLIS page takes a DALAM SIASATAN stamp).
// Cover A (post before: B). Kit stealth 285 (victims); hero SFX stamp (2 posts before: alert, tear).
import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './jbhos/dive.json';

type LL = [number, number];
const JB: LL = [1.51, 103.8]; // Johor Bahru area at district height (Fable: no building-level view, nothing reads as her home)
const OPEN = stateView('Johor');
const LANDED = {lat: JB[0], lon: JB[1], alt: 32.0, tilt: 0, head: 0}; // district height: whole Johor Bahru area, no streets readable

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (...s: string[]) => Math.round((wordsOf(...s) / 3 + 0.5) * 10) / 10;
const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number) => (t >= a ? prog(t, a, a + 0.4, ARRIVE) : 0);

// ---------- the words ----------
const SRC_FMT = 'FMT, 10 DIS (DAKWAAN REMAJA DAN KELUARGANYA)';
const SRC_POL = 'KPD JOHOR BAHRU SELATAN VIA FMT, 10 DIS';
type Page = {tab: string; lines: string[]; src: string; stamp?: string};
const PAGES: Page[] = [
  {tab: 'DAKWAAN', lines: ['Menurut dakwaannya, bapanya memukulnya dengan hos getah selama hampir 10 minit.'], src: SRC_FMT},
  {tab: 'RAWATAN', lines: ['Menurut keluarganya, dia dirawat di hospital kerana lebam pada lengan, badan dan paha.'], src: SRC_FMT},
  {tab: 'POLIS', lines: ['Ketua Polis Daerah Johor Bahru Selatan mengesahkan laporan itu. Polis sedang menyiasat.'], src: SRC_POL, stamp: 'DALAM SIASATAN'},
];
const LAW = 'Di bawah Akta Kanak-Kanak 2001, menganiaya kanak-kanak boleh didenda sehingga RM50,000, dipenjara sehingga 20 tahun, atau kedua-duanya.';
const LAW_NOTE = 'Polis belum menyatakan seksyen siasatan kes ini.';
const LAW_SRC = 'AKTA 611 S.31(1) VIA NST 2016, SINAR HARIAN'; // AGC text unreachable 10 Dis: cited as reported
const HELP = 'Jika anda tahu ada kanak-kanak didera, hubungi Talian Kasih.';
const HELP_NO = '15999';
const HELP_SRC = 'KPWKM';

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.round(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10); // diveRule
const STAMP_HOLD = 1.2;
const FILE0 = LAND + 1.2;
// each line of each page gets its reading time; the stamp page holds a little longer for the stamp
const LINE_AT: number[][] = [];
let cur = FILE0 + 0.5;
PAGES.forEach((p) => {
  LINE_AT.push(p.lines.map((l) => {
    const a = cur;
    cur += readS(l);
    return Math.round(a * 10) / 10;
  }));
  if (p.stamp) cur += STAMP_HOLD;
});
const PAGE_AT = LINE_AT.map((ls) => ls[0]);
const STAMP_AT = LINE_AT[2][0] + 1.6;
const FILE: [number, number] = [FILE0, Math.round(cur * 10) / 10];
const LAWB: [number, number] = [FILE[1], FILE[1] + readS(LAW) + readS(LAW_NOTE)];
const HELPB: [number, number] = [LAWB[1], LAWB[1] + readS(HELP, HELP_NO) + 0.6];
const SUM_FROM = HELPB[1] + 0.2;

// ---------- closing summary ----------
export const ASK = 'Siapakah yang patut mengajar kanak-kanak cara mendapatkan bantuan apabila dipukul di rumah?'; // Fable pick (user: "ask fable")
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Polis menerima laporan itu dan sedang menyiasat.', src: SRC_POL}],
  unknown: ['Bilakah kejadian itu berlaku?', 'Apakah status siasatan?'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, FILE, PAGE_AT, LINE_AT, STAMP_AT, LAWB, HELPB, SUM_FROM, DUR};

// ---------- shared bits ----------
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const TAB_OFF = '#77766F'; // inactive tabs: readable, still clearly off
const X0 = 64;
const TOP = 440;
const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);
const Src: React.FC<{text: string; k?: number}> = ({text, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 1.2, color: LBL, marginTop: 16, opacity: k}}>SUMBER: {text}</div>
);
const Kick: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, marginBottom: 14}}>{children}</div>
);
const big = (size = 46): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.13, color: C.ink});

// ---------- HERO: the case file ----------
const pageOf = (t: number) => PAGE_AT.reduce((n, a, i) => (t >= a ? i : n), 0);
const TabRow: React.FC<{t: number}> = ({t}) => {
  const on = pageOf(t);
  return (
    <div style={{display: 'flex', gap: 10}}>
      {PAGES.map((p, i) => {
        const k = i === on ? prog(t, PAGE_AT[i] - 0.2, PAGE_AT[i] + 0.15, ARRIVE) : 0;
        const done = i < on;
        return (
          <div
            key={p.tab}
            style={{
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 26,
              letterSpacing: 2,
              padding: '12px 22px 10px',
              borderRadius: '10px 10px 0 0',
              background: k > 0 ? `rgba(255,176,0,${0.12 + 0.88 * k})` : '#1A1A18',
              color: k > 0.5 ? '#050505' : done ? LBL : TAB_OFF,
              transform: `translateY(${(1 - k) * 8}px)`,
            }}
          >
            {p.tab}
          </div>
        );
      })}
    </div>
  );
};
const Stamp: React.FC<{t: number; text: string}> = ({t, text}) => {
  if (t < STAMP_AT) return null;
  const k = prog(t, STAMP_AT, STAMP_AT + 0.3, STAMP);
  return (
    <div
      style={{
        alignSelf: 'flex-start',
        marginTop: 26,
        fontFamily: MONO,
        fontWeight: 800,
        fontSize: 44,
        letterSpacing: 4,
        color: AMBER,
        border: `6px solid ${AMBER}`,
        borderRadius: 8,
        padding: '10px 22px 6px',
        transform: `rotate(-5deg) scale(${1.7 - 0.7 * k})`,
        transformOrigin: 'left center',
        opacity: Math.min(1, k * 1.6),
      }}
    >
      {text}
    </div>
  );
};
const FileBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FILE[0], FILE[1], 0.5, 0.35);
  if (k <= 0) return null;
  const on = pageOf(t);
  const p = PAGES[on];
  const pk = inK(t, PAGE_AT[on]);
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
      <Kick>FAIL ADUAN, JOHOR BAHRU</Kick>
      <TabRow t={t} />
      <div style={{background: '#121211', borderTop: `4px solid ${AMBER}`, borderRadius: '0 12px 12px 12px', padding: '34px 36px 30px', minHeight: 360, display: 'flex', flexDirection: 'column'}}>
        <div style={{opacity: pk, transform: `translateX(${(1 - pk) * 40}px)`, display: 'flex', flexDirection: 'column'}}>
          {p.lines.map((l, i) => {
            const a = LINE_AT[on][i];
            const lk = i === 0 ? 1 : inK(t, a);
            const dim = i < p.lines.length - 1 && t >= (LINE_AT[on][i + 1] ?? Infinity);
            return (
              <div key={l} style={{...big(p.lines.length > 1 ? 50 : 56), opacity: lk * (dim ? 0.45 : 1), marginBottom: 18, transform: `translateY(${(1 - lk) * 12}px)`}}>
                {l}
              </div>
            );
          })}
          {p.stamp ? <Stamp t={t} text={p.stamp} /> : null}
          <Src text={p.src} />
        </div>
      </div>
    </div>
  );
};

// ---------- the law, then the help line ----------
const LawBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LAWB[0], LAWB[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP + 60, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
      <Kick>UNDANG-UNDANG</Kick>
      <div style={big(54)}>
        Di bawah Akta Kanak-Kanak 2001, menganiaya kanak-kanak boleh didenda sehingga <span style={{color: AMBER}}>RM50,000</span>, dipenjara sehingga{' '}
        <span style={{color: AMBER}}>20 tahun</span>, atau kedua-duanya.
      </div>
      <Src text={LAW_SRC} />
      <div style={{...big(38), color: LBL, marginTop: 26, opacity: inK(t, LAWB[0] + readS(LAW))}}>{LAW_NOTE}</div>
    </div>
  );
};
const HelpBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HELPB[0], HELPB[1]);
  if (k <= 0) return null;
  const nk = inK(t, HELPB[0] + 0.6);
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP + 40, opacity: k}}>
      <div style={big(50)}>{HELP}</div>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 200, lineHeight: 1, color: AMBER, marginTop: 20, letterSpacing: -2, opacity: nk, transform: `scale(${0.92 + 0.08 * nk})`, transformOrigin: 'left center'}}>
        {HELP_NO}
      </div>
      <Src text={HELP_SRC} />
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Scrim k={life(p.t, FILE[0], HELPB[1], 0.4, 0.35)} a={0.84} />
    <FileBeat t={p.t} />
    <LawBeat t={p.t} />
    <HelpBeat t={p.t} />
  </div>
);

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, FILE[0], SUM_FROM, 30, 26); // slow orbit over the city under the cards
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const jbhos: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 285},
  label: {series: 'RADAR', topic: 'Johor'},
  coverCard: {
    layout: 'A',
    kicker: 'JOHOR BAHRU, MENURUT FMT 10 DIS',
    big: [{w: 'REMAJA 13 TAHUN'}, {w: '\nDAKWA DIPUKUL BAPA', s: 'a'}, {w: '\nDENGAN HOS GETAH'}],
    bigSize: 72,
    sub: 'Kerana bercakap dengan jiran, menurut FMT. Polis sedang menyiasat.',
    hero: {kind: 'map', pose: {...LANDED}, marks: []},
  },
  dur: DUR,
  date: '10//DIS//2026',
  tag: 'KHAMIS 10 DIS',
  headSize: 52,
  head: [
    [{w: 'Remaja 13 tahun dakwa', s: 'b'}],
    [{w: 'dipukul bapa dengan hos getah', s: 'a'}],
    [{w: 'kerana bercakap dengan jiran.', s: 'b'}],
  ],
  brief: 'Dia sendiri membuat laporan polis di Johor Bahru, menurut FMT.',
  pill: 'LAPORAN FMT, 10 DIS',
  sources: ['freemalaysiatoday.com (10 Dis, 3.17 ptg)', 'Akta Kanak-Kanak 2001 (Akta 611)'],
  barcode: ['PAKSI\\RADAR', '10.12.2026', 'JOHOR BAHRU, JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: FILE[0], ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Johor', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'LAPORAN POLIS, JOHOR BAHRU'}],
  badges: [],
  pins: [], // no point pin: an arrow reads as her home (Fable)
  locator: {
    ladder: [
      {name: 'JOHOR', at: 0.3},
      {name: 'JOHOR BAHRU', at: DIVE_FROM + 1.2},
    ],
    anchors: [],
    box: {at: JB, km: 18, from: 0.4, to: LAND + 0.4}, // area box, district scale
    until: FILE[0],
  },
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT (10 DIS), AKTA KANAK-KANAK 2001, KPWKM. LOKASI ANGGARAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: FILE[0], sfx: 'file_drop', vol: 0.24},
    ...PAGE_AT.slice(1).map((a) => ({at: a - 0.15, sfx: 'page_turn' as const, vol: 0.22})),
    {at: STAMP_AT, sfx: 'stamp', vol: 0.34},
    {at: LAWB[0], sfx: 'cut', vol: 0.18},
    {at: HELPB[0] + 0.6, sfx: 'tick', vol: 0.2},
  ],
};

export const RadarJbHos = makeRadar(jbhos);
