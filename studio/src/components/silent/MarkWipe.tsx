import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C, H, W} from '../../lib/theme';
import {MARK} from '../PaksiLogo';
import {ARRIVE, LEAVE, blurFor, prog, speedOf} from '../../lib/motion';
import {DirBlur} from '../motion/DirBlur';

// Motion-grammar chapter break: the whole PAKSI mark at frame width (stem plus offset arms, lockup colours) slides
// in from the left on a dark wall, lands centred over the cut (the old chapter is fully covered), holds a beat,
// then leaves to the right and the new chapter shows behind it. Only one chapter is ever on screen.

const U = W / MARK.w; // one mark unit: the arms touch both frame edges when landed
const MARK_TOP = (H - MARK.h * U) / 2;
const PAD = 140; // wall overscan, so its blurred edges stay off-frame while the mark holds
const WALL_W = W + 2 * PAD;
const EDGE = 4;
const TRAVEL = W + PAD; // wall fully off-frame left → landed → fully off-frame right
const ARRIVE_S = 0.24;
const HOLD_S = 0.08;
const LEAVE_S = 0.24; // 0.56 s in all

const Bar: React.FC<{x: number; y: number; w: number; h: number; color: string}> = ({x, y, w, h, color}) => (
  <div style={{position: 'absolute', left: PAD - EDGE + x * U, top: MARK_TOP + y * U, width: w * U + 1, height: h * U, background: color}} />
);

export const MarkWipe: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const [landed, leaves] = [at / fps - HOLD_S / 2, at / fps + HOLD_S / 2];
  if (t < landed - ARRIVE_S || t > leaves + LEAVE_S) return null;
  const x = (u: number) => -TRAVEL * (1 - prog(u, landed - ARRIVE_S, landed, ARRIVE)) + TRAVEL * prog(u, leaves, leaves + LEAVE_S, LEAVE);
  const m = MARK;
  return (
    <DirBlur
      x={blurFor(speedOf(x, t, fps), fps)}
      style={{position: 'absolute', top: 0, left: 0, width: WALL_W, height: H, transform: `translateX(${x(t) - PAD}px)`, boxSizing: 'border-box', background: C.bg, borderLeft: `${EDGE}px solid ${C.ink}`, borderRight: `${EDGE}px solid ${BRAND.accent}`, pointerEvents: 'none'}}
    >
      <Bar x={m.stemX} y={0} w={m.stemW} h={m.h} color={C.ink} />
      <Bar x={m.stemX - m.armW} y={m.armLY} w={m.armW} h={m.armH} color={C.ink} />
      <Bar x={m.stemX + m.stemW - 1 / U} y={m.armRY} w={m.armW} h={m.armH} color={BRAND.accent} />
    </DirBlur>
  );
};
