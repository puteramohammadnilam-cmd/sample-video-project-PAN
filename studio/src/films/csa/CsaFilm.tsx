import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {RailNode} from '../../components/silent/EventRail';
import {Ledger, Money, Quote, Reforms, Roster, Signing} from './VizCsa';
import {ClipVote, Clause, CsaCover, MouCover, Premise, Seats, Versus} from './VizCsa2';

// FOKUS, 30 Okt 2026: the CSA. 13 opposition MPs signed on 29 Okt to back the government and Budget 2027 to the end of
// the term, for equal constituency allocations, and asked for reforms incl. a PM term limit. That limit was promised in
// the 2021 MoU and fell 2 votes short on 2 Mac 2026, when 7 of these 13 did not vote yes. Claims: research/fokus_csa_facts.md.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'C01', label: 'Tandatangan'},
    {from: 'C03', label: 'Beri dan dapat'},
    {from: 'C08', label: 'Janji 2021'},
    {from: 'C13', label: 'Melaka'},
  ],
  disclosure: '',
  lines: [
    {id: 'C01', dur: 7.0, style: 'hook', text: 'Muhyiddin tandatangan perjanjian sokong kerajaan.', hl: ['sokong kerajaan.'], viz: 'signing'},
    {id: 'C02', dur: 6.6, text: 'Namanya CSA. 13 Ahli Parlimen terlibat, termasuk Syed Saddiq dan 6 MP Bebas.', hl: ['13 Ahli Parlimen'], viz: 'roster'},
    {id: 'C03', dur: 6.6, text: 'Mereka janji sokong kerajaan dan Belanjawan 2027 hingga akhir penggal.', hl: ['hingga akhir penggal.'], viz: 'give'},
    {id: 'C04', dur: 5.6, text: 'Tapi Muhyiddin kata Bersatu kekal pembangkang.', hl: ['kekal pembangkang.'], viz: 'oppo'},
    {id: 'C05', dur: 6.4, text: 'Balasannya, peruntukan kawasan sama seperti Ahli Parlimen kerajaan.', hl: ['peruntukan kawasan'], viz: 'get'},
    {id: 'C06', dur: 7.4, text: 'Kira-kira RM3 juta setahun seorang, kata Muhyiddin. Untuk 13 MP, RM39 juta.', hl: ['RM39 juta.'], viz: 'money'},
    {id: 'C07', dur: 7.0, text: 'Mereka juga mahu dua reformasi sebelum penggal tamat. Satu daripadanya, had tempoh PM.', hl: ['had tempoh PM.'], viz: 'reforms'},
    {id: 'C08', dur: 6.8, text: 'Kerajaan kata CSA ini ikut templat MoU 2021 antara kerajaan Ismail Sabri dan PH.', hl: ['MoU 2021'], viz: 'mou'},
    {id: 'C09', dur: 7.0, text: 'Dalam MoU itu, had tempoh PM 10 tahun dijanji selewat-lewatnya 2022.', hl: ['10 tahun'], viz: 'clause'},
    {id: 'C10', dur: 7.4, text: 'Janji itu tak ditunaikan. 2\u00A0Mac 2026, RUU had 10 tahun diundi. Setuju 146, perlu 148.', hl: ['perlu 148.'], viz: 'vote'},
    {id: 'C11', dur: 7.4, text: '7 daripada 13 MP CSA tak undi setuju hari itu. 5 tak hadir, 2 tak mengundi.', hl: ['7 daripada 13'], viz: 'seats', reveal: true},
    {id: 'C12', dur: 6.6, text: 'Jika 7 itu setuju dan undi lain kekal, jumlahnya 153, melepasi 148.', hl: ['153,'], viz: 'sum'},
    {id: 'C13', dur: 7.2, text: 'Di PRN Melaka 14\u00A0Nov, Bersatu guna logo sendiri. Ia dijangka lawan PH di 4 kerusi.', hl: ['lawan PH'], viz: 'melaka'},
    {id: 'C14', dur: 6.2, style: 'hook', text: 'Bila patut RUU had tempoh PM dibentang semula?', hl: ['Bila patut'], viz: 'choice'},
    {
      id: 'C15',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Bernama, Malaysiakini, FMT, Penyata Rasmi Dewan Rakyat 2 Mac 2026, MoU 13 Sep 2021 (Parlimen Malaysia). Foto: Bernama, Facebook Muhyiddin Yassin. Video: Parlimen Malaysia.',
      viz: 'credits',
    },
  ],
};

