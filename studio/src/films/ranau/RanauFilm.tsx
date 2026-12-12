import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {RailNode} from '../../components/silent/EventRail';
import {Board, Hours, Inflow, NoShowMap, Outflow, Route, Where} from './VizRanau';
import {Decline, Minister, Premise, RanauCover, Then, Wait} from './VizRanau2';

// FOKUS, 31 Okt 2026: Hospital Ranau. JKN Sabah (via MMA Sabah, 31 Okt): 11 of its 19 MOs moved out in the permanent
// appointment exercise, 1 of 7 replacements reported, 9 doctors incl. the director; statewide shortfall about 245. A year
// after the same complaint (CodeBlue, Nov 2025). Claims: research/fokus_ranau_facts.md.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'R01', label: 'Ranau hari ini'},
    {from: 'R05', label: 'Seluruh Sabah'},
    {from: 'R09', label: 'Setahun lalu'},
    {from: 'R10', label: 'Jawapan KKM'},
  ],
  disclosure: '',
  lines: [
    {id: 'R01', dur: 6.4, style: 'hook', text: 'Hospital Ranau kini beroperasi dengan 9 doktor.', hl: ['9 doktor.'], viz: 'where'},
    {id: 'R02', dur: 8.0, text: '11 daripada 19 doktornya dipindah keluar. Daripada 7 pengganti, hanya 1 lapor diri.', hl: ['hanya 1 lapor diri.'], viz: 'board', reveal: true},
    {id: 'R03', dur: 8.6, text: 'Seorang doktornya menulis, mereka bertugas 48 hingga 72 jam berturut-turut.', hl: ['48 hingga 72 jam'], viz: 'hours'},
    {id: 'R04', dur: 7.0, text: 'Doktor sendiri iringi pesakit dengan ambulans ke hospital rujukan di Kota Kinabalu.', hl: ['Kota Kinabalu.'], viz: 'route'},
    {id: 'R05', dur: 6.6, text: 'Puncanya, pelantikan tetap doktor kontrak. 333 doktor dipindah keluar dari Sabah.', hl: ['333 doktor'], viz: 'outflow'},
    {id: 'R06', dur: 7.0, text: '269 dihantar masuk dari luar Sabah sebagai ganti. Hanya 89 lapor diri.', hl: ['Hanya 89'], viz: 'inflow'},
    {id: 'R07', dur: 6.8, text: 'Di 5 hospital, tiada seorang pun doktor yang dihantar datang.', hl: ['tiada seorang pun'], viz: 'noshow'},
    {id: 'R08', dur: 7.0, text: 'Pegawai perubatan di Sabah: 3,908 pada 2021. Kini 2,208.', hl: ['2,208.'], viz: 'decline'},
    {id: 'R09', dur: 8.0, text: 'November 2025, aduan sama dari Ranau. JKN Sabah hantar 5 doktor untuk membantu.', hl: ['aduan sama'], viz: 'then'},
    {id: 'R10', dur: 10.0, text: 'Menteri Kesihatan kata, 336 daripada 528 doktor yang ditawar ke Sabah lapor diri.', hl: ['336 daripada 528'], viz: 'minister'},
    {id: 'R11', dur: 9.0, text: '750 jawatan tetap baharu untuk Sabah dan Sarawak. Tarikh lapor diri dicadang: 15 Feb 2027.', hl: ['15 Feb 2027.'], viz: 'wait'},
    {id: 'R12', dur: 6.6, style: 'hook', text: 'Apa patut KKM tawarkan supaya doktor sanggup ke Sabah?', hl: ['Apa patut'], viz: 'choice'},
    {
      id: 'R13',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: MMA Sabah (data JKN Sabah) via FMT, Bernama, The Star; CodeBlue (data JKN Sabah, 7 Okt; surat doktor 26 Okt; 21 Nov 2025); Bernama (Dewan Rakyat 8 Okt). Imej satelit: Sentinel-2, EOX. Laluan: OSRM, OpenStreetMap.',
      viz: 'credits',
    },
  ],
};

/** The date rail: last year's complaint, the minister's answer, the next reporting date. */
const TIMELINE: RailNode[] = [
  {line: 'R09', label: 'NOV 2025'},
  {line: 'R10', label: '8 OKT 2026'},
  {line: 'R11', label: '15 FEB 2027'},
];

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX). Hero: 'door_shut' as the 11 tags leave the board. ----------
const CUES: Cue[] = [
  {line: 'R01', at: 0.5, sfx: 'ping', vol: 0.3},
  {line: 'R01', at: 1.6, sfx: 'shutter', vol: 0.28},
  ...Array.from({length: 19}, (_, i) => ({line: 'R02', at: 0.2 + i * 0.04, sfx: 'data_tick', vol: 0.12})),
  {line: 'R02', at: 1.6, sfx: 'door_creak', vol: 0.25},
  {line: 'R02', at: 2.6, sfx: 'door_shut', vol: 0.5},
  {line: 'R02', at: 3.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'R02', at: 4.9, sfx: 'tick', vol: 0.35},
  {line: 'R02', at: 6.3, sfx: 'impact_short', vol: 0.35},
  {line: 'R03', at: 0.6, sfx: 'clock', vol: 0.3},
  {line: 'R03', at: 3.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'R04', at: 0.6, sfx: 'engine', vol: 0.22},
  {line: 'R04', at: 3.6, sfx: 'ping', vol: 0.3},
  {line: 'R05', at: 0.4, sfx: 'cascade', vol: 0.3},
  {line: 'R06', at: 0.3, sfx: 'cascade', vol: 0.25},
  {line: 'R06', at: 2.6, sfx: 'tally', vol: 0.3},
  ...Array.from({length: 18}, (_, i) => ({line: 'R07', at: 0.6 + i * 0.12, sfx: 'data_tick', vol: 0.14})),
  {line: 'R07', at: 2.4, sfx: 'marker', vol: 0.3},
  {line: 'R08', at: 0.4, sfx: 'chart', vol: 0.3},
  {line: 'R08', at: 2.5, sfx: 'tick', vol: 0.3},
  {line: 'R09', at: 0.2, sfx: 'paper_slide', vol: 0.32},
  {line: 'R09', at: 3.6, sfx: 'stamp', vol: 0.35},
  {line: 'R10', at: 1.0, sfx: 'roll', vol: 0.3},
  {line: 'R10', at: 3.4, sfx: 'paper_slide', vol: 0.28},
  {line: 'R11', at: 1.0, sfx: 'clock', vol: 0.28},
  {line: 'R11', at: 4.0, sfx: 'tick', vol: 0.3},
  {line: 'R12', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'R12', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'R02', at: 0, amp: 10},
  {line: 'R12', at: 0, amp: 12, flash: true},
];

export const RanauFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    where: Where,
    board: Board,
    hours: Hours,
    route: Route,
    outflow: Outflow,
    inflow: Inflow,
    noshow: NoShowMap,
    decline: Decline,
    then: Then,
    minister: Minister,
    wait: Wait,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: RanauCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Kesihatan'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const ranauTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
