// RADAR, Sat 21 Nov 2026: flood evacuees. JKM portal 2.52 pm: 2,341 mangsa banjir (Selangor 1,853 + Perak 488); Kuala Selangor
// alone 1,801 of Selangor's 1,853. Cause (MB Amirudin Shari, Kosmo 20 Nov): the bank on the government-owned river reserve at
// Sungai Buloh (the river), Kuala Selangor, was broken, the second time; the party involved was arrested by police (MB's word, no
// police statement). MB (Kosmo 21 Nov): water expected to recede in about 2 days. MB (Kosmo 20 Nov): high tide 23 to 27 Nov.
// Facts + claim table: research/radar_banjir21_facts.md. Spec: research/plan_21nov_batch.md section 1 + "Banjir v2" (binding).
// JPS "tamat 11.59 mlm": the PRABN warning (18 Nov 4 pm to 21 Nov 11.59 pm) covers Sepang, Kuala Langat and Gombak, NOT Kuala
// Selangor, so the line is cut from the screen (facts file). No pin on the breach (location not published).
// Open: whole Selangor orbit seal, one dive to Kuala Selangor (banjirks textures, mission calm). Hero: dots of Kuala Selangor's
// count with a labelled gap, then the JKM card and split bar, the breach and the outlook as text beats, summary: known + the question.
// Kit stealth 206, cover A.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {TextBeat, TextBeats, readS, wordsOf} from './sbpkk/Beats';
import {CARD_AT, DOT_AT, Dots, JkmCard, KS, PRK, SEL} from './banjir21/Scenes';
import DIVE from './banjirks/dive.json';

/** The closing question: ONE constant (user re-OK pending). */
export const ASK = 'Siapa patut kawal rizab sungai supaya ban tidak dipecahkan lagi?';

// Line strings (each traces to research/radar_banjir21_facts.md)
export const L = {
  dots: '583 mangsa pada 9 Nov, 1,873 pada 21 Nov.',
  card: `Selangor ${SEL.toLocaleString('en-US')} dan Perak ${PRK}: 2,421 mangsa banjir.`,
  breach1: 'Salah satu punca banjir: ban di Sungai Buloh (sungai), Kuala Selangor, dipecahkan kali kedua.',
  breach2: 'Pihak terbabit ditahan polis, kata MB.',
  tide1: 'Air dijangka surut dalam kira-kira 2 hari.',
  tide2: 'Tetapi air pasang besar dijangka 23 hingga 27 Nov.',
  known: 'Ban di rizab sungai milik kerajaan dipecahkan kali kedua, kata MB.',
  unknown: 'Tarikh ban siap dibaiki belum kami jumpa.',
};
if (KS !== 1873) throw new Error('banjir21: dots line says 1,873');

type LL = [number, number];
const OPEN = stateView('Selangor');
const LANDED = {lat: 3.311, lon: 101.355, alt: 86, tilt: 0, head: 0};

const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + 2.45;
const DOTS_FROM = LAND + 2.4;
const DOTS_S = Math.round((Math.max(DOT_AT.dots[4] + 0.55 + 1.4, wordsOf(L.dots) / 3 + 0.9)) * 10) / 10;
const CARD_FROM = DOTS_FROM + DOTS_S;
const CARD_S = Math.round((Math.max(CARD_AT.src + 1.4, wordsOf(L.card) / 3 + 1.4)) * 10) / 10;
const BR_A = CARD_FROM + CARD_S;
const BR_B = BR_A + readS(wordsOf(L.breach1)) + readS(wordsOf(L.breach2)) - 0.1;
const TD_A = BR_B;
const TD_B = TD_A + readS(wordsOf(L.tide1)) + readS(wordsOf(L.tide2)) - 0.1;
const SUM_FROM = TD_B;

