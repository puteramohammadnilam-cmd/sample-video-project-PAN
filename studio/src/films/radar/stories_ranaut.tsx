// RADAR, 16 Nov 2026: a 15-year-old girl was shot (homemade gun, bakakuk) at Kampung Tinanom, Ranau, Sabah, Saturday 14 Nov night. Ranau police
// chief Supt Mursalin Mahmud: the suspect, 40, a relative, was hunting alone, saw a light he took for a mouse deer's eyes, fired once, then heard
// a scream. Arrested Sunday 15 Nov. She went Klinik Paginatan > Hospital Ranau > Hospital Queen Elizabeth, Kota Kinabalu (surgery).
// Facts: research/radar_ranau_tembak_facts.md. Spec: research/spec_radar_16nov.md, section B.
// MINOR VICTIM RULES: no name, photo, school, house or riverbank pin; no gun picture; no gun or shot sound; no flash; no exact time, no exact
// relation, no injuries list. The map is daylight imagery (the dive was built with --night but the night look is not used: rural Ranau is black).
// Hero: one small warm point of light in a dark panel (ILUSTRASI, per the suspect's own account to police). No eyes, animal, person or gun.
// Open: whole Sabah (orbit seal), one calm dive to the kampung-wide view (about 4 km across), mission calm. Route beat: the camera eases out and a
// dashed straight line joins the three places (schematic, not the road). Summary: known. Cover B. Kit: stealth.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './ranaut/dive.json';

type LL = [number, number];
const TINANOM: LL = [5.6823, 116.7206]; // dive.json target: the kampung (nominal point, not a house, not the river)
const RANAU: LL = [5.9511, 116.6663]; // Pekan Ranau
const PAGINATAN: LL = [5.7679, 116.8225]; // Klinik Paginatan
const HOSP_RANAU: LL = [5.9542, 116.6709]; // Hospital Ranau
const HOSP_QE: LL = [5.9566, 116.0733]; // Hospital Queen Elizabeth, Kota Kinabalu
const KK: LL = [5.9804, 116.0735]; // Kota Kinabalu (anchor for the camera move)
const OPEN = stateView('Sabah');
const LANDED = {lat: TINANOM[0] + 0.0021, lon: TINANOM[1], alt: 14, tilt: 0, head: 0}; // frame ~4.2 km wide; the village sits above centre, clear of the landing title
const WIDE = {lat: 6.057, lon: 116.45, alt: 380, tilt: 0, head: 0}; // Ranau and Kota Kinabalu in one frame, the route in the band

// Timeline (story seconds). Every line is cut to its reading time (words / 3 + 0.6).
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Sabah view (calm intro)
const LAND = DIVE_FROM + Math.ceil(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10 + 0.05; // diveRule
const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then
const A = 3.8; // line a ends (hero seconds)
const B = 6.5; // line b ends
const HERO_S = 10.1; // line c ends
const R0 = HERO_FROM + HERO_S; // route beat: the scrim lifts and the camera eases out
const EASE_S = 2.7;
const ROUTE_S = 5.5;
const SUM_FROM = R0 + ROUTE_S;

const ASK = 'Siapa patut pantau senjata bakakuk di kampung?'; // draft, the user confirms the final question later
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Suspek, 40, ahli keluarga mangsa, ditahan Ahad 15 Nov.', src: 'KETUA POLIS DAERAH RANAU'},
    {text: 'Disiasat bawah Akta Senjata 1960, termasuk memiliki senjata api secara haram.', src: 'KETUA POLIS DAERAH RANAU'},
  ],
  unknown: ['Bakakuk itu belum dijumpai.', 'Keadaan terkini remaja itu.'],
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

// ---------- hero: one point of light (illustration) ----------

const PANEL = {x: 56, y: 600, w: 968, h: 426};
const LIGHT = {x: 640, y: 835}; // inside the panel, above the ridges
const LIGHT_OUT = B + 0.2; // the light fades out as line c lands (hero seconds), slowly, no flash

