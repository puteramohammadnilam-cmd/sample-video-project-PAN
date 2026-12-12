import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Calendar, Schedule, Speaker, Status, Threshold} from './Viz';

// FOKUS 16 Okt 2026 (night). Facts: research/fokus_spm_jerebu_facts.md. Reply to viewer hani91142 ("risau ... SPM").
// SPM starts Monday 26 Okt; Johor schools shut 7 school days; KPM's threshold moved 200, 180, 200 in 9 days; no KPM word on
// SPM and the haze found as of 16 Okt night. Motion grammar: dated threshold lines slide on the event rail.

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'L01', label: 'SPM'},
    {from: 'L03', label: 'Sekolah tutup'},
    {from: 'L05', label: 'Ambang tukar'},
    {from: 'L08', label: 'Pelan SPM'},
  ],
  disclosure: '',
  lines: [
    {id: 'L01', dur: 6.0, text: 'SPM mula Isnin 26 Okt. Sekolah Johor dah tutup 7 hari.', hl: ['26 Okt', '7 hari'], viz: 'cal'},
    {id: 'L02', dur: 6.2, text: '420,879 calon. Mula dengan Ujian Bertutur Bahasa Melayu.', hl: ['420,879 calon'], src: 'KPM, 18 Ogos 2026', viz: 'sched'},
    {id: 'L03', dur: 5.4, text: 'Johor tutup semua sekolah 8 dan 9 Okt, kemudian 12 hingga 16 Okt. PdPR diteruskan.', hl: ['8 dan 9 Okt', '12 hingga 16 Okt'], viz: 'cal'},
    {id: 'L04', dur: 4.6, text: 'Isnin 19 Okt? Setakat awal pagi 17 Okt, belum diumumkan.', hl: ['belum diumumkan'], viz: 'cal'},
    {id: 'L05', dur: 3.8, text: '7 Okt: KPM tutup sekolah jika IPU 200.', hl: ['200'], src: 'Bernama', viz: 'ipu'},
    {id: 'L06', dur: 4.8, text: '8 Okt: ambang turun ke 180.', hl: ['180'], src: 'KPM via RTM', viz: 'ipu'},
    {id: 'L07', dur: 3.8, text: '15 Okt: kembali ke 200.', hl: ['200'], src: 'Bernama', viz: 'ipu', reveal: true},
    {id: 'L08', dur: 6.2, text: 'UASA minggu depan ditangguhkan. Tentang SPM dan jerebu, kami belum jumpa kenyataan KPM setakat 17 Okt.', hl: ['ditangguhkan'], src: 'KPM via Bernama, 15 Okt', viz: 'status'},
    {id: 'L09', dur: 7.4, text: '“Kalau ia berpanjangan sampai November dan Disember, mungkin kita kena ada pelan kontingensi untuk peperiksaan SPM.”', hl: ['pelan kontingensi'], src: 'Media Selangor, 9 Okt', viz: 'speaker'},
    {id: 'L10', dur: 5.4, style: 'hook', text: 'Bila patut KPM umum pelan SPM kalau jerebu berlarutan?', hl: ['Bila patut'], viz: 'question'},
    {
      id: 'L11',
      dur: 6.5,
      style: 'credits',
      text: 'Sumber: KPM (kenyataan SPM 18 Ogos 2026), Bernama, RTM, Kosmo, Berita Harian, The Star, Media Digital Johor, Media Selangor. Foto: jerebu di Kuala Lumpur, Sep 2026 (Wikimedia Commons, CC0).',
      viz: 'credits',
    },
  ],
};

const SpmCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/haze_kl_2026-09_cc0.jpg', credit: 'Foto fail: jerebu di Kuala Lumpur, Sep 2026 (Wikimedia Commons, CC0)', focusX: 960, scale: 1.25, top: 40}}
    kicker="Jerebu dan SPM"
    pre="Sekolah Johor tutup 7 hari"
    lines={['SPM MULA', '26 OKT']}
  />
);
const COVER_S = 0.5;

const CUES: Cue[] = [
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({line: 'L01', at: 0.7 + i * 0.16, sfx: 'stamp', vol: 0.32})),
  {line: 'L01', at: 2.1, sfx: 'marker', vol: 0.5},
  ...[0, 1, 2, 3].map((i) => ({line: 'L02', at: 0.9 + i * 0.3, sfx: 'tick', vol: 0.35})),
  {line: 'L04', at: 0.4, sfx: 'ping', vol: 0.4},
  {line: 'L06', at: 0.6, sfx: 'servo', vol: 0.4},
  {line: 'L07', at: 0.6, sfx: 'servo', vol: 0.4},
  {line: 'L08', at: 1.0, sfx: 'stamp_hard', vol: 0.6},
  {line: 'L08', at: 2.6, sfx: 'stamp', vol: 0.55},
  {line: 'L10', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L10', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L08', at: 1.0, amp: 10, flash: true},
  {line: 'L10', at: 0, amp: 12, flash: true},
];

export const SpmFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {cal: Calendar, sched: Schedule, ipu: Threshold, status: Status, speaker: Speaker, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: SpmCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Sekolah'}},
  motion: 'grammar',
  timeline: [
    {line: 'L05', label: '7 Okt'},
    {line: 'L06', label: '8 Okt'},
    {line: 'L07', label: '15 Okt'},
  ],
});
export const spmTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
