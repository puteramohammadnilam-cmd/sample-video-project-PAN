import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {COLD, ClipHussein, ColdOpen, PLATFORM_AT} from './Clips';
import {HOOK, Hook, KASUT, Kasut, ROUTE_LAND, Routes, SIAPA_AT, Siapa} from './Pattern';
import {CHAT, Chat, REALITY_AT} from './Chat';
import {HUKUM_AT, Hukuman, KIRAAN, Kiraan, RESP_AT, Respons} from './Kiraan';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const KeldaiCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/fnn_haneda_kasut_2026-10-12.jpg', credit: 'Rakaman: FNN Prime Online · Haneda, 12 Okt 2026', focusX: 960, scale: 0.8, top: 250}}
    kicker="Keldai dadah · direkrut di Telegram"
    pre="Diupah RM8,000."
    lines={['SEUMUR HIDUP?']}
  />
);
const COVER_S = 0.5;

// SFX reused from earlier films (public/keldai/sfxn, loudness-normalised ~-16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'terminal', vol: 0.35},
  {line: 'L01', at: COLD.head, sfx: 'impact', vol: 0.55},
  {line: 'L01', at: COLD.gram, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L01', at: COLD.kg, sfx: 'impact_short', vol: 0.6},
  {line: 'L01', at: COLD.total, sfx: 'data_tick', vol: 0.35},
  {line: 'L02', at: 0, sfx: 'tv_on', vol: 0.25},
  {line: 'L02', at: PLATFORM_AT, sfx: 'impact', vol: 0.2},
  {line: 'L03', at: HOOK.a, sfx: 'impact_short', vol: 0.85},
  {line: 'L03', at: HOOK.b, sfx: 'card_flip', vol: 0.45},
  {line: 'L03', at: HOOK.c, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L03', at: HOOK.prior, sfx: 'paper_slide', vol: 0.35},
  {line: 'L04', at: 0.2, sfx: 'holo', vol: 0.35},
  {line: 'L04', at: 1.2, sfx: 'passby', vol: 0.3},
  {line: 'L04', at: 2.8, sfx: 'flyby', vol: 0.35},
  {line: 'L04', at: 4.6, sfx: 'flyby', vol: 0.45},
  ...each('L04', ROUTE_LAND, 'seal', 0.65),
  {line: 'L05', at: KASUT.scanA[0], sfx: 'scan', vol: 0.45},
  {line: 'L05', at: KASUT.scanA[0] + 0.9, sfx: 'lock', vol: 0.4},
  {line: 'L05', at: KASUT.scanB[0], sfx: 'scan', vol: 0.45},
  {line: 'L05', at: KASUT.scanB[0] + 0.9, sfx: 'lock', vol: 0.4},
  {line: 'L05', at: KASUT.gap, sfx: 'stamp', vol: 0.5},
  {line: 'L05', at: KASUT.eq, sfx: 'impact_short', vol: 0.5},
  ...each('L06', SIAPA_AT, 'card_beep', 0.35),
  {line: 'L07', at: 0, sfx: 'vibrate', vol: 0.4},
  ...each('L07', CHAT.map((m) => m.at - 0.5), 'typing', 0.18),
  ...each('L07', CHAT.map((m) => m.at), 'notif', 0.45),
  {line: 'L07', at: CHAT[3].at + 0.05, sfx: 'impact', vol: 0.3},
  {line: 'L07', at: REALITY_AT, sfx: 'stamp_hard', vol: 0.8},
  {line: 'L08', at: KIRAAN.fill[0], sfx: 'counter', vol: 0.4},
  {line: 'L08', at: KIRAAN.sliver, sfx: 'marker', vol: 0.4},
  {line: 'L08', at: KIRAAN.lens, sfx: 'impact_short', vol: 0.55},
  {line: 'L08', at: KIRAAN.hy, sfx: 'data_tick', vol: 0.35},
  ...HUKUM_AT.map((at, i): Cue => ({line: 'L09', at: at + 0.4, sfx: i === 2 ? 'door_shut' : 'clang', vol: [0.45, 0.5, 0.75][i]})),
  ...each('L10', RESP_AT.map((x) => x + 0.1), 'card_flip', 0.35),
  {line: 'L11', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L11', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: COLD.gram, amp: 10, flash: true},
  {line: 'L03', at: HOOK.a, amp: 14, flash: true},
  {line: 'L03', at: HOOK.c, amp: 8},
  {line: 'L04', at: ROUTE_LAND[2], amp: 6},
  {line: 'L05', at: KASUT.gap, amp: 5},
  {line: 'L07', at: REALITY_AT, amp: 12, flash: true},
  {line: 'L08', at: KIRAAN.lens, amp: 6},
  {line: 'L09', at: HUKUM_AT[2] + 0.4, amp: 10, flash: true},
  {line: 'L11', at: 0, amp: 12, flash: true},
];

export const KeldaiFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, cliphussein: ClipHussein, hook: Hook, routes: Routes, kasut: Kasut, siapa: Siapa, chat: Chat, kiraan: Kiraan, hukuman: Hukuman, respons: Respons, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'L02', from: -0.1, to: 9.2}],
  audioDir: 'keldai',
  cover: {component: KeldaiCover, seconds: COVER_S, sfx: 'seal'},
});
export const keldaiTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
