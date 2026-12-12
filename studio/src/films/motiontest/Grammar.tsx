import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';

// Proposed PAKSI motion grammar, v2 (test only). Literal moves a scrolling viewer reads without explanation:
// a date change = the camera slides along one event timeline; the key number rolls to its new value; stillness
// after each landing; one scene leaves before the next arrives; motion blur only while something moves fast.

// House easing
const ARRIVE = Easing.bezier(0.16, 1, 0.3, 1); // things landing: fast out, soft settle
const LEAVE = Easing.bezier(0.55, 0, 1, 0.45); // things leaving: accelerate away
const CAMERA = Easing.bezier(0.37, 0, 0.63, 1); // camera moves: sine in-out
const STAMP = Easing.bezier(0.34, 1.56, 0.64, 1); // overshoot, stamps only

// Event timeline (not to scale): one node per dated fact.
const NODES = [
  {x: 540, label: '1 APRIL 2015', at: 0.4},
  {x: 1240, label: '1 JUN 2018', at: 5.05},
  {x: 1940, label: '1 SEP 2018', at: 9.6},
];
const RAIL_Y = 1350;
const SLIDE1 = [3.8, 5.2] as const; // 2015 -> Jun 2018
const ROLL = [4.0, 5.0] as const; // 6 rolls down to 0 during the slide
const HUD_OUT = [8.4, 8.8] as const; // the GST number leaves before the camera moves on
const SLIDE2 = [8.45, 9.65] as const; // Jun 2018 -> Sep 2018
const BLUR_WINDOWS: [number, number][] = [[SLIDE1[0], SLIDE1[1]], [HUD_OUT[0], SLIDE2[1]]];
const NUM = 420;

const r = (t: number, a: number, b: number, ease?: (k: number) => number) => {
  const k = interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return ease ? ease(k) : k;
};
const drift = (t: number) => `translate(${Math.sin(t * 0.9) * 4}px, ${Math.cos(t * 0.7) * 3}px)`;

const Odometer: React.FC<{value: number}> = ({value}) => (
  <div style={{height: NUM, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 14%, black 86%, transparent)'}}>
    <div style={{transform: `translateY(${-value * NUM}px)`}}>
      {Array.from({length: 10}, (_, d) => (
        <div key={d} style={{height: NUM, fontFamily: SANS, fontWeight: 800, fontSize: NUM, lineHeight: 1, letterSpacing: -10, color: BRAND.accent}}>{d}</div>
      ))}
    </div>
  </div>
);

/** Rail + event nodes; a node's date turns into an amber chip when the camera arrives. */
const Rail: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', left: 0, top: RAIL_Y, width: 3000}}>
    <div style={{position: 'absolute', left: -400, top: 0, width: 3400, height: 4, background: C.line}} />
    {NODES.map((n) => {
      const k = r(t, n.at, n.at + 0.25, STAMP);
      const on = t >= n.at;
      return (
        <div key={n.label} style={{position: 'absolute', left: n.x - 14, top: -12}}>
          <div style={{width: 28, height: 28, borderRadius: 14, background: on ? BRAND.accent : C.bg, border: `4px solid ${on ? BRAND.accent : C.dim}`, boxShadow: on ? '0 0 30px rgba(255,176,0,0.6)' : 'none'}} />
          <div style={{position: 'absolute', left: 14 - 150, top: 46, width: 300, textAlign: 'center'}}>
            <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, padding: '8px 16px', background: on ? BRAND.accent : 'transparent', color: on ? C.bg : C.mid, transform: `scale(${on ? 1.6 - 0.6 * k : 1})`}}>{n.label}</span>
          </div>
        </div>
      );
    })}
  </div>
);