/** The date rail: the 2021 promise, the March vote, the Melaka poll. */
const TIMELINE: RailNode[] = [
  {line: 'C08', label: '13 SEP 2021'},
  {line: 'C10', label: '2 MAC 2026'},
  {line: 'C13', label: '14 NOV 2026'},
];

const Oppo: React.FC<{id: string}> = ({id}) => (
  <Quote id={id} photo="csa/muhyiddin_crop.jpg" who="MUHYIDDIN YASSIN, PRESIDEN BERSATU" quote="“Kami kekal pembangkang.”" src="MALAYSIAKINI 29 OKT, TERJEMAHAN PAKSI. BERNAMA: TIDAK BERMAKNA BERSATU MENYERTAI KERAJAAN" credit="FOTO: FACEBOOK MUHYIDDIN YASSIN, 29 OKT" />
);
const Give: React.FC<{id: string}> = ({id}) => <Ledger id={id} side="give" />;
const Get: React.FC<{id: string}> = ({id}) => <Ledger id={id} side="get" />;
const Mark7: React.FC<{id: string}> = ({id}) => <Seats id={id} mode="mark" />;
const Sum: React.FC<{id: string}> = ({id}) => <Seats id={id} mode="move" />;
const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX). Hero: 'ballot' on the 7 seats. ----------
const CUES: Cue[] = [
  {line: 'C01', at: 0.5, sfx: 'shutter', vol: 0.3},
  {line: 'C01', at: 1.2, sfx: 'stamp', vol: 0.35},
  ...Array.from({length: 13}, (_, i) => ({line: 'C02', at: 0.45 + i * 0.12, sfx: 'data_tick', vol: 0.16})),
  ...[0, 1, 2].map((i) => ({line: 'C03', at: 0.8 + i * 1.1, sfx: 'tick', vol: 0.3})),
  {line: 'C04', at: 0.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'C05', at: 0.8, sfx: 'tick', vol: 0.3},
  ...Array.from({length: 13}, (_, i) => ({line: 'C06', at: 1.25 + i * 0.23, sfx: 'coin_drop', vol: 0.14})),
  {line: 'C06', at: 4.3, sfx: 'register', vol: 0.3},
  {line: 'C07', at: 0.6, sfx: 'card_flip', vol: 0.3},
  {line: 'C07', at: 1.8, sfx: 'card_flip', vol: 0.3},
  {line: 'C08', at: 0.4, sfx: 'paper_slide', vol: 0.35},
  {line: 'C09', at: 3.0, sfx: 'marker', vol: 0.35},
  {line: 'C09', at: 4.6, sfx: 'marker', vol: 0.35},
  {line: 'C11', at: 0.2, sfx: 'cascade', vol: 0.3},
  {line: 'C11', at: 2.0, sfx: 'ballot', vol: 0.55},
  {line: 'C12', at: 0.8, sfx: 'roll', vol: 0.3},
  {line: 'C12', at: 3.0, sfx: 'bell', vol: 0.35},
  ...[0, 1, 2, 3].map((i) => ({line: 'C13', at: 0.8 + i * 0.45, sfx: 'chess', vol: 0.25})),
  {line: 'C14', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'C14', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'C11', at: 0, amp: 10},
  {line: 'C14', at: 0, amp: 12, flash: true},
];

export const CsaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    signing: Signing,
    roster: Roster,
    give: Give,
    oppo: Oppo,
    get: Get,
    money: Money,
    reforms: Reforms,
    mou: MouCover,
    clause: Clause,
    vote: ClipVote,
    seats: Mark7,
    sum: Sum,
    melaka: Versus,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: CsaCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Politik'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const csaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
