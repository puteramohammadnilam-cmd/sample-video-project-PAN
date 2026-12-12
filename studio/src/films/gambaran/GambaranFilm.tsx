import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {GambaranCover} from './Cover';

// FOKUS Edisi Khas Belanjawan Johor 2027 (gambaran). Every line style 'none': the backdrop draws all text. Lines + cues live in data.ts.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const GambaranFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: GambaranCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Johor'}},
  follow: {midLine: 'PB', midAt: 2},
  kit: {style: 'stealth', seed: 179},
  floor: true,
  motion: 'grammar',
});
export const gambaranTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
