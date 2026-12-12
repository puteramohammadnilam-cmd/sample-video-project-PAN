import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {COUNT, ClipBajet, ColdOpen, RM240_AT} from './Clips';
import {BENCH_AT, BJ, Benchmark, BukitJalil, HOOK, Hook, SPLIT, TALLY_AT, Tally, UPG, Upgrades, WhoPays} from './Story';
import {LIGHTS_ON, Stadium} from './Stadium';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const SeaCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/bukit_jalil_stadium_2022_ccbysa.jpg', credit: 'Foto: *angys* · Wikimedia Commons · CC BY-SA 4.0', focusX: 1200, scale: 0.78, top: 200}}
    kicker="Sukan SEA 2027 · Belanjawan 2027"
    pre="Kos menganjurkan Sukan SEA 2027:"
    lines={['RM700 JUTA + ?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/seagames/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'stadium_night', vol: 0.6},
  {line: 'L01', at: LIGHTS_ON, sfx: 'floodlights_on', vol: 0.75},
  {line: 'L01', at: COUNT.start, sfx: 'led_tick', vol: 0.45},
  {line: 'L01', at: COUNT.start + 1.4, sfx: 'led_tick', vol: 0.4},
  {line: 'L01', at: COUNT.end, sfx: 'whistle', vol: 0.55},
  {line: 'L02', at: HOOK.a, sfx: 'impact_short', vol: 0.85},
  {line: 'L02', at: HOOK.b, sfx: 'impact_short', vol: 0.7},
  {line: 'L02', at: HOOK.c, sfx: 'impact', vol: 0.6},
  {line: 'L03', at: RM240_AT, sfx: 'coin_drop', vol: 0.25},
  {line: 'L04', at: SPLIT.bar, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L04', at: SPLIT.fed, sfx: 'swoosh_up', vol: 0.35},
  {line: 'L04', at: SPLIT.bajet, sfx: 'cash', vol: 0.45},
  {line: 'L05', at: UPG.list, sfx: 'data_tick', vol: 0.35},
  {line: 'L05', at: UPG.feb, sfx: 'paper_slide', vol: 0.4},
  {line: 'L05', at: UPG.apr, sfx: 'impact', vol: 0.5},
  {line: 'L06', at: BJ.card, sfx: 'paper_slide', vol: 0.35},
  ...each('L06', [BJ.value, BJ.macc, BJ.psm], 'card_flip', 0.35),
  ...each('L07', TALLY_AT.slice(0, 3), 'led_tick', 0.4),
  {line: 'L07', at: TALLY_AT[3], sfx: 'impact', vol: 0.6},
  ...each('L08', BENCH_AT, 'led_tick', 0.35),
  {line: 'L09', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L09', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: LIGHTS_ON + 0.2, amp: 6, flash: true},
  {line: 'L02', at: HOOK.a, amp: 14, flash: true},
  {line: 'L02', at: HOOK.b, amp: 10},
  {line: 'L05', at: UPG.apr, amp: 6},
  {line: 'L07', at: TALLY_AT[3], amp: 10, flash: true},
  {line: 'L09', at: 0, amp: 12, flash: true},
];

export const SeaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, hook: Hook, clipbajet: ClipBajet, whopays: WhoPays, upgrades: Upgrades, bukitjalil: BukitJalil, tally: Tally, bench: Benchmark, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'L01', from: 0, to: 6.6, level: 0.5}, // let the empty stadium and the lights carry the cold open
    {line: 'L03', from: -0.1, to: 7.6},
  ],
  audioDir: 'seagames',
  backdrop: Stadium,
  cover: {component: SeaCover, seconds: COVER_S, sfx: 'seal'},
});
export const seaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
