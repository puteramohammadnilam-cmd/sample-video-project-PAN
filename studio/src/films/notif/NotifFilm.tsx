import React from 'react';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {CLOSING, CREDITS, HOOK, STORIES} from './data';
import {NotifCover as Cover} from './Cover';
import {EXPAND_AT, STAMP_AT, ARR_AT} from './Cards';
import {LockScreen} from './LockScreen';

// FOKUS POLITIK "24 jam dalam notifikasi" (15 Nov 2026). One lock screen, every story a notification that drops in,
// expands, is read and collapses into the stack. Line lengths come from data (each story's `hold`).

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;
const HOOK_S = 5.0;
const RECAP_S = 5.6;
const QUESTION_S = 5.0;

const SUMMARY = STORIES.map((s) => `${s.title}. ${s.preview}`);

const lines: SilentLine[] = [
  {id: 'H', dur: HOOK_S, style: 'none', text: `${HOOK.kicker} ${HOOK.line1} ${HOOK.line2} ${HOOK.sub}`, viz: 'none'},
  ...STORIES.map((s, i): SilentLine => ({id: s.id, dur: s.hold, style: 'none', text: SUMMARY[i], viz: 'none'})),
  {id: 'R', dur: RECAP_S, style: 'none', text: 'Ringkasan 24 jam', viz: 'none'},
  {id: 'Q', dur: QUESTION_S, style: 'none', text: CLOSING.q, viz: 'none'},
  {id: 'CR', dur: 8.0, style: 'credits', text: CREDITS, viz: 'none'},
];

const SCRIPT: SilentScript = {chapters: [], disclosure: '', lines};

const perStory: Cue[] = STORIES.flatMap((s) => [
  {line: s.id, at: 0.05, sfx: 'tick', vol: 0.2},
  {line: s.id, at: ARR_AT, sfx: 'ping', vol: 0.34},
  {line: s.id, at: EXPAND_AT, sfx: 'whoosh', vol: 0.22},
  {line: s.id, at: STAMP_AT, sfx: 'stamp', vol: 0.4},
]);
const CUES: Cue[] = [
  {line: 'H', at: 0.1, sfx: 'impact', vol: 0.5},
  ...perStory,
  {line: 'R', at: 0.2, sfx: 'whoosh', vol: 0.3},
  ...STORIES.map((_, i): Cue => ({line: 'R', at: 0.7 + i * 0.22, sfx: 'tick', vol: 0.2})),
  {line: 'R', at: 0.6 + STORIES.length * 0.22 + 0.2, sfx: 'stamp', vol: 0.42},
  {line: 'Q', at: 0, sfx: 'impact', vol: 0.5},
];

export const NotifFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: LockScreen,
  cover: {component: Cover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Politik'}},
  follow: {midLine: STORIES[Math.min(3, STORIES.length - 1)].id, midAt: 4},
  kit: {style: 'tactical', seed: 151},
  floor: true,
  motion: 'grammar',
});
export const notifTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
