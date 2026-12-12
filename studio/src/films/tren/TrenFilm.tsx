import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {RailNode} from '../../components/silent/EventRail';
import {Cause, Distance, Fleet, Line, Months, Teaser, Threads} from './VizTren';
import {Cost, Dates, Deliveries, Interim, Load, Premise, TrenCover} from './VizTren2';

// FOKUS, 30 Okt 2026: packed trains. The PM told the Transport Minister to act after a Threads complaint; the Kelana
// Jaya line carries 290,000 a day, breaks down more often (749 km vs 1,066 km between incidents), and its 26 new trains
// arrive from March 2029 (Sep 2028 was said on 7 Jan). Claim table: research/fokus_tren_facts.md (ids in comments).

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'T01', label: 'Penuh'},
    {from: 'T04', label: 'Kenapa rosak'},
    {from: 'T11', label: 'Tren baharu'},
    {from: 'T16', label: 'Sementara itu'},
  ],
  disclosure: '',
  lines: [
    {id: 'T01', dur: 7.0, style: 'hook', text: 'Tren penuh hari-hari. PM arah menteri bertindak segera.', hl: ['Tren penuh hari-hari.'], viz: 'threads'},
    {id: 'T02', dur: 5.8, text: 'Penumpang paling ramai: LRT Kelana Jaya, 290,000 sehari.', hl: ['LRT Kelana Jaya,'], viz: 'line'},
    {id: 'T03', dur: 4.8, style: 'hook', text: 'Tren baharu? Tiba paling awal Mac 2029.', hl: ['Mac 2029.'], viz: 'teaser'},
    {id: 'T04', dur: 6.2, text: 'Laluan ini ada 74 tren. 26 daripadanya generasi pertama, berusia lebih 17 tahun.', hl: ['lebih 17 tahun.'], viz: 'fleet'},
    {id: 'T05', dur: 6.4, text: 'Insiden makin kerap. Jan hingga Ogos 2025: satu insiden setiap 1,066 km perjalanan.', hl: ['Insiden makin kerap.'], viz: 'distance'},
    {id: 'T06', dur: 5.6, text: 'Tempoh sama 2026: setiap 749 km. Kira-kira 30% lebih teruk, kata Prasarana.', hl: ['749 km.'], viz: 'distance'},
    {id: 'T07', dur: 4.8, text: '90% gangguan berpunca daripada tren itu sendiri.', hl: ['tren itu sendiri.'], viz: 'cause'},
    {id: 'T08', dur: 5.4, text: 'Kebanyakannya brek kecemasan, yang aktif bila sensor laju tak sepadan.', hl: ['brek kecemasan,'], viz: 'cause'},
    {id: 'T09', dur: 6.0, text: 'Alat ganti sensor itu ambil 8 hingga 12 bulan untuk dibekal.', hl: ['8 hingga 12 bulan'], viz: 'months'},
    {id: 'T10', dur: 7.0, text: 'April lalu, faktor muatan laluan ini 109%, kata Rapid Rail.', hl: ['109%,'], viz: 'load'},
    {id: 'T11', dur: 8.0, text: 'Baik pulih tren lama hampir sama mahal dengan beli baharu. Jadi 26 tren baharu ditempah.', hl: ['26 tren baharu'], viz: 'cost'},
    {id: 'T12', dur: 6.0, text: '7 Jan: Menteri Pengangkutan kata tren baharu pertama dijangka tiba Sep 2028.', hl: ['Sep 2028.'], viz: 'dates'},
    {id: 'T13', dur: 6.0, text: '20 Mei: Rapid Rail kata tren pertama tiba 2029, tren baharu dijangka mula beroperasi 2031.', hl: ['mula beroperasi 2031.'], viz: 'dates'},
    {id: 'T14', dur: 6.2, text: 'Okt: Prasarana kata tren pertama tiba Mac 2029. Selepas itu, dua sebulan.', hl: ['Mac 2029.'], viz: 'dates', reveal: true},
    {id: 'T15', dur: 6.4, text: 'Kiraan PAKSI: tren ke-26 tiba kira-kira awal 2030.', hl: ['awal 2030.'], viz: 'deliveries'},
    {id: 'T16', dur: 7.6, text: 'Sementara itu, ini langkah yang sedang diambil.', hl: ['Sementara itu,'], viz: 'interim'},
    {id: 'T17', dur: 6.2, style: 'hook', text: 'Sebelum tren baharu beroperasi, apa patut Prasarana buat?', hl: ['apa patut'], viz: 'choice'},
    {
      id: 'T18',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Bernama, FMT, Malay Mail, Berita Harian, theSun, paultan.org. Peta: © OpenStreetMap. Foto: Wikimedia Commons.',
      viz: 'credits',
    },
  ],
};

