import React from 'react';
import {SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CUES, LINES} from './data';
import {Backdrop} from './Backdrop';
import {Akaun3Cover} from './Cover';

// SEMAK FAKTA Akaun 3 dan pinjaman rumah (28 Nov 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

export const Akaun3Film = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: Akaun3Cover, seconds: COVER_S, sfx: 'tick', label: {series: 'SEMAK FAKTA', topic: 'Kewangan'}},
  follow: {midLine: 'N', midAt: 3.2},
  kit: {style: 'stealth', seed: 242},
  floor: true,
  motion: 'grammar',
});
export const akaun3Timeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
