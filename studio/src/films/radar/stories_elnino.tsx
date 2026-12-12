// FOKUS, built Fri 4 Dis 2026 morning (user pick #21 from the 07:31 recent-news list; Fable plan, closing question C): WMO (3 Dis)
// says this El Nino is the strongest since modern records began in 1950; MET Malaysia (17 Nov) rates it 'sangat kuat', effects on
// Malaysia from Jan 2027, possibly to Mei 2027. Johor: 13 water treatment plants in 5 districts at risk (Bernama 23 Nov, Star 4 Dis).
// Facts research/fokus_elnino_facts.md + research/elnino_src/. Hero: globe flight (NOAA CPC relative SST anomaly, week of 25 Nov,
// draped on the globe; camera move only, no arcs) + season strip. Cover C (SST globe). Kit tactical 263.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {SANS} from '../../lib/fonts';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {AMBER, MONO} from './ui';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ACT_CUES, ACT_S, ActBeat, ASK, JOHOR_CUES, JOHOR_S, JohorBeat, OTHER_CUES, OTHER_S, OtherBeat, RANK_CUES, RANK_S, RankBeat, S,
  STRIP_CUES, STRIP_S, StripBeat,
} from './elnino/Beats';

const PAC = {lat: -7, lon: -138, alt: 26000, tilt: 0, head: 0}; // Nino 3.4 box centred, above the text block
const MY_FAR = {lat: -4, lon: 112 - 360, alt: 26000, tilt: 0, head: 0};
const MY_VIEW = {lat: 1.4, lon: 109.5 - 360, alt: 8400, tilt: 0, head: 0};
const PAC_HOLD = 3.6; // head block read on the still Pacific
const WEST = PAC_HOLD + 3.2; // pan west along the equator
const LAND = WEST + 2.6; // close in on Malaysia (5x)
const SEAL_TO = LAND + 2.8;
const RANK_AT = SEAL_TO;
const STRIP_AT = RANK_AT + RANK_S;
const JOHOR_AT = STRIP_AT + STRIP_S;
const OTHER_AT = JOHOR_AT + JOHOR_S;
const ACT_AT = OTHER_AT + OTHER_S;
const SUM_FROM = ACT_AT + ACT_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'El Nino sangat kuat, dijangka berterusan hingga Mei 2027.', src: 'MET MALAYSIA, 17 NOV; WMO, 3 DIS'},
    {text: 'Johor ada jawatankuasa khas El Nino dan banjir, bermesyuarat setiap minggu sejak Okt.', src: 'EXCO JOHOR VIA THE STAR, 4 DIS'},
  ],
  unknown: ['Sama ada catuan air perlu. Setakat 4 Dis, kami belum jumpa pengumuman catuan.', 'Berapa panas sebenar musim kering nanti.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {WEST, LAND, RANK_AT, STRIP_AT, JOHOR_AT, OTHER_AT, ACT_AT, SUM_FROM, DUR};

// Nino 3.4 box (5S-5N, 170W-120W) on the real NOAA field, with its reading; fades as the camera leaves the Pacific
const NINO: [number, number][] = [[5, -170], [5, -120], [-5, -120], [-5, -170]];
const Under: React.FC<OverlayProps> = ({t, proj}) => {
  const k = prog(t, 0.6, 1.2, ARRIVE) * (1 - prog(t, PAC_HOLD + 0.2, PAC_HOLD + 0.9, LEAVE));
  if (k <= 0) return null;
  const pts = NINO.map(([la, lo]) => proj(la, lo));
  if (pts.some((p) => !p.visible)) return null;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polygon points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#F2F0E8" strokeWidth={4} strokeDasharray="14 10" />
      </svg>
      <div style={{position: 'absolute', left: (x0 + x1) / 2 - 300, top: y1 + 24, width: 600, textAlign: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, color: AMBER, letterSpacing: -2, textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>+2.4°C</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: '#F2F0E8', textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>lebih panas daripada biasa</div>
      </div>
      <div style={{position: 'absolute', left: (x0 + x1) / 2 - 250, top: y1 + 176, width: 500, padding: '10px 0', background: 'rgba(5,5,5,0.78)', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#F2F0E8', textShadow: '0 2px 10px rgba(0,0,0,0.9)'}}>
        KAWASAN PANTAUAN NIÑO 3.4, PASIFIK
        <br />
        <span style={{color: '#A9A8A2'}}>SUMBER: NOAA CPC, MINGGU BERPUSAT 25 NOV</span>
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, RANK_AT - 0.3, RANK_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <RankBeat T={t - RANK_AT} />
      <StripBeat T={t - STRIP_AT} />
      <JohorBeat T={t - JOHOR_AT} />
      <OtherBeat T={t - OTHER_AT} />
      <ActBeat T={t - ACT_AT} />
    </>
  );
};

export const elnino: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 263},
  label: {series: 'FOKUS', topic: 'Cuaca'},
  coverCard: {
    layout: 'C',
    kicker: 'WMO, KHAMIS 3 DIS. MET MALAYSIA, 17 NOV',
    big: [{w: 'WMO: EL NINO TERKUAT', s: 'a'}, {w: '\nSEJAK 1950'}],
    bigSize: 92,
    sub: 'MET: Malaysia rasa seawal Januari, boleh berlarutan hingga Mei 2027.',
    hero: {kind: 'map', pose: PAC, hl: {sst: 1}},
  },
  dur: DUR,
  date: '04//DIS//2026',
  tag: 'WMO DAN MET MALAYSIA',
  headSize: 56,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'MET',
  sources: [
    'wmo.int (3 Dis): El Nino terkuat sejak rekod moden 1950, peluang berterusan',
    'met.gov.my: Status ENSO (17 Nov), Tinjauan Cuaca Jangka Panjang (5 Nov)',
    'cpc.ncep.noaa.gov: anomali relatif suhu permukaan laut, minggu 25 Nov',
    'bernama.com (23 Nov), thestar.com.my (4 Dis): Exco Johor, KSU Kementerian Pertanian',
    'businesstoday.com.my (20 Nov): Exco Selangor, empangan',
  ],
  barcode: ['PAKSI\\FOKUS', '04.12.2026', 'CUACA'],
  patches: [WORLD, {tex: 'elnino/sst_pac.jpg', box: [120, -30, 280, 30], show: 'sst'}],
  hl: {sst: (t) => 1 - prog(t, WEST + 0.4, LAND - 0.2, LEAVE)},
  // Malaysia lon unwrapped (-248) so the flight goes west across the Pacific; camAt blends raw lon
  cam: [
    {t: 0, ...PAC},
    {t: PAC_HOLD, ...PAC},
    {t: WEST, ...MY_FAR},
    {t: LAND, ...MY_VIEW},
    {t: DUR, ...MY_VIEW, alt: 7600},
  ],
  seals: [{place: 'Malaysia', from: LAND, to: SEAL_TO, style: 'fill', tag: 'MET: KESAN SEAWAL JANUARI'}],
  badges: [],
  pins: [],
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: WMO, MET MALAYSIA, NOAA CPC, BERNAMA, THE STAR, BUSINESS TODAY. PETA SUHU LAUT: NOAA CPC',
  },
  cues: [
    {at: 0.7, sfx: 'ping', vol: 0.2},
    {at: PAC_HOLD + 0.1, sfx: 'whoosh', vol: 0.22},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: RANK_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: RANK_AT + RANK_CUES.a, sfx: 'tick', vol: 0.14},
    {at: RANK_AT + RANK_CUES.b + 0.5, sfx: 'hit', vol: 0.2},
    {at: STRIP_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: STRIP_AT + STRIP_CUES.band, sfx: 'whoosh', vol: 0.14},
    {at: STRIP_AT + STRIP_CUES.b, sfx: 'tick', vol: 0.14},
    {at: STRIP_AT + STRIP_CUES.c + 0.5, sfx: 'tick', vol: 0.14},
    {at: JOHOR_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: JOHOR_AT + JOHOR_CUES.chips, sfx: 'tick', vol: 0.14},
    {at: JOHOR_AT + JOHOR_CUES.b, sfx: 'tick', vol: 0.14},
    {at: OTHER_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: OTHER_AT + OTHER_CUES.b, sfx: 'tick', vol: 0.14},
    {at: ACT_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...ACT_CUES.map((a) => ({at: ACT_AT + a + 0.3, sfx: 'tick', vol: 0.13})),
  ],
};

export const FokusElNino = makeRadar(elnino);
