// RADAR, 20 Nov 2026: organs of Muhammad Aidil, 23 (brain death after a motorcycle crash in Kota Bharu), flown by Bomba (JBPM)
// from Kota Bharu to Subang on Thu 19 Nov. Facts: research/radar_aidil_facts.md (Sinar Harian, SAYS, Ceritera, NST, Bahagian Udara JBPM
// Facebook via Utusan and Berita Harian). NO HEART: it was not donated; Malay "hati" is the liver. Organs are never paired with a hospital.
// Open: whole Kelantan (orbit seal), one calm dive to HPUSM (lit green, first time since 2019), pull out so Kota Bharu and Subang are
// both in frame, a Bomba AW139 flies the line (plain time labels, cargo chips), push in on the Klang Valley: IJN and Hospital Selayang
// pinned as "DESTINASI ORGAN" only. Summary: known. Cover B: real photo of Hospital Pakar USM lit green (SAYS). Kit: stealth.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Heli} from './aidil/Heli';
import {TimeChip} from './aidil/TimeChip';
import {Img, staticFile} from 'remotion';
import DIVE from './aidil/dive.json';

type LL = [number, number];
const HPUSM: LL = [6.0996459, 102.2804832]; // OSM / Nominatim: Hospital Universiti Sains Malaysia, hospital
const KOTA_BHARU: LL = [6.1666534, 102.2938513]; // Lapangan Terbang Sultan Ismail Petra (OSM)
const SUBANG: LL = [3.1322924, 101.550697]; // Lapangan Terbang Sultan Abdul Aziz Shah (OSM)
const IJN: LL = [3.1702881, 101.7091211]; // Institut Jantung Negara (OSM)
const SELAYANG: LL = [3.2434232, 101.6469679]; // Hospital Selayang (OSM)

/** Flight facts: Bahagian Udara JBPM Facebook, 19 Nov, via Utusan Melayu and Berita Harian (verified 20 Nov). Change or drop here. */
const FLIGHT = {
  craft: 'HELIKOPTER BOMBA (AW139)',
  depart: '9.03 PAGI',
  minutes: [9 * 60 + 3, 10 * 60 + 42] as [number, number], // 9.03 and 10.42, must match depart and arrive
  arrive: '10.42 PAGI',
  duration: 'Penerbangan 1 jam 39 minit.',
  cargo: ['HATI', 'BUAH PINGGANG', 'MATA (KORNEA)', 'TULANG'],
  onward: 'Dari Subang, ambulans bawa organ ke dua destinasi.',
  dest: 'DESTINASI ORGAN',
};
const GREEN_LINE = 'HPUSM disinari lampu hijau, kali pertama sejak 2019.';
const CONTEXT_LINE = 'Aidil, 23, tidak berdaftar sebagai penderma. Keluarganya yang putuskan.';
const ASK = 'Bila patut anda beritahu keluarga tentang hasrat derma organ?'; // draft, one constant
const WAITING = '10,170 pesakit menunggu organ.';

const OPEN = stateView('Kelantan');
const LANDED = {lat: HPUSM[0] - 0.0015, lon: HPUSM[1], alt: 8, tilt: 0, head: 0};
const ROUTE = {lat: 5.39, lon: 101.92, alt: 2700, tilt: 0, head: 0}; // Kota Bharu and Subang both in the stage band
const KLANG = {lat: 3.175, lon: 101.63, alt: 110, tilt: 0, head: 0};

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Kelantan view (calm intro)
const LAND = DIVE_FROM + 3.75; // 1,113 km to 8 km is 139x: 0.75 · ln = 3.7 s
const GREEN: [number, number] = [LAND + 0.3, LAND + 5.0]; // 8 words need 3.3 s; the real photo joins from LAND + 2.5 (the landing title is gone by LAND + 2.3)
const PHOTO: [number, number] = [LAND + 2.5, LAND + 5.0];
const PULL_FROM = GREEN[1] + 0.1; // context line rides on the pull-out
const PULL_END = PULL_FROM + 4.5; // 8 km to 2,700 km is 237x: 0.75 · ln = 4.1 s
const CTX: [number, number] = [PULL_FROM + 0.1, PULL_FROM + 3.9];
const FLY: [number, number] = [PULL_END + 0.6, PULL_END + 5.6];
const DUR_LINE: [number, number] = [FLY[0] + 2.6, FLY[1] + 1.6];
const PUSH_FROM = DUR_LINE[1] + 0.2;
const PUSH_END = PUSH_FROM + 2.8; // 2,700 km to 110 km is 25x: 0.75 · ln = 2.4 s
const ONWARD: [number, number] = [PUSH_END + 0.2, PUSH_END + 3.6];
const SUM_FROM = ONWARD[1];
const LINES: [number, number] = [PUSH_END + 0.1, PUSH_END + 1.9]; // ambulance lines draw Subang to the two destinations

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Aidil tidak berdaftar sebagai penderma. Keluarganya yang putuskan.', src: 'SINAR HARIAN, 19 NOV'},
    {text: WAITING, src: 'SETAKAT 30 JUN 2026, KKM VIA NST'},
  ],
  unknown: [],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(KNOWN.kind === 'known' ? KNOWN.known.map((k) => k.text) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = [...divePatches(DIVE as DiveSpec), {tex: 'aidil/klang.jpg', box: [101.45, 3.02, 101.85, 3.32] as [number, number, number, number]}];

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const GREEN_C = '#3DDC84';
const X0 = 112;
const SHADOW = '0 0 14px #050505, 0 0 6px #050505, 0 0 3px #050505';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** One kicker + sentence block over the map (y 412 to 560), on a soft dark band so the map never fights the words. */
const Say: React.FC<{t: number; a: number; b: number; kicker: string; y?: number; children: React.ReactNode}> = ({t, a, b, kicker, y = 700, children}) => {
  const k = life(t, a, b, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: y - 90, width: 1080, height: 360, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.3) 18%, rgba(5,5,5,0.58) 38%, rgba(5,5,5,0.58) 62%, rgba(5,5,5,0.3) 82%, rgba(5,5,5,0) 100%)', opacity: k}} />
      <div style={{position: 'absolute', left: X0, top: y, ...kick, opacity: k}}>{kicker}</div>
      <div style={{position: 'absolute', left: X0, top: y + 40, width: 840, ...said, ...rise(k)}}>{children}</div>
    </>
  );
};

