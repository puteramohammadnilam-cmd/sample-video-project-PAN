// RADAR, 2 Nov 2026: 130 Malaysians held in Rawalpindi over a call-centre scam allegedly aimed at Malaysians. Facts:
// research/radar_pakistan130_facts.md (Saifuddin via Bernama and Sinar 2 Nov; IGP via Bernama 31 Okt; FIR via ProPakistani 28 Okt;
// Penang police via The Star 2 Nov). The opening frame holds both places: 130 Malaysians held over there, 132 foreigners held here.
// One dive to Bahria Town Phase 8 (KASA Tower itself is not on any map, so the area only, tone 'calm': no lock-on on a building).
// Hero device: phone screens, new family: the alleged call in three stages, all labelled DAKWAAN and ILUSTRASI, then the viewer's own dial pad for 997.
// Cover A (the post before was C). Hero SFX: vibrate. textures: tools/world_dive.py, same levels as state_tex.py dive, no mask.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, decode} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './pakistan130/dive.json';

type LL = [number, number];
const BAHRIA: LL = [33.5025, 73.066]; // Phase 8, south of the river; v2: north of a seam in the Esri mosaic (lat 33.487), which now stays under the text block
const PENANG: LL = [5.4, 100.3];

const OPEN = {lat: 21, lon: 90, alt: 18000, tilt: 32, head: 0}; // Rawalpindi and Penang both clear of the text block and the tag
const LANDED = {lat: BAHRIA[0], lon: BAHRIA[1], alt: 10, tilt: 28, head: 0};
const DIVE_FROM = 6.6; // both counts read on the still globe (12 words); v2: the Penang chip says it is a separate case (no source links the two)
const LAND = DIVE_FROM + 5.7; // diveRule: 1,800x needs 0.75 · ln 1800 = 5.62 s
const ART: [number, number] = [LAND + 0.2, LAND + 3.3];
const HERO_FROM = ART[1];
const STEPS = [2.7, 3.5, 2.5, 3.0]; // bank, police, money, 997 (3 words/s)
const at = (i: number) => HERO_FROM + STEPS.slice(0, i).reduce((a, b) => a + b, 0);
const HERO_TO = at(4);

const ASK = 'Di mana patut 130 orang ini dibicarakan?';
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '130 ditahan di Rawalpindi', src: 'Ketua Polis Negara'}, // v2: the visa line sat under DISAHKAN while ProPakistani differs; it stays in the caption
    {text: 'Bukit Aman diarah berbincang dengan Pakistan', src: 'Menteri Dalam Negeri'},
  ],
  unknown: ['Jumlah mangsa dan kerugian', 'Sama ada mereka didakwa, dan di mana'],
};
const SUM_TO = HERO_TO + Math.ceil(Math.max(minSOf(KNOWN, ASK), 8.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- the two counts in one frame, then the real report over the landing ----------
const Count: React.FC<{x: number; y: number; k: number; big: string; line: string; note?: string}> = ({x, y, k, big, line, note}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: k, transform: `translateY(${(1 - k) * 12}px)`, background: 'rgba(5,5,5,0.86)', padding: '8px 18px 12px', borderLeft: `5px solid ${AMBER}`}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -3, color: AMBER}}>{big}</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.1, color: INK}}>{line}</div>
    {note ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL, marginTop: 4}}>{note}</div> : null}
  </div>
);
const Counts: React.FC<OverlayProps> = ({t, proj}) => {
  const a = proj(BAHRIA[0], BAHRIA[1]);
  const b = proj(PENANG[0], PENANG[1]);
  return (
    <>
      <Count x={a.x - 50} y={a.y + 66} k={life(t, 3.0, DIVE_FROM)} big="130" line="rakyat Malaysia ditahan" />
      <Count x={b.x - 430} y={b.y - 236} k={life(t, 3.7, DIVE_FROM)} big="132" line="warga asing ditahan" note="KES BERASINGAN DI MALAYSIA" />
    </>
  );
};
const MARKS = [[524, 145, 600, 192], [14, 208, 250, 255], [650, 336, 772, 383], [14, 398, 664, 445], [14, 462, 262, 509]]; // px in the 830 x 522 crop: 130 individuals, KASA Tower, Bahria Town Phase VIII, Rawalpindi
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 2, DIVE_FROM + 3.5, ARRIVE)}} />; // the desert ground is bright under the date stamp
const Report: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ART[0], ART[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 112, top: 436, width: 640, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
      <div style={{background: '#FFF', padding: '22px 26px 16px', boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'relative'}}>
          <Img src={staticFile('radar/pakistan130/propakistani_para.png')} style={{width: '100%', display: 'block'}} />
          {MARKS.map(([x0, y0, x1, y1]) => (
            <div key={`${x0}${y0}`} style={{position: 'absolute', left: `${(x0 / 830) * 100}%`, top: `${(y0 / 522) * 100}%`, width: `${((x1 - x0) / 830) * 100}%`, height: `${((y1 - y0) / 522) * 100}%`, background: AMBER, mixBlendMode: 'multiply'}} />
          ))}
        </div>
      </div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: INK, background: 'rgba(5,5,5,0.86)', padding: '6px 12px'}}>PROPAKISTANI, 28 OKT. BANGUNAN TIDAK DITANDA</div>
    </div>
  );
};

