import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CHART, CLOSING, COST, CREDITS, DUR, GOVT, HELP, HOOK, LITRE, MAG, MARGIN, RINGGIT, RMBBL} from './data';
import {Backdrop} from './Backdrop';
import {TambangCover} from './Cover';

// FOKUS "Bahan api jet dan tambang" (15 Nov 2026). One drum + price board, real EIA prices, statement cards, help rows.
// Kit: stealth, seed 154. Every line style 'none': the backdrop draws all text.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const LINES: SilentLine[] = [
  {id: 'H', dur: DUR.H, style: 'none', text: `${HOOK.headline} ${HOOK.boardValue} ${HOOK.boardUnit} ${LITRE.value}`, viz: 'none'},
  {id: 'C', dur: DUR.C, style: 'none', text: CHART.headline, viz: 'none'},
  {id: 'R', dur: DUR.R, style: 'none', text: RINGGIT.headline, viz: 'none'},
  {id: 'RM', dur: DUR.RM, style: 'none', text: RMBBL.headline, viz: 'none'},
  {id: 'K', dur: DUR.K, style: 'none', text: COST.headline, viz: 'none'},
  {id: 'M', dur: DUR.M, style: 'none', text: MAG.headline, viz: 'none'},
  {id: 'MG', dur: DUR.MG, style: 'none', text: MARGIN.headline, viz: 'none'},
  {id: 'G', dur: DUR.G, style: 'none', text: `${GOVT.headline} ${GOVT.quote.text}`, viz: 'none'},
  {id: 'D', dur: DUR.D, style: 'none', text: HELP.rows.map((r) => `${r.big} ${r.title}. ${r.body}`).join(' '), viz: 'none'},
  {id: 'Q', dur: DUR.Q, style: 'none', text: CLOSING.q, viz: 'none'},
  {id: 'CR', dur: DUR.CR, style: 'credits', text: CREDITS, viz: 'none'},
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const ticks = (line: string, from: number, n: number, gap: number, vol = 0.16): Cue[] => Array.from({length: n}, (_, k) => ({line, at: from + k * gap, sfx: 'counter', vol}));

const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 1.0, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 1.3, sfx: 'stamp', vol: 0.36},
  ...ticks('H', 1.5, 8, 0.26, 0.12),
  {line: 'C', at: 0.1, sfx: 'whoosh', vol: 0.3},
  ...ticks('C', 1.0, 20, 0.28, 0.14),
  {line: 'C', at: 6.9, sfx: 'impact', vol: 0.46},
  {line: 'R', at: 1.6, sfx: 'tick', vol: 0.24},
  {line: 'R', at: 3.2, sfx: 'tick', vol: 0.24},
  ...ticks('RM', 2.4, 8, 0.25),
  {line: 'RM', at: 4.4, sfx: 'stamp', vol: 0.4},
  {line: 'K', at: 0.1, sfx: 'whoosh', vol: 0.3},
  {line: 'K', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'M', at: 0.1, sfx: 'whoosh', vol: 0.3},
  {line: 'M', at: 0.85, sfx: 'tick', vol: 0.26},
  {line: 'M', at: 2.2, sfx: 'stamp', vol: 0.34},
  {line: 'MG', at: 0.9, sfx: 'tick', vol: 0.22},
  {line: 'MG', at: 2.4, sfx: 'tick', vol: 0.22},
  {line: 'G', at: 1.2, sfx: 'tick', vol: 0.24},
  {line: 'D', at: 0.9, sfx: 'stamp', vol: 0.4},
  {line: 'D', at: 5.5, sfx: 'stamp', vol: 0.36},
  {line: 'Q', at: 0.2, sfx: 'whoosh', vol: 0.34},
  {line: 'Q', at: 1.9, sfx: 'impact', vol: 0.46},
];

export const TambangFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: TambangCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Tambang'}},
  follow: {midLine: 'K', midAt: 3},
  kit: {style: 'stealth', seed: 154},
  floor: true,
  motion: 'grammar',
});
export const tambangTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
