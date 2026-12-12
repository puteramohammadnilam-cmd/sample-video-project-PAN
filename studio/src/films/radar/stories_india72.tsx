// RADAR, post Sabtu 28 Nov 2026 (user pick #6): 72 rakyat Malaysia antara 164 warga asing diselamatkan polis Delhi dari sebuah
// pusat panggilan di Sektor 136, Noida, Khamis 26 Nov. Facts: research/radar_india72_facts.md. Plan + advisor: research/plan_india72*.md.
// Open: globe with Malaysia and India, KL -> Noida dashed path (LALUAN ILUSTRASI), count chip; one calm dive to the Sektor 136 area
// (no building claimed). Hero family NEW: job-offer card (ILUSTRASI) stamped DIJANJIKAN, then what police found. Tip-off beat,
// useful checklist, known/unknown + question. Cover A (last two C, B). Kit stealth 241; hero SFX type on the offer card.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {life} from './sbpkk/Beats';
import {HERO_ROWS, HERO_S, KL, NOIDA, Offer, S, TIP_AT, TIP_S, Tip, USE_AT, USE_S, Useful} from './india72/Beats';
import DIVE from './india72/dive.json';

const OPEN = {lat: 19, lon: 90, alt: 18000, tilt: 32, head: 0}; // Noida and Kuala Lumpur both clear of the text block
const LANDED = {lat: NOIDA[0], lon: NOIDA[1], alt: 9, tilt: 28, head: 0};
const DIVE_FROM = 6.8;
const LAND = DIVE_FROM + 5.8; // diveRule: 2,000x needs 0.75 · ln 2000 = 5.70 s
const HERO_FROM = LAND + 2.2; // the landing title reads first
const TIP_FROM = HERO_FROM + HERO_S;
const USE_FROM = TIP_FROM + TIP_S;
const SUM_FROM = USE_FROM + USE_S;
export const ASK = 'Bila patut Wisma Putra jelaskan nasib 72 rakyat Malaysia ini?'; // Fable pick; user OK needed (fallback: Bila patut 72 rakyat Malaysia ini dibawa pulang?)
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '164 diselamatkan: 72 rakyat Malaysia, 92 Indonesia.', src: 'PTI, BERNAMA, 27 NOV'},
    {text: 'Mereka akan dibantu pulang ke negara masing-masing.', src: 'PTI, 27 NOV'},
  ],
  head: 'KATA POLIS DELHI',
  unknown: ['Kenyataan Wisma Putra: belum ada di laman rasmi, setakat Sabtu 28 Nov, 1 pagi.', 'Sama ada mereka akan disiasat di India atau di Malaysia.'],
};
const SUM_S = Math.ceil(Math.max(minSOf(KNOWN, ASK) + 1.4, 10.8) * 10) / 10;
const DUR = Math.round((SUM_FROM + SUM_S + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const INK = '#F2F0E8';
const Count: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, 2.6, DIVE_FROM);
  if (k <= 0) return null;
  const p = proj(NOIDA[0], NOIDA[1]);
  return (
    <div style={{position: 'absolute', left: Math.max(60, p.x - 400), top: p.y + 70, opacity: k, transform: `translateY(${(1 - k) * 12}px)`, background: 'rgba(5,5,5,0.86)', padding: '8px 18px 12px', borderLeft: `5px solid ${AMBER}`}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1, letterSpacing: -3, color: AMBER}}>164</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.1, color: INK}}>warga asing diselamatkan</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: '#A9A8A2', marginTop: 4}}>72 MALAYSIA, 92 INDONESIA</div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#9A988F', marginTop: 4}}>KATA POLIS DELHI (PTI, BERNAMA)</div>
    </div>
  );
};
const Link: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, 1.2, DIVE_FROM - 0.2);
  if (k <= 0) return null;
  const a = proj(KL[0], KL[1]);
  const b = proj(NOIDA[0], NOIDA[1]);
  const d = prog(t, 1.2, 2.6, ARRIVE);
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * d} y2={a.y + (b.y - a.y) * d} stroke={AMBER} strokeWidth={4} strokeDasharray="12 10" strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: mx + 18, top: my - 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#CFCDC5', background: 'rgba(5,5,5,0.78)', padding: '2px 8px', opacity: d}}>LALUAN ILUSTRASI</div>
    </div>
  );
};
const Over: React.FC<OverlayProps> = (p) => (
  <>
    <Link {...p} />
    <Count {...p} />
  </>
);
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 2, DIVE_FROM + 3.5, ARRIVE)}} />;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, DUR + 1, 0.5, 0.01);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: scrim}} />
      <Offer T={t - HERO_FROM} />
      <Tip T={t - TIP_FROM} />
      <Useful T={t - USE_FROM} />
    </>
  );
};

