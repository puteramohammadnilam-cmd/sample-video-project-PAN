import {SEASIA, WORLD} from '../radar/card';
import {EducationProp} from './Emblem';
import {IntroSpec, makeKupasIntro} from './KupasIntro';

// PAKSI KUPAS: PISA, part 3 intro. The lock-on is Parliament (Bangunan Parlimen, OSM), where the drop was debated on 13 Okt.
// Intel: maths 440 (2018) to 397 (2025), 43 points; the OECD country note states no cause (read in full, 15 Okt).
const PARL: [number, number] = [3.15005, 101.67909];
const HOOK_END = 2.6;
const SNAPS: [number, number, number] = [2.65, 3.1, 3.55];
const TITLE = 4.25;
const DUR = 10.0;

const spec: IntroSpec = {
  dur: DUR,
  hookEnd: HOOK_END,
  snaps: SNAPS,
  titleAt: TITLE,
  issue: 'PISA 2025, BAHAGIAN 3 DARI 4',
  chapter: 'KENAPA MARKAH JATUH?',
  stamp: '15.10.2026',
  place: ['BANGUNAN PARLIMEN', 'KUALA LUMPUR'],
  target: PARL,
  intel: [
    {tag: 'INTEL 01 // 2018 HINGGA 2025', src: 'SUMBER: OECD', value: '43', line: 'mata matematik\nhilang sejak 2018', at: 0.1, top: 470, hot: true},
    {tag: 'INTEL 02 // NOTA OECD', src: 'SUMBER: OECD', value: '0', line: 'punca rasmi\ndinyatakan', at: 0.7, top: 790},
  ],
  alert: 'SIASATAN BERMULA',
  alertAt: 1.75,
  category: {label: 'PENDIDIKAN', Prop: EducationProp},
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA},
    {tex: 'kv_sat.jpg', box: [101.0, 2.4, 102.4, 3.6]},
    {tex: 'parl_sat.jpg', box: [101.64, 3.12, 101.72, 3.18]},
  ],
  cam: [
    {t: 0, lat: 4.2, lon: 102.8, alt: 9000},
    {t: SNAPS[0], lat: 3.17, lon: 101.70, alt: 640},
    {t: SNAPS[0] + 0.22, lat: 3.158, lon: 101.688, alt: 150},
    {t: SNAPS[1], lat: 3.156, lon: 101.686, alt: 146},
    {t: SNAPS[1] + 0.22, lat: 3.152, lon: 101.681, alt: 36},
    {t: SNAPS[2], lat: 3.1515, lon: 101.6805, alt: 35},
    {t: SNAPS[2] + 0.22, lat: PARL[0], lon: PARL[1], alt: 8.5},
    {t: DUR, lat: PARL[0], lon: PARL[1], alt: 7.2, head: 6},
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

export const KupasIntroPisa3 = makeKupasIntro(spec);
