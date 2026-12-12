// RADAR, Fri 27 Nov 2026: tower T313 on the Kolopis-Segaliud 275 kV line fell in Ranau early Thu 26 Nov (fault detected 6.04
// am); both circuits affected; 153,599 pelanggan in seven east-coast districts (SESB) on rationing, effects limited to 1 to 2
// hours; SESB targets full restoration 2 Dis (CEO: by 3 Dis at the latest, site conditions). Same line, another tower: 13 Sep
// 2025. Second corridor (Southern Link) still being built. Facts + Fable fixes: research/radar_sabahblackout_*.md,
// research/plan_sabahblackout_advisor.md. Order (Fable): head, help card, restore dates, map (why), SPM, context, question.
// Map: real OSM 275 kV line (sabahblackout/line.ts), seven SESB districts lit (geoBoundaries ADM2), tower area APPROXIMATE.
// Hero = new family "grid line": the real line drawn west to east, broken at the tower area, east half grey dashed.
// Kit tactical 235. Cover A. Closing question needs the user's OK.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {stateView, statePatch} from './states';
import {CTX, HELP, LINE_CUES, LineLayer, ListCard, MAPB, MapText, S, WHEN} from './sabahblackout/Beats';
import {life} from './sbpkk/Beats';

export const ASK = 'Bila patut laluan elektrik kedua ke pantai timur Sabah siap?';

const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Sabah');
const drift = (p: typeof OPEN, k: number) => ({...p, alt: p.alt * (1 - 0.05 * k)});
const LINEV = pose(5.84, 116.98, 235, 640); // line mid-frame, clear of the kicker and the low text // Kolopis to Segaliud (183 km) across ~850 px

// ---------- timeline (story seconds) ----------
const SEAL_TO = 3.7;
const CARDS_FROM = 9.8; // head (13 words) + brief (11) read by now
const HELP_TO = CARDS_FROM + HELP.dur;
const WHEN_TO = HELP_TO + WHEN.dur;
const MAP_FROM = WHEN_TO;
const MOVE_TO = MAP_FROM + 2.6;
const LINE_FROM = MAP_FROM + 0.4; // the line draws as the first map sentence lands (Fable stills S2)
const MAP_TO = Math.max(MAP_FROM + MAPB.dur, LINE_FROM + LINE_CUES.tower + 2.6);
const CTX_TO = MAP_TO + CTX.dur; // SPM card cut for length (Fable SHOULD 4): SPM is in the caption
const SUM_FROM = CTX_TO;
const SUM_S = 9.0; // two summary rows + the question read in full (Fable stills MUST 4)
const DUR = Math.round((SUM_FROM + SUM_S) * 20) / 20;

// ---------- map: Sabah, seven SESB districts lit (Kalabakan, Telupid not lit) ----------
const MASK = 'states/sabahblackout_mask.png';
const SAB = {...statePatch('Sabah'), maskA: MASK, maskB: 'states/sabah_mask.png'};
const distLit = (t: number) =>
  0.34 * prog(t, 1.0, 1.8, ARRIVE) * (1 - prog(t, CARDS_FROM, CARDS_FROM + 0.6, LEAVE)) + 0.14 * prog(t, MAP_FROM + 0.4, MAP_FROM + 1.2, ARRIVE) * (1 - prog(t, MAP_TO - 0.4, MAP_TO + 0.2, LEAVE)); // dimmer under the power line (Fable stills MUST 1)
const HL: Record<string, (t: number) => number> = {[MASK]: distLit, 'states/sabah_mask.png': () => 0.06};

const TOWNS: [string, number, number][] = [
  ['SANDAKAN', 5.8394, 118.1172],
  ['LAHAD DATU', 5.0268, 118.327],
  ['SEMPORNA', 4.4818, 118.611],
  ['TAWAU', 4.2448, 117.8911],
];

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrimA = life(t, CARDS_FROM - 0.1, MAP_FROM + 0.3, 0.5, 0.5);
  const scrimB = life(t, MAP_TO - 0.1, SUM_FROM + 0.2, 0.5, 0.35);
  const dk = life(t, SEAL_TO + 0.2, CARDS_FROM, 0.45, 0.3);
  return (
    <>
      {dk > 0 ? (
        <div style={{position: 'absolute', left: 112, top: 412, opacity: dk, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: '#F2F0E8', background: 'rgba(5,5,5,0.85)', padding: '6px 12px'}}>{S.districts}</div>
      ) : null}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: Math.max(scrimA, scrimB)}} />
      <ListCard t={t} from={CARDS_FROM} to={HELP_TO} k={S.helpK} lines={S.help} st={HELP.st} src={S.helpSrc} amber={1} />
      <ListCard t={t} from={HELP_TO} to={WHEN_TO} k={S.whenK} lines={S.when} st={WHEN.st} src={S.whenSrc} stamp={S.asOf} />
      <MapText t={t} from={MAP_FROM} to={MAP_TO} />
      <ListCard t={t} from={MAP_TO} to={CTX_TO} k={S.ctxK} lines={S.ctx} st={CTX.st} src={S.ctxSrc} stamp={S.ctxNote} stampAt={1} />
    </>
  );
};
const Over: React.FC<OverlayProps> = ({t, proj}) => <LineLayer t={t} proj={proj} from={LINE_FROM} to={MAP_TO} />;

