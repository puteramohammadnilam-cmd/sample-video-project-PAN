// RADAR, 8 Nov 2026: Dang Wangi police raided an entertainment centre suspected of operating without a valid licence, about
// 12.30 am Sunday 8 Nov. Police statement (OCPD ACP Ahmad Azwan Amin Nordin) via RTM 5.27 pm, Utusan 5.20 pm, Kosmo 5.10 pm:
// 195 patrons "bawah umur" (93 + 61 Malaysians, 16 + 25 foreigners), 196 patrons taken to IPD Dang Wangi "untuk tindakan saman,
// dokumentasi dan tindakan lanjut", 431 checked in all; "Kesemua individu yang ditahan berumur antara 18 hingga 64 tahun" (RTM).
// The manager is investigated under rule 29(2) of the Kaedah-Kaedah Hiburan (WPKL) 1993. Rule 29(1): the Datuk Bandar sets the
// minimum age; 29(3): the licensee must post it at the entrance. No report gives that age. Sinar's 196 minors / 94 men is the
// outlier (its own sum is off). Facts: research/radar_hiburan_facts.md. No outlet names the venue or its street: the pin is
// IPD Dang Wangi, where the patrons were taken, labelled as such.
// Open: whole Kuala Lumpur at night (raid at 12.30 am; real NASA city lights) with the orbit seal, one dive to IPD Dang Wangi.
// Hero: unit chart, 195 dots (15 x 13) splitting into 154 Malaysians and 41 foreigners. Then the real rule 29 page (DBKL's
// copy of P.U.(A) 259/1993). Summary: known. Cover C. Kit: stealth.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './hiburan/dive.json';

type LL = [number, number];
const IPD: LL = [3.15615, 101.69779]; // IPD Dang Wangi, Jalan Dang Wangi (OSM via Nominatim)
const KLCC: LL = [3.15797, 101.7112]; // Menara Berkembar Petronas (OSM via Nominatim), 1.5 km east of IPD
const TARGET = IPD;
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: 3.16, lon: 101.7017, alt: 17, tilt: 0, head: 0}; // IPD label (left) and KLCC label (right) both inside the frame, above the landing title
const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-KL view (calm intro)
const LAND = DIVE_FROM + 2.8;
const HERO_AT = LAND + 2.35; // pin and 1.5 km line held still; the landing title (land to land + 2.3) is gone
const HERO_S = 5.6; // kicker 5, dots fill 1.6 s, split labels, line 6 words from +2.0
const RULE_AT = HERO_AT + HERO_S;
const RULE_S = 6.6; // kicker, rule page glance, line 11 words from +0.9, line 10 words from +2.6
const SUM_FROM = RULE_AT + RULE_S;