/** The panel: dark valley at dusk drawn as layered ridges, and one warm point that breathes. No eyes, no animal, no person, no gun. */
const Panel: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HERO_S, 0.45, 0.4);
  if (k <= 0) return null;
  const on = prog(T, 0.6, 1.8, ARRIVE) * (1 - prog(T, LIGHT_OUT, LIGHT_OUT + 1.6, LEAVE));
  const breath = 0.84 + 0.16 * Math.sin(T * 2.1);
  const lx = LIGHT.x - PANEL.x;
  const ly = LIGHT.y - PANEL.y;
  return (
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, opacity: k, background: 'linear-gradient(180deg, #0B0B0A 0%, #12100D 70%, #17130E 100%)', border: '2px solid #2A2925', overflow: 'hidden'}}>
      <svg width={PANEL.w} height={PANEL.h} style={{position: 'absolute', inset: 0}}>
        <path d={`M0 250 L120 215 L230 238 L380 190 L520 232 L650 205 L800 240 L968 200 L968 426 L0 426Z`} fill="#131210" />
        <path d={`M0 305 L150 270 L300 296 L470 255 L640 292 L780 262 L968 290 L968 426 L0 426Z`} fill="#0E0D0B" />
        <path d={`M0 360 L200 335 L420 352 L640 330 L860 352 L968 340 L968 426 L0 426Z`} fill="#090908" />
      </svg>
      <div style={{position: 'absolute', left: lx - 200, top: ly - 200, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,176,0,0.30) 0%, rgba(255,176,0,0.10) 35%, rgba(255,176,0,0) 70%)', opacity: on * breath}} />
      <div style={{position: 'absolute', left: lx - 9, top: ly - 9, width: 18, height: 18, borderRadius: '50%', background: '#FFE2A8', boxShadow: '0 0 22px 8px rgba(255,200,110,0.65)', opacity: on * breath}} />
      <div style={{position: 'absolute', left: 22, top: 18, padding: '4px 10px', background: 'rgba(5,5,5,0.8)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>ILUSTRASI, MENURUT KETERANGAN SUSPEK KEPADA POLIS</div>
    </div>
  );
};

/** The lines over the panel: what police said, in order (y 412 to 590, above the panel). */
const Lines: React.FC<{t: number}> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0.05, HERO_S);
  const lines: [number, number, React.ReactNode][] = [
    [
      0.1,
      A,
      <>
        Suspek nampak <span style={{color: AMBER}}>satu cahaya,</span> dan sangka itu mata pelanduk.
      </>,
    ],
    [
      A,
      B,
      <>
        Dia <span style={{color: AMBER}}>tembak sekali,</span> kemudian dengar jeritan.
      </>,
    ],
    [
      B,
      HERO_S,
      <>
        Yang terkena, <span style={{color: AMBER}}>remaja 15 tahun</span> yang sedang mencari katak.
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
          <div key={i} style={{position: 'absolute', left: X0, top: 452, width: 840, ...said, ...rise(v)}}>
            {node}
          </div>
        ) : null;
      })}
    </>
  );
};

const ROUTE_LINE = 'Dia dirawat di Paginatan dan Ranau, kemudian dihantar ke Kota Kinabalu untuk pembedahan.';
const RouteText: React.FC<{t: number}> = ({t}) => {
  const s = t - R0;
  const k = life(s, 0.1, ROUTE_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>RAWATAN</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 860, ...said, ...rise(life(s, 0.2, ROUTE_S, 0.35, 0.3))}}>
        Dia dirawat di <span style={{color: AMBER}}>Paginatan</span> dan <span style={{color: AMBER}}>Ranau,</span> kemudian dihantar ke Kota Kinabalu untuk <span style={{color: AMBER}}>pembedahan.</span>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const hero = life(T, 0, HERO_S, 0.4, 0.35);
  const route = life(t - R0, 0.05, ROUTE_S, 0.5, 0.35);
  return (
    <>
      {/* one dark scrim over the slowly orbiting map for the hero (0.86), lifting before the camera eases out */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: hero}} />
      {/* behind the route lines: the top stays dark enough to read, the route band stays open */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 720, background: 'linear-gradient(180deg, rgba(5,5,5,0.82) 0px, rgba(5,5,5,0.78) 560px, rgba(5,5,5,0) 720px)', opacity: route}} />
      <Panel T={Math.max(0, T)} />
      <Lines t={t} />
      <RouteText t={t} />
    </>
  );
};

