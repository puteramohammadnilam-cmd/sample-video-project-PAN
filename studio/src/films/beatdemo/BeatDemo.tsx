import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C, LAYOUT, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, blurFor, drift, prog, speedOf} from '../../lib/motion';
import {BeatMap, drops, lastBeat, useBeatMap} from '../../lib/beats';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';

// Beat-sync demo (test only, not for posting). Every cut, stamp and number roll is placed from the beat map of
// "NOMIX (Slowed)" from 0:23.4 (public/beats/nomix_slowed.json, tools/beatmap.py), so the video lands on the beat
// when that sound is added in TikTok from the same point. Facts from research/radar_gst_facts.md.
export const BEAT_DEMO_SLUG = 'nomix_slowed';
export const BEAT_DEMO_S = 14.1;

const NUM = 330;

/** Scene starts from the map: two bars of build, the drop on a bar line, two bars after it. */
const plan = (m: BeatMap) => {
  const beat = 60 / m.bpm;
  const drop = drops(m, 6)[0]?.t;
  const d = m.downbeats;
  const k = drop === undefined ? -1 : d.findIndex((x) => Math.abs(x - drop) < 0.02);
  if (k < 2 || k + 2 >= d.length) throw new Error('beat demo needs a drop on a bar line with two bars either side');
  return {beat, sixAt: d[k - 2], zeroAt: d[k - 1], drop: d[k], kutipAt: d[k + 1], sstAt: d[k + 2]};
};
type Plan = ReturnType<typeof plan>;

const arrive = (t: number, at: number): React.CSSProperties => {
  const k = prog(t, at, at + 0.4, ARRIVE);
  return {opacity: k, transform: `translateY(${30 * (1 - k)}px)`};
};
/** Stamp: lands oversized on the beat and settles with an overshoot. */
const stamp = (t: number, at: number, from = 1.5): number => from - (from - 1) * prog(t, at, at + 0.22, STAMP);

const Kicker: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', top: LAYOUT.labelY, width: W, textAlign: 'center', fontFamily: MONO, fontSize: 32, letterSpacing: 4, color: C.mid}}>{children}</div>
);
const Center: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', ...style}}>{children}</AbsoluteFill>
);
const Sub: React.FC<{children: React.ReactNode; style?: React.CSSProperties; amber?: boolean}> = ({children, style, amber}) => (
  <div style={{fontFamily: amber ? MONO : SANS, fontWeight: amber ? 500 : 600, fontSize: amber ? 44 : 50, letterSpacing: amber ? 3 : -0.5, color: amber ? BRAND.accent : C.ink, marginTop: 28, ...style}}>{children}</div>
);

const Intro: React.FC<{t: number; p: Plan}> = ({t, p}) => (
  <>
    <Kicker>CUKAI JUALAN MALAYSIA</Kicker>
    <Center style={{transform: drift(t)}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: NUM, letterSpacing: -10, color: C.ink, lineHeight: 1}}>GST</div>
      <Sub style={arrive(t, p.sixAt - 3 * p.beat)}>Cukai Barang dan Perkhidmatan</Sub>
    </Center>
  </>
);

const Six: React.FC<{t: number; p: Plan}> = ({t, p}) => (
  <>
    <Kicker>GST</Kicker>
    <Center style={{transform: drift(t)}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: NUM, letterSpacing: -8, color: BRAND.accent, lineHeight: 1, transform: `scale(${stamp(t, p.sixAt)})`}}>6%</div>
      <Sub amber style={arrive(t, p.sixAt + p.beat)}>MULA 1 APRIL 2015</Sub>
    </Center>
  </>
);

const Zero: React.FC<{t: number; p: Plan; fps: number}> = ({t, p, fps}) => {
  const land = p.zeroAt + 2 * p.beat; // the roll lands on beat three
  const value = (x: number) => 6 - 6 * prog(x, p.zeroAt, land, CAMERA);
  const out = prog(t, p.drop - p.beat, p.drop - p.beat + 0.3, LEAVE); // clear the frame one beat before the drop
  return (
    <>
      <Kicker>GST</Kicker>
      <Center style={{opacity: 1 - out, transform: `${drift(t)} translateY(${-80 * out}px)`}}>
        <div style={{display: 'flex', alignItems: 'flex-start', transform: `scale(${t >= land ? stamp(t, land, 1.08) : 1})`}}>
          <RollingNumber value={value(t)} digits={1} size={NUM} blur={blurFor(speedOf(value, t, fps) * NUM, fps)} />
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: NUM, letterSpacing: -8, color: BRAND.accent, lineHeight: 1}}>%</div>
        </div>
        <Sub amber>1 JUN 2018</Sub>
        <Sub>Kadar GST jadi 0%</Sub>
      </Center>
    </>
  );
};

const Sst: React.FC<{t: number; p: Plan}> = ({t, p}) => (
  <>
    <Kicker>DIGANTI</Kicker>
    <Center>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: NUM * 1.25, letterSpacing: -12, color: BRAND.accent, lineHeight: 1, transform: `scale(${stamp(t, p.drop, 1.8)})`}}>SST</div>
      <Sub amber style={arrive(t, p.drop + p.beat)}>MULA 1 SEP 2018</Sub>
      <Sub style={arrive(t, p.drop + 2 * p.beat)}>Cukai Jualan dan Perkhidmatan</Sub>
    </Center>
  </>
);

