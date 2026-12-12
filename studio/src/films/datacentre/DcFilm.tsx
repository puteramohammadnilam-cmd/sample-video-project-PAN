import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {RailNode} from '../../components/silent/EventRail';
import {Choice, DcCover, Plate, River, Swipe, Swipe2} from './VizDc';
import {Bill, GaugePower, GaugeWater, Grid, Jobs, Petition, Pools, Pools2, Rule} from './VizDc2';

// FOKUS, 10 Nov 2026: Malaysia's data centres, water and electricity. 117 approved / 55 operating (Johari Ghani, 4 Nov); the Sedenak
// satellite time-swipe (2015 vs 2021 capture dates) on one moving plate that stays under every beat; share of electricity 7% to 31%; used vs contracted power and
// water; who pays (written reply, The Vibes 4 Nov); Olympic pools; Johor's Tier 1 and 2 stop; Sungai Tebrau (5 Nov); jobs per RM.
// Facts: research/fokus_datacentre_agentA.md and agentB.md, with the coordinator's fact-check edits of 10 Nov. Kit: stealth 129.

const NoViz: React.FC<{id: string}> = () => null;

/** On screen: four short lines at the engine's 30 px mono (the full list belongs in the caption, post.txt). */
const CREDITS = 'Sumber: Bernama, The Star, The Vibes, EdgeProp, NST, AFP (FMT, 8 Nov). Parlimen: Fadillah Yusof. Kementerian Digital. Imej: Esri 2015, 2021. Sungai: OpenStreetMap. Kiraan RM: PAKSI.';
/** The coordinator's full source string (second fact-check, 10 Nov), for the caption. */
export const CREDITS_FULL =
  'Sumber: Johari Abdul Ghani (Bernama, 4 Nov); Fadillah Yusof, jawapan Parlimen (NST 1 Jul; EdgeProp 24 Jun; The Star 20 dan 28 Okt; The Vibes 4 Nov); The Star (26 Nov 2025; 6 Nov); Kementerian Digital (The Star, 14 Okt); AFP (FMT, 8 Nov). Imej satelit: Esri World Imagery (2015, 2021). Garis sungai: OpenStreetMap. Kiraan RM setiap kerja: PAKSI.';

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'D01', label: 'Apa berlaku'},
    {from: 'D04', label: 'Elektrik'},
    {from: 'D07', label: 'Air'},
    {from: 'D12', label: 'Pulangan'}, // D12: drop this chapter with the D12 line
    {from: 'D12B', label: 'Suara penduduk'}, // D12B: drop with the D12B line
    {from: 'D13', label: 'Soalan'},
  ],
  disclosure: '',
  lines: [
    {id: 'D01', dur: 7.6, style: 'hook', text: '117 pusat data sudah diluluskan di Malaysia, dan 55 sudah beroperasi.', hl: ['117'], viz: 'swipe'},
    {id: 'D02', dur: 7.0, text: 'Ini tapak di Sedenak, Kulai, Johor. Mac 2015, kemudian Februari 2021.', hl: ['Februari 2021'], viz: 'swipe2'},
    {id: 'D04', dur: 8.0, move: 'slide', text: 'Di Semenanjung, pusat data dianggar guna kira-kira 7% elektrik tahun ini. Menjelang 2035, dijangka 31%.', hl: ['31%'], viz: 'grid'},
    {id: 'D05', dur: 7.4, text: 'Tapi setakat Ogos, pusat data cuma guna 1,374 MW daripada 2,346 MW yang dikontrak.', hl: ['1,374 MW'], viz: 'gaugePower'},
    {id: 'D06', dur: 10.6, text: 'Bil awak naik sebab pusat data? Menteri kata syarikat pusat data akan tanggung kos infrastruktur elektrik dan air tambahan. Tapi perubahan tarif masih tertakluk semakan pengawal selia.', hl: ['syarikat pusat data'], viz: 'bill'},
    {id: 'D07', dur: 8.8, move: 'slide', text: 'Air pula: setakat Januari 2026, pusat data guna 28.68 juta liter sehari. Lebih 11 kolam Olimpik.', hl: ['11 kolam Olimpik'], viz: 'pools'},
    {id: 'D08', dur: 7.0, text: 'Itu baru separuh daripada 55.83 juta liter sehari yang diluluskan untuk pusat data yang sudah beroperasi.', hl: ['separuh'], viz: 'gaugeWater'},
    {id: 'D09', dur: 9.8, text: 'Antara 2025 dan 2030, 445 juta liter sehari diluluskan untuk pusat data di Selangor, Johor dan Negeri Sembilan. Lebih kurang 178 kolam Olimpik sehari.', hl: ['178 kolam Olimpik'], viz: 'pools2', reveal: true},
    {id: 'D10', dur: 10.4, text: 'Sejak hujung 2025, Johor tak lagi luluskan dua jenis pusat data, Tier 1 dan 2, yang boleh guna sehingga 50 juta liter air sehari setiap satu.', hl: ['tak lagi luluskan'], viz: 'rule'},
    {id: 'D11', dur: 10.4, text: '5 Nov: Menteri Besar Johor kata pusat data DayOne di Kempas rawat air Sungai Tebrau yang tercemar. Lebihannya mungkin untuk orang ramai, selepas rawatan tambahan.', hl: ['Sungai Tebrau'], viz: 'river'},
    {id: 'D12', dur: 8.0, move: 'slide', text: 'Kementerian Digital: 27 projek pusat data, anggaran pelaburan RM225.97 bilion. Dijangka 4,053 peluang kerja.', hl: ['4,053'], viz: 'jobs', reveal: true}, // D12: this line, its chapter, viz, cues and impact come out together
    {id: 'D12B', dur: 10.0, move: 'slide', text: 'Di Kota Damansara pula, permohonan pusat data ditarik balik selepas petisyen dengan lebih 9,000 tandatangan.', hl: ['9,000 tandatangan'], viz: 'petition'}, // D12B
    {id: 'D13', dur: 7.4, style: 'hook', text: 'Siapa patut dapat air dulu bila bekalan tak cukup: rumah atau pusat data?', hl: ['Siapa patut'], viz: 'choice'},
    {id: 'D14', dur: 8.0, style: 'credits', text: CREDITS, viz: 'credits'},
  ],
};

