import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, blurFor, prog} from '../../lib/motion';
import {DirBlur} from '../../components/motion/DirBlur';
import {useBeat} from '../../lib/timeline';
import {AMB, INK, PH, PW, Plate, STAMP_STYLE} from './kit';
import {SCREENS, Screen, TALLY} from './screens';
import {CLOSING, HOOK, RECAP} from './copy';

// FOKUS POLITIK, the room (14 Nov 2026): eight screens on the sides of an octagon, one camera, one full turn.
// Built in CSS 3D so every screen is live type, sharp at any angle. The camera opens high outside the ring, drops in
// front of screen 1, turns 45 degrees per story and rises again for the tally. Nothing cuts.

export const N = SCREENS.length;
const STEP = 360 / N;
const GAP = 90;
/** Centre of the room to the face of a screen. */
const R = (PW + GAP) / 2 / Math.tan(Math.PI / N);
/** Perspective: a screen this far from the camera shows at 1:1. */
const P = 1500;
const CY = 900;
export const DROP_S = 2.6;
export const TURN_S = 1.6;
export const RISE_S = 2.6;
/** Slow orbit round the screen while it is read, in degrees each side of square-on. */
const PHI = 6;
/** How far the camera backs off mid-turn. */
const PULL = 520;
const HERO = {d: R + 3600, h: 2600, pitch: 26.5};
const HOOK_PSI: [number, number] = [-75, -30];
const FLOOR_Y = PH / 2 + 6;
const TOP_Y = -(PH / 2 + 160);

/** psi: which way the camera faces round the room. phi: orbit round the screen in front. d: distance to that screen. h: height. pitch: look down. */
export type Pose = {psi: number; phi: number; d: number; h: number; pitch: number};
export type Plan = {move: number[]; land: number[]; leave: number[]; rise: number};
export type Cell = {live: number; u: number; stamp: number};

const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
export const hero = (psi: number): Pose => ({psi, phi: 0, ...HERO});
const hold = (i: number, k: number): Pose => ({psi: i * STEP, phi: lerp(-PHI, PHI, k), d: P, h: 0, pitch: 0});

/** Height leads on the way up and trails on the way down, so the camera clears the near screens (top edge 600 above eye level). */
const between = (ground: Pose, sky: Pose, k: number, psi: number): Pose => {
  const kd = CAMERA(prog(k, 0.2, 1));
  const kh = CAMERA(prog(k, 0, 0.75));
  return {psi, phi: lerp(ground.phi, sky.phi, kh), d: lerp(ground.d, sky.d, kd), h: lerp(ground.h, sky.h, kh), pitch: lerp(ground.pitch, sky.pitch, kh)};
};

export const poseAt = (t: number, plan: Plan): Pose => {
  const last = N - 1;
  if (t < plan.move[0]) return hero(lerp(HOOK_PSI[0], HOOK_PSI[1], t / plan.move[0]));
  if (t < plan.land[0]) {
    const k = prog(t, plan.move[0], plan.land[0]);
    return between(hold(0, 0), hero(HOOK_PSI[1]), 1 - k, lerp(HOOK_PSI[1], 0, CAMERA(k)));
  }
  if (t >= plan.rise) {
    const end = last * STEP + 30;
    if (t >= plan.rise + RISE_S) return hero(end + (t - plan.rise - RISE_S) * 4);
    const k = prog(t, plan.rise, plan.rise + RISE_S);
    return between(hold(last, 1), hero(end), k, lerp(last * STEP, end, CAMERA(k)));
  }
  const i = plan.move.findLastIndex((m) => t >= m);
  if (t >= plan.land[i]) return hold(i, prog(t, plan.land[i], plan.leave[i]));
  const k = prog(t, plan.move[i], plan.land[i]);
  const e = CAMERA(k);
  return {psi: lerp((i - 1) * STEP, i * STEP, e), phi: lerp(PHI, -PHI, e), d: P + PULL * Math.sin(Math.PI * k), h: 0, pitch: 0};
};

