import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {PoayTiongCover} from './Cover';

// FOKUS Tutup kedai waktu solat Jumaat di Kuala Terengganu. Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const PoayTiongFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: PoayTiongCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Jumaat'}},
  follow: {midLine: 'R', midAt: 2},
  kit: {style: 'stealth', seed: 204},
  floor: true,
  motion: 'grammar',
});
export const poayTiongTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
