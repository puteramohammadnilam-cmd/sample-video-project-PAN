// RADAR, 12 Nov 2026: Wed 11 Nov about 7 pm at Desa Aman Puri, Kepong (Majlis Perbandaran Selayang, Gombak, Selangor; postal
// Kepong), a foreign man with two parang attacked police, bomba and KKM staff at the door of a unit; a 26-year-old Lans Koperal
// (MPV, IPD Gombak) lost his right wrist. The man attacked again near a playground (7.30 to 8 pm), police fired several shots in
// self-defence, he died (Selangor police chief Shazeli Kahar via Bernama, The Star, RTM). HKL reattached the wrist after 8 h of
// surgery (Health Minister via RTM, 3.34 pm 12 Nov). KL police chief Datuk Fadil Marsus, audio on Polis KL's Facebook (Kosmo,
// Buletin TV3, word for word): "... keluarkan senjata api, pastikan sasaran, bersedia. Sekiranya ada apa-apa halangan, tembak.
// Ada apa-apa keraguan, tembak. Ada rasa kerisauan, ada ancaman, tembak. Jangan tunggu." Home Minister: full probe, regardless
// of nationality (RTM 10.31 am). Facts and claim table: research/radar_kepong_facts.md.
// Open: whole Selangor at night (attack ~7 pm, shots 7.30 to 8 pm) with the orbit seal, one dive to Desa Aman Puri (mission calm:
// an officer hurt and a man dead). Hero: the real Polis KL "ARAHAN TEGAS" poster with the audio quote; then the real Penal Code
// s.100 text (AGC, 2018 reprint) with its test marked; then known/unknown and the question. No attack footage, no weapon, no
// victim name or photo. Cover B (the post before used the FOKUS cover, GKMP before it A). Kit: tactical (police).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './kepong/dive.json';

type LL = [number, number];
const TARGET: LL = [3.2125, 101.6158]; // Desa Aman Puri (between its two bus stops, OSM via Nominatim); the exact block is not reported
const OPEN = stateView('Selangor');
const LANDED = {lat: TARGET[0] - 0.004, lon: TARGET[1], alt: 9, tilt: 0, head: 0};

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Selangor view (calm intro)
const LAND = DIVE_FROM + 3.45; // 842 km to 9 km: 0.75 · ln(94) = 3.4 s (diveRule)
const QUOTE_FROM = LAND + 2.4; // pin held still, landing title (land to land + 2.3) gone
const QUOTE_S = 6.2; // prelude 6 words, quote 12 words, read along (done +3.7), then held 2.5 s
const LAW_FROM = QUOTE_FROM + QUOTE_S + 0.1;
const LAW_S = 6.6; // page glance, marks, plain line 18 words from +1.0 (5.6 s up)
const SUM_FROM = LAW_FROM + LAW_S + 0.1;

