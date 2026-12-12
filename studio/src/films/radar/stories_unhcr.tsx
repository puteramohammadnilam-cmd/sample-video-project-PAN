// RADAR, 3 Nov 2026: Cabinet told UNHCR to stop registering refugees in July; in the Dewan Rakyat today Radzi cited a card dated 29 Okt, an MKN reply
// says UNHCR is still processing a backlog, and the deputy foreign minister says monitoring may not be strict enough. Facts: research/radar_unhcr_facts.md.
// Malaysia-first: the gap is the government's own system (about 147 since January) against 219,472 in UNHCR's records. The card image is Radzi's claim, unseen by us.
// Whole-KL opening, one dive to UNHCR's office at Jalan Bukit Petaling, tone calm (no crosshair on a UN office), then the hero: a claims board, Cabinet's order stamped HENTI DAFTAR against
// what is said now, with UNHCR's own live page between them. Summary: scale, to true scale. Hero device: claims board (none in the last 5). Cover A. Hero SFX: stamp.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {Stamp} from './fxBold';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './unhcr/dive.json';

type LL = [number, number];
const UNHCR: LL = [3.1304399, 101.6992575]; // OSM, 570 Jalan Bukit Petaling
const PARLIMEN: LL = [3.1500537, 101.6790942]; // OSM
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: UNHCR[0], lon: UNHCR[1], alt: 6.5, tilt: 30, head: 0};
const DIVE_FROM = 3.0;
const LAND = DIVE_FROM + 2.4; // diveRule: 21x needs 2.3 s
const ORDER_AT = LAND + 1.2;
const ORDER_S = 6.8;
const PAGE_AT = ORDER_AT + ORDER_S;
const PAGE_S = 5.2;
const REPLY_AT = PAGE_AT + PAGE_S;
const REPLY_S = 4.4;
const SUM_FROM = REPLY_AT + REPLY_S;

const ASK = 'Bila patut sistem kerajaan ganti pendaftaran UNHCR?';
const GAP: SummaryBeat = {
  kind: 'scale',
  from: 0,
  to: 0,
  rows: [
    {value: 147, big: 'Kira-kira 147 orang', text: 'Sistem kerajaan (DPP), kata Timbalan Menteri', hot: true},
    {value: 219472, big: '219,472 orang', text: 'Rekod UNHCR setakat April. Zahid kata mungkin tak tunjuk angka sebenar.'},
  ],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(GAP, ASK), 6.4) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, marginTop: 8});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- the order, then what is claimed now ----------
const STAMP_AT = ORDER_AT + 1.0;
const CLAIM_AT = ORDER_AT + 3.9;
const Order: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ORDER_AT, PAGE_AT);
  if (k <= 0) return null;
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', left: 112, top: 500, width: 818, opacity: k}}>
        <div style={kick}>23 JUL, KATA TIMBALAN MENTERI LUAR</div>
        <div style={said(58)}>Arahan Kabinet kepada UNHCR, buat masa ini:</div>
        <div style={{...said(34), marginTop: 146, opacity: prog(t, ORDER_AT + 1.6, ORDER_AT + 2.0, ARRIVE)}}>Sebab program daftar kerajaan disusun semula.</div>
      </div>
      <Stamp text="HENTI DAFTAR" k={prog(t, STAMP_AT, STAMP_AT + 0.4, STAMP) * (1 - prog(t, PAGE_AT - 0.3, PAGE_AT, LEAVE))} size={62} rot={-2} style={{left: 345, top: 742}} />
      <div style={{position: 'absolute', left: 112, top: 880, width: 818, opacity: k, transform: `translateY(${(1 - prog(t, CLAIM_AT, CLAIM_AT + 0.35, ARRIVE)) * 14}px)`}}>
        <div style={{opacity: prog(t, CLAIM_AT, CLAIM_AT + 0.35, ARRIVE)}}>
          <div style={kick}>3 NOV, DAKWAAN RADZI JIDIN, MP PUTRAJAYA</div>
          <div style={said(46)}>Gambar di media sosial: kad pendaftaran UNHCR bertarikh 29 Okt.</div>
        </div>
      </div>
    </>
  );
};

