import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../../components/silent/SilentFilm';
import {ACCENT} from '../../../components/lab/hud';
import {KupasIntroPisa3} from '../pisa3intro';
import {NEXT} from '../pisa1/Detail';
import {AFTER, AfterReopen, BARS, BOARD, Board, Bully, CASE, COHORT, COVID, CaseFile, Cohort, CovidTimeline, EXPERT, Experts, Family, KpmLast, LAST, MISMATCH, Mindset, Mismatch, Next3, Phones, Positive, Shortage} from './Clues';
import script from './script.json';

// PAKSI KUPAS: PISA, part 3 of 4 ("Kenapa markah matematik jatuh?"). Facts: research/kupas_pisa_p3_facts.md.
// Message: the OECD names no cause; the clues (COVID timing, teacher option fit, family support, bullying, mindset) are
// tagged by evidence strength; phones are not supported by the data; experts point to content load; KPM admits weakness.
const SCRIPT = script as SilentScript;
const COVER_S = 0.5;
const Intro: React.FC<{id: string}> = () => <KupasIntroPisa3 />;

const Cover3: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 34%, #2A1D05 0%, ${C.bg} 70%)`}}>
    <Img src={staticFile('shared/assets/kupas_emblem_pendidikan.png')} style={{position: 'absolute', left: 190, top: 270, width: 700, height: 700, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 72, right: 72, top: 1000, fontFamily: MONO, fontSize: 30, letterSpacing: 6, color: C.ink, textAlign: 'center'}}>PAKSI KUPAS: PISA 2025</div>
    <div style={{position: 'absolute', left: 72, right: 72, top: 1070, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: C.ink}}>
      KENAPA MARKAH
      <br />
      <span style={{background: ACCENT, color: C.bg, padding: '0 18px'}}>KITA JATUH?</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center'}}>
      <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, letterSpacing: 4, color: C.bg, background: C.ink, padding: '6px 18px'}}>BAHAGIAN 3 DARI 4</span>
    </div>
  </AbsoluteFill>
);

const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));
const bars = (line: string, n: number): Cue[] => Array.from({length: n}, (_, i) => ({line, at: BARS.rows + i * BARS.step, sfx: 'chart', vol: 0.3}));
const CUES: Cue[] = [
  {line: 'L01', at: CASE.doc, sfx: 'paper_slide', vol: 0.45},
  {line: 'L01', at: CASE.scan[0], sfx: 'scan', vol: 0.45},
  {line: 'L01', at: CASE.stamp, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L02', at: BOARD.centre, sfx: 'impact_short', vol: 0.45},
  ...each('L02', BOARD.cards, 'card_flip', 0.3),
  {line: 'L03', at: COVID.axis, sfx: 'swoosh_up', vol: 0.3},
  ...each('L03', COVID.spans, 'alarm', 0.25),
  ...each('L04', COHORT.steps, 'tick', 0.35),
  {line: 'L05', at: AFTER.line[0], sfx: 'chart', vol: 0.35},
  {line: 'L05', at: AFTER.stamp, sfx: 'stamp', vol: 0.6},
  ...bars('L06', 1),
  {line: 'L06', at: 2.4, sfx: 'stamp', vol: 0.55},
  {line: 'L07', at: MISMATCH.card, sfx: 'card_flip', vol: 0.35},
  {line: 'L07', at: MISMATCH.arrow, sfx: 'whip', vol: 0.35},
  {line: 'L07', at: MISMATCH.kpm, sfx: 'paper_slide', vol: 0.35},
  {line: 'L07', at: MISMATCH.expert, sfx: 'tick', vol: 0.35},
  ...bars('L08', 2),
  ...bars('L09', 1),
  ...bars('L10', 1),
  ...bars('L11', 2),
  {line: 'L11', at: 2.4, sfx: 'stamp_hard', vol: 0.6},
  ...each('L12', EXPERT.cards, 'paper_slide', 0.35),
  ...bars('L13', 2),
  {line: 'L14', at: LAST.quote, sfx: 'paper_slide', vol: 0.4},
  ...each('L14', LAST.chips, 'tick', 0.35),
  {line: 'L15', at: NEXT.head, sfx: 'impact', vol: 0.55},
  ...each('L15', NEXT.rows, 'tick', 0.35),
  {line: 'L15', at: NEXT.pill, sfx: 'ping', vol: 0.45},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: CASE.stamp, amp: 10, flash: true},
  {line: 'L05', at: AFTER.stamp, amp: 6},
  {line: 'L11', at: 2.4, amp: 8},
  {line: 'L15', at: NEXT.head, amp: 6},
];

export const Pisa3Film = makeSilentFilm({
  script: SCRIPT,
  viz: {intro: Intro, case: CaseFile, board: Board, covid: CovidTimeline, cohort: Cohort, after: AfterReopen, shortage: Shortage, mismatch: Mismatch, family: Family, bully: Bully, mindset: Mindset, phones: Phones, experts: Experts, positive: Positive, kpm: KpmLast, next: Next3},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'kupas',
  cover: {component: Cover3, seconds: COVER_S, sfx: 'seal'},
  follow: {midLine: 'L08', midAt: 1},
  bare: ['L00', 'L15'],
  series: 'PAKSI KUPAS: PISA, BAHAGIAN 3 DARI 4',
});
export const pisa3Timeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
