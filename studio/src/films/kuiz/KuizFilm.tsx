import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Chamber} from './Chamber';
import {BASE_CAM, QuizStage} from './Quiz';
import {CLOSING, CREDITS, HOOK, NEXT, ROUNDS, ROUND_T, SEATS, TALLY, revealAt, roundDur} from './data';

// FOKUS PRN MELAKA (15 Nov 2026). New delivery for PAKSI: five facts, each proved on a 3D chamber of the 28 seats
// (seats light, turn over, ring the two-thirds line). Hero device: projected SVG chamber (no WebGL), so it renders fast and
// stays sharp on a phone. Claims: research/fokus_melaka_result_facts.md. Kit: tactical 153.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const SCRIPT: SilentScript = {
  chapters: [],
  disclosure: '',
  lines: [
    {id: 'H', dur: 4.8, style: 'none', text: `${HOOK.top} BN ${TALLY.BN}, PH ${TALLY.PH}, PN ${TALLY.PN}. ${HOOK.sub}`, viz: 'none'},
    ...ROUNDS.map((r): SilentLine => ({id: r.id, dur: roundDur(r), style: 'none', text: `${r.head} ${r.detail}`, viz: 'none'})),
    {id: 'N1', dur: 8.6, style: 'none', text: `${NEXT.lead} ${NEXT.puad.quote} ${NEXT.saarani.quote}`, viz: 'none'},
    {id: 'N2', dur: 7.4, style: 'none', text: `${NEXT.term.lead} ${NEXT.term.math}`, viz: 'none'},
    {id: 'CQ', dur: 5.2, style: 'none', text: `${CLOSING.pre} ${CLOSING.q}`, viz: 'none'},
    {id: 'CR', dur: 8.0, style: 'credits', text: CREDITS, viz: 'none'},
  ],
};

const rev = revealAt();
const perRound: Cue[] = ROUNDS.flatMap((r) => [
  {line: r.id, at: 0, sfx: 'whoosh', vol: 0.26},
  {line: r.id, at: rev, sfx: 'impact', vol: 0.5},
  {line: r.id, at: rev + ROUND_T.card, sfx: 'pin', vol: 0.22},
  ...(r.focus.flip ? [0.25, 0.45, 0.65].map((d) => ({line: r.id, at: rev + d, sfx: 'flap', vol: 0.3})) : []),
]);
const CUES: Cue[] = [
  ...[0.15, 0.33, 0.51].map((at) => ({line: 'H', at, sfx: 'stamp', vol: 0.38})),
  ...perRound,
  {line: 'N1', at: 0, sfx: 'whoosh', vol: 0.3},
  {line: 'N1', at: 1.5, sfx: 'stamp', vol: 0.42},
  {line: 'N2', at: 0, sfx: 'whoosh', vol: 0.3},
  {line: 'N2', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'N2', at: 0.8, sfx: 'tick', vol: 0.24},
  {line: 'CQ', at: 0.5, sfx: 'impact', vol: 0.5},
];

/** Cover: the chamber, the official tally and the promise of the quiz, inside the 3:4 grid crop. */
const KuizCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Chamber id="cv" seats={(['PH', 'BN', 'PN'] as const).flatMap((b) => SEATS.filter((s) => s.win === b)).map((s) => ({pat: s.win}))} cam={{...BASE_CAM, yaw: -0.08, cy: 1260}} />
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${C.bg} 0%, rgba(5,5,5,0.2) 30%, rgba(5,5,5,0) 60%)`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 440, width: W - 144}}>
      <div style={{display: 'inline-block', background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2, padding: '5px 14px'}}>FOKUS · PRN MELAKA</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -4, color: C.ink, marginTop: 24}}>SIAPA MENANG,</div>
      <div style={{marginTop: 10}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: -5, color: C.bg, background: BRAND.accent, padding: '0 18px 8px', marginLeft: -18}}>SIAPA KALAH</span>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 52, color: C.ink, marginTop: 26}}>
        BN {TALLY.BN} · PH {TALLY.PH} · PN {TALLY.PN}
      </div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);

export const KuizFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'melaka',
  backdrop: QuizStage,
  cover: {component: KuizCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'PRN Melaka'}},
  follow: {midLine: 'Q3', midAt: 1},
  kit: {style: 'tactical', seed: 153},
  floor: true,
  motion: 'grammar',
});
export const kuizTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
