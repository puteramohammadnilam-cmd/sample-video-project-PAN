import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {PlateCip} from './PlateCip';
import {Choice, CipCover, Claim, Doc, Hook, Law, Megaspeed, Never, Pm, Release, Route, Stake} from './VizCip';

// FOKUS, 14 Nov 2026: the Nvidia scandal and Malaysia's chips. Follow-up to RADAR "Server cip AI KLIA" (28 Okt, films/radar/stories_cip.tsx):
// the same 30-server crate comes back in the 3D set, stopped at the transit barrier.
// Key message: the scandal reaches Malaysia because AI chips can be brought in without a permit, and MITI and Customs are now
// checking whether the chips Speedmatrix (Megaspeed's Malaysian unit) brought in have been re-exported.
// Peg: Nvidia release 12 Nov ("Jensen Huang has resigned as President, Chief Executive Officer, and a member of the Board"); NBC 12 Nov
// (shares down about 11% that week, US$500 billion; memo "I was unfaithful to my wife"; a businesswoman "believed to be a spy for China",
// who held a senior position at Megaspeed; China: "purely unsubstantiated"); NYT via Fortune 10 Nov (Megaspeed bought more than US$4.8 billion
// of Nvidia chips in two years, nearly US$2 billion installed in Malaysia and Indonesia); MITI 13 Nov (Malay Mail, FMT, The Star: never cleared,
// tenant at data centres, no permit needed to bring chips in, checking re-exports with Customs); MITI statement 14 Jul 2025 (PDF, real artifact);
// Anwar 13 Nov (The Star); RM385.7 billion (MITI via The Edge); draft data-centre law (12 Nov). Claims: research/fokus_nvidia_facts.md.
// Hero device: the one-take "dua pintu" set (Gate3D) under C06 to C11. Kit: stealth 147. Closing question: user's pick, 14 Nov.

const NoViz: React.FC<{id: string}> = () => null;

const CREDITS =
  'Sumber: NVIDIA, siaran akhbar 12 Nov. NBC News. The New York Times, melalui Fortune. MITI, kenyataan 14 Jul 2025 dan 13 Nov (Malay Mail, FMT, The Star). Kastam KLIA (Bernama, 28 Okt). The Edge. Lowyat. Foto: Anders Eidesvik (CC BY-SA 4.0), Geekerwan (CC BY 3.0), Wikimedia Commons.';

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'C01', label: 'Apa berlaku'},
    {from: 'C04', label: 'Megaspeed'},
    {from: 'C06', label: 'Dua pintu'},
    {from: 'C10', label: 'Semakan'},
    {from: 'C13', label: 'Taruhan'},
    {from: 'C15', label: 'Soalan'},
  ],
  disclosure: '',
  lines: [
    {id: 'C01', dur: 7.4, style: 'hook', text: 'Nilai Nvidia hilang US$500 bilion minggu ini. Apa kaitan dengan Malaysia?', hl: ['US$500 bilion'], viz: 'hook'},
    {id: 'C02', dur: 8.6, text: 'Khamis lepas, Jensen Huang letak jawatan sebagai CEO Nvidia. Ini kenyataan rasmi syarikat itu.', hl: ['letak jawatan'], viz: 'release'},
    {id: 'C03', dur: 11.0, text: 'Sebelum itu, dia mengaku curang dalam memo kepada staf. Media Amerika lapor, seorang wanita yang dikaitkan dengannya dipercayai ejen perisikan China.', hl: ['dipercayai'], src: 'NBC News, 12 Nov', viz: 'claim'},
    {id: 'C04', dur: 9.8, text: 'Wanita itu pernah pegang jawatan kanan di Megaspeed, syarikat Singapura yang jadi pembeli besar cip Nvidia.', hl: ['Megaspeed'], viz: 'megaspeed'},
        {id: 'C05', dur: 10.8, text: 'Amerika hadkan jualan cip AI canggih ke China. Sebab itu Amerika siasat sama ada cip Megaspeed sampai ke sana.', hl: ['hadkan'], viz: 'route'},
    {id: 'C06', dur: 10.4, text: 'Di Malaysia, anak syarikat Megaspeed bernama Speedmatrix. Ia sewa ruang di pusat data dan bawa masuk server serta cip AI sendiri.', hl: ['Speedmatrix'], src: 'MITI, 13 Nov', viz: 'none'},
    {id: 'C07', dur: 10.4, text: 'Ikut MITI, bawa masuk cip AI buat masa ini tak perlu permit. Sejak Julai 2025, permit cuma wajib untuk eksport, transshipment dan transit.', hl: ['tak perlu permit'], viz: 'doc'},
    {id: 'C08', dur: 12.0, text: 'Ingat 30 server cip AI yang Kastam sita di KLIA bulan lepas? Itu kes transit. Kes kelima tahun ini, jumlahnya lebih RM100 juta.', hl: ['30 server'], src: 'Kastam KLIA, 28 Okt', viz: 'none'},
    {id: 'C09', dur: 6.6, text: 'Jadi pintu keluar dikawal dengan permit. Pintu masuk pula tak perlukan permit.', hl: ['Pintu masuk'], viz: 'none'},
        {id: 'C10', dur: 10.6, text: 'Megaspeed kata ia sudah diperiksa, termasuk oleh MITI. Jumaat lepas MITI jawab, itu pemantauan rutin dan ia tak pernah "bersihkan" syarikat ini.', hl: ['tak pernah'], viz: 'never'},
    {id: 'C11', dur: 8.6, text: 'Sekarang MITI dan Kastam sedang semak sama ada cip yang dibawa masuk itu sudah dieksport semula.', hl: ['sedang semak'], viz: 'none', reveal: true},
    {id: 'C12', dur: 9.0, text: 'Perdana Menteri kata, setakat ini tiada petunjuk cip itu dibawa keluar dari Malaysia.', hl: ['tiada petunjuk'], viz: 'pm'},
    {id: 'C13', dur: 8.4, text: 'Kenapa ini penting untuk Malaysia? Sebab pelaburan pusat data di sini sangat besar.', hl: ['sangat besar'], viz: 'stake'},
    {id: 'C14', dur: 9.6, text: 'Kerajaan sedang gubal undang-undang baru supaya pusat data kena dedahkan maklumat ini.', hl: ['undang-undang baru'], viz: 'law'},
        {id: 'C15', dur: 8.0, style: 'hook', text: 'Bila patut MITI umumkan hasil semakan cip ini?', hl: ['Bila patut'], viz: 'choice'},
    {id: 'C16', dur: 8.0, style: 'credits', text: CREDITS, viz: 'credits'},
  ],
};

