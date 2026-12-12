import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CLOSING, CREDITS, DUR, HOOK, Q1, Q2, Q3, Q4, Q5, Q6} from './data';
import {Backdrop} from './Backdrop';
import {HalalCover} from './Cover';

// FOKUS "Halal" (16 Nov 2026 night). Q&A cards: question chip, answer card, source chip; Act 730 pages stitched into one
// scrolled paper for the penalties. Kit: stealth, seed 164. Every line style 'none': the backdrop draws all text.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const L = (id: keyof typeof DUR, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});

const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.headline} ${HOOK.sub}`),
  L('Q1', `${Q1.q} ${Q1.a}`),
  L('Q2', `${Q2.q} ${Q2.a} ${Q2.b}`),
  L('Q3', `${Q3.q} ${Q3.a} ${Q3.card} ${Q3.line}`),
  L('Q4', `${Q4.q} ${Q4.a} ${Q4.tip} ${Q4.case}`),
  L('Q5', `${Q5.q} ${Q5.a}`),
  L('Q6a', `${Q6.q} ${Q6.a.label} ${Q6.a.corp} ${Q6.a.person}`),
  L('Q6b', `${Q6.b.label} ${Q6.b.corp} ${Q6.b.person} ${Q6.b.foot}`),
  L('Q6c', `${Q6.c.a} ${Q6.c.b}`),
  L('Q', `${CLOSING.premise} ${CLOSING.ask}`),
  L('CR', CREDITS),
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 0.5, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 2.6, sfx: 'tick', vol: 0.24},
  {line: 'Q1', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'Q1', at: 1.2, sfx: 'tick', vol: 0.24},
  {line: 'Q1', at: 3.0, sfx: 'tick', vol: 0.22},
  {line: 'Q1', at: 3.8, sfx: 'tick', vol: 0.22},
  {line: 'Q1', at: 4.6, sfx: 'tick', vol: 0.22},
  {line: 'Q2', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'Q2', at: 1.1, sfx: 'tick', vol: 0.24},
  {line: 'Q2', at: 3.4, sfx: 'tick', vol: 0.22},
  {line: 'Q3', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'Q3', at: 1.3, sfx: 'tick', vol: 0.26},
  {line: 'Q3', at: 2.2, sfx: 'tick', vol: 0.22},
  {line: 'Q4', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'Q4', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'Q4', at: 3.6, sfx: 'tick', vol: 0.22},
  {line: 'Q4', at: 7.0, sfx: 'whoosh', vol: 0.26},
  {line: 'Q5', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'Q5', at: 1.1, sfx: 'tick', vol: 0.24},
  {line: 'Q6a', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'Q6a', at: 1.8, sfx: 'stamp', vol: 0.36},
  {line: 'Q6a', at: 2.7, sfx: 'stamp', vol: 0.3},
  {line: 'Q6a', at: 6.2, sfx: 'whoosh', vol: 0.24},
  {line: 'Q6b', at: 2.4, sfx: 'stamp', vol: 0.4},
  {line: 'Q6b', at: 3.2, sfx: 'stamp', vol: 0.3},
  {line: 'Q6c', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'Q6c', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'Q', at: 0.3, sfx: 'whoosh', vol: 0.3},
  {line: 'Q', at: 4.6, sfx: 'impact', vol: 0.46},
];

export const HalalFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: HalalCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Pengguna'}},
  follow: {midLine: 'Q4', midAt: 3},
  kit: {style: 'stealth', seed: 164},
  floor: true,
  motion: 'grammar',
});
export const halalTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
