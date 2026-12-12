// RADAR, 17 Nov 2026: JPJ has seized 35,555 vehicles since 2023 for an expired LKM (road tax), and issued 1,608,238 summons
// notices over the same period. Source: the Ministry of Transport's written parliamentary reply to Datuk Rosol Wahid
// (PN-Hulu Terengganu), via Bernama in Kosmo 17 Nov 11:39 am. Facts: research/radar_jpj_roadtax_facts.md; advisor notes:
// research/plan_17nov_advisor.md. The reply's date is not on parlimen.gov.my yet: on screen "DILAPORKAN 17 NOV".
// Never on screen: "P22", a cause between the sticker rule and the seizures, penalties, how to get a car back, RM12.5 juta, VIPs.
// Open: whole Kuala Lumpur (orbit seal), short dive to the Parliament building. Hero (family: windscreen): a drawn windscreen
// corner, the round road-tax sticker (ILUSTRASI) peels off on 10 FEB 2023, the two counts land on the empty glass, thin rail
// 2023 to 17 NOV. Then the real MyJPJ home screen (Google Play listing, name, IC and photo blurred) with the LKM icons ringed.
// Summary: panel (the known board goes to today's FOKUS). Cover A. Kit: tactical.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './jpj/dive.json';

type LL = [number, number];
const PARLIMEN: LL = [3.15005, 101.67909]; // Bangunan Parlimen Malaysia (OpenStreetMap)
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: PARLIMEN[0] - 0.0012, lon: PARLIMEN[1], alt: 7, tilt: 0, head: 0};

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-KL view (calm intro)
const LAND = DIVE_FROM + 2.6; // 28x zoom: 0.75 · ln = 2.5 s
const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then

