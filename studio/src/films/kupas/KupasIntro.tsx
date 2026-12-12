import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {loadFont} from '@remotion/google-fonts/SairaStencil';
import {C} from '../../lib/theme';
import {Flash, Grain} from '../../components/fx';
import {Env} from '../../components/three/Stage';
import {CamKey, Globe, Patch, camAt, projector} from '../radar/globe';
import {AMBER, MONO, clamp01, decode, ramp} from '../radar/ui';
import {Emblem} from './Emblem';

// PAKSI KUPAS intro: a pre-mission briefing in the spirit of a war-game loading screen, in PAKSI amber (no CoD assets).
// Hook cards over a satellite dive, three stepped zoom snaps onto the place the issue lives, a typed dossier, a lock-on,
// then a spinning 3D icon for the issue with the series title and the chapter line. Each issue only swaps its spec.

export const STENCIL = loadFont('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export type Cue = {at: number; sfx: string; vol: number};
export type Intel = {tag: string; src: string; value: string; line: string; at: number; hot?: boolean; top: number};
export type IntroSpec = {
  dur: number;
  hookEnd: number; // hook cards glitch out
  snaps: [number, number, number]; // zoom snaps (each 0.22 s)
  titleAt: number;
  issue: string; // small line above the title, e.g. 'ISU: PISA 2025'
  chapter: string; // this part's title
  stamp: string; // dossier date line
  place: [string, string]; // dossier: place, sub-place
  target: [number, number]; // lat, lon of the lock-on
  patches: Patch[];
  cam: CamKey[];
  intel: Intel[]; // hook panels over the dive
  alert: string; // hazard strip after the panels, e.g. 'JURANG DIKESAN'
  alertAt: number;
  category: {label: string; Prop: React.FC<{t: number}>}; // emblem banner + the prop that combines with the PAKSI mark
  credit: string; // imagery credit, shown small during the dive
  cues: Cue[];
};

/** Horizontal slice glitch for DOM layers: g = 0 renders once, g > 0 splits into offset bands with an RGB ghost. */
export const Slices: React.FC<{g: number; frame: number; children: React.ReactNode}> = ({g, frame, children}) => {
  if (g <= 0.01) return <>{children}</>;
  const N = 9;
  const f = Math.floor(frame / 2);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {Array.from({length: N}, (_, i) => {
        const a = (i / N) * 100;
        const b = 100 - ((i + 1) / N) * 100;
        const dx = (rnd(i, f) - 0.5) * 120 * g;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(${a}% 0 ${b}% 0)`, transform: `translateX(${dx}px)`}}>
            {children}
          </div>
        );
      })}
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${10 * g}px)`, opacity: 0.45 * g, mixBlendMode: 'screen', filter: 'sepia(1) saturate(6) hue-rotate(-40deg)'}}>{children}</div>
    </div>
  );
};

const dms = (v: number, pos: string, neg: string) => `${Math.abs(v).toFixed(4)} ${v >= 0 ? pos : neg}`;

/** Satellite HUD: frame corners, link label with REC, altitude and zoom, centre reticle that pulses on each snap. */
const Hud: React.FC<{t: number; frame: number; spec: IntroSpec; alt: number; lat: number; lon: number; k: number}> = ({t, frame, spec, alt, lat, lon, k}) => {
  if (k <= 0) return null;
  const pulse = Math.max(...spec.snaps.map((s) => 1 - ramp(t, s, s + 0.35))) * (t >= spec.snaps[0] ? 1 : 0);
  const cy = 634;
  const r = 96 * (1 + 0.25 * pulse);
  const corner = (x: number, y: number, sx: number, sy: number) => <path key={`${x}${y}`} d={`M${x} ${y + sy * 60} L${x} ${y} L${x + sx * 60} ${y}`} stroke={C.ink} strokeWidth={4} fill="none" opacity={0.85} />;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, fontFamily: MONO}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {corner(56, 190, 1, 1)}
        {corner(1024, 190, -1, 1)}
        {corner(56, 1500, 1, -1)}
        {corner(1024, 1500, -1, -1)}
        <circle cx={540} cy={cy} r={r} fill="none" stroke={AMBER} strokeWidth={3} opacity={0.9} />
        {[0, 90, 180, 270].map((a) => {
          const c = Math.cos((a * Math.PI) / 180);
          const s = Math.sin((a * Math.PI) / 180);
          return <line key={a} x1={540 + c * (r + 14)} y1={cy + s * (r + 14)} x2={540 + c * (r + 64)} y2={cy + s * (r + 64)} stroke={AMBER} strokeWidth={4} />;
        })}
        <line x1={528} y1={cy} x2={552} y2={cy} stroke={C.ink} strokeWidth={2} />
        <line x1={540} y1={cy - 12} x2={540} y2={cy + 12} stroke={C.ink} strokeWidth={2} />
        {Array.from({length: 26}, (_, i) => {
          const y = 260 + ((i * 48 + lat * 4000) % 1200);
          return <line key={i} x1={74} y1={y} x2={i % 5 ? 88 : 104} y2={y} stroke={C.ink} strokeWidth={2} opacity={0.5} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 90, top: 214, fontSize: 22, letterSpacing: 3, color: C.ink, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 14, height: 14, borderRadius: '50%', background: '#E0402A', opacity: Math.floor(frame / 20) % 2 ? 1 : 0.2}} />
        PAKSI // SAT-LINK
      </div>
      <div style={{position: 'absolute', right: 90, top: 214, textAlign: 'right', fontSize: 22, letterSpacing: 2, color: C.ink, lineHeight: 1.4}}>
        <div>
          ALT <span style={{color: AMBER, fontWeight: 800}}>{alt >= 100 ? Math.round(alt).toString().padStart(4, '0') : alt.toFixed(1)}</span> KM
        </div>
        <div style={{color: '#9C9B95'}}>ZOOM x{Math.round(26000 / alt)}</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: cy + r + 80, textAlign: 'center', fontSize: 20, letterSpacing: 2, color: '#BDBCB6'}}>
        {dms(lat, 'U', 'S')} {'  '} {dms(lon, 'T', 'B')}
      </div>
      <div style={{position: 'absolute', left: 90, top: 1470, fontSize: 13, color: '#77766F', letterSpacing: 1}}>{spec.credit}</div>
    </div>
  );
};

