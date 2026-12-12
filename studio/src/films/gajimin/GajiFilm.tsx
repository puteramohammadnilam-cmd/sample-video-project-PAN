import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Exempt, Multiply, NotAll, Odometer, Share, WORKERS_START_S, WORKERS_TOTAL_S, Workers} from './VizA';
import {Question, Rank, STAIR_START_S, STAIR_STEP_S, STAIRS, Stairs, Tiers, Unknowns} from './VizB';
import script from './script.json';

const SCRIPT = script as SilentScript;

const stairSteps: Cue[] = STAIRS.map((_, i) => ({line: 'L09', at: STAIR_START_S + i * STAIR_STEP_S, sfx: 'step', vol: 0.35 + i * 0.06}));
const rankTicks: Cue[] = [0, 1, 2, 3, 4, 5].map((i) => ({line: 'L10', at: 0.5 + i * 0.18, sfx: 'tick', vol: 0.4}));
const STAIR_LAST_S = STAIR_START_S + (STAIRS.length - 1) * STAIR_STEP_S;

// Volumes are relative to loudness-normalised clips in public/gajimin/sfxn (about -16 LUFS each).
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L01', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L02', at: 1.4, sfx: 'stamp', vol: 1},
  {line: 'L03', at: 0.7, sfx: 'roll', vol: 0.55},
  {line: 'L03', at: 2.0, sfx: 'impact', vol: 0.7},
  {line: 'L03', at: 2.3, sfx: 'tick', vol: 0.5},
  {line: 'L03', at: 3.0, sfx: 'paper_slide', vol: 0.7},
  {line: 'L04', at: 0.5, sfx: 'cascade', vol: 0.5},
  {line: 'L04', at: 2.3, sfx: 'cash', vol: 0.6},
  {line: 'L05', at: 0.2, sfx: 'swoosh_up', vol: 0.45},
  {line: 'L05', at: WORKERS_START_S, sfx: 'cascade', vol: 0.55},
  {line: 'L05', at: WORKERS_TOTAL_S, sfx: 'impact', vol: 0.5},
  {line: 'L06', at: -2.56, sfx: 'riser', vol: 0.55},
  {line: 'L06', at: 2.3, sfx: 'stamp', vol: 1},
  {line: 'L06', at: 2.3, sfx: 'impact', vol: 0.6},
  {line: 'L07', at: 0.6, sfx: 'roll', vol: 0.45},
  {line: 'L07', at: 2.6, sfx: 'tick', vol: 0.5},
  {line: 'L08', at: 0.8, sfx: 'card_flip', vol: 0.7},
  {line: 'L08', at: 1.5, sfx: 'card_flip', vol: 0.7},
  ...stairSteps,
  {line: 'L09', at: STAIR_LAST_S, sfx: 'impact', vol: 0.7},
  ...rankTicks,
  {line: 'L10', at: 2.4, sfx: 'impact', vol: 0.5},
  {line: 'L11', at: 0.4, sfx: 'swoosh_up', vol: 0.45},
  {line: 'L11', at: 1.1, sfx: 'swoosh_up', vol: 0.5},
  {line: 'L11', at: 1.9, sfx: 'swoosh_up', vol: 0.55},
  {line: 'L12', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L12', at: 0, sfx: 'bass_drop', vol: 0.8},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: 0.55, amp: 18, flash: true},
  {line: 'L02', at: 1.4, amp: 12},
  {line: 'L03', at: 2.0, amp: 10, flash: true},
  {line: 'L04', at: 2.3, amp: 10},
  {line: 'L06', at: 2.3, amp: 16, flash: true},
  {line: 'L09', at: STAIR_LAST_S, amp: 10, flash: true},
  {line: 'L10', at: 2.4, amp: 8},
  {line: 'L12', at: 0, amp: 16, flash: true},
];

export const GajiFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {stamp: NotAll, odometer: Odometer, multiply: Multiply, workers: Workers, exempt: Exempt, share: Share, unknowns: Unknowns, stairs: Stairs, rank: Rank, tiers: Tiers, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'L06', from: -0.1, to: 2.6},
    {line: 'L12', from: -0.1, to: 3.5},
  ],
  audioDir: 'gajimin',
});
export const gajiTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps);
