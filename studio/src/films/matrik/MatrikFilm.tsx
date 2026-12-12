import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {PlateMatrik} from './PlateMatrik';
import {Choice, Grid27, Grid99, MatrikCover, Merit, Quota, Reply, Seats, Upu} from './VizMatrik';

// FOKUS, 12 Nov 2026: Matrikulasi atau STPM. News peg: the Education Ministry's written Dewan Rakyat reply (The Star, 12 Nov) that more than 99%
// of students who finish matrikulasi get public university places every year (2020/2021 to 2025/2026); 395,121 applications and 108,756 offers
// (2022/2023 to 2025/2026); 30,000 places per intake, 90% Bumiputera. Comparison: KPT in Dewan Rakyat 10 Nov 2025 (Berita RTM), UPU 2025/2026
// success rates, matrikulasi 99.43%, STPM 85.42%. Route facts: MyGOV portal (Tingkatan 6, 1.5 tahun, tiga semester, automatic offer), Budget 2027
// allowance (The Star 25 Okt). Quota lines are official statements only. Claims: research/fokus_matrik_facts.md. Kit: stealth 141.
// Hero device: the two-lane route map to scale (PlateMatrik) plus the 100-person grids. Closing question to be OK'd by the user before render.

const NoViz: React.FC<{id: string}> = () => null;

const CREDITS =
  'Sumber: KPM, jawapan bertulis Dewan Rakyat (The Star, 12 Nov) dan kenyataan 8 Apr; KPT di Dewan Rakyat (Berita RTM, 10 Nov 2025; Utusan, 25 Nov 2025); portal MyGOV; Bajet 2027 (The Star, 25 Okt). Foto: CyberTroopers, AyyanD, Wikimedia Commons, CC BY-SA 4.0.';

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'M01', label: 'Angka'},
    {from: 'M03', label: 'Dua laluan'},
    {from: 'M07', label: 'Peluang'},
    {from: 'M10', label: 'Kuota'},
    {from: 'M12', label: 'Soalan'},
  ],
  disclosure: '',
  lines: [
    {id: 'M01', dur: 7.2, style: 'hook', text: 'Lebih 99% lepasan matrikulasi dapat tempat di universiti awam.', hl: ['Lebih 99%'], viz: 'grid99'},
    {id: 'M02', dur: 8.8, text: 'Itu jawapan bertulis Kementerian Pendidikan di Dewan Rakyat, dilapor The Star 12 November.', hl: ['jawapan bertulis'], viz: 'reply'},
    {id: 'M03', dur: 8.4, text: 'SPM 2026 bermula 26 Oktober dengan 420,879 calon. Lepas keputusan keluar, matrikulasi dan Tingkatan 6 antara pilihan mereka.', hl: ['antara pilihan'], src: 'KPM', viz: 'none'},
    {id: 'M04', dur: 6.6, text: 'Laluan pertama, matrikulasi, dikendalikan Kementerian Pendidikan sendiri.', hl: ['matrikulasi'], src: 'KPM, jawapan Dewan Rakyat 2019', viz: 'none'},
    {id: 'M05', dur: 9.0, text: 'Laluan kedua, Tingkatan 6. Lepasan SPM yang cukup syarat layak ditawarkan tempat secara automatik.', hl: ['secara automatik'], src: 'portal MyGOV', viz: 'none'},
    {id: 'M06', dur: 8.0, text: 'Mulai 2027, pelajar Tingkatan 6 akan dapat elaun RM2,500 untuk tiga semester, sama kadar dengan pelajar matrikulasi.', hl: ['RM2,500 untuk tiga semester'], src: 'Bajet 2027 (The Star, 25 Okt)', viz: 'none'},
    {id: 'M07', dur: 8.2, text: 'Tapi tawaran matrikulasi terhad. Dalam empat sesi, 108,756 daripada 395,121 permohonan dapat tawaran.', hl: ['terhad'], viz: 'grid27'},
    {id: 'M08', dur: 9.4, text: 'Di UPU sesi 2025/2026 pula, kadar kejayaan lepasan matrikulasi lebih tinggi daripada STPM.', hl: ['lebih tinggi'], viz: 'upu', reveal: true},
    {id: 'M09', dur: 9.4, text: 'Dalam jawapan lain di Dewan Rakyat, Kementerian Pendidikan Tinggi kata UPU tak utamakan mana-mana aliran.', hl: ['tak utamakan'], viz: 'merit'},
    {id: 'M10', dur: 8.6, text: 'Matrikulasi ada 30,000 tempat setiap pengambilan, dan 90% untuk pelajar Bumiputera, ikut dasar kerajaan.', hl: ['30,000 tempat'], viz: 'seats'},
    {id: 'M11', dur: 10.6, text: 'KPM kata, semua 6,717 calon SPM 2025 dengan 10A ke atas yang memohon ditawarkan tempat sesi ini, tanpa mengira kaum.', hl: ['6,717'], viz: 'quota'},
    {id: 'M12', dur: 9.0, style: 'hook', text: 'Lepas SPM, awak pilih matrikulasi atau STPM?', hl: ['awak pilih'], viz: 'choice'},
    {id: 'M13', dur: 8.5, style: 'credits', text: CREDITS, viz: 'credits'},
  ],
};