/** Beats 1–2: "Kadar GST" number, fixed while the timeline slides under it, then leaves before beat 3. */
const GstHud: React.FC<{t: number}> = ({t}) => {
  const out = r(t, HUD_OUT[0], HUD_OUT[1], LEAVE);
  if (out >= 1) return null;
  const value = 6 - 6 * r(t, ROLL[0], ROLL[1], CAMERA); // 6 from frame 0: the opening frame states the right fact
  const settle = r(t, 0, 0.8, ARRIVE);
  const line = r(t, 5.6, 6.1, ARRIVE);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `${drift(t)} translateY(${-90 * out}px)`}}>
      <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 64, letterSpacing: -1, color: C.ink}}>Kadar GST</div>
      <div style={{position: 'absolute', top: 560, left: 319, display: 'flex', alignItems: 'flex-start', gap: 12, transform: `scale(${1.08 - 0.08 * settle})`}}>
        <Odometer value={value} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: 1, color: BRAND.accent, marginTop: 24}}>%</div>
      </div>
      <div style={{position: 'absolute', top: 1040, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 56, letterSpacing: -1, color: C.ink, opacity: line, transform: `translateY(${(1 - line) * 30}px)`}}>Tiga bulan kadar kosong.</div>
    </AbsoluteFill>
  );
};

const BARS = [
  {label: 'GST 2017', sub: '', value: 44, amber: false, dx: -180, at: 10.2},
  {label: 'SST 2025', sub: 'ANGGARAN', value: 55.9, amber: true, dx: 180, at: 10.35},
];
const BAR_MAX = 520;

/** Beat 3: bars stand on the rail at the Sep 2018 node (world space, so they arrive with the camera move). */
const SstBars: React.FC<{t: number}> = ({t}) => (
  <>
    {BARS.map((b) => {
      const k = r(t, b.at, b.at + 0.9, ARRIVE);
      if (k <= 0) return null;
      const h = (BAR_MAX * b.value) / 55.9;
      const x = NODES[2].x + b.dx - 120;
      return (
        <div key={b.label} style={{position: 'absolute', left: x, top: RAIL_Y - h, width: 240, height: h}}>
          <div style={{position: 'absolute', inset: 0, background: b.amber ? BRAND.accent : BRAND.muted, transform: `scaleY(${k})`, transformOrigin: '50% 100%'}} />
          <div style={{position: 'absolute', left: -40, width: 320, bottom: h * k + 16, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -2, lineHeight: 1, color: b.amber ? BRAND.accent : C.ink, opacity: Math.min(1, k * 6)}}>
            RM{(b.value * k).toFixed(b.value % 1 ? 1 : 0)}
            <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 26, letterSpacing: 1, color: C.mid, marginTop: 6}}>BILION</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1, lineHeight: 1.3, color: b.amber ? C.bg : C.ink, opacity: r(t, b.at + 0.4, b.at + 0.7)}}>
            {b.label}
            {b.sub ? <div style={{fontSize: 18}}>{b.sub}</div> : null}
          </div>
        </div>
      );
    })}
  </>
);

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const camX = 700 * r(t, SLIDE1[0], SLIDE1[1], CAMERA) + 700 * r(t, SLIDE2[0], SLIDE2[1], CAMERA);
  const title = r(t, 9.7, 10.25, ARRIVE);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #232321 2px, transparent 2.6px)', backgroundSize: '60px 60px', backgroundPosition: `${-camX * 0.35}px 0px`}} />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-camX}px)`}}>
        <Rail t={t} />
        <SstBars t={t} />
      </div>
      <GstHud t={t} />
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, width: '100%', top: 470, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: -4, color: C.ink, opacity: title, transform: `${drift(t)} translateY(${(1 - title) * 40}px)`}}>
          <span style={{color: BRAND.accent}}>SST</span> ganti GST
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1462, fontFamily: MONO, fontSize: 20, letterSpacing: 1, color: C.mid, opacity: r(t, 11.4, 11.8)}}>SUMBER: JAWAPAN BERTULIS PM DI PARLIMEN, JAN 2026</div>
    </AbsoluteFill>
  );
};

export const GrammarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // ponytail: blur only inside fast-move windows; every sample re-renders the scene, so blurring all 15 s triples render time.
  const fast = BLUR_WINDOWS.some(([a, b]) => t >= a && t <= b);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {fast ? (
        <CameraMotionBlur samples={10} shutterAngle={240}>
          <Scene />
        </CameraMotionBlur>
      ) : (
        <Scene />
      )}
      <div style={{position: 'absolute', top: 244, right: 72, opacity: 0.85}}>
        <PaksiLockup height={30} color={C.ink} accent={BRAND.accent} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1540, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>UJIAN GERAK · BUKAN UNTUK SIARAN</div>
      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
