import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {WanitaCover} from './Cover';

// FOKUS Keganasan terhadap wanita (25 Nov 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const WanitaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: WanitaCover, seconds: COVER_S, sfx: 'hit', label: {series: 'FOKUS', topic: 'Wanita'}},
  follow: {midLine: 'M', midAt: 1.0},
  kit: {style: 'stealth', seed: 227},
  floor: true,
  motion: 'grammar',
});
export const wanitaTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