const rad = (deg: number): number => (deg * Math.PI) / 180;
/** Depth of a screen's centre in front of the camera (negative = in front). Screens beside or behind the lens are not drawn. */
const depthOf = (i: number, p: Pose): number => {
  const a = rad(i * STEP - p.psi);
  const x = R * Math.sin(a);
  const z = R - R * Math.cos(a);
  const z2 = -x * Math.sin(rad(p.phi)) + z * Math.cos(rad(p.phi)) - p.d;
  return -p.h * Math.sin(rad(p.pitch)) + z2 * Math.cos(rad(p.pitch));
};

// ---------- a screen ----------
const Poster: React.FC<{s: Screen; n: number; stamped: boolean}> = ({s, n, stamped}) => {
  const words = s.key.split(' ');
  const size = Math.min(150, Math.floor((PW - 72) / (Math.max(...words.map((w) => w.length)) * 0.64)));
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      {s.photo ? <Plate p={s.photo} w={PW} h={PH} faceH={430} fy={0.36} /> : null}
      {s.seal ? <Img src={staticFile(`shared/assets/${s.seal}`)} style={{position: 'absolute', left: PW / 2 - 190, top: 250, width: 380, height: 380, objectFit: 'contain', filter: 'grayscale(1) brightness(1.6) contrast(1.15)'}} /> : null}
      <div style={{position: 'absolute', left: 36, top: 4, fontFamily: SANS, fontWeight: 800, fontSize: 300, lineHeight: 1, color: AMB, textShadow: '0 8px 30px rgba(0,0,0,0.8)'}}>{n}</div>
      <div style={{position: 'absolute', left: 36, right: 36, bottom: 214, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 0.96, letterSpacing: -2, color: INK}}>
        {words.map((w) => (
          <div key={w}>{w}</div>
        ))}
      </div>
      {stamped ? <div style={{position: 'absolute', left: 36, right: 36, bottom: 36, height: 150, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 104, letterSpacing: 6, ...STAMP_STYLE[s.kind]}}>{s.kind}</div> : null}
    </div>
  );
};

const Panel: React.FC<{i: number; cell: Cell; on: boolean}> = ({i, cell, on}) => {
  const s = SCREENS[i];
  const {live, u, stamp} = cell;
  const Body = s.Body;
  const slam = s.soft ? prog(stamp, 0, 1) : ARRIVE(stamp);
  return (
    <div style={{position: 'absolute', left: -PW / 2, top: -PH / 2, width: PW, height: PH, transformStyle: 'preserve-3d', transform: `rotateY(${-i * STEP}deg) translateZ(${-R}px)`}}>
      {/* back of the screen, seen from outside the ring */}
      <div style={{position: 'absolute', inset: 0, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', background: 'linear-gradient(180deg, rgba(40,39,35,0.5), rgba(12,12,11,0.34))', border: '3px solid #6b6a63', boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 90, height: 8, background: '#6b6a63'}} />
        <div style={{position: 'absolute', left: 60, top: 130, fontFamily: MONO, fontWeight: 500, fontSize: 150, color: '#8c8b84'}}>{i + 1}</div>
      </div>
      <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', boxSizing: 'border-box', background: 'linear-gradient(180deg, rgba(24,24,22,0.97), rgba(8,8,8,0.97))', border: `3px solid ${on ? AMB : C.dim}`, boxShadow: on ? '0 0 110px rgba(255,176,0,0.2)' : '0 0 60px rgba(242,241,236,0.06)'}} />
      {live < 1 ? (
        <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'translateZ(1px)', opacity: 1 - prog(live, 0, 0.45)}}>
          <Poster s={s} n={i + 1} stamped={stamp > 0} />
        </div>
      ) : null}
      {live > 0 ? (
        <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transformStyle: 'preserve-3d', transform: 'translateZ(2px)', opacity: live < 1 ? prog(live, 0.45, 1) : undefined}}>
          <Body u={u} />
        </div>
      ) : null}
      {/* the stamp flies from the lens to the glass and stops on it */}
      {live > 0 && stamp > 0 ? (
        <div style={{position: 'absolute', right: 36, top: 30, opacity: Math.min(1, stamp * 4) * live, transform: `translateZ(${(8 + (1 - slam) * (s.soft ? 0 : 560)).toFixed(1)}px) rotate(-5deg) scale(${s.soft ? 1 : 0.94 + 0.06 * STAMP(stamp)})`, fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 3, padding: '4px 18px', ...STAMP_STYLE[s.kind]}}>
          {s.kind}
        </div>
      ) : null}
    </div>
  );
};