/** The date rail covers only the two dated lines that sit side by side (Ogos, then 4 Nov); the January water data and 5 Nov carry their dates in the picture. */
const TIMELINE: RailNode[] = [
  {line: 'D05', label: 'OGOS'},
  {line: 'D06', label: '4 NOV'},
];

const COVER_S = 0.5;

// ---------- sound: Stealth kit, seed 129. Hero: the whoosh and hit as the wipe bar crosses Sedenak (D01). ----------
const CUES: Cue[] = [
  {line: 'D01', at: 0.6, sfx: 'marker', vol: 0.26},
  {line: 'D01', at: 1.5, sfx: 'whoosh', vol: 0.55},
  {line: 'D01', at: 4.9, sfx: 'hit', vol: 0.5},
  {line: 'D02', at: 2.1, sfx: 'whoosh', vol: 0.4},
  {line: 'D02', at: 4.6, sfx: 'pin', vol: 0.3},
  {line: 'D02', at: 5.2, sfx: 'pin', vol: 0.3},
  {line: 'D04', at: 0.4, sfx: 'paper_slide', vol: 0.28},
  {line: 'D04', at: 1.0, sfx: 'counter', vol: 0.28},
  {line: 'D04', at: 3.6, sfx: 'paper_slide', vol: 0.28},
  {line: 'D04', at: 4.2, sfx: 'counter', vol: 0.3},
  {line: 'D04', at: 5.4, sfx: 'hit', vol: 0.36},
  {line: 'D05', at: 1.4, sfx: 'counter', vol: 0.3},
  {line: 'D05', at: 2.6, sfx: 'tick', vol: 0.3},
  {line: 'D06', at: 0.3, sfx: 'paper_slide', vol: 0.28},
  {line: 'D06', at: 2.8, sfx: 'marker', vol: 0.28},
  {line: 'D06', at: 6.4, sfx: 'paper_slide', vol: 0.26},
  {line: 'D07', at: 1.0, sfx: 'counter', vol: 0.3},
  {line: 'D07', at: 2.4, sfx: 'tick', vol: 0.3},
  {line: 'D08', at: 0.8, sfx: 'counter', vol: 0.3},
  {line: 'D08', at: 2.0, sfx: 'tick', vol: 0.3},
  {line: 'D09', at: 3.4, sfx: 'whoosh', vol: 0.4},
  {line: 'D09', at: 3.8, sfx: 'counter', vol: 0.32},
  {line: 'D10', at: 0.6, sfx: 'paper_slide', vol: 0.26},
  {line: 'D10', at: 1.9, sfx: 'hit', vol: 0.4},
  {line: 'D10', at: 3.0, sfx: 'counter', vol: 0.3},
  {line: 'D11', at: 0.5, sfx: 'paper_slide', vol: 0.26},
  {line: 'D11', at: 1.0, sfx: 'pin', vol: 0.3},
  {line: 'D11', at: 2.4, sfx: 'pin', vol: 0.3},
  {line: 'D11', at: 4.4, sfx: 'pin', vol: 0.3},
  {line: 'D11', at: 6.8, sfx: 'pin', vol: 0.3},
  {line: 'D12', at: 0.6, sfx: 'counter', vol: 0.32}, // D12
  {line: 'D12', at: 1.8, sfx: 'hit', vol: 0.4}, // D12
  {line: 'D12B', at: 0.3, sfx: 'paper_slide', vol: 0.26}, // D12B
  {line: 'D12B', at: 0.7, sfx: 'counter', vol: 0.3}, // D12B
  {line: 'D12B', at: 1.9, sfx: 'hit', vol: 0.34}, // D12B
  {line: 'D12B', at: 3.4, sfx: 'paper_slide', vol: 0.26}, // D12B
  {line: 'D13', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'D13', at: 0, sfx: 'bass_drop', vol: 0.7},
  {line: 'D13', at: 3.0, sfx: 'hit', vol: 0.4},
  {line: 'D13', at: 3.3, sfx: 'tick', vol: 0.3},
];
const IMPACTS: Impact[] = [
  {line: 'D01', at: 4.9, amp: 8},
  {line: 'D09', at: 0, amp: 10},
  {line: 'D12', at: 0, amp: 8}, // D12
  {line: 'D13', at: 0, amp: 12, flash: true}, // the film's one white flash
];

export const DcFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    swipe: Swipe,
    swipe2: Swipe2,
    grid: Grid,
    gaugePower: GaugePower,
    bill: Bill,
    pools: Pools,
    gaugeWater: GaugeWater,
    pools2: Pools2,
    rule: Rule,
    river: River,
    jobs: Jobs, // D12
    petition: Petition, // D12B
    choice: Choice,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  backdrop: Plate, // three real plates (Sedenak, Johor Bahru / Tebrau for the Air chapter, blurred Sedenak for the petition), each in slow continuous motion
  noWipe: true, // chapter changes are cards sliding over the plate, no white wipe
  audioDir: 'bil',
  kit: {style: 'stealth', seed: 129},
  floor: true,
  cover: {component: DcCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Pusat Data'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const dcTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
