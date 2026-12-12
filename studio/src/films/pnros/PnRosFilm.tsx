import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {BLOCK_AT, Blocked, ColdOpen, HOOK, Hook, MEMBUNUH_AT, NODE_AT, RULING, Ruling, Timeline} from './Story';
import {COUNT_AT, Countdown, HUJAH_AT, Hujah, JUDGE_AT, MELAKA, Melaka, QUOTE_AT, Reaksi} from './Stakes';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const PnRosCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/mg_pn_mahkamah_2026-10-13.jpg', credit: 'Rakaman: MalaysiaGazette TV · Kompleks Mahkamah KL, 13 Okt 2026', focusX: 980, scale: 0.92, top: 250}}
    kicker="PN lawan RoS · Mahkamah Tinggi KL"
    pre="Boleh cabar RoS."
    lines={['MASIH DIGANTUNG']}
  />
);
const COVER_S = 0.5;

// SFX reused (public/pnros/sfxn = the keldai set). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'room', vol: 0.3},
  {line: 'L01', at: MEMBUNUH_AT, sfx: 'impact', vol: 0.25},
  {line: 'L02', at: HOOK.a, sfx: 'impact_short', vol: 0.85},
  {line: 'L02', at: HOOK.b, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L03', at: RULING.a - 0.3, sfx: 'gavel', vol: 0.6},
  {line: 'L03', at: RULING.a + 0.15, sfx: 'stamp', vol: 0.5},
  {line: 'L03', at: RULING.b + 0.15, sfx: 'stamp_hard', vol: 0.75},
  {line: 'L03', at: RULING.quote, sfx: 'paper_slide', vol: 0.3},
  ...each('L04', NODE_AT, 'tick', 0.35),
  {line: 'L04', at: NODE_AT[4] + 0.1, sfx: 'vault_bolts', vol: 0.55},
  ...each('L05', BLOCK_AT.slice(0, 4).map((x) => x + 0.25), 'redact', 0.45),
  {line: 'L05', at: BLOCK_AT[4] + 0.2, sfx: 'ping', vol: 0.4},
  ...each('L06', [MELAKA.dots], 'data_tick', 0.35),
  {line: 'L06', at: MELAKA.pn, sfx: 'marker', vol: 0.4},
  {line: 'L06', at: MELAKA.votes, sfx: 'impact_short', vol: 0.5},
  {line: 'L06', at: MELAKA.now, sfx: 'card_flip', vol: 0.35},
  ...each('L07', HUJAH_AT, 'swoosh_up', 0.4),
  {line: 'L07', at: JUDGE_AT, sfx: 'gavel', vol: 0.45},
  ...each('L08', QUOTE_AT, 'card_flip', 0.35),
  ...each('L09', COUNT_AT.slice(0, 3).map((x) => x + 0.1), 'splitflap', 0.45),
  {line: 'L09', at: COUNT_AT[3], sfx: 'clock', vol: 0.35},
  {line: 'L10', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L10', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L02', at: HOOK.a, amp: 14, flash: true},
  {line: 'L02', at: HOOK.b, amp: 8},
  {line: 'L03', at: RULING.b + 0.15, amp: 10, flash: true},
  {line: 'L04', at: NODE_AT[4] + 0.1, amp: 7},
  {line: 'L06', at: MELAKA.votes, amp: 5},
  {line: 'L07', at: JUDGE_AT, amp: 4},
  {line: 'L10', at: 0, amp: 12, flash: true},
];

export const PnRosFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, hook: Hook, ruling: Ruling, timeline: Timeline, blocked: Blocked, melaka: Melaka, hujah: Hujah, reaksi: Reaksi, countdown: Countdown, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'L01', from: -0.1, to: 9}],
  audioDir: 'pnros',
  cover: {component: PnRosCover, seconds: COVER_S, sfx: 'seal'},
});
export const pnRosTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