const COVER_S = 0.5;

// ---------- sound: Stealth kit (policy, education), seed 141. Hero: the two grids lighting under the RTM page (M08). ----------
const CUES: Cue[] = [
  {line: 'M01', at: 1.0, sfx: 'paper_slide', vol: 0.28},
  {line: 'M01', at: 1.5, sfx: 'counter', vol: 0.3},
  {line: 'M01', at: 3.6, sfx: 'stamp', vol: 0.36},
  {line: 'M02', at: 0.3, sfx: 'paper_slide', vol: 0.3},
  {line: 'M02', at: 2.0, sfx: 'marker', vol: 0.28},
  {line: 'M03', at: 0.6, sfx: 'pin', vol: 0.3},
  {line: 'M03', at: 1.2, sfx: 'whoosh', vol: 0.32},
  {line: 'M04', at: 0.8, sfx: 'whoosh', vol: 0.3},
  {line: 'M04', at: 3.2, sfx: 'stamp', vol: 0.34},
  {line: 'M04', at: 3.8, sfx: 'tick', vol: 0.26},
  {line: 'M05', at: 0.8, sfx: 'whoosh', vol: 0.3},
  {line: 'M05', at: 4.0, sfx: 'stamp', vol: 0.34},
  {line: 'M05', at: 4.2, sfx: 'marker', vol: 0.26},
  {line: 'M05', at: 4.8, sfx: 'tick', vol: 0.26},
  {line: 'M06', at: 0.9, sfx: 'stamp', vol: 0.34},
  {line: 'M06', at: 1.6, sfx: 'stamp', vol: 0.34},
  {line: 'M07', at: 1.4, sfx: 'counter', vol: 0.3},
  {line: 'M07', at: 3.0, sfx: 'hit', vol: 0.36},
  {line: 'M08', at: 0.3, sfx: 'paper_slide', vol: 0.28},
  {line: 'M08', at: 1.8, sfx: 'counter', vol: 0.32},
  {line: 'M08', at: 3.6, sfx: 'hit', vol: 0.4},
  {line: 'M08', at: 4.6, sfx: 'tick', vol: 0.26},
  ...[1.0, 1.6, 2.2].map((at) => ({line: 'M09', at, sfx: 'paper_slide', vol: 0.26})),
  {line: 'M10', at: 1.4, sfx: 'counter', vol: 0.3},
  {line: 'M10', at: 3.0, sfx: 'stamp', vol: 0.34},
  {line: 'M10', at: 3.6, sfx: 'stamp', vol: 0.3},
  {line: 'M11', at: 0.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'M11', at: 2.4, sfx: 'marker', vol: 0.28},
  {line: 'M12', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'M12', at: 0, sfx: 'bass_drop', vol: 0.7},
  {line: 'M12', at: 2.4, sfx: 'whoosh', vol: 0.34},
  {line: 'M12', at: 3.2, sfx: 'hit', vol: 0.36},
];
const IMPACTS: Impact[] = [
  {line: 'M08', at: 0, amp: 10},
  {line: 'M12', at: 0, amp: 12, flash: true}, // the film's one white flash
];

export const MatrikFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    grid99: Grid99,
    reply: Reply,
    none: NoViz,
    grid27: Grid27,
    upu: Upu,
    merit: Merit,
    seats: Seats,
    quota: Quota,
    choice: Choice,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  backdrop: PlateMatrik, // college photos in slow motion under every beat, and the route map across 'Dua laluan'
  audioDir: 'bil',
  kit: {style: 'stealth', seed: 141},
  floor: true,
  cover: {component: MatrikCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Sekolah'}},
  motion: 'grammar',
});
export const matrikTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
