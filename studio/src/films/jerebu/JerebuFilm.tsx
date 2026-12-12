import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {CLOSED_FILL_S, CLOSED_STEP_S, ClosedMap, FLAGGED, Gauge, HazeBackdrop, MAP26_START_S, MAP26_STEP_S, Map26, Perak, Rules, THREE_S, ThreeDays, Three, TOP9_BARS_S, Top9, Who} from './VizJ';
import script from './script.json';

const SCRIPT = script as SilentScript;
const MAP26_LOCK_S = MAP26_START_S + FLAGGED.length * MAP26_STEP_S;

// Volumes are relative to loudness-normalised clips in public/jerebu/sfxn (about -16 LUFS each).
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'wind', vol: 0.6},
  {line: 'L01', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L01', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L02', at: 1.0, sfx: 'stamp', vol: 0.8},
  {line: 'L02', at: 1.6, sfx: 'stamp', vol: 0.9},
  {line: 'L03', at: 1.2, sfx: 'alert', vol: 0.6},
  {line: 'L03', at: 2.2, sfx: 'paper_slide', vol: 0.7},
  ...[0, 1, 2].map((i) => ({line: 'L04', at: 0.8 + i * 0.5, sfx: 'tick', vol: 0.5})),
  {line: 'L04', at: 3.0, sfx: 'stamp', vol: 1},
  {line: 'L04', at: 3.0, sfx: 'impact', vol: 0.5},
  {line: 'L05', at: 0.2, sfx: 'swoosh_up', vol: 0.45},
  {line: 'L05', at: 1.0, sfx: 'paper_slide', vol: 0.6},
  {line: 'L05', at: CLOSED_FILL_S - 0.2, sfx: 'bell', vol: 0.55},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({line: 'L05', at: CLOSED_FILL_S + i * CLOSED_STEP_S, sfx: 'ping', vol: 0.35})),
  {line: 'L05', at: CLOSED_FILL_S + 6 * CLOSED_STEP_S + 0.2, sfx: 'ping', vol: 0.5},
  {line: 'L06', at: 0.3, sfx: 'paper_slide', vol: 0.6},
  ...[0, 1, 2].map((i) => ({line: 'L06', at: 1.2 + i * 0.3, sfx: 'tick', vol: 0.5})),
  {line: 'L06', at: 2.4, sfx: 'alert', vol: 0.45},
  {line: 'L07', at: 0.3, sfx: 'paper_slide', vol: 0.6},
  {line: 'L07', at: TOP9_BARS_S, sfx: 'roll', vol: 0.45},
  {line: 'L07', at: TOP9_BARS_S + 0.6, sfx: 'impact', vol: 0.55},
  {line: 'L08', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L08', at: MAP26_START_S, sfx: 'cascade', vol: 0.55},
  {line: 'L08', at: MAP26_LOCK_S, sfx: 'impact', vol: 0.7},
  ...THREE_S.map((t) => ({line: 'L09', at: t, sfx: 'ping', vol: 0.65})),
  ...[0, 1, 2, 3].map((i) => ({line: 'L10', at: 0.6 + i * 0.5, sfx: 'tick', vol: 0.5})),
  {line: 'L11', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L11', at: 0, sfx: 'bass_drop', vol: 0.8},
  {line: 'L11', at: 0, sfx: 'wind', vol: 0.5},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: 0.55, amp: 18, flash: true},
  {line: 'L02', at: 1.6, amp: 8},
  {line: 'L04', at: 3.0, amp: 12, flash: true},
  {line: 'L07', at: TOP9_BARS_S + 0.6, amp: 8},
  {line: 'L08', at: MAP26_LOCK_S, amp: 12, flash: true},
  {line: 'L11', at: 0, amp: 16, flash: true},
];

export const JerebuFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {rules: Rules, gauge: Gauge, threedays: ThreeDays, closedmap: ClosedMap, perak: Perak, top9: Top9, map26: Map26, three: Three, who: Who, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'L08', from: -0.1, to: MAP26_LOCK_S + 0.4},
    {line: 'L11', from: -0.1, to: 3.5},
  ],
  audioDir: 'jerebu',
  backdrop: HazeBackdrop,
});
export const jerebuTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps);