const Top: React.FC<OverlayProps> = (props) => {
  const {t} = props;
  return (
  <>
    <HeliLayer {...props} />
    <Say t={t} a={GREEN[0]} b={GREEN[1]} kicker="HPUSM, KUBANG KERIAN" y={665}>
      HPUSM disinari <span style={{color: GREEN_C}}>lampu hijau,</span> kali pertama sejak 2019.
    </Say>
    <Say t={t} a={CTX[0]} b={CTX[1]} kicker="KEPUTUSAN KELUARGA">
      Aidil, 23, <span style={{color: AMBER}}>tidak berdaftar</span> sebagai penderma. Keluarganya yang putuskan.
    </Say>
    <Say t={t} a={ONWARD[0]} b={ONWARD[1]} kicker="TIBA DI SUBANG" y={925}>
      Dari Subang, <span style={{color: AMBER}}>ambulans</span> bawa organ ke dua destinasi.
    </Say>
  </>
  );
};

const chip: React.CSSProperties = {fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 0.5, color: INK, background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 14px', whiteSpace: 'nowrap'};

/** Real photo of Hospital Pakar USM lit green (SAYS), a card under the green line while the landing title has gone. */
const PhotoCard: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PHOTO[0], PHOTO[1], 0.5, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, top: 850, width: 640, height: 250, overflow: 'hidden', opacity: k, transform: `translateY(${(1 - k) * 16}px)`, border: `2px solid ${GREEN_C}`, boxShadow: '0 14px 30px rgba(0,0,0,0.6)'}}>
      <Img src={staticFile('radar/aidil/cover_green.jpg')} style={{position: 'absolute', left: 0, top: -6, width: 640, height: 528, objectFit: 'cover', transform: `scale(${1 + 0.05 * prog(t, PHOTO[0], PHOTO[1])})`, transformOrigin: '50% 40%'}} />
      <div style={{position: 'absolute', left: 10, bottom: 10, padding: '3px 10px', background: 'rgba(5,5,5,0.82)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>FOTO: VIA SAYS</div>
    </div>
  );
};

/** Ambulance lines: Subang to each destination, drawn once the push-in has landed, with a dot riding each. */
const Lines: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const d = prog(t, LINES[0], LINES[1], CAMERA);
  const k = prog(t, LINES[0], LINES[0] + 0.3) * (1 - prog(t, SUM_FROM - 0.3, SUM_FROM));
  if (k <= 0) return null;
  const a = proj(SUBANG[0], SUBANG[1]);
  const ends = [SELAYANG, IJN].map((e) => proj(e[0], e[1]));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k, overflow: 'visible'}}>
      {ends.map((e, i) => {
        const x = mix(a.x, e.x, d);
        const y = mix(a.y, e.y, d);
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={x} y2={y} stroke={AMBER} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
            <circle cx={x} cy={y} r={14} fill={INK} stroke={AMBER} strokeWidth={5} />
          </g>
        );
      })}
    </svg>
  );
};

