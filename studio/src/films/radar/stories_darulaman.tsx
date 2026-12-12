// RADAR, 16 Nov 2026: a man, 45, rode a scooter into the compound of Wisma Darul Aman, Alor Setar (the Kedah Menteri Besar's and
// State Secretary's offices, per kedah.gov.my) without stopping at the guard post for a check, Sunday 15 Nov about 8.10 am. A security
// assistant and a colleague chased and stopped him to ask his purpose; a few minutes later (Sinar) he pulled a knife of about 15 cm
// and pointed it at both, there was a brief struggle, he tried to flee and was held before police came. Urine screening positive for
// drugs; no criminal record; investigated under section 6(1) of the Corrosive and Explosive Substances and Offensive Weapons Act 1958;
// not charged. Source: one written statement by Kota Setar district police chief ACP Syed Basri Syed Ali (15 Nov), carried by
// Bernama, Sinar Harian, Utusan, Malay Mail, RTM, TV3. RTM: "tanpa berhenti di hadapan pos pengawal keselamatan untuk pemeriksaan".
// No source puts the knife at the door: he was already inside. No Kedah government statement found as of 16 Nov.
// DATE: the event was SUNDAY 15 Nov (Bernama and Sinar timestamps), not 16 Nov.
// Facts: research/radar_darulaman_facts.md. Saved pages, satellite crops and the viral-video frames Sinar ran: research/darulaman_src/.
// Flag-safe: the drug result appears once, in police words, no substance names, no drug word in hashtags, no knife model.
// Open: whole Kedah with the orbit seal, one calm dive to the building (mission calm, place name instead of coordinates); the
// target box becomes the 3D frame. Hero: ink-line 3D take that rises out of the real Esri z18 frame of the entrance (darulaman/Pintu3D).
// Real artifact after the 3D: a frame of the viral video Sinar ran ("Tangkap layar video tular"): police and guards walk him out past
// the guard post. Every face blurred by PAKSI (Sinar had blurred only his). The video itself was not found.
// Summary: known, with the state's silence on screen as the question's premise. Cover C (HD satellite frame + pin). Kit: tactical.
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
import {ACT, CANVAS_H, CANVAS_TOP, HERO_S, Pintu} from './darulaman/Pintu3D';
import DIVE from './darulaman/dive.json';

type LL = [number, number];
const WISMA: LL = [6.1460922, 100.3728383]; // OSM / Nominatim: Wisma Darul Aman, type government
const OPEN = stateView('Kedah');
const LANDED = {lat: WISMA[0] - 0.0015, lon: WISMA[1], alt: 8, tilt: 0, head: 0}; // pin above centre, clear of the landing title

// Length: RADAR max 30 s with the 0.3 s cover; every beat cut to its reading time (words / 3 + 0.6).
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Kedah view (calm intro)
const LAND = DIVE_FROM + 3.65; // 970 km to 8 km is 121x: 0.75 · ln = 3.6 s
const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then
// the only real footage: a frame of the viral video Sinar ran (every face blurred), after the 3D and before the board
const TULAR_FROM = HERO_FROM + HERO_S;
const TULAR_S = 3.6; // kicker + 10-word line: 10 / 3 + 0.25 s fade
const SUM_FROM = TULAR_FROM + TULAR_S;
// the three lines over the 3D (hero seconds), each 9 words
const L2 = 3.65;
const L3 = 7.2;

const ASK = 'Bila patut kerajaan Kedah jelaskan kawalan di Wisma Darul Aman?'; // draft, the user picks before the final render
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Ujian saringan air kencing positif dadah. Tiada rekod jenayah.', src: 'KETUA POLIS DAERAH KOTA SETAR, 15 NOV'}],
  unknown: ['Kenapa dia masuk ke situ.', 'Kerajaan Kedah belum beri kenyataan, setakat 16 Nov.'], // the question's premise, on screen
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

/** The lines over the 3D: what police said, in order (y 412 to 560, above the canvas). */
const Lines: React.FC<{t: number}> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0.05, HERO_S);
  const lines: [number, number, React.ReactNode][] = [
    [
      0.1,
      L2,
      <>
        Dia masuk naik skuter <span style={{color: AMBER}}>tanpa berhenti</span> di pos pengawal.
      </>,
    ],
    [
      L2,
      L3,
      <>
        Pengawal kejar untuk tanya tujuan, lalu dia <span style={{color: AMBER}}>acu pisau.</span>
      </>,
    ],
    [
      L3,
      HERO_S,
      <>
        Dia cuba lari, tapi <span style={{color: AMBER}}>ditahan</span> pengawal dan rakan sekerja.
      </>,
    ],
  ];
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>KATA POLIS</div>
      {lines.map(([a, b, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.25);
        return v > 0 ? (
          <div key={i} style={{position: 'absolute', left: X0, top: 452, width: 780, ...said, ...rise(v)}}>
            {node}
          </div>
        ) : null;
      })}
    </>
  );
};

