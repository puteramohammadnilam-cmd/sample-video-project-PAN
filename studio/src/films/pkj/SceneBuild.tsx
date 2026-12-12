import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {BUILD, BUILD_TEXT, Build} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Build (line BL, 13 s): a flat ink-line street seen from the front. Five buildings rise one after another, each matching
// one wider housing item. The camera shows two buildings at a time (cards 425 px wide, text always >= 24 px) and pans
// along the street twice, so every card is readable at full size. All text stays left of x 914.
const GROUND = 1150;
const VIEW = 1100; // world distance between camera stops
const CARD_TOP = 1196;
const CARD_H = 216;
const INK = C.ink;
const WALL = '#0c0c0b';

// Local times (s after line start). Each building: start, construction length.
const BUILD_LEN = 1.2;
const STARTS = [0.3, 1.9, 5.2, 6.8, 9.9];
const PANS: [number, number][] = [[4.5, 5.4], [9.1, 10.0]];
// World centre x of each building: views 0, 1 (two each, slots at 276 and 702), view 2 (one, centred at 489).
const CX = [276, 702, 276 + VIEW, 702 + VIEW, 489 + 2 * VIEW];

const camX = (lt: number): number => {
  const a = PANS[0], b = PANS[1];
  return VIEW * (prog(lt, a[0], a[1], CAMERA) + prog(lt, b[0], b[1], CAMERA));
};

const stroke = (w = 4, color: string = INK) => ({stroke: color, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

/** Clips children to the part of the building built so far (grows from the ground upward). */
const Grow: React.FC<{id: string; g: number; w: number; h: number; children: React.ReactNode}> = ({id, g, w, h, children}) => (
  <>
    <clipPath id={id}>
      <rect x={-w / 2 - 30} y={-h * g - 2} width={w + 60} height={h * g + 8} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </>
);

/** Scaffold: amber outline frame with floors and braces up to the current height; gone when the building is done. */
const Scaffold: React.FC<{w: number; h: number; g: number; fade: number; floor?: number}> = ({w, h, g, fade, floor = 70}) => {
  const top = h * g;
  const x0 = -w / 2 - 22, x1 = w / 2 + 22;
  const rows = Math.floor(top / floor);
  const cols = Math.max(1, Math.round((x1 - x0) / 90));
  const dx = (x1 - x0) / cols;
  return (
    <g opacity={(1 - fade) * 0.75} fill="none" {...stroke(3, BRAND.accent)}>
      {Array.from({length: cols + 1}).map((_, i) => <line key={`v${i}`} x1={x0 + i * dx} y1={0} x2={x0 + i * dx} y2={-top} />)}
      {Array.from({length: rows + 1}).map((_, j) => <line key={`h${j}`} x1={x0} y1={-j * floor} x2={x1} y2={-j * floor} />)}
      {Array.from({length: rows}).map((_, j) => <line key={`d${j}`} x1={x0 + (j % 2 ? dx : 0)} y1={-j * floor} x2={x0 + (j % 2 ? 0 : dx)} y2={-(j + 1) * floor} />)}
    </g>
  );
};

const Foundation: React.FC<{w: number; f: number}> = ({w, f}) => (
  <line x1={-(w / 2 + 30) * f} y1={0} x2={(w / 2 + 30) * f} y2={0} {...stroke(8, INK)} />
);

const Window: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 30, h = 36}) => (
  <g fill="none" {...stroke(3, C.mid)}>
    <rect x={x} y={y} width={w} height={h} />
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} />
  </g>
);

/** One terrace house centred at local x. */
const Terrace: React.FC<{cx: number; id: string; g: number}> = ({cx, id, g}) => {
  const w = 122, h = 140, r = 52;
  return (
    <g transform={`translate(${cx},0)`}>
      <Grow id={id} g={g} w={w} h={h + r}>
        <rect x={-w / 2} y={-h} width={w} height={h} fill={WALL} {...stroke()} />
        <polygon points={`${-w / 2 - 8},${-h} 0,${-h - r} ${w / 2 + 8},${-h}`} fill={WALL} {...stroke()} />
        <rect x={-14} y={-72} width={28} height={72} fill="none" {...stroke(3, C.mid)} />
        <Window x={-w / 2 + 12} y={-122} w={26} h={30} />
        <Window x={w / 2 - 38} y={-122} w={26} h={30} />
      </Grow>
    </g>
  );
};

const Terraces: React.FC<{k: number}> = ({k}) => {
  const W = 3 * 130;
  return (
    <g>
      <Foundation w={W} f={ARRIVE(prog(k, 0, 0.12))} />
      {[-130, 0, 130].map((x, i) => <Terrace key={x} cx={x} id={`bld-t${i}`} g={prog(k, 0.1 + i * 0.16, 0.55 + i * 0.16)} />)}
      <Scaffold w={W} h={192} g={prog(k, 0.1, 0.9)} fade={prog(k, 0.86, 1)} floor={64} />
    </g>
  );
};

