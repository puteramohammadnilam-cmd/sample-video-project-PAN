import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../../components/silent/SilentFilm';
import {ACCENT} from '../../../components/lab/hud';
import {KupasIntroPisa} from '../pisa';
import {BELOW, Below, SAMPLE, Sample, SCORES, Scores, TREND, Trend, TrendZoom} from './Data';
import {ASEAN, Asean} from './Asean';
import {DEBATE, Debate, PLAN, PPPM, Plan, Pppm, SPM, Spm} from './Debate';
import {AGE, Age, CLOCK, Clock, DOC, OecdDoc, SUBJ, Subjects, WORLD_BEAT, World} from './Explain';
import {ALLA, COMPARE, Compare, HEADLINES, Headlines, NEXT, Next, StraightA, TOP, Top} from './Detail';
import script from './script.json';

// PAKSI KUPAS: PISA, part 1 ("SPM cemerlang, PISA jatuh"). Reply to a viewer comment (Beruang biru, 14 Okt 2026).
// Message: PISA 2025 maths is Malaysia's lowest ever while SPM posts its best GPN in 5 years; KPM defends SPM grading,
// admits the PPPM PISA target is unmet and lists new maths measures. Facts: research/kupas_pisa_p1_facts.md.
const SCRIPT = script as SilentScript;
const COVER_S = 0.5;

const Intro: React.FC<{id: string}> = () => <KupasIntroPisa />;

const KupasCover: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 34%, #2A1D05 0%, ${C.bg} 70%)`}}>
    <Img src={staticFile('shared/assets/kupas_emblem_pendidikan.png')} style={{position: 'absolute', left: 190, top: 270, width: 700, height: 700, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 72, right: 72, top: 1000, fontFamily: MONO, fontSize: 30, letterSpacing: 6, color: C.ink, textAlign: 'center'}}>PAKSI KUPAS: PISA 2025</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center'}}>
      <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, letterSpacing: 4, color: C.bg, background: C.ink, padding: '6px 18px'}}>BAHAGIAN 1 DARI 4</span>
    </div>
    <div style={{position: 'absolute', left: 72, right: 72, top: 1070, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: C.ink}}>
      SPM CEMERLANG,
      <br />
      <span style={{background: ACCENT, color: C.bg, padding: '0 18px'}}>PISA JATUH?</span>
    </div>
  </AbsoluteFill>
);

