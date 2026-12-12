import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {ANSWER, Answer, VERDICT, Verdict} from './Opening';
import {FIRES, Fires, WAFFLE, Waffle} from './Fires';
import {BOARD, BOARD2, BURN, Board, Board2, Burn10} from './Board';
import {ACTIONS, ANWAR_LEN, Actions, Anwar, DENIAL, DOSSIER, Denial, Dossier} from './Case';
import script from './script.json';

// "Jerebu: ada syarikat Malaysia? Ya, tapi..." Answers a viewer comment (14 Okt 2026). Facts: research/jerebu_syarikat_facts.md
// (Greenpeace fact sheet p26/p30, WALHI, Jakarta Post 11 Sep, Bareskrim to 30 Sep, RRI 8 Sep, Bernama). Message: yes, one Malaysian
// group is named (KLK, denies); most of those linked are not Malaysian; Indonesia has named no company.
// Music version: Alexi Action "Nightmare" (CC BY 3.0), cut so the drops hit the YA stamp (1.8 s) and the L11 recap (76.53 s):
// track 8.301 to 64.875, then 54.102 onwards (16 breakdown beats repeat at 89 BPM), 40 ms crossfade.
const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const JerebuyaCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/haze_kl_2026-09_cc0.jpg', credit: 'Foto fail: jerebu di Kuala Lumpur, Sep 2026 (Wikimedia Commons, CC0)', focusX: 960, scale: 1.25, top: 40}}
    kicker="Jerebu: soalan penonton"
    pre="Ada syarikat Malaysia?"
    lines={['YA, TAPI...']}
  />
);
const COVER_S = 0.5;

const CUES: Cue[] = [
  {line: 'L01', at: ANSWER.card, sfx: 'notif', vol: 0.4},
  {line: 'L01', at: ANSWER.card + 0.1, sfx: 'typing', vol: 0.3},
  {line: 'L01', at: ANSWER.yes, sfx: 'stamp_hard', vol: 0.8},
  {line: 'L01', at: ANSWER.chip, sfx: 'ping', vol: 0.4},
  {line: 'L01', at: ANSWER.tapi, sfx: 'impact', vol: 0.65},
  {line: 'L02', at: 0.1, sfx: 'sonar', vol: 0.35},
  ...each('L02', [0, 1, 2, 3, 4, 5, 6].map((d) => FIRES.days[0] + (d / 6) * (FIRES.days[1] - FIRES.days[0])), 'data_tick', 0.25),
  {line: 'L02', at: FIRES.johor, sfx: 'ping', vol: 0.45},
  {line: 'L03', at: BOARD.rows, sfx: 'cascade', vol: 0.4},
  {line: 'L03', at: BOARD.klk, sfx: 'stamp', vol: 0.6},
  {line: 'L03', at: BOARD.klk + 0.05, sfx: 'holo', vol: 0.3},
  {line: 'L04', at: DENIAL.card, sfx: 'paper_slide', vol: 0.5},
  ...each('L04', DENIAL.claims, 'tick', 0.35),
  {line: 'L05', at: BOARD2.sweep, sfx: 'tally', vol: 0.45},
  {line: 'L05', at: BOARD2.stamp, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L05', at: BOARD2.top, sfx: 'impact_short', vol: 0.55},
  {line: 'L06', at: WAFFLE.lift, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L06', at: WAFFLE.lift + 0.7, sfx: 'cascade', vol: 0.35},
  ...each('L06', [0, 0.3, 0.6, 0.9].map((x) => WAFFLE.flip + x), 'card_flip', 0.3),
  {line: 'L06', at: WAFFLE.pct, sfx: 'impact', vol: 0.65},
  {line: 'L07', at: BURN.tiles, sfx: 'file_drop', vol: 0.35},
  {line: 'L07', at: BURN.scan[0], sfx: 'scan', vol: 0.45},
  {line: 'L07', at: BURN.zero, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L08', at: DOSSIER.file, sfx: 'drawer', vol: 0.45},
  {line: 'L08', at: DOSSIER.rows[0], sfx: 'typing', vol: 0.3},
  ...each('L08', DOSSIER.redact, 'redact', 0.45),
  {line: 'L08', at: DOSSIER.stamp, sfx: 'stamp', vol: 0.7},
  {line: 'L08', at: DOSSIER.quote, sfx: 'typing', vol: 0.3},
  {line: 'L09', at: 0, sfx: 'tv_on', vol: 0.25},
  {line: 'L10', at: ACTIONS.p1, sfx: 'holo', vol: 0.35},
  ...each('L10', [0, 1, 2, 3, 4, 5].map((i) => ACTIONS.firms + i * 0.12), 'tick', 0.22),
  {line: 'L10', at: ACTIONS.p2, sfx: 'flyby', vol: 0.35},
  ...each('L10', ACTIONS.icons, 'ping', 0.32),
  {line: 'L10', at: ACTIONS.status, sfx: 'indicator', vol: 0.35},
  {line: 'L11', at: VERDICT.slam, sfx: 'bass_drop', vol: 0.75},
  {line: 'L11', at: VERDICT.slam, sfx: 'stamp_hard', vol: 0.5},
  ...each('L11', VERDICT.rows, 'tick', 0.3),
  {line: 'L12', at: 0.05, sfx: 'impact', vol: 0.6},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: ANSWER.yes, amp: 14, flash: true},
  {line: 'L01', at: ANSWER.tapi, amp: 8},
  {line: 'L03', at: BOARD.klk, amp: 6},
  {line: 'L05', at: BOARD2.stamp, amp: 10, flash: true},
  {line: 'L06', at: WAFFLE.pct, amp: 10, flash: true},
  {line: 'L07', at: BURN.zero, amp: 8},
  {line: 'L08', at: DOSSIER.stamp, amp: 8},
  {line: 'L11', at: VERDICT.slam, amp: 14, flash: true},
  {line: 'L12', at: 0.05, amp: 8},
];

export const JerebuyaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {answer: Answer, fires: Fires, board: Board, denial: Denial, board2: Board2, waffle: Waffle, burn10: Burn10, dossier: Dossier, anwar: Anwar, actions: Actions, verdict: Verdict, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'L09', from: 0, to: ANWAR_LEN, level: 0.1}],
  audioDir: 'jerebuya',
  cover: {component: JerebuyaCover, seconds: COVER_S, sfx: 'seal'},
  follow: {midLine: 'L06', midAt: 6},
});
export const jerebuyaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
