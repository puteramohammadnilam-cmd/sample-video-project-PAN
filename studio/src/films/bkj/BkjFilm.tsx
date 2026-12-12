import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CLIP, CLOSING, CREDITS, DUR, ENVELOPE, HOOK, LineId, PEOPLE, RIVER, SEARCH, BOARDS} from './data';
import {Backdrop} from './Backdrop';
import {BkjCover} from './Cover';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian 1: BKJ (19 Nov 2026). Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});

const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a} ${HOOK.b}`),
  L('CL', `${CLIP.kicker} ${CLIP.quote}`),
  L('RV', `${RIVER.kicker} ${RIVER.line}`),
  L('PP', `${PEOPLE.unit} ${PEOPLE.a} ${PEOPLE.b}`),
  L('SR', `${SEARCH.kicker} ${SEARCH.queries.join(' ')}`),
  L('BD1', BOARDS[1]),
  L('BD2', BOARDS[2]),
  L('BD3', BOARDS[3]),
  L('EN', `${ENVELOPE.a} ${ENVELOPE.b} ${ENVELOPE.c}`),
  L('Q', CLOSING.line),
  L('CR', CREDITS),
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

// Sound: kit stealth. Scene builders list their cue times in their file header; merged here.
const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 0.6, sfx: 'tick', vol: 0.3},
  {line: 'H', at: 1.7, sfx: 'tear', vol: 0.5},
  {line: 'H', at: 2.4, sfx: 'pin', vol: 0.45},
  {line: 'H', at: 2.8, sfx: 'pin', vol: 0.45},
  {line: 'H', at: 3.2, sfx: 'pin', vol: 0.45},
  {line: 'CL', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'RV', at: 0.3, sfx: 'whoosh', vol: 0.34},
  {line: 'RV', at: 3.0, sfx: 'whoosh', vol: 0.3},
  {line: 'RV', at: 3.95, sfx: 'tick', vol: 0.26},
  {line: 'RV', at: 4.5, sfx: 'tick', vol: 0.26},
  {line: 'RV', at: 5.05, sfx: 'tick', vol: 0.26},
  {line: 'RV', at: 5.6, sfx: 'tick', vol: 0.26},
  {line: 'RV', at: 6.15, sfx: 'tick', vol: 0.26},
  {line: 'RV', at: 6.7, sfx: 'tick', vol: 0.26},
  {line: 'PP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'PP', at: 2.6, sfx: 'pin', vol: 0.34},
  {line: 'PP', at: 6.3, sfx: 'hit', vol: 0.42},
  {line: 'SR', at: 0.1, sfx: 'type', vol: 0.26},
  {line: 'SR', at: 0.85, sfx: 'pin', vol: 0.42},
  {line: 'SR', at: 3.2, sfx: 'type', vol: 0.26},
  {line: 'SR', at: 3.9, sfx: 'pin', vol: 0.42},
  {line: 'SR', at: 6.1, sfx: 'type', vol: 0.26},
  {line: 'SR', at: 6.8, sfx: 'pin', vol: 0.42},
  {line: 'BD1', at: 0.35, sfx: 'whoosh', vol: 0.28},
  {line: 'BD2', at: 0.0, sfx: 'page_turn', vol: 0.4},
  {line: 'BD3', at: 0.0, sfx: 'page_turn', vol: 0.4},
  {line: 'EN', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'EN', at: 3.2, sfx: 'tick', vol: 0.34},
  {line: 'EN', at: 4.0, sfx: 'whoosh', vol: 0.4},
  {line: 'EN', at: 5.0, sfx: 'pin', vol: 0.42},
  {line: 'EN', at: 8.8, sfx: 'pin', vol: 0.36},
  {line: 'Q', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];

export const BkjFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: BkjCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Johor'}},
  follow: {midLine: 'BD2', midAt: 2},
  kit: {style: 'stealth', seed: 191},
  floor: true,
  motion: 'grammar',
});
export const bkjTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
