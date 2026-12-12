import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Hourglass} from './Hourglass';
import {ClipVote, ColdOpen, KUASA_AT, VOTE_AT} from './Clips';
import {BAR_AT, Breakdown, CAL_AT, CLAUSE, Clause, LINE_AT, NEXT_AT, Next, REPORT_AT, RETRO_AT, Reported, Retro, SEATS_AT, Tenures} from './Story';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

// Cover: frame from the official Dewan Rakyat stream (2 Mac 2026); a background nameplate emblem is blurred out.
const HadCover: React.FC = () => (
  <Cover
    photo={{src: 'hadpm/cover_anwar.png', credit: 'Foto: saluran YouTube rasmi Parlimen Malaysia · 2 Mac 2026', focusX: 410, scale: 1.35, top: 200, face: {x: 300, y: 10, w: 330, h: 330}, faceTag: 'Anwar Ibrahim · Dewan Rakyat'}}
    kicker="Dewan Rakyat · 2 Mac 2026"
    pre="Had 10 tahun Perdana Menteri:"
    lines={['KURANG 2 UNDI']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/hadpm/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L01', at: KUASA_AT, sfx: 'impact', vol: 0.3},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 0.9},
  {line: 'L03', at: CLAUSE.main, sfx: 'paper_slide', vol: 0.45},
  {line: 'L03', at: CLAUSE.ruler[0], sfx: 'clock', vol: 0.45},
  {line: 'L03', at: 6.9, sfx: 'bell', vol: 0.45},
  {line: 'L04', at: VOTE_AT.yes, sfx: 'impact', vol: 0.3},
  {line: 'L05', at: SEATS_AT.fill, sfx: 'cascade', vol: 0.4},
  {line: 'L05', at: SEATS_AT.gap, sfx: 'impact', vol: 0.7},
  ...each('L06', REPORT_AT, 'paper_slide', 0.4),
  ...each('L07', BAR_AT, 'tick2', 0.3),
  {line: 'L07', at: LINE_AT, sfx: 'sand', vol: 0.5},
  ...each('L08', RETRO_AT.slice(0, 3), 'card_flip', 0.4),
  {line: 'L08', at: RETRO_AT[3], sfx: 'impact', vol: 0.5},
  ...each('L09', NEXT_AT, 'tick2', 0.4),
  {line: 'L09', at: CAL_AT, sfx: 'clock', vol: 0.45},
  {line: 'L10', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L10', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: KUASA_AT, amp: 6, flash: true},
  {line: 'L02', at: 0.55, amp: 14, flash: true},
  {line: 'L04', at: VOTE_AT.yes, amp: 6},
  {line: 'L05', at: SEATS_AT.gap, amp: 10, flash: true},
  {line: 'L07', at: LINE_AT, amp: 6},
  {line: 'L10', at: 0, amp: 14, flash: true},
];

export const HadFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, clause: Clause, clipvote: ClipVote, breakdown: Breakdown, reported: Reported, tenures: Tenures, retro: Retro, next: Next, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under both official clips
    {line: 'L01', from: 0, to: 9.8},
    {line: 'L04', from: -0.1, to: 15.85},
    {line: 'L10', from: -0.1, to: 3.5},
  ],
  audioDir: 'hadpm',
  backdrop: Hourglass,
  cover: {component: HadCover, seconds: COVER_S, sfx: 'clock'},
});
export const hadTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
