import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {CAUSE, Cause, GAUGE1, GAUGE2, Gauge, Gauge2} from './Gauge';
import {BILL, Bill, EXEMPT_AT, Exempt, HOMES, Homes, MONTHS_AT, Months, SAVE, Saving, TIPS_AT, Tips} from './Panels';
import script from './script.json';

// Facts: research/bil_elektrik_facts.md (checked 14 Okt 2026). TNB statement 2 Okt; PM's announcement 17 Sep.
const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

const BilCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/tnb_meter_pd.jpg', credit: 'Foto: Hezery99, Wikimedia Commons (domain awam)', focusX: 1125, scale: 1.3, top: -390}}
    kicker="Bil elektrik Oktober"
    pre="Guna 601 hingga 800 kWj?"
    lines={['ADA KREDIT']}
  />
);
const COVER_S = 0.5;

const CUES: Cue[] = [
  {line: 'L01', at: 0.1, sfx: 'boot', vol: 0.35},
  {line: 'L01', at: GAUGE1.swing, sfx: 'servo', vol: 0.45},
  {line: 'L01', at: GAUGE1.stamp, sfx: 'stamp_hard', vol: 0.75},
  {line: 'L02', at: GAUGE2.low, sfx: 'servo', vol: 0.4},
  {line: 'L02', at: GAUGE2.low + 0.5, sfx: 'stamp', vol: 0.5},
  {line: 'L02', at: GAUGE2.high, sfx: 'servo', vol: 0.4},
  {line: 'L02', at: GAUGE2.high + 0.5, sfx: 'stamp', vol: 0.55},
  {line: 'L03', at: BILL.print[0], sfx: 'printer', vol: 0.5},
  {line: 'L03', at: BILL.hl1, sfx: 'marker', vol: 0.6},
  {line: 'L03', at: BILL.hl2, sfx: 'marker', vol: 0.55},
  {line: 'L04', at: CAUSE.move, sfx: 'roll', vol: 0.4},
  {line: 'L04', at: CAUSE.move + 1.3, sfx: 'impact_short', vol: 0.6},
  ...each('L04', [CAUSE.icons, CAUSE.icons + 0.35], 'ping', 0.35),
  ...each('L05', EXEMPT_AT, 'marker', 0.55),
  ...each('L05', EXEMPT_AT.map((x) => x + 0.3), 'stamp', 0.5),
  {line: 'L06', at: HOMES.base[0], sfx: 'cascade', vol: 0.4},
  {line: 'L06', at: HOMES.fresh, sfx: 'tally', vol: 0.5},
  {line: 'L07', at: SAVE.shrink[0], sfx: 'swoosh_up', vol: 0.35},
  {line: 'L07', at: SAVE.count[0], sfx: 'counter', vol: 0.45},
  {line: 'L07', at: SAVE.count[1], sfx: 'coin_drop', vol: 0.7},
  ...each('L07', [SAVE.payers, SAVE.payers + 0.3], 'card_flip', 0.35),
  ...each('L08', MONTHS_AT.slice(0, 4), 'tick', 0.4),
  {line: 'L08', at: MONTHS_AT[4], sfx: 'glitch', vol: 0.35},
  ...each('L09', TIPS_AT, 'ping', 0.35),
  {line: 'L10', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L10', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: GAUGE1.stamp, amp: 14, flash: true},
  {line: 'L02', at: GAUGE2.high + 0.5, amp: 6},
  {line: 'L04', at: CAUSE.move + 1.3, amp: 8},
  {line: 'L06', at: HOMES.fresh, amp: 6},
  {line: 'L07', at: SAVE.count[1], amp: 10, flash: true},
  {line: 'L10', at: 0, amp: 12, flash: true},
];

export const BilFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {gauge: Gauge, gauge2: Gauge2, bill: Bill, cause: Cause, exempt: Exempt, homes: Homes, saving: Saving, months: Months, tips: Tips, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: BilCover, seconds: COVER_S, sfx: 'seal'},
});
export const bilTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
