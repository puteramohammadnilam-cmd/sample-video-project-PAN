import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {ClipTelus, ColdOpen, MINGGU_AT, TUTUP_AT} from './Clips';
import {ALLEGE, ASK_AT, Allegation, DayGrid, Lawsuit, PROMISE, Pressure, Promises, STEP_AT, SUIT, Tracker} from './Story';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const MafiaCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/bursa_exchange_square_2006_ccby.jpg', credit: 'Foto: Philip Nalangan · Wikimedia Commons · CC BY 4.0', focusX: 960, scale: 0.75, top: 60}}
    kicker="SPRM · Bloomberg · RCI"
    pre="Dakwaan 'mafia korporat', 7 bulan kemudian:"
    lines={['DAPATAN DI MANA?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/mafia/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L01', at: MINGGU_AT + 0.3, sfx: 'clock', vol: 0.3},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 0.9},
  {line: 'L03', at: ALLEGE.left, sfx: 'file_drop', vol: 0.5},
  {line: 'L03', at: ALLEGE.stampL, sfx: 'seal', vol: 0.6},
  {line: 'L03', at: ALLEGE.right, sfx: 'file_drop', vol: 0.5},
  {line: 'L03', at: ALLEGE.stampR, sfx: 'seal', vol: 0.6},
  {line: 'L03', at: ALLEGE.police, sfx: 'paper_slide', vol: 0.35},
  {line: 'L04', at: SUIT.card, sfx: 'paper_slide', vol: 0.45},
  {line: 'L04', at: SUIT.money[0], sfx: 'counter', vol: 0.4},
  {line: 'L04', at: SUIT.money[1], sfx: 'gavel', vol: 0.55},
  {line: 'L04', at: SUIT.police, sfx: 'paper_slide', vol: 0.35},
  ...each('L05', STEP_AT, 'tick2', 0.4),
  {line: 'L05', at: STEP_AT[STEP_AT.length - 1], sfx: 'clock', vol: 0.45},
  {line: 'L06', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L06', at: TUTUP_AT, sfx: 'impact', vol: 0.3},
  {line: 'L07', at: PROMISE.a, sfx: 'paper_slide', vol: 0.4},
  {line: 'L07', at: PROMISE.b, sfx: 'seal', vol: 0.6},
  {line: 'L07', at: PROMISE.c, sfx: 'paper_slide', vol: 0.4},
  ...each('L08', ASK_AT, 'card_flip', 0.4),
  {line: 'L09', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L09', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: MINGGU_AT + 0.3, amp: 6, flash: true},
  {line: 'L02', at: 0.55, amp: 14, flash: true},
  {line: 'L03', at: ALLEGE.stampR, amp: 6},
  {line: 'L04', at: SUIT.money[1], amp: 8},
  {line: 'L05', at: STEP_AT[STEP_AT.length - 1], amp: 8, flash: true},
  {line: 'L07', at: PROMISE.b, amp: 6},
  {line: 'L09', at: 0, amp: 14, flash: true},
];

export const MafiaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, allegation: Allegation, lawsuit: Lawsuit, tracker: Tracker, cliptelus: ClipTelus, promises: Promises, pressure: Pressure, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under both official clips
    {line: 'L01', from: 0, to: 9.1},
    {line: 'L06', from: -0.1, to: 12.5},
    {line: 'L09', from: -0.1, to: 3.5},
  ],
  audioDir: 'mafia',
  backdrop: DayGrid,
  cover: {component: MafiaCover, seconds: COVER_S, sfx: 'seal'},
});
export const mafiaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
