// RADAR, Sun 22 Nov 2026: Indonesian customs (DJBC) stopped three gold attempts bound for Malaysia in November: Banjarmasin Thu 5 Nov (4.2 kg,
// "diduga emas", 4 Indonesian women), Banjarmasin Thu 12 Nov (17 bars, 17.6 kg, 3 people), Padang Thu 12 Nov (4 bars in shoes, Malaysian man 34).
// Facts: research/radar_emas14_facts.md. Spec: research/plan_22nov_batch.md section 3 + advisor fixes (binding): case A and C hedged "disyaki emas",
// no "8 suspek", Padang stub says "ke Malaysia" (only Banjarmasin stubs say Kuala Lumpur), ask = "Bila patut JKDM ...".
// Hero family X-RAY (scanner panel: shoes, torsos), then the real press-conference photo (Humas Bea Cukai via InfoPublik). Cover A. Kit tactical 213.
import React from 'react';
import {ARRIVE, prog} from '../../lib/motion';
import {SANS} from '../../lib/fonts';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {AMBER, MONO} from './ui';
import {HERO_S, HeroBeat, life, wordsOf} from './emas14/Beats';

const BJM: [number, number] = [-3.4412, 114.7572]; // Bandara Syamsudin Noor (Nominatim)
const PDG: [number, number] = [-0.7855, 100.2854]; // Bandara Internasional Minangkabau (Nominatim)
const KL: [number, number] = [2.7448, 101.7074]; // KLIA (Nominatim), pin label "Kuala Lumpur"
const WIDE = {lat: -0.2, lon: 107.6, alt: 13500, tilt: 0, head: 0};
const CLOSE = {lat: -0.2, lon: 107.6, alt: 11500, tilt: 0, head: 0};

const SEAL_FROM = 0.15;
const SEAL_TO = 2.8;
const PUSH_TO = 4.85;
const PIN_FROM = 4.25;
const HERO_FROM = 7.75;
const SUM_FROM = HERO_FROM + HERO_S;

export const ASK = 'Bila patut JKDM jelaskan kes emas ini?'; // draft, awaits the user's OK
const LOG: SummaryBeat = {
  kind: 'log',
  from: 0,
  to: 0,
  entries: [
    {time: '5 NOV', text: 'Banjarmasin: 4.2 kg disyaki emas, empat wanita Indonesia'},
    {time: '12 NOV', text: 'Banjarmasin: 17.6 kg emas. Padang: kira-kira 4 kg disyaki emas'},
  ],
};
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Bea keluar sepatutnya dibayar: Rp5.2 bilion, dua kes Banjarmasin, kata Bea Cukai.', src: 'BEA CUKAI VIA INFOPUBLIK'},
  ],
  unknown: ['Belum ada kenyataan pihak Malaysia.'],
};
const logWords = wordsOf(...LOG.entries.map((e) => `${e.time} ${e.text}`));
const knownWords = wordsOf('Bea keluar sepatutnya dibayar: Rp5.2 bilion, dua kes Banjarmasin, kata Bea Cukai.', 'Belum ada kenyataan pihak Malaysia', ASK);
const LOG_S = Math.ceil(Math.max(minSOf(LOG), logWords / 3 + 0.5) * 10) / 10;
const KNOWN_S = Math.ceil(Math.max(minSOf(KNOWN, ASK), knownWords / 3 + 0.6) * 10) / 10;
const LOG_TO = SUM_FROM + LOG_S;
const SUM_TO = LOG_TO + KNOWN_S;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, HERO_FROM + HERO_S, 0.5, 0.3) * 0.88;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: scrim, WebkitMaskImage: 'linear-gradient(180deg, #000 0, #000 72%, transparent 82%)'}} />
      <HeroBeat T={t - HERO_FROM} />
    </>
  );
};

