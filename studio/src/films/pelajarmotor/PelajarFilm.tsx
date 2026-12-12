import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {PelajarCover} from './Cover';

// FOKUS Pelajar dan motosikal (24 Nov 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const PelajarFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: PelajarCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'JalanRaya'}},
  follow: {midLine: 'K', midAt: 2},
  kit: {style: 'stealth', seed: 222},
  floor: true,
  motion: 'grammar',
});
export const pelajarTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
