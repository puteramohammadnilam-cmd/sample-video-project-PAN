import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {AZNAN, BASICS, CARD, CLOSING, CREDITS, DUR, EXAMPLE, HOOK, MONEY, WAIVE} from './data';
import {Backdrop} from './Backdrop';
import {MediasasCover} from './Cover';

// FOKUS "MediAsas" (16 Nov 2026). Hook price, four first things to know inside 25 s, Hero A (the card with an age toggle),
// Hero B (ink-line 3D: panel vs non-panel entrance with BNM's RM6,000 example), the waivers, Aznan (premiums can still rise,
// pre-existing conditions), and one closing beat (premise, question, a short HUJUNG 2026 -> 2027 rail).
// Kit: stealth, seed 160. Every line style 'none': the backdrop draws all text.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const rows = (r: {head: string; body: string}[]): string => r.map((x) => `${x.head}. ${x.body}`).join(' ');

const LINES: SilentLine[] = [
  {id: 'H', dur: DUR.H, style: 'none', text: `${HOOK.headline} RM${HOOK.lo} hingga RM${HOOK.hi}. ${HOOK.kicker}`, viz: 'none'},
  {id: 'A', dur: DUR.A, style: 'none', text: `${BASICS.headline} ${rows(BASICS.rows)}`, viz: 'none'},
  {id: 'K', dur: DUR.K, style: 'none', text: `${MONEY.headline} ${rows(MONEY.rows)}`, viz: 'none'},
  {id: 'C', dur: DUR.C, style: 'none', text: `${CARD.headline} ${CARD.rows.map((r) => r.label).join('. ')}`, viz: 'none'},
  {id: 'P1', dur: DUR.P1, style: 'none', text: `${EXAMPLE.panel.headline} ${EXAMPLE.panel.pay}`, viz: 'none'},
  {id: 'P2', dur: DUR.P2, style: 'none', text: `${EXAMPLE.other.headline} ${EXAMPLE.other.pay} ${EXAMPLE.other.cap} ${EXAMPLE.other.panelList}`, viz: 'none'},
  {id: 'W', dur: DUR.W, style: 'none', text: `${WAIVE.kicker}. ${WAIVE.headline} ${WAIVE.rows.join('. ')}`, viz: 'none'},
  {id: 'R', dur: DUR.R, style: 'none', text: `${AZNAN.headline} ${rows(AZNAN.rows)}`, viz: 'none'},
  {id: 'Q', dur: DUR.Q, style: 'none', text: `${CLOSING.premise} ${CLOSING.q}`, viz: 'none'},
  {id: 'CR', dur: DUR.CR, style: 'credits', text: CREDITS, viz: 'none'},
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 0.6, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'A', at: 0.2, sfx: 'whoosh', vol: 0.24},
  {line: 'A', at: 0.6, sfx: 'tick', vol: 0.26},
  {line: 'A', at: 2.1, sfx: 'whoosh', vol: 0.24},
  {line: 'A', at: 4.2, sfx: 'tick', vol: 0.24},
  {line: 'K', at: 0.6, sfx: 'tick', vol: 0.26},
  {line: 'K', at: 4.0, sfx: 'tick', vol: 0.24},
  {line: 'K', at: 6.1, sfx: 'whoosh', vol: 0.24},
  {line: 'C', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'C', at: 1.5, sfx: 'whoosh', vol: 0.28},
  {line: 'C', at: 2.7, sfx: 'tick', vol: 0.22},
  {line: 'C', at: 3.7, sfx: 'tick', vol: 0.22},
  {line: 'C', at: 4.7, sfx: 'tick', vol: 0.22},
  {line: 'C', at: 6.6, sfx: 'stamp', vol: 0.34},
  {line: 'P1', at: 0.4, sfx: 'whoosh', vol: 0.3},
  {line: 'P1', at: 5.4, sfx: 'stamp', vol: 0.34},
  {line: 'P2', at: 0.6, sfx: 'whoosh', vol: 0.3},
  {line: 'P2', at: 5.4, sfx: 'stamp', vol: 0.36},
  {line: 'P2', at: 6.6, sfx: 'tick', vol: 0.24},
  {line: 'P2', at: 11.4, sfx: 'tick', vol: 0.24},
  {line: 'W', at: 1.2, sfx: 'tick', vol: 0.26},
  {line: 'W', at: 2.2, sfx: 'tick', vol: 0.26},
  {line: 'W', at: 3.2, sfx: 'tick', vol: 0.26},
  {line: 'R', at: 0.5, sfx: 'whoosh', vol: 0.28},
  {line: 'R', at: 1.4, sfx: 'tick', vol: 0.24},
  {line: 'R', at: 6.4, sfx: 'tick', vol: 0.24},
  {line: 'Q', at: 0.3, sfx: 'whoosh', vol: 0.3},
  {line: 'Q', at: 4.4, sfx: 'impact', vol: 0.46},
];

export const MediasasFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: MediasasCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Kesihatan'}},
  follow: {midLine: 'W', midAt: 2},
  kit: {style: 'stealth', seed: 160},
  floor: true,
  motion: 'grammar',
  // v2: Q1 and Q merged into one closing beat (review), so the engine rail (one node per line) is gone; the closing beat draws
  // its own two-node rail (HUJUNG 2026 -> 2027) and slides it once.
});
export const mediasasTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