// ---------- floor, ring and posts ----------
const FS = 5600;
const GROUPS = [...new Set(SCREENS.flatMap((s) => (s.group ? [s.group] : [])))].map((g) => {
  const idx = SCREENS.flatMap((s, i) => (s.group === g ? [i] : []));
  return {name: g, from: idx[0] * STEP - 17, to: idx[idx.length - 1] * STEP + 17};
});
const onRing = (deg: number, r: number): string => `${(r * Math.sin(rad(deg))).toFixed(1)} ${(-r * Math.cos(rad(deg))).toFixed(1)}`;

/** face: the way the camera looks round the room (degrees); numbers and arc names turn to stay upright for it. */
const Floor: React.FC<{active: number; stamped: boolean[]; face: number}> = ({active, stamped, face}) => {
  const c = FS / 2;
  const ra = R - 470;
  return (
    <svg width={FS} height={FS} viewBox={`${-c} ${-c} ${FS} ${FS}`} style={{position: 'absolute', left: -c, top: -c, transform: `translateY(${FLOOR_Y}px) rotateX(90deg)`}}>
      <defs>
        <radialGradient id="pk-floor">
          <stop offset="0" stopColor="#1d1c19" />
          <stop offset="0.5" stopColor="#0d0d0c" />
          <stop offset="1" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pk-amb">
          <stop offset="0" stopColor={AMB} stopOpacity="0.6" />
          <stop offset="1" stopColor={AMB} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pk-ink">
          <stop offset="0" stopColor={INK} stopOpacity="0.34" />
          <stop offset="1" stopColor={INK} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r={c} fill="url(#pk-floor)" />
      <circle r={R - 70} fill="none" stroke="#3a3a37" strokeWidth={6} />
      <circle r={R - 620} fill="none" stroke="#2a2a28" strokeWidth={5} />
      <circle r={150} fill="none" stroke={AMB} strokeWidth={10} />
      <circle r={36} fill={AMB} />
      {SCREENS.map((s, i) => {
        const on = i === active;
        const lit = on || stamped[i];
        return (
          <g key={s.id} transform={`rotate(${i * STEP})`}>
            <line x1={0} y1={-170} x2={0} y2={-(R - 640)} stroke="#2a2a28" strokeWidth={5} />
            {/* light the screen throws on the floor: amber for BERLAKU, white for CAKAP */}
            <ellipse cx={0} cy={-(R - 40)} rx={PW * 0.6} ry={300} fill={`url(#${on || (stamped[i] && s.kind === 'BERLAKU') ? 'pk-amb' : 'pk-ink'})`} opacity={on ? 1 : lit ? 0.75 : 0.35} />
            <text transform={`translate(0 ${-(R - 395)}) rotate(${(face - i * STEP).toFixed(2)})`} x={0} y={66} textAnchor="middle" fontFamily={MONO} fontWeight={500} fontSize={190} fill={on ? AMB : lit ? INK : '#55554f'}>
              {i + 1}
            </text>
          </g>
        );
      })}
      {GROUPS.map((g) => (
        <g key={g.name}>
          <path d={`M${onRing(g.from, ra)} A${ra} ${ra} 0 0 1 ${onRing(g.to, ra)}`} fill="none" stroke={AMB} strokeWidth={12} strokeLinecap="round" />
          <text transform={`rotate(${(g.from + g.to) / 2}) translate(0 ${-(ra - 110)}) rotate(${(face - (g.from + g.to) / 2).toFixed(2)})`} x={0} y={42} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={120} letterSpacing={8} fill={AMB}>
            {g.name}
          </text>
        </g>
      ))}
    </svg>
  );
};

const Frame3D: React.FC = () => {
  const rc = R / Math.cos(Math.PI / N) + 6;
  return (
    <>
      <div style={{position: 'absolute', left: -(R + 30), top: -(R + 30), width: 2 * (R + 30), height: 2 * (R + 30), boxSizing: 'border-box', borderRadius: '50%', border: `10px solid rgba(255,176,0,0.7)`, boxShadow: '0 0 60px rgba(255,176,0,0.35), inset 0 0 60px rgba(255,176,0,0.2)', transform: `translateY(${TOP_Y}px) rotateX(90deg)`}} />
      {SCREENS.map((s, i) => (
        <div key={s.id} style={{position: 'absolute', left: -6, top: TOP_Y, width: 12, height: FLOOR_Y - TOP_Y, background: 'linear-gradient(180deg, rgba(255,176,0,0.7), #3a3a37 22%, #2a2a28)', transform: `rotateY(${-(i + 0.5) * STEP}deg) translateZ(${-rc}px)`}} />
      ))}
    </>
  );
};