/** Typed dossier lines, war-game style: date and time (seconds tick), place in bold, sub-place. */
const Dossier: React.FC<{t: number; frame: number; spec: IntroSpec; k: number}> = ({t, frame, spec, k}) => {
  if (k <= 0) return null;
  const start = spec.hookEnd + 0.05;
  const secs = 22 + Math.floor((t - start) * 4);
  const lines = [`${spec.stamp}  09:14:${String(secs % 60).padStart(2, '0')}`, spec.place[0], spec.place[1]];
  const CPS = 62;
  let at = start;
  return (
    <div style={{position: 'absolute', left: 90, top: 1170, opacity: k, fontFamily: MONO}}>
      {lines.map((l, i) => {
        const from = at;
        at += l.length / CPS + 0.08;
        const n = Math.floor(clamp01((t - from) * CPS / l.length) * l.length);
        if (n <= 0) return null;
        const typing = n < l.length;
        return (
          <div key={i} style={{fontSize: i === 1 ? 40 : 26, fontWeight: i === 1 ? 800 : 500, color: i === 1 ? C.ink : i === 0 ? AMBER : '#BDBCB6', marginTop: i ? 8 : 0, letterSpacing: i === 1 ? 0 : 2, background: 'rgba(5,5,5,0.55)', display: 'table', padding: '2px 8px'}}>
            {l.slice(0, n)}
            {typing && Math.floor(frame / 6) % 2 ? <span style={{color: AMBER}}>▌</span> : null}
          </div>
        );
      })}
    </div>
  );
};

