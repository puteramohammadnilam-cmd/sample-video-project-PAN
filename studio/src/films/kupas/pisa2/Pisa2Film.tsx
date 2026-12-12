import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../../components/silent/SilentFilm';
import {ACCENT} from '../../../components/lab/hud';
import {KupasIntroPisa2} from '../pisa2intro';
import {RUBRIC_T, Rubric} from './Quiz';
import {ItemIntro, KPM, KpmRead, L2EX, LADDER_IN, LADDER_MY, Level2Examples, LadderBuild, LadderMy, LadderQ2, Next2, QUIZ1, QUIZ2, Quiz1, Quiz2, REVEAL1, REVEAL2, Reveal1, Reveal2} from './Beats';
import {NEXT} from '../pisa1/Detail';
import script from './script.json';

// PAKSI KUPAS: PISA, part 2 of 4 ("Cuba jawab soalan PISA sebenar"). Facts: research/kupas_pisa_p2_facts.md.
// Message: PISA tests thinking, not recall. Try 2 real OECD questions (Level 2 and Level 5); only 35% of our students reach
// Level 2 and 0.6% reach Level 5. Question text stays in English (OECD terms: commercial translation needs permission).
const SCRIPT = script as SilentScript;
const COVER_S = 0.5;
const Intro: React.FC<{id: string}> = () => <KupasIntroPisa2 />;

const Cover2: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 34%, #2A1D05 0%, ${C.bg} 70%)`}}>
    <Img src={staticFile('shared/assets/kupas_emblem_pendidikan.png')} style={{position: 'absolute', left: 190, top: 270, width: 700, height: 700, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 72, right: 72, top: 1000, fontFamily: MONO, fontSize: 30, letterSpacing: 6, color: C.ink, textAlign: 'center'}}>PAKSI KUPAS: PISA 2025</div>
    <div style={{position: 'absolute', left: 72, right: 72, top: 1070, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: C.ink}}>
      BOLEH JAWAB
      <br />
      <span style={{background: ACCENT, color: C.bg, padding: '0 18px'}}>SOALAN PISA?</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center'}}>
      <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, letterSpacing: 4, color: C.bg, background: C.ink, padding: '6px 18px'}}>BAHAGIAN 2 DARI 4</span>
    </div>
  </AbsoluteFill>
);

const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));
const ticks = (line: string, from: number, to: number): Cue[] => Array.from({length: Math.round(to - from)}, (_, i) => ({line, at: from + i, sfx: i >= to - from - 3 ? 'tick2' : 'tick', vol: i >= to - from - 3 ? 0.5 : 0.3}));

const CUES: Cue[] = [
  ...each('L01', [0.1, 0.22, 0.34, 0.46, 0.58], 'data_tick', 0.25),
  {line: 'L01', at: LADDER_IN.base, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: L2EX.a, sfx: 'card_flip', vol: 0.35},
  {line: 'L02', at: L2EX.b, sfx: 'card_flip', vol: 0.35},
  {line: 'L03', at: LADDER_MY.my, sfx: 'impact_short', vol: 0.5},
  {line: 'L03', at: LADDER_MY.oecd, sfx: 'tick', vol: 0.35},
  {line: 'L03', at: LADDER_MY.sg, sfx: 'tick', vol: 0.35},
  {line: 'L04', at: 0.3, sfx: 'cascade', vol: 0.35},
  {line: 'L05', at: 0.1, sfx: 'paper_slide', vol: 0.4},
  ...ticks('L05', QUIZ1.count[0], QUIZ1.count[1]),
  {line: 'L05', at: QUIZ1.count[1], sfx: 'alarm', vol: 0.35},
  {line: 'L06', at: 0.3, sfx: 'ping', vol: 0.5},
  ...each('L06', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => REVEAL1.count[0] + i * 0.11), 'data_tick', 0.22),
  {line: 'L06', at: REVEAL1.frac, sfx: 'impact', vol: 0.55},
  {line: 'L06', at: REVEAL1.badge, sfx: 'tick', vol: 0.4},
  {line: 'L07', at: 0.1, sfx: 'paper_slide', vol: 0.4},
  ...ticks('L07', QUIZ2.count[0], QUIZ2.count[1]),
  {line: 'L07', at: QUIZ2.count[1], sfx: 'alarm', vol: 0.35},
  ...each('L08', [0.2, 0.42, 0.64, 0.86, 1.08], 'tick', 0.3),
  {line: 'L08', at: REVEAL2.stamp, sfx: 'stamp_hard', vol: 0.6},
  ...each('L09', RUBRIC_T.rows.map((x) => x + 0.4), 'stamp', 0.45),
  {line: 'L10', at: 0.3, sfx: 'impact', vol: 0.55},
  {line: 'L11', at: KPM.card, sfx: 'paper_slide', vol: 0.4},
  ...each('L11', KPM.chips, 'tick', 0.35),
  {line: 'L12', at: NEXT.head, sfx: 'impact', vol: 0.55},
  ...each('L12', NEXT.rows, 'tick', 0.35),
  {line: 'L12', at: NEXT.pill, sfx: 'ping', vol: 0.45},
];

const IMPACTS: Impact[] = [
  {line: 'L03', at: LADDER_MY.my, amp: 6},
  {line: 'L06', at: REVEAL1.frac, amp: 8, flash: true},
  {line: 'L08', at: REVEAL2.stamp, amp: 8},
  {line: 'L09', at: RUBRIC_T.rows[0] + 0.4, amp: 6},
  {line: 'L10', at: 0.3, amp: 8},
];

export const Pisa2Film = makeSilentFilm({
  script: SCRIPT,
  viz: {intro: Intro, ladder: LadderBuild, l2ex: Level2Examples, ladderMy: LadderMy, item: ItemIntro, quiz1: Quiz1, reveal1: Reveal1, quiz2: Quiz2, reveal2: Reveal2, rubric: Rubric, ladderQ2: LadderQ2, kpm: KpmRead, next: Next2},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'kupas',
  cover: {component: Cover2, seconds: COVER_S, sfx: 'seal'},
  follow: {midLine: 'L06', midAt: 1},
  bare: ['L00', 'L12'],
  series: 'PAKSI KUPAS: PISA, BAHAGIAN 2 DARI 4',
});
export const pisa2Timeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
