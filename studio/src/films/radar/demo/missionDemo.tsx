// Mission-briefing demos (1 Nov 2026, user: "modern warfare / hitman intro mission... use fake stories"). FAKE stories, for
// mockups only: every frame carries a CONTOH chip. Each one: whole-state hold with the seal, a seamless dive (tools/state_tex.py),
// mission readouts + landing title + lock-on (tone tiers), then the story's own beats (drone orbit, dossier) and a closing
// summary chained from the four styles (summary/types.ts), picked by what the story has.
import React from 'react';
import {AMBER, MONO, Seg, span} from '../ui';
import {CamKey, CamPose} from '../globe';
import {Mission, OverlayProps, Story, makeRadar} from '../Radar';
import {WORLD} from '../card';
import {DIVE_HAZE, DIVE_MESH, DIVE_SHADE, DiveSpec, StateName, divePatches, diveRelief, maskHl, stateView} from '../states';
import {Dossier, DossierProps, dossierCues} from '../mission/Dossier';
import {orbit} from '../mission/orbit';
import {minSOf} from '../summary/fxSummary';
import {SummaryBeat} from '../summary/types';
import KINABALU from '../kinabalu/dive.json';
import SHAHALAM from '../demo_shahalam/dive.json';
import REMBAU from '../demo_rembau/dive.json';

const DIVE_FROM = 2.8; // whole-state hold (seal) ends
const TITLE_S = 2.4; // landing title card + pin hold before the next beat
const BEAT_S = 4.2;
const READ_WPS = 3; // feedback-reading-time: about 3 words a second
/** Same rule the engine checks (diveRule): a dive of Zx takes ≥ 0.75 · ln Z s. */
const diveS = (from: number, to: number) => Math.ceil(Math.max(2.4, 0.75 * Math.log(from / to)) * 10 + 1) / 10;

type DistOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type BeatData = DistOmit<SummaryBeat, 'from' | 'to'>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const beatWords = (b: BeatData): number => {
  if (b.kind === 'panel') return b.rows.reduce((n, r) => n + words(`${r.k} ${r.v}`), 0);
  if (b.kind === 'map') return b.places.reduce((n, p) => n + words(`${p.name} ${p.fact}`), 0);
  if (b.kind === 'log') return b.entries.reduce((n, e) => n + words(`${e.time} ${e.text}`), 0);
  return [...b.known.map((k) => k.text), ...b.unknown].reduce((n, s) => n + words(s), 0);
};
/** Each beat runs the longer of its own animation (minSOf) and the reading time of its words (plus the question on the last). */
const timeBeats = (beats: BeatData[], ask: string, start: number): SummaryBeat[] =>
  beats.reduce<SummaryBeat[]>((out, b, i) => {
    const last = i === beats.length - 1;
    const from = out.length ? out[out.length - 1].to : start;
    const anim = minSOf({...b, from: 0, to: 0} as SummaryBeat, last ? ask : undefined);
    const read = (beatWords(b) + (last ? words(ask) : 0)) / READ_WPS + 0.6;
    return [...out, {...b, from, to: from + Math.ceil(Math.max(anim, read) * 10) / 10} as SummaryBeat];
  }, []);

const Contoh: React.FC<OverlayProps> = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center'}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: AMBER, border: `2px solid ${AMBER}`, background: 'rgba(5,5,5,0.85)', padding: '6px 16px'}}>CONTOH · BUKAN BERITA SEBENAR</div>
  </div>
);

type Demo = {
  state: StateName;
  dive: DiveSpec;
  relief?: boolean;
  land: Omit<CamPose, 'lat' | 'lon'>; // landing height/tilt over the target
  mission: Omit<Mission, 'land' | 'target'>;
  pin: {label: string; sub: string};
  ladder: string[]; // under the date, after MALAYSIA and the state
  head: Seg[][];
  brief: string;
  orbitDeg?: number;
  night?: boolean;
  dossier?: Omit<DossierProps, 't' | 'from' | 'to'>;
  summary: {beats: BeatData[]; ask: string};
};

