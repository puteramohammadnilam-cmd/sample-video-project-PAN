import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Clip54, ClipBuku, ClipSimen, ColdOpen, MASA_AT, SIMEN_AT} from './Clips';
import {CLK, HOOK, Hook, LOG, LogBook, MISS, MOVE_AT, Missing, Movers, PAPER_AT, Paperwork, SAR, SarStop, TwoClocks} from './Story';
import {FLOOD, Terrain} from './Terrain';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const NepalCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/langtang_khola_rasuwa_ccby.jpg', credit: 'Foto: Pustam.EGR · Wikimedia Commons · CC BY 4.0', focusX: 960, scale: 0.62, top: 120}}
    kicker="Banjir Rasuwa, Nepal · 26 Ogos 2026"
    pre="46 hari selepas banjir di Nepal:"
    lines={['54 MASIH HILANG']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/nepal/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'wind_high', vol: 0.5},
  {line: 'L01', at: FLOOD.crack, sfx: 'avalanche', vol: 0.85},
  {line: 'L01', at: FLOOD.start, sfx: 'flood_roar', vol: 0.6},
  // L02: three hits, then nothing — music ducks to silence (see ducks) and no effect plays until L03
  {line: 'L02', at: HOOK.a, sfx: 'impact_short', vol: 0.85}, // 1.1 s cut of 'impact' so no tail leaks into the silence
  {line: 'L02', at: HOOK.b, sfx: 'impact_short', vol: 0.65},
  {line: 'L02', at: HOOK.c, sfx: 'tick_slow', vol: 0.7},
  {line: 'L03', at: MISS.fill[0], sfx: 'data_tick', vol: 0.35},
  {line: 'L03', at: MISS.foreign, sfx: 'ping', vol: 0.35},
  {line: 'L03', at: MISS.ours, sfx: 'impact', vol: 0.5},
  {line: 'L05', at: SIMEN_AT, sfx: 'impact', vol: 0.25},
  {line: 'L06', at: SAR.bar, sfx: 'paper_slide', vol: 0.35},
  {line: 'L06', at: SAR.stamp, sfx: 'seal', vol: 0.7},
  {line: 'L07', at: LOG.write[0], sfx: 'pen_write', vol: 0.5},
  {line: 'L07', at: LOG.write[0] + 1.1, sfx: 'pen_write', vol: 0.45},
  {line: 'L07', at: LOG.safe, sfx: 'seal', vol: 0.55},
  {line: 'L07', at: LOG.count, sfx: 'page_turn', vol: 0.5},
  {line: 'L08', at: MASA_AT + 0.4, sfx: 'tick_slow', vol: 0.3},
  {line: 'L09', at: CLK.cut, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L09', at: CLK.my, sfx: 'paper_slide', vol: 0.35},
  ...each('L09', [CLK.lit, CLK.lit + 0.5, CLK.lit + 1], 'tick_slow', 0.45),
  ...each('L10', PAPER_AT, 'seal', 0.55),
  ...each('L11', MOVE_AT.slice(0, 3), 'card_flip', 0.35),
  {line: 'L11', at: MOVE_AT[3], sfx: 'clock', vol: 0.45},
  {line: 'L12', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L12', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: FLOOD.crack, amp: 10, flash: true},
  {line: 'L02', at: HOOK.a, amp: 14, flash: true},
  {line: 'L02', at: HOOK.b, amp: 8},
  {line: 'L03', at: MISS.ours, amp: 6},
  {line: 'L06', at: SAR.stamp, amp: 8},
  {line: 'L07', at: LOG.safe, amp: 4},
  {line: 'L10', at: PAPER_AT[3], amp: 6},
  {line: 'L12', at: 0, amp: 12, flash: true},
];

export const NepalFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, hook: Hook, missing: Missing, clip54: Clip54, clipsimen: ClipSimen, sarstop: SarStop, logbook: LogBook, clipbuku: ClipBuku, clocks: TwoClocks, paperwork: Paperwork, movers: Movers, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    {line: 'L01', from: 0, to: 7.6, level: 0.45}, // let the wind, crack and roar carry the cold open
    {line: 'L02', from: HOOK.hush, to: 4.0, level: 0}, // two seconds of total silence after "Masih hilang."
    {line: 'L04', from: -0.1, to: 7.6},
    {line: 'L05', from: -0.1, to: 8.6},
    {line: 'L08', from: -0.1, to: 9.3},
  ],
  audioDir: 'nepal',
  backdrop: Terrain,
  cover: {component: NepalCover, seconds: COVER_S, sfx: 'seal'},
});
export const nepalTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
