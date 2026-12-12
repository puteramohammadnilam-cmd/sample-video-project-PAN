import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {PlateAfa} from './PlateAfa';
import {AfaCover, Choice, Example, Months, Payers, Proposal, Release, Scale, Split, Tips, UserPay} from './VizAfa';

// FOKUS, 12 Nov 2026: bil elektrik rumah lepas 31 Disember. Follow-up to the 14 Oct Bil Elektrik film (which asked what happens after December).
// Peg: Fadillah Yusof's written reply to Lim Guan Eng (FMT 12 Nov): RM248 juta relief, 180 AFA + 36 retail + 32 SST, mostly TNB; 800 kWj cap (bill
// about RM328) to 31 Dec; ~8 juta households (90% of Peninsula domestic users); AFA review for 2027, extension decided after it. Bill facts: TNB release
// 2 Oct (three charges exempt), Energy Commission AFA notices (Nov RM0.0360/kWj, Peninsula), Single Buyer (Nov true cost 5.47 sen, 1.87 covered); TNB outlook Dec 7.98, Jan 6.23,
// Feb 6.27 (updated 30 Oct, via paultan). 2027 direction: Fadillah, Dewan Rakyat 15 Oct (Berita RTM). Claims: research/fokus_afa_facts.md.
// Hero device: the 2026 AFA bar chart with November's cost and the outlook band (PlateAfa). Kit: stealth 142. Closing question to be OK'd before render.

const NoViz: React.FC<{id: string}> = () => null;

const CREDITS =
  'Sumber: Fadillah Yusof, jawapan bertulis Dewan Rakyat (FMT, 12 Nov) dan Dewan Rakyat 15 Okt (Berita RTM); TNB, siaran akhbar 2 Okt; Suruhanjaya Tenaga, notis AFA; Single Buyer; paultan.org. Foto: Hezery99 (domain awam), Wiki Farazi (CC0), Wikimedia Commons.';

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'A01', label: 'Siapa bayar'},
    {from: 'A03', label: 'Siapa dapat'},
    {from: 'A05', label: 'Caj AFA'},
    {from: 'A08', label: 'Lepas Disember'},
    {from: 'A12', label: 'Soalan'},
  ],
  disclosure: '',
  lines: [
    {id: 'A01', dur: 7.2, style: 'hook', text: 'Bantuan bil elektrik rumah ini bernilai RM248 juta.', hl: ['RM248 juta'], viz: 'split'},
    {id: 'A02', dur: 11.0, text: 'Menurut jawapan bertulis Fadillah Yusof di Parlimen, kebanyakannya ditanggung TNB.', hl: ['ditanggung TNB'], viz: 'payers'},
    {id: 'A03', dur: 10.6, text: 'Ia untuk rumah yang guna 800 kWj atau kurang sebulan, dijangka sekitar 8 juta isi rumah di Semenanjung.', hl: ['800 kWj atau kurang'], viz: 'scale'},
    {id: 'A04', dur: 8.0, text: 'Rumah ini dikecualikan daripada tiga caj, kata TNB.', hl: ['tiga caj'], viz: 'release'},
    {id: 'A05', dur: 9.4, text: 'AFA ialah caj bahan api yang berubah setiap bulan. Awal tahun ini ia rebat, sejak Mei ia jadi surcaj.', hl: ['berubah setiap bulan'], src: 'Suruhanjaya Tenaga', viz: 'none'},
    {id: 'A06', dur: 9.8, text: 'Kos sebenar November lebih tinggi daripada yang dikenakan. Bezanya ditampung guna penjimatan kos tenaga bulan Julai, kata Single Buyer.', hl: ['lebih tinggi'], viz: 'none'},
    {id: 'A07', dur: 8.4, text: 'Unjuran TNB: AFA naik lagi dari Disember hingga Februari. Kadar sebenar boleh berubah.', hl: ['naik lagi'], viz: 'none', reveal: true},
    {id: 'A08', dur: 9.0, text: 'Had 800 kWj hanya sampai 31 Disember. Lanjut atau tidak, kerajaan putuskan selepas kajian semula AFA.', hl: ['31 Disember'], viz: 'months'},
    {id: 'A09', dur: 12.0, text: 'Contohnya, rumah yang guna 700 kWj sebulan. Ini anggaran AFA sahaja kalau had tak dilanjutkan.', hl: ['700 kWj'], viz: 'example'},
    {id: 'A09B', dur: 8.4, text: 'Nak kekal bawah 800 kWj sebulan? Ini cadangan TNB sendiri.', hl: ['cadangan TNB'], viz: 'tips'},
    {id: 'A10', dur: 11.0, text: 'Untuk 2027, kerajaan kaji AFA ikut kategori pengguna. Ini antara yang sedang dipertimbang.', hl: ['kategori pengguna'], viz: 'userpay'},
    {id: 'A11', dur: 8.0, text: 'Ahli Parlimen Bagan pula minta had dinaikkan ke 1,000 kWj. Kata menteri, perlu kajian kos dahulu.', hl: ['1,000 kWj'], viz: 'proposal'},
    {id: 'A12', dur: 8.6, style: 'hook', text: 'Had berapa kWj patut dilindungi selepas Disember?', hl: ['Had berapa'], viz: 'choice'},
    {id: 'A13', dur: 9.0, style: 'credits', text: CREDITS, viz: 'credits'},
  ],
};

