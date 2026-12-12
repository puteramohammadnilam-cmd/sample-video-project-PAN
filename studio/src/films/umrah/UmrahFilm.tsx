import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {BEBAN_AT, BOARD, ClipBeban, ClipEjen, ColdOpen, TIKET_AT} from './Clips';
import {CHECK_AT, Checklist, FRAUD, Fraud, HOOK, Hook, RECEIPT, Receipt} from './Story';
import {VAULT, Vault} from './Vault';
import {Route} from './Route';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const UmrahCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/klia_early_morning_ccbysa.jpg', credit: 'Foto: Andy Mitchell · Wikimedia Commons · CC BY-SA 2.0', focusX: 1200, scale: 0.95, top: 180}}
    kicker="Nasihat Wisma Putra · 12 Okt 2026"
    pre="Umrah ditangguh. Duit jemaah:"
    lines={['SIAPA JAMIN?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/umrah/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'terminal', vol: 0.45},
  {line: 'L01', at: BOARD.head, sfx: 'airport_chime', vol: 0.55},
  {line: 'L01', at: BOARD.row1, sfx: 'splitflap', vol: 0.6},
  {line: 'L01', at: BOARD.row2 + 0.4, sfx: 'splitflap', vol: 0.45},
  {line: 'L01', at: BOARD.quote, sfx: 'paper_slide', vol: 0.3},
  {line: 'L02', at: HOOK.a, sfx: 'impact_short', vol: 0.85},
  {line: 'L02', at: HOOK.b, sfx: 'clock', vol: 0.4},
  {line: 'L02', at: HOOK.c, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L03', at: BEBAN_AT, sfx: 'impact', vol: 0.22},
  {line: 'L04', at: VAULT.jan, sfx: 'paper_slide', vol: 0.35},
  {line: 'L04', at: VAULT.order, sfx: 'vault_close', vol: 0.75},
  {line: 'L04', at: VAULT.postpone, sfx: 'vault_bolts', vol: 0.6},
  {line: 'L04', at: VAULT.stamp, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L05', at: RECEIPT.start, sfx: 'receipt', vol: 0.55},
  {line: 'L05', at: RECEIPT.total, sfx: 'impact_short', vol: 0.5},
  {line: 'L06', at: TIKET_AT + 0.3, sfx: 'impact', vol: 0.2},
  {line: 'L07', at: FRAUD.fill[0], sfx: 'data_tick', vol: 0.35},
  {line: 'L07', at: FRAUD.ttpm, sfx: 'paper_slide', vol: 0.35},
  ...each('L08', CHECK_AT.map((x) => x + 0.3), 'card_flip', 0.35),
  {line: 'L09', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L09', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L02', at: HOOK.a, amp: 14, flash: true},
  {line: 'L02', at: HOOK.c, amp: 8},
  {line: 'L04', at: VAULT.order + 1.5, amp: 6},
  {line: 'L04', at: VAULT.stamp, amp: 10, flash: true},
  {line: 'L05', at: RECEIPT.total, amp: 6},
  {line: 'L09', at: 0, amp: 12, flash: true},
];

export const UmrahFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, hook: Hook, clipbeban: ClipBeban, vault: Vault, receipt: Receipt, clipejen: ClipEjen, fraud: Fraud, checklist: Checklist, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'L01', from: 0, to: 6.6, level: 0.5}, // the board and the terminal carry the cold open
    {line: 'L03', from: -0.1, to: 8},
    {line: 'L06', from: -0.1, to: 11.2},
  ],
  audioDir: 'umrah',
  backdrop: Route,
  cover: {component: UmrahCover, seconds: COVER_S, sfx: 'seal'},
});
export const umrahTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
