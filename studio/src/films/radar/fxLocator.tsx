import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, Pin, SonarRing, decode} from './ui';
import type {OverlayProps, PinSpec, Proj} from './Radar';

// LOCATOR DIVE (default for new RADARs from 30 Okt 2026, Story `locator`; the engine draws it): the zoom carries "where"
// instead of empty terrain.
// - ladder: the place path types on under the date as the camera passes each scale (MALAYSIA / SELANGOR / ...);
// - ring: the district outline draws on the map and grows with the dive (labelled by the ladder, same amber);
// - box: a target box on the ground the camera flies into; with `into` its corners then leave the map and become the frame
//   of the next scene (the 3D illustration), so the dive ends inside the box;
// - anchors: places viewers know, dot + name while in the stage band, with a measured dashed line from `origin`; an anchor
//   with `dist` turns into an edge chip (arrow + distance) once it leaves the top of the frame, and the line follows it.
// - pins: the engine hands the story's pins to the screen layer instead of its map layer.
// Layout assumes stage 'tall' (free band y 400 to 1060). Only the ring is drawn in the map layer (it is on the land, so it
// smears with the camera like the land does); everything with words is drawn in a screen layer with no speed blur, so labels
// stay readable mid-dive, and above the next scene's scrim for the box handoff.

type LL = [number, number]; // lat, lon
type Pt = {x: number; y: number};
export type Locator = {
  ladder: {name: string; at: number}[];
  ring?: {pts: LL[]; from: number; to: number};
  box?: {at: LL; km: number; from: number; to: number; into?: {at: number; rect: [number, number, number, number]}};
  anchors: {name: string; at: LL; from: number; to: number; dist?: string; origin?: {at: LL; from: number}}[];
  pins?: PinSpec[]; // filled by the engine from the Story's pins
  until: number; // ladder out
  top?: number; // ladder y, default 278 (lower it when it crowds the date line)
};

const BAND: [number, number] = [400, 1060];
const LBL = '#A9A8A2';
const PAPER = '#F2F0E8';
const HALO = 'rgba(5,5,5,0.85)';
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const mix = (a: Pt, b: Pt, k: number): Pt => ({x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});
const xy = (p: Pt) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const life = (t: number, a: number, b: number) => prog(t, a, a + 0.5, ARRIVE) * (1 - prog(t, b - 0.4, b, LEAVE));
const halo = (d: string, w: number, color: string, extra?: React.SVGProps<SVGPathElement>) => (
  <>
    <path d={d} fill="none" stroke={HALO} strokeWidth={w * 2 + 2} {...extra} />
    <path d={d} fill="none" stroke={color} strokeWidth={w} {...extra} />
  </>
);

/** Map layer: the district ring. */
export const LocatorMap: React.FC<OverlayProps & {spec: Locator}> = ({t, proj, cover, spec}) => {
  if (cover >= 1) return null;
  const {ring} = spec;
  const ringK = ring ? life(t, ring.from, ring.to) : 0;
  const ringD = ring && ringK > 0 ? `M${ring.pts.map((q) => xy(proj(q[0], q[1]))).join('L')}Z` : '';
  const draw = ring ? prog(t, ring.from, ring.from + 0.7, ARRIVE) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {ringD ? <g opacity={ringK}>{halo(ringD, 4, AMBER, {strokeLinejoin: 'round', pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - draw})}</g> : null}
      </svg>
    </div>
  );
};

const Anchor: React.FC<{t: number; proj: Proj; a: Locator['anchors'][number]}> = ({t, proj, a}) => {
  const k = life(t, a.from, a.to);
  const p = proj(a.at[0], a.at[1]);
  if (k <= 0 || !p.visible) return null;
  // in the band: dot + name; leaving the top: cross-fades into the edge chip (anchors with a distance only)
  const inBand = clamp((p.y - BAND[0]) / 60, 0, 1) * clamp((BAND[1] - p.y) / 60, 0, 1) * (p.x > 40 && p.x < 1040 ? 1 : 0);
  const edge = a.dist && p.y < BAND[0] + 60 ? 1 - inBand : 0;
  const chipLeft = clamp(p.x - 40, 64, 640);
  const end = mix({x: chipLeft + 27, y: BAND[0] + 112}, p, edge > 0 ? inBand : 1); // the line ends at the dot, or under the chip's arrow
  const o = a.origin ? proj(a.origin.at[0], a.origin.at[1]) : null;
  const lineK = a.origin && o ? k * prog(t, a.origin.from, a.origin.from + 0.5, ARRIVE) : 0;
  const draw = a.origin ? prog(t, a.origin.from, a.origin.from + 0.6, CAMERA) : 0;
  return (
    <>
      {lineK > 0 && o ? (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: lineK}}>
          {halo(`M${xy(o)}L${xy(mix(o, end, draw))}`, 3, PAPER, {strokeDasharray: '12 9', strokeLinecap: 'butt'})}
        </svg>
      ) : null}
      {inBand > 0 ? (
        <div style={{position: 'absolute', left: p.x - 9, top: p.y - 9, opacity: k * inBand, display: 'flex', alignItems: 'flex-start', gap: 12}}>
          <div style={{width: 18, height: 18, borderRadius: '50%', background: PAPER, border: `4px solid ${HALO}`, boxSizing: 'border-box', flexShrink: 0}} />
          <div style={{marginTop: -10}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: PAPER, background: HALO, padding: '2px 10px', width: 'fit-content'}}>{a.name}</div>
            {a.dist && lineK > 0 ? (
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, lineHeight: 1.2, color: LBL, background: HALO, padding: '2px 10px 6px', whiteSpace: 'pre', width: 'fit-content', opacity: lineK}}>{a.dist}</div>
            ) : null}
          </div>
        </div>
      ) : null}
      {edge > 0 ? (
        <div style={{position: 'absolute', left: chipLeft, top: BAND[0], opacity: k * edge, display: 'flex', alignItems: 'center', gap: 14, background: HALO, border: '2px solid #3A3A37', padding: '8px 14px', whiteSpace: 'nowrap'}}>
          <div style={{width: 0, height: 0, borderLeft: '13px solid transparent', borderRight: '13px solid transparent', borderBottom: `20px solid ${AMBER}`}} />
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, lineHeight: 1.05, color: PAPER}}>{a.name}</div>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, lineHeight: 1.2, color: LBL, marginTop: 2, whiteSpace: 'pre'}}>{a.dist}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