/** The room from one camera pose. Pure: the cover uses it with a fixed pose. */
export const RoomView: React.FC<{pose: Pose; cells: Cell[]; active: number; cy?: number; blur?: number}> = ({pose, cells, active, cy = CY, blur = 0}) => (
  <DirBlur x={blur} style={{position: 'absolute', inset: 0}}>
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', perspective: P, perspectiveOrigin: `540px ${cy}px`}}>
      <div style={{position: 'absolute', left: 540, top: cy, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translateZ(${P}px) rotateX(${(-pose.pitch).toFixed(3)}deg) translate3d(0px, ${pose.h.toFixed(1)}px, ${(-pose.d).toFixed(1)}px) rotateY(${pose.phi.toFixed(3)}deg) translateZ(${R.toFixed(1)}px) rotateY(${pose.psi.toFixed(3)}deg)`}}>
        <Floor active={active} stamped={cells.map((c) => c.stamp > 0)} face={pose.psi + pose.phi} />
        <Frame3D />
        {SCREENS.map((s, i) => (depthOf(i, pose) < -620 ? <Panel key={s.id} i={i} cell={cells[i]} on={i === active} /> : null))}
      </div>
    </div>
  </DirBlur>
);

// ---------- words over the room ----------
const Scrim: React.FC<{o: number}> = ({o}) => <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 860, opacity: o, background: 'linear-gradient(to bottom, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.88) 74%, rgba(5,5,5,0) 100%)'}} />;

const HookWords: React.FC<{t: number; o: number}> = ({t, o}) => {
  const slam = prog(t, 0.55, 0.75, STAMP);
  const sub = prog(t, 1.5, 1.95, ARRIVE);
  return (
    <div style={{position: 'absolute', left: 72, top: 326, width: 936, opacity: o}}>
      <div style={{display: 'inline-block', background: AMB, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px', textTransform: 'uppercase'}}>{HOOK.kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -2.5, color: INK, marginTop: 20}}>{HOOK.top}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 168, lineHeight: 1, letterSpacing: -6, color: AMB, marginTop: 4, opacity: slam > 0 ? 1 : 0, transform: `scale(${1.9 - 0.9 * slam})`, transformOrigin: '0 60%'}}>{HOOK.big}</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 42, lineHeight: 1.2, color: INK, marginTop: 14, opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`, textWrap: 'balance'}}>{HOOK.sub}</div>
    </div>
  );
};

const Tally: React.FC<{t: number; o: number; out: number; q: number}> = ({t, o, out, q}) => (
  <div style={{position: 'absolute', left: 72, top: 318, width: 936, opacity: o}}>
    <div style={{display: 'flex', gap: 56}}>
      {(['BERLAKU', 'CAKAP'] as const).map((kind, i) => {
        const k = prog(t, 0.2 + i * 0.5, 0.42 + i * 0.5, STAMP);
        return (
          <div key={kind} style={{opacity: k > 0 ? 1 : 0, transform: `scale(${1.5 - 0.5 * k})`, transformOrigin: '0 70%'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 230, lineHeight: 0.92, letterSpacing: -8, color: kind === 'BERLAKU' ? AMB : INK}}>{TALLY[kind]}</div>
            <div style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: 4, padding: '2px 18px', marginTop: 10, ...STAMP_STYLE[kind]}}>{kind}</div>
          </div>
        );
      })}
    </div>
    {/* one line at a time: the tally sentence leaves before the question arrives */}
    <div style={{position: 'relative', marginTop: 26, height: 190}}>
      <div style={{position: 'absolute', fontFamily: SANS, fontWeight: 600, fontSize: 42, lineHeight: 1.2, color: INK, opacity: prog(t, 1.3, 1.7, ARRIVE) * (1 - out), textWrap: 'balance'}}>{RECAP}</div>
      <div style={{position: 'absolute', fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.08, letterSpacing: -1.5, color: INK, opacity: q, transform: `translateY(${(1 - q) * 18}px)`}}>
        <div>{CLOSING.pre}</div>
        <div>
          <span style={{background: AMB, color: C.bg, padding: '0 12px'}}>{CLOSING.q}</span>
        </div>
      </div>
    </div>
  </div>
);

