import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {RailNode} from '../../components/silent/EventRail';
import {Bnm, BrCover, Claim, Layers, Level, QuestionPremise, makeClaims, makeLedger} from './VizBr';

// FOKUS, 7 Nov 2026: Bank Rakyat's corporate website, run by a third party, was taken over (defaced) from Fri 6 Nov. The bank's
// statement (7 Nov, via RTM) blamed "masalah teknikal pada sistem penyedia perkhidmatan pihak ketiga"; Comms Minister Fahmi in
// Doha the same evening: "Bank Rakyat memaklumkan bahawa laman sesawangnya yang dikendalikan oleh pihak ketiga telah digodam",
// web defacement only, no data stolen so far. Then every cyber incident a Malaysian organisation announced since September
// (own statements, Bursa filings), and NACSA's threat level raised to Sederhana on 4 Nov. Closing (user pick 7 Nov):
// 'Bila patut Bank Rakyat dedahkan punca sebenar?'. Claims: research/fokus_bankrakyat_facts.md.
// Hero device: claims board (minister's quote over the bank's statement), then an incident ledger. Kit: tactical 123.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'B01', label: 'Apa berlaku'},
    {from: 'B06', label: 'Sejak September'},
    {from: 'B13', label: 'Soalan'},
  ],
  disclosure: '',
  lines: [
    {id: 'B01', dur: 8.6, style: 'hook', text: 'Laman web Bank Rakyat digodam, kata menteri.', hl: ['digodam'], viz: 'claims'},
    {id: 'B02', dur: 9.4, text: 'Lebih awal petang itu, kenyataan bank sebut punca gangguan ialah masalah teknikal.', hl: ['masalah teknikal'], viz: 'claims2'},
    {id: 'B03', dur: 10.6, text: 'Kata Fahmi, cuma paparan laman itu diubah, dan pengguna dialih ke iRakyat. Lowyat.net pula lapor halaman log masuk iRakyat juga diubah.', hl: ['log masuk iRakyat'], viz: 'layers'},
    {id: 'B04', dur: 9.6, text: 'Penggodam dakwa ada sampel data. Ini jawapan rasmi setakat ini.', hl: ['jawapan rasmi'], viz: 'claim'}, // the card carries the answers; v1 line repeated them word for word
    {id: 'B05', dur: 9.6, text: 'Januari lalu, BNM denda Bank Rakyat RM1 juta selepas pihak luar masuk sistem IT bank itu tanpa izin.', hl: ['RM1 juta'], viz: 'bnm', reveal: true},
    {id: 'B06', dur: 6.0, text: '11 Sep: Duopharma Biotech kata fail data dikeluarkan tanpa izin.', hl: ['fail data'], viz: 'ledger'},
    {id: 'B07', dur: 5.8, text: '23 Sep: CTOS kata sebahagian data pengguna diakses tanpa izin.', hl: ['data pengguna'], viz: 'ledger'},
    {id: 'B08', dur: 6.4, text: '7 Okt: Tabung Haji kesan aktiviti siber mencurigakan, lalu gantung sistemnya buat sementara.', hl: ['gantung sistemnya'], viz: 'ledger'},
    {id: 'B09', dur: 6.6, text: '30 Okt: Rakuten Trade sudah lebih seminggu hadkan dagangan saham Bursa, selepas cubaan siber.', hl: ['lebih seminggu'], viz: 'ledger'},
    {id: 'B10', dur: 6.0, text: '31 Okt: MAS kata data pelanggan mungkin terjejas, melalui Amadeus.', hl: ['melalui Amadeus'], viz: 'ledger'},
    {id: 'B11', dur: 8.6, text: '4 Nov: NACSA naikkan tahap ancaman siber negara daripada Rendah ke Sederhana.', hl: ['Sederhana'], viz: 'level'},
    {id: 'B12', dur: 7.0, text: '6 Nov: Bank Rakyat. Seperti MAS, kesnya melibatkan pihak ketiga, kata Fahmi.', hl: ['pihak ketiga'], viz: 'ledger2'},
    {id: 'B13', dur: 6.8, style: 'hook', text: 'Bila patut Bank Rakyat dedahkan punca sebenar?', hl: ['Bila patut'], viz: 'choice'},
    {
      id: 'B14',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Fahmi Fadzil (Bernama, RTM, 7 Nov); kenyataan Bank Rakyat (RTM, 7 Nov); Bank Negara Malaysia (1 Apr 2026); Duopharma Biotech dan CTOS Digital, makluman Bursa (The Star, 11 dan 23 Sep); Tabung Haji (kenyataan 8 Okt); Rakuten Trade (The Edge, 30 Okt); Malaysia Airlines (31 Okt); Majlis Keselamatan Negara (Bernama, 4 Nov); Lowyat.net dan Pokde.net (7 Nov). Foto: Khairul hazim, CC BY-SA 4.0.',
      viz: 'credits',
    },
  ],
};