const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));
const CUES: Cue[] = [
  {line: 'L01', at: 0.1, sfx: 'sonar', vol: 0.35},
  {line: 'L01', at: WORLD_BEAT.count, sfx: 'counter', vol: 0.35},
  {line: 'L02', at: AGE.fig, sfx: 'holo', vol: 0.35},
  ...each('L02', AGE.rows, 'tick', 0.3),
  ...each('L03', SUBJ.cards, 'card_beep', 0.3),
  ...each('L03', SUBJ.flip, 'card_flip', 0.35),
  {line: 'L04', at: CLOCK.run[0], sfx: 'clock', vol: 0.4},
  ...each('L04', [0, 0.3, 0.6].map((x) => CLOCK.cal + x), 'stamp', 0.3),
  {line: 'L05', at: SAMPLE.fill[0], sfx: 'scan', vol: 0.45},
  {line: 'L05', at: SAMPLE.lit[0], sfx: 'cascade', vol: 0.4},
  {line: 'L06', at: DOC.card, sfx: 'paper_slide', vol: 0.45},
  {line: 'L06', at: DOC.mark[0], sfx: 'marker', vol: 0.45},
  ...each('L07', [0, 0.15, 0.3].map((x) => SCORES.bars + x), 'swoosh_up', 0.3),
  ...each('L07', [0, 0.15, 0.3].map((x) => SCORES.gap + x), 'tick', 0.35),
  {line: 'L08', at: TREND.draw[0], sfx: 'chart', vol: 0.4},
  {line: 'L08', at: TREND.low + 0.4, sfx: 'stamp_hard', vol: 0.6},
  {line: 'L09', at: 0.05, sfx: 'whip', vol: 0.4},
  {line: 'L09', at: 0.9, sfx: 'impact', vol: 0.6},
  {line: 'L10', at: BELOW.fill[0], sfx: 'tally', vol: 0.4},
  {line: 'L10', at: BELOW.oecd, sfx: 'chart', vol: 0.35},
  {line: 'L11', at: TOP.fill[0], sfx: 'data_tick', vol: 0.35},
  {line: 'L11', at: TOP.fill[1], sfx: 'impact_short', vol: 0.5},
  {line: 'L12', at: 0.1, sfx: 'sonar', vol: 0.35},
  ...each('L12', [0.4, 1.4, 2.3, 3.1], 'chart', 0.3),
  {line: 'L12', at: ASEAN.stamp, sfx: 'stamp_hard', vol: 0.6},
  {line: 'L13', at: SPM.slip, sfx: 'paper_slide', vol: 0.5},
  {line: 'L13', at: SPM.stamp, sfx: 'stamp', vol: 0.65},
  {line: 'L14', at: ALLA.rain, sfx: 'cascade', vol: 0.4},
  {line: 'L14', at: ALLA.count[0], sfx: 'counter', vol: 0.35},
  ...each('L15', HEADLINES.cards, 'paper_slide', 0.4),
  {line: 'L16', at: DEBATE.card, sfx: 'whip', vol: 0.35},
  {line: 'L16', at: DEBATE.chip, sfx: 'ping', vol: 0.35},
  {line: 'L17', at: DEBATE.card, sfx: 'whip', vol: 0.35},
  {line: 'L17', at: DEBATE.chip, sfx: 'ping', vol: 0.35},
  {line: 'L18', at: COMPARE.head, sfx: 'impact_short', vol: 0.45},
  ...each('L18', COMPARE.rows, 'tick', 0.35),
  {line: 'L19', at: PPPM.doc, sfx: 'file_drop', vol: 0.4},
  {line: 'L19', at: PPPM.track, sfx: 'data_tick', vol: 0.35},
  {line: 'L19', at: PPPM.stamp, sfx: 'stamp_hard', vol: 0.7},
  {line: 'L20', at: PLAN.head, sfx: 'terminal', vol: 0.35},
  ...each('L20', PLAN.rows, 'typing', 0.3),
  {line: 'L21', at: NEXT.head, sfx: 'impact', vol: 0.55},
  ...each('L21', NEXT.rows, 'tick', 0.35),
  {line: 'L21', at: NEXT.pill, sfx: 'ping', vol: 0.45},
];

const IMPACTS: Impact[] = [
  {line: 'L08', at: TREND.low + 0.4, amp: 10, flash: true},
  {line: 'L09', at: 0.9, amp: 8},
  {line: 'L12', at: ASEAN.stamp, amp: 8},
  {line: 'L13', at: SPM.stamp, amp: 8},
  {line: 'L19', at: PPPM.stamp, amp: 12, flash: true},
  {line: 'L21', at: NEXT.head, amp: 6},
];

export const Pisa1Film = makeSilentFilm({
  script: SCRIPT,
  viz: {intro: Intro, world: World, age: Age, subjects: Subjects, clock: Clock, sample: Sample, doc: OecdDoc, scores: Scores, trend: Trend, trendzoom: TrendZoom, below: Below, top: Top, asean: Asean, spm: Spm, alla: StraightA, headlines: Headlines, debate: Debate, compare: Compare, pppm: Pppm, plan: Plan, next: Next},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'kupas',
  cover: {component: KupasCover, seconds: COVER_S, sfx: 'seal'},
  follow: {midLine: 'L12', midAt: 2},
  bare: ['L00', 'L21'],
  series: 'PAKSI KUPAS: PISA, BAHAGIAN 1 DARI 4',
});
export const pisa1Timeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
