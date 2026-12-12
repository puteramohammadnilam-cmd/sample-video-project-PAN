import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';
import {Dial} from './SceneHook';

// Cover (0.5 s, at the front), inside the 3:4 crop. No photo (victims): the clock with its 5 marks is the picture.
export const WanitaCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 360, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <Dial cx={800} cy={660} r={140} sweep={1} lit={5} faint />
    <div style={{position: 'absolute', left: 56, top: 420, fontFamily: SANS, fontWeight: 800, fontSize: 360, lineHeight: '360px', letterSpacing: -14, color: BRAND.accent}}>{COVER.big}</div>
    <div style={{position: 'absolute', left: 290, top: 560, width: 300, fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '80px', letterSpacing: -2, color: BRAND.accent}}>{COVER.bigSub.split(' ').map((w) => <div key={w}>{w}</div>)}</div>
    <div style={{position: 'absolute', left: 72, top: 812, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '64px', letterSpacing: -1.5, color: C.ink}}>{COVER.pre}</div>
    <div style={{position: 'absolute', left: 72, top: 880, width: 936, fontFamily: SANS, fontWeight: 800, fontSize: 82, lineHeight: '90px', letterSpacing: -2.5, color: C.ink, whiteSpace: 'nowrap'}}>
      {COVER.title.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 72, top: 1170, width: 880, fontFamily: SANS, fontWeight: 600, fontSize: 42, lineHeight: '52px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1450, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