/** The date rail: one node per dated incident, oldest first. */
const TIMELINE: RailNode[] = [
  {line: 'B06', label: '11 SEP'},
  {line: 'B07', label: '23 SEP'},
  {line: 'B08', label: '7 OKT'},
  {line: 'B09', label: '30 OKT'},
  {line: 'B10', label: '31 OKT'},
  {line: 'B11', label: '4 NOV'},
  {line: 'B12', label: '6 NOV'},
];

const COVER_S = 0.5;
const Claims = makeClaims('B01', 'B02');
const Ledger = makeLedger('B12');

// ---------- sound: Tactical kit (security story), seed 123. Hero: the stamp as the bank's card lands under the minister's. ----------
const CUES: Cue[] = [
  {line: 'B01', at: 0.8, sfx: 'paper_slide', vol: 0.3},
  {line: 'B01', at: 2.0, sfx: 'marker', vol: 0.28},
  {line: 'B02', at: 0.3, sfx: 'paper_slide', vol: 0.3},
  {line: 'B02', at: 1.4, sfx: 'stamp', vol: 0.4},
  {line: 'B03', at: 0.3, sfx: 'type', vol: 0.25},
  {line: 'B03', at: 1.6, sfx: 'stamp', vol: 0.4},
  {line: 'B03', at: 2.6, sfx: 'whoosh', vol: 0.28},
  {line: 'B04', at: 0.3, sfx: 'alert', vol: 0.26},
  {line: 'B04', at: 1.2, sfx: 'stamp', vol: 0.38},
  {line: 'B04', at: 2.8, sfx: 'tick', vol: 0.28},
  {line: 'B04', at: 4.0, sfx: 'tick', vol: 0.28},
  {line: 'B05', at: 1.4, sfx: 'marker', vol: 0.26},
  {line: 'B05', at: 3.0, sfx: 'marker', vol: 0.26},
  ...['B06', 'B07', 'B08', 'B09', 'B10'].map((line) => ({line, at: 0.2, sfx: 'type', vol: 0.28})),
  {line: 'B11', at: 1.2, sfx: 'marker', vol: 0.26},
  {line: 'B11', at: 1.7, sfx: 'alarm', vol: 0.24},
  {line: 'B12', at: 0.2, sfx: 'type', vol: 0.28},
  {line: 'B12', at: 0.8, sfx: 'stamp', vol: 0.36},
  {line: 'B12', at: 1.3, sfx: 'stamp', vol: 0.36},
  {line: 'B13', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'B13', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'B05', at: 0, amp: 10},
  {line: 'B13', at: 0, amp: 12, flash: true},
];

export const BrFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    claims: Claims,
    claims2: Claims,
    layers: Layers,
    claim: Claim,
    bnm: Bnm,
    ledger: Ledger,
    ledger2: Ledger,
    level: Level,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  kit: {style: 'tactical', seed: 123},
  floor: true,
  cover: {component: BrCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Siber'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const brTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
