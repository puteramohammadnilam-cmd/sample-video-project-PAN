import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {APPLY, BUILD_TEXT, CLIP, CLOSING, CREDITS, DUR, HOOK, HOUSE, LineId, RULES} from './data';
import {Backdrop} from './Backdrop';
import {PkjCover} from './Cover';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Perumahan Kasih Johor (19 Nov 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});

const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a} ${HOOK.b}`),
  L('CL', `${CLIP.kicker} ${CLIP.quote}`),
  L('HS', `${HOUSE.kicker} ${HOUSE.line}`),
  L('RL', `${RULES.kicker} ${RULES.line}`),
  L('AP', `${APPLY.kicker} ${APPLY.a} ${APPLY.b}`),
  L('BL', `${BUILD_TEXT.kicker} ${BUILD_TEXT.line}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

// Sound: kit stealth (job names only: dive, hit, type, pin, tick, cut and their aliases). Builders' cues merged here.
const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 1.0, sfx: 'tick', vol: 0.3},
  {line: 'H', at: 4.6, sfx: 'type', vol: 0.22},
  {line: 'CL', at: 0.3, sfx: 'tick', vol: 0.28},
  {line: 'HS', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'HS', at: 1.2, sfx: 'pin', vol: 0.36},
  {line: 'HS', at: 3.0, sfx: 'pin', vol: 0.36},
  {line: 'HS', at: 7.3, sfx: 'page_turn', vol: 0.36},
  {line: 'HS', at: 8.2, sfx: 'tick', vol: 0.28},
  {line: 'HS', at: 9.7, sfx: 'tick', vol: 0.28},
  {line: 'RL', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'RL', at: 2.0, sfx: 'tick', vol: 0.3},
  {line: 'RL', at: 3.0, sfx: 'tick', vol: 0.3},
  {line: 'RL', at: 4.0, sfx: 'tick', vol: 0.3},
  {line: 'AP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'AP', at: 3.6, sfx: 'page_turn', vol: 0.32},
  {line: 'AP', at: 5.6, sfx: 'hit', vol: 0.38},
  {line: 'BL', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'BL', at: 0.3, sfx: 'impact', vol: 0.2},
  {line: 'BL', at: 1.9, sfx: 'impact', vol: 0.2},
  {line: 'BL', at: 4.5, sfx: 'whoosh', vol: 0.26},
  {line: 'BL', at: 5.2, sfx: 'impact', vol: 0.2},
  {line: 'BL', at: 6.2, sfx: 'tick', vol: 0.28},
  {line: 'BL', at: 6.8, sfx: 'impact', vol: 0.2},
  {line: 'BL', at: 7.7, sfx: 'pin', vol: 0.3},
  {line: 'BL', at: 9.1, sfx: 'whoosh', vol: 0.26},
  {line: 'BL', at: 9.9, sfx: 'impact', vol: 0.2},
  {line: 'BL', at: 11.0, sfx: 'tick', vol: 0.28},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];

export const PkjFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: PkjCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Johor'}},
  follow: {midLine: 'RL', midAt: 2},
  kit: {style: 'stealth', seed: 175},
  floor: true,
  motion: 'grammar',
});
export const pkjTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
