import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {RailNode} from '../../components/silent/EventRail';
import {CLIP_A_S, CLIP_B_S, ClipA, Months, NoPipe, PAY_AT, Pipes, Routes, TwoSides} from './VizPaip';
import {NotSaid, Owed, PaipCover, PerHead, Premise, Record, SPLIT_S, STAMP_AT, Split, VOICE_AT, Water} from './VizPaip2';

// FOKUS, 3 Nov 2026: two cancelled pipelines (MPP, TSGP). Anwar in the Dewan Rakyat today: RM9.4b without tender, paid by date, RM8.3b
// (88%) against 13% reported work, RM8b owed to China Exim, RM5b repurposed on 30 Okt, loss now RM3b. MoF release of 5 Jun 2018 is the
// paper trail. Claims: research/fokus_paip_facts.md. Hero device: real footage, Anwar's answer over two pipes filling to scale.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'P01', label: 'Jawapan PM'},
    {from: 'P05', label: 'Dokumen 2018'},
    {from: 'P07', label: 'Lepas batal'},
    {from: 'P11', label: 'Siapa jawab'},
  ],
  disclosure: '',
  lines: [
    {id: 'P01', dur: CLIP_A_S + 0.5, style: 'none', text: 'Anwar kata dua paip bernilai RM9.4 bilion dibayar ikut tarikh.', viz: 'clipa'},
    {id: 'P02', dur: 8.0, text: 'Paip pertama 600 km, dari Jitra ke Melaka dan Port Dickson. Paip kedua 662 km, dari Kimanis ke Sandakan dan Tawau.', hl: ['600 km,', '662 km,'], viz: 'routes'},
    {id: 'P03', dur: CLIP_B_S + 0.5, style: 'none', text: 'Sampai 2018, RM8.3 bilion dah dibayar. Kerja dilaporkan baru 13%.', viz: 'pipes'},
    {id: 'P04', dur: 5.8, text: 'Julai 2018, Menteri Tenaga kata di Sabah belum ada paip dipasang.', hl: ['belum ada paip'], viz: 'nopipe'},
    {id: 'P05', dur: 7.0, text: 'Dokumen Kementerian Kewangan 2018 tunjuk, kontrak bekalan dibayar 95% dalam masa 11 bulan.', hl: ['95%'], viz: 'months'},
    {id: 'P06', dur: 7.6, text: 'Lim Guan Eng dedah angka ni pada 5 Jun 2018. Hari sama, Najib jawab semua prosedur diikut, dan dia alu-alukan siasatan.', hl: ['5 Jun 2018.'], viz: 'sides'},
    {id: 'P07', dur: 7.0, text: 'Ogos 2018, kerajaan Mahathir batalkan paip ni. Tapi RM8 bilion pinjaman tetap kena bayar balik.', hl: ['RM8 bilion'], viz: 'owed'},
    {id: 'P08', dur: SPLIT_S, text: 'Perjanjian 30 Oktober tukar RM5 bilion pinjaman jadi pembiayaan projek air. Kerugian kini RM3 bilion.', hl: ['RM3 bilion.'], viz: 'split'},
    {id: 'P09', dur: 6.2, text: 'Siapa bayar balik RM5 bilion tu, dan berapa faedahnya, belum ada yang sebut.', hl: ['belum ada yang sebut.'], viz: 'notsaid'},
    {id: 'P10', dur: 6.6, text: 'Projek air tu untuk utara Perak dan Pulau Pinang. Tempoh pembangunan fasa pertama enam tahun, kata Gamuda.', hl: ['enam tahun,'], viz: 'water'},
    {id: 'P11', dur: 5.0, text: 'Kerugian RM3 bilion tu kira-kira RM87 seorang penduduk Malaysia.', hl: ['RM87'], viz: 'perhead'},
    {id: 'P12', dur: 7.2, text: 'SPRM serbu pejabat berkaitan pada 2018. Setakat yang kami jumpa, belum ada sesiapa didakwa atas kontrak paip ni.', hl: ['belum ada sesiapa didakwa'], viz: 'record'},
    {id: 'P13', dur: 6.2, style: 'hook', text: 'Siapa patut jawab kerugian RM3 bilion ni?', hl: ['Siapa patut'], viz: 'choice'},
    {
      id: 'P14',
      dur: 7.2,
      style: 'credits',
      text: 'Sumber: Anwar Ibrahim, Dewan Rakyat 3 Nov (Parlimen Malaysia via Astro AWANI); siaran media Kementerian Kewangan 5 Jun 2018 dan 30 Okt 2026; The Star, FMT, Bernama, Malaysiakini, The Edge; DOSM. Laluan paip: ilustrasi.',
      viz: 'credits',
    },
  ],
};

const TIMELINE: RailNode[] = [
  {line: 'P07', label: 'OGOS 2018'},
  {line: 'P08', label: '30 OKT 2026'},
];

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX). Hero: 'register' as the money pipe fills. SFX stay low under his voice. ----------
const CUES: Cue[] = [
  {line: 'P02', at: 0.5, sfx: 'flow', vol: 0.2},
  {line: 'P02', at: 3.4, sfx: 'flow', vol: 0.2},
  {line: 'P03', at: 6.16, sfx: 'register', vol: 0.28},
  {line: 'P03', at: 15.72, sfx: 'impact_short', vol: 0.28},
  {line: 'P04', at: 1.2, sfx: 'paper_slide', vol: 0.3},
  ...PAY_AT.map((at) => ({line: 'P05', at, sfx: 'register', vol: 0.3})),
  {line: 'P06', at: 0.2, sfx: 'paper_slide', vol: 0.3},
  {line: 'P06', at: 2.8, sfx: 'paper_slide', vol: 0.3},
  {line: 'P07', at: 0.6, sfx: 'stamp', vol: 0.35},
  {line: 'P07', at: 4, sfx: 'tick', vol: 0.3},
  {line: 'P08', at: 3, sfx: 'tear', vol: 0.3},
  ...STAMP_AT.map((at) => ({line: 'P09', at, sfx: 'redact', vol: 0.3})),
  {line: 'P10', at: 0.8, sfx: 'flow', vol: 0.28},
  {line: 'P11', at: 1.6, sfx: 'coin_drop', vol: 0.35},
  {line: 'P12', at: 0.3, sfx: 'file_drop', vol: 0.3},
  {line: 'P12', at: 3.3, sfx: 'tick', vol: 0.3},
  {line: 'P13', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'P13', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'P03', at: 15.72, amp: 8},
  {line: 'P13', at: 0, amp: 12, flash: true},
];

export const PaipFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    clipa: ClipA,
    routes: Routes,
    pipes: Pipes,
    nopipe: NoPipe,
    months: Months,
    sides: TwoSides,
    owed: Owed,
    split: Split,
    notsaid: NotSaid,
    water: Water,
    perhead: PerHead,
    record: Record,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'P01', from: 0, to: CLIP_A_S},
    {line: 'P03', from: 0, to: CLIP_B_S},
    {line: 'P08', from: VOICE_AT, to: SPLIT_S},
  ],
  audioDir: 'bil',
  cover: {component: PaipCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Ekonomi'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const paipTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