// ---------- route: three places joined by a dashed straight line (map layer) ----------

type Stop = {name: string; sub?: string; at: LL; from: number; label: 'above' | 'below' | 'belowLeft'; no: number};
const STOPS: Stop[] = [
  {name: 'Klinik Paginatan', at: PAGINATAN, from: R0 + 2.9, label: 'belowLeft', no: 1},
  {name: 'Hospital Ranau', at: HOSP_RANAU, from: R0 + 3.6, label: 'above', no: 2},
  {name: 'Hospital Queen Elizabeth', sub: 'PEMBEDAHAN', at: HOSP_QE, from: R0 + 4.3, label: 'below', no: 3},
];
const SEG_S = 0.7; // each leg draws over this long, ending as the next stop lands

const Route: React.FC<OverlayProps> = ({t, proj}) => {
  if (t < STOPS[0].from - 0.2 || t > SUM_FROM) return null;
  const pts = STOPS.map((s) => proj(s.at[0], s.at[1]));
  const out = 1 - prog(t, SUM_FROM - 0.4, SUM_FROM, LEAVE);
  // dashed line, drawn leg by leg (the dashes stay put while it grows)
  const legs = STOPS.slice(1).map((s, i) => prog(t, s.from - SEG_S, s.from, ARRIVE));
  const path = (() => {
    const out2: string[] = [`M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`];
    legs.forEach((k, i) => {
      if (k <= 0) return;
      const a = pts[i];
      const b = pts[i + 1];
      out2.push(`L${(a.x + (b.x - a.x) * k).toFixed(1)} ${(a.y + (b.y - a.y) * k).toFixed(1)}`);
    });
    return out2.join('');
  })();
  return (
    <div style={{position: 'absolute', inset: 0, opacity: out}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={path} fill="none" stroke="rgba(5,5,5,0.85)" strokeWidth={10} strokeDasharray="16 12" />
        <path d={path} fill="none" stroke={AMBER} strokeWidth={5} strokeDasharray="16 12" />
      </svg>
      {STOPS.map((s, i) => {
        const k = prog(t, s.from, s.from + 0.45, ARRIVE);
        const p = pts[i];
        if (k <= 0 || !p.visible) return null;
        const boxStyle: React.CSSProperties =
          s.label === 'above'
            ? {left: p.x - 160, top: p.y - 92, width: 320, textAlign: 'center'}
            : s.label === 'below'
              ? {left: p.x - 90, top: p.y + 26, textAlign: 'left'}
              : {right: 1080 - p.x - 36, top: p.y + 26, textAlign: 'right'};
        return (
          <React.Fragment key={s.name}>
            <div style={{position: 'absolute', left: p.x - 20, top: p.y - 20, width: 40, height: 40, borderRadius: '50%', background: AMBER, color: '#050505', border: '4px solid rgba(5,5,5,0.85)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, opacity: k, boxShadow: `0 0 22px ${AMBER}`}}>{s.no}</div>
            <div style={{position: 'absolute', opacity: k, transform: `translateY(${(1 - k) * 8}px)`, ...boxStyle}}>
              <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK, background: 'rgba(5,5,5,0.78)', padding: '2px 10px'}}>{s.name}</span>
              {s.sub ? (
                <div>
                  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: AMBER, background: 'rgba(5,5,5,0.72)', padding: '3px 10px'}}>{s.sub}</span>
                </div>
              ) : null}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_FROM, R0, 24, 28); // the map keeps turning slowly under the hero
const ORBIT_END = ORBIT[ORBIT.length - 1];
const WIDE_END = {...WIDE, lat: WIDE.lat + 0.03, alt: WIDE.alt * 1.06}; // a slow drift under the route and the summary

export const ranaut: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 162},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'KATA POLIS RANAU, SABTU 14 NOV MALAM',
    big: [{w: 'DISANGKA PELANDUK', s: 'a'}, {w: 'REMAJA 15 TAHUN DITEMBAK', s: 'b'}],
    bigSize: 92,
    sub: 'Suspek, 40, sudah ditahan. Bakakuk belum dijumpai.',
    hero: {kind: 'map', pose: {lat: TINANOM[0] + 0.109, lon: TINANOM[1] - 0.012, alt: 70, tilt: 0, head: 0}, hl: Object.fromEntries(PATCHES.flatMap((p) => (p.maskA ? [[p.maskA, 0.45]] : []))), marks: [{lat: TINANOM[0], lon: TINANOM[1], label: 'KAMPUNG TINANOM, RANAU', side: 'left'}]},
  },
  dur: DUR,
  date: '16//NOV//2026',
  tag: 'SABTU 14 NOV, MALAM',
  headSize: 52,
  head: [
    [{w: 'Remaja 15 tahun', s: 'b'}, {w: 'parah ditembak', s: 'a'}],
    [{w: 'bakakuk di Ranau, Sabah.', s: 'b'}],
  ],
  brief: 'Menurut polis, suspek kata dia sangka cahaya itu mata pelanduk.',
  pill: 'POLIS',
  sources: ['kosmo.com.my (16 Nov)', 'buletintv3.my (16 Nov)', 'thestar.com.my (16 Nov)', 'freemalaysiatoday.com (16 Nov, 7.14 mlm)', 'dailyexpress.com.my (16 Nov)'],
  barcode: ['PAKSI\\RADAR', '16.11.2026', 'RANAU'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: TINANOM, land: LAND, area: 'RANAU', place: 'KAMPUNG TINANOM', region: 'RANAU, SABAH', time: 'SABTU 14 NOV, MALAM', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {t: R0 + EASE_S, ...WIDE},
    {t: DUR, ...WIDE_END},
  ],
  seals: [{place: 'Sabah', from: 0.15, to: 2.75, style: 'orbit', tag: 'TEMBAKAN, 14 NOV'}],
  badges: [],
  pins: [{lat: TINANOM[0], lon: TINANOM[1], from: LAND - 0.3, to: HERO_FROM - 0.45, label: 'Kampung Tinanom', sub: 'KEJADIAN, MENURUT POLIS', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SABAH', at: 0.3},
      {name: 'RANAU', at: DIVE_FROM + 1.4},
      {name: 'KAMPUNG TINANOM', at: DIVE_FROM + 2.6},
    ],
    anchors: [
      {name: 'RANAU', at: RANAU, from: LAND - 0.1, to: HERO_FROM - 0.1, dist: '30 KM GARIS LURUS', origin: {at: TINANOM, from: LAND + 0.4}},
      {name: 'KOTA KINABALU', at: KK, from: R0 - 0.1, to: R0 + EASE_S + 0.15}, // the camera eases out onto it
    ],
    box: {at: TINANOM, km: 0.6, from: LAND - 0.2, to: HERO_FROM},
    until: HERO_FROM,
  },
  overlay: Route,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KETUA POLIS DAERAH RANAU, SUPT MURSALIN MAHMUD, VIA KOSMO!, BULETIN TV3, THE STAR, FMT DAN DAILY EXPRESS. ILUSTRASI: PAKSI. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.24},
    {at: HERO_FROM, sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + 0.7, sfx: 'tick', vol: 0.16},
    {at: R0, sfx: 'whoosh', vol: 0.26},
    {at: STOPS[0].from, sfx: 'ping', vol: 0.22},
    {at: STOPS[1].from, sfx: 'ping', vol: 0.22},
    {at: STOPS[2].from, sfx: 'ping', vol: 0.22},
  ],
};

export const RadarRanauTembak = makeRadar(ranaut);
