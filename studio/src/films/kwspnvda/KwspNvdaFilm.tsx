import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CLOSING, COMPARE, CREDITS, DUR, HISTORY, HOOK, MARKET, MP, NEXT, PROBE, SCALE, VALUE} from './data';
import {Backdrop} from './Backdrop';
import {KwspNvdaCover} from './Cover';

// FOKUS "KWSP dan Nvidia" v3 (16 Nov 2026). Real SEC 13F row, KWSP's Nvidia since 2017, same-date fund comparison,
// an RM100 grid that zooms to sen, Nvidia vs chip peers 6 to 13 Nov, a value rail, the DOJ probes (Semafor 12 Nov).
// Kit: stealth, seed 156. Every line style 'none': the backdrop draws all text.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const LINES: SilentLine[] = [
  {id: 'H', dur: DUR.H, style: 'none', text: `${HOOK.headline} ${HOOK.usd} ${HOOK.rm}`, viz: 'none'},
  {id: 'D', dur: DUR.D, style: 'none', text: `${HISTORY.headline} ${HISTORY.line}`, viz: 'none'},
  {id: 'C', dur: DUR.C, style: 'none', text: `${COMPARE.headline} ${COMPARE.rows.map((r) => `${r.name} ${r.pct}%`).join(' ')}`, viz: 'none'},
  {id: 'S', dur: DUR.S, style: 'none', text: `${SCALE.headline} ${SCALE.nvda.label} ${SCALE.caveat}`, viz: 'none'},
  {id: 'X', dur: DUR.X, style: 'none', text: `${MARKET.headline} ${MARKET.event}`, viz: 'none'},
  {id: 'V', dur: DUR.V, style: 'none', text: `${VALUE.headline} ${VALUE.week}`, viz: 'none'},
  {id: 'U', dur: DUR.U, style: 'none', text: `${PROBE.headline} ${PROBE.rows.map((r) => `${r.who}. ${r.what}`).join(' ')} ${PROBE.note}`, viz: 'none'},
  {id: 'N', dur: DUR.N, style: 'none', text: NEXT.rows.map((r) => `${r.date}. ${r.text}`).join(' '), viz: 'none'},
  {id: 'M', dur: DUR.M, style: 'none', text: `${MP.headline} ${MP.quote.text} ${MP.calm}`, viz: 'none'},
  {id: 'Q', dur: DUR.Q, style: 'none', text: CLOSING.q, viz: 'none'},
  {id: 'CR', dur: DUR.CR, style: 'credits', text: CREDITS, viz: 'none'},
];
const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines: LINES};

const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.34},
  {line: 'H', at: 0.6, sfx: 'impact', vol: 0.5},
  {line: 'H', at: 2.6, sfx: 'tick', vol: 0.26},
  {line: 'D', at: 1.0, sfx: 'whoosh', vol: 0.3},
  {line: 'D', at: 4.4, sfx: 'stamp', vol: 0.34},
  {line: 'C', at: 1.0, sfx: 'tick', vol: 0.26},
  {line: 'C', at: 2.6, sfx: 'tick', vol: 0.24},
  {line: 'C', at: 4.2, sfx: 'tick', vol: 0.24},
  {line: 'S', at: 0.9, sfx: 'tick', vol: 0.24},
  {line: 'S', at: 4.2, sfx: 'whoosh', vol: 0.32},
  {line: 'S', at: 7.2, sfx: 'impact', vol: 0.44},
  {line: 'X', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'X', at: 2.8, sfx: 'impact', vol: 0.46},
  {line: 'X', at: 6.2, sfx: 'whoosh', vol: 0.26},
  {line: 'V', at: 0.7, sfx: 'tick', vol: 0.24},
  {line: 'V', at: 2.8, sfx: 'whoosh', vol: 0.3},
  {line: 'V', at: 5.6, sfx: 'whoosh', vol: 0.3},
  {line: 'V', at: 7.8, sfx: 'stamp', vol: 0.36},
  {line: 'U', at: 0.9, sfx: 'tick', vol: 0.24},
  {line: 'U', at: 4.5, sfx: 'tick', vol: 0.24},
  {line: 'U', at: 9.3, sfx: 'tick', vol: 0.24},
  {line: 'U', at: 11.4, sfx: 'stamp', vol: 0.34},
  {line: 'N', at: 0.9, sfx: 'stamp', vol: 0.34},
  {line: 'N', at: 4.7, sfx: 'stamp', vol: 0.34},
  {line: 'M', at: 0.6, sfx: 'whoosh', vol: 0.28},
  {line: 'M', at: 1.6, sfx: 'tick', vol: 0.24},
  {line: 'M', at: 10.0, sfx: 'stamp', vol: 0.34},
  {line: 'Q', at: 0.2, sfx: 'whoosh', vol: 0.34},
  {line: 'Q', at: 1.9, sfx: 'impact', vol: 0.46},
];

export const KwspNvdaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: KwspNvdaCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Kewangan'}},
  follow: {midLine: 'X', midAt: 9},
  kit: {style: 'stealth', seed: 156},
  floor: true,
  motion: 'grammar',
});
export const kwspNvdaTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