const ASK = 'Bila polis patut tembak?'; // user's pick, 12 Nov
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Menteri Dalam Negeri arah siasatan menyeluruh terhadap serangan itu.', src: 'SAIFUDDIN NASUTION, 12 NOV'}], // scoped to the attack (reviewer: next to the question it read as a probe of the shooting)
  unknown: ['Identiti dan negara asal suspek.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 1.0; // the question stays up after it finishes typing
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

// ---------- hero: the real Polis KL poster, then the audio, word for word (Kosmo, Buletin TV3) ----------
const POSTER_W = 200;
const POSTER_H = Math.round((POSTER_W * 630) / 548); // public/radar/kepong/poster.jpg, cropped from Buletin TV3's 12 Nov image
const PRELUDE = '“…keluarkan senjata api, pastikan sasaran…'; // one line at 31 px; the skipped words are marked
const QUOTE_WORDS = ['Ada', 'apa-apa', 'keraguan,', 'tembak.', 'Ada', 'rasa', 'kerisauan,', 'ada', 'ancaman,', 'tembak.', 'Jangan', 'tunggu.”'];
const WORD_AT = 1.3; // first quote word lights at +1.3 s, then one every 0.2 s: done by +3.7, held 2.7 s
const QuoteScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, QUOTE_FROM, LAW_FROM);
  if (k <= 0) return null;
  const s = t - QUOTE_FROM;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 436, width: W0, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>RAKAMAN AUDIO UNTUK ANGGOTA POLIS KL</div>
      <div style={{position: 'absolute', left: X0, top: 486, width: POSTER_W, height: POSTER_H, outline: `3px solid ${INK}`, overflow: 'hidden', boxShadow: '0 16px 32px rgba(0,0,0,0.7)', ...rise(prog(s, 0.05, 0.4, ARRIVE), 18)}}>
        <Img src={staticFile('radar/kepong/poster.jpg')} style={{width: POSTER_W, height: POSTER_H, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: X0 + POSTER_W + 34, top: 500, width: W0 - POSTER_W - 34, ...rise(prog(s, 0.25, 0.6, ARRIVE), 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.08, color: INK}}>Datuk Fadil Marsus</div>
        <div style={{marginTop: 10, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: AMBER}}>KETUA POLIS KUALA LUMPUR</div>
        <div style={{marginTop: 26, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, lineHeight: 1.3}}>KIRI: POSTER “ARAHAN TEGAS” POLIS KL</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 742, width: W0, fontFamily: SANS, fontWeight: 700, fontSize: 31, lineHeight: 1.15, color: '#C9C7BF', ...rise(prog(s, 0.6, 0.95, ARRIVE), 8)}}>{PRELUDE}</div>
      <div style={{position: 'absolute', left: X0, top: 786, width: W0, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.08, letterSpacing: -0.8, color: INK}}>
        {QUOTE_WORDS.map((w, i) => {
          const on = prog(s, WORD_AT + i * 0.2, WORD_AT + 0.2 + i * 0.2, ARRIVE);
          return (
            <span key={i} style={{opacity: 0.12 + 0.88 * on, color: w.startsWith('tembak') && on > 0.5 ? AMBER : INK}}>
              {w}
              {i < QUOTE_WORDS.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- the law: Penal Code s.100, official English text (AGC, reprint as at 1 Oct 2018, printed p. 58) ----------
// Two strips of s100.png (1050 x 670, PyMuPDF 3x): the section heading (rows 30-124) and clauses (a) and (b) (rows 368-652). The
// paragraph between them is marked as cut, so the page is never passed off as continuous. Bigger type than the whole page fits.
const DOC_SRC_W = 1050;
const HEAD_H = 94;
const AB_H = 284;
const DOC_W = 790;
const DOC_K = DOC_W / DOC_SRC_W;
const DOC_Y = 482;
const GAP = 40; // the cut marker between the strips
const DOC_H = Math.round((HEAD_H + AB_H) * DOC_K) + GAP;
// marks in s100_ab.png px (line bands from the ink rows): "reasonably cause the apprehension", "that death", "grievous hurt"
const MARKS = [
  {x0: 509, y0: 12, x1: 1037, y1: 49, at: 0.7},
  {x0: 164, y0: 50, x1: 321, y1: 87, at: 1.0},
  {x0: 234, y0: 202, x1: 438, y1: 238, at: 1.4},
];
const LawScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LAW_FROM, SUM_FROM);
  if (k <= 0) return null;
  const s = t - LAW_FROM;
  const abTop = Math.round(HEAD_H * DOC_K) + GAP;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 436, width: W0, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>KANUN KESEKSAAN S.100, UNDANG-UNDANG AM</div>
      <div style={{position: 'absolute', left: X0 - 14, top: DOC_Y - 12, width: DOC_W + 28, height: DOC_H + 24, background: '#F4F2EC', borderRadius: 4, boxShadow: '0 18px 40px rgba(0,0,0,0.55)', ...rise(prog(s, 0, 0.4, ARRIVE), 18)}}>
        <div style={{position: 'absolute', left: 14, top: 12, width: DOC_W, height: DOC_H}}>
          <Img src={staticFile('radar/kepong/s100_head.png')} style={{position: 'absolute', left: 0, top: 0, width: DOC_W, mixBlendMode: 'multiply'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: Math.round(HEAD_H * DOC_K) + GAP / 2 - 1, borderTop: '2px dashed #9A988F'}} />
          <div style={{position: 'absolute', left: DOC_W / 2 - 34, top: Math.round(HEAD_H * DOC_K) + GAP / 2 - 13, width: 68, textAlign: 'center', background: '#F4F2EC', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#77756E'}}>[…]</div>
          {MARKS.map((m, i) => (
            <div key={i} style={{position: 'absolute', left: (m.x0 - 4) * DOC_K, top: abTop + m.y0 * DOC_K, width: (m.x1 - m.x0 + 8) * DOC_K, height: (m.y1 - m.y0) * DOC_K, background: 'rgba(255,176,0,0.6)', transformOrigin: 'left center', transform: `scaleX(${prog(s, m.at, m.at + 0.4, ARRIVE)})`}} />
          ))}
          <Img src={staticFile('radar/kepong/s100_ab.png')} style={{position: 'absolute', left: 0, top: abTop, width: DOC_W, mixBlendMode: 'multiply'}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: DOC_Y + DOC_H + 24, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.4, 0.7)}}>TEKS RASMI (BI), AGC, CETAKAN SEMULA 2018</div>
      <div style={{position: 'absolute', left: X0, top: DOC_Y + DOC_H + 58, width: W0, fontFamily: SANS, fontWeight: 700, fontSize: 33, lineHeight: 1.14, letterSpacing: -0.5, color: INK, textWrap: 'balance', ...rise(prog(s, 1.0, 1.4, ARRIVE), 10)}}>
        Bagi semua orang, hak pertahankan diri boleh sampai menyebabkan kematian jika serangan munasabah dikhuatiri membawa <span style={{color: AMBER}}>maut atau cedera parah</span>.
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, QUOTE_FROM, SUM_FROM)} />
    <QuoteScene t={t} />
    <LawScene t={t} />
  </>
);

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, QUOTE_FROM, SUM_FROM, 30, 30); // still under the pin, then a slow orbit under the scenes (moving background)
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const kepong: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 143},
  label: {series: 'RADAR', topic: 'Jenayah'},
  night: () => 1,
  coverCard: {
    layout: 'B',
    kicker: 'KETUA POLIS KL, SELEPAS KES KEPONG',
    big: [{w: '“…ADA ANCAMAN,'}, {w: 'TEMBAK.”', s: 'a'}], // exact words, cut from "Ada rasa kerisauan, ada ancaman, tembak."
    bigSize: 124,
    sub: 'Arahan audio selepas tangan anggota polis putus ditetak.',
    hero: {kind: 'image', src: 'radar/kepong/poster.jpg', w: 470, top: 860}, // ends y 1400, above the series tag (right 64, top 1400)
  },
  dur: DUR,
  date: '12//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Tangan anggota polis', s: 'b'}],
    [{w: 'putus ditetak di Kepong,', s: 'b'}],
    [{w: 'HKL sambung semula.', s: 'a'}],
  ],
  brief: 'Suspek warga asing mati ditembak polis. Ketua Polis KL arah anggotanya: ada ancaman, tembak.',
  pill: 'KENYATAAN POLIS',
  sources: ['thestar.com.my (12 Nov, 8.37 pg)', 'kosmo.com.my (12 Nov, 9.31 pg)', 'berita.rtm.gov.my (12 Nov, 10.31 pg, 3.34 ptg)'],
  barcode: ['PAKSI\\RADAR', '12.11.2026', 'DESA AMAN PURI'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'DESA AMAN PURI, KEPONG', place: 'DESA AMAN PURI', region: 'KEPONG, SELANGOR', time: 'RABU 11 NOV, KIRA-KIRA 7 MALAM'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: QUOTE_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.12},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'DESA AMAN PURI, RABU MALAM'}],
  badges: [],
  // the pin's label erase is done before the quote scene lands
  pins: [{lat: TARGET[0], lon: TARGET[1], from: LAND - 0.3, to: QUOTE_FROM - 0.4, label: 'DESA AMAN PURI', sub: 'KEPONG, SELANGOR', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'GOMBAK', at: DIVE_FROM + 1.5},
    ],
    anchors: [],
    box: {at: TARGET, km: 2.5, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS SELANGOR (BERNAMA, THE STAR), RAKAMAN AUDIO KETUA POLIS KL (KOSMO, BULETIN TV3), KDN DAN KKM (RTM). POSTER: FACEBOOK POLIS KL MELALUI BULETIN TV3. KANUN KESEKSAAN: AGC. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. CAHAYA MALAM: NASA GIBS (VIIRS BLACK MARBLE)',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: QUOTE_FROM, sfx: 'cut', vol: 0.26},
    {at: QUOTE_FROM + WORD_AT, sfx: 'type', vol: 0.2},
    {at: LAW_FROM, sfx: 'paper_slide', vol: 0.28},
    {at: LAW_FROM + 0.7, sfx: 'scan', vol: 0.24},
  ],
};

export const RadarKepong = makeRadar(kepong);
