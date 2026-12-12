import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {BeforeScene} from './SceneBefore';
import {AnwarScene} from './SceneAnwar';
import {ReasonScene} from './SceneReason';
import {LedgerScene} from './SceneLedger';
import {MoneyScene} from './SceneMoney';
import {UnsaidScene} from './SceneUnsaid';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

/** Blurred real MOF table pages under a 0.78 scrim, drifting about 1 percent a second, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`gstzahid backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Img key={i} src={staticFile('gstfokus/fo2027_table.png')} style={{position: 'absolute', left: -300 - t * 6 - i * 140, top: -120 + i * 560 - t * 4, width: 2600, height: 587, transform: `scale(${1.04 + 0.01 * t})`, filter: 'blur(11px) brightness(0.6) saturate(0.7)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.78)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.L} />
        <BeforeScene t={t} a={at.L} b={at.A} />
        <AnwarScene t={t} a={at.A} b={at.R} />
        <ReasonScene t={t} a={at.R} b={at.C} />
        <LedgerScene t={t} a={at.C} b={at.M} />
        <MoneyScene t={t} a={at.M} b={at.U} />
        <UnsaidScene t={t} a={at.U} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