/** The helicopter and its rolling time chip, above the pins so no label covers them. */
const HeliLayer: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const fk = life(t, FLY[0] - 0.9, PUSH_FROM - 0.15, 0.5, 0.4); // all gone before the push-in's motion blur
  if (fk <= 0) return null;
  const a = proj(KOTA_BHARU[0], KOTA_BHARU[1]);
  const b = proj(SUBANG[0], SUBANG[1]);
  const p = prog(t, FLY[0], FLY[1], CAMERA);
  const pos = {x: mix(a.x, b.x, p), y: mix(a.y, b.y, p)};
  const head = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  return (
    <>
      <Heli x={pos.x} y={pos.y} head={head} k={fk} frame={frame} />
      <div style={{position: 'absolute', left: pos.x - 120, top: pos.y - 210}}>
        <TimeChip p={p} from={FLIGHT.minutes[0]} to={FLIGHT.minutes[1]} k={fk * prog(t, FLY[0] - 0.4, FLY[0], ARRIVE)} />
      </div>
    </>
  );
};

/** Map layer: green glow on HPUSM, the helicopter on its line, time labels, cargo chips, ambulance lines. */
const Over: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const g = life(t, GREEN[0] - 0.1, GREEN[1] + 0.8, 0.6, 0.8);
  const hp = proj(HPUSM[0], HPUSM[1]);
  const a = proj(KOTA_BHARU[0], KOTA_BHARU[1]);
  const b = proj(SUBANG[0], SUBANG[1]);
  const fk = life(t, FLY[0] - 0.9, PUSH_FROM - 0.15, 0.5, 0.4); // all gone before the push-in's motion blur
  const p = prog(t, FLY[0], FLY[1], CAMERA);
  const pos = {x: mix(a.x, b.x, p), y: mix(a.y, b.y, p)};
  const head = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  const cargoT = t - (FLY[0] - 0.8);
  // the pull-out is a long zoom: hide its smear behind a dark dip, text and pins stay on top
  const dip = prog(t, PULL_FROM + 0.5, PULL_FROM + 1.3, CAMERA) * (1 - prog(t, PULL_END - 1.3, PULL_END - 0.2, CAMERA));
  const dipPush = prog(t, PUSH_FROM + 0.1, PUSH_FROM + 0.7, CAMERA) * (1 - prog(t, PUSH_END - 1.0, PUSH_END - 0.1, CAMERA)); // same dark dip over the push-in
  return (
    <>
      {g > 0 && hp.visible ? (
        <div style={{position: 'absolute', left: hp.x - 260, top: hp.y - 260, width: 520, height: 520, borderRadius: '50%', opacity: g * (0.8 + 0.2 * Math.sin(frame * 0.12)), mixBlendMode: 'screen', background: `radial-gradient(circle, ${GREEN_C}CC 0%, ${GREEN_C}55 30%, ${GREEN_C}00 68%)`}} />
      ) : null}
      {Math.max(dip, dipPush) > 0 ? <div style={{position: 'absolute', inset: 0, background: '#050505', opacity: 0.93 * Math.max(dip, dipPush)}} /> : null}
      {fk > 0 ? (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: fk, overflow: 'visible'}}>
            <line x1={a.x} y1={a.y} x2={mix(a.x, b.x, p)} y2={mix(a.y, b.y, p)} stroke={AMBER} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" opacity={0.9} />
            <line x1={mix(a.x, b.x, p)} y1={mix(a.y, b.y, p)} x2={b.x} y2={b.y} stroke={INK} strokeWidth={2} strokeDasharray="4 12" opacity={0.35} />
          </svg>
          <div style={{position: 'absolute', left: a.x + 34, top: a.y + 58, opacity: fk, ...rise(prog(t, FLY[0] - 0.9, FLY[0] - 0.4, ARRIVE), 10)}}>
            <div style={{...chip, background: AMBER, color: '#050505', fontSize: 38, padding: '2px 12px'}}>{FLIGHT.depart}</div>
          </div>
          <div style={{position: 'absolute', right: 1080 - b.x + 34, top: b.y + 8, textAlign: 'right', opacity: fk * prog(t, FLY[1] - 0.4, FLY[1] + 0.1, ARRIVE)}}>
            <div style={{...chip, background: AMBER, color: '#050505', fontSize: 38, padding: '2px 12px'}}>{FLIGHT.arrive}</div>
          </div>
          <div style={{position: 'absolute', left: 56, top: 660, opacity: fk}}>
            <div style={{...kick, fontSize: 24, marginBottom: 10, lineHeight: 1.25, textShadow: SHADOW}}>{FLIGHT.craft}<br />BAWA ORGAN:</div>
            {FLIGHT.cargo.map((c, i) => {
              const v = prog(cargoT, i * 0.3, i * 0.3 + 0.4, ARRIVE);
              return (
                <div key={c} style={{...rise(v, 12), marginBottom: 10}}>
                  <span style={chip}>{c}</span>
                </div>
              );
            })}
          </div>
          <div style={{position: 'absolute', left: 56, top: 470, width: 400, ...said, fontSize: 44, textShadow: SHADOW, ...rise(life(t, DUR_LINE[0], DUR_LINE[1], 0.4, 0.3))}}>
            <span style={{color: AMBER}}>{FLIGHT.duration}</span>
          </div>
        </>
      ) : null}
      <Lines t={t} proj={proj} />
      <PhotoCard t={t} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));

