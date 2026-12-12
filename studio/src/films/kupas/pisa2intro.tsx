import {WORLD} from '../radar/card';
import {EducationProp} from './Emblem';
import {IntroSpec, makeKupasIntro} from './KupasIntro';

// PAKSI KUPAS: PISA, part 2 intro. The lock-on is OECD headquarters (Chateau de la Muette, Paris), where PISA is run.
// Intel: 35% of Malaysian students reach Level 2 or above in maths (OECD country note, 8 Sep 2026); 2 real released questions.
const OECD_HQ: [number, number] = [48.8616, 2.2699];
const HOOK_END = 2.6;
const SNAPS: [number, number, number] = [2.65, 3.1, 3.55];
const TITLE = 4.25;
const DUR = 10.0;

const spec: IntroSpec = {
  dur: DUR,
  hookEnd: HOOK_END,
  snaps: SNAPS,
  titleAt: TITLE,
  issue: 'PISA 2025, BAHAGIAN 2 DARI 4',
  chapter: 'CUBA JAWAB SOALAN PISA',
  stamp: '15.10.2026',
  place: ['IBU PEJABAT OECD', 'PARIS, PERANCIS'],
  target: OECD_HQ,
  intel: [
    {tag: 'INTEL 01 // PISA 2025', src: 'SUMBER: OECD', value: '35%', line: 'pelajar kita capai\ntahap asas matematik', at: 0.1, top: 470},
    {tag: 'INTEL 02 // UJIAN', src: 'SUMBER: OECD', value: '2', line: 'soalan PISA sebenar,\ncuba jawab sendiri', at: 0.7, top: 790, hot: true},
  ],
  alert: 'UJIAN BERMULA',
  alertAt: 1.75,
  category: {label: 'PENDIDIKAN', Prop: EducationProp},
  patches: [
    WORLD,
    {tex: 'paris_sat.jpg', box: [1.4, 48.3, 3.3, 49.4]},
    {tex: 'muette_sat.jpg', box: [2.22, 48.83, 2.32, 48.89]},
  ],
  cam: [
    {t: 0, lat: 46, lon: 9, alt: 9000},
    {t: SNAPS[0], lat: 48.87, lon: 2.32, alt: 640},
    {t: SNAPS[0] + 0.22, lat: 48.865, lon: 2.29, alt: 150},
    {t: SNAPS[1], lat: 48.864, lon: 2.285, alt: 146},
    {t: SNAPS[1] + 0.22, lat: 48.862, lon: 2.272, alt: 36},
    {t: SNAPS[2], lat: 48.862, lon: 2.271, alt: 35},
    {t: SNAPS[2] + 0.22, lat: OECD_HQ[0], lon: OECD_HQ[1], alt: 8.5},
    {t: DUR, lat: OECD_HQ[0], lon: OECD_HQ[1], alt: 7.2, head: 6},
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

export const KupasIntroPisa2 = makeKupasIntro(spec);
