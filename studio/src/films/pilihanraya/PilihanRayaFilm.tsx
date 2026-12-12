import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {HOPE_S} from './clips';
import {TableStage} from './TableStage';
import {Board, ClipHope, CreditsDark, Hook, NoVote, PilihanCover, TwinRail} from './VizPilihan';

// FOKUS DUNIA, 5 Nov 2026: four elections in ten days (25 Oct to 3 Nov), each winner placed on a table of Malaysian parties, by label first, then by policy.
// Claims: research/fokus_pilihanraya_review.md and the files it names. Table spots: V-Party 2018. Hero device: 3D diorama, the party table (none in the last 5).
// Analogies are PAKSI's own, each with where it breaks, candidate and party apart. No Malaysian party is compared with anyone in the Isra*el chapter beyond the PRU15 mechanism.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'S01', label: 'Meja parti'},
    {from: 'S03', label: 'Amerika'},
    {from: 'S10', label: 'Serbia'},
    {from: 'S13', label: 'Brazil'},
    {from: 'S16', label: 'Isra*el'},
    {from: 'S22', label: 'Pilih'},
  ],
  disclosure: '',
  lines: [
    {id: 'S01', dur: 5.0, style: 'none', text: '4 pilihan raya dalam 10 hari. Kalau di Malaysia, siapa menang?', viz: 'hook'},
    {id: 'S02', dur: 5.8, text: 'Kami letak setiap pemenang atas meja parti Malaysia, ikut data pakar. Label dulu, lepas tu dasar.', hl: ['Label dulu, lepas tu dasar.'], viz: 'none'},
    {id: 'S03', dur: HOPE_S + 0.5, style: 'none', text: 'You chose hate and Michigan chose hope.', viz: 'cliphope'},
    {id: 'S04', dur: 4.8, text: 'Amerika, 3 November. Abdul El-Sayed dari Demokrat jadi Muslim pertama dipilih ke Senat.', hl: ['Muslim pertama'], viz: 'none'},
    {id: 'S05', dur: 7.6, text: 'Muslim menang di Amerika, terus ingat PAS? Ikut dasar, dia lebih dekat PH.', hl: ['lebih dekat PH.'], viz: 'none'},
    {id: 'S06', dur: 4.8, text: 'Dia progresif: Medicare for All, henti bantuan tentera ke Isra*el, disokong Bernie Sanders.', hl: ['Medicare for All,'], viz: 'none'},
    {id: 'S07', dur: 7.2, text: 'Imej Muslim progresif dia macam Amanah. Tapi kami tak jumpa dasar dia yang berasaskan agama, jadi dasar dia lebih dekat DAP.', hl: ['lebih dekat DAP.'], viz: 'none'},
    {id: 'S07a', dur: 4.4, text: 'Parti dia pula, Demokrat, data pakar letak antara PKR dan DAP.', hl: ['antara PKR dan DAP.'], viz: 'none'},
    {id: 'S07b', dur: 3.9, text: 'Demokrat sokong hak LGBT. El-Sayed pun sokong, walaupun dia Muslim.', hl: ['El-Sayed pun sokong,'], viz: 'none'},
    {id: 'S07c', dur: 6.6, text: 'Dalam 60 Minutes dia kata, kalau kerajaan boleh ambil hak orang lain, hak orang Islam solat pun boleh kena.', hl: ['hak orang Islam solat'], viz: 'none'},
    {id: 'S07d', dur: 5.4, text: 'Malaysia lain. Anwar kata kerajaan tak akan iktiraf LGBT. Jadi analogi PH putus di sini.', hl: ['analogi PH putus di sini.'], viz: 'none'},
    {id: 'S08', dur: 3.8, text: 'Kempen Amerika dikuasai isu kos sara hidup dan rasuah, kata NPR.', hl: ['kos sara hidup dan rasuah,'], viz: 'none'},
    {id: 'S09', dur: 7.6, text: 'Demokrat pun berpecah. April lalu, sampai 40 senator undi sekat senjata ke Isra*el, Schumer undi tidak. Jadi jangan terus kira Palestin menang.', hl: ['jangan terus kira Palestin menang.'], viz: 'none'},
    {id: 'S10', dur: 5.0, text: 'Serbia, 25 Oktober. Senarai Pelajar kira-kira 53%, gabungan bekas presiden Vučić 39%. Vučić mengaku kalah.', hl: ['53%,'], viz: 'none'},
    {id: 'S11', dur: 5.9, text: 'Fahaman? Tak ada satu. Pelajar yang berkempen kata idea mereka sebanyak ahli. Yang sama: lawan rasuah.', hl: ['Tak ada satu.'], viz: 'none'},
    {id: 'S12', dur: 6.2, text: 'Rupa dia macam BERSIH, gerakan rakyat. Hasil dia macam PH 2018, kerajaan lama tumbang.', hl: ['Hasil dia macam PH 2018,'], viz: 'none'},
    {id: 'S12b', dur: 5.4, text: 'Bezanya, BERSIH tak bertanding. Senarai Pelajar pula keras soal Kosovo dan tak mahu sekat Rusia.', hl: ['keras soal Kosovo'], viz: 'none'},
    {id: 'S13', dur: 5.2, text: 'Brazil, 25 Oktober. Lula dari Parti Pekerja menang tipis, kira-kira 52% lawan 48% Flávio Bolsonaro.', hl: ['52%'], viz: 'none'},
    {id: 'S14', dur: 7.2, text: 'Ikut cerita, dia macam Anwar: pernah dipenjara, lepas tu jadi ketua kerajaan. Bezanya, kes lain-lain, dan ni penggal keempat Lula.', hl: ['macam Anwar:'], viz: 'twin'},
    {id: 'S15', dur: 6.0, text: 'Parti dia lain cerita. Data pakar letak PT lebih kiri daripada semua parti Malaysia, paling dekat DAP.', hl: ['lebih kiri daripada semua parti Malaysia,'], viz: 'none'},
    {id: 'S15b', dur: 5.6, text: 'Februari 2024, Lula panggil Gaza genosid dan banding dengan Hitler. Isra*el isytihar dia persona non grata.', hl: ['persona non grata.'], viz: 'none'},
    {id: 'S16', dur: 5.4, text: 'Isra*el, 27 Oktober. Malaysia tak iktiraf Isra*el, jadi kami tak banding sesiapa dengan parti Malaysia.', hl: ['Malaysia tak iktiraf Isra*el,'], viz: 'none'},
    {id: 'S16b', dur: 5.6, text: 'Rakyat Palestin di Gaza dan Tebing Barat tak boleh mengundi. Peneroka Yahudi di Tebing Barat boleh.', hl: ['tak boleh mengundi.'], viz: 'novote'},
    {id: 'S17', dur: 6.8, text: 'Keputusan disahkan: blok Netany*hu 53, blok Eisenkot 48, parti Palestin warganegara Isra*el 19. Perlu 61.', hl: ['Perlu 61.'], viz: 'none'},
    {id: 'S18', dur: 5.6, text: 'Rekod 19 kerusi, naik daripada 10. Pengundi Palestin warganegara Isra*el naik kira-kira 53% ke 80%.', hl: ['Rekod 19 kerusi,'], viz: 'none'},
    {id: 'S19', dur: 5.6, text: 'Macam lepas PRU15, bila tiada majoriti, kerusi parti lain boleh tentukan kerajaan. Itu sahaja yang sama.', hl: ['Itu sahaja yang sama.'], viz: 'none'},
    {id: 'S20', dur: 5.6, text: 'Ra\'am parti Islam. Pemimpinnya kata Isra*el dilahirkan sebagai negara Yahudi, dan 2021 Ra\'am masuk kerajaan Isra*el.', hl: ['dilahirkan sebagai negara Yahudi,'], viz: 'none'},
    {id: 'S21', dur: 6.6, text: 'Ra\'am kini cadangkan bekas ketua tentera Eisenkot, yang pernah tolak gabung dengan parti Palestin dan janji tiada negara Palestin.', hl: ['tiada negara Palestin.'], viz: 'none'},
    {id: 'S21b', dur: 3.4, text: 'Setakat 5 November, Presiden belum umum siapa dapat mandat.', hl: ['belum umum'], viz: 'none'},
    {id: 'S22', dur: 7.0, style: 'none', text: 'Anda berminat tentang berita mana satu?', viz: 'board'},
    {
      id: 'S23',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Al Jazeera, NPR, AP, Reuters via The Star, N1, RIK Serbia, Financial Times, Rio Times, Human Rights Campaign, The Advocate, Malay Mail, FMT, AFP, CRS Kongres AS. Data parti: V-Party, V-Dem Institute, 2018. Klip: AFP, CNBC-TV18, DRM News. Analogi: tafsiran PAKSI.',
      viz: 'credits',
    },
  ],
};