/** Top-left: the room from above, the side in front lit, and the story's number. */
const Progress: React.FC<{active: number; done: boolean[]; o: number}> = ({active, done, o}) => (
  <div style={{position: 'absolute', left: 72, top: 222, display: 'flex', alignItems: 'center', gap: 16, opacity: o}}>
    <svg width={64} height={64} viewBox="-32 -32 64 64">
      {SCREENS.map((s, i) => (
        <line key={s.id} x1={26 * Math.sin(rad(i * STEP - STEP / 2 + 6))} y1={-26 * Math.cos(rad(i * STEP - STEP / 2 + 6))} x2={26 * Math.sin(rad(i * STEP + STEP / 2 - 6))} y2={-26 * Math.cos(rad(i * STEP + STEP / 2 - 6))} stroke={i === active ? AMB : done[i] ? INK : C.dim} strokeWidth={i === active ? 7 : 5} strokeLinecap="round" />
      ))}
    </svg>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, color: INK}}>
      <span style={{color: AMB}}>{String(Math.max(0, active) + 1).padStart(2, '0')}</span>
      <span style={{color: C.mid}}> / {String(N).padStart(2, '0')}</span>
    </div>
  </div>
);

const smooth = (k: number): number => k * k * (3 - 2 * k);

/** The film's backdrop: reads the line slots (H, S1..S8, R, Q, CR) and flies the camera. */
export const Room: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const startOf = (id: string): number => {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Room: no line "${id}"`);
    return s.start / fps;
  };
  const move = SCREENS.map((s) => startOf(s.id));
  const land = move.map((m, i) => m + (i ? TURN_S : DROP_S));
  const rise = startOf('R');
  const leave = move.map((_, i) => move[i + 1] ?? rise);
  const plan: Plan = {move, land, leave, rise};
  const pose = poseAt(t, plan);
  const cells: Cell[] = SCREENS.map((s, i) => ({
    live: smooth(prog(t, land[i] - 0.45 * (land[i] - move[i]), land[i] - 0.05)) * (1 - prog(t, leave[i], leave[i] + 0.45)),
    u: t - land[i],
    stamp: prog(t, land[i] + s.stampAt, land[i] + s.stampAt + (s.soft ? 0.8 : 0.3)),
  }));
  const active = t >= rise + 0.4 ? -1 : move.findLastIndex((m, i) => t >= m + 0.5 * (land[i] - m));
  const inside = pose.h < 300;
  const speed = Math.abs(poseAt(t + 0.5 / fps, plan).psi - poseAt(t - 0.5 / fps, plan).psi) * fps * rad(1) * P;
  const tQ = startOf('Q');
  const tCR = startOf('CR');
  const dim = prog(t, tCR - 0.1, tCR + 0.5);
  const hookO = 1 - prog(t, move[0] + 0.2, move[0] + 0.8);
  const tallyO = prog(t, rise + RISE_S - 0.5, rise + RISE_S - 0.1) * (1 - dim);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - 0.88 * dim}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 50% at 50% 46%, rgba(255,176,0,0.07), rgba(5,5,5,0) 70%)'}} />
        <RoomView pose={pose} cells={cells} active={active} blur={inside ? blurFor(speed, fps) : 0} />
      </AbsoluteFill>
      {hookO > 0 || tallyO > 0 ? <Scrim o={Math.max(hookO, tallyO)} /> : null}
      {hookO > 0 ? <HookWords t={t} o={hookO} /> : null}
      {tallyO > 0 ? <Tally t={t - (rise + RISE_S - 0.5)} o={tallyO} out={prog(t, tQ - 0.35, tQ - 0.05)} q={prog(t, tQ, tQ + 0.45, ARRIVE)} /> : null}
      <Progress active={active} done={cells.map((c) => c.stamp > 0)} o={prog(t, land[0] - 0.5, land[0]) * (1 - prog(t, rise, rise + 0.4))} />
    </AbsoluteFill>
  );
};
