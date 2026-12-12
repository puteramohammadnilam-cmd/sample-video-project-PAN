import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LAW_P, LAW_S, LineId} from './data';
import {HookScene} from './SceneHook';
import {LawScene} from './SceneLaw';
import {AgeScene} from './SceneAge';
import {HelmetScene} from './SceneHelmet';
import {PanelsScene} from './ScenePanels';
import {Myb2sScene} from './SceneMyb2s';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

/** The Act's pages, blurred under a 0.8 scrim and drifting, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`pelajarmotor backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {['akta333_pdfpage62.png', 'akta333_pdfpage45.png', 'akta333_pdfpage65.png'].map((f, i) => (
          <Img key={f} src={staticFile(`pelajarmotor/${f}`)} style={{position: 'absolute', left: -180 + i * 420 - t * 4, top: -200 + i * 260 - t * 3, width: 1100, height: 1552, transform: `rotate(${-4 + i * 4}deg) scale(${1.02 + 0.006 * t})`, filter: 'blur(10px) brightness(0.55)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.82)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.P} />
        <LawScene t={t} a={at.P} b={at.A} kicker={LAW_P.kicker} rows={LAW_P.rows} />
        <AgeScene t={t} a={at.A} b={at.K} />
        <HelmetScene t={t} a={at.K} b={at.T} />
        <PanelsScene t={t} a={at.T} b={at.S} />
        <LawScene t={t} a={at.S} b={at.L} kicker={LAW_S.kicker} rows={LAW_S.rows} at={[0.4, 6.4]} />
        <Myb2sScene t={t} a={at.L} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
