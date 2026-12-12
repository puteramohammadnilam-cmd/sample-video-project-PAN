import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {RailNode} from '../../components/silent/EventRail';
import {CLIP_FAKE_S, CLIP_JAN_S, ClipFake, ClipJan} from './ClipsU16';
import {Board, CpcAge, Directed, FaqGrace, Lanes, Penalty, Platforms, QuestionPremise, Rule, SixMonths, Tension, U16Cover} from './VizU16';

// FOKUS, 11 Nov 2026: Malaysia's minimum age for social media. The Child Protection Code (MCMC, published 22 May, in force 1 Jun 2026) says only users
// aged 16 and above may register; platforms with 8 million or more Malaysian users (Facebook, Instagram, TikTok, YouTube) must check age. On 11 Nov, in
// Dewan Rakyat, Teo Nie Ching (answering Wong Shu Qi, Kluang) said platforms are still in a transition period, are expected to implement in early January,
// must send MCMC an Online Safety Plan by 28 Dec, and that age checks do not verify identity so will not cut fake accounts. MCMC's 1 Jun statement and the EN FAQ
// give existing users up to six months (the BM FAQ omits the length), shown on screen. Closing question to be OK'd by the user before render.
// Claims: research/fokus_umur16_facts.md. Hero device: real footage (Teo's own answers) plus the official FAQ and Code pages. Kit: stealth 133.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'U01', label: 'Peraturan'},
    {from: 'U03', label: 'Tarikh'},
    {from: 'U07', label: 'Kesannya'},
    {from: 'U12', label: 'Belum jelas'},
  ],
  disclosure: '',
  lines: [
    {id: 'U01', dur: 8.6, style: 'hook', text: 'Bawah 16 tahun tak dibenarkan daftar akaun media sosial, sejak 1 Jun.', hl: ['tak dibenarkan daftar'], viz: 'rule'},
    {id: 'U02', dur: 6.0, text: 'Peraturan ini terpakai pada platform yang ada 8 juta pengguna atau lebih di Malaysia.', hl: ['8 juta pengguna'], viz: 'platforms'},
    {id: 'U03', dur: 7.4, text: '1 Jun: peraturan berkuat kuasa, dengan tempoh peralihan untuk platform.', hl: ['tempoh peralihan'], viz: 'grace'},
    {id: 'U04', dur: 6.0, text: 'Awal Disember: tempoh itu tamat, kata Wong Shu Qi yang bertanya di Dewan Rakyat.', hl: ['tempoh itu tamat'], viz: 'months'},
    {id: 'U05', dur: 6.2, text: '28 Disember: platform kena hantar Pelan Keselamatan Dalam Talian kepada MCMC, kata Teo.', hl: ['Pelan Keselamatan Dalam Talian'], viz: 'directed'},
    {id: 'U06', dur: CLIP_JAN_S + 0.5, style: 'none', text: 'Bila platform mula laksana? Awal Januari, kata Teo.', viz: 'clipjan'},
    {id: 'U07', dur: 6.6, text: 'Akaun yang sudah ada pun kena diperiksa. Bawah 16 diberi sebulan sebelum platform bertindak.', hl: ['sebulan'], viz: 'lanes'},
    {id: 'U08', dur: 7.6, text: 'Umur disahkan guna dokumen kerajaan. Data itu tak boleh disimpan lebih lama daripada perlu.', hl: ['dokumen kerajaan'], viz: 'cpc'},
    {id: 'U09', dur: CLIP_FAKE_S + 0.5, style: 'none', text: 'Akaun palsu? Ini tak akan membantu, kata Teo.', viz: 'clipfake'},
    {id: 'U10', dur: 7.4, text: 'Siapa kena tindakan kalau peraturan ini dilanggar? Kata MCMC, platform, bukan ibu bapa.', hl: ['platform, bukan ibu bapa'], viz: 'penalty'},
    {id: 'U11', dur: 8.4, text: 'Boleh ke anak guna akaun ibu bapa? Laman MCMC dan FAQ MCMC tak sama nadanya.', hl: ['tak sama nadanya'], viz: 'tension'},
    {id: 'U12', dur: 7.8, text: 'Berapa akaun sudah disahkan dan ditutup? Angkanya dihantar selepas tempoh peralihan, kata Teo.', hl: ['selepas tempoh peralihan'], viz: 'board'},
    {id: 'U13', dur: 6.8, style: 'hook', text: 'Siapa patut semak umur pengguna: platform atau ibu bapa?', hl: ['Siapa patut'], viz: 'choice'},
    {
      id: 'U14',
      dur: 9.0,
      style: 'credits',
      text: 'Sumber: Teo Nie Ching dan Wong Shu Qi, Dewan Rakyat, 11 Nov (Parlimen Malaysia, siaran RTM); MCMC, Kod Perlindungan Kanak-Kanak (diterbitkan 22 Mei 2026), FAQ versi Inggeris dan BM (dikemas kini 1 Jun 2026) dan laman bawah 16 tahun (dibaca 11 Nov); kenyataan MCMC 1 Jun (Bernama). Foto: Tracy Le Blanc, CC0.',
      viz: 'credits',
    },
  ],
};

