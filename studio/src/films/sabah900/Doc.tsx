import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {CAMERA, prog} from '../../lib/motion';

/** A fixed paper window (w x h) onto a real page image. path = camera keyframes in local time (cx, cy = centre as fractions of the page, z = zoom, 1 = page width fills the window). */
export type Key = {s: number; cx: number; cy: number; z: number};
export type Bar = {x0: number; x1: number; y: number; at: number; band?: number};

export const camAt = (path: Key[], lt: number): Key => {
  let cam = path[0];
  for (let i = 0; i < path.length - 1; i++) {
    if (lt >= path[i].s) {
      const p = prog(lt, path[i].s, path[i + 1].s, CAMERA);
      const A = path[i], B = path[i + 1];
      cam = {s: lt, cx: A.cx + (B.cx - A.cx) * p, cy: A.cy + (B.cy - A.cy) * p, z: A.z + (B.z - A.z) * p};
    }
  }
  return lt >= path[path.length - 1].s ? path[path.length - 1] : cam;
};

export const DocWindow: React.FC<{file: string; ratio: number; left?: number; top: number; w?: number; h: number; lt: number; path: Key[]; bars: Bar[]; o: number; bg?: string; dx?: number}> = ({file, ratio, left = 64, top, w = 850, h, lt, path, bars, o, bg = '#ece6d8', dx = 0}) => {
  const ph = w / ratio; // page height at z = 1
  const cam = camAt(path, lt);
  const tx = Math.min(0, Math.max(w - cam.z * w, w / 2 - cam.cx * cam.z * w));
  const ty = Math.min(0, Math.max(h - cam.z * ph, h / 2 - cam.cy * cam.z * ph));
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, overflow: 'hidden', background: bg, opacity: o, transform: `translateX(${dx}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: ph, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${cam.z})`}}>
        <Img src={staticFile(file)} style={{width: w, height: ph}} />
        {bars.map((b, i) => (
          <div key={i} style={{position: 'absolute', left: b.x0 * w, top: b.y * ph - (b.band ?? 0) * ph - 3, height: b.band ? b.band * ph + 6 : 6, width: (b.x1 - b.x0) * w * prog(lt, b.at, b.at + 0.7), background: b.band ? 'rgba(255,176,0,0.28)' : BRAND.accent, borderBottom: b.band ? `4px solid ${BRAND.accent}` : undefined, boxSizing: 'border-box'}} />
        ))}
      </div>
    </div>
  );
};
