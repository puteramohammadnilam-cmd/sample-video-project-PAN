import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {SANS} from '../../lib/fonts';
import {BallotScene} from './SceneBallot';
import {PegScene} from './ScenePeg';
import {RailScene} from './SceneRail';
import {NumScene} from './SceneNum';
import {DocScene} from './SceneDoc';
import {ReasonsScene} from './SceneReasons';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

const GHOST: Array<[LineId, LineId, string]> = [['B', 'P', '1965'], ['P', 'R', '21 NOV'], ['R', 'N', '171'], ['N', 'D', '24'], ['D', 'X', 'DBKL'], ['X', 'Q', 'PBT']];
/** A huge faint word per scene, drifting and slowly pushing in: the plate that never sits still under the content. */
const GhostWord: React.FC<{t: number; at: Record<LineId, number>}> = ({t, at}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    {GHOST.map(([a, b, w]) => {
      const lt = t - at[a];
      const d = at[b] - at[a];
      if (lt < -0.5 || lt > d + 0.5) return null;
      const o = 0.075 * Math.min(1, (lt + 0.5) / 0.8) * Math.min(1, (d + 0.5 - lt) / 0.8);
      return (
        <div key={a} style={{position: 'absolute', left: -60 - lt * 14, top: 1080 - lt * 8, fontFamily: SANS, fontWeight: 800, fontSize: 560, lineHeight: '560px', letterSpacing: -20, whiteSpace: 'nowrap', color: '#ffffff', opacity: o, transform: `scale(${1 + 0.02 * lt})`, transformOrigin: '0 0'}}>{w}</div>
      );
    })}
  </AbsoluteFill>
);

/** Toned table surface, drifting slowly, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`pbt backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 25%, #2a251c 0%, #14120e 55%, #070706 100%)', transform: `translate(${-t * 3}px, ${-t * 2}px) scale(${1.04 + 0.004 * t})`}} />
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.35)'}} />
      <GhostWord t={t} at={at} />
      <AbsoluteFill>
        <BallotScene t={t} a={at.B} b={at.P} />
        <PegScene t={t} a={at.P} b={at.R} />
        <RailScene t={t} a={at.R} b={at.N} />
        <NumScene t={t} a={at.N} b={at.D} />
        <DocScene t={t} a={at.D} b={at.X} />
        <ReasonsScene t={t} a={at.X} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