/** The date rail: three dated lines. The January clip that follows is its own beat, so the rail ends before it. */
const TIMELINE: RailNode[] = [
  {line: 'U03', label: '1 JUN'},
  {line: 'U04', label: 'AWAL DIS'},
  {line: 'U05', label: '28 DIS'},
];

const COVER_S = 0.5;

// ---------- sound: Stealth kit (regulation, politics), seed 133 ----------
const CUES: Cue[] = [
  {line: 'U01', at: 0.8, sfx: 'paper_slide', vol: 0.3},
  {line: 'U01', at: 0.9, sfx: 'tick', vol: 0.26},
  {line: 'U01', at: 1.5, sfx: 'stamp', vol: 0.4},
  {line: 'U01', at: 1.6, sfx: 'tick', vol: 0.24},
  {line: 'U01', at: 2.3, sfx: 'tick', vol: 0.24},
  {line: 'U02', at: 0.3, sfx: 'paper_slide', vol: 0.3},
  ...[1.5, 1.85, 2.2, 2.55].map((at) => ({line: 'U02', at, sfx: 'tick', vol: 0.26})),
  {line: 'U03', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  {line: 'U03', at: 1.6, sfx: 'marker', vol: 0.26},
  {line: 'U03', at: 2.2, sfx: 'stamp', vol: 0.36},
  {line: 'U03', at: 3.4, sfx: 'marker', vol: 0.26},
  ...['U04', 'U05'].flatMap((line) => [
    {line, at: 0.3, sfx: 'type', vol: 0.28},
    {line, at: 0.9, sfx: 'stamp', vol: 0.34},
  ]),
  {line: 'U07', at: 0.5, sfx: 'paper_slide', vol: 0.3},
  {line: 'U07', at: 2.1, sfx: 'paper_slide', vol: 0.3},
  {line: 'U08', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  {line: 'U08', at: 1.0, sfx: 'marker', vol: 0.26},
  {line: 'U08', at: 1.8, sfx: 'marker', vol: 0.26},
  {line: 'U08', at: 3.6, sfx: 'marker', vol: 0.26},
  {line: 'U10', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  {line: 'U10', at: 1.2, sfx: 'marker', vol: 0.26},
  {line: 'U10', at: 3.4, sfx: 'marker', vol: 0.26},
  {line: 'U10', at: 4.2, sfx: 'stamp', vol: 0.4},
  {line: 'U11', at: 0.5, sfx: 'paper_slide', vol: 0.3},
  {line: 'U11', at: 2.0, sfx: 'marker', vol: 0.26},
  {line: 'U11', at: 3.6, sfx: 'paper_slide', vol: 0.3},
  {line: 'U11', at: 5.0, sfx: 'marker', vol: 0.26},
  ...[0.4, 0.9, 1.4].map((at) => ({line: 'U12', at, sfx: 'tick', vol: 0.26})),
  ...[3.0, 3.5, 4.0].map((at) => ({line: 'U12', at, sfx: 'marker', vol: 0.28})),
  {line: 'U13', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'U13', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [{line: 'U13', at: 0, amp: 12, flash: true}];

export const U16Film = makeSilentFilm({
  script: SCRIPT,
  viz: {
    rule: Rule,
    platforms: Platforms,
    grace: FaqGrace,
    months: SixMonths,
    directed: Directed,
    clipjan: ClipJan,
    lanes: Lanes,
    cpc: CpcAge,
    clipfake: ClipFake,
    penalty: Penalty,
    tension: Tension,
    board: Board,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  kit: {style: 'stealth', seed: 133},
  floor: true,
  cover: {component: U16Cover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Umur 16'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const u16Timeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
