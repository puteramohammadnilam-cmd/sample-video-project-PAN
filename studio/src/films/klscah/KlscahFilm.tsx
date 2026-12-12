import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {BILL, CLOSING, CREDITS, DUR, HALL, HOOK, KNOWN, MINISTER, QUESTIONS, TIMELINE} from './data';
import {Backdrop} from './Backdrop';
import {KlscahCover} from './Cover';

// FOKUS KLSCAH (17 Nov 2026). Kit: stealth, seed 166. Every line style 'none': the backdrop draws all text.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const L = (id: keyof typeof DUR, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});

const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.headline} ${HOOK.sub}`),
  L('B1', `${BILL.kicker} ${BILL.line}`),
  L('B2', `${HALL.kicker} ${HALL.line}`),
  L('B3', `${TIMELINE.kicker} ${TIMELINE.stops.map((s) => `${s.d} ${s.t}`).join(' ')}`),
  L('B4', `${MINISTER.kicker} ${MINISTER.lines.join(' ')}`),
  L('B5', `${QUESTIONS.kicker} ${QUESTIONS.lines.join(' ')}`),
  L('B6', `${KNOWN.kicker} ${[...KNOWN.known, ...KNOWN.unknown].join(' ')}`),
  L('Q', `${CLOSING.premise} ${CLOSING.ask}`),
  L('CR', CREDITS),
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 0.5, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 2.8, sfx: 'tick', vol: 0.24},
  {line: 'B1', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B1', at: 1.6, sfx: 'tick', vol: 0.24},
  {line: 'B1', at: 3.2, sfx: 'tick', vol: 0.22},
  {line: 'B1', at: 4.4, sfx: 'tick', vol: 0.26},
  {line: 'B1', at: 6.0, sfx: 'tick', vol: 0.22},
  {line: 'B1', at: 7.2, sfx: 'tick', vol: 0.22},
  {line: 'B1', at: 9.0, sfx: 'stamp', vol: 0.4},
  {line: 'B2', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B2', at: 2.6, sfx: 'tick', vol: 0.24},
  {line: 'B2', at: 4.4, sfx: 'tick', vol: 0.22},
  {line: 'B3', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B3', at: 1.2, sfx: 'tick', vol: 0.24},
  {line: 'B3', at: 3.2, sfx: 'tick', vol: 0.24},
  {line: 'B3', at: 5.2, sfx: 'tick', vol: 0.24},
  {line: 'B3', at: 7.2, sfx: 'tick', vol: 0.24},
  {line: 'B4', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B4', at: 2.0, sfx: 'tick', vol: 0.22},
  {line: 'B4', at: 3.0, sfx: 'stamp', vol: 0.4},
  {line: 'B4', at: 4.2, sfx: 'tick', vol: 0.2},
  {line: 'B4', at: 8.8, sfx: 'tick', vol: 0.2},
  {line: 'B5', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B5', at: 4.2, sfx: 'tick', vol: 0.2},
  {line: 'B5', at: 9.4, sfx: 'tick', vol: 0.2},
  {line: 'B6', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'B6', at: 0.9, sfx: 'tick', vol: 0.24},
  {line: 'B6', at: 2.1, sfx: 'tick', vol: 0.24},
  {line: 'B6', at: 3.9, sfx: 'tick', vol: 0.2},
  {line: 'B6', at: 5.7, sfx: 'tick', vol: 0.2},
  {line: 'B6', at: 7.5, sfx: 'tick', vol: 0.2},
  {line: 'Q', at: 0.3, sfx: 'whoosh', vol: 0.3},
  {line: 'Q', at: 3.2, sfx: 'impact', vol: 0.46},
];

export const KlscahFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: KlscahCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Tanah'}},
  follow: {midLine: 'B3', midAt: 5},
  kit: {style: 'stealth', seed: 166},
  floor: true,
  motion: 'grammar',
});
export const klscahTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
