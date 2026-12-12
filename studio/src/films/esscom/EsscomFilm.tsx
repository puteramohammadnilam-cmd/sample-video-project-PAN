import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CH, CLOSING, CROSS, DUR, HOOK, KNOWN, RECORD, SAID, SOURCES, UNPROVEN} from './data';
import {Backdrop} from './Backdrop';
import {EsscomCover} from './Cover';

// FOKUS "Saman RM190 juta ESSCOM" (18 Nov 2026), v3: the story in time order, chapters 1 to 6. Kit: stealth, seed 176. Every line style 'none': the backdrop draws all
// text, including the end card (lockup, follow pill, one source line). H hook (her claim + Tawau court photo), W/A/B/C the
// chapters C1 to C5 (story in time order), chapter 6 = the ink-line 3D courtroom take (Court3D), K belum diketahui, Q premise + the
// user-approved question, CR end card. Hero sound (stamp_hard, outside the kit) is played by the backdrop.
const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const L = (id: keyof typeof DUR, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
const beatText = (b: {headline: string; groups: {label: string; rows: string[]}[]}) => [b.headline, ...b.groups.flatMap((g) => [g.label, ...g.rows])].join(' ');

const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.headline} ${HOOK.sub}`),
  ...(['C1', 'C2', 'C3', 'C5'] as const).map((id) => L(id, `${CH[id].title} ${CH[id].date} ${CH[id].lines.join(' ')}`)),
  L('A', `${beatText(SAID)} ${UNPROVEN}`),
  L('B', beatText(CROSS)),
  L('C', beatText(RECORD)),
  L('K', `${KNOWN.kicker} ${KNOWN.rows.join(' ')}`),
  L('Q', `${CLOSING.premise} ${CLOSING.ask}`),
  L('CR', SOURCES),
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.05, sfx: 'whoosh', vol: 0.32},
  {line: 'H', at: 0.6, sfx: 'tick', vol: 0.22},
  ...(['C1', 'C2', 'C3', 'C5'] as const).flatMap((line): Cue[] => [
    {line, at: 0.05, sfx: 'whoosh', vol: 0.28},
    {line, at: 0.6, sfx: 'tick', vol: 0.22},
  ]),
  {line: 'C1', at: 1.6, sfx: 'ping', vol: 0.3},
  {line: 'C2', at: 1.2, sfx: 'tick', vol: 0.2},
  {line: 'C2', at: 2.2, sfx: 'tick', vol: 0.2},
  {line: 'C3', at: 6.5, sfx: 'stamp', vol: 0.38},
  {line: 'C5', at: 3.5, sfx: 'impact', vol: 0.36},
  {line: 'A', at: 0.1, sfx: 'whoosh', vol: 0.3},
  {line: 'A', at: 3.2, sfx: 'tick', vol: 0.22},
  {line: 'A', at: 10.6, sfx: 'whoosh', vol: 0.26},
  {line: 'B', at: 3.2, sfx: 'tick', vol: 0.22},
  {line: 'B', at: 8.6, sfx: 'whoosh', vol: 0.26},
  {line: 'C', at: 3.2, sfx: 'tick', vol: 0.22},
  {line: 'K', at: 0.1, sfx: 'whoosh', vol: 0.28},
  ...[0.25, 1.1, 2.3].map((at): Cue => ({line: 'K', at, sfx: 'tick', vol: 0.2})),
  {line: 'Q', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'Q', at: 1.6, sfx: 'impact', vol: 0.42},
  {line: 'CR', at: 0.6, sfx: 'ping', vol: 0.4},
];

export const EsscomFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: EsscomCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Mahkamah'}},
  follow: {midLine: 'C3', midAt: 9},
  kit: {style: 'stealth', seed: 176},
  floor: true,
  motion: 'grammar',
});
export const esscomTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