// ---------- the alleged call, one phone ----------
const Bubble: React.FC<{text: string; top: number; k: number; frame: number}> = ({text, top, k, frame}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 16, right: 16, top, minHeight: 92, background: INK, color: '#0A0A09', borderRadius: 18, padding: '12px 14px', boxSizing: 'border-box', fontFamily: SANS, fontWeight: 700, fontSize: 25, lineHeight: 1.15, opacity: prog(k, 0, 0.15, ARRIVE)}}>{decode(text, k, frame, 7)}</div>
  ) : null;
const Who: React.FC<{name: string; sub: string; size?: number}> = ({name, sub, size = 34}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center'}}>
    <div style={{fontFamily: MONO, fontSize: 22, color: LBL}}>{sub}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, color: INK, marginTop: 4}}>{name}</div>
  </div>
);
type Scr = {u: number; frame: number};

const BankScreen: React.FC<Scr> = ({u, frame}) => {
  const ring = (u * 3) % 1;
  return (
    <>
      <Who name="PEGAWAI BANK" sub="PANGGILAN MASUK" />
      <svg width={316} height={150} style={{position: 'absolute', left: 0, top: 124}}>
        <circle cx={158} cy={70} r={46 + ring * 26} fill="none" stroke={AMBER} strokeWidth={2} opacity={1 - ring} />
        <circle cx={158} cy={70} r={46} fill="#232321" />
        <path d="M158 44 L184 60 L132 60 Z M136 64 h7 v22 h-7 Z M154.5 64 h7 v22 h-7 Z M173 64 h7 v22 h-7 Z M130 90 h56 v6 h-56 Z" fill={INK} />
      </svg>
      <Bubble text="Ada transaksi pelik dalam akaun anda." top={288} k={prog(u, 0.12, 0.5)} frame={frame} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 52, display: 'flex', justifyContent: 'center', gap: 70}}>
        {['#3A3A37', AMBER].map((c, i) => (
          <svg key={c} width={76} height={76}>
            <circle cx={38} cy={38} r={38} fill={c} />
            <path d="M24 30 C30 22 46 22 52 30 L47 38 L41 34 L35 34 L29 38 Z" fill={i ? '#0A0A09' : INK} transform={i ? `rotate(-135 38 34) translate(0 6)` : 'translate(0 6)'} />
          </svg>
        ))}
      </div>
    </>
  );
};

// a faceless officer on a video call in an office, as the FIR describes; the face is a mosaic on purpose
const MOSAIC = [[0.3, 0.34, 0.26, 0.3], [0.38, 0.26, 0.34, 0.24], [0.28, 0.36, 0.3, 0.33], [0.34, 0.27, 0.36, 0.25]];
const PoliceScreen: React.FC<Scr> = ({u, frame}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: '#242422'}} />
    <svg viewBox="0 0 316 576" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
      {[150, 196, 242].map((y) => (
        <g key={y}>
          <rect x={0} y={y} width={316} height={5} fill="#3A3A37" />
          {[14, 34, 56, 240, 262, 284].map((x, i) => (
            <rect key={x} x={x} y={y - 34 + (i % 2) * 5} width={15} height={34 - (i % 2) * 5} fill={i % 3 ? '#31312E' : '#3F3F3B'} />
          ))}
        </g>
      ))}
      <path d="M24 470 C28 372 84 342 158 340 C232 342 288 372 292 470 Z" fill="#1A2A3D" />
      <path d="M128 342 L158 378 L188 342 L176 336 L158 352 L140 336 Z" fill="#26394F" />
      <rect x={62} y={354} width={54} height={11} fill="#35506E" transform="rotate(-12 89 359)" />
      <rect x={200} y={354} width={54} height={11} fill="#35506E" transform="rotate(12 227 359)" />
      <rect x={186} y={394} width={46} height={10} fill={INK} opacity={0.75} />
      <rect x={134} y={306} width={48} height={40} fill="#3A2F27" />
      {MOSAIC.flatMap((row, y) => row.map((v, x) => <rect key={`${x}${y}`} x={110 + x * 24} y={232 + y * 22} width={24} height={22} fill={`rgb(${Math.round(v * 255)},${Math.round(v * 225)},${Math.round(v * 195)})`} />))}
      <path d="M100 222 C102 170 214 170 216 222 Z" fill="#1A2A3D" />
      <rect x={96} y={218} width={124} height={15} rx={4} fill="#0F1A28" />
      <circle cx={158} cy={198} r={10} fill={AMBER} />
    </svg>
    <Who name="POLIS PALSU" sub="PANGGILAN VIDEO" />
    <Bubble text="Anda terlibat pengubahan wang haram." top={416} k={prog(u, 0.1, 0.45)} frame={frame} />
  </>
);

