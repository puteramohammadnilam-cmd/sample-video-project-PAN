import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {BOARD, CLOSING, CREDITS, DUR, HANSARD, HOOK, LAW, OUTLETS, RAIL, REACT, WHO} from './data';
import {Backdrop} from './Backdrop';
import {PengampunanCover} from './Cover';

// FOKUS Pengampunan (18 Nov 2026). Kit: stealth, seed 175. Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const L = (id: keyof typeof DUR, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});

const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.headline} ${HOOK.sub}`),
  L('B1', `${WHO.kicker} ${WHO.line}`),
  L('B2', `${OUTLETS.kicker} ${OUTLETS.star.text} ${OUTLETS.kini.text} ${OUTLETS.gap}`),
  L('B3', `${HANSARD.kicker} ${HANSARD.line}`),
  L('B4', `${RAIL.kicker} ${RAIL.stops.map((s) => `${s.d} ${s.t}`).join(' ')}`),
  L('B5', `${LAW.kicker} ${LAW.line}`),
  L('B6', `${REACT.kicker} ${REACT.a.text} ${REACT.b.text}`),
  L('B7', `${BOARD.kicker} ${BOARD.yesRows.join(' ')} ${BOARD.noRows.join(' ')} ${BOARD.note}`),
  L('Q', `${CLOSING.premise} ${CLOSING.ask}`),
  L('CR', CREDITS),
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 0.5, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 3.6, sfx: 'tick', vol: 0.24},
  {line: 'B1', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B1', at: 2.2, sfx: 'tick', vol: 0.22},
  {line: 'B1', at: 2.7, sfx: 'tick', vol: 0.22},
  {line: 'B1', at: 3.2, sfx: 'tick', vol: 0.22},
  {line: 'B2', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B2', at: 6.0, sfx: 'tick', vol: 0.24},
  {line: 'B2', at: 10.8, sfx: 'stamp', vol: 0.4},
  {line: 'B3', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B3', at: 6.2, sfx: 'stamp', vol: 0.4},
  {line: 'B4', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B4', at: 0.9, sfx: 'tick', vol: 0.24},
  {line: 'B4', at: 2.5, sfx: 'tick', vol: 0.24},
  {line: 'B4', at: 4.1, sfx: 'tick', vol: 0.24},
  {line: 'B4', at: 5.7, sfx: 'tick', vol: 0.24},
  {line: 'B5', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B5', at: 2.0, sfx: 'tick', vol: 0.2},
  {line: 'B5', at: 4.0, sfx: 'tick', vol: 0.2},
    {line: 'B6', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B6', at: 4.9, sfx: 'tick', vol: 0.22},
  {line: 'B7', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B7', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'B7', at: 2.2, sfx: 'tick', vol: 0.24},
  {line: 'B7', at: 3.4, sfx: 'tick', vol: 0.22},
  {line: 'B7', at: 4.6, sfx: 'tick', vol: 0.22},
  {line: 'B7', at: 5.8, sfx: 'tick', vol: 0.22},
  {line: 'B7', at: 7.0, sfx: 'tick', vol: 0.22},
  {line: 'B7', at: 9.0, sfx: 'tick', vol: 0.22},
  {line: 'Q', at: 0.3, sfx: 'whoosh', vol: 0.3},
  {line: 'Q', at: 3.2, sfx: 'impact', vol: 0.46},
];

export const PengampunanFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: PengampunanCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Politik'}},
  follow: {midLine: 'B7', midAt: 4},
  kit: {style: 'stealth', seed: 175},
  floor: true,
  motion: 'grammar',
});
export const pengampunanTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
