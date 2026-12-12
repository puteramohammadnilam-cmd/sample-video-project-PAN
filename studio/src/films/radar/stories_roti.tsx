// RADAR, 8 Nov 2026: KKM (statement Sun 8 Nov, Putrajaya; Bernama BM 12.13 pm, Malay Mail/Bernama 12.57 pm) is waiting for lab
// results and will run a follow-up inspection at the Gardenia Bakeries (KL) Sdn Bhd factory to check compliance with the Food Act
// 1983, after viral claims of food poisoning after eating Gardenia products, "khususnya Gardenia Original Classic White Bread dan
// Twiggies Choc-A-Lot". Company's internal check: no deviation, no recipe change, SOP followed. KKM: that is an internal finding
// and "belum boleh dijadikan asas kepada kesimpulan muktamad"; batch and expiry details received were incomplete; leftover product
// and packaging taken with the complainant's consent. Advice: vomiting, diarrhoea or discomfort, get treatment and report to the
// nearest District Health Office. Facts: research/radar_roti_facts.md. KKM names no factory location: the pin is the company's own
// address (gardenia.com.my contact page), labelled as such.
// Open: whole Selangor with the orbit seal, one dive to the company address in Seksyen 23. Hero: product card, the two products
// KKM named (real Gardenia product photos). Then KKM's advice. Summary: known. Cover A. Kit: stealth.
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
import DIVE from './roti/dive.json';

type LL = [number, number];
const GARDENIA: LL = [3.0466, 101.5352]; // Lot 3, Jalan Pelabur 23/1, 40300 Shah Alam (gardenia.com.my contact page), placed by Nominatim
const STADIUM: LL = [3.08213, 101.54511]; // Stadium Shah Alam (OSM)
const TARGET = GARDENIA;
const OPEN = stateView('Selangor');
const LANDED = {lat: 3.0560, lon: 101.5475, alt: 25, tilt: 0, head: 0}; // address and stadium both above the title card, stadium clear of the series tag
const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.8;
const HERO_AT = LAND + 2.35; // pin and 4 km line held still; the landing title (land to land + 2.3) is gone
const HERO_S = 6.0; // kicker 4, two names, line 16 words from +0.7
// No company-vs-KKM scene: the brief under the headline already carries both and stays on screen throughout (no echo).
const ACT_AT = HERO_AT + HERO_S;
const ACT_S = 5.6; // kicker 2, question 5, line 8 words from +0.7, line 6 words from +1.6
const SUM_FROM = ACT_AT + ACT_S;

const ASK = 'Bila patut KKM umum keputusan makmal ini?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Baki produk dan bungkusan pengadu sudah diambil untuk ujian makmal.', src: 'KENYATAAN KKM, AHAD 8 NOV'}],
  unknown: ['Keputusan makmal dan punca sakit.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec).map(({height: _h, reliefKm: _r, ...p}) => p); // flat lowland, no relief

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- hero: the two products KKM named, Gardenia's own product photos ----------
const CARD_Y = 480;
const CARD_H = 320;
const CARDS = [
  {src: 'roti/oc.png', w: 139, h: 300, name: 'Original Classic White Bread', at: 0.2},
  {src: 'roti/tw.png', w: 159 * 1.1, h: 265 * 1.1, name: 'Twiggies Choc-A-Lot', at: 0.45},
];
const CARD_W = 360;
const ProductScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HERO_AT, ACT_AT);
  if (k <= 0) return null;
  const s = t - HERO_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 440, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>DUA PRODUK DISEBUT KKM</div>
      {CARDS.map((c, i) => {
        const x = X0 + i * (CARD_W + 30);
        return (
          <div key={c.src} style={{position: 'absolute', left: x, top: CARD_Y, width: CARD_W, ...rise(prog(s, c.at, c.at + 0.4, ARRIVE), 18)}}>
            <div style={{width: CARD_W, height: CARD_H, borderRadius: 6, background: '#F4F2EC', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', position: 'relative', overflow: 'hidden'}}>
              <Img src={staticFile(c.src)} style={{position: 'absolute', left: (CARD_W - c.w) / 2, top: (CARD_H - c.h) / 2, width: c.w, height: c.h}} />
            </div>
            <div style={{marginTop: 12, fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.1, color: INK, textWrap: 'balance'}}>{c.name}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: CARD_Y + CARD_H + 92, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.6, 0.9)}}>FOTO PRODUK: GARDENIA.COM.MY</div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y + CARD_H + 132, width: W0, ...said(36), ...rise(prog(s, 0.7, 1.1, ARRIVE), 10)}}>
        KKM kata maklumat kelompok dan <span style={{color: AMBER}}>tarikh luput</span> yang diterima tak lengkap, jadi produk tak dapat dikesan sepenuhnya.
      </div>
    </div>
  );
};