const makeDemo = (d: Demo): Story => {
  const [lat, lon] = d.dive.target;
  const open = stateView(d.state);
  const LAND = DIVE_FROM + diveS(open.alt, d.land.alt);
  const landPose = {lat, lon, ...d.land};
  const afterTitle = LAND + TITLE_S;
  const orbitEnd = d.orbitDeg ? afterTitle + BEAT_S : afterTitle;
  const dosFrom = orbitEnd + 0.2;
  const dosTo = d.dossier ? dosFrom + BEAT_S : dosFrom;
  const beats = timeBeats(d.summary.beats, d.summary.ask, dosTo + 0.2);
  const DUR = beats[beats.length - 1].to + 0.4;
  const hold: CamKey = {t: afterTitle, ...landPose}; // still under the title card and pin, then the orbit (if any) starts
  const orbitKeys: CamKey[] = d.orbitDeg ? orbit(landPose, afterTitle, orbitEnd, d.orbitDeg) : [];
  const last = orbitKeys.length ? orbitKeys[orbitKeys.length - 1] : hold;
  const patches = divePatches(d.dive);
  const lit = (t: number) => 0.4 * span(t, 0.2, LAND + 0.4, 0.4);
  const Overlay: React.FC<OverlayProps> = ({t}) => (d.dossier ? <Dossier {...d.dossier} t={t} from={dosFrom} to={dosTo} /> : null);
  return {
    motion: 'grammar',
    look: 'v2',
    stage: 'tall',
    intro: 'calm',
    map: 'hd',
    label: {series: 'RADAR', topic: 'Contoh'},
    dur: DUR,
    date: '01//NOV//2026',
    tag: 'CONTOH',
    headSize: 60,
    head: d.head,
    brief: d.brief,
    pill: 'CONTOH',
    sources: ['CONTOH SAHAJA, BUKAN BERITA', 'Imej satelit: Esri, Maxar, Earthstar', ...(d.night ? ['Cahaya malam: NASA GIBS (VIIRS Black Marble)'] : [])],
    barcode: ['PAKSI\\RADAR', 'CONTOH', d.mission.place],
    patches: [WORLD, ...patches],
    hl: maskHl(patches, lit),
    relief: d.relief ? diveRelief(d.dive) : undefined,
    shade: d.relief ? DIVE_SHADE : undefined,
    haze: DIVE_HAZE,
    mesh: DIVE_MESH,
    night: d.night ? () => 1 : undefined,
    mission: {...d.mission, target: [lat, lon], land: LAND},
    cam: [{t: 0, ...open}, {t: DIVE_FROM, ...open}, {t: LAND, ...landPose, pan: 0.35}, hold, ...orbitKeys, {...last, t: DUR, alt: last.alt * 1.12}],
    fillAlt: [8, 3000],
    seals: [{place: d.state, from: 0.15, to: 2.75, style: 'fill'}],
    badges: [],
    pins: [{lat, lon, from: LAND - 0.3, to: afterTitle + 0.2, label: d.pin.label, sub: d.pin.sub, tone: 'amber', side: 'right'}],
    locator: {ladder: [{name: 'MALAYSIA', at: 0.2}, {name: d.state.toUpperCase(), at: 0.6}, ...d.ladder.map((name, i) => ({name, at: DIVE_FROM + 1.2 + i * 1.2}))], anchors: [], until: DUR},
    overlay: Overlay,
    top: Contoh,
    summary: {
      beats,
      ask: d.summary.ask,
      contoh: true,
      credit: `CONTOH SAHAJA. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS${d.night ? '. CAHAYA MALAM: NASA GIBS' : ''}`,
    },
    cues: [
      {at: 0.4, sfx: 'whoosh', vol: 0.3},
      {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
      ...(d.dossier ? dossierCues({from: dosFrom, rows: d.dossier.rows, stamp: d.dossier.stamp}) : []),
    ],
  };
};

/** Day, mountain, full tone: relief, drone orbit, project dossier; summary panel → known (gaps first, then the question). */
export const demoDay = makeDemo({
  state: 'Sabah',
  dive: KINABALU as DiveSpec,
  relief: true,
  land: {alt: 9, tilt: 34, head: 0},
  mission: {tone: 'full', place: 'GUNUNG KINABALU', region: 'SABAH', time: '1 NOV, 09:14 WAKTU TEMPATAN'},
  pin: {label: 'Sayat-Sayat', sub: 'TAPAK CONTOH'},
  ladder: ['RANAU', 'SAYAT-SAYAT'],
  head: [[{w: 'Stesen cuaca baharu', s: 'b'}], [{w: 'dekat puncak Kinabalu,', s: 'a'}], [{w: 'kos RM12 juta', s: 'b'}]],
  brief: 'Contoh sahaja: cerita rekaan untuk menguji gaya taklimat peta.',
  orbitDeg: 28,
  dossier: {
    kind: 'PROJEK',
    title: 'STESEN CUACA SAYAT-SAYAT',
    img: {src: 'radar/demo_mission/day_site.jpg', credit: 'IMEJ SATELIT: ESRI, MAXAR', crop: [0.5, 0.5]}, // 600 px crop: a full dive texture in the DOM eats GPU memory
    rows: [
      {k: 'KOS', v: 'RM12 juta', src: 'CONTOH'},
      {k: 'SIAP', v: '2027', src: 'CONTOH'},
      {k: 'KETINGGIAN', v: '3,676 m', src: 'DEM SRTM'},
    ],
    stamp: 'BELUM DILULUSKAN',
  },
  summary: {
    beats: [
      {kind: 'panel', rows: [{k: 'APA', v: 'Stesen cuaca altitud tinggi', src: 'CONTOH'}, {k: 'SIAPA', v: 'Agensi Contoh', src: 'CONTOH'}, {k: 'BILA', v: 'Siap 2027', src: 'CONTOH'}, {k: 'KOS', v: 'RM12 juta', src: 'CONTOH'}]},
      {kind: 'known', known: [{text: 'Kos RM12 juta', src: 'Agensi Contoh'}], unknown: ['Bila kelulusan diberi', 'Siapa pantau pembinaan']},
    ],
    ask: 'Siapa patut pantau projek di puncak?',
  },
});

/** Night, city, full tone: real NASA night lights, company dossier; summary map → log → known (all three styles chained). */
export const demoNight = makeDemo({
  state: 'Selangor',
  dive: SHAHALAM as DiveSpec,
  land: {alt: 6, tilt: 30, head: 0},
  night: true,
  mission: {tone: 'full', place: 'KAWASAN PERINDUSTRIAN', region: 'SHAH ALAM, SELANGOR', time: '1 NOV, 02:40 WAKTU TEMPATAN'},
  pin: {label: 'Kilang', sub: 'SERBUAN CONTOH'},
  ladder: ['SHAH ALAM'], // a long last step runs under the series tag
  head: [[{w: 'Kilang haram diserbu', s: 'b'}], [{w: 'di Shah Alam, 2:40 pagi,', s: 'a'}], [{w: '42 pekerja ditahan', s: 'b'}]],
  brief: 'Contoh sahaja: cerita rekaan untuk menguji gaya malam.',
  dossier: {
    kind: 'SYARIKAT',
    title: 'SYARIKAT CONTOH SDN BHD',
    img: {src: 'radar/demo_mission/night_site.jpg', credit: 'IMEJ SATELIT: ESRI, MAXAR', crop: [0.5, 0.5]},
    rows: [
      {k: 'DITUBUHKAN', v: '2019', src: 'SSM (CONTOH)'},
      {k: 'LESEN KILANG', v: 'Tiada', src: 'MBSA (CONTOH)'},
      {k: 'PEKERJA DITAHAN', v: '42', src: 'POLIS (CONTOH)'},
    ],
    stamp: 'TIADA LESEN',
  },
  summary: {
    beats: [
      {
        kind: 'map',
        time: '2:40 PAGI',
        places: [
          {lat: 3.0256, lon: 101.5397, name: 'SYARIKAT CONTOH SDN BHD', fact: 'Kilang tanpa lesen diserbu', src: 'Polis (CONTOH)'},
          {lat: 3.0268, lon: 101.536, name: 'BALAI POLIS', fact: '42 pekerja ditahan', src: 'Polis (CONTOH)'}, // fake places near the site (summaryRule layout-checked)
          {lat: 3.0236, lon: 101.5428, name: 'PEJABAT MBSA', fact: 'Tiada lesen kilang', src: 'MBSA (CONTOH)'},
        ],
      },
      {
        kind: 'log',
        entries: [
          {time: '02:40', text: 'Polis serbu kilang'},
          {time: '03:15', text: '42 pekerja ditahan'},
          {time: '09:00', text: 'MBSA: kilang tiada lesen'},
          {time: 'SEKARANG', text: 'Pemilik masih dicari', live: true},
        ],
        sources: 'Polis (CONTOH) · MBSA (CONTOH)',
      },
      {kind: 'known', known: [{text: '42 pekerja ditahan', src: 'Polis'}, {text: 'Kilang tiada lesen kilang', src: 'MBSA'}], unknown: ['Siapa pemilik kilang', 'Bila pemilik akan didakwa']},
    ],
    ask: 'Siapa patut semak kilang tanpa lesen?',
  },
});

/** Calm tone (disasters, deaths, victims): readouts and title only, no lock-on, no dossier; one plain panel. */
export const demoCalm = makeDemo({
  state: 'Negeri Sembilan',
  dive: REMBAU as DiveSpec,
  relief: true,
  land: {alt: 7, tilt: 28, head: 0},
  mission: {tone: 'calm', place: 'REMBAU', region: 'NEGERI SEMBILAN', time: '1 NOV, 16:20 WAKTU TEMPATAN'},
  pin: {label: 'Gudang', sub: 'KEBAKARAN CONTOH'},
  ladder: ['REMBAU'],
  head: [[{w: 'Gudang terbakar', s: 'b'}], [{w: 'di Rembau,', s: 'a'}], [{w: 'tiada mangsa', s: 'b'}]],
  brief: 'Contoh sahaja: nada tenang untuk berita bencana.',
  summary: {
    beats: [{kind: 'panel', rows: [{k: 'APA', v: 'Gudang terbakar', src: 'CONTOH'}, {k: 'MANGSA', v: 'Tiada', src: 'CONTOH'}, {k: 'PUNCA', v: 'Masih disiasat', src: 'CONTOH'}]}],
    ask: 'Bila patut punca kebakaran diumumkan?',
  },
});

export const RadarDemoDay = makeRadar(demoDay);
export const RadarDemoNight = makeRadar(demoNight);
export const RadarDemoCalm = makeRadar(demoCalm);
