import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Count, Counter, Family, Hero, PhoneSearch, Reasons, TAP_AT, TICK_AT, TYPE_AT, Types} from './VizWang';
import {Agent, Docs, FARAID_HIT, FARAID_SWEEP2, Faraid, Pay, Premise, Recap, Rules, Small, WangCover} from './VizWang2';

// FOKUS, 3 Nov 2026: RM14 bilion wang tak dituntut. Amir Hamzah in the Dewan Rakyat today, then the viewer's job: how to check, how to claim,
// what heirs need. Real eGUMIS screens and JANM's own FAQ are the evidence. Claims: research/fokus_wang_facts.md. Hero device: phone screens.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'W01', label: 'Angka'},
    {from: 'W04', label: 'Cara semak'},
    {from: 'W08', label: 'Kalau ada rekod'},
    {from: 'W12', label: 'Kalau duit arwah'},
  ],
  disclosure: '',
  lines: [
    {id: 'W01', dur: 6.0, text: 'Lebih RM14 bilion belum dituntut. Mungkin ada duit awak, atau duit arwah mak ayah awak.', hl: ['RM14 bilion'], viz: 'hero'},
    {id: 'W02', dur: 6.6, text: 'Ini duit dari akaun bank yang dah lama tak bergerak, dan gaji atau dividen yang tak dibayar.', hl: ['akaun bank', 'gaji atau dividen'], viz: 'types'},
    {id: 'W03', dur: 5.2, text: 'Kenapa tak dituntut? Ini sebab yang Menteri Kewangan II sebut di Dewan Rakyat.', hl: ['Kenapa tak dituntut?'], viz: 'reasons'},
    {id: 'W04', dur: 7.2, text: 'Semak sendiri guna nombor IC. Untuk carian ni, tak payah login.', hl: ['nombor IC.'], viz: 'phone'},
    {id: 'W05', dur: 5.4, text: 'Skrin ni cuma tunjuk berapa rekod dijumpai. Nak tengok butiran, baru kena daftar dan login.', hl: ['berapa rekod'], viz: 'count'},
    {id: 'W06', dur: 4.6, text: 'Semak sekali IC mak ayah dan adik-beradik.', hl: ['mak ayah'], viz: 'family'},
    {id: 'W07', dur: 5.0, text: 'Mak ayah tak biasa online? Bawa pergi kaunter JANM, booth atau bas bergerak.', hl: ['kaunter JANM,'], viz: 'counter'},
    {id: 'W08', dur: 6.4, text: 'Ada rekod? Kena daftar dan upload dokumen ni. Duit masuk terus ke akaun bank awak.', hl: ['upload dokumen'], viz: 'docs'},
    {id: 'W09', dur: 5.8, text: 'JANM semak dokumen dua peringkat. Lepas disahkan, bayaran dibuat dalam 30 hari bekerja.', hl: ['30 hari bekerja.'], viz: 'pay'},
    {id: 'W10', dur: 6.4, text: 'Tiada had masa, tiada minimum, tiada caj. Duit lama pun masih boleh dituntut, tapi tanpa faedah.', hl: ['tiada caj.'], viz: 'rules'},
    {id: 'W11', dur: 5.6, text: 'JANM kata mereka tak pernah lantik ejen. Ada pihak guna rekod warta kerajaan untuk jadi ejen.', hl: ['tak pernah lantik ejen.'], viz: 'agent'},
    {id: 'W12', dur: 8.0, reveal: true, text: 'Untuk duit arwah, Sijil Faraid tak cukup. JANM minta Surat Kuasa Mentadbir harta pusaka yang senaraikan duit tu.', hl: ['Sijil Faraid tak cukup.'], viz: 'faraid'},
    {id: 'W13', dur: 6.8, text: 'Duit arwah sikit je? Dokumen JANM 2024 ada kelonggaran sampai RM2,000, tapi FAQ sekarang tak sebut. Tanya JANM dulu.', hl: ['Tanya JANM dulu.'], viz: 'small'},
    {id: 'W14', dur: 5.8, text: 'Jadi, semak nombor IC hari ini. Ada rekod, tuntut sendiri. Tak perlu bayar sesiapa.', hl: ['Tak perlu bayar sesiapa.'], viz: 'recap'},
    {id: 'W15', dur: 6.0, style: 'hook', text: 'Bila patut pemilik dimaklumkan terus melalui MyGOV?', hl: ['Bila patut'], viz: 'choice'},
    {
      id: 'W16',
      dur: 7.0,
      style: 'credits',
      text: 'Sumber: Amir Hamzah, Dewan Rakyat 3 Nov (Sinar Harian, RTM); Soalan Lazim dan Manual Pengguna eGUMIS; JANM; RTM 7 Mac dan 12 Feb 2026. Skrin telefon: nombor disembunyikan.',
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

// ---------- sound (public/bil/sfxn, reused; no new SFX). Hero: 'vault_bolts' as RM14 bilion lands. ----------
const CUES: Cue[] = [
  {line: 'W01', at: 0.5, sfx: 'vault_bolts', vol: 0.35},
  ...[0.5, 0.8, 1.1, 1.4, 1.7, 2.0, 2.3, 2.9, 3.3].map((at) => ({line: 'W02', at, sfx: 'tick', vol: 0.28})),
  {line: 'W02', at: 4.2, sfx: 'file_drop', vol: 0.3},
  ...[0.3, 1.5, 2.7].map((at) => ({line: 'W03', at, sfx: 'paper_slide', vol: 0.28})),
  {line: 'W04', at: 0.3, sfx: 'tap', vol: 0.35},
  {line: 'W04', at: TYPE_AT + 0.1, sfx: 'typing', vol: 0.3},
  {line: 'W04', at: TICK_AT, sfx: 'tap', vol: 0.35},
  {line: 'W04', at: TAP_AT, sfx: 'tap', vol: 0.4},
  {line: 'W05', at: 1.7, sfx: 'ping', vol: 0.32},
  ...[0.3, 0.9, 1.5, 2.1].map((at) => ({line: 'W06', at, sfx: 'tick2', vol: 0.3})),
  ...[0.3, 1.5, 2.7].map((at) => ({line: 'W07', at, sfx: 'card_flip', vol: 0.28})),
  ...[0.4, 1.2, 2.0].map((at) => ({line: 'W08', at, sfx: 'tick', vol: 0.3})),
  ...[3.2, 3.8].map((at) => ({line: 'W08', at, sfx: 'redact', vol: 0.26})),
  ...[0.4, 1.2, 2.0].map((at) => ({line: 'W09', at, sfx: 'data_tick', vol: 0.28})),
  {line: 'W09', at: 2.4, sfx: 'notif', vol: 0.32},
  {line: 'W10', at: 0.4, sfx: 'flow', vol: 0.22},
  {line: 'W10', at: 2.6, sfx: 'paper_slide', vol: 0.28},
  ...[1.0, 1.5, 2.0].map((at) => ({line: 'W11', at, sfx: 'marker', vol: 0.26})),
  {line: 'W12', at: FARAID_HIT, sfx: 'marker', vol: 0.32},
  {line: 'W12', at: FARAID_SWEEP2, sfx: 'marker', vol: 0.3},
  {line: 'W13', at: 0.7, sfx: 'marker', vol: 0.3},
  {line: 'W13', at: 2.4, sfx: 'card_flip', vol: 0.28},
  {line: 'W13', at: 3.6, sfx: 'tick2', vol: 0.3},
  ...[0.3, 0.9, 1.5].map((at) => ({line: 'W14', at, sfx: 'card_beep', vol: 0.26})),
  {line: 'W15', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'W15', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [{line: 'W15', at: 0, amp: 12, flash: true}];

export const WangFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    hero: Hero,
    types: Types,
    reasons: Reasons,
    phone: PhoneSearch,
    count: Count,
    family: Family,
    counter: Counter,
    docs: Docs,
    pay: Pay,
    rules: Rules,
    agent: Agent,
    faraid: Faraid,
    small: Small,
    recap: Recap,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: WangCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Pengguna'}},
  motion: 'grammar',
});
export const wangTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