type Stub = {from: [number, number]; toward: [number, number]; px: number; dx: number; text: string; place: 'above' | 'below'; at: number};
const STUBS: Stub[] = [
  {from: BJM, toward: KL, px: 92, dx: 70, text: 'ke Kuala Lumpur', place: 'above', at: PIN_FROM + 0.2},
  {from: PDG, toward: KL, px: 56, dx: -40, text: 'ke Malaysia', place: 'below', at: PIN_FROM + 0.5},
];
/** Planned routes drawn as short dashed stubs that stop at the origin: nothing flew. */
const Stubs: React.FC<OverlayProps> = ({t, proj}) => {
  const fade = 1 - prog(t, HERO_FROM - 0.2, HERO_FROM + 0.3, ARRIVE);
  if (fade <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: fade}}>
      {STUBS.map((s) => {
        const a = proj(s.from[0], s.from[1]);
        const b = proj(s.toward[0], s.toward[1]);
        const k = prog(t, s.at, s.at + 0.8, ARRIVE);
        if (k <= 0 || !a.visible) return null;
        const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const ux = (b.x - a.x) / d;
        const uy = (b.y - a.y) / d;
        const ex = a.x + ux * s.px * k;
        const ey = a.y + uy * s.px * k;
        return (
          <React.Fragment key={s.text}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
              <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke={AMBER} strokeWidth={4} strokeDasharray="10 9" strokeLinecap="butt" />
              <path d={`M${ex - 9} ${ey - 9}L${ex + 9} ${ey + 9}M${ex + 9} ${ey - 9}L${ex - 9} ${ey + 9}`} stroke={AMBER} strokeWidth={5} opacity={k > 0.95 ? 1 : 0} />
            </svg>
            <div style={{position: 'absolute', left: (s.place === 'above' ? ex : a.x) + s.dx - 110, width: 220, top: s.place === 'above' ? ey - 86 : a.y + 72, textAlign: 'center', background: 'rgba(5,5,5,0.72)', padding: '2px 0', opacity: prog(t, s.at + 0.7, s.at + 1.1, ARRIVE)}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, color: AMBER}}>TIDAK SAMPAI</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 24, color: '#D6D4CB'}}>{s.text}</div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const emas14: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 213},
  label: {series: 'RADAR', topic: 'Emas'},
  coverCard: {
    layout: 'A',
    kicker: 'BANJARMASIN DAN PADANG, 5 DAN 12 NOV',
    big: [{w: '3 KES EMAS', s: 'a'}, {w: 'KE MALAYSIA'}],
    bigSize: 150,
    sub: 'Indonesia tahan 25.8 kg. 17.6 kg sudah disahkan emas.',
    hero: {kind: 'map', pose: {...CLOSE}, hl: {}, marks: [{lat: BJM[0], lon: BJM[1], label: 'Banjarmasin', side: 'left'}, {lat: PDG[0], lon: PDG[1], label: 'Padang', side: 'right'}, {lat: KL[0], lon: KL[1], label: 'Kuala Lumpur', side: 'right'}]},
  },
  dur: DUR,
  date: '22//NOV//2026',
  tag: 'KES 5 DAN 12 NOV',
  headSize: 48,
  head: [[{w: 'Indonesia tahan 25.8 kg', s: 'a'}], [{w: 'dalam tiga kes emas.', s: 'b'}], [{w: 'Semua penumpang mahu ke Malaysia.', s: 'b'}]],
  brief: '',
  pill: 'BEA CUKAI',
  sources: [
    'infopublik.id/kategori/nasional-politik-hukum/997520 (16 Nov)',
    'republika.co.id (19 Nov, Padang)',
    'freemalaysiatoday.com (21 Nov)',
  ],
  barcode: ['PAKSI\\RADAR', '22.11.2026', 'INDONESIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}],
  hl: {},
  cam: [
    {t: 0, ...WIDE},
    {t: 2.8, ...WIDE},
    {t: PUSH_TO, ...CLOSE},
    {t: HERO_FROM + 1.0, ...CLOSE},
    {t: DUR, ...CLOSE, alt: 11000},
  ],
  seals: [
    {place: 'Indonesia', from: SEAL_FROM, to: SEAL_TO, style: 'orbit', tag: 'EMAS DITAHAN'},
    {place: 'Malaysia', from: SEAL_FROM, to: SEAL_TO, style: 'orbit', tag: 'DESTINASI', fill: '#E8E6DF', chipDx: 120, chipDy: -280},
  ],
  badges: [],
  pins: [
    {lat: BJM[0], lon: BJM[1], from: PIN_FROM, to: HERO_FROM + 0.4, label: 'Banjarmasin', sub: 'Kalimantan Selatan', side: 'left', subPx: 26},
    {lat: PDG[0], lon: PDG[1], from: PIN_FROM, to: HERO_FROM + 0.4, label: 'Padang', sub: 'Sumatera Barat', side: 'right', subPx: 26},
    {lat: KL[0], lon: KL[1], from: PIN_FROM, to: HERO_FROM + 0.4, label: 'Kuala Lumpur', sub: 'Malaysia', side: 'right', subPx: 26},
  ],
  overlay: Stubs,
  top: Top,
  summary: {
    beats: [{...LOG, from: SUM_FROM, to: LOG_TO} as SummaryBeat, {...KNOWN, from: LOG_TO, to: SUM_TO} as SummaryBeat],
    ask: ASK,
    credit: 'SUMBER: BEA CUKAI VIA INFOPUBLIK (16 NOV), REPUBLIKA (19 NOV), FMT (21 NOV, ANGGARAN RM14 JUTA). FOTO: HUMAS BEA CUKAI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: PUSH_TO - 1.9, sfx: 'whoosh', vol: 0.2},
    {at: PIN_FROM, sfx: 'blip', vol: 0.16},
    {at: PIN_FROM + 0.8, sfx: 'blip', vol: 0.14},
    {at: HERO_FROM, sfx: 'cut', vol: 0.16},
    {at: SUM_FROM + 0.3, sfx: 'cut', vol: 0.14},
  ],
};

export const RadarEmas14 = makeRadar(emas14);