// ---------- UNHCR's own page, today ----------
const SHOT_W = 818;
const SHOT_S = SHOT_W / 1050;
const MARKS = [
  {x: 102, y: 205, w: 498, h: 52, at: 1.0},
  {x: 102, y: 272, w: 163, h: 48, at: 1.35},
];
const Page: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PAGE_AT, REPLY_AT);
  if (k <= 0) return null;
  const line = prog(t, PAGE_AT + 1.9, PAGE_AT + 2.3, ARRIVE);
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', left: 112, top: 490, width: 818, opacity: k}}>
        <div style={kick}>LAMAN UNHCR MALAYSIA, DILIHAT 3 NOV</div>
        <div style={{position: 'relative', marginTop: 10, width: SHOT_W, height: 560 * SHOT_S, overflow: 'hidden', background: '#fff'}}>
          <Img src={staticFile('radar/unhcr/un_portal.png')} style={{width: SHOT_W, display: 'block'}} />
          {MARKS.map((m) => (
            <div key={m.at} style={{position: 'absolute', left: (m.x - 6) * SHOT_S, top: (m.y - 2) * SHOT_S, width: (m.w + 12) * SHOT_S * prog(t, PAGE_AT + m.at, PAGE_AT + m.at + 0.3, ARRIVE), height: (m.h + 4) * SHOT_S, background: AMBER, mixBlendMode: 'multiply', opacity: 0.85}} />
          ))}
        </div>
        <div style={{...said(36), marginTop: 14, opacity: line}}>Masih tulis boleh mohon daftar. Notis terakhir 22 Mei. Kenyataan UNHCR belum kami jumpa.</div>
      </div>
    </>
  );
};

// ---------- the government's answer, last and in amber ----------
const QUOTE_AT = REPLY_AT + 1.5;
const Reply: React.FC<{t: number}> = ({t}) => {
  const k = life(t, REPLY_AT, SUM_FROM);
  if (k <= 0) return null;
  const q = prog(t, QUOTE_AT, QUOTE_AT + 0.35, ARRIVE);
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', left: 112, top: 500, width: 818, opacity: k}}>
        <div style={kick}>JAWAPAN MAJLIS KESELAMATAN NEGARA, DIPETIK RADZI</div>
        <div style={said(56)}>Masih proses tunggakan.</div>
        <div style={{marginTop: 34, opacity: q, transform: `translateY(${(1 - q) * 14}px)`}}>
          <div style={kick}>LUKANISMAN AWANG SAUNI, TIMBALAN MENTERI LUAR</div>
          <div style={said(54, AMBER)}>{'“'}UNHCR ini tidak dapat terus kita tolak serta-merta.{'”'}</div>
        </div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Order t={t} />
    <Page t={t} />
    <Reply t={t} />
  </>
);

export const unhcr: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'WargaAsing'},
  coverCard: {
    layout: 'A',
    kicker: 'KABINET ARAH HENTI, JULAI',
    big: [{w: 'UNHCR', s: 'b'}, {w: 'MASIH PROSES', s: 'a'}],
    sub: 'MKN kata ini tunggakan. Sistem kerajaan baru kira-kira 147 orang.',
    hero: {kind: 'image', src: 'radar/unhcr/un_portal.png', w: 900, top: 520},
  },
  dur: DUR,
  date: '03//NOV//2026',
  tag: 'TERKINI',
  headSize: 56,
  head: [
    [{w: 'Kabinet arah henti daftar pelarian,', s: 'b'}],
    [{w: 'UNHCR masih proses tunggakan,', s: 'a'}],
    [{w: 'kata jawapan MKN', s: 'b'}],
  ],
  brief: 'Timbalan Menteri akui pemantauan mungkin belum cukup ketat. Sistem kerajaan baru kira-kira 147 orang.',
  pill: 'FMT',
  sources: ['freemalaysiatoday.com (3 Nov)', 'thestar.com.my (23 Jul)', 'thesun.my (Julai)', 'help.unhcr.org/malaysia (3 Nov)'],
  barcode: ['PAKSI\\RADAR', '03.11.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: UNHCR, land: LAND, place: 'PEJABAT UNHCR', region: 'KUALA LUMPUR', time: 'DIBANGKITKAN DI DEWAN RAKYAT, 3 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ORDER_AT, ...LANDED},
    ...orbit(LANDED, ORDER_AT, DUR, 40),
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'seal', lat: 3.24, lon: 101.53, size: 170}],
  badges: [],
  pins: [
    {lat: PARLIMEN[0], lon: PARLIMEN[1], from: 1.0, to: DIVE_FROM, label: 'Parlimen', sub: 'DEWAN RAKYAT, 3 NOV', side: 'left', tone: 'ink'},
    {lat: UNHCR[0], lon: UNHCR[1], from: 1.0, to: DIVE_FROM, label: 'Pejabat UNHCR', sub: 'BUKIT PETALING', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.4},
      {name: 'BUKIT PETALING', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: ORDER_AT,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...GAP, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT, THE STAR, THE SUN, LAMAN UNHCR MALAYSIA. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 1.0, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: STAMP_AT + 0.05, sfx: 'stamp', vol: 0.5},
    {at: CLAIM_AT, sfx: 'splitflap', vol: 0.26},
    {at: PAGE_AT + 0.05, sfx: 'scan', vol: 0.26},
    {at: REPLY_AT + 0.05, sfx: 'notif', vol: 0.28},
    {at: QUOTE_AT, sfx: 'splitflap', vol: 0.26},
  ],
};

export const RadarUnhcr = makeRadar(unhcr);