const MoneyScreen: React.FC<Scr> = ({u}) => {
  const sent = u > 0.3;
  return (
    <>
      <Who name="E-WALLET" sub="PINDAH DUIT" />
      <div style={{position: 'absolute', left: 26, right: 26, top: 156, height: 110, borderRadius: 16, background: sent ? '#3A3A37' : AMBER, transform: `scale(${u > 0.24 && u < 0.34 ? 0.95 : 1})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: sent ? INK : '#0A0A09'}}>{sent ? 'DIHANTAR' : 'PINDAH'}</div>
      <svg width={316} height={90} style={{position: 'absolute', left: 0, top: 276, opacity: prog(u, 0.32, 0.46, ARRIVE)}}>
        <path d="M158 6 V70 M136 50 L158 74 L180 50" fill="none" stroke={LBL} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 26, right: 26, top: 372, height: 110, borderRadius: 16, border: `4px solid ${AMBER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER, opacity: prog(u, 0.42, 0.56, ARRIVE)}}>KRIPTO</div>
    </>
  );
};

// the advice is the viewer's own dial pad, so it can't read as another scam call
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
const DIAL = ['9', '9', '7'];
const HotlineScreen: React.FC<Scr> = ({u}) => {
  const typed = Math.min(3, Math.floor(prog(u, 0.05, 0.42) * 3 + 0.999));
  const press = typed > 0 ? DIAL[typed - 1] : '';
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: 4, color: AMBER, height: 104}}>{DIAL.slice(0, typed).join('')}</div>
      <div style={{position: 'absolute', left: 42, top: 136, width: 232, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10}}>
        {KEYS.map((n) => (
          <div key={n} style={{height: 62, borderRadius: 31, background: n === press && u < 0.5 ? AMBER : '#232321', color: n === press && u < 0.5 ? '#0A0A09' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 30}}>{n}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 26, right: 26, bottom: 30, height: 76, borderRadius: 38, background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 28, whiteSpace: 'nowrap', color: '#0A0A09', opacity: prog(u, 0.42, 0.55, ARRIVE)}}>TELEFON, 24 JAM</div>
    </>
  );
};

const ROWS: {n: string; big: string; small: string}[] = [
  {n: '1', big: 'Bank palsu', small: 'Kata ada transaksi pelik'},
  {n: '2', big: 'Polis palsu', small: 'Ada yang beruniform dalam video call, ugut kes wang haram'},
  {n: '3', big: 'Duit ke e-wallet', small: 'Kemudian ditukar kripto'},
];

const Phone: React.FC<OverlayProps> = ({t, frame}) => {
  const k = life(t, HERO_FROM, HERO_TO);
  if (k <= 0) return null;
  const step = STEPS.reduce((i, _, j) => (t >= at(j) ? j : i), 0);
  const u = (t - at(step)) / STEPS[step];
  const buzz = step === 0 && u < 0.3 ? Math.sin(t * 90) * 3 : 0;
  const push = 1 + 0.025 * ((t - HERO_FROM) / (HERO_TO - HERO_FROM));
  const caveat = 1 - prog(t, at(3) - 0.2, at(3) + 0.1, LEAVE);
  const advice = prog(t, at(3) + 0.1, at(3) + 0.45, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <div style={{position: 'absolute', left: 96, top: 456, width: 330, height: 590, opacity: k, transform: `translate(${buzz}px, ${(1 - k) * 18}px) scale(${push})`, borderRadius: 44, border: '7px solid #3A3A37', background: '#0E0E0D', overflow: 'hidden', boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}}>
        {step === 0 ? <BankScreen u={u} frame={frame} /> : step === 1 ? <PoliceScreen u={u} frame={frame} /> : step === 2 ? <MoneyScreen u={u} frame={frame} /> : <HotlineScreen u={u} frame={frame} />}
        {step < 3 ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: INK, textShadow: '0 0 6px #000'}}>ILUSTRASI</div> : null}
      </div>
      <div style={{position: 'absolute', left: 462, top: 480, width: 462, height: 566, opacity: k}}>
        {ROWS.map((r, i) => {
          const on = prog(t, at(i), at(i) + 0.3, ARRIVE);
          const live = step === i;
          return (
            <div key={r.n} style={{marginBottom: 26, opacity: on * (live ? 1 : 0.62), transform: `translateX(${(1 - on) * 16}px)`}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: live ? AMBER : INK}}>{r.n}. {r.big}</div>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.15, color: INK, marginTop: 6}}>{r.small}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, opacity: caveat, background: 'rgba(5,5,5,0.92)', borderLeft: `5px solid ${LBL}`, padding: '10px 14px', fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: 1.2, color: INK}}>
          DAKWAAN DALAM LAPORAN KES PAKISTAN, BELUM DIBUKTIKAN
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, opacity: advice, transform: `translateY(${(1 - advice) * 12}px)`, background: AMBER, padding: '12px 16px', fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.08, color: '#0A0A09'}}>
          Syak scam? Tutup, telefon 997
        </div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = (p) => (
  <>
    <Report t={p.t} />
    <Phone {...p} />
  </>
);

