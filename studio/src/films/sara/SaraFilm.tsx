import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Lab} from './Lab';
import {B16_AT, COLD_CUT_AT, ClipGrowth, ClipMadani, ColdOpen, GROWTH_AT, MADANI_100_AT, R150_AT, SELAIN_AT} from './Screens';
import {FLIP_AT, LOCK_AT, SARA_UP_AT, SCAN_AT, STR_DOWN_AT, BOARD_AT, ScanFlap} from './ScanFlap';
import {LINE_AT, MORE_AT, SAMA_AT, SLABS_AT, STACK_AT, Stacks} from './Stacks3D';
import {MATRIX_ROW_AT, Matrix, MadaniCompare, PIN_AT, PLUS_AT, WHO_AT} from './Compare';
import {CARD_IN_AT, CASH_AT, CashCard, DATE_AT, PORTAL_MARK_AT, PORTAL_SCAN_AT, PREMIS_AT, Portal, TAP_AT} from './Spend';
import {COMMENT_AT, FMT_AT, Reactions} from './Feed';
import script from './script.json';

const SCRIPT = script as SilentScript;

// Cover frame: PM at the Budget speech (frame from clip str16b at 7.6 s, mouth closed), face box in source px.
const SaraCover: React.FC = () => (
  <Cover
    photo={{src: 'sara/cover_pm.png', credit: 'Foto: rakaman Dewan Rakyat, saluran YouTube rasmi Anwar Ibrahim', focusX: 975, scale: 1.35, top: 160, face: {x: 862, y: 180, w: 236, h: 250}, faceTag: 'Ucapan Belanjawan · 9 Okt'}}
    kicker="Belanjawan 2027"
    pre="STR & SARA:"
    lines={['NAIK ATAU', 'SAMA?']}
  />
);
const COVER_S = 0.5;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

// Volumes are relative to loudness-normalised clips in public/sara/sfxn (about -16 LUFS each). Under official speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'tv_on', vol: 0.5},
  {line: 'L01', at: B16_AT, sfx: 'impact', vol: 0.32},
  {line: 'L01', at: COLD_CUT_AT - 0.03, sfx: 'glitch', vol: 0.2},
  {line: 'L01', at: R150_AT, sfx: 'ping', vol: 0.25},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L03', at: 0.1, sfx: 'holo', vol: 0.4},
  ...each('L03', SCAN_AT, 'scan', 0.5),
  ...each('L03', LOCK_AT, 'lock', 0.55),
  {line: 'L03', at: FLIP_AT, sfx: 'card_flip', vol: 0.6},
  {line: 'L03', at: BOARD_AT.enter, sfx: 'holo', vol: 0.35},
  ...each('L03', [BOARD_AT.year, BOARD_AT.sara, BOARD_AT.str], 'flap', 0.6),
  {line: 'L03', at: SARA_UP_AT, sfx: 'ping', vol: 0.45},
  {line: 'L03', at: STR_DOWN_AT, sfx: 'stamp', vol: 0.5},
  ...each('L04', STACK_AT, 'coin_drop', 0.6),
  ...each('L04', SLABS_AT, 'holo', 0.35),
  {line: 'L04', at: LINE_AT, sfx: 'lock', vol: 0.7},
  {line: 'L04', at: SAMA_AT, sfx: 'stamp', vol: 0.7},
  ...each('L04', MORE_AT, 'ping', 0.4),
  ...each('L05', MATRIX_ROW_AT.slice(1), 'data_tick', 0.4),
  {line: 'L05', at: PLUS_AT, sfx: 'impact', vol: 0.7},
  {line: 'L06', at: 0, sfx: 'tv_on', vol: 0.35},
  {line: 'L06', at: SELAIN_AT, sfx: 'ping', vol: 0.22},
  {line: 'L06', at: MADANI_100_AT, sfx: 'impact', vol: 0.3},
  ...each('L07', PIN_AT, 'holo', 0.45),
  ...each('L07', WHO_AT, 'marker', 0.45),
  {line: 'L08', at: 0, sfx: 'tv_on', vol: 0.35},
  ...each('L08', GROWTH_AT.slice(0, 2), 'tick', 0.3),
  {line: 'L08', at: GROWTH_AT[2], sfx: 'impact', vol: 0.32},
  {line: 'L09', at: CARD_IN_AT, sfx: 'holo', vol: 0.45},
  {line: 'L09', at: TAP_AT, sfx: 'card_beep', vol: 0.6},
  {line: 'L09', at: PREMIS_AT, sfx: 'roll', vol: 0.4},
  {line: 'L09', at: CASH_AT, sfx: 'cash', vol: 0.7},
  {line: 'L10', at: FMT_AT, sfx: 'paper_slide', vol: 0.55},
  ...each('L10', COMMENT_AT, 'data_tick', 0.45),
  {line: 'L11', at: PORTAL_SCAN_AT, sfx: 'scan', vol: 0.5},
  {line: 'L11', at: PORTAL_MARK_AT, sfx: 'marker', vol: 0.6},
  {line: 'L11', at: DATE_AT, sfx: 'stamp', vol: 0.6},
  {line: 'L12', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L12', at: 0, sfx: 'bass_drop', vol: 0.8},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: B16_AT, amp: 10, flash: true},
  {line: 'L02', at: 0.55, amp: 16, flash: true},
  {line: 'L03', at: LOCK_AT[1], amp: 6},
  {line: 'L03', at: STR_DOWN_AT, amp: 8},
  {line: 'L04', at: LINE_AT, amp: 8, flash: true},
  {line: 'L04', at: SAMA_AT, amp: 10},
  {line: 'L05', at: PLUS_AT, amp: 8},
  {line: 'L06', at: MADANI_100_AT, amp: 8},
  {line: 'L08', at: GROWTH_AT[2], amp: 8},
  {line: 'L09', at: TAP_AT, amp: 6},
  {line: 'L11', at: DATE_AT, amp: 8},
  {line: 'L12', at: 0, amp: 16, flash: true},
];

export const SaraFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, scanflap: ScanFlap, stacks: Stacks, matrix: Matrix, clipmadani: ClipMadani, madanicompare: MadaniCompare, clipgrowth: ClipGrowth, cashcard: CashCard, reactions: Reactions, portal: Portal, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under the PM's voice during the three clips
    {line: 'L01', from: 0, to: 11.3},
    {line: 'L06', from: -0.1, to: 8.7},
    {line: 'L08', from: -0.1, to: 8.3},
    {line: 'L12', from: -0.1, to: 3.5},
  ],
  audioDir: 'sara',
  backdrop: Lab,
  cover: {component: SaraCover, seconds: COVER_S, sfx: 'impact'},
});
export const saraTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