/** The date rail: each official's date for the first new train, Jan to Okt 2026. */
const TIMELINE: RailNode[] = [
  {line: 'T12', label: '7 JAN 2026'},
  {line: 'T13', label: '20 MEI 2026'},
  {line: 'T14', label: 'OKT 2026'},
];

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX) ----------
const CUES: Cue[] = [
  {line: 'T01', at: 0.4, sfx: 'notif', vol: 0.3},
  {line: 'T01', at: 1.7, sfx: 'notif', vol: 0.35},
  {line: 'T02', at: 0.3, sfx: 'passby', vol: 0.3},
  {line: 'T02', at: 1.5, sfx: 'counter', vol: 0.3},
  {line: 'T03', at: 0.9, sfx: 'stamp', vol: 0.4},
  ...[0, 1, 2, 3, 4].map((i) => ({line: 'T04', at: 0.3 + i * 0.35, sfx: 'data_tick', vol: 0.2})),
  {line: 'T04', at: 2.4, sfx: 'marker', vol: 0.35},
  {line: 'T05', at: 0.4, sfx: 'engine', vol: 0.2},
  {line: 'T05', at: 2.8, sfx: 'alarm', vol: 0.22},
  {line: 'T06', at: 0.3, sfx: 'engine', vol: 0.2},
  {line: 'T06', at: 2.7, sfx: 'alarm', vol: 0.28},
  ...[0, 1, 2, 3].map((i) => ({line: 'T07', at: 0.4 + i * 0.4, sfx: 'tick2', vol: 0.22})),
  {line: 'T08', at: 0.6, sfx: 'scan', vol: 0.28},
  ...[0, 1, 2, 3].map((i) => ({line: 'T09', at: 0.5 + i * 0.66, sfx: 'clock', vol: 0.22})),
  {line: 'T10', at: 0.4, sfx: 'crowd', vol: 0.22},
  {line: 'T10', at: 2.9, sfx: 'door_shut', vol: 0.35},
  {line: 'T11', at: 0.4, sfx: 'chart', vol: 0.28},
  {line: 'T11', at: 2.8, sfx: 'file_drop', vol: 0.32},
  {line: 'T12', at: 0.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'T13', at: 0.6, sfx: 'card_flip', vol: 0.3},
  {line: 'T14', at: 0.6, sfx: 'splitflap', vol: 0.35},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({line: 'T15', at: 0.6 + i * 0.55, sfx: 'tally', vol: 0.22})),
  {line: 'T16', at: 0.9, sfx: 'tick', vol: 0.3},
  {line: 'T16', at: 1.8, sfx: 'tick', vol: 0.3},
  {line: 'T17', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'T17', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'T03', at: 0.9, amp: 6},
  {line: 'T14', at: 0, amp: 10},
  {line: 'T17', at: 0, amp: 12, flash: true},
];

export const TrenFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    threads: Threads,
    line: Line,
    teaser: Teaser,
    fleet: Fleet,
    distance: Distance,
    cause: Cause,
    months: Months,
    load: Load,
    cost: Cost,
    dates: Dates,
    deliveries: Deliveries,
    interim: Interim,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: TrenCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Pengguna'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const trenTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