// Beat 1, windscreen: a 11 words, b 11 words, c 10 words (+ the two counts and their labels)
const A_AT = 0;
const PEEL_AT = 2.0;
const B_AT = 3.8;
const C_AT = 4.0; // the counts land on the empty glass while the MOT line reads
const B1_S = 10.4;
// Beat 2, MyJPJ: one line
const B2_S = 4.8; // one 11-word line
const HERO_S = B1_S + B2_S;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Bila patut pemilik diberi amaran sebelum kenderaan disita?'; // draft (advisor pick), user approves before final render
const STATUS: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'Dilaporkan 17 Nov',
  rows: [
    {k: 'DISITA SEJAK 2023', v: '35,555 kenderaan, sebab cukai jalan tamat tempoh.', src: 'MOT, VIA BERNAMA'},
    {k: 'TIDAK DINYATAKAN', v: 'Denda, cara ambil semula kenderaan, dan amaran sebelum sita.'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(STATUS.kind === 'panel' ? (STATUS.title ?? '') : '', ...(STATUS.kind === 'panel' ? STATUS.rows.flatMap((r) => [r.k, r.v]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const chip: React.CSSProperties = {position: 'absolute', padding: '4px 10px', background: 'rgba(5,5,5,0.82)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// ---------- beat 1: the windscreen ----------
const GLASS = {x: 40, y: 640, w: 1000, h: 400};
const DISC = {cx: 260, cy: 830, r: 150};

const Sticker: React.FC<{t: number}> = ({t}) => {
  // the peel: lifts at one edge, turns, shrinks and falls away (0.9 s), then is gone
  const p = prog(t, PEEL_AT, PEEL_AT + 0.9, LEAVE);
  if (p >= 1) return null;
  const lift = prog(t, PEEL_AT - 0.25, PEEL_AT + 0.2, ARRIVE);
  return (
    <div
      style={{
        position: 'absolute',
        left: DISC.cx - DISC.r,
        top: DISC.cy - DISC.r,
        width: DISC.r * 2,
        height: DISC.r * 2,
        transformOrigin: '85% 15%',
        transform: `translate(${p * 60}px, ${p * 140}px) rotate(${-8 * lift - 30 * p}deg) scaleX(${1 - 0.55 * p})`,
        opacity: 1 - p,
        filter: `drop-shadow(${4 + 10 * lift}px ${6 + 14 * lift}px ${6 + 10 * lift}px rgba(0,0,0,0.55))`,
      }}
    >
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #F5F1E4 0%, #E3DCC6 70%, #CFC6AA 100%)', border: '9px solid #2F6B4F'}} />
      <div style={{position: 'absolute', inset: 22, borderRadius: '50%', border: '3px dashed rgba(47,107,79,0.6)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 82, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: '#2F3B33', letterSpacing: 1}}>CUKAI JALAN</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 134, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#5A5A50'}}>TAMAT</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 172, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: '#2F3B33'}}>12.03.2023</div>
    </div>
  );
};

const Counts: React.FC<{t: number}> = ({t}) => {
  const a = prog(t, C_AT - 0.2, C_AT + 1.6, ARRIVE);
  const b = prog(t, C_AT + 0.5, C_AT + 2.4, ARRIVE);
  return (
    <>
      {a > 0 ? (
        <div style={{position: 'absolute', left: 470, top: 668, ...rise(Math.min(1, a * 3))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, letterSpacing: -2, lineHeight: 1, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{fmt(35555 * a)}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: INK, marginTop: 8}}>KENDERAAN DISITA JPJ</div>
        </div>
      ) : null}
      {b > 0 ? (
        <div style={{position: 'absolute', left: 470, top: 826, ...rise(Math.min(1, b * 3))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, letterSpacing: -1, lineHeight: 1, color: INK, fontVariantNumeric: 'tabular-nums'}}>{fmt(1608238 * b)}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL, marginTop: 6}}>NOTIS SAMAN DIKELUARKAN</div>
        </div>
      ) : null}
    </>
  );
};

const Rail: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, 0.3, 0.9, ARRIVE);
  const run = prog(t, C_AT - 0.3, C_AT + 2.2, ARRIVE);
  const y = GLASS.y + GLASS.h + 22;
  const x0 = X0;
  const x1 = 900;
  const mark = x0 + 40; // 10 FEB 2023 sits just after the start of 2023
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: x0, top: y, width: x1 - x0, height: 2, background: 'rgba(242,240,232,0.25)'}} />
      <div style={{position: 'absolute', left: x0, top: y - 1, width: (x1 - x0) * run, height: 4, background: AMBER}} />
      <div style={{position: 'absolute', left: mark - 5, top: y - 5, width: 12, height: 12, borderRadius: 6, background: AMBER, opacity: prog(t, PEEL_AT, PEEL_AT + 0.4)}} />
      <div style={{...chip, left: x0 - 10, top: y + 14, background: 'none', color: INK}}>2023</div>
      <div style={{...chip, left: mark + 70, top: y - 44, background: 'none', color: AMBER, opacity: prog(t, PEEL_AT, PEEL_AT + 0.4)}}>10 FEB 2023, PELEKAT TAK PERLU DITAMPAL</div>
      <div style={{...chip, left: x1 - 250, top: y + 14, background: 'none', color: INK, opacity: run}}>DILAPORKAN 17 NOV</div>
    </div>
  );
};

const Windscreen: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B1_S, 0.45, 0.35);
  if (k <= 0) return null;
  const drift = 1 + 0.03 * prog(T, 0, B1_S);
  const ghost = prog(T, PEEL_AT + 0.4, PEEL_AT + 1.2, ARRIVE) * (1 - prog(T, C_AT + 1.6, C_AT + 2.4, LEAVE)); // gone once the counts have landed
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: GLASS.x, top: GLASS.y, width: GLASS.w, height: GLASS.h, overflow: 'hidden', borderRadius: '120px 18px 18px 18px', border: '14px solid #121212', boxShadow: '0 24px 60px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', inset: -20, transform: `scale(${drift})`, background: 'linear-gradient(160deg, #1C2A33 0%, #0E161C 55%, #080B0E 100%)'}} />
        <div style={{position: 'absolute', left: -80, top: -60, width: 520, height: 900, transform: `rotate(28deg) translateX(${40 * prog(T, 0, B1_S)}px)`, background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.07) 50%, rgba(255,255,255,0) 100%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: 'linear-gradient(180deg, #151515, #0A0A0A)', borderTop: '2px solid #222'}} />
        <div style={{position: 'absolute', left: 700, top: -14, width: 14, height: 46, background: '#1A1A1A'}} />
        <div style={{position: 'absolute', left: 590, top: 30, width: 236, height: 70, borderRadius: 16, background: 'linear-gradient(180deg, #2A2F33, #15191C)', border: '4px solid #0D0D0D', boxShadow: '0 8px 18px rgba(0,0,0,0.6)'}} />
      </div>
      <div style={{position: 'absolute', left: DISC.cx - DISC.r, top: DISC.cy - DISC.r, width: DISC.r * 2, height: DISC.r * 2, borderRadius: '50%', border: '3px dashed rgba(242,240,232,0.35)', opacity: ghost}} />
      <Sticker t={T} />
      <div style={{...chip, left: DISC.cx - 62, top: DISC.cy + DISC.r - 6, opacity: 1 - prog(T, PEEL_AT, PEEL_AT + 0.5)}}>ILUSTRASI</div>
      <div style={{...chip, left: DISC.cx - 104, top: DISC.cy + DISC.r - 6, opacity: ghost, background: 'none', color: INK}}>KOSONG SEKARANG</div>
      <Counts t={T} />
      <Rail t={T} />
    </div>
  );
};