export const sabahblackout: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 235},
  label: {series: 'RADAR', topic: 'Sabah'},
  coverCard: {
    layout: 'A',
    kicker: 'PANTAI TIMUR SABAH, 26 NOV',
    big: [{w: 'ELEKTRIK'}, {w: 'DICATU', s: 'a'}],
    bigSize: 150,
    sub: '153,599 pelanggan, 7 daerah pantai timur Sabah. SESB sasar pulih 2 Dis.',
    hero: {kind: 'map', pose: {...OPEN, alt: OPEN.alt * 0.92}, hl: {[MASK]: 0.36, 'states/sabah_mask.png': 0.06}},
  },
  dur: DUR,
  date: '26//NOV//2026',
  tag: 'SESB, SETAKAT MALAM KHAMIS 26 NOV',
  headSize: 52,
  head: [[{w: '153,599 pelanggan', s: 'a'}], [{w: 'di pantai timur Sabah terjejas', s: 'b'}], [{w: 'bila satu menara elektrik tumbang.', s: 'b'}]],
  brief: 'Elektrik dicatu sejak petang Khamis. SESB sasar pulih penuh 2 Dis.',
  brief2: {at: CARDS_FROM, text: 'Jadual catuan ada di Facebook Sabah Electricity Careline.'}, // pinned for anyone who leaves early (Fable SHOULD 3)
  pill: 'BERNAMA',
  sources: ['bernama.com (26 Nov 2026)', 'thestar.com.my (26 Nov 2026, 12 Jun 2026)', 'sabahmedia.com (26 Nov 2026)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'SABAH'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, SAB],
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: SEAL_TO, ...OPEN},
    {t: MAP_FROM, ...drift(OPEN, 0.6)},
    {t: MOVE_TO, ...LINEV},
    {t: DUR, ...drift(LINEV, 1)},
  ],
  seals: [{place: 'Sabah', from: 0.15, to: SEAL_TO, style: 'orbit', name: 'SABAH'}],
  badges: [],
  pins: [
    ...TOWNS.map(([label, lat, lon]) => ({lat, lon, from: SEAL_TO + 0.3, to: CARDS_FROM, label, tone: 'ink' as const})), // gone before the cards (Fable stills MUST 6)
  ],
  overlay: Over,
  top: Top,
  summary: {
    beats: [
      {
        kind: 'known',
        from: SUM_FROM,
        to: SUM_FROM + SUM_S,
        known: [{text: 'SESB umum sasaran pulih penuh 2 Dis. CEO kata paling lewat 3 Dis.', src: 'SESB, 26 NOV'}],
        unknown: ['Bila laluan kedua akan sambung dua pantai. Bahagian pertama dijadual siap Sept 2028.'],
      },
    ],
    ask: ASK,
    credit: 'SUMBER: SABAH ELECTRICITY (BERNAMA, THE STAR, SABAH MEDIA, 26 NOV 2026); JPN SABAH (BERNAMA); BORNEO POST (14 SEP 2025); THE STAR (12 JUN 2026). TALIAN 275 kV: © PENYUMBANG OPENSTREETMAP. DAERAH: GEOBOUNDARIES. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: 1.0, sfx: 'pin', vol: 0.16},
    {at: CARDS_FROM, sfx: 'cut', vol: 0.16},
    ...HELP.st.map((s) => ({at: CARDS_FROM + s, sfx: 'tick', vol: 0.12})),
    {at: HELP_TO, sfx: 'cut', vol: 0.16},
    ...WHEN.st.map((s) => ({at: HELP_TO + s, sfx: 'tick', vol: 0.12})),
    {at: MAP_FROM + 0.1, sfx: 'whoosh', vol: 0.2},
    {at: LINE_FROM + LINE_CUES.tower, sfx: 'hit', vol: 0.2}, // hero SFX: hit as the line breaks at the tower area
    {at: MAP_TO, sfx: 'cut', vol: 0.16},
    ...CTX.st.map((s) => ({at: MAP_TO + s, sfx: 'tick', vol: 0.12})),
  ],
};

export const RadarSabahBlackout = makeRadar(sabahblackout);
