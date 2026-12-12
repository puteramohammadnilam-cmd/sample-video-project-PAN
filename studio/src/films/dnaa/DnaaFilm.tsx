import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {Archive} from './Archive';
import {ANSWER, AGC_AT, Answer, ColdOpen, REDACT_AT, Redacted, STAMP_AT, Stamp, TALLY_AT, WITHHELD_AT} from './Registry';
import {DOORS, Doors, LAW_AT, Statute} from './Law';
import {CASE_AT, Cases, RECENT_AT, Reform, STEP_AT, VOTE_AT, YEAR_AT, Years} from './Record';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

/** Cover overlay: names blacked out over the Parliament tower, stamped DNAA. */
const Redaction: React.FC = () => (
  <>
    {[520, 400, 460].map((w, i) => (
      <div key={i} style={{position: 'absolute', left: 150, top: 560 + i * 62, width: w, height: 40, background: '#000', boxShadow: '0 0 0 2px rgba(242,241,236,0.15)', transform: 'rotate(-2deg)'}} />
    ))}
    <div style={{position: 'absolute', left: 770, top: 640}}>
      <Stamp k={1} text="DNAA" size={92} rotate={-12} />
    </div>
  </>
);
const DnaaCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/parlimen_tower_2023_ccbysa.jpg', credit: 'Foto: Wee Hong · Wikimedia Commons · CC BY-SA 4.0', focusX: 960, scale: 0.62, top: 120}}
    kicker="Parlimen · 8 Okt 2026"
    pre="19 kes, 12 ahli politik:"
    lines={['SIAPA MEREKA?']}
    overlay={<Redaction />}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/dnaa/sfxn (about -16 LUFS).
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'room', vol: 0.3},
  {line: 'L01', at: 0.15, sfx: 'drawer', vol: 0.5},
  ...each('L01', STAMP_AT, 'stamp', 0.26),
  {line: 'L01', at: TALLY_AT, sfx: 'impact', vol: 0.8},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 0.9},
  {line: 'L03', at: ANSWER.photo, sfx: 'shutter', vol: 0.35},
  {line: 'L03', at: ANSWER.head, sfx: 'paper_slide', vol: 0.45},
  {line: 'L03', at: ANSWER.data, sfx: 'typing', vol: 0.3},
  ...each('L04', REDACT_AT, 'redact', 0.28),
  {line: 'L04', at: WITHHELD_AT, sfx: 'stamp', vol: 0.75},
  {line: 'L04', at: AGC_AT, sfx: 'ping', vol: 0.3},
  {line: 'L05', at: DOORS.open[0], sfx: 'door_creak', vol: 0.6},
  {line: 'L05', at: DOORS.shut, sfx: 'door_shut', vol: 0.7},
  {line: 'L05', at: DOORS.lock, sfx: 'lock', vol: 0.6},
  {line: 'L05', at: DOORS.caption, sfx: 'tick2', vol: 0.4},
  {line: 'L06', at: 0, sfx: 'paper_slide', vol: 0.45},
  {line: 'L06', at: 2.4, sfx: 'paper_slide', vol: 0.4},
  ...each('L06', LAW_AT, 'marker', 0.35),
  ...each('L07', YEAR_AT, 'card_flip', 0.35),
  {line: 'L07', at: RECENT_AT, sfx: 'stamp', vol: 0.5},
  {line: 'L08', at: CASE_AT.a, sfx: 'shutter', vol: 0.35},
  {line: 'L08', at: 1.3, sfx: 'stamp', vol: 0.5},
  {line: 'L08', at: CASE_AT.nfa, sfx: 'gavel', vol: 0.55},
  {line: 'L08', at: CASE_AT.b, sfx: 'shutter', vol: 0.35},
  {line: 'L08', at: 5.4, sfx: 'stamp', vol: 0.5},
  ...each('L09', STEP_AT, 'tick2', 0.45),
  {line: 'L09', at: STEP_AT[2], sfx: 'lock', vol: 0.45},
  {line: 'L09', at: VOTE_AT, sfx: 'counter', vol: 0.4},
  {line: 'L10', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L10', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: TALLY_AT, amp: 10, flash: true},
  {line: 'L02', at: 0.55, amp: 14, flash: true},
  {line: 'L04', at: WITHHELD_AT, amp: 8},
  {line: 'L05', at: DOORS.shut, amp: 8},
  {line: 'L07', at: RECENT_AT, amp: 6},
  {line: 'L08', at: CASE_AT.nfa, amp: 8, flash: true},
  {line: 'L09', at: STEP_AT[2], amp: 6},
  {line: 'L10', at: 0, amp: 14, flash: true},
];

export const DnaaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, answer: Answer, redacted: Redacted, doors: Doors, statute: Statute, years: Years, cases: Cases, reform: Reform, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'L10', from: -0.1, to: 3.5}],
  audioDir: 'dnaa',
  backdrop: Archive,
  cover: {component: DnaaCover, seconds: COVER_S, sfx: 'stamp'},
});
export const dnaaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