// ---------- beat 2: the MyJPJ home screen ----------
const SHOT_W = 735; // myjpj_home.jpg is 735 x 980, a crop of the Play listing screenshot
const PH = {x: X0, y: 600, w: 470, h: 430};
const BEZEL = 14;
const WIN = {w: PH.w - BEZEL * 2, h: PH.h - BEZEL * 2};
const ROW_Y = 600 / 980; // the icon row's centre, as a fraction of the crop
const ICONS = [
  {x: 365 / 735, y: 570 / 980, w: 150 / 735, h: 120 / 980, name: 'STATUS LKM'},
  {x: 530 / 735, y: 535 / 980, w: 160 / 735, h: 155 / 980, name: 'PEMBAHARUAN LKM'},
];

const Phone: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B2_S, 0.4, 0.3);
  if (k <= 0) return null;
  const e = prog(T, 0.5, B2_S - 0.6, ARRIVE);
  const fit = WIN.w / (545 / 1); // the three right tiles (x 190 to 735 of the screenshot) fill the window
  const zoom = fit * (1 + 0.04 * e); // a slow 4% push, the crop stays on whole tiles
  const imgH = 980 * zoom;
  const cx = 462 / 735; // centre of the three right tiles
  const tx = WIN.w / 2 - SHOT_W * zoom * cx;
  const ty = WIN.h / 2 - imgH * ROW_Y;
  const ring = prog(T, 2.0, 2.7, ARRIVE);
  const tags = prog(T, 2.4, 3.0, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, borderRadius: 46, background: '#0C0C0C', border: '3px solid #3A3A38', boxShadow: '0 24px 60px rgba(0,0,0,0.65)'}}>
        <div style={{position: 'absolute', left: BEZEL, top: BEZEL, width: WIN.w, height: WIN.h, borderRadius: 32, overflow: 'hidden', background: '#fff'}}>
          <div style={{position: 'absolute', left: tx, top: ty, width: SHOT_W * zoom, height: imgH}}>
            <Img src={staticFile('radar/jpj/myjpj_home.jpg')} style={{width: '100%', height: '100%', display: 'block'}} />
            {ICONS.map((r, i) => (
              <div key={i} style={{position: 'absolute', left: `${r.x * 100}%`, top: `${r.y * 100}%`, width: `${r.w * 100}%`, height: `${r.h * 100}%`, border: `4px solid ${AMBER}`, borderRadius: 12, opacity: ring}} />
            ))}
          </div>
        </div>
      </div>
      {ICONS.map((r, i) => (
        <div key={i} style={{position: 'absolute', left: 620, top: 700 + i * 110, opacity: tags, ...rise(tags)}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 1, color: AMBER}}>{r.name}</div>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: INK, marginTop: 4}}>{i === 0 ? 'semak tarikh tamat' : 'perbaharui dalam aplikasi'}</div>
        </div>
      ))}
      <div style={{...chip, left: PH.x, top: PH.y + PH.h + 16, background: 'none', paddingLeft: 0, width: 760, lineHeight: 1.3}}>TANGKAP LAYAR: MYJPJ, GOOGLE PLAY. NAMA, IC DAN FOTO DIKABURKAN PAKSI</div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [A_AT + 0.1, B_AT, 'SEJAK 10 FEB 2023', <>Pelekat cukai jalan {amber('tak perlu ditampal')} lagi pada cermin kenderaan.</>],
    [B_AT, B1_S, 'KATA MOT', <>Tapi pemilik masih {amber('bertanggungjawab')} pastikan cukai jalan sentiasa sah.</>],
    [B1_S + 0.1, HERO_S, 'APA AWAK BOLEH BUAT', <>Semak tarikh tamat dan perbaharui cukai jalan dalam {amber('aplikasi MyJPJ.')}</>],
  ];
  return (
    <>
      {items.map(([a, b, k, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: 900, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <Windscreen T={T} />
      <Phone T={T - B1_S} />
      <Lines T={T} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30); // the map keeps turning slowly under the beats
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [GLASS.x, GLASS.y, GLASS.x + GLASS.w, GLASS.y + GLASS.h];

export const jpj: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 165},
  label: {series: 'RADAR', topic: 'JalanRaya'},
  coverCard: {
    layout: 'A',
    kicker: 'JAWAPAN BERTULIS PARLIMEN, DILAPORKAN 17 NOV',
    big: [{w: '35,555', s: 'a'}, {w: 'KENDERAAN DISITA', s: 'b'}],
    bigSize: 112,
    sub: 'Sebab cukai jalan tamat tempoh, sejak 2023. Pelekat tak perlu ditampal, tapi tarikh tamat kena semak sendiri.',
    hero: {kind: 'image', src: 'radar/jpj/cover_glass.jpg', w: 1080, top: 340},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: '35,555 kenderaan', s: 'a'}, {w: 'disita JPJ', s: 'b'}],
    [{w: 'sejak 2023, sebab cukai jalan tamat tempoh.', s: 'b'}],
  ],
  brief: 'Data Kementerian Pengangkutan, dalam jawapan bertulis di Parlimen.',
  pill: 'MOT',
  sources: ['kosmo.com.my (17 Nov, 11.39 pagi, Bernama)', 'MyJPJ, Google Play (dikemas kini 15 Sep 2026)'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'CUKAI JALAN'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: PARLIMEN, land: LAND, place: 'PARLIMEN MALAYSIA', region: 'KUALA LUMPUR', time: 'DILAPORKAN 17 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'orbit', tag: 'DIJAWAB DI PARLIMEN'}],
  badges: [],
  pins: [{lat: PARLIMEN[0], lon: PARLIMEN[1], from: LAND - 0.3, to: HERO_FROM - 0.45, label: 'Parlimen', sub: 'JAWAPAN BERTULIS MOT', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: 0.3},
      {name: 'PARLIMEN', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: PARLIMEN, km: 0.35, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JAWAPAN BERTULIS KEMENTERIAN PENGANGKUTAN DI PARLIMEN, VIA BERNAMA DAN KOSMO! (17 NOV). TANGKAP LAYAR: MYJPJ, GOOGLE PLAY. PELEKAT CUKAI JALAN: ILUSTRASI PAKSI. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + PEEL_AT, sfx: 'whoosh', vol: 0.24},
    {at: HERO_FROM + C_AT, sfx: 'blip', vol: 0.26},
    ...[0.3, 0.6, 0.9, 1.2].map((d) => ({at: HERO_FROM + C_AT + d, sfx: 'tick', vol: 0.15})),
    {at: HERO_FROM + C_AT + 1.6, sfx: 'impact', vol: 0.24},
    {at: HERO_FROM + B1_S, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + B1_S + 2.0, sfx: 'ping', vol: 0.2},
  ],
};

export const RadarJpj = makeRadar(jpj);
