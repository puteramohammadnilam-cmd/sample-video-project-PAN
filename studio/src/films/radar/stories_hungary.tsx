// RADAR, 14 Nov 2026: Hungary's National Asset Recovery and Protection Office (NVVH) says its investigators found
// 5,071,632,000 forints, 2,658,350 euros and 1,257,100 US dollars in cash in searches on 12 and 13 Nov in Budapest and Pest,
// Békés and Nógrád counties, in the criminal case of former national development minister Miklós Seszták: part of it buried
// in forests, the rest in farm and warehouse buildings, a home and a high-value safe in a hidden place; all paid into the
// State Treasury on Friday 13 Nov (NVVH statement via Portfolio and Telex, 13 Nov, read in Hungarian). Finance Minister
// András Kármán: 12 Treasury staff counted it for 8 hours with 5 machines.
// Seszták (KDNP MP, minister 2014 to 2018) has been in pre-trial detention since late September, suspected of taking bribes
// in office; he denies every offence; detention runs to 30 Jan 2027 (Transtelex, 13 Nov). Not charged in anything read.
// NVVH does not say whose money it is; his lawyer Gábor Papp says it is not his client's (Portfolio, 14 Nov, citing Telex).
// The prime minister's "mafia" line is a political claim and stays off screen.
// About RM80 juta is PAKSI's conversion (MNB USD/HUF 330.65; Bank Negara middle rates USD 4.087, EUR 4.5198; all 13 Nov),
// labelled as ours. Wires agree on the total (Reuters "nearly $20 million", Al Jazeera $19.5m, Euronews over EUR 17.5m).
// Facts and claim table: research/radar_hungary_facts.md.
// Open: Europe with the Hungary orbit seal, one move in to the country (outline, three pins for the four search areas,
// mission calm: areas, not addresses). Hero: NVVH's own footage, full width (hungary/Footage.tsx). Summary: panel (their
// side is what they say, not a fact ticked DISAHKAN).
// Cover A (the post before was B). Kit: stealth (a corruption investigation).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {shapeOf} from './emblems';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {AMT_AT, BEAT, Footage} from './hungary/Footage';

type LL = [number, number];
type Box = [number, number, number, number];
// The statement names Budapest and three counties, never an address: pins mark the capital and the two other county seats.
const BUDAPEST: LL = [47.4979, 19.0402]; // Budapest sits inside Pest county: one pin for both
const NOGRAD: LL = [48.0987, 19.803]; // Salgótarján, seat of Nógrád county
const BEKES: LL = [46.6736, 21.0877]; // Békéscsaba, seat of Békés county
const EUROPE: Box = [-12, 34, 32, 60];
const SAT: Box = [9, 40, 30, 54]; // tools/sat_tex.py 8 9 40 30 54 0 (Esri z8, 417 m)
const OPEN = {lat: 47.2, lon: 19.5, alt: 7000, tilt: 0, head: 0}; // Hungary mid-frame (the opening ring and the seal both land on it), Germany to the Black Sea around it
const LANDED = {lat: 47.25, lon: 19.6, alt: 2300, tilt: 0, head: 0}; // the whole country between the chip and the title card

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time at 3 words a second.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still Europe view (calm intro)
const LAND = DIVE_FROM + 2.5; // 3x: no dive under 2.4 s
const FOOT_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then; the pins hold on a still map
const SUM_FROM = FOOT_FROM + BEAT.END;