const Block: React.FC<{k: number}> = ({k}) => {
  const w = 300, h = 560;
  const g = prog(k, 0.1, 0.88, CAMERA);
  const cols = 5, rows = 9;
  return (
    <g>
      <Foundation w={w} f={ARRIVE(prog(k, 0, 0.12))} />
      <Grow id="bld-ppr" g={g} w={w} h={h}>
        <rect x={-w / 2} y={-h} width={w} height={h} fill={WALL} {...stroke()} />
        <rect x={-w / 2 - 8} y={-h - 14} width={w + 16} height={14} fill={WALL} {...stroke(3)} />
        {Array.from({length: rows}).map((_, j) =>
          Array.from({length: cols}).map((__, i) => (
            <rect key={`${j}-${i}`} x={-w / 2 + 22 + i * 54} y={-h + 28 + j * 54} width={30} height={34} fill="none" {...stroke(3, C.mid)} />
          )),
        )}
        <rect x={-30} y={-62} width={60} height={62} fill="none" {...stroke(3)} />
        <line x1={0} y1={-62} x2={0} y2={0} {...stroke(3, C.mid)} />
      </Grow>
      <Scaffold w={w} h={h + 14} g={g} fade={prog(k, 0.86, 1)} floor={80} />
    </g>
  );
};

/** Old house, old roof lifted off, new roof drops in. */
const OldHouse: React.FC<{k: number}> = ({k}) => {
  const w = 330, h = 170, r = 100;
  const g = prog(k, 0.08, 0.5);
  const drop = ARRIVE(prog(k, 0.52, 0.92));
  const oldGone = prog(k, 0.5, 0.7);
  return (
    <g>
      <Foundation w={w} f={ARRIVE(prog(k, 0, 0.1))} />
      <Grow id="bld-old" g={g} w={w} h={h}>
        <rect x={-w / 2} y={-h} width={w} height={h} fill={WALL} {...stroke()} />
        <rect x={-18} y={-92} width={36} height={92} fill="none" {...stroke(3, C.mid)} />
        <Window x={-w / 2 + 28} y={-120} w={44} h={44} />
        <Window x={w / 2 - 72} y={-120} w={44} h={44} />
        <path d={`M${-w / 2 + 20},${-h + 30} l18,24 l-10,12`} fill="none" {...stroke(2, C.dim)} />
      </Grow>
      <Scaffold w={w} h={h} g={g} fade={prog(k, 0.4, 0.55)} floor={60} />
      {/* worn roof: dashed, fades as the new one arrives */}
      <polygon points={`${-w / 2 - 10},${-h} 0,${-h - r + 16} ${w / 2 + 10},${-h}`} fill="none" opacity={prog(k, 0.3, 0.5) * (1 - oldGone)} strokeDasharray="10 10" {...stroke(3, C.mid)} />
      <g transform={`translate(0,${-(1 - drop) * 340})`} opacity={prog(k, 0.5, 0.58)}>
        <polygon points={`${-w / 2 - 14},${-h} 0,${-h - r} ${w / 2 + 14},${-h}`} fill={WALL} {...stroke(5, BRAND.accent)} />
        {[-0.5, 0, 0.5].map((f) => (
          <line key={f} x1={f * (w / 2)} y1={-h - r * (1 - Math.abs(f) * 1.0) + 4} x2={f * (w / 2 + 14)} y2={-h - 4} {...stroke(2, C.dim)} />
        ))}
      </g>
    </g>
  );
};

const SmallHouse: React.FC<{k: number}> = ({k}) => {
  const w = 240, h = 140, r = 80;
  const g = prog(k, 0.1, 0.8);
  const door = prog(k, 0.78, 0.98, ARRIVE);
  return (
    <g>
      <Foundation w={w} f={ARRIVE(prog(k, 0, 0.12))} />
      <Grow id="bld-free" g={g} w={w} h={h + r}>
        <rect x={-w / 2} y={-h} width={w} height={h} fill={WALL} {...stroke()} />
        <polygon points={`${-w / 2 - 12},${-h} 0,${-h - r} ${w / 2 + 12},${-h}`} fill={WALL} {...stroke()} />
        <Window x={-w / 2 + 26} y={-104} w={44} h={44} />
        <rect x={w / 2 - 78} y={-104} width={44} height={44} fill="none" {...stroke(3, C.mid)} />
      </Grow>
      <Scaffold w={w} h={h + r} g={g} fade={prog(k, 0.76, 0.96)} floor={60} />
      {/* door swings in last */}
      <g opacity={door}>
        <rect x={-24} y={-96} width={48} height={96} fill={WALL} {...stroke(4)} />
        <circle cx={12} cy={-48} r={4} fill={BRAND.accent} />
      </g>
    </g>
  );
};

