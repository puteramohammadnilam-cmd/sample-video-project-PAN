import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {ACTS, CLOSING, CREDITS, CREDITS_HOLD, HOOK, HOOK_HOLD, PENDING, STRUCTURE} from './data';
import {Backdrop} from './Backdrop';
import {TakhtaCover} from './Cover';

// FOKUS "Takhta Negeri Sembilan" (Nov 2026): official acts only. Engine + PLACEHOLDER content in data.ts.
// Kit: stealth, seed 155. One line per beat; the backdrop draws everything (every line style 'none').

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const LINES: SilentLine[] = [
  {id: 'H', dur: HOOK_HOLD, style: 'none', text: `${HOOK.line1} ${HOOK.line2} ${HOOK.sub}`, viz: 'none'},
  {id: 'S', dur: STRUCTURE.hold, style: 'none', text: STRUCTURE.line, viz: 'none'},
  ...ACTS.map((a): SilentLine => ({id: a.id, dur: a.hold, style: 'none', text: `${a.date} ${a.head} ${a.act} ${a.quote ?? ''}`, viz: 'none'})),
  {id: 'P', dur: PENDING.hold, style: 'none', text: PENDING.rows.map((r) => `${r.date} ${r.text} ${r.state}`).join(' '), viz: 'none'},
  {id: 'Q', dur: CLOSING.hold, style: 'none', text: CLOSING.line, viz: 'none'},
  {id: 'CR', dur: CREDITS_HOLD, style: 'credits', text: CREDITS, viz: 'none'},
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.1, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 1.0, sfx: 'stamp', vol: 0.4},
  {line: 'S', at: 0, sfx: 'whoosh', vol: 0.3},
  ...ACTS.flatMap((a): Cue[] => [
    {line: a.id, at: 0, sfx: 'whoosh', vol: 0.34},
    {line: a.id, at: 0.95, sfx: 'tick', vol: 0.24},
    ...(a.stamp ? [{line: a.id, at: 1.6, sfx: 'stamp', vol: 0.42}] : []),
  ]),
  {line: 'P', at: 0, sfx: 'whoosh', vol: 0.34},
  ...PENDING.rows.map((_, i): Cue => ({line: 'P', at: 1.25 + i * 0.7, sfx: 'tick', vol: 0.22})),
  {line: 'Q', at: 0.2, sfx: 'impact', vol: 0.5},
];

export const TakhtaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: TakhtaCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Negeri Sembilan'}},
  follow: {midLine: 'A3', midAt: 3},
  kit: {style: 'stealth', seed: 155},
  floor: true,
  motion: 'grammar',
});
export const takhtaTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