const ASK = 'Kalau di Malaysia, duit begini patut ke mana?';
// a panel, not the known board: a denial and a lawyer's claim are what they said, not facts ticked DISAHKAN
const STATUS: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'Setakat ini',
  rows: [
    {k: 'SESZTÁK', v: 'Nafi semua kesalahan.', src: 'TRANSTELEX, 13 NOV'},
    {k: 'PEGUAMNYA', v: 'Duit itu bukan milik dia.', src: 'PORTFOLIO, 14 NOV'},
    {k: 'BELUM JELAS', v: 'Pemilik duit ini.'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(STATUS.title ?? '', ...STATUS.rows.flatMap((r) => [r.k, r.v]), ASK);
const ASK_HOLD = 0.1;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- the country's outline on the satellite ground (no borders are drawn on imagery) ----------
const RINGS = shapeOf('Hungary');
if (RINGS.length === 0) throw new Error('hungary: no outline for Hungary in emblem_shapes.json (run tools/emblems.py Hungary)');
const Outline: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, DIVE_FROM + 0.9, DUR + 1, 0.8, 0.3) * (1 - cover);
  if (k <= 0) return null;
  const d = RINGS.map((r) => `M${r.map(([la, lo]) => {
    const p = proj(la, lo);
    return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join('L')}Z`).join('');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <path d={d} fill="rgba(255,255,255,0.07)" stroke="rgba(5,5,5,0.7)" strokeWidth={7} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#F2F0E8" strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => <Footage from={FOOT_FROM} t={t} />;

// the camera tips and turns behind the footage, and keeps turning under the summary (no static frame)
const TIP = orbit(LANDED, FOOT_FROM, SUM_FROM, 16, 30);
const TIP_END = TIP[TIP.length - 1];
const PIN_TO = FOOT_FROM - 0.05;

export const hungary: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 150},
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'A',
    kicker: 'HUNGARY, 12 DAN 13 NOV',
    big: [{w: 'KIRA-KIRA', s: 'b'}, {w: 'RM80 JUTA', s: 'a'}, {w: 'TUNAI', s: 'b'}], // our own conversion: never a flat figure; the no-break space keeps the amber figure on one line
    bigSize: 104,
    sub: 'Ditemui di Hungary. Ada yang ditanam dalam hutan.',
    hero: {kind: 'image', src: 'radar/hungary/cover_wide.jpg', w: 1500, top: 236}, // the sharpest frame of the pile shot, near native size
  },
  dur: DUR,
  date: '14//NOV//2026',
  tag: 'DUNIA',
  headSize: 52,
  head: [
    [{w: 'Duit kira-kira RM80 juta', s: 'a'}],
    [{w: 'ditemui di Hungary,', s: 'b'}],
    [{w: 'ada yang ditanam dalam hutan.', s: 'b'}],
  ],
  brief: 'Ia ditemui dalam siasatan bekas menteri, Miklós Seszták. Dia ditahan sejak September, disyaki rasuah.', // suspect, not charged in anything read
  pill: 'HUNGARY',
  sources: ['portfolio.hu (13 dan 14 Nov)', 'telex.hu (13 Nov)', 'reuters.com (14 Nov)'],
  barcode: ['PAKSI\\RADAR', '14.11.2026', 'HUNGARY'],
  patches: [WORLD, {tex: 'europe.jpg', box: EUROPE}, {tex: 'hungary/sat.jpg', box: SAT, show: 'sat_show'}],
  hl: {sat_show: (t) => prog(t, DIVE_FROM + 0.9, DIVE_FROM + 1.7, ARRIVE)}, // in once its box covers the frame
  mission: {tone: 'calm', target: [LANDED.lat, LANDED.lon], land: LAND, area: 'HUNGARY', place: 'KAWASAN CARIAN', region: 'HUNGARY', time: '12 DAN 13 NOV 2026'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED},
    {t: FOOT_FROM, ...LANDED},
    ...TIP,
    {...TIP_END, t: DUR, head: (TIP_END.head ?? 0) + 12, alt: TIP_END.alt * 1.06},
  ],
  seals: [{place: 'Hungary', from: 0.15, to: 2.75, style: 'orbit', tag: 'TUNAI DITEMUI, 12 DAN 13 NOV'}],
  badges: [],
  pins: [
    {lat: BUDAPEST[0], lon: BUDAPEST[1], from: LAND - 0.3, to: PIN_TO, label: 'Budapest dan Pest', sub: 'LOKASI TEPAT TAK DIDEDAHKAN', tone: 'amber', side: 'right'},
    {lat: NOGRAD[0], lon: NOGRAD[1], from: LAND - 0.2, to: PIN_TO, label: 'Nógrád', tone: 'amber', side: 'left'},
    {lat: BEKES[0], lon: BEKES[1], from: LAND - 0.1, to: PIN_TO, label: 'Békés', tone: 'amber', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'EROPAH', at: 0.3},
      {name: 'HUNGARY', at: DIVE_FROM + 1.2},
    ],
    anchors: [],
    until: FOOT_FROM,
  },
  overlay: Outline,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN NVVH VIA PORTFOLIO DAN TELEX (13 NOV), TRANSTELEX (13 NOV), PORTFOLIO (14 NOV), REUTERS (14 NOV). RAKAMAN: NVVH, PEJABAT YANG MENYIASAT KES INI; DISIARKAN JUGA DI SALURAN YOUTUBE PERDANA MENTERI HUNGARY. KADAR TUKARAN 13 NOV: BANK NEGARA MALAYSIA, MAGYAR NEMZETI BANK. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: FOOT_FROM, sfx: 'cut', vol: 0.3},
    {at: FOOT_FROM + 1.55, sfx: 'impact', vol: 0.2},
    {at: FOOT_FROM + BEAT.B, sfx: 'cut', vol: 0.26},
    {at: FOOT_FROM + AMT_AT.huf, sfx: 'tick', vol: 0.22},
    {at: FOOT_FROM + AMT_AT.eur, sfx: 'tick', vol: 0.22},
    {at: FOOT_FROM + AMT_AT.usd, sfx: 'tick', vol: 0.22},
    {at: FOOT_FROM + AMT_AT.note, sfx: 'tally', vol: 0.24},
    {at: FOOT_FROM + BEAT.C, sfx: 'counter_roll', vol: 0.22},
  ],
};

export const RadarHungary = makeRadar(hungary);