// Government figures: GST 2017 actual, SST 2025 estimate (PM's written reply in Parliament, Jan 2026).
const ROWS = [
  {label: 'GST 2017', value: 'RM44 bilion', share: 44 / 55.9, amber: false},
  {label: 'SST 2025 (ANGGARAN)', value: 'RM55.9 bilion', share: 1, amber: true},
];
const BAR_W = W - 2 * LAYOUT.gutter;

/** Each bar grows from a bar line and lands on a beat; its figure stamps in on the landing (no counter from RM0). */
const Kutipan: React.FC<{t: number; p: Plan}> = ({t, p}) => {
  const grow: [number, number, (k: number) => number][] = [
    [p.kutipAt, p.kutipAt + p.beat, ARRIVE], // lands on beat two
    [p.sstAt, p.sstAt + 2 * p.beat, CAMERA], // grows through the bar line, lands on beat three
  ];
  return (
    <>
      <Kicker>KUTIPAN SETAHUN</Kicker>
      <div style={{position: 'absolute', left: LAYOUT.gutter, top: 620, width: BAR_W}}>
        {ROWS.map((r, i) => {
          const [a, b, ease] = grow[i];
          const color = r.amber ? BRAND.accent : C.ink;
          return (
            <div key={r.label} style={{marginBottom: 110}}>
              <div style={{fontFamily: MONO, fontSize: 32, letterSpacing: 2, color: C.mid, marginBottom: 18}}>{r.label}</div>
              <div style={{height: 76, width: BAR_W * r.share, background: r.amber ? BRAND.accent : BRAND.muted, transform: `scaleX(${prog(t, a, b, ease)})`, transformOrigin: '0 0'}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, letterSpacing: -2, color, lineHeight: 1, marginTop: 22, height: 84, opacity: t >= b ? 1 : 0, transform: `scale(${stamp(t, b, 1.35)})`, transformOrigin: '0 0'}}>{r.value}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: LAYOUT.captionY, width: W, textAlign: 'center', fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: C.mid}}>
        SUMBER: JAWAPAN BERTULIS PM DI PARLIMEN, JAN 2026
      </div>
    </>
  );
};

/** Demo-only readout: four squares light on each beat, beat one in amber. */
const BeatHud: React.FC<{t: number; m: BeatMap}> = ({t, m}) => {
  const lb = lastBeat(m, t);
  const i = lb === undefined ? -1 : m.beats.indexOf(lb);
  const one = i < 0 ? -1 : m.beats.indexOf(m.downbeats.filter((d) => d <= t + 1e-3).pop() ?? -1);
  const pos = i < 0 || one < 0 ? -1 : (i - one) % m.meter;
  const glow = lb === undefined ? 0 : Math.exp(-(t - lb) / 0.12);
  return (
    <div style={{position: 'absolute', top: 120, right: LAYOUT.gutter, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.dim, marginRight: 10}}>BEAT SYNC DEMO {Math.round(m.bpm)} BPM</div>
      {Array.from({length: m.meter}, (_, k) => (
        <div key={k} style={{width: 26, height: 26, background: k === pos ? (k === 0 ? BRAND.accent : C.ink) : C.line, opacity: k === pos ? 0.35 + 0.65 * glow : 1}} />
      ))}
    </div>
  );
};

export const BeatDemo: React.FC<{clicks?: boolean}> = ({clicks = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = useBeatMap(BEAT_DEMO_SLUG);
  if (!m) return <AbsoluteFill style={{background: C.bg}} />;
  const t = frame / fps;
  const p = plan(m);
  const lb = lastBeat(m, t) ?? 0;
  const pulse = t >= p.drop ? 1 + 0.025 * Math.exp(-(t - lb) / 0.1) : 1; // after the drop the frame kicks with the beat
  const flash = t >= p.drop ? 0.85 * (1 - prog(t, p.drop, p.drop + 0.2)) : 0;
  const scene =
    t < p.sixAt ? <Intro t={t} p={p} /> :
    t < p.zeroAt ? <Six t={t} p={p} /> :
    t < p.drop ? <Zero t={t} p={p} fps={fps} /> :
    t < p.kutipAt ? <Sst t={t} p={p} /> :
    <Kutipan t={t} p={p} />;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {clicks ? <Audio src={staticFile(`beats/${BEAT_DEMO_SLUG}_clicks.wav`)} /> : null}
      <AbsoluteFill style={{transform: `scale(${pulse})`}}>{scene}</AbsoluteFill>
      <div style={{position: 'absolute', top: 112, left: LAYOUT.gutter}}>
        <PaksiLockup height={30} color={C.ink} accent={BRAND.accent} />
      </div>
      <BeatHud t={t} m={m} />
      <AbsoluteFill style={{background: BRAND.accent, opacity: flash}} />
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};
