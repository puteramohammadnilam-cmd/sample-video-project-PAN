import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {AIRPORTS, CLOSING, CREDITS, DUR, FIELDS, FLIP_S, HOOK, ROUTES, SIDES, SIDE_AT, STUBS, TEAR} from './data';
import {Backdrop} from './Backdrop';
import {AirBorneoCover} from './Cover';

// FOKUS "AirBorneo: RM209 juta" (money-trail explainer; the money is the passenger). Engine only: all content is PLACEHOLDER in data.ts.
// Kit: stealth, seed 152. One line per beat; the backdrop draws everything (every line style 'none').

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const LINES: SilentLine[] = [
  {id: 'H', dur: DUR.H, style: 'none', text: `${HOOK.headline} ${HOOK.label} ${HOOK.amount}`, viz: 'none'},
  ...FIELDS.map((f, i): SilentLine => ({id: `F${i + 1}`, dur: DUR.F[i], style: 'none', text: `${f.key} ${f.value} ${f.sub}. ${f.explain}`, viz: 'none'})),
  {id: 'M', dur: DUR.M, style: 'none', text: AIRPORTS.map((a) => a.name).join(', '), viz: 'none'},
  {id: 'T', dur: DUR.T, style: 'none', text: STUBS.map((s) => `${s.label} ${s.value}. ${s.note}`).join(' '), viz: 'none'},
  {id: 'S', dur: DUR.S, style: 'none', text: SIDES.map((s) => `${s.who} ${s.quote}`).join(' '), viz: 'none'},
  {id: 'Q', dur: DUR.Q, style: 'none', text: `${CLOSING.gate}: ? ${CLOSING.q}`, viz: 'none'},
  {id: 'CR', dur: DUR.CR, style: 'credits', text: CREDITS, viz: 'none'},
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const typeTicks = (line: string, from: number): Cue[] => [0, 1, 2, 3, 4, 5].map((k) => ({line, at: from + k * 0.11, sfx: 'counter', vol: 0.18}));

const CUES: Cue[] = [
  {line: 'H', at: 0.05, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 0.9, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 1.2, sfx: 'stamp', vol: 0.4},
  ...FIELDS.flatMap((_, i) => [...typeTicks(`F${i + 1}`, 0.15), {line: `F${i + 1}`, at: 0.95, sfx: 'tick', vol: 0.22}]),
  {line: 'F4', at: 2.3, sfx: 'whoosh', vol: 0.2},
  {line: 'M', at: 0, sfx: 'whoosh', vol: 0.34},
  ...AIRPORTS.map((_, i) => ({line: 'M', at: ROUTES.introS + i * ROUTES.legS - (i ? 0.02 : 0), sfx: 'tick', vol: 0.2})),
  ...STUBS.flatMap((_, i) => {
    const a = TEAR.introS + i * TEAR.perStubS;
    return [
      {line: 'T', at: a, sfx: 'whoosh', vol: 0.36},
      {line: 'T', at: a + 0.55, sfx: 'tick', vol: 0.26},
    ];
  }),
  {line: 'S', at: 0, sfx: 'whoosh', vol: 0.38},
  {line: 'S', at: FLIP_S, sfx: 'tick', vol: 0.24},
  ...SIDE_AT.flatMap((a) => [0, 1, 2, 3].map((k) => ({line: 'S', at: a + k * 0.4, sfx: 'counter', vol: 0.16}))),
  {line: 'Q', at: 0, sfx: 'whoosh', vol: 0.38},
  {line: 'Q', at: FLIP_S + 0.15, sfx: 'impact', vol: 0.5},
  {line: 'Q', at: FLIP_S + 0.4, sfx: 'stamp', vol: 0.4},
];

export const AirBorneoFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: AirBorneoCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'AirBorneo'}},
  follow: {midLine: 'T', midAt: 3},
  kit: {style: 'stealth', seed: 152},
  floor: true,
  motion: 'grammar',
});
export const airborneoTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
