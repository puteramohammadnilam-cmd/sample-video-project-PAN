import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {LEDGER, LOCK, Ledger, Lock, STEPS, Steps, TERMS, Terms} from './Lock';
import {ANWAR_LEN, Anwar, LETTER, Letter} from './Loke';
import {FINE, Fine, RULING, Ruling, TRACK, Track} from './Court';
import script from './script.json';

// "Najib: dapat pengampunan bersyarat, belum pulang" (15 Okt 2026). Facts: research/najib_facts.md (claim table),
// research/najib_A_legal.md, research/najib_B_politics.md. 3R: the pardon is shown only through official wording (BHEUU, AG);
// no view on the decision; the closing question asks about disclosure of the payment status, not the pardon.
// Message: pardoned on 18 Sep, still not home because the RM50 juta has to be paid first; even at home, 1MDB's 15 years waits in Aug 2028.
const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const NajibCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/najib_thestar_2026-10.jpg', credit: 'Foto: The Star', focusX: 860, scale: 1.55, top: 60, face: {x: 712, y: 70, w: 320, h: 360}, faceTag: 'Najib Razak'}}
    kicker="Pengampunan bersyarat"
    pre="Najib dah balik rumah?"
    lines={['BELUM.']}
  />
);
const COVER_S = 0.5;

const COUNT_TICKS = Array.from({length: 9}, (_, i) => LOCK.count[0] + (i / 8) * (LOCK.count[1] - LOCK.count[0]));

const CUES: Cue[] = [
  {line: 'L01', at: LOCK.chip, sfx: 'holo', vol: 0.35},
  {line: 'L01', at: LOCK.drop, sfx: 'swoosh_up', vol: 0.35},
  {line: 'L01', at: LOCK.clunk, sfx: 'lock', vol: 0.8},
  {line: 'L01', at: LOCK.clunk + 0.02, sfx: 'door_shut', vol: 0.45},
  ...each('L01', COUNT_TICKS, 'data_tick', 0.25),
  {line: 'L01', at: LOCK.line, sfx: 'impact', vol: 0.55},
  {line: 'L02', at: TERMS.panel, sfx: 'paper_slide', vol: 0.4},
  ...each('L02', TERMS.rows, 'tick', 0.3),
  {line: 'L02', at: TERMS.redact, sfx: 'redact', vol: 0.45},
  {line: 'L02', at: TERMS.stamp, sfx: 'stamp', vol: 0.6},
  {line: 'L03', at: STEPS.one, sfx: 'holo', vol: 0.3},
  {line: 'L03', at: STEPS.status, sfx: 'indicator', vol: 0.35},
  {line: 'L03', at: STEPS.frost, sfx: 'sand', vol: 0.35},
  {line: 'L03', at: STEPS.rattle, sfx: 'vault_bolts', vol: 0.5},
  {line: 'L04', at: LEDGER.page, sfx: 'drawer', vol: 0.4},
  ...each('L04', LEDGER.rows, 'typing', 0.25),
  ...each('L04', LEDGER.strikes, 'marker', 0.5),
  ...each('L04', LEDGER.marks, 'tick', 0.3),
  {line: 'L05', at: LETTER.paper, sfx: 'paper_slide', vol: 0.45},
  {line: 'L05', at: LETTER.quote, sfx: 'typing', vol: 0.25},
  {line: 'L05', at: LETTER.stamp, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L06', at: 0, sfx: 'tv_on', vol: 0.2},
  {line: 'L07', at: FINE.years, sfx: 'clock', vol: 0.35},
  {line: 'L07', at: FINE.odo[0], sfx: 'counter', vol: 0.4},
  {line: 'L07', at: FINE.odo[1], sfx: 'register', vol: 0.5},
  {line: 'L07', at: FINE.ratio, sfx: 'impact_short', vol: 0.5},
  {line: 'L07', at: FINE.appeal, sfx: 'indicator', vol: 0.3},
  {line: 'L08', at: RULING.card, sfx: 'paper_slide', vol: 0.4},
  {line: 'L08', at: RULING.gavel + 0.5, sfx: 'gavel', vol: 0.7},
  {line: 'L08', at: RULING.stamp, sfx: 'stamp_hard', vol: 0.6},
  {line: 'L08', at: RULING.next, sfx: 'swoosh_up', vol: 0.35},
  ...each('L09', TRACK.s, 'ping', 0.35),
  {line: 'L09', at: TRACK.dot[0], sfx: 'flow', vol: 0.3},
  {line: 'L09', at: TRACK.dot[1], sfx: 'door_shut', vol: 0.55},
  {line: 'L09', at: TRACK.line, sfx: 'bass_drop', vol: 0.6},
  {line: 'L10', at: 0.05, sfx: 'impact', vol: 0.6},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: LOCK.clunk, amp: 14, flash: true},
  {line: 'L01', at: LOCK.line, amp: 6},
  {line: 'L02', at: TERMS.stamp, amp: 6},
  {line: 'L05', at: LETTER.stamp, amp: 10, flash: true},
  {line: 'L07', at: FINE.ratio, amp: 6},
  {line: 'L08', at: RULING.stamp, amp: 12, flash: true},
  {line: 'L09', at: TRACK.dot[1], amp: 10},
  {line: 'L09', at: TRACK.line, amp: 8, flash: true},
  {line: 'L10', at: 0.05, amp: 8},
];

export const NajibFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {lock: Lock, terms: Terms, steps: Steps, ledger: Ledger, letter: Letter, anwar: Anwar, fine: Fine, ruling: Ruling, track: Track, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'L06', from: 0, to: ANWAR_LEN, level: 0.1}],
  audioDir: 'najib',
  cover: {component: NajibCover, seconds: COVER_S, sfx: 'seal'},
  follow: {midLine: 'L05', midAt: 6},
});
export const najibTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
