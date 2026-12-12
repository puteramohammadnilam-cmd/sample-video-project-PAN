// RADAR Cop Imigresen, 30 s length-cap test (7 Nov 2026). A COPY of stories_copimigresen.tsx (posted 6 Nov, 53.6 s); the posted
// story and its output stay as they are. Cuts the user approved 7 Nov: the RM15,000 profit scene and our stamps-a-month estimate,
// "umur 40 hingga 45" and "Pelanggan khususnya warga Thailand", the price step (the headline carries RM70 hingga RM100), the
// "3 ditahan" summary row (the known board needs one row: kept as "Cop disyaki palsu dirampas.") and the unknown "Rangkaian lain
// yang terlibat". Those alone ran 36.4 s, so (user: no preference, recommended option) the seized-items list goes too, the intro
// tightens (zoom 2.4 s, dive 2.5 s, seal 2.6 s) and the DG labels read "Imigresen". Facts: research/radar_copimigresen_facts.md.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './copimigresen/dive.json';

type LL = [number, number];
const KAJANG: LL = [2.9927, 101.7909]; // town centres: the statement names areas, not premises
const PANDAN: LL = [3.1268, 101.7499];
const TARGET: LL = [3.06, 101.77];
const BSI: LL = [1.4626, 103.7636]; // Bangunan Sultan Iskandar, Johor Bahru; 277 km from Kajang in a straight line
const SEL = stateView('Selangor');
const LANDED = {lat: 3.045, lon: TARGET[1], alt: 115, tilt: 0, head: 0}; // both raid areas between the date and the mission title: Pandan Perdana ~y 400, Kajang ~y 860
const ZOOM: [number, number] = [1.8, 4.2]; // whole Malaysia to the whole of Selangor (posted: 2.8 to 5.8)
const SEAL: [number, number] = [ZOOM[1] + 0.1, ZOOM[1] + 2.7];
const DIVE_FROM = SEAL[1] + 0.1;
const LAND = DIVE_FROM + 2.5; // 842 km to 115 km is 7x: diveRule wants 1.5 s; slow-camera floor 2.4 s (2.4 trips it on float error)
const PEN_AT = ZOOM[0] + 0.6 * (ZOOM[1] - ZOOM[0]); // same point of the zoom as the posted 4.6 s (alt ~1,660 km)

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const HOW_AT = LAND + 2.3; // mission rule: y 900 to 1060 stays free until land + 2.3
const HOW_S = 6.6; // 18 words
const WHO_AT = HOW_AT + HOW_S;
const WHO_S = 4.3; // 11 words
const SUM_FROM = WHO_AT + WHO_S;

const ASK = 'Siapa patut semak cop pasport pekerja asing?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Cop disyaki palsu dirampas.', src: 'IMIGRESEN, 6 NOV'}],
  unknown: ['Berapa pasport sudah dicop'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);
const [STATE_PATCH, ...DEEP] = PATCHES;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const RED = '#C8102E';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const KICK_Y = 456;
const BODY_Y = 500;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

