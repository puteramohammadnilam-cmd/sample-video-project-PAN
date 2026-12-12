// RADAR, 2 Nov 2026: the first two FA-50M of the RMAF landed at Kuantan air base on Sun 1 Nov, 3:38 pm. Facts:
// research/radar_fa50m_tiba_facts.md (TUDM Facebook via Bernama 1 Nov; Bernama, The Star 30-31 Okt). First real story on the
// full-stack template (demo/missionDemo.tsx): a tilted Asia globe opens on the whole ferry route (Sacheon, Jeju, Laoag, Labuan,
// Kuantan; stops real, lines between them illustrative), the pair flies it, then one seamless dive through whole Pahang
// (tools/state_tex.py dive) to the runway with mission readouts, landing title and lock-on, the real TUDM photo, and a closing
// summary board (known vs still undecided). Hero device: globe flight (none in the last 5). Cover B (the post before was A). Hero SFX: flyby.
import {Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {span} from './ui';
import DIVE from './fa50tiba/dive.json';

type LL = [number, number];
const SACHEON: LL = [35.0884, 128.0709]; // Sacheon airport (KAI plant beside it)
const JEJU: LL = [33.5071, 126.4916];
const LAOAG: LL = [18.1765, 120.5318];
const LABUAN: LL = [5.3024, 115.2506];
const KUANTAN: LL = [3.7756, 103.2092]; // runway, the dive target
const PATH = [SACHEON, JEJU, LAOAG, LABUAN, KUANTAN];

// whole route in the stage band; v2 (double check): the old pose put Sacheon under the series chip and the wingman flew
// across it at 4.5 s. Probe kept both jets 70 px clear of the chip (Sacheon 673,510; Laoag 584,669; Labuan 483,902; Kuantan 163,985)
const OPEN = {lat: 21, lon: 119, alt: 16000, tilt: 60, head: -6};
const LANDED = {lat: KUANTAN[0], lon: KUANTAN[1], alt: 6, tilt: 30, head: 0};
const FLY: [number, number] = [3.6, 7.6]; // departs as the series tag shrinks to its chip (TAG_CHIP 3.0-3.6 s): the big tag covers Sacheon
const DIVE_FROM = 8.7; // pins read on the still globe after the pair lands
const LAND = DIVE_FROM + 6.0; // diveRule: 16,000 km to 6 km is 2,667x, needs 0.75 · ln 2667 = 5.92 s
const TITLE_END = LAND + 2.4;
const PHOTO: [number, number] = [TITLE_END, TITLE_END + 2.6];
const SUM_FROM = PHOTO[1];

/** When the plane reaches a waypoint: the engine moves it by path length (along) on easeInOut time. */
const flat = (a: LL, b: LL) => Math.hypot(b[0] - a[0], (b[1] - a[1]) * Math.cos(((a[0] + b[0]) / 2) * (Math.PI / 180)));
const legs = PATH.slice(1).map((p, i) => flat(PATH[i], p));
const reach = (stop: number) => {
  const q = legs.slice(0, stop).reduce((a, b) => a + b, 0) / legs.reduce((a, b) => a + b, 0);
  const x = q < 0.5 ? Math.sqrt(q / 2) : 1 - Math.sqrt((1 - q) * 2) / 2;
  return FLY[0] + x * (FLY[1] - FLY[0]);
};

// v2: the question asks about the open gap (Khaled, 30 Okt: a second batch if testing satisfies, type and country undecided),
// so the summary is a known/unknown board and the premise is on screen before the ask. RM4 bil is Bernama/Star background, not Khaled.
const ASK = 'Pesawat apa patut Malaysia beli selepas ini?';
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Kos 18 pesawat hampir RM4 bilion', src: 'Bernama, The Star'},
    {text: 'Kumpulan kedua dipertimbang selepas ujian', src: 'Menteri Pertahanan'},
  ],
  unknown: ['Jenis pesawat dan negara asalnya'],
};
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const readS = (KNOWN.kind === 'known' ? [...KNOWN.known.map((r) => r.text), ...KNOWN.unknown].reduce((n, x) => n + words(x), 0) : 0) / 3 + words(ASK) / 3 + 0.6;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), readS) * 10) / 10;
const DUR = SUM_TO + 0.4;

const PATCHES = divePatches(DIVE as DiveSpec);
const ROUTE = {tex: 'fa50tiba/route.jpg', box: [92, -6, 140, 42] as [number, number, number, number]};

