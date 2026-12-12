import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {CAMERA, STAMP, blurFor, prog, speedOf} from '../../lib/motion';
import {DirBlur} from '../motion/DirBlur';

// Event timeline for the motion grammar: one node per dated fact (not to scale). When a node's line starts, the
// camera slides one node along (a date change reads as moving along a line) and that node's date stamps amber.

export type RailNode = {line: string; label: string};
const SPACING = 700;
const SLIDE_S = 0.5; // half-length of each slide, centred on the line change
const RAIL_Y = 1340;

/** Camera x along the rail (px) and its speed (px/s) at the current frame. */
export const useRailCam = (nodes: RailNode[] | undefined): {camX: number; speed: number} => {
  const {frame, fps, at} = useBeat();
  if (!nodes || nodes.length < 2) return {camX: 0, speed: 0};
  const pos = (t: number) => nodes.slice(1).reduce((x, n) => x + SPACING * prog(t, at(n.line) / fps - SLIDE_S, at(n.line) / fps + SLIDE_S, CAMERA), 0);
  const t = frame / fps;
  return {camX: pos(t), speed: speedOf(pos, t, fps)};
};

export const EventRail: React.FC<{nodes: RailNode[]}> = ({nodes}) => {
  const {frame, fps, at, end, window} = useBeat();
  const {camX, speed} = useRailCam(nodes);
  const o = window(at(nodes[0].line), end(nodes[nodes.length - 1].line), 0.3);
  if (o <= 0) return null;
  const t = frame / fps;
  return (
    <DirBlur x={blurFor(speed, fps)} style={{position: 'absolute', left: 0, top: RAIL_Y, width: '100%', opacity: o}}>
      <div style={{position: 'absolute', left: -200, top: 0, width: 1480, height: 4, background: C.line}} />
      {nodes.map((n, i) => {
        const x = 540 + i * SPACING - camX;
        if (x < -400 || x > 1480) return null;
        const lit = i === 0 ? at(n.line) + 0.3 * fps : at(n.line) + (SLIDE_S - 0.05) * fps;
        const on = frame >= lit;
        const k = prog(t, lit / fps, lit / fps + 0.25, STAMP);
        return (
          <div key={n.line} style={{position: 'absolute', left: x - 14, top: -12}}>
            <div style={{width: 28, height: 28, borderRadius: 14, background: on ? BRAND.accent : C.bg, border: `4px solid ${on ? BRAND.accent : C.dim}`, boxShadow: on ? '0 0 30px rgba(255,176,0,0.6)' : 'none'}} />
            <div style={{position: 'absolute', left: 14 - 170, top: 46, width: 340, textAlign: 'center'}}>
              <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, padding: '8px 16px', textTransform: 'uppercase', background: on ? BRAND.accent : 'transparent', color: on ? C.bg : C.mid, transform: `scale(${on ? 1.6 - 0.6 * k : 1})`}}>{n.label}</span>
            </div>
          </div>
        );
      })}
    </DirBlur>
  );
};