/** Lock-on brackets that close in on the target after the last snap. */
const Lock: React.FC<{x: number; y: number; t: number; at: number; frame: number; k: number}> = ({x, y, t, at, frame, k}) => {
  const c = ramp(t, at, at + 0.3);
  if (c <= 0 || k <= 0) return null;
  const s = 240 - 110 * easeOut(c);
  const blink = c < 1 ? (Math.floor(frame / 3) % 2 ? 1 : 0.3) : 1;
  const br = (sx: number, sy: number) => <path key={`${sx}${sy}`} d={`M${sx * s / 2} ${sy * (s / 2 - 26)} L${sx * s / 2} ${sy * s / 2} L${sx * (s / 2 - 26)} ${sy * s / 2}`} stroke={AMBER} strokeWidth={5} fill="none" />;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: k * blink}}>
      <svg width={1} height={1} style={{position: 'absolute', overflow: 'visible'}}>
        {br(-1, -1)}
        {br(1, -1)}
        {br(-1, 1)}
        {br(1, 1)}
      </svg>
      <div style={{position: 'absolute', left: s / 2 + 14, top: -s / 2, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 8px', whiteSpace: 'nowrap'}}>{decode('DIKUNCI', c, frame, 5)}</div>
    </div>
  );
};

/** Digits scramble until the panel locks, then hold the real value. */
const scramble = (v: string, p: number, frame: number, seed: number) =>
  v.split('').map((ch, i) => (/[0-9]/.test(ch) && i / v.length >= p ? String(Math.floor(rnd(i + seed, Math.floor(frame / 2)) * 10)) : ch)).join('');

/** Hook as intel readouts: glass panel, corner ticks, scan-line reveal, value scrambling into place, source on the panel. */
const IntelPanel: React.FC<{d: Intel; t: number; frame: number; i: number}> = ({d, t, frame, i}) => {
  const k = ramp(t, d.at, d.at + 0.35);
  if (k <= 0) return null;
  const lock = ramp(t, d.at + 0.2, d.at + 0.6);
  const tick = (x: number, y: number, sx: number, sy: number) => <path key={`${x}${y}`} d={`M${x} ${y + sy * 26} L${x} ${y} L${x + sx * 26} ${y}`} stroke={AMBER} strokeWidth={4} fill="none" />;
  const W = 900;
  const H = 250;
  return (
    <div style={{position: 'absolute', left: 90, top: d.top, width: W, height: H, transform: `translateX(${(1 - easeOut(k)) * -60}px)`, fontFamily: MONO}}>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - easeOut(k)) * 100}% 0)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,14,13,0.86), rgba(5,5,5,0.78))', border: '1.5px solid rgba(242,241,236,0.32)'}} />
        <div style={{position: 'absolute', left: 28, right: 28, top: 20, display: 'flex', justifyContent: 'space-between', fontSize: 20, letterSpacing: 3, color: C.ink}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 12, height: 12, background: d.hot ? AMBER : C.ink}} />
            {d.tag}
          </div>
          <div style={{color: '#9C9B95'}}>{d.src}</div>
        </div>
        <div style={{position: 'absolute', left: 28, right: 28, top: 58, height: 1.5, background: 'rgba(242,241,236,0.25)'}} />
        <div style={{position: 'absolute', left: 28, top: 74, display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{fontSize: 128, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: d.hot ? AMBER : C.ink, fontVariantNumeric: 'tabular-nums'}}>{scramble(d.value, lock, frame, i * 7)}</div>
          <div style={{fontSize: 32, fontWeight: 700, lineHeight: 1.15, color: C.ink, opacity: ramp(t, d.at + 0.45, d.at + 0.7), whiteSpace: 'pre-line'}}>{d.line}</div>
        </div>
        <svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          {tick(-8, -8, 1, 1)}
          {tick(W + 8, -8, -1, 1)}
          {tick(-8, H + 8, 1, -1)}
          {tick(W + 8, H + 8, -1, -1)}
        </svg>
      </div>
      {k < 1 ? <div style={{position: 'absolute', left: -20, right: -20, top: easeOut(k) * H - 2, height: 4, background: '#FFF3D6', boxShadow: `0 0 24px ${AMBER}`}} /> : null}
    </div>
  );
};

