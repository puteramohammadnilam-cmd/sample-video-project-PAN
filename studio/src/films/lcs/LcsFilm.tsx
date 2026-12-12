import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Blueprint} from './Blueprint';
import {ALASAN_AT, APRIL_AT, ClipIkmal, ClipLupa, ClipNsm, ColdOpen, IKMAL_KOS_AT, LUPA_AT, NSM_AT, TARIKH_AT} from './Clips';
import {BUILD, Build, CUT_AT, FLEET_AT, Fleet, PRICE} from './Scenes3D';
import {BERTHS_AT, PAID, Pac, REACT_AT, REC_AT, Reactions, Records, ZERO_AT} from './Records';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));
const FleetContract: React.FC<{id: string}> = ({id}) => <Fleet id={id} mode="contract" />;
const FleetCut: React.FC<{id: string}> = ({id}) => <Fleet id={id} mode="cut" />;

// Cover: LCS 2 and LCS 3 berthed at the LUNAS yard, 2 May 2026 (Commons, CC BY-SA 4.0; LUNAS logo visible).
const LcsCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/lunas_lcs2_lcs3_2026-05-02_ccbysa.jpg', credit: 'Foto: Hiroki.loh.st · Wikimedia Commons · CC BY-SA 4.0', focusX: 1130, scale: 0.62, top: -380, face: {x: 330, y: 1320, w: 1620, h: 640}, faceTag: 'LCS 2 & LCS 3 · Lumut · Mei 2026'}}
    kicker="LCS · Kapal tempur pesisir"
    pre="RM11.2 bilion, 12 tahun:"
    lines={['SIAPA', 'PUTUSKAN?']}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/lcs/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'tv_on', vol: 0.35},
  {line: 'L01', at: APRIL_AT, sfx: 'impact', vol: 0.3},
  {line: 'L01', at: ALASAN_AT, sfx: 'gavel', vol: 0.3},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L03', at: 0.2, sfx: 'sonar', vol: 0.45},
  ...each('L03', FLEET_AT, 'clang', 0.35),
  {line: 'L04', at: PAID.from, sfx: 'counter', vol: 0.5},
  {line: 'L04', at: BERTHS_AT, sfx: 'sonar', vol: 0.35},
  {line: 'L04', at: ZERO_AT, sfx: 'stamp', vol: 0.75},
  {line: 'L05', at: 0.3, sfx: 'paper_slide', vol: 0.45},
  {line: 'L05', at: CUT_AT, sfx: 'alarm', vol: 0.5},
  {line: 'L05', at: PRICE.from, sfx: 'counter', vol: 0.55},
  {line: 'L05', at: PRICE.to + 0.2, sfx: 'stamp', vol: 0.75},
  {line: 'L06', at: BUILD.from, sfx: 'weld', vol: 0.45},
  {line: 'L06', at: BUILD.from + 1.4, sfx: 'weld', vol: 0.35},
  {line: 'L06', at: BUILD.to, sfx: 'lock', vol: 0.55},
  {line: 'L06', at: 4.4, sfx: 'paper_slide', vol: 0.45},
  {line: 'L07', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L07', at: NSM_AT, sfx: 'alarm', vol: 0.25},
  {line: 'L08', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L08', at: LUPA_AT, sfx: 'impact', vol: 0.3},
  {line: 'L09', at: 0, sfx: 'gavel', vol: 0.3},
  {line: 'L09', at: IKMAL_KOS_AT, sfx: 'ping', vol: 0.2},
  {line: 'L09', at: TARIKH_AT, sfx: 'impact', vol: 0.3},
  ...each('L10', REC_AT, 'paper_slide', 0.55),
  {line: 'L10', at: REC_AT[1] + 0.6, sfx: 'stamp', vol: 0.5},
  ...each('L11', REACT_AT, 'paper_slide', 0.5),
  {line: 'L11', at: 3.8, sfx: 'gavel', vol: 0.5},
  {line: 'L12', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L12', at: 0, sfx: 'horn', vol: 0.6},
  {line: 'L12', at: 0.1, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: APRIL_AT, amp: 8, flash: true},
  {line: 'L02', at: 0.55, amp: 16, flash: true},
  {line: 'L04', at: ZERO_AT, amp: 10, flash: true},
  {line: 'L05', at: PRICE.to + 0.2, amp: 10},
  {line: 'L06', at: BUILD.to, amp: 6},
  {line: 'L08', at: LUPA_AT, amp: 8, flash: true},
  {line: 'L09', at: TARIKH_AT, amp: 8, flash: true},
  {line: 'L12', at: 0, amp: 16, flash: true},
];

export const LcsFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, fleet: FleetContract, pac: Pac, fleetcut: FleetCut, build: Build, clipnsm: ClipNsm, cliplupa: ClipLupa, clipikmal: ClipIkmal, records: Records, reactions: Reactions, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under every Dewan Rakyat clip
    {line: 'L01', from: 0, to: 16.15},
    {line: 'L07', from: -0.1, to: 9.15},
    {line: 'L08', from: -0.1, to: 13.35},
    {line: 'L09', from: -0.1, to: 15.45},
    {line: 'L12', from: -0.1, to: 3.5},
  ],
  audioDir: 'lcs',
  backdrop: Blueprint,
  cover: {component: LcsCover, seconds: COVER_S, sfx: 'impact'},
});
export const lcsTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
