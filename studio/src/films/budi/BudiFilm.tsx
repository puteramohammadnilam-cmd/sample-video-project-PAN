import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Highway} from './Highway';
import {ColdOpen, FULL_AT, PCT_AT, USERS_AT} from './Clips';
import {STOP_AT, Timeline, CHART_DRAW, GAP_AT, LAUNCH_AT, PriceChart, TIMES_AT} from './Story';
import {BULLETIN_AT, BULLETIN_MARKS, DIFF_AT, FILL, FillUp, PANELS_AT, PriceNow, SPLIT_AT, SWITCH_AT, THEN_AT} from './Pump';
import {DAY_AT, DRIVE, Gauge} from './Gauge3D';
import {GOV_CARD_AT, GRID_AT, Gov, ONE_AT, REACT_AT, Reactions} from './Voices';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

// Cover: CC0 photo of a Petronas station in Taman Sri Sentosa, KL (number plate pixelated).
const BudiCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/station_tamansrisentosa_2024_cc0.jpg', credit: 'Foto: Wiki Farazi · Wikimedia Commons · CC0', focusX: 1010, scale: 1.0, top: 150}}
    kicker="BUDI95 · RON95"
    pre="300 liter sebulan:"
    lines={['SIAPA', 'GUNA HABIS?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/budi/sfxn (about -16 LUFS). Under the PM's voice keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'passby', vol: 0.35},
  {line: 'L01', at: USERS_AT + 0.5, sfx: 'ping', vol: 0.22},
  {line: 'L01', at: PCT_AT, sfx: 'impact', vol: 0.3},
  {line: 'L01', at: FULL_AT, sfx: 'ping', vol: 0.22},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L03', at: 0.15, sfx: 'indicator', vol: 0.4},
  ...each('L03', STOP_AT, 'ping', 0.4),
  ...each('L04', PANELS_AT, 'pump_beep', 0.55),
  {line: 'L04', at: PANELS_AT[1] + 0.2, sfx: 'counter', vol: 0.4},
  {line: 'L04', at: BULLETIN_AT, sfx: 'scan', vol: 0.35},
  ...each('L04', BULLETIN_MARKS, 'marker', 0.5),
  {line: 'L04', at: SPLIT_AT, sfx: 'lock', vol: 0.6},
  {line: 'L05', at: CHART_DRAW.from, sfx: 'roll', vol: 0.35},
  {line: 'L05', at: GAP_AT, sfx: 'marker', vol: 0.5},
  {line: 'L05', at: LAUNCH_AT, sfx: 'paper_slide', vol: 0.5},
  {line: 'L05', at: TIMES_AT, sfx: 'stamp', vol: 0.75},
  ...each('L06', [FILL.from, FILL.from + 2.4], 'pump', 0.55),
  {line: 'L06', at: FILL.to, sfx: 'pump_beep', vol: 0.6},
  {line: 'L06', at: SWITCH_AT, sfx: 'counter', vol: 0.55},
  {line: 'L06', at: DIFF_AT, sfx: 'stamp', vol: 0.8},
  {line: 'L06', at: THEN_AT, sfx: 'ping', vol: 0.3},
  {line: 'L07', at: 0.2, sfx: 'ignition', vol: 0.5},
  {line: 'L07', at: DRIVE.from, sfx: 'servo', vol: 0.5},
  ...each('L07', [2.6, 4.6], 'passby', 0.3),
  {line: 'L07', at: DAY_AT, sfx: 'ping', vol: 0.5},
  {line: 'L08', at: GOV_CARD_AT, sfx: 'paper_slide', vol: 0.55},
  {line: 'L08', at: GRID_AT, sfx: 'data_tick', vol: 0.4},
  {line: 'L08', at: ONE_AT, sfx: 'lock', vol: 0.6},
  ...each('L09', REACT_AT, 'paper_slide', 0.55),
  {line: 'L10', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L10', at: 0, sfx: 'bass_drop', vol: 0.8},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: PCT_AT, amp: 8, flash: true},
  {line: 'L02', at: 0.55, amp: 16, flash: true},
  {line: 'L04', at: SPLIT_AT, amp: 6},
  {line: 'L05', at: TIMES_AT, amp: 10, flash: true},
  {line: 'L06', at: DIFF_AT, amp: 10, flash: true},
  {line: 'L07', at: DAY_AT, amp: 6},
  {line: 'L08', at: ONE_AT, amp: 6},
  {line: 'L10', at: 0, amp: 16, flash: true},
];

export const BudiFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, timeline: Timeline, pricenow: PriceNow, pricechart: PriceChart, fillup: FillUp, gauge: Gauge, gov: Gov, reactions: Reactions, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under the PM's voice during the clip
    {line: 'L01', from: 0, to: 12},
    {line: 'L10', from: -0.1, to: 3.5},
  ],
  audioDir: 'budi',
  backdrop: Highway,
  cover: {component: BudiCover, seconds: COVER_S, sfx: 'impact'},
});
export const budiTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