const PlankHouse: React.FC<{k: number}> = ({k}) => {
  const w = 300, h = 150, r = 66;
  const g = prog(k, 0.08, 0.55);
  const patch = ARRIVE(prog(k, 0.58, 0.88));
  const nails = prog(k, 0.86, 1);
  const hx = 28, hy = -118, hw = 84, hh = 70;
  return (
    <g>
      <Foundation w={w} f={ARRIVE(prog(k, 0, 0.1))} />
      <Grow id="bld-plank" g={g} w={w} h={h + r}>
        <rect x={-w / 2} y={-h} width={w} height={h} fill={WALL} {...stroke()} />
        {Array.from({length: 11}).map((_, i) => <line key={i} x1={-w / 2 + (i + 1) * (w / 12)} y1={-h} x2={-w / 2 + (i + 1) * (w / 12)} y2={0} {...stroke(2, C.dim)} />)}
        <polygon points={`${-w / 2 - 12},${-h} 0,${-h - r} ${w / 2 + 12},${-h}`} fill={WALL} {...stroke()} />
        <rect x={-w / 2 + 30} y={-92} width={40} height={92} fill="none" {...stroke(3, C.mid)} />
        {/* gap in the wall */}
        <rect x={hx} y={hy} width={hw} height={hh} fill="#050505" strokeDasharray="8 6" {...stroke(3, C.mid)} />
      </Grow>
      <Scaffold w={w} h={h + r} g={g} fade={prog(k, 0.5, 0.64)} floor={60} />
      {/* patch of planks slides in from the right and is nailed */}
      <g transform={`translate(${(1 - patch) * 120},0)`} opacity={prog(k, 0.56, 0.64)}>
        <rect x={hx} y={hy} width={hw} height={hh} fill={WALL} {...stroke(4, BRAND.accent)} />
        {[1, 2, 3].map((i) => <line key={i} x1={hx + (i * hw) / 4} y1={hy} x2={hx + (i * hw) / 4} y2={hy + hh} {...stroke(2, BRAND.accent)} />)}
        {[[hx + 8, hy + 8], [hx + hw - 8, hy + 8], [hx + 8, hy + hh - 8], [hx + hw - 8, hy + hh - 8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 * nails + 0.1} fill={INK} />)}
      </g>
    </g>
  );
};

const BUILDINGS: React.FC<{k: number}>[] = [Terraces, Block, OldHouse, SmallHouse, PlankHouse];

const Card: React.FC<{b: Build; left: number; w: number; lt: number; s: number}> = ({b, left, w, lt, s}) => {
  const o = rise(lt, s + 0.25, 0.45);
  const o2 = rise(lt, s + 0.55, 0.4);
  const o3 = rise(lt, s + 0.9, 0.4);
  return (
    <div style={{position: 'absolute', left, top: CARD_TOP, width: w, height: CARD_H, boxSizing: 'border-box', padding: '16px 20px', background: 'rgba(14,14,13,0.94)', borderLeft: `6px solid ${C.mid}`, opacity: o, transform: `translateY(${(1 - o) * 22}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, lineHeight: '32px', color: INK}}>{b.head}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: '52px', letterSpacing: -0.7, color: BRAND.accent, marginTop: 6, opacity: o2, transform: `translateY(${(1 - o2) * 12}px)`}}>{b.big}</div>
      <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 24, lineHeight: '30px', color: C.mid, marginTop: 6, opacity: o3}}>{b.sub}</div>
    </div>
  );
};

export const BuildScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const cam = camX(lt);
  const sway = -lt * 3; // slow dolly so no frame is static
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={BUILD_TEXT.kicker} t={t} s={a} />
      <Say text={BUILD_TEXT.line} top={318} k={wordsK(lt, 0.2, BUILD_TEXT.line, 4)} size={46} weight={700} />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-cam + sway}px) ${drift(t)}`}}>
        <svg width={3600} height={1920} viewBox="0 0 3600 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <line x1={-200} y1={GROUND} x2={3400} y2={GROUND} {...stroke(4, INK)} />
          <line x1={-200} y1={GROUND + 14} x2={3400} y2={GROUND + 14} strokeDasharray="26 22" {...stroke(2, C.dim)} />
          {BUILDINGS.map((Bld, i) => {
            const k = prog(lt, STARTS[i], STARTS[i] + BUILD_LEN);
            if (lt < STARTS[i]) return null;
            return (
              <g key={i} transform={`translate(${CX[i]},${GROUND})`}>
                <Bld k={k} />
              </g>
            );
          })}
        </svg>
        {BUILD.map((bd, i) => {
          const wide = i === 4;
          const left = wide ? 64 + 2 * VIEW : 64 + Math.floor(i / 2) * VIEW + (i % 2) * 435;
          return <Card key={bd.key} b={bd} left={left} w={wide ? 850 : 415} lt={lt} s={STARTS[i]} />;
        })}
      </div>
      <Src text={BUILD_TEXT.src} top={1452} o={rise(t, a + 0.6)} />
    </div>
  );
};
