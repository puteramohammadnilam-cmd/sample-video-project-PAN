import {SEASIA, WORLD} from '../radar/card';
import {EducationProp} from './Emblem';
import {IntroSpec, makeKupasIntro} from './KupasIntro';

// PAKSI KUPAS: PISA, part 4 intro. The lock-on is MOE Singapore (1 North Buona Vista Drive, OSM): the neighbour ranked 2nd.
// Intel: Singapore maths 563, 2nd in the world (seasia.co; OECD); Thailand 407, up 13 (Khaosod English, 18 Sep 2026).
const MOE_SG: [number, number] = [1.30542, 103.79061];
const HOOK_END = 2.6;
const SNAPS: [number, number, number] = [2.65, 3.1, 3.55];
const TITLE = 4.25;
const DUR = 10.0;

const spec: IntroSpec = {
  dur: DUR,
  hookEnd: HOOK_END,
  snaps: SNAPS,
  titleAt: TITLE,
  issue: 'PISA 2025, BAHAGIAN 4 DARI 4',
  chapter: 'NEGARA LAIN BUAT APA?',
  stamp: '15.10.2026',
  place: ['KEMENTERIAN PENDIDIKAN SINGAPURA', 'BUONA VISTA'],
  target: MOE_SG,
  intel: [
    {tag: 'INTEL 01 // SINGAPURA', src: 'SUMBER: OECD', value: '563', line: 'matematik,\nnombor 2 dunia', at: 0.1, top: 470},
    {tag: 'INTEL 02 // THAILAND', src: 'SUMBER: KHAOSOD', value: '+13', line: 'mata matematik,\nkini atasi kita', at: 0.7, top: 790, hot: true},
  ],
  alert: 'MISI: CARI JAWAPAN',
  alertAt: 1.75,
  category: {label: 'PENDIDIKAN', Prop: EducationProp},
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA},
    {tex: 'sg_sat.jpg', box: [103.55, 1.15, 104.1, 1.5]},
    {tex: 'buona_sat.jpg', box: [103.76, 1.28, 103.82, 1.33]},
  ],
  cam: [
    {t: 0, lat: 3.2, lon: 102.2, alt: 9000},
    {t: SNAPS[0], lat: 1.36, lon: 103.82, alt: 640},
    {t: SNAPS[0] + 0.22, lat: 1.33, lon: 103.80, alt: 150},
    {t: SNAPS[1], lat: 1.325, lon: 103.798, alt: 146},
    {t: SNAPS[1] + 0.22, lat: 1.31, lon: 103.793, alt: 36},
    {t: SNAPS[2], lat: 1.309, lon: 103.7925, alt: 35},
    {t: SNAPS[2] + 0.22, lat: MOE_SG[0], lon: MOE_SG[1], alt: 8.5},
    {t: DUR, lat: MOE_SG[0], lon: MOE_SG[1], alt: 7.2, head: 6},
  ],
  credit: 'IMEJ SATELIT: SENTINEL-2 CLOUDLESS 2016, EOX (CC BY 4.0)',
  cues: [
    {at: 0, sfx: 'radio', vol: 0.3},
    {at: 0.1, sfx: 'scan', vol: 0.5},
    {at: 0.45, sfx: 'data_tick', vol: 0.45},
    {at: 0.7, sfx: 'scan', vol: 0.5},
    {at: 1.05, sfx: 'data_tick', vol: 0.45},
    {at: 1.75, sfx: 'alarm', vol: 0.4},
    {at: 1.75, sfx: 'impact', vol: 0.6},
    {at: HOOK_END - 0.25, sfx: 'glitch', vol: 0.6},
    ...SNAPS.map((at) => ({at, sfx: 'whip', vol: 0.45})),
    ...SNAPS.map((at) => ({at: at + 0.2, sfx: 'servo', vol: 0.35})),
    {at: HOOK_END + 0.05, sfx: 'typing', vol: 0.5},
    {at: SNAPS[2] + 0.12, sfx: 'lock', vol: 0.6},
    {at: TITLE, sfx: 'bass_drop', vol: 0.85},
    {at: TITLE, sfx: 'impact', vol: 0.6},
    {at: TITLE + 0.35, sfx: 'holo', vol: 0.45},
    {at: TITLE + 0.8, sfx: 'data_tick', vol: 0.4},
    {at: TITLE + 3.6, sfx: 'holo', vol: 0.3},
    {at: DUR - 0.32, sfx: 'glitch', vol: 0.55},
  ],
};

export const KupasIntroPisa4 = makeKupasIntro(spec);