export const aidil: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 193},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'B',
    kicker: 'KOTA BHARU, 19 NOV',
    big: [{w: 'ORGAN AIDIL', s: 'a'}, {w: 'KE SUBANG'}],
    sub: 'Bomba terbangkan organ dari Kota\u00A0Bharu.',
    bigSize: 138,
    hero: {kind: 'image', src: 'radar/aidil/cover_plate_lbl.jpg', w: 1080, top: 520},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'KHAMIS 19 NOV',
  headSize: 56,
  head: [
    [{w: 'Bomba terbangkan', s: 'b'}, {w: 'organ Aidil', s: 'a'}],
    [{w: 'dari Kota Bharu ke Subang.', s: 'b'}],
  ],
  brief: 'Penerbangan khas Bomba hantar hati, buah pinggang, mata dan tulang ke Subang.',
  pill: 'BOMBA',
  sources: ['Bahagian Udara JBPM (Facebook, 19 Nov) via Utusan dan Berita Harian', 'sinarharian.com.my (19 Nov)', 'says.com/my (19 Nov)', 'nst.com.my (6 Jul 2026)'],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'KOTA BHARU'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES.slice(0, 4), lit),
  mission: {tone: 'calm', target: HPUSM, land: LAND, area: 'KOTA BHARU', place: 'HPUSM, KUBANG KERIAN', region: 'KOTA BHARU, KELANTAN', time: '', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: PULL_FROM, ...LANDED},
    {t: PULL_END, ...ROUTE},
    {t: PUSH_FROM, ...ROUTE},
    {t: PUSH_END, ...KLANG},
    {t: DUR, ...KLANG, alt: KLANG.alt * 1.08},
  ],
  seals: [{place: 'Kelantan', from: 0.15, to: 2.75, style: 'orbit', tag: 'DERMA ORGAN'}],
  badges: [],
  pins: [
    {lat: HPUSM[0], lon: HPUSM[1], from: LAND - 0.3, to: PULL_FROM + 3.4, label: 'HPUSM', sub: 'KUBANG KERIAN, KOTA BHARU', tone: 'amber', side: 'left'},
    {lat: KOTA_BHARU[0], lon: KOTA_BHARU[1], from: PULL_FROM + 3.2, to: PUSH_FROM + 0.6, label: 'Kota Bharu', sub: 'LAPANGAN TERBANG', tone: 'amber', side: 'right'},
    {lat: SUBANG[0], lon: SUBANG[1], from: PULL_END - 0.6, to: SUM_FROM, label: 'Subang', sub: 'LAPANGAN TERBANG', tone: 'amber', side: 'right'},
    {lat: SELAYANG[0], lon: SELAYANG[1], from: LINES[1] - 0.2, to: SUM_FROM, label: 'Hospital Selayang', sub: FLIGHT.dest, tone: 'ink', side: 'left'},
    {lat: IJN[0], lon: IJN[1], from: LINES[1] - 0.2, to: SUM_FROM, label: 'IJN', sub: FLIGHT.dest, tone: 'ink', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'KELANTAN', at: 0.3},
      {name: 'KOTA BHARU', at: DIVE_FROM + 1.6},
      {name: 'KUBANG KERIAN', at: DIVE_FROM + 2.8},
    ],
    anchors: [],
    until: PULL_FROM,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BAHAGIAN UDARA JBPM (FACEBOOK, 19 NOV) VIA UTUSAN DAN BERITA HARIAN; SINAR HARIAN (19 NOV); SAYS (19 NOV); KKM VIA NST (6 JUL 2026). FOTO: VIA SAYS. KULIT: ILUSTRASI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: GREEN[0], sfx: 'ping', vol: 0.24},
    {at: PULL_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: FLY[0] + 0.2, sfx: 'flyby', vol: 0.4},
    {at: FLY[1], sfx: 'ping', vol: 0.34},
    {at: PUSH_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: PUSH_END + 0.2, sfx: 'ping', vol: 0.26},
  ],
};

export const RadarAidil = makeRadar(aidil);
