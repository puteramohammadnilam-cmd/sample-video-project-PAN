import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {BersamaCover} from './Cover';

// FOKUS Siapa bayar kempen parti? (bersama). Every line style 'none': the backdrop draws all text. Lines + cues live in data.ts.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const BersamaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: BersamaCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Dana'}},
  follow: {midLine: 'D', midAt: 2},
  kit: {style: 'stealth', seed: 200},
  floor: true,
  motion: 'grammar',
});
export const bersamaTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
