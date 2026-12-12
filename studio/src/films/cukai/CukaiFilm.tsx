import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Clip1600, ClipRelief, FIVE_JUTA_AT, RELIEF_12K_AT, RELIEF_2010_AT, RELIEF_CUT_AT, RM1600_AT} from './ClipViz';
import {DocRates, DocTop, RATE_MARKS_AT, TOP_COUNT_AT, TOP_LOCK_AT, TOP_MARK_AT} from './DocViz';
import {CURVE, Curve, RELIEF_STEP, Reactions, Reliefs, SLIP, Slip14, Slip5, Slip9, WALL_AT} from './MoneyViz';
import script from './script.json';

const SCRIPT = script as SilentScript;
const slipCues = (line: string): Cue[] => [
  {line, at: 0.1, sfx: 'paper_slide', vol: 0.5},
  {line, at: SLIP.strike, sfx: 'marker', vol: 0.6},
  {line, at: SLIP.countFrom, sfx: 'roll', vol: 0.4},
  {line, at: SLIP.saving, sfx: 'coin_drop', vol: 0.8},
];

// Volumes are relative to loudness-normalised clips in public/cukai/sfxn (about -16 LUFS each). Clip speech plays at full volume.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'tv_on', vol: 0.5},
  // under the PM's voice: keep hits soft so the speech stays clear
  {line: 'L01', at: RM1600_AT, sfx: 'impact', vol: 0.32},
  {line: 'L01', at: FIVE_JUTA_AT, sfx: 'ping', vol: 0.25},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L03', at: RELIEF_2010_AT, sfx: 'tick', vol: 0.3},
  {line: 'L03', at: RELIEF_CUT_AT - 0.05, sfx: 'whip', vol: 0.3},
  {line: 'L03', at: RELIEF_12K_AT, sfx: 'impact', vol: 0.32},
  {line: 'L04', at: 0.2, sfx: 'paper_slide', vol: 0.6},
  ...RATE_MARKS_AT.map((t) => ({line: 'L04', at: t, sfx: 'marker', vol: 0.7})),
  {line: 'L04', at: 5.2, sfx: 'stamp', vol: 0.6},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({line: 'L05', at: RELIEF_STEP.start + i * RELIEF_STEP.step, sfx: 'tick', vol: 0.45})),
  ...slipCues('L06'),
  ...slipCues('L07'),
  ...slipCues('L08'),
  {line: 'L09', at: CURVE.draw[0], sfx: 'roll', vol: 0.4},
  ...[0, 1, 2, 3].map((i) => ({line: 'L09', at: CURVE.dots + i * CURVE.dotStep, sfx: 'ping', vol: 0.45})),
  {line: 'L10', at: 0.2, sfx: 'paper_slide', vol: 0.6},
  {line: 'L10', at: TOP_MARK_AT, sfx: 'marker', vol: 0.7},
  {line: 'L10', at: TOP_COUNT_AT, sfx: 'roll', vol: 0.45},
  {line: 'L10', at: TOP_LOCK_AT, sfx: 'impact', vol: 0.7},
  ...WALL_AT.map((t) => ({line: 'L11', at: t, sfx: 'stamp', vol: 0.55})),
  {line: 'L12', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L12', at: 0, sfx: 'bass_drop', vol: 0.8},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: RM1600_AT, amp: 10, flash: true},
  {line: 'L02', at: 0.55, amp: 16, flash: true},
  {line: 'L03', at: RELIEF_12K_AT, amp: 10, flash: true},
  {line: 'L06', at: SLIP.saving, amp: 8},
  {line: 'L07', at: SLIP.saving, amp: 8},
  {line: 'L08', at: SLIP.saving, amp: 10},
  {line: 'L10', at: TOP_LOCK_AT, amp: 12, flash: true},
  {line: 'L12', at: 0, amp: 16, flash: true},
];

export const CukaiFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {clip1600: Clip1600, cliprelief: ClipRelief, docrates: DocRates, reliefs: Reliefs, slip5: Slip5, slip9: Slip9, slip14: Slip14, curve: Curve, doctop: DocTop, reactions: Reactions, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under the PM's voice during both clips
    {line: 'L01', from: 0, to: 11.3},
    {line: 'L03', from: -0.1, to: 11.4},
    {line: 'L12', from: -0.1, to: 3.5},
  ],
  audioDir: 'cukai',
});
export const cukaiTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps);
