import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {CLIP_JAUH_S, CLIP_PANIK_S, CLIP_TARGET_S, ClipJauh, ClipPanik, ClipTarget} from './ClipsSiber';
import {GlobeCheck, SONAR_AT, SiberCover, Tally} from './GlobeSiber';
import {DaysBars, FiveSteps, GuideCash, GuideKit, HomeRecord, MyGuide, Neighbours, OrderKSN, Premise, TwoReasons, Zahid} from './VizSiber';

// FOKUS DUNIA, EDISI KHAS, 3 Nov 2026 event, posted 4 Nov: Anwar reads a government statement on cyber and hybrid threats and says Malaysia is among the
// targets. The film checks his four overseas cases against each country's own record, then asks what a household is actually told to do.
// Claims: research/fokus_siber_facts.md. Hero device: globe flight (none in the last 5). Hero SFX: sonar. Official clips are supporting, not the hero.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'S01', label: 'Amaran'},
    {from: 'S05', label: 'Empat negara'},
    {from: 'S14', label: 'Kenapa Malaysia'},
    {from: 'S18', label: 'Apa kerajaan buat'},
    {from: 'S20', label: 'Apa awak boleh buat'},
  ],
  disclosure: '',
  lines: [
    {id: 'S01', dur: CLIP_TARGET_S + 0.5, style: 'none', text: 'Empat kes siber diumum dalam kurang sebulan. Anwar kata Malaysia pun antara sasaran.', viz: 'cliptarget'},
    {id: 'S02', dur: 6.2, text: 'Isnin 2 November, Majlis Keselamatan Negara mesyuarat khas. Selasa pagi, Anwar baca kenyataan rasmi di Dewan Rakyat.', hl: ['mesyuarat khas.'], viz: 'globe'},
    {id: 'S03', dur: CLIP_JAUH_S + 0.4, style: 'none', text: 'Jangan kita fikir ancaman ini ancaman yang jauh dari kita.', viz: 'clipjauh'},
    {id: 'S04', dur: 5.2, text: 'Dia sebut empat kes. Semuanya benar berlaku, tapi butirannya lain-lain. Jadi kami semak satu-satu.', hl: ['kami semak satu-satu.'], viz: 'globe'},
    {id: 'S05', dur: 7.4, text: 'Belgium, malam 27 Oktober. Serangan siber kena Kementerian Kewangan. Portal cukai MyMinfin ditutup.', hl: ['Portal cukai MyMinfin ditutup.'], viz: 'globe'},
    {id: 'S06', dur: 6.0, move: 'cut', text: 'Kementerian kata serangan dihentikan dan tiada data bocor. Tarikh akhir penyata cukai dilanjutkan ke 16 November.', hl: ['tiada data bocor.'], viz: 'globe'},
    {id: 'S07', dur: 7.6, text: 'Denmark, 5 Oktober. Kerajaan kata nama, alamat dan nombor pengenalan CPR 8.8 juta orang diakses tanpa kebenaran.', hl: ['8.8 juta orang'], viz: 'globe'},
    {id: 'S08', dur: 6.0, move: 'cut', text: 'Angka tu termasuk yang dah meninggal dan berhijrah. Caranya, akses sah sebuah syarikat swasta disalah guna.', hl: ['akses sah'], viz: 'globe'},
    {id: 'S09', dur: 7.8, text: 'Amerika Syarikat, 26 Oktober, seminggu sebelum pilihan raya. Sistem lapor belanja kempen FEC tutup hampir dua hari.', hl: ['hampir dua hari.'], viz: 'globe'},
    {id: 'S10', dur: 6.0, move: 'cut', text: 'Daftar pengundi tak terlibat, kata pesuruhjaya FEC. Emel pegawainya sebut ada pihak cuba ceroboh, lapor Reuters.', hl: ['cuba ceroboh,'], viz: 'globe'},
    {id: 'S11', dur: 7.0, text: 'Jepun, 13 Oktober. Polis diberitahu kontraktor mereka, Arcadia, kena akses tanpa kebenaran.', hl: ['Arcadia,'], viz: 'globe'},
    {id: 'S12', dur: 6.0, move: 'cut', text: 'Kira-kira 125,000 rekod kakitangan polis mungkin bocor. Kebocoran maklumat siasatan tak disahkan.', hl: ['125,000 rekod'], viz: 'globe'},
    {id: 'S13', dur: 7.0, text: 'Empat kes, empat cara berbeza. Setakat ini, tiada negara atau kumpulan dinamakan dalam mana-mana kes.', hl: ['tiada negara atau kumpulan dinamakan'], viz: 'tally'},
    {id: 'S14', dur: 6.4, text: 'Kenapa Malaysia? Anwar bagi dua sebab: kekuatan pusat data, dan pendirian tegas tentang Palestin dan Gaza.', hl: ['dua sebab:'], viz: 'reasons'},
    {id: 'S15', dur: 5.6, text: 'Dia kata tak semua maklumat boleh didedahkan, dan minta MKN beri taklimat tertutup kepada semua MP.', hl: ['taklimat tertutup'], viz: 'reasons'},
    {id: 'S16', dur: 7.0, text: 'Jiran pun ada rekod. Singapura: 4 syarikat telco disasar. Indonesia: pusat data nasional kena ransomware, imigresen terganggu.', hl: ['Jiran pun ada rekod.'], viz: 'neighbours'},
    {id: 'S17', dur: 6.4, text: 'Malaysia pun pernah. Mac 2025, penggodam minta US$10 juta daripada MAHB, kata Anwar. MAHB kata operasi tak terjejas.', hl: ['US$10 juta'], viz: 'home'},
    {id: 'S18', dur: 8.6, text: 'Dalam kenyataan itu, Anwar senarai lima langkah.', hl: ['lima langkah.'], viz: 'five'},
    {id: 'S19', dur: 6.4, text: 'Ketua Setiausaha Negara suruh kementerian semak pelan kesinambungan. Bank Negara dijadual panggil institusi kewangan.', hl: ['pelan kesinambungan.'], viz: 'ksn'},
    {id: 'S20', dur: CLIP_PANIK_S + 1.4, style: 'none', text: 'Jangan panik. Jalan, tapi harus waspada. Gangguan digital harus dimaklumkan segera.', viz: 'clippanik'},
    {id: 'S21', dur: 5.2, text: 'Zahid kata sehari sebelumnya: stok makanan cukup sekurang-kurangnya 6 bulan, tak perlu simpan stok.', hl: ['6 bulan,'], viz: 'zahid'},
    {id: 'S22', dur: 7.4, text: 'Negara lain pula. EU dan Kanada: 3 hari. Jepun: 3 hingga 7 hari. Sweden: seminggu. Jerman: sampai 10 hari.', hl: ['sampai 10 hari.'], viz: 'days'},
    {id: 'S23', dur: 6.4, text: 'Panduan Sweden senarai air, wang tunai, radio bateri dan nombor telefon atas kertas.', hl: ['wang tunai,'], viz: 'kit'},
    {id: 'S24', dur: 6.0, text: 'Kenapa tunai? Panduan Jerman kata tanpa elektrik atau sistem IT, kad dan telefon tak boleh bayar.', hl: ['kad dan telefon tak boleh bayar.'], viz: 'cash'},
    {id: 'S25', dur: 5.8, text: 'Malaysia? Bernama lapor panduan asas kecemasan isi rumah antara keutamaan kerajaan. Tarikhnya belum kami jumpa.', hl: ['Tarikhnya belum kami jumpa.'], viz: 'myguide'},
    {id: 'S26', dur: 6.4, style: 'hook', text: 'Siapa patut terbitkan panduan kecemasan isi rumah?', hl: ['Siapa patut'], viz: 'choice'},
    {
      id: 'S27',
      dur: 9.0,
      style: 'credits',
      text: 'Sumber: Anwar Ibrahim, Dewan Rakyat 3 Nov (Parlimen Malaysia via Astro AWANI); Kementerian Digital Denmark; status FEC; Brussels Times, Belga; Kyodo; Reuters via Al Jazeera, Jerusalem Post; Bernama; Malaysiakini; FMT; The Star; CSA Singapura; The Register; panduan BBK Jerman, MCF Sweden, Kerajaan Kanada, MAFF Jepun, EU.',
      viz: 'credits',
    },
  ],
};

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX). Hero: 'sonar' as each country's pin lands. SFX stay out of the speech clips. ----------
const stop = (line: string): Cue[] => [
  {line, at: 0.1, sfx: 'flyby', vol: 0.18},
  {line, at: SONAR_AT, sfx: 'sonar', vol: 0.42},
  {line, at: SONAR_AT + 0.3, sfx: 'paper_slide', vol: 0.26},
];
const mark = (line: string, ats: number[]): Cue[] => ats.map((at) => ({line, at, sfx: 'marker', vol: 0.26}));
const CUES: Cue[] = [
  {line: 'S02', at: 0.4, sfx: 'scan', vol: 0.22},
  {line: 'S04', at: 0.4, sfx: 'swoosh_up', vol: 0.2},
  ...stop('S05'),
  ...mark('S05', [5.2]),
  ...mark('S06', [2.3, 3.0]),
  ...stop('S07'),
  ...mark('S07', [5.5]),
  ...mark('S08', [0.7, 3.6]),
  ...stop('S09'),
  ...mark('S09', [4.2, 6.1]),
  ...stop('S11'),
  ...mark('S11', [4.6, 5.8]),
  ...mark('S12', [0.5]),
  ...[0.4, 1.3, 2.2, 3.1].map((at) => ({line: 'S13', at, sfx: 'card_beep', vol: 0.26})),
  {line: 'S13', at: 4.2, sfx: 'impact_short', vol: 0.32},
  ...[0.6, 2.8].map((at) => ({line: 'S14', at, sfx: 'card_flip', vol: 0.28})),
  {line: 'S15', at: 1.5, sfx: 'door_shut', vol: 0.34},
  ...[1.2, 3.6].map((at) => ({line: 'S16', at, sfx: 'card_flip', vol: 0.28})),
  ...[0.8, 2.6].map((at) => ({line: 'S17', at, sfx: 'tick2', vol: 0.3})),
  ...[0.5, 1.8, 3.1, 4.4, 5.7].map((at) => ({line: 'S18', at, sfx: 'tick', vol: 0.28})),
  {line: 'S18', at: 7, sfx: 'ping', vol: 0.3},
  {line: 'S19', at: 0.5, sfx: 'paper_slide', vol: 0.26},
  {line: 'S19', at: 3.4, sfx: 'tick', vol: 0.28},
  {line: 'S21', at: 0.3, sfx: 'ping', vol: 0.3},
  ...[0.4, 1.2, 2.0, 2.9, 3.8].map((at) => ({line: 'S22', at, sfx: 'data_tick', vol: 0.28})),
  ...mark('S23', [1.0, 1.6, 3.9]),
  {line: 'S23', at: 3.0, sfx: 'paper_slide', vol: 0.26},
  ...mark('S24', [0.9, 2.3]),
  ...[0.5, 1.8].map((at) => ({line: 'S25', at, sfx: 'tick', vol: 0.28})),
  {line: 'S25', at: 3.1, sfx: 'ping', vol: 0.3},
  {line: 'S26', at: -2.56, sfx: 'riser', vol: 0.4},
  {line: 'S26', at: 0, sfx: 'bass_drop', vol: 0.65},
];
const IMPACTS: Impact[] = [
  {line: 'S13', at: 4.2, amp: 6},
  {line: 'S26', at: 0, amp: 12, flash: true},
];

export const SiberFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    cliptarget: ClipTarget,
    clipjauh: ClipJauh,
    clippanik: ClipPanik,
    globe: GlobeCheck,
    tally: Tally,
    reasons: TwoReasons,
    neighbours: Neighbours,
    home: HomeRecord,
    five: FiveSteps,
    ksn: OrderKSN,
    zahid: Zahid,
    days: DaysBars,
    kit: GuideKit,
    cash: GuideCash,
    myguide: MyGuide,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'S01', from: 0, to: CLIP_TARGET_S},
    {line: 'S03', from: 0, to: CLIP_JAUH_S},
    {line: 'S20', from: 0, to: CLIP_PANIK_S},
  ],
  audioDir: 'bil',
  cover: {component: SiberCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Dunia'}},
  motion: 'grammar',
});
export const siberTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
