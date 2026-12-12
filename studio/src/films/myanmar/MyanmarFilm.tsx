import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {ColdOpen, DEPOT_AT, K34_AT} from './Clips';
import {COUNT_AT, Chart, DOTS, Depots, PHOTO_AT, SAIL, SeaRoute} from './Sea';
import {COST, Cost, REF, Refugees, SIDE_AT, TwoSides, VISIT, Visit} from './Story';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

// Cover: frame from the PM's official video — Anwar greets Min Aung Hlaing at Perdana Putra, 8 Okt 2026.
const MyanmarCover: React.FC = () => (
  <Cover
    photo={{src: 'myanmar/cover_handshake.png', credit: 'Foto: video rasmi saluran YouTube Anwar Ibrahim · 8 Okt 2026', focusX: 860, scale: 1.3, top: 150, face: {x: 660, y: 110, w: 446, h: 175}, faceTag: 'Anwar & Min Aung Hlaing · 8 Okt'}}
    kicker="Myanmar · pemulangan"
    pre="5,000 dihantar pulang:"
    lines={['SIAPA BAYAR?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/myanmar/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L01', at: DEPOT_AT, sfx: 'tick2', vol: 0.3},
  {line: 'L01', at: K34_AT, sfx: 'impact', vol: 0.3},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 0.9},
  {line: 'L03', at: 0.1, sfx: 'chart', vol: 0.5},
  {line: 'L03', at: COUNT_AT, sfx: 'counter', vol: 0.4},
  {line: 'L03', at: SAIL.from - 0.3, sfx: 'horn', vol: 0.45},
  {line: 'L03', at: SAIL.from, sfx: 'engine', vol: 0.4},
  {line: 'L03', at: SAIL.from + 2.5, sfx: 'waves', vol: 0.35},
  {line: 'L03', at: PHOTO_AT, sfx: 'paper_slide', vol: 0.45},
  {line: 'L04', at: DOTS.in[0], sfx: 'data_tick', vol: 0.4},
  {line: 'L04', at: DOTS.p1, sfx: 'sonar', vol: 0.4},
  {line: 'L04', at: DOTS.p2, sfx: 'sonar', vol: 0.35},
  {line: 'L05', at: COST.day[0], sfx: 'counter', vol: 0.45},
  {line: 'L05', at: COST.day[1], sfx: 'register', vol: 0.6},
  {line: 'L05', at: COST.quote, sfx: 'paper_slide', vol: 0.45},
  {line: 'L05', at: COST.year, sfx: 'stamp', vol: 0.55},
  {line: 'L06', at: VISIT.photo, sfx: 'shutter', vol: 0.35},
  {line: 'L06', at: VISIT.head, sfx: 'paper_slide', vol: 0.45},
  {line: 'L06', at: VISIT.cost, sfx: 'stamp', vol: 0.6},
  ...each('L07', SIDE_AT, 'radio', 0.35),
  {line: 'L08', at: REF.bar[0], sfx: 'counter', vol: 0.4},
  {line: 'L08', at: REF.conv, sfx: 'stamp', vol: 0.7},
  {line: 'L09', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L09', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: K34_AT, amp: 6, flash: true},
  {line: 'L02', at: 0.55, amp: 14, flash: true},
  {line: 'L03', at: SAIL.to, amp: 6},
  {line: 'L05', at: COST.day[1], amp: 8, flash: true},
  {line: 'L06', at: VISIT.cost, amp: 8},
  {line: 'L08', at: REF.conv, amp: 8, flash: true},
  {line: 'L09', at: 0, amp: 14, flash: true},
];

export const MyanmarFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, searoute: SeaRoute, depots: Depots, cost: Cost, visit: Visit, twosides: TwoSides, refugees: Refugees, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under the official clip
    {line: 'L01', from: 0, to: 5.4},
    {line: 'L09', from: -0.1, to: 3.5},
  ],
  audioDir: 'myanmar',
  backdrop: Chart,
  cover: {component: MyanmarCover, seconds: COVER_S, sfx: 'impact'},
});
export const myanmarTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