// ---------- decision: KKM's advice ----------
const ActScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ACT_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - ACT_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 460, width: W0, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>NASIHAT KKM</div>
      <div style={{position: 'absolute', left: X0, top: 520, width: W0, ...said(60, AMBER), ...rise(prog(s, 0.1, 0.5, ARRIVE), 14)}}>{'Muntah atau cirit\u2011birit lepas makan?'}</div>
      <div style={{position: 'absolute', left: X0, top: 680, width: W0, ...said(42), ...rise(prog(s, 0.7, 1.1, ARRIVE), 10)}}>Dapatkan rawatan dan lapor kepada Pejabat Kesihatan Daerah.</div>
      <div style={{position: 'absolute', left: X0, top: 800, width: W0, ...said(34, LBL), ...rise(prog(s, 1.6, 2.0, ARRIVE), 10)}}>Aduan juga boleh dibuat melalui SiSPAA KKM.</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, HERO_AT, SUM_FROM)} />
    <ProductScene t={t} />
    <ActScene t={t} />
  </>
);

const selLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
// Under the scenes the camera drifts over Shah Alam (moving background), never a big move (moveRule).
const DRIFT_A = {lat: 3.0560, lon: 101.5380, alt: 21};
const DRIFT_B = {lat: 3.0520, lon: 101.5360, alt: 18};

export const roti: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 126},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'A',
    kicker: 'PRODUK GARDENIA, AHAD 8 NOV',
    big: [{w: 'KKM SIASAT', s: 'b'}, {w: 'DAKWAAN', s: 'a'}],
    sub: 'Syarikat kata resipi tak berubah. KKM tunggu keputusan makmal.',
    hero: {kind: 'image', src: 'roti/cover_oc.png', w: 682, top: 330}, // bag 310 px wide at left of a clear canvas, clear of the series tag
  },
  dur: DUR,
  date: '08//NOV//2026',
  tag: 'TERKINI',
  headSize: 50,
  head: [
    [{w: 'KKM siasat dakwaan', s: 'b'}],
    [{w: 'keracunan makanan selepas', s: 'b'}],
    [{w: 'makan produk Gardenia.', s: 'a'}],
  ],
  brief: 'Syarikat kata resipi tak berubah. KKM kata itu belum muktamad, dan tunggu keputusan makmal.',
  pill: 'KENYATAAN KKM',
  sources: ['bernama.com (8 Nov, 12.13 tgh)', 'malaymail.com (8 Nov, 12.57 tgh, Bernama)', 'freemalaysiatoday.com (8 Nov, 1.01 ptg)', 'gardenia.com.my (alamat, foto produk)'],
  barcode: ['PAKSI\\RADAR', '08.11.2026', 'KKM GARDENIA'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, selLit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'GARDENIA BAKERIES (KL), SHAH ALAM', place: 'GARDENIA BAKERIES (KL)', region: 'JALAN PELABUR 23/1, SHAH ALAM', time: 'ALAMAT DI LAMAN WEB SYARIKAT'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_AT, ...LANDED}, // still: the pin and the 4 km line held
    {t: ACT_AT, ...LANDED, ...DRIFT_A},
    {t: DUR, ...LANDED, ...DRIFT_B},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'DAKWAAN KERACUNAN MAKANAN'}],
  badges: [],
  pins: [{lat: GARDENIA[0], lon: GARDENIA[1], from: LAND - 0.2, to: HERO_AT + 0.2, label: 'GARDENIA BAKERIES (KL)', sub: 'ALAMAT SYARIKAT', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'SHAH ALAM', at: DIVE_FROM + 1.6},
    ],
    anchors: [{name: 'Stadium Shah Alam', at: STADIUM, from: LAND + 0.1, to: HERO_AT + 0.2, dist: 'KIRA-KIRA 4 KM', origin: {at: GARDENIA, from: LAND + 0.3}}],
    box: {at: TARGET, km: 5, from: DIVE_FROM - 0.1, to: LAND + 0.4},
    until: HERO_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KKM MELALUI BERNAMA, KENYATAAN GARDENIA MELALUI FMT. FOTO PRODUK DAN ALAMAT: GARDENIA.COM.MY. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: LAND - 0.2, sfx: 'ping', vol: 0.3},
    {at: HERO_AT + 0.2, sfx: 'whoosh', vol: 0.28},
    {at: HERO_AT + 0.7, sfx: 'type', vol: 0.24},
    {at: ACT_AT + 0.1, sfx: 'hit', vol: 0.36},
  ],
};

export const RadarRoti = makeRadar(roti);
