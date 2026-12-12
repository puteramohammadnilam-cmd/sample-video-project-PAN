import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {BPahangCover} from './Cover';

// FOKUS Belanjawan Pahang 2027. Every line style 'none': the backdrop draws all text. Lines + cues live in data.ts.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const BPahangFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: BPahangCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Pahang'}},
  follow: {midLine: 'WH', midAt: 2},
  kit: {style: 'stealth', seed: 199},
  floor: true,
  motion: 'grammar',
});
export const bpahangTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