const COVER_S = 0.5;

// ---------- sound: Stealth kit (investigation, trade rules), seed 147. Hero: the hush and hit as the racks turn to dashed outlines (C11). ----------
const CUES: Cue[] = [
  {line: 'C01', at: 0.5, sfx: 'counter', vol: 0.3},
  {line: 'C01', at: 2.6, sfx: 'hit', vol: 0.4},
  {line: 'C02', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  {line: 'C02', at: 1.8, sfx: 'marker', vol: 0.3},
  {line: 'C03', at: 0.6, sfx: 'paper_slide', vol: 0.28},
  ...[2.6, 3.4, 4.2].map((at) => ({line: 'C03', at, sfx: 'stamp', vol: 0.28})),
  {line: 'C04', at: 0.6, sfx: 'pin', vol: 0.3},
  {line: 'C04', at: 2.2, sfx: 'counter', vol: 0.3},
  {line: 'C05', at: 0.6, sfx: 'whoosh', vol: 0.3},
  {line: 'C05', at: 2.4, sfx: 'stamp', vol: 0.34},
  {line: 'C06', at: 0.4, sfx: 'whoosh', vol: 0.34},
  {line: 'C06', at: 4.2, sfx: 'pin', vol: 0.3},
  {line: 'C07', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  {line: 'C07', at: 1.2, sfx: 'marker', vol: 0.26},
  {line: 'C07', at: 2.0, sfx: 'whoosh', vol: 0.26},
  {line: 'C07', at: 3.7, sfx: 'marker', vol: 0.3},
  {line: 'C07', at: 5.2, sfx: 'stamp', vol: 0.3},
  {line: 'C08', at: 0.5, sfx: 'whoosh', vol: 0.32},
  {line: 'C08', at: 2.8, sfx: 'stamp', vol: 0.36},
  {line: 'C09', at: 0.4, sfx: 'whoosh', vol: 0.3},
  ...[2.0, 2.8].map((at) => ({line: 'C09', at, sfx: 'pin', vol: 0.3})),
  {line: 'C10', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  ...[1.4, 1.9, 2.4, 2.9].map((at) => ({line: 'C11', at, sfx: 'tick', vol: 0.3})),
  {line: 'C12', at: 0.5, sfx: 'paper_slide', vol: 0.28},
  {line: 'C13', at: 0.8, sfx: 'counter', vol: 0.3},
  {line: 'C13', at: 2.4, sfx: 'hit', vol: 0.36},
  ...[0.3, 1.2, 1.9, 2.6].map((at) => ({line: 'C14', at, sfx: 'type', vol: 0.28})),
  {line: 'C15', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'C15', at: 0, sfx: 'bass_drop', vol: 0.7},
  ...[2.0, 2.9].map((at) => ({line: 'C15', at, sfx: 'pin', vol: 0.3})),
];
const IMPACTS: Impact[] = [
  {line: 'C11', at: 0, amp: 10},
  {line: 'C15', at: 0, amp: 12, flash: true}, // the film's one white flash
];

export const CipFokusFilmV2 = makeSilentFilm({
  script: SCRIPT,
  viz: {
    hook: Hook,
    release: Release,
    claim: Claim,
    megaspeed: Megaspeed,
    route: Route,
    none: NoViz,
    doc: Doc,
    never: Never,
    pm: Pm,
    stake: Stake,
    law: Law,
    choice: Choice,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  backdrop: PlateCip, // photo plates in slow motion, and the one-take 3D set (GateStage) under C06 to C11
  audioDir: 'bil',
  kit: {style: 'stealth', seed: 147},
  floor: true,
  cover: {component: CipCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Teknologi'}},
  motion: 'grammar',
});
export const cipFokusV2Timeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
