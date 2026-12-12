import {SEASIA, WORLD} from '../radar/card';
import {EducationProp} from './Emblem';
import {IntroSpec, makeKupasIntro} from './KupasIntro';

// PAKSI KUPAS: PISA. Facts: research/kupas_pisa_p1_facts.md.
// Intel 01: SPM 2025, 13,779 candidates with all A's (Bernama, RTM, 31 Mar 2026).
// Intel 02: PISA 2025 maths 397, Malaysia's lowest since it joined (previous low 404, first PISA 2009+; OECD country note, 8 Sep 2026).
// Lock-on: Kementerian Pendidikan Malaysia, Blok E8, Kompleks E, Presint 1 (OSM).

const MOE: [number, number] = [2.9424, 101.7082];
const HOOK_END = 2.6;
const SNAPS: [number, number, number] = [2.65, 3.1, 3.55];
const TITLE = 4.25;
const DUR = 10.0;

const spec: IntroSpec = {
  dur: DUR,
  hookEnd: HOOK_END,
  snaps: SNAPS,
  titleAt: TITLE,
  issue: 'PISA 2025, BAHAGIAN 1 DARI 4',
  chapter: 'SPM CEMERLANG, PISA JATUH',
  stamp: '15.10.2026',
  place: ['KEMENTERIAN PENDIDIKAN', 'PRESINT 1, PUTRAJAYA'],
  target: MOE,
  intel: [
    {tag: 'INTEL 01 // SPM 2025', src: 'SUMBER: KPM', value: '13,779', line: 'calon dapat\nsemua A', at: 0.1, top: 470},
    {tag: 'INTEL 02 // PISA 2025', src: 'SUMBER: OECD', value: '397', line: 'markah matematik,\nterendah sejak\nMalaysia sertai PISA', at: 0.7, top: 790, hot: true},
  ],
  alert: 'JURANG DIKESAN',
  alertAt: 1.75,
  category: {label: 'PENDIDIKAN', Prop: EducationProp},
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA},
    {tex: 'kv_sat.jpg', box: [101.0, 2.4, 102.4, 3.6]},
    {tex: 'pjaya_sat.jpg', box: [101.62, 2.86, 101.76, 2.98]},
  ],
  cam: [
    {t: 0, lat: 3.8, lon: 102.6, alt: 9000},
    {t: SNAPS[0], lat: 2.97, lon: 101.72, alt: 640},
    {t: SNAPS[0] + 0.22, lat: 2.95, lon: 101.712, alt: 150},
    {t: SNAPS[1], lat: 2.948, lon: 101.711, alt: 146},
    {t: SNAPS[1] + 0.22, lat: 2.944, lon: 101.709, alt: 36},
    {t: SNAPS[2], lat: 2.9435, lon: 101.7086, alt: 35},
    {t: SNAPS[2] + 0.22, lat: MOE[0], lon: MOE[1], alt: 8.5},
    {t: DUR, lat: MOE[0], lon: MOE[1], alt: 7.2, head: 6},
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

export const KupasIntroPisa = makeKupasIntro(spec);