export const fa50Tiba: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'TUDM'},
  coverCard: {
    layout: 'B',
    kicker: 'KUANTAN, 1 NOV',
    big: [{w: 'FA-50M', s: 'a'}, {w: 'MENDARAT'}],
    sub: '2 jet pejuang pertama daripada 18, terbang dari Korea Selatan', // v2: v1 widowed 'Selatan'
    hero: {kind: 'image', src: 'radar/fa50tiba/arrival_1.jpg', w: 1600, top: 700},
  },
  dur: DUR,
  date: '01//NOV//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: '2 FA-50M pertama TUDM', s: 'b'}],
    [{w: 'mendarat di Kuantan,', s: 'a'}],
    [{w: '16 lagi hingga 2028', s: 'b'}],
  ],
  brief: 'Dari Sacheon, Korea Selatan, 29 Okt, transit di Jeju, Laoag dan Labuan. Garis laluan anggaran.',
  pill: 'Bernama',
  sources: ['bernama.com/bm/am/news.php?id=2628672', 'thestar.com.my (31 Okt)', 'bernama.com/en (30 Okt)'],
  barcode: ['PAKSI\\RADAR', '01.11.2026', 'KUANTAN'],
  patches: [WORLD, ROUTE, ...PATCHES],
  hl: maskHl(PATCHES, (t) => 0.4 * span(t, DIVE_FROM + 1.0, LAND + 0.4, 0.4)),
  mission: {tone: 'full', target: KUANTAN, land: LAND, place: 'PANGKALAN UDARA KUANTAN', region: 'PAHANG', time: '1 NOV, 15:38 WAKTU TEMPATAN'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: TITLE_END, ...LANDED},
    {t: DUR, ...LANDED, alt: LANDED.alt * 1.12},
  ],
  seals: [
    {place: 'Korea Selatan', from: 0.15, to: 2.75, style: 'fill'},
    {place: 'Malaysia', from: 0.15, to: 2.75, style: 'fill', lat: 5.3, lon: 116.8, size: 240}, // on Sabah, clear of the Kuantan pin
  ],
  badges: [],
  // v2: labels on the east side; the wingman flies west of the path on the southbound legs and crossed the left labels
  pins: [
    {lat: SACHEON[0], lon: SACHEON[1], from: 3.55, to: DIVE_FROM + 0.3, label: 'Sacheon', sub: '29 OKT', side: 'right', tone: 'ink', icon: 'emblem_korea_pd.svg'},
    {lat: LAOAG[0], lon: LAOAG[1], from: reach(2) - 0.2, to: DIVE_FROM + 0.3, label: 'Laoag', sub: 'FILIPINA, TRANSIT', side: 'right', tone: 'ink', icon: 'emblem_philippines_pd.svg'},
    {lat: LABUAN[0], lon: LABUAN[1], from: reach(3) - 0.2, to: DIVE_FROM + 0.3, label: 'Labuan', sub: 'BERLEPAS 1:45 PTG', side: 'right', tone: 'ink', icon: 'flag_malaysia_pd.svg'},
    {lat: KUANTAN[0], lon: KUANTAN[1], from: 2.6, to: DIVE_FROM + 0.3, label: 'Kuantan', sub: 'PANGKALAN UDARA TUDM', side: 'right'},
    {lat: KUANTAN[0], lon: KUANTAN[1], from: LAND - 0.3, to: TITLE_END + 0.2, label: 'FA-50M', sub: 'MENDARAT 3:38 PTG', side: 'right'},
  ],
  // no plane tag: the headline already says 2 FA-50M, and the tag's note line is under the 22 px label floor (the brief says the line is approximate)
  flights: [{path: PATH, from: FLY[0], to: FLY[1], hero: true, formation: true, fighter: true, hold: 0.3}],
  locator: {
    ladder: [
      {name: 'MALAYSIA', at: DIVE_FROM + 0.8},
      {name: 'PAHANG', at: DIVE_FROM + 2.2},
      {name: 'KUANTAN', at: DIVE_FROM + 3.6},
    ],
    anchors: [],
    until: DUR,
  },
  photo: {from: PHOTO[0], to: PHOTO[1], src: 'fa50_kuantan_tudm.jpg', tag: 'M58-01 DAN M58-02', credit: 'FOTO: TUDM', h: 760}, // v2: taller, less dead space (sides crop ~9%)
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: TUDM VIA BERNAMA (1 NOV); BERNAMA (26, 30 OKT); THE STAR (31 OKT). FOTO: TUDM. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: FLY[0] + 0.2, sfx: 'flyby', vol: 0.42},
    {at: reach(2), sfx: 'ping', vol: 0.3},
    {at: reach(3), sfx: 'ping', vol: 0.3},
    {at: FLY[1], sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: PHOTO[0], sfx: 'tear', vol: 0.3},
  ],
};

export const RadarFa50Tiba = makeRadar(fa50Tiba);