const COVER_S = 0.5;

// ---------- sound: Stealth kit (money, policy), seed 142. Hero: the outlook band landing over Dec to Feb (A07). ----------
const CUES: Cue[] = [
  {line: 'A01', at: 0.6, sfx: 'counter', vol: 0.3},
  {line: 'A01', at: 2.4, sfx: 'stamp', vol: 0.34},
  {line: 'A02', at: 0.8, sfx: 'paper_slide', vol: 0.28},
  ...[1.6, 2.3, 3.0].map((at) => ({line: 'A02', at, sfx: 'stamp', vol: 0.3})),
  {line: 'A03', at: 0.6, sfx: 'whoosh', vol: 0.3},
  {line: 'A03', at: 1.8, sfx: 'whoosh', vol: 0.3},
  {line: 'A03', at: 2.8, sfx: 'pin', vol: 0.32},
  {line: 'A04', at: 0.3, sfx: 'paper_slide', vol: 0.3},
  ...[1.8, 2.3, 2.8].map((at) => ({line: 'A04', at, sfx: 'stamp', vol: 0.3})),
  {line: 'A05', at: 0.9, sfx: 'counter', vol: 0.3},
  {line: 'A05', at: 2.6, sfx: 'tick', vol: 0.26},
  {line: 'A06', at: 1.0, sfx: 'whoosh', vol: 0.3},
  {line: 'A06', at: 2.4, sfx: 'marker', vol: 0.28},
  {line: 'A06', at: 3.0, sfx: 'tick', vol: 0.26},
  {line: 'A07', at: 1.0, sfx: 'whoosh', vol: 0.36},
  {line: 'A07', at: 2.2, sfx: 'hit', vol: 0.42},
  {line: 'A08', at: 0.6, sfx: 'paper_slide', vol: 0.28},
  {line: 'A08', at: 2.4, sfx: 'pin', vol: 0.3},
  ...[0.9, 1.8, 2.7].map((at) => ({line: 'A09', at, sfx: 'type', vol: 0.28})),
  ...[0.8, 1.6].map((at) => ({line: 'A09B', at, sfx: 'pin', vol: 0.28})),
  {line: 'A10', at: 0.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'A10', at: 3.0, sfx: 'marker', vol: 0.28},
  {line: 'A11', at: 0.5, sfx: 'tick', vol: 0.26},
  {line: 'A12', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'A12', at: 0, sfx: 'bass_drop', vol: 0.7},
  {line: 'A12', at: 2.4, sfx: 'whoosh', vol: 0.32},
];
const IMPACTS: Impact[] = [
  {line: 'A07', at: 0, amp: 10},
  {line: 'A12', at: 0, amp: 12, flash: true}, // the film's one white flash
];

export const AfaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    split: Split,
    payers: Payers,
    scale: Scale,
    release: Release,
    none: NoViz,
    months: Months,
    example: Example,
    userpay: UserPay,
    proposal: Proposal,
    tips: Tips,
    choice: Choice,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  backdrop: PlateAfa, // meter and substation photos in slow motion, and the AFA chart across A05 to A07
  audioDir: 'bil',
  kit: {style: 'stealth', seed: 142},
  floor: true,
  cover: {component: AfaCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Pengguna'}},
  motion: 'grammar',
});
export const afaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
