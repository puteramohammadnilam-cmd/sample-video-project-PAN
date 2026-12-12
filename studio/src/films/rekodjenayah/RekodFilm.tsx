import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {RekodCover} from './Cover';

// FOKUS Rekod jenayah boleh luput (1 Dis 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const RekodFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: RekodCover, seconds: COVER_S, sfx: 'hit', label: {series: 'FOKUS', topic: 'UndangUndang'}},
  follow: {midLine: 'R', midAt: 13},
  kit: {style: 'stealth', seed: 249},
  floor: true,
  motion: 'grammar',
});
export const rekodTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