/** Screen layer: ladder, anchors with their measured lines, pins, and the target box with its handoff. */
export const LocatorTop: React.FC<OverlayProps & {spec: Locator}> = ({t, frame, proj, cover, spec}) =>
  cover >= 1 ? null : (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <Ladder t={t} spec={spec} />
      {spec.anchors.map((a) => <Anchor key={a.name} t={t} proj={proj} a={a} />)}
      {(spec.pins ?? []).map((p) => {
        const at = proj(p.lat, p.lon);
        const k = prog(t, p.from, p.from + 0.5, ARRIVE) * (1 - prog(t, p.to - 0.25, p.to, LEAVE));
        return k > 0 && at.visible ? (
          <React.Fragment key={p.label + p.from}>
            {p.tone !== 'ink' ? <SonarRing x={at.x} y={at.y} t={(t - p.from) * 1.6} /> : null}
            <Pin x={at.x} y={at.y} k={k} t={t} frame={frame} label={p.label} sub={p.sub} side={p.side} tone={p.tone} icon={p.icon} />
          </React.Fragment>
        ) : null;
      })}
      {spec.box ? <Box t={t} proj={proj} box={spec.box} /> : null}
    </div>
  );

const Box: React.FC<{t: number; proj: Proj; box: NonNullable<Locator['box']>}> = ({t, proj, box}) => {
  const k = life(t, box.from, box.to);
  if (k <= 0) return null;
  const dLat = box.km / 111.2;
  const dLon = box.km / (111.2 * Math.cos((box.at[0] * Math.PI) / 180));
  const [la, lo] = box.at;
  const geo = [proj(la + dLat, lo - dLon), proj(la + dLat, lo + dLon), proj(la - dLat, lo + dLon), proj(la - dLat, lo - dLon)];
  const m = box.into ? prog(t, box.into.at, box.into.at + 0.6, CAMERA) : 0;
  const r = box.into?.rect ?? [0, 0, 0, 0];
  const frame: Pt[] = [{x: r[0], y: r[1]}, {x: r[2], y: r[1]}, {x: r[2], y: r[3]}, {x: r[0], y: r[3]}];
  const c = geo.map((p, i) => mix(p, frame[i], m));
  // arms close in to corner ticks as it lands, and shorten again once it frames the next scene
  const arm = 0.2 + 0.3 * (1 - prog(t, box.from, box.from + 0.5, ARRIVE)) - 0.08 * m;
  const d = c
    .map((p, i) => {
      const a = c[(i + 3) % 4];
      const b = c[(i + 1) % 4];
      return `M${xy(mix(p, a, arm))}L${xy(p)}L${xy(mix(p, b, arm))}`;
    })
    .join('');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {halo(d, 5, PAPER, {strokeLinecap: 'square'})}
    </svg>
  );
};

const Ladder: React.FC<{t: number; spec: Locator}> = ({t, spec}) => {
  const first = spec.ladder[0].at;
  const k = prog(t, first, first + 0.3, ARRIVE) * (1 - prog(t, spec.until - 0.4, spec.until, LEAVE));
  if (k <= 0) return null;
  const cur = spec.ladder.reduce((c, l, i) => (t >= l.at ? i : c), 0);
  return (
    <div style={{position: 'absolute', left: 100, top: spec.top ?? 278, display: 'flex', gap: 12, opacity: k, fontFamily: MONO, fontSize: 24, letterSpacing: 2, whiteSpace: 'nowrap', background: HALO, padding: '6px 12px'}}>
      {spec.ladder.map((l, i) =>
        t < l.at ? null : (
          <React.Fragment key={l.name}>
            {i > 0 ? <span style={{color: '#5E5D58'}}>/</span> : null}
            <span style={{color: i === cur ? AMBER : '#C9C7C0', fontWeight: i === cur ? 700 : 500}}>{decode(l.name, prog(t, l.at, l.at + 0.35))}</span>
          </React.Fragment>
        ),
      )}
    </div>
  );
};

/** True while a ring, box or anchor of the locator is on screen (the engine's no-empty-move check). */
export const locatorOn = (l: Locator, t: number): boolean =>
  (l.ring ? t >= l.ring.from && t <= l.ring.to : false) ||
  (l.box ? t >= l.box.from && t <= l.box.to : false) ||
  l.anchors.some((a) => t >= a.from && t <= a.to);
