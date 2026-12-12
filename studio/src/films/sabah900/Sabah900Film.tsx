import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {Sabah900Cover} from './Cover';

// FOKUS Sabah RM900 juta. Every line style 'none': the backdrop draws all text. Lines + cues live in data.ts.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const Sabah900Film = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: Sabah900Cover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Sabah'}},
  follow: {midLine: 'T', midAt: 2},
  kit: {style: 'stealth', seed: 205},
  floor: true,
  motion: 'grammar',
});
export const sabah900Timeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
