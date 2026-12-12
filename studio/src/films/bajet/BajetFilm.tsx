import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Ledger} from './Ledger';
import {FOUND_AT, MARK_AT, SCAN, TOTAL_AT as T_TOTAL, TYPE_AT, Terminal} from './Terminal';
import {DEBT_MARK_AT as R_DEBT, PRINT_AT, Receipt, TEAR_AT, TOTAL_AT as R_TOTAL} from './Receipt';
import {FLOW_AT, LABEL_AT, River, SOURCE_AT} from './River3D';
import {CARD_AT, City, DIVE, PAN} from './City3D';
import {DEBT_MARK_AT, DUEL_AT, Debt, GAP_AT, REACT_AT, Reactions, SPR_MARK_AT, SPR_STAMP_AT, SUB_COUNT, SUB_MARK_AT, SUB_STAMP_AT, Spr, Subsidi} from './Evidence';
import {ClipDefisit, ClipSubsidi, DEF_33_AT, FUEL_40_AT} from './Clips';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

// Cover: PM at the Budget speech (frame 3 s into the fiscal section, calm, mouth closed). Face box in source px.
const BajetCover: React.FC = () => (
  <Cover
    photo={{src: 'bajet/cover_pm.png', credit: 'Foto: rakaman Dewan Rakyat, saluran YouTube rasmi Anwar Ibrahim', focusX: 825, scale: 1.35, top: 160, face: {x: 700, y: 185, w: 250, h: 230}, faceTag: 'Ucapan Belanjawan · 9 Okt'}}
    kicker="Belanjawan 2027"
    pre="RM461.8 bilion:"
    lines={['KE MANA', 'DUIT PERGI?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/bajet/sfxn (about -16 LUFS). Under official speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0.12, sfx: 'boot', vol: 0.5},
  ...each('L01', TYPE_AT, 'typing', 0.5),
  {line: 'L01', at: SCAN.from, sfx: 'scan', vol: 0.45},
  {line: 'L01', at: SCAN.from + 0.3, sfx: 'data_tick', vol: 0.35},
  {line: 'L01', at: FOUND_AT, sfx: 'ping', vol: 0.45},
  {line: 'L01', at: MARK_AT, sfx: 'marker', vol: 0.55},
  {line: 'L01', at: T_TOTAL.from, sfx: 'counter', vol: 0.5},
  {line: 'L01', at: T_TOTAL.lock, sfx: 'impact', vol: 0.9},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L03', at: 0.1, sfx: 'boot', vol: 0.3},
  ...each('L03', [PRINT_AT, PRINT_AT + 2.9], 'printer', 0.5),
  {line: 'L03', at: R_TOTAL, sfx: 'register', vol: 0.7},
  {line: 'L03', at: TEAR_AT, sfx: 'tear', vol: 0.6},
  {line: 'L03', at: R_DEBT, sfx: 'marker', vol: 0.5},
  {line: 'L04', at: SOURCE_AT, sfx: 'holo', vol: 0.45},
  ...each('L04', [FLOW_AT, FLOW_AT + 2.8], 'flow', 0.5),
  ...each('L04', LABEL_AT, 'ping', 0.4),
  {line: 'L05', at: DIVE.from, sfx: 'flyby', vol: 0.7},
  ...each('L05', CARD_AT, 'lock', 0.5),
  {line: 'L05', at: PAN.from, sfx: 'flyby', vol: 0.45},
  {line: 'L06', at: 0.25, sfx: 'scan', vol: 0.35},
  ...each('L06', [DEBT_MARK_AT, DEBT_MARK_AT + 0.4], 'marker', 0.5),
  {line: 'L06', at: DUEL_AT, sfx: 'roll', vol: 0.35},
  {line: 'L06', at: GAP_AT, sfx: 'stamp', vol: 0.75},
  {line: 'L07', at: 0, sfx: 'tv_on', vol: 0.35},
  {line: 'L07', at: DEF_33_AT, sfx: 'impact', vol: 0.3},
  {line: 'L08', at: 0.25, sfx: 'scan', vol: 0.35},
  ...each('L08', SUB_MARK_AT, 'marker', 0.5),
  {line: 'L08', at: SUB_COUNT.from, sfx: 'counter', vol: 0.55},
  {line: 'L08', at: SUB_STAMP_AT, sfx: 'stamp', vol: 0.75},
  {line: 'L08', at: SUB_STAMP_AT + 0.4, sfx: 'stamp', vol: 0.45},
  {line: 'L09', at: 0, sfx: 'tv_on', vol: 0.35},
  {line: 'L09', at: FUEL_40_AT, sfx: 'impact', vol: 0.3},
  {line: 'L10', at: 0.25, sfx: 'scan', vol: 0.35},
  ...each('L10', SPR_MARK_AT, 'marker', 0.5),
  {line: 'L10', at: 1.6, sfx: 'roll', vol: 0.35},
  {line: 'L10', at: SPR_STAMP_AT, sfx: 'stamp', vol: 0.8},
  ...each('L11', REACT_AT, 'paper_slide', 0.55),
  {line: 'L12', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L12', at: 0, sfx: 'bass_drop', vol: 0.8},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: T_TOTAL.lock, amp: 12, flash: true},
  {line: 'L02', at: 0.55, amp: 16, flash: true},
  {line: 'L03', at: R_TOTAL, amp: 8},
  {line: 'L05', at: CARD_AT[0], amp: 6},
  {line: 'L06', at: GAP_AT, amp: 10, flash: true},
  {line: 'L07', at: DEF_33_AT, amp: 6},
  {line: 'L08', at: SUB_STAMP_AT, amp: 10, flash: true},
  {line: 'L09', at: FUEL_40_AT, amp: 8},
  {line: 'L10', at: SPR_STAMP_AT, amp: 10},
  {line: 'L12', at: 0, amp: 16, flash: true},
];

export const BajetDuitFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {terminal: Terminal, receipt: Receipt, river: River, city: City, debt: Debt, clipdefisit: ClipDefisit, subsidi: Subsidi, clipsubsidi: ClipSubsidi, spr: Spr, reactions: Reactions, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under the PM's voice during both clips
    {line: 'L07', from: -0.1, to: 8.55},
    {line: 'L09', from: -0.1, to: 5.4},
    {line: 'L12', from: -0.1, to: 3.5},
  ],
  audioDir: 'bajet',
  backdrop: Ledger,
  cover: {component: BajetCover, seconds: COVER_S, sfx: 'impact'},
});
export const bajetDuitTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
