import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../../components/silent/SilentFilm';
import {ACCENT} from '../../../components/lab/hud';
import {KupasIntroPisa4} from '../pisa4intro';
import {NEXT} from '../pisa1/Detail';
import {TOUR} from './Tour';
import {ADVICE, Advice, CURR, Curriculum, FORMULA, Formula, MPLAN, MathsPlan, Next4, Singapore, TARGET, Target, Thailand, Turkiye, Vietnam} from './Plan';
import script from './script.json';

// PAKSI KUPAS: PISA, part 4 of 4 ("Negara lain buat apa?"). Facts: research/kupas_pisa_p4_facts.md.
// Message: the OECD's formula (depth over breadth, teachers, parents, targeted help), what four systems did (not causes),
// Malaysia's 2030 target and plans, and the OECD's advice. Ends the series.
const SCRIPT = script as SilentScript;
const COVER_S = 0.5;
const Intro: React.FC<{id: string}> = () => <KupasIntroPisa4 />;

const Cover4: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 34%, #2A1D05 0%, ${C.bg} 70%)`}}>
    <Img src={staticFile('shared/assets/kupas_emblem_pendidikan.png')} style={{position: 'absolute', left: 190, top: 270, width: 700, height: 700, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 72, right: 72, top: 1000, fontFamily: MONO, fontSize: 30, letterSpacing: 6, color: C.ink, textAlign: 'center'}}>PAKSI KUPAS: PISA 2025</div>
    <div style={{position: 'absolute', left: 72, right: 72, top: 1070, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: C.ink}}>
      NEGARA LAIN
      <br />
      <span style={{background: ACCENT, color: C.bg, padding: '0 18px'}}>BUAT APA?</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center'}}>
      <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, letterSpacing: 4, color: C.bg, background: C.ink, padding: '6px 18px'}}>BAHAGIAN 4 DARI 4</span>
    </div>
  </AbsoluteFill>
);

const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));
const tour = (line: string, n: number): Cue[] => [
  {line, at: TOUR.fly[0] + 0.05, sfx: 'flyby', vol: 0.45},
  {line, at: TOUR.pin, sfx: 'ping', vol: 0.45},
  {line, at: TOUR.card, sfx: 'paper_slide', vol: 0.35},
  ...Array.from({length: n}, (_, i) => ({line, at: TOUR.rows + i * TOUR.step, sfx: 'tick', vol: 0.3})),
];
const CUES: Cue[] = [
  {line: 'L01', at: FORMULA.quote, sfx: 'paper_slide', vol: 0.4},
  ...each('L01', FORMULA.chips, 'impact_short', 0.35),
  ...tour('L02', 3),
  ...tour('L03', 2),
  ...tour('L04', 3),
  ...tour('L05', 2),
  {line: 'L06', at: TARGET.bar, sfx: 'swoosh_up', vol: 0.35},
  {line: 'L06', at: TARGET.goal, sfx: 'marker', vol: 0.35},
  {line: 'L06', at: TARGET.gap, sfx: 'impact', vol: 0.5},
  ...each('L07', CURR.rows, 'tick', 0.35),
  {line: 'L08', at: MPLAN.head, sfx: 'terminal', vol: 0.3},
  ...each('L08', MPLAN.rows, 'tick', 0.35),
  {line: 'L09', at: ADVICE.quote, sfx: 'paper_slide', vol: 0.4},
  ...each('L09', ADVICE.chips, 'tick', 0.35),
  {line: 'L10', at: NEXT.head, sfx: 'impact', vol: 0.55},
  ...each('L10', NEXT.rows, 'tick', 0.35),
  {line: 'L10', at: NEXT.pill, sfx: 'ping', vol: 0.45},
];

const IMPACTS: Impact[] = [
  {line: 'L02', at: TOUR.pin, amp: 5},
  {line: 'L06', at: TARGET.gap, amp: 6},
  {line: 'L10', at: NEXT.head, amp: 6},
];

export const Pisa4Film = makeSilentFilm({
  script: SCRIPT,
  viz: {intro: Intro, formula: Formula, thailand: Thailand, vietnam: Vietnam, singapore: Singapore, turkiye: Turkiye, target: Target, curriculum: Curriculum, mathsplan: MathsPlan, advice: Advice, next: Next4},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'kupas',
  cover: {component: Cover4, seconds: COVER_S, sfx: 'seal'},
  follow: {midLine: 'L06', midAt: 1},
  bare: ['L00', 'L10'],
  series: 'PAKSI KUPAS: PISA, BAHAGIAN 4 DARI 4',
});
export const pisa4Timeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