export const pakistan130: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'JENAYAH'},
  coverCard: {
    layout: 'A',
    kicker: 'MENTERI DALAM NEGERI, 2 NOV',
    big: [{w: '130', s: 'a'}, {w: 'RAKYAT MALAYSIA DITAHAN'}],
    bigSize: 118,
    sub: 'Disyaki scam orang Malaysia dari Rawalpindi',
    hero: {kind: 'map', pose: OPEN, marks: [{lat: BAHRIA[0], lon: BAHRIA[1], label: 'Rawalpindi', sub: 'PAKISTAN', side: 'right'}]},
  },
  dur: DUR,
  date: '02//NOV//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: '130 rakyat Malaysia ditahan', s: 'b'}],
    [{w: 'di Rawalpindi, Pakistan,', s: 'a'}],
    [{w: 'disyaki scam orang Malaysia', s: 'b'}],
  ],
  brief: 'Menteri Pakistan telefon Saifuddin kira-kira 2 minggu lalu. Bukit Aman diarah berbincang.',
  pill: 'Bernama',
  sources: ['thestar.com.my (2 Nov)', 'sinarharian.com.my (2 Nov)', 'propakistani.pk (28 Okt)'],
  barcode: ['PAKSI\\RADAR', '02.11.2026', 'RAWALPINDI'],
  patches: [WORLD, ...PATCHES],
  hl: {},
  mission: {tone: 'calm', target: BAHRIA, land: LAND, place: 'BAHRIA TOWN FASA 8', region: 'RAWALPINDI', time: 'DILAPOR 28 OKT', hud: [DIVE_FROM + 0.3, LAND + 0.6]},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED, alt: LANDED.alt * 0.96},
    {t: DUR, ...LANDED, alt: LANDED.alt * 1.1},
  ],
  seals: [
    {place: 'Pakistan', from: 0.15, to: 2.75, style: 'fill', lat: 29.5, lon: 72, size: 220},
    {place: 'Malaysia', from: 0.15, to: 2.75, style: 'fill', lat: 4.4, lon: 102.2, size: 220},
  ],
  badges: [],
  pins: [
    {lat: BAHRIA[0], lon: BAHRIA[1], from: 2.6, to: DIVE_FROM, label: 'Rawalpindi', sub: 'PAKISTAN', side: 'right', icon: 'emblem_pakistan_pd.png'},
    {lat: PENANG[0], lon: PENANG[1], from: 2.6, to: DIVE_FROM, label: 'Pulau Pinang', sub: 'SERBUAN 9 HINGGA 29 OKT', side: 'left', tone: 'ink', icon: 'emblem_pulau_pinang_pd.png'},
  ],
  locator: {
    ladder: [
      {name: 'PAKISTAN', at: DIVE_FROM + 0.8},
      {name: 'PUNJAB', at: DIVE_FROM + 2.4},
      {name: 'RAWALPINDI', at: DIVE_FROM + 3.8},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  underlay: TopShade,
  overlay: Counts,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: HERO_TO, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA VIA THE STAR, SINAR HARIAN (2 NOV); KETUA POLIS NEGARA VIA BERNAMA (31 OKT); FIR VIA PROPAKISTANI (28 OKT); POLIS PULAU PINANG VIA THE STAR (2 NOV). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 2.6, sfx: 'ping', vol: 0.32},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.26},
    {at: ART[0], sfx: 'tear', vol: 0.28},
    {at: at(0) + 0.05, sfx: 'vibrate', vol: 0.55},
    {at: at(1) + 0.05, sfx: 'notif', vol: 0.3},
    {at: at(2) + 0.05, sfx: 'ping', vol: 0.3},
    {at: at(2) + STEPS[2] * 0.5, sfx: 'blip', vol: 0.3},
    {at: at(3) + 0.05, sfx: 'stamp', vol: 0.34},
  ],
};

export const RadarPakistan130 = makeRadar(pakistan130);