const IntelHook: React.FC<{t: number; frame: number; spec: IntroSpec}> = ({t, frame, spec}) => {
  const a = ramp(t, spec.alertAt, spec.alertAt + 0.2);
  const blink = a > 0 && Math.floor((t - spec.alertAt) * 6) % 2 === 0 ? 1 : 0.55;
  const top = Math.max(...spec.intel.map((d) => d.top)) + 300;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {spec.intel.map((d, i) => (
        <IntelPanel key={d.tag} d={d} t={t} frame={frame} i={i} />
      ))}
      {a > 0 ? (
        <div style={{position: 'absolute', left: 90, width: 900, top, height: 84, clipPath: `inset(0 ${(1 - easeOut(a)) * 50}% 0 ${(1 - easeOut(a)) * 50}%)`, background: `repeating-linear-gradient(-45deg, ${AMBER} 0 22px, #0A0A09 22px 44px)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{background: '#0A0A09', color: AMBER, fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 6, padding: '6px 26px', opacity: blink}}>{spec.alert}</div>
        </div>
      ) : null}
    </div>
  );
};

/** Amber embers drifting up behind the emblem while the title holds. */
const EMBERS = Array.from({length: 46}, (_, i) => ({x: 120 + 840 * rnd(i, 1), y0: 1250 * rnd(i, 2), v: 40 + 90 * rnd(i, 3), s: 2 + 5 * rnd(i, 4), w: rnd(i, 5) * 6.28}));
const Embers: React.FC<{t: number; k: number}> = ({t, k}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
    {EMBERS.map((e, i) => {
      const y = 1300 - ((e.y0 + t * e.v) % 1150);
      const x = e.x + 18 * Math.sin(t * 1.3 + e.w);
      const a = Math.min(1, (1300 - y) / 200) * Math.min(1, (y - 150) / 250);
      return <circle key={i} cx={x} cy={y} r={e.s} fill={AMBER} opacity={Math.max(0, a) * 0.55} />;
    })}
  </svg>
);

/** Series title over the darkened map: the issue's 3D icon, PAKSI KUPAS with a light sweep, the chapter line. */
const Title: React.FC<{t: number; frame: number; spec: IntroSpec}> = ({t, frame, spec}) => {
  const k = ramp(t, spec.titleAt - 0.05, spec.titleAt + 0.25);
  if (k <= 0) return null;
  const u = t - spec.titleAt;
  const reveal = easeOut(ramp(u, 0.25, 0.7));
  const sweep = -60 + 220 * ramp(u, 0.5, 1.4);
  const out = ramp(t, spec.dur - 0.32, spec.dur - 0.05);
  return (
    <AbsoluteFill style={{opacity: 1 - out * 0.6}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 40% at 50% 38%, rgba(60,40,0,${0.55 * k}) 0%, rgba(5,5,5,${0.86 * k}) 70%)`}} />
      <Embers t={u} k={k} />
      <AbsoluteFill style={{opacity: k}}>
        <ThreeCanvas width={1080} height={1920} gl={{alpha: true, antialias: true}} camera={{fov: 30, position: [0, 0, 11]}} style={{position: 'absolute', inset: 0}}>
          <Env />
          <ambientLight intensity={0.35} />
          <directionalLight position={[3, 5, 6]} intensity={2.4} />
          <directionalLight position={[-5, -1, -4]} intensity={4} color={AMBER} />
          <Emblem t={u} k={easeOut(ramp(u, 0, 0.5))} label={spec.category.label} Prop={spec.category.Prop} />
        </ThreeCanvas>
      </AbsoluteFill>
      <Slices g={out} frame={frame}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: '#BDBCB6', opacity: ramp(u, 0.2, 0.5)}}>{decode(spec.issue, ramp(u, 0.2, 0.7), frame, 3)}</div>
          <div
            style={{
              fontFamily: STENCIL,
              fontSize: 132,
              letterSpacing: 8,
              lineHeight: 1.05,
              marginTop: 10,
              clipPath: `inset(0 ${(1 - reveal) * 50}% 0 ${(1 - reveal) * 50}%)`,
              backgroundImage: `linear-gradient(100deg, ${C.ink} ${sweep - 14}%, #FFF6DA ${sweep - 4}%, ${AMBER} ${sweep}%, #FFF6DA ${sweep + 4}%, ${C.ink} ${sweep + 14}%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 10px 24px rgba(0,0,0,0.8))',
            }}
          >
            PAKSI KUPAS
          </div>
          <div style={{margin: '18px auto 0', width: `${70 * easeOut(ramp(u, 0.55, 0.9))}%`, height: 6, background: AMBER, boxShadow: `0 0 24px ${AMBER}`}} />
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: AMBER, marginTop: 26, minHeight: 50}}>{decode(spec.chapter, ramp(u, 0.75, 1.35), frame, 9)}</div>
        </div>
      </Slices>
    </AbsoluteFill>
  );
};

export const makeKupasIntro = (spec: IntroSpec): React.FC & {dur: number} => {
  const Intro: React.FC = () => {
    const frame = useCurrentFrame();
    const {fps} = useVideoConfig();
    const t = frame / fps;
    const pose = camAt(spec.cam, t);
    const proj = projector(pose);
    const hud = ramp(t, spec.hookEnd - 0.15, spec.hookEnd + 0.1) * (1 - ramp(t, spec.titleAt - 0.1, spec.titleAt + 0.2));
    const tgt = proj(spec.target[0], spec.target[1]);
    const hooked = 1 - ramp(t, spec.hookEnd - 0.05, spec.hookEnd + 0.1);
    const snapFlash = spec.snaps.map((s) => Math.round(s * fps));
    return (
      <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
        <Globe patches={spec.patches} pose={pose} hl={{}} dim={t < spec.hookEnd ? 0.45 : 1} />
        <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 2px, transparent 2px 4px)'}} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 55% at 50% 40%, rgba(5,5,5,0) 50%, rgba(5,5,5,0.85) 100%)'}} />
        <Hud t={t} frame={frame} spec={spec} alt={pose.alt} lat={pose.lat} lon={pose.lon} k={hud} />
        {tgt.visible ? <Lock x={tgt.x} y={tgt.y} t={t} at={spec.snaps[2] + 0.12} frame={frame} k={hud} /> : null}
        <Dossier t={t} frame={frame} spec={spec} k={hud} />
        {hooked > 0 ? (
          <AbsoluteFill style={{opacity: hooked}}>
            <Slices g={ramp(t, spec.hookEnd - 0.3, spec.hookEnd)} frame={frame}>
              <IntelHook t={t} frame={frame} spec={spec} />
            </Slices>
          </AbsoluteFill>
        ) : null}
        <Title t={t} frame={frame} spec={spec} />
        <Flash at={[...snapFlash, Math.round(spec.titleAt * fps)]} strength={0.3} />
        <Grain opacity={0.12} />
        {spec.cues.map((c, i) => (
          <Sequence key={i} from={Math.round(c.at * fps)}>
            <Audio src={staticFile(`kupas/sfxn/${c.sfx}.mp3`)} volume={c.vol} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  };
  return Object.assign(Intro, {dur: spec.dur});
};
