import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {RailNode} from '../../components/silent/EventRail';
import {Chain, Dont, MasCover, Notice, Phish, Premise, Window, makeScore} from './VizMas';
import {makeClock} from './VizMas2';

// FOKUS, 2 Nov 2026: Malaysia Airlines says customer data processed through Amadeus between Aug 2023 and Sep 2026 may have
// been affected (MAS website, 31 Okt 08:30). JAL (92,000 customers, emailed) and Cathay Pacific (53,000 bookings) published
// numbers, data types and an apology on 30 Okt; MAS's notice gives none. The law (Act A1727 s.12B, PDP Commissioner guideline
// 25 Feb 2025): Commissioner within 72 hours of the processor's notice, customers directly within 7 days, when harm is
// significant. Closing (user pick 2 Nov): 'Bila patut MAS beritahu berapa pelanggan terjejas?'.
// Claims: research/fokus_mas_amadeus_facts.md. Hero device: scorecard (what each airline told customers), none in the last 5.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'M01', label: 'Apa berlaku'},
    {from: 'M04', label: 'Syarikat lain'},
    {from: 'M06', label: 'Undang-undang'},
    {from: 'M08', label: 'Awas penipuan'},
  ],
  disclosure: '',
  lines: [
    {id: 'M01', dur: 6.6, style: 'hook', text: 'Data pelanggan MAS mungkin terjejas.', hl: ['mungkin terjejas.'], viz: 'notice'}, // v1 hook ran 5 lines into the quote card
    {id: 'M02', dur: 8.4, text: 'Data yang terlibat diproses melalui Amadeus antara Ogos 2023 dan September 2026.', hl: ['Ogos 2023 dan September 2026.'], viz: 'window'},
    {id: 'M03', dur: 7.4, text: 'Amadeus urus sistem tempahan ratusan syarikat penerbangan. MAS kata sistemnya sendiri tidak diceroboh.', hl: ['tidak diceroboh.'], viz: 'chain'},
    {id: 'M04', dur: 8.6, text: 'Japan Airlines umum 92,000 pelanggan terjejas dan sudah e-mel mereka. Cathay Pacific, 53,000 tempahan.', hl: ['92,000 pelanggan'], viz: 'score'},
    {id: 'M05', dur: 8.0, text: 'Kenyataan MAS tidak sebut berapa pelanggan, data apa, atau sama ada mereka akan dimaklumkan secara terus.', hl: ['tidak sebut'], viz: 'score2', reveal: true},
    {id: 'M06', dur: 8.4, text: 'Jika boleh mendatangkan kemudaratan ketara, atau melibatkan lebih 1,000 orang, syarikat wajib lapor kepada Pesuruhjaya dalam 72 jam.', hl: ['72 jam.'], viz: 'clock'}, // guideline 5.2: significant scale counts for the Commissioner only
    {id: 'M07', dur: 7.4, text: 'Pelanggan terjejas pula mesti dimaklumkan terus, dalam 7 hari selepas itu.', hl: ['7 hari'], viz: 'clock2'},
    {id: 'M08', dur: 7.6, text: 'Penipu boleh guna nama dan nombor tempahan sebenar untuk menghantar mesej palsu.', hl: ['mesej palsu.'], viz: 'phish'},
    {id: 'M09', dur: 7.0, text: 'MAS kata tiada bukti data kewangan dicapai. Jangan beri nombor kad atau OTP.', hl: ['Jangan beri'], viz: 'dont'},
    {id: 'M10', dur: 6.6, style: 'hook', text: 'Bila patut MAS beritahu berapa pelanggan terjejas?', hl: ['Bila patut'], viz: 'choice'},
    {
      id: 'M11',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Malaysia Airlines (31 Okt); Japan Airlines, Cathay Pacific (30 Okt); Amadeus (Okt 2026); Akta A1727 dan Garis Panduan Pemberitahuan Pelanggaran Data Peribadi, Pesuruhjaya Perlindungan Data Peribadi (25 Feb 2025). Foto: Masakatsu Ukon, CC BY-SA 2.0.',
      viz: 'credits',
    },
  ],
};

/** The date rail: when the window opened, the first airline notices, MAS's notice. */
const TIMELINE: RailNode[] = [
  {line: 'M02', label: 'OGO 2023'},
  {line: 'M04', label: '30 OKT 2026'},
  {line: 'M05', label: '31 OKT 2026'},
];

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

const COVER_S = 0.5;
const Score = makeScore('M04', 'M05');
const Clock = makeClock('M06', 'M07');

// ---------- sound (public/bil/sfxn, reused; no new SFX). Hero: 'redact' as the MAS column fills with "Tidak disebut". ----------
const CUES: Cue[] = [
  {line: 'M01', at: 0.5, sfx: 'ping', vol: 0.3},
  {line: 'M01', at: 1.0, sfx: 'paper_slide', vol: 0.3},
  {line: 'M01', at: 2.3, sfx: 'marker', vol: 0.28},
  {line: 'M02', at: 0.9, sfx: 'alarm', vol: 0.2},
  ...Array.from({length: 12}, (_, i) => ({line: 'M02', at: 1.0 + i * 0.22, sfx: 'data_tick', vol: 0.12})),
  {line: 'M02', at: 3.6, sfx: 'tick', vol: 0.32},
  {line: 'M03', at: 0.3, sfx: 'tap', vol: 0.25},
  {line: 'M03', at: 2.6, sfx: 'stamp', vol: 0.38},
  {line: 'M04', at: 0.4, sfx: 'paper_slide', vol: 0.28},
  ...Array.from({length: 3}, (_, i) => ({line: 'M04', at: 1.1 + i * 0.5, sfx: 'tick', vol: 0.2})),
  ...Array.from({length: 3}, (_, i) => ({line: 'M05', at: 0.6 + i * 0.45, sfx: 'redact', vol: 0.4})),
  {line: 'M06', at: 0.3, sfx: 'clock', vol: 0.28},
  {line: 'M06', at: 1.3, sfx: 'tick', vol: 0.3},
  {line: 'M06', at: 3.0, sfx: 'gavel', vol: 0.3},
  {line: 'M07', at: 0.5, sfx: 'notif', vol: 0.3},
  {line: 'M08', at: 0.3, sfx: 'vibrate', vol: 0.3},
  ...Array.from({length: 3}, (_, i) => ({line: 'M08', at: 1.8 + i * 0.8, sfx: 'marker', vol: 0.22})),
  {line: 'M09', at: 0.3, sfx: 'lock', vol: 0.3},
  {line: 'M09', at: 1.4, sfx: 'tick', vol: 0.25},
  {line: 'M09', at: 2.5, sfx: 'tick', vol: 0.25},
  {line: 'M10', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'M10', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'M05', at: 0, amp: 10},
  {line: 'M10', at: 0, amp: 12, flash: true},
];

export const MasFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    notice: Notice,
    window: Window,
    chain: Chain,
    score: Score,
    score2: Score,
    clock: Clock,
    clock2: Clock,
    phish: Phish,
    dont: Dont,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: MasCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Pengguna'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const masTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
