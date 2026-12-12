import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../lib/theme';
import {PaksiLockup, PaksiMark, PaksiSting} from '../../components/PaksiLogo';

const LIGHT = '#F2F1EC';

/** 1080×1080 profile picture: mark only, centred, safe inside a circle crop. */
export const BrandProfile: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, alignItems: 'center', justifyContent: 'center'}}>
    <PaksiMark height={520} />
  </AbsoluteFill>
);

/** 1920×1080 horizontal lockup. */
export const BrandLockup: React.FC<{light: boolean}> = ({light}) => (
  <AbsoluteFill style={{background: light ? LIGHT : C.bg, alignItems: 'center', justifyContent: 'center'}}>
    <PaksiLockup height={260} color={light ? C.bg : C.ink} />
  </AbsoluteFill>
);

/** 9:16 intro sting, 1.5 s. */
export const BrandSting: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, alignItems: 'center', justifyContent: 'center'}}>
    <PaksiSting height={170} />
  </AbsoluteFill>
);
