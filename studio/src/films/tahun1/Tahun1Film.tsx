import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {Tahun1Cover} from './Cover';

// FOKUS Tahun 1 pada umur 6 (27 Nov 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const Tahun1Film = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: Tahun1Cover, seconds: COVER_S, sfx: 'tick', label: {series: 'FOKUS', topic: 'Pendidikan'}},
  follow: {midLine: 'N', midAt: 6.5},
  kit: {style: 'stealth', seed: 236},
  floor: true,
  motion: 'grammar',
});
export const tahun1Timeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