// ---------- the illustrated passport page and the fake stamp (never a copy of the real stamp: a generic dashed oval) ----------
const PAGE_W = W0;
const PAGE_H = 300;
const Page: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <div style={{position: 'relative', width: PAGE_W, height: PAGE_H, background: '#E8E2D2', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
    <svg width={PAGE_W} height={PAGE_H} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 26}, (_, i) => (
        <path key={i} d={`M0 ${20 + i * 11} Q ${PAGE_W / 4} ${10 + i * 11} ${PAGE_W / 2} ${20 + i * 11} T ${PAGE_W} ${20 + i * 11}`} fill="none" stroke="#C9C0AA" strokeWidth={1} />
      ))}
    </svg>
    <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: '#6E6757'}}>PASPORT, ILUSTRASI</div>
    {children}
  </div>
);
const Stamp: React.FC<{x: number; y: number; k: number; w?: number; rot?: number}> = ({x, y, k, w = 230, rot = -8}) => {
  if (k <= 0) return null;
  const h = w * 0.56;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, k * 1.5), transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * k})`}}>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
        <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - 3} ry={h / 2 - 3} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="10 5" opacity={0.85} />
        <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - 12} ry={h / 2 - 12} fill="none" stroke={RED} strokeWidth={2} opacity={0.7} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: w * 0.12, letterSpacing: 2, color: RED, opacity: 0.9}}>COP PALSU</div>
    </div>
  );
};

// ---------- 1. how it worked ----------
const STEPS: [string, number][] = [
  ['Pelanggan hantar pasport, tak perlu bersemuka.', 0.6],
  ['Cop palsu, tiru cop pintu masuk BSI, diturunkan.', 3.2],
];
const HowScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HOW_AT, WHO_AT);
  if (k <= 0) return null;
  const s = t - HOW_AT;
  const slam = prog(s, STEPS[1][1] + 0.2, STEPS[1][1] + 0.45, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KATA IMIGRESEN, 6 NOV</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, ...rise(prog(s, 0.2, 0.7, ARRIVE), 30)}}>
        <Page>
          <Stamp x={PAGE_W * 0.62} y={PAGE_H * 0.55} k={slam} />
        </Page>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + PAGE_H + 26, width: W0}}>
        {STEPS.map(([line, at], i) => (
          <div key={line} style={{display: 'flex', gap: 16, alignItems: 'baseline', marginBottom: 12, ...rise(prog(s, at, at + 0.4, ARRIVE), 10)}}>
            <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: AMBER, width: 30, flexShrink: 0}}>{i + 1}</span>
            <span style={{...said(36)}}>{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- 2. who was held ----------
const WhoScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHO_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - WHO_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>DITAHAN 3 NOV, 11 PAGI</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(40), ...rise(prog(s, 0.4, 0.8, ARRIVE), 10)}}>1 lelaki tempatan, 2 wanita Thailand.</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, HOW_AT, SUM_FROM)} />
    <HowScene t={t} />
    <WhoScene t={t} />
  </>
);
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={ZOOM[0]} chipAt={[5.6, 99.0]} />; // the BSI line owns Johor

const selLit = (t: number) => 0.4 * prog(t, SEAL[1] - 0.4, SEAL[1] + 0.4, ARRIVE) * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));

export const copimigresen30: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'tactical', seed: 119},
  label: {series: 'RADAR', topic: 'Imigresen'},
  coverCard: {
    layout: 'C',
    kicker: 'IMIGRESEN: SINDIKET DI WHATSAPP',
    big: [{w: 'COP PALSU', s: 'a'}],
    sub: 'RM70 hingga RM100 satu cop. 3 ditahan di Kajang dan Pandan Perdana.',
    hero: {kind: 'map', pose: SEL, hl: {'states/selangor_mask.png': 0.6, pen_show: 1, sel_show: 1}, marks: [{lat: KAJANG[0], lon: KAJANG[1], label: 'Kajang', side: 'right'}, {lat: PANDAN[0], lon: PANDAN[1], label: 'Pandan Perdana', side: 'left'}]},
  },
  dur: DUR,
  date: '06//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Cop Imigresen palsu dijual', s: 'b'}],
    [{w: 'di WhatsApp, RM70 hingga RM100.', s: 'a'}],
    [{w: '3 ditahan, 2 warga Thailand.', s: 'b'}],
  ],
  brief: 'Sasaran warga asing tanpa pas sah atau tinggal lebih masa, kata Imigresen.',
  pill: 'SINAR HARIAN',
  sources: ['sinarharian.com.my (6 Nov), kenyataan Ketua Pengarah Imigresen', 'kosmo.com.my (6 Nov)'],
  barcode: ['PAKSI\\RADAR', '06.11.2026', 'SELANGOR'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105.0, 7.2], show: 'pen_show'}, {...STATE_PATCH, show: 'sel_show'}, ...DEEP],
  relief: diveRelief(DIVE as DiveSpec),
  hl: {
    ...maskHl(PATCHES, selLit),
    pen_show: (t) => prog(t, PEN_AT, PEN_AT + 0.2, ARRIVE), // Esri z9 Peninsula: in once its box covers the frame, before seasia.jpg gets too soft
    sel_show: (t) => prog(t, SEAL[0], SEAL[0] + 0.5, ARRIVE), // the dive's tone-matched parent, crossfaded in on the still Selangor view
  },
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'KAJANG DAN PANDAN PERDANA', place: 'KAJANG, PANDAN PERDANA', region: 'SELANGOR, KL', time: 'SERBUAN SELASA, 11 PAGI'},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: ZOOM[0], ...MY_VIEW},
    {t: ZOOM[1], ...SEL},
    {t: DIVE_FROM, ...SEL},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HOW_AT, ...LANDED},
    {t: DUR, ...LANDED, alt: LANDED.alt * 0.85},
  ],
  seals: [{place: 'Selangor', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'SINDIKET COP IMIGRESEN PALSU'}],
  badges: [],
  pins: [
    {lat: KAJANG[0], lon: KAJANG[1], from: LAND - 0.2, to: HOW_AT + 0.2, label: 'Kajang', sub: 'KAWASAN SERBUAN', side: 'right'},
    {lat: PANDAN[0], lon: PANDAN[1], from: LAND, to: HOW_AT + 0.2, label: 'Pandan Perdana', sub: 'KAWASAN SERBUAN', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'MALAYSIA', at: 0.3},
      {name: 'SELANGOR', at: ZOOM[0] + 1.0},
      {name: 'KAJANG', at: DIVE_FROM + 1.6},
    ],
    // BSI is south of the dive, and only anchors that leave the top become edge chips: show the measured line on the whole-Malaysia view
    anchors: [{name: 'BSI, JOHOR BAHRU', at: BSI, from: 1.0, to: ZOOM[0] + 1.8, dist: '277 KM\nDARI KAJANG', origin: {at: KAJANG, from: 1.6}}],
    box: {at: TARGET, km: 20, from: ZOOM[0] + 0.2, to: LAND + 0.4},
    until: HOW_AT,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KETUA PENGARAH IMIGRESEN, DILAPOR SINAR HARIAN DAN KOSMO 6 NOV. PASPORT DAN COP: ILUSTRASI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: ZOOM[0] + 0.1, sfx: 'whoosh', vol: 0.35},
    {at: SEAL[0] + 0.2, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...STEPS.map(([, at]) => ({at: HOW_AT + at, sfx: 'tick', vol: 0.3})),
    {at: HOW_AT + STEPS[1][1] + 0.3, sfx: 'impact', vol: 0.45},
    {at: WHO_AT + 0.4, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarCopImigresen30 = makeRadar(copimigresen30);