export const india72: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 241},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'A',
    kicker: 'POLIS DELHI, KHAMIS 26 NOV',
    big: [{w: '72', s: 'a'}, {w: 'RAKYAT MALAYSIA DISELAMATKAN DI INDIA'}],
    bigSize: 112,
    sub: 'Dijanjikan kerja gaji lumayan.',
    hero: {kind: 'map', pose: OPEN, marks: [{lat: NOIDA[0], lon: NOIDA[1], label: 'Noida', sub: 'INDIA', side: 'right'}]},
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'TERKINI',
  headSize: 58,
  head: [[{w: '72 rakyat Malaysia', s: 'a'}], [{w: 'diselamatkan di India,', s: 'b'}], [{w: 'dijanjikan gaji lumayan.', s: 'b'}]],
  brief: 'Polis Delhi umumkan serbuan call centre di Noida pada Khamis, 26 Nov.',
  pill: 'Bernama',
  sources: ['sinarharian.com.my, kosmo.com.my, freemalaysiatoday.com (27 Nov)', 'deccanchronicle.com (PTI, 27 Nov)', 'etvbharat.com (27 Nov)'],
  barcode: ['PAKSI\\RADAR', '28.11.2026', 'NOIDA'],
  patches: [WORLD, ...PATCHES],
  hl: {},
  mission: {tone: 'calm', target: NOIDA, land: LAND, area: 'KAWASAN ANGGARAN', place: 'SEKTOR 136, NOIDA', region: 'UTTAR PRADESH, INDIA. KAWASAN ANGGARAN', time: 'DIUMUMKAN POLIS DELHI, KHAMIS 26 NOV', hud: [DIVE_FROM + 0.3, LAND + 0.6], plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED, alt: LANDED.alt * 0.96},
    {t: DUR, ...LANDED, alt: LANDED.alt * 1.1},
  ],
  seals: [
    {place: 'India', from: 0.15, to: 2.75, style: 'fill', lat: 23.5, lon: 79.5, size: 220},
    {place: 'Malaysia', from: 0.15, to: 2.75, style: 'fill', lat: 4.4, lon: 102.2, size: 220},
  ],
  badges: [],
  pins: [
    {lat: NOIDA[0], lon: NOIDA[1], from: 2.6, to: DIVE_FROM, label: 'Noida', sub: 'BERSEMPADAN DENGAN DELHI', side: 'right'},
    {lat: KL[0], lon: KL[1], from: 2.6, to: DIVE_FROM, label: 'Kuala Lumpur', side: 'left', tone: 'ink'},
  ],
  locator: {
    ladder: [
      {name: 'INDIA', at: DIVE_FROM + 0.8},
      {name: 'UTTAR PRADESH', at: DIVE_FROM + 2.4},
      {name: 'NOIDA', at: DIVE_FROM + 3.8},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  underlay: TopShade,
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_FROM + SUM_S}],
    ask: ASK,
    credit: S.sources,
  },
  cues: [
    {at: 2.6, sfx: 'ping', vol: 0.3},
    {at: 3.0, sfx: 'blip', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.24},
    {at: HERO_FROM + 0.2, sfx: 'type', vol: 0.3},
    ...HERO_ROWS.map((r) => ({at: HERO_FROM + r, sfx: 'tick', vol: 0.18})),
    {at: TIP_FROM, sfx: 'cut', vol: 0.24},
    {at: TIP_FROM + TIP_AT, sfx: 'tick', vol: 0.18},
    {at: USE_FROM, sfx: 'cut', vol: 0.24},
    ...USE_AT.map((r) => ({at: USE_FROM + r, sfx: 'tick', vol: 0.16})),
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarIndia72 = makeRadar(india72);