const ASK = 'Bila patut DBKL siarkan had umur minimum ini?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Pengurus disiasat kerana disyaki benarkan pengunjung bawah umur masuk.', src: 'POLIS DANG WANGI, AHAD 8 NOV'}],
  unknown: ['Angka umur itu, tiada dalam kenyataan polis.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec).map(({height: _h, reliefKm: _r, ...p}) => p); // city, no relief

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- hero: unit chart, one dot per patron the police counted as under age (15 x 13 = 195) ----------
const N = 195;
const COLS = 15;
const LOCAL = 154; // 93 male + 61 female Malaysians
const DOT = 22;
const GAP = 8;
const GRID_Y = 486;
const GRID_W = COLS * (DOT + GAP) - GAP; // 442 px
const GRID_H = Math.ceil(N / COLS) * (DOT + GAP) - GAP; // 382 px
const FILL_S = 1.6;
const SPLIT_AT = 1.9;
const Count: React.FC<{s: number}> = ({s}) => {
  const n = Math.round(N * prog(s, 0.3, 0.3 + FILL_S));
  return n > 0 ? <>{n}</> : null; // hidden until it moves, never 0
};
const DotScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HERO_AT, RULE_AT);
  if (k <= 0) return null;
  const s = t - HERO_AT;
  const split = prog(s, SPLIT_AT, SPLIT_AT + 0.5, ARRIVE);
  const lx = X0 + GRID_W + 44;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>PENGUNJUNG BAWAH UMUR, KATA POLIS</div>
      {Array.from({length: N}, (_, i) => {
        const on = prog(s, 0.3 + (i / N) * FILL_S, 0.3 + (i / N) * FILL_S + 0.12);
        const c = i >= LOCAL && split > 0 ? `rgba(242,240,232,${0.35 + 0.65 * split})` : AMBER; // all amber until the split, then the 41 turn white
        return (
          <div
            key={i}
            style={{position: 'absolute', left: X0 + (i % COLS) * (DOT + GAP), top: GRID_Y + Math.floor(i / COLS) * (DOT + GAP), width: DOT, height: DOT, borderRadius: DOT / 2, background: c, opacity: on, transform: `scale(${0.6 + 0.4 * on})`}}
          />
        );
      })}
      <div style={{position: 'absolute', left: lx, top: GRID_Y - 8, fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1, color: INK}}>
        <Count s={s} />
      </div>
      <div style={{position: 'absolute', left: lx, top: GRID_Y + 96, ...kick, fontSize: 24, opacity: prog(s, 1.0, 1.3)}}>BAWAH UMUR</div>
      <div style={{position: 'absolute', left: lx, top: GRID_Y + 170, ...rise(split, 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1, color: AMBER}}>154</div>
        <div style={{...kick, fontSize: 24, marginTop: 6}}>WARGA TEMPATAN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1, color: INK, marginTop: 26}}>41</div>
        <div style={{...kick, fontSize: 24, marginTop: 6}}>WARGA ASING</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: GRID_Y + GRID_H + 34, width: W0, ...said(36), ...rise(prog(s, 2.0, 2.4, ARRIVE), 10)}}>
        Premis itu disyaki beroperasi tanpa lesen sah.
      </div>
    </div>
  );
};

// ---------- the rule: DBKL's scanned copy of P.U.(A) 259/1993, rule 29, with the Datuk Bandar line marked ----------
const DOC_W = 820;
const DOC_SRC_W = 1290; // public/hiburan/rule29.png, 300 dpi crop of PDF page 7 (printed page 936)
const DOC_K = DOC_W / DOC_SRC_W;
const DOC_Y = 500;
const DOC_H = Math.round(534 * DOC_K);
// Marks in source pixels: 29(1) "Dato Bandar boleh, ... menyatakan" and "umur minimum"; 29(3) "di pintu masuk".
const MARKS = [
  {x: 185, y: 14, w: 1080, h: 50, at: 0.6},
  {x: 30, y: 68, w: 300, h: 50, at: 0.9},
  {x: 288, y: 486, w: 236, h: 48, at: 2.7},
];
const RuleScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RULE_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - RULE_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>KAEDAH-KAEDAH HIBURAN (WPKL) 1993</div>
      <div style={{position: 'absolute', left: X0 - 14, top: DOC_Y - 14, width: DOC_W + 28, height: DOC_H + 28, background: '#F4F2EC', borderRadius: 4, boxShadow: '0 18px 40px rgba(0,0,0,0.55)', ...rise(prog(s, 0, 0.4, ARRIVE), 18)}}>
        <div style={{position: 'absolute', left: 14, top: 14, width: DOC_W, height: DOC_H}}>
          {MARKS.map((m, i) => (
            <div key={i} style={{position: 'absolute', left: m.x * DOC_K, top: m.y * DOC_K, width: m.w * DOC_K, height: m.h * DOC_K, background: 'rgba(255,176,0,0.55)', transformOrigin: 'left center', transform: `scaleX(${prog(s, m.at, m.at + 0.45, ARRIVE)})`}} />
          ))}
          <Img src={staticFile('hiburan/rule29.png')} style={{position: 'absolute', left: 0, top: 0, width: DOC_W, height: DOC_H, mixBlendMode: 'multiply'}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: DOC_Y + DOC_H + 26, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.5, 0.8)}}>KAEDAH 29, P.U.(A) 259/1993, SALINAN DBKL</div>
      <div style={{position: 'absolute', left: X0, top: DOC_Y + DOC_H + 66, width: W0, ...said(38), ...rise(prog(s, 0.9, 1.3, ARRIVE), 10)}}>
        Di KL, umur minimum masuk pusat hiburan <span style={{color: AMBER}}>boleh ditetapkan oleh Datuk Bandar</span>.
      </div>
      <div style={{position: 'absolute', left: X0, top: DOC_Y + DOC_H + 170, width: W0, ...said(32), ...rise(prog(s, 2.6, 3.0, ARRIVE), 10)}}>Pemegang lesen wajib pamer notis had umur itu di pintu masuk.</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, HERO_AT, SUM_FROM)} />
    <DotScene t={t} />
    <RuleScene t={t} />
  </>
);

const klLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
// Under the scenes the camera drifts over the city centre (moving background), never a big move (moveRule).
const DRIFT_A = {lat: 3.159, lon: 101.702, alt: 14};
const DRIFT_B = {lat: 3.158, lon: 101.7, alt: 12};

export const hiburan: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 127},
  label: {series: 'RADAR', topic: 'Jenayah'},
  night: () => 1,
  coverCard: {
    layout: 'C',
    kicker: 'SERBUAN PUSAT HIBURAN, KL, AHAD 8 NOV',
    big: [{w: '195', s: 'a'}, {w: 'BAWAH UMUR', s: 'b'}],
    sub: 'Tapi polis kata semua yang ditahan berumur 18 hingga 64 tahun.',
    hero: {kind: 'map', pose: {...LANDED, alt: 30}, hl: {}, marks: [{lat: IPD[0], lon: IPD[1], label: 'IPD Dang Wangi', side: 'left'}]},
  },
  dur: DUR,
  date: '08//NOV//2026',
  tag: 'TERKINI',
  headSize: 50,
  head: [
    [{w: '195 pengunjung bawah umur', s: 'a'}],
    [{w: 'ditahan dalam serbuan pusat', s: 'b'}],
    [{w: 'hiburan di Kuala Lumpur.', s: 'b'}],
  ],
  brief: 'Tapi polis kata semua yang ditahan berumur antara 18 hingga 64 tahun.',
  pill: 'KENYATAAN POLIS',
  sources: ['berita.rtm.gov.my (8 Nov, 5.27 ptg)', 'utusan.com.my (8 Nov, 5.20 ptg)', 'kosmo.com.my (8 Nov, 5.10 ptg)', 'dbkl.gov.my (P.U.(A) 259/1993)'],
  barcode: ['PAKSI\\RADAR', '08.11.2026', 'DANG WANGI'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, klLit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'IPD DANG WANGI, KUALA LUMPUR', place: 'IPD DANG WANGI', region: 'KUALA LUMPUR', time: 'SERBUAN AHAD, KIRA-KIRA 12.30 TENGAH MALAM'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_AT, ...LANDED}, // still: the pin and the 1.5 km line held
    {t: RULE_AT, ...LANDED, ...DRIFT_A},
    {t: DUR, ...LANDED, ...DRIFT_B},
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'orbit', tag: 'SERBUAN AHAD, 12.30 TENGAH MALAM'}],
  badges: [],
  pins: [{lat: IPD[0], lon: IPD[1], from: LAND - 0.2, to: HERO_AT + 0.2, label: 'IPD DANG WANGI', sub: 'DIBAWA KE SINI', side: 'left'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: 0.3},
      {name: 'DANG WANGI', at: DIVE_FROM + 1.6},
    ],
    anchors: [{name: 'KLCC', at: KLCC, from: LAND + 0.1, to: HERO_AT + 0.2, dist: 'KIRA-KIRA 1.5 KM', origin: {at: IPD, from: LAND + 0.3}}],
    box: {at: TARGET, km: 3, from: DIVE_FROM - 0.1, to: LAND + 0.4},
    until: HERO_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN POLIS MELALUI RTM, UTUSAN DAN KOSMO. KAEDAH 29: SALINAN DBKL. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. CAHAYA MALAM: NASA GIBS (VIIRS BLACK MARBLE)',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: LAND - 0.2, sfx: 'ping', vol: 0.3},
    {at: HERO_AT + 0.3, sfx: 'tick', vol: 0.26},
    {at: HERO_AT + SPLIT_AT, sfx: 'hit', vol: 0.32},
    {at: RULE_AT + 0.1, sfx: 'cut', vol: 0.3},
    {at: RULE_AT + 0.6, sfx: 'type', vol: 0.22},
  ],
};

export const RadarHiburan = makeRadar(hiburan);