const src = (s: string) => <div style={{fontFamily: 'Menlo, monospace', fontWeight: 600, fontSize: 21, letterSpacing: 1, color: '#A9A8A2', marginTop: 8}}>{s}</div>;
const amber = (s: string) => <span style={{color: '#FFB000'}}>{s}</span>;
const BEATS: TextBeat[] = [
  {
    a: BR_A,
    b: BR_B,
    kicker: 'KATA MENTERI BESAR SELANGOR',
    paras: [
      {at: 0.05, node: <>{amber('Salah satu punca banjir:')} ban di Sungai Buloh (sungai), Kuala Selangor, dipecahkan kali kedua.</>},
      {at: readS(wordsOf(L.breach1)) - 0.3, node: <>Pihak terbabit {amber('ditahan polis,')} kata MB.{src('KOSMO, 20 NOV')}</>},
    ],
  },
  {
    a: TD_A,
    b: TD_B,
    kicker: 'KATA MENTERI BESAR SELANGOR',
    paras: [
      {at: 0.05, node: <>Air dijangka {amber('surut dalam kira-kira 2 hari.')}{src('KATA MB, 19 NOV (KOSMO, 21 NOV)')}</>},
      {at: readS(wordsOf(L.tide1)) - 0.3, node: <>Tetapi air pasang besar dijangka {amber('23 hingga 27 Nov.')}{src('KOSMO, 20 NOV')}</>},
    ],
  },
];

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: L.known, src: 'KOSMO, 20 NOV'}],
  unknown: [L.unknown],
  head: 'KATA MB SELANGOR',
};
const SUM_WORDS = wordsOf(L.known, L.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => {
  const dots = life(t, DOTS_FROM, CARD_FROM, 0.4, 0.3);
  const card = life(t, CARD_FROM, BR_A, 0.35, 0.3);
  return (
    <>
      {/* chart and JKM card: heavy scrim; breach and outlook: the satellite stays bright, scrim only behind the text block */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: life(t, DOTS_FROM - 0.3, BR_A, 0.4, 0.5)}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.28)', opacity: life(t, BR_A - 0.5, SUM_FROM, 0.5, 0.35)}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, height: 640, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0.8) 70px, rgba(5,5,5,0.8) 560px, rgba(5,5,5,0) 640px)', opacity: life(t, BR_A - 0.3, SUM_FROM, 0.5, 0.35)}} />
      <div style={{position: 'absolute', left: 112, top: 1000, fontFamily: 'Menlo, monospace', fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#F2F0E8', opacity: life(t, BR_A + 0.3, BR_B, 0.4, 0.3)}}>SUNGAI BULOH (SUNGAI), KUALA SELANGOR</div>
      {dots > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: dots}}>
          <Dots s={t - DOTS_FROM} />
        </div>
      ) : null}
      {card > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: card}}>
          <JkmCard s={t - CARD_FROM} />
        </div>
      ) : null}
      <TextBeats t={t} beats={BEATS} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const TIP = orbit(LANDED, DOTS_FROM, BR_A, -14, 34);
// slow drift along the river reach under the breach and outlook beats (no pin, area label only)
const DRIFT = (t: number) => Math.min(1, Math.max(0, (t - BR_A) / (SUM_FROM - BR_A)));
const ROUND = orbit(TIP[TIP.length - 1], BR_A, SUM_FROM, 22, 40).map((k) => ({...k, lat: k.lat - 0.006 * DRIFT(k.t), lon: k.lon + 0.014 * DRIFT(k.t)}));
const ROUND_END = ROUND[ROUND.length - 1];

export const banjir21: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 206},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'A',
    kicker: 'PORTAL JKM, SABTU 21 NOV, 7.15 MLM',
    big: [{w: '2,421 MANGSA'}, {w: 'BANJIR', s: 'a'}],
    bigSize: 150,
    sub: 'Selangor dan Perak. Kuala Selangor sahaja 1,873.',
    hero: {
      kind: 'map',
      pose: {lat: 3.311, lon: 101.355, alt: 210, tilt: 22, head: 0},
      hl: Object.fromEntries(PATCHES.filter((p) => p.maskA).map((p) => [p.maskA as string, 0.35])),
    },
  },
  dur: DUR,
  date: '21//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Banjir: 2,421 mangsa', s: 'a'}],
    [{w: 'di PPS Selangor dan Perak,', s: 'b'}],
    [{w: '1,873 di Kuala Selangor.', s: 'b'}],
  ],
  brief: '',
  pill: 'JKM',
  sources: [
    'infobencanajkmv2.jkm.gov.my (21 Nov, 7.15 mlm)',
    'kosmo.com.my (20 Nov: suspek ban, air pasang besar)',
    'kosmo.com.my (21 Nov)',
    'bernama.com (9, 10, 14 Nov)',
  ],
  barcode: ['PAKSI\\RADAR', '21.11.2026', 'KUALA SELANGOR'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: [LANDED.lat, LANDED.lon], land: LAND, area: 'KUALA SELANGOR', place: '11 PPS BANJIR', region: 'SELANGOR', time: 'JKM 21 NOV, 7.15 MLM'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: DOTS_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 12, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'BANJIR, SABTU 21 NOV'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'KUALA SELANGOR', at: DIVE_FROM + 1.2},
    ],
    anchors: [],
    until: DOTS_FROM,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: PORTAL INFOBENCANA JKM (21 NOV, 7.15 MLM), KOSMO (20 DAN 21 NOV), BERNAMA (9, 10, 14 NOV). LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: DOTS_FROM, sfx: 'cut', vol: 0.3},
    ...DOT_AT.dots.map((at, i) => ({at: DOTS_FROM + at + 0.4, sfx: i === 4 ? 'impact' : 'tick', vol: i === 4 ? 0.24 : 0.18})),
    {at: CARD_FROM, sfx: 'cut', vol: 0.26},
    {at: CARD_FROM + CARD_AT.bar, sfx: 'tick', vol: 0.2},
    {at: BR_A, sfx: 'cut', vol: 0.22},
    {at: TD_A, sfx: 'cut', vol: 0.2},
  ],
};

export const RadarBanjir21 = makeRadar(banjir21);
