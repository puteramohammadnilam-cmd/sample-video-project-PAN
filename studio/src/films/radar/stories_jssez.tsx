// RADAR, Fri 27 Nov 2026: launch of the JS-SEZ master plan postponed again. MB Johor Onn Hafiz Ghazi in the DUN (Budget 2027
// wind-up, Jumaat 27 Nov): document ready since March, launch cannot happen this year, no new date (Sinar, The Star, FMT).
// Economy Minister Akmal Nasrullah, statement to Bernama (FMT 12:48): final coordination with Singapore, launch expected early
// next year; JS-SEZ a key agenda item at next week's Leaders' Retreat. Plan + Fable fixes: research/plan_jssez*.md.
// Order: head (both sides by 9.5 s), map (what JS-SEZ is), hero track (30 Mac -> Disember -> awal 2027), voices, known/unknown + question.
// Hero = calendar family (once in the last 5): struck date cards + dashed expectation card. Kit stealth 237. Cover B.
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {stateView, statePatch} from './states';
import {MAP_S, MapText, TRACK, TrackCard, VOICES, VoiceCards, ZONES, ZONE_DOT, ZoneLayer} from './jssez/Beats';
import {life} from './sbpkk/Beats';

export const ASK = 'Siapa patut jelaskan sebab pelan induk ini ditangguh lagi?';

const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Johor');
const ZONEV = pose(1.5285, 103.895, 120, 640); // Sedenak ~y 470, Singapore south coast ~y 880, Desaru x ~880
const drift = (p: typeof OPEN, k: number) => ({...p, alt: p.alt * (1 - 0.05 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 3.7;
const MIN_AT = 5.6; // minister's line retypes the brief
const MOVE_FROM = 6.4;
const MAP_FROM = 9.6; // camera settled on the zones; Singapore seal 2.6 s+ on a still camera
const MOVE_TO = MAP_FROM - 0.2;
const MAP_TO = MAP_FROM + MAP_S;
const TRACK_TO = MAP_TO + TRACK.dur;
const VOICES_TO = TRACK_TO + VOICES.dur;
const SUM_FROM = VOICES_TO;
const SUM_S = 10;
const DUR = Math.round((SUM_FROM + SUM_S) * 20) / 20;

const SAT = {tex: 'jssez_sat.jpg', box: [103.45, 1.18, 104.36, 1.8] as [number, number, number, number]};
const JOHOR = statePatch('Johor');
const HL: Record<string, (t: number) => number> = {'states/johor_mask.png': (t) => 0.3 * life(t, 0.9, 7.2, 0.8, 0.8) + 0.06 * (1 - life(t, 6.4, 99, 0.8, 0.01))}; // gone before the HD patch edge shows (Fable stills)

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, MAP_TO - 0.1, SUM_FROM + 0.2, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: scrim}} />
      <MapText t={t} from={MAP_FROM} to={MAP_TO} />
      <TrackCard t={t} from={MAP_TO} to={TRACK_TO} />
      <VoiceCards t={t} from={TRACK_TO} to={VOICES_TO} />
    </>
  );
};
const Over: React.FC<OverlayProps> = ({t, proj}) => <ZoneLayer t={t} proj={proj} from={MAP_FROM} to={MAP_TO} />;

export const jssez: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 237},
  label: {series: 'RADAR', topic: 'Johor'},
  coverCard: {
    layout: 'B',
    kicker: 'PELAN INDUK JS-SEZ, 27 NOV',
    big: [{w: 'DITANGGUH'}, {w: 'LAGI', s: 'a'}],
    bigSize: 150,
    sub: 'Siap seawal Mac, kata MB Johor. Menteri Ekonomi: dijangka awal\u00a02027.',
    hero: {kind: 'map', pose: pose(1.43, 103.79, 48, 1180), hl: {'states/johor_mask.png': 0.12}},
  },
  dur: DUR,
  date: '27//NOV//2026',
  tag: 'SINAR HARIAN, FMT, 27 NOV',
  headSize: 56,
  head: [[{w: 'JS-SEZ: pelancaran pelan induk', s: 'b'}], [{w: 'ditangguh sekali lagi.', s: 'a'}]],
  brief: 'MB Johor kata dokumen itu sudah siap seawal Mac.',
  brief2: {at: MIN_AT, text: 'Menteri Ekonomi kata pelancaran dijangka awal tahun depan.'},
  pill: 'SINAR HARIAN, FMT',
  sources: ['sinarharian.com.my (27 Nov 2026)', 'freemalaysiatoday.com (27 Nov 2026)', 'thestar.com.my (27 Nov 2026)', 'berita.rtm.gov.my (Julai 2026)', 'mida.gov.my'],
  barcode: ['PAKSI\\RADAR', '27.11.2026', 'JOHOR'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, JOHOR, SAT],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: SEAL_TO, ...OPEN},
    {t: MOVE_FROM, ...drift(OPEN, 0.5)},
    {t: MOVE_TO, ...ZONEV, pan: 0.35},
    {t: DUR, ...drift(ZONEV, 1)},
  ],
  seals: [
    {place: 'Johor', from: 0.15, to: SEAL_TO, style: 'orbit', name: 'JOHOR'},
    {place: 'Singapura', from: MAP_FROM + 0.2, to: MAP_TO - 0.1, lat: 1.36, lon: 103.82, size: 120, name: 'SINGAPURA'},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [
      {
        kind: 'known',
        from: SUM_FROM,
        to: SUM_FROM + SUM_S,
        known: [{text: 'JS-SEZ jadi agenda utama pertemuan tahunan pemimpin Malaysia dan Singapura minggu depan.', src: 'MENTERI EKONOMI, FMT 27 NOV'}],
        unknown: ['Sebab rasmi penangguhan kali ini, dan tarikh tepat pelancaran.'],
      },
    ],
    ask: ASK,
    credit: 'SUMBER: SINAR HARIAN, THE STAR, FMT (27 NOV 2026); BERITA RTM (2026); MIDA. ZON: PETA ENTERPRISE SINGAPORE (2025), LOKASI ANGGARAN. FOTO: SINAR HARIAN; WIKIMEDIA COMMONS. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: 1.0, sfx: 'pin', vol: 0.16},
    {at: MOVE_FROM + 0.1, sfx: 'whoosh', vol: 0.18},
    ...ZONES.map((_, i) => ({at: MAP_FROM + 0.3 + i * ZONE_DOT, sfx: 'tick', vol: 0.08})),
    ...TRACK.card.slice(0, 2).map((c) => ({at: MAP_TO + c + TRACK.strike, sfx: 'tick', vol: 0.16})),
    {at: MAP_TO + TRACK.card[2] + 0.1, sfx: 'type', vol: 0.18}, // hero SFX: typed sound on the dashed AWAL 2027 card
    ...VOICES.st.map((s) => ({at: TRACK_TO + s, sfx: 'tick', vol: 0.12})),
  ],
};

export const RadarJsSez = makeRadar(jssez);