const land = (at: number, vol = 0.34): Cue => ({line: 'S01', at, sfx: 'tick', vol});

const CUES: Cue[] = [
  ...[0, 1, 2, 3, 4, 5].map((i) => land(0.05 + 0.5 * i, 0.42)),
  {line: 'S05', at: 0.75, sfx: 'impact', vol: 0.5},
  {line: 'S05', at: 1.6, sfx: 'whoosh', vol: 0.3},
  {line: 'S05', at: 6.7, sfx: 'pin', vol: 0.4},
  {line: 'S07a', at: 0.6, sfx: 'impact', vol: 0.42},
  {line: 'S07b', at: 0.3, sfx: 'tick', vol: 0.32},
  {line: 'S07d', at: 0.3, sfx: 'pin', vol: 0.36},
  {line: 'S11', at: 0.8, sfx: 'impact', vol: 0.55},
  {line: 'S12', at: 0.5, sfx: 'whoosh', vol: 0.3},
  {line: 'S12', at: 2.3, sfx: 'pin', vol: 0.4},
  {line: 'S14', at: 0.7, sfx: 'impact', vol: 0.5},
  {line: 'S15', at: 0.7, sfx: 'impact', vol: 0.42},
  {line: 'S16', at: 0.3, sfx: 'whoosh', vol: 0.3},
  ...[0.3, 1.2, 2.1].map((at) => ({line: 'S16b', at, sfx: 'tick', vol: 0.32})),
  {line: 'S17', at: -0.5, sfx: 'cut', vol: 0.3},
  ...[1.3, 2.6, 3.9].map((at) => ({line: 'S17', at, sfx: 'tick', vol: 0.32})),
  {line: 'S18', at: 0.5, sfx: 'pin', vol: 0.36},
  {line: 'S20', at: 0.2, sfx: 'tick', vol: 0.32},
  {line: 'S21', at: 0.2, sfx: 'hit', vol: 0.34},
  {line: 'S22', at: 0, sfx: 'impact', vol: 0.55},
  ...[0.3, 0.6, 0.9, 1.2].map((at) => ({line: 'S22', at, sfx: 'tick', vol: 0.28})),
];
const IMPACTS: Impact[] = [
  {line: 'S05', at: 0.75, amp: 5},
  {line: 'S07a', at: 0.6, amp: 3},
  {line: 'S11', at: 0.8, amp: 7},
  {line: 'S14', at: 0.7, amp: 5},
  {line: 'S15', at: 0.7, amp: 3},
  {line: 'S22', at: 0, amp: 8},
];

export const PilihanRayaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {hook: Hook, none: NoViz, cliphope: ClipHope, twin: TwinRail, novote: NoVote, board: Board, credits: CreditsDark},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'S03', from: 0, to: HOPE_S}],
  audioDir: 'bil',
  backdrop: TableStage,
  cover: {component: PilihanCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Dunia'}},
  kit: {style: 'tactical', seed: 113},
  motion: 'grammar',
});
export const pilihanRayaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
