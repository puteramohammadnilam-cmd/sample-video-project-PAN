import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {BRAND} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {BELUM, IDS, LineId} from './data';
import {DrugScene, GatesScene, HookScene, RulerScene} from './ScenesA';
import {AgainScene, CloseScene, CreditsScene, DiscloseScene, ExampleScene, StatusScene} from './ScenesB';

/** The bill's own pages, blurred under a 0.82 scrim and drifting, so no frame is flat black. BELUM chip on every beat but credits. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`rekodjenayah backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const chipOn = t < at.CR - 0.2;
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {['bill_p2.png', 'bill_p4.png', 'bill_p6.png', 'bill_p9.png'].map((f, i) => (
          <Img key={f} src={staticFile(`rekodjenayah/${f}`)} style={{position: 'absolute', left: (i === 3 ? -380 : -180 + i * 420) - t * 4, top: (i === 3 ? 980 : -200 + i * 260) - t * 3, width: 1100, height: 1556, transform: `rotate(${-4 + i * 4}deg) scale(${1.02 + 0.006 * t})`, filter: 'blur(10px) brightness(0.55)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.82)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.W} />
        <GatesScene t={t} a={at.W} b={at.G} />
        <DrugScene t={t} a={at.G} b={at.R} />
        <RulerScene t={t} a={at.R} b={at.E} />
        <ExampleScene t={t} a={at.E} b={at.D} />
        <DiscloseScene t={t} a={at.D} b={at.B} />
        <AgainScene t={t} a={at.B} b={at.L} />
        <StatusScene t={t} a={at.L} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
        {chipOn ? (
          <div style={{position: 'absolute', left: 64, top: 206, padding: '3px 12px', border: `2px solid ${BRAND.accent}`, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: BRAND.accent, background: 'rgba(5,5,5,0.85)'}}>{BELUM}</div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