const TULAR_W = 1080;
const TULAR_IMG_H = Math.round((TULAR_W * 670) / 1000); // the frame is 1000 x 670
const TULAR_TOP = 592; // under the line
const TULAR_H = 520; // window down to y 1112, clear of the text block (y 1140): the road at the top of the frame is cropped
const TULAR_SHIFT = -Math.round((TULAR_IMG_H - TULAR_H) * 0.85); // keeps the hut, the gate and the people
/** The viral-video frame (police and guards walk him out past the guard post), full width, a slow push-in. */
const Tular: React.FC<{t: number}> = ({t}) => {
  const s = t - TULAR_FROM;
  const k = life(s, 0, TULAR_S, 0.3, 0.3);
  if (k <= 0) return null;
  const push = 1 + 0.035 * prog(s, 0, TULAR_S);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick}}>VIDEO TULAR</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 800, ...said, ...rise(life(s, 0.05, TULAR_S, 0.35, 0.25))}}>
        Dalam video tular, dia dibawa keluar oleh <span style={{color: AMBER}}>polis dan pengawal.</span>
      </div>
      <div style={{position: 'absolute', left: 0, top: TULAR_TOP, width: TULAR_W, height: TULAR_H, overflow: 'hidden'}}>
        <Img src={staticFile('radar/darulaman/tular_blur.jpg')} style={{width: TULAR_W, height: TULAR_IMG_H, display: 'block', marginTop: TULAR_SHIFT, transform: `scale(${push})`, transformOrigin: '56% 72%'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: TULAR_TOP + TULAR_H - 56, padding: '4px 10px', background: 'rgba(5,5,5,0.8)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>
        TANGKAP LAYAR VIDEO TULAR, VIA SINAR HARIAN
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  return (
    <>
      {/* one scrim across the hero and the video frame, so the map does not flash under them */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: life(T, 0, HERO_S + TULAR_S, 0.4, 0.35)}} />
      {k > 0 ? <Pintu T={Math.max(0, T)} k={k} /> : null}
      <Lines t={t} />
      <Tular t={t} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30); // the map keeps turning slowly under the 3D
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [40, CANVAS_TOP + 210, 1040, CANVAS_TOP + CANVAS_H - 40]; // the 3D's visible frame, under the lines

export const darulaman: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 159},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'C',
    kicker: 'POLIS: DITAHAN PENGAWAL, AHAD 15 NOV',
    big: [{w: 'LELAKI ACU PISAU DI', s: 'b'}, {w: 'WISMA DARUL AMAN', s: 'a'}],
    bigSize: 104,
    sub: 'Di sini ada pejabat Menteri Besar dan Setiausaha Kerajaan Negeri.',
    hero: {kind: 'image', src: 'radar/darulaman/cover_sat.jpg', w: 1080, top: 0}, // Esri z18, 2x; pin = the OSM building point
  },
  dur: DUR,
  date: '16//NOV//2026',
  tag: 'AHAD 15 NOV, KIRA-KIRA 8.10 PAGI',
  headSize: 52,
  head: [
    [{w: 'Lelaki 45 tahun', s: 'b'}, {w: 'acu pisau', s: 'a'}, {w: 'kepada', s: 'b'}],
    [{w: 'pengawal di Wisma Darul Aman.', s: 'b'}],
  ],
  brief: 'Polis siasat dia bawah seksyen 6(1) Akta senjata berbahaya. Dia belum didakwa.',
  pill: 'POLIS',
  sources: ['bernama.com (15 Nov, 8.41 mlm)', 'sinarharian.com.my (15 Nov, 8.02 mlm)', 'berita.rtm.gov.my (15 Nov, 8.46 mlm)', 'utusan.com.my (16 Nov, 11.33 pg)', 'kedah.gov.my'],
  barcode: ['PAKSI\\RADAR', '16.11.2026', 'ALOR SETAR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: WISMA, land: LAND, area: 'ALOR SETAR', place: 'WISMA DARUL AMAN', region: 'ALOR SETAR, KEDAH', time: 'AHAD 15 NOV, 8.10 PAGI', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Kedah', from: 0.15, to: 2.75, style: 'orbit', tag: 'KES PISAU, 15 NOV'}],
  badges: [],
  pins: [{lat: WISMA[0], lon: WISMA[1], from: LAND - 0.3, to: HERO_FROM - 0.45, label: 'Wisma Darul Aman', sub: 'PEJABAT MENTERI BESAR KEDAH', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'KEDAH', at: 0.3},
      {name: 'KOTA SETAR', at: DIVE_FROM + 1.4},
      {name: 'ALOR SETAR', at: DIVE_FROM + 2.6},
    ],
    anchors: [],
    box: {at: WISMA, km: 0.16, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KETUA POLIS DAERAH KOTA SETAR VIA BERNAMA, SINAR HARIAN, RTM DAN UTUSAN. FOTO: TANGKAP LAYAR VIDEO TULAR, VIA SINAR HARIAN. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + ACT.aim[0], sfx: 'tick', vol: 0.22},
    {at: HERO_FROM + ACT.stamp, sfx: 'impact', vol: 0.26},
    {at: TULAR_FROM, sfx: 'cut', vol: 0.26},
  ],
};

export const RadarDarulAman = makeRadar(darulaman);
