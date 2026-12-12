import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Line, Slot, TimelineProvider, lerp, useBeat} from '../../lib/timeline';
import {BusGrid, Clock, CostBlocks, Counter, IMG_OFFSET_X, IMG_SCALE, MapRoute, Stamp} from './Graphics';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Chapters, Grain, Rain, StripeWipes, Streak, TEXT_RED, useShake} from './Fx';
import script from './script.json';

// Silent film: no narration, so line timing comes from script.json "dur" (seconds on screen), not audio.
type SilentLine = {id: string; dur: number; img: string; text: string; sub?: string; src?: string; hl?: string[]; style?: 'hook' | 'beat' | 'credits'};
const LINES = script.lines as SilentLine[];
const XF_S = 0.8; // image crossfade
const LOOP_S = 1.4; // last seconds crossfade back into image 01 so the video loops cleanly

export const f1Timeline = (fps: number): {slots: Slot[]; total: number} => {
  let cursor = 0;
  const slots = LINES.map((l) => {
    const start = Math.round(cursor * fps);
    cursor += l.dur;
    return {id: l.id, start, end: Math.round(cursor * fps), line: {id: l.id, text: l.text, label: ''} as Line};
  });
  return {slots, total: Math.round(cursor * fps)};
};
const lineOf = (id: string) => LINES.find((l) => l.id === id)!;

// Slow camera per image: scale range + transform origin (subject centre-lower, so the push never crops it).
const MOVES: Record<string, {s: [number, number]; origin: string; dx?: [number, number]}> = {
  '01': {s: [1.0, 1.1], origin: '55% 70%'},
  '02': {s: [1.0, 1.12], origin: '22% 60%'}, // anchored near Bahrain so its pin stays on screen
  '03': {s: [1.04, 1.12], origin: '55% 68%', dx: [-10, 10]},
  '04': {s: [1.0, 1.08], origin: '50% 62%', dx: [16, -16]},
  '05': {s: [1.08, 1.0], origin: '50% 55%'},
  '06': {s: [1.0, 1.06], origin: '30% 75%', dx: [20, -20]},
  '07': {s: [1.0, 1.1], origin: '45% 70%'},
  '08': {s: [1.02, 1.1], origin: '50% 70%', dx: [-14, 14]},
  '10': {s: [1.0, 1.08], origin: '60% 75%'},
};

type Run = {img: string; start: number; end: number};
const imageRuns = (slots: Slot[]): Run[] =>
  slots.reduce<Run[]>((runs, s) => {
    const img = lineOf(s.id).img;
    const last = runs[runs.length - 1];
    return last && last.img === img ? [...runs.slice(0, -1), {...last, end: s.end}] : [...runs, {img, start: s.start, end: s.end}];
  }, []);

const Photo: React.FC<{img: string; t: number; opacity: number; children?: React.ReactNode}> = ({img, t, opacity, children}) => {
  const m = MOVES[img];
  const s = lerp(m.s[0], m.s[1], t);
  const dx = m.dx ? lerp(m.dx[0], m.dx[1], t) : 0;
  return (
    <AbsoluteFill style={{opacity, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: IMG_OFFSET_X, top: 0, width: 1024 * IMG_SCALE, height: 1536 * IMG_SCALE, transform: `translateX(${dx}px) scale(${s})`, transformOrigin: m.origin}}>
        <div style={{width: 1024, height: 1536, transform: `scale(${IMG_SCALE})`, transformOrigin: '0 0', position: 'relative'}}>
          <Img src={staticFile(`f1sepang/img/${img}.png`)} style={{width: 1024, height: 1536, display: 'block'}} />
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Photos: React.FC<{total: number}> = ({total}) => {
  const {frame, fps, slots} = useBeat();
  const xf = XF_S * fps;
  const runs = imageRuns(slots);
  return (
    <>
      {runs.map((r, i) => {
        const from = i === 0 ? -1 : r.start - xf / 2;
        const to = i === runs.length - 1 ? total + 1 : r.end + xf / 2;
        if (frame < from || frame > to) return null;
        const o = Math.min(
          i === 0 ? 1 : interpolate(frame, [from, from + xf], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          i === runs.length - 1 ? 1 : interpolate(frame, [to - xf, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        );
        const t = interpolate(frame, [r.start, r.end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <Photo key={`${r.img}-${r.start}`} img={r.img} t={t} opacity={o}>
            {r.img === '02' ? <MapRoute /> : null}
          </Photo>
        );
      })}
      {/* loop tail: image 01 at its opening framing, so last frame ≈ first frame */}
      <Photo img="01" t={0} opacity={interpolate(frame, [total - LOOP_S * fps, total - 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </>
  );
};

/** Darkens the frame where graphics sit, and always keeps the text zone dark. */
const Shade: React.FC = () => {
  const {at, end, window} = useBeat();
  const gfx = Math.max(
    window(at('L04', 0.4), end('L06')),
    window(at('L07', 0.2), end('L07')),
    window(at('L08', 0.2), end('L08')),
    window(at('L10', 0.2), end('L10')),
    window(at('L13', 0.6), end('L13')),
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.78) 26%, rgba(5,5,5,0.25) 42%, rgba(5,5,5,0) 55%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0) 22%)'}} />
      <AbsoluteFill style={{background: C.bg, opacity: 0.55 * gfx}} />
    </AbsoluteFill>
  );
};

const SIZE = {hook: 80, beat: 64, body: 52, credits: 30} as const;

type Word = {w: string; punct: string; hl: boolean};

/** Split into words, flag those inside a highlight phrase; trailing punctuation stays ink. */
const toWords = (text: string, hl: string[] = []): Word[] => {
  const ranges = hl.map((ph) => [text.indexOf(ph), text.indexOf(ph) + ph.length]);
  let pos = 0;
  return text.split(' ').map((raw) => {
    const start = text.indexOf(raw, pos);
    pos = start + raw.length;
    const [, w, punct] = raw.match(/^(.*?)([.,?!:]*)$/) ?? [raw, raw, ''];
    return {w, punct, hl: ranges.some(([a, b]) => start < b && start + w.length > a)};
  });
};

/** Consecutive highlighted words wrap as one unit, so "RM40 juta" never splits across lines. */
const groupHighlights = (words: Word[]): {wd: Word; wi: number}[][] =>
  words.reduce<{wd: Word; wi: number}[][]>((groups, wd, wi) => {
    const last = groups[groups.length - 1];
    const joins = last && wd.hl && last[last.length - 1].wd.hl && !last[last.length - 1].wd.punct;
    return joins ? [...groups.slice(0, -1), [...last, {wd, wi}]] : [...groups, [{wd, wi}]];
  }, []);

const STAGGER_S = {hook: 0.07, beat: 0.05, body: 0.028, credits: 0.02} as const;

const Text: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const total = slots[slots.length - 1].end;
  return (
    <AbsoluteFill>
      {slots.map((s) => {
        const l = lineOf(s.id);
        const style = l.style ?? 'body';
        const inF = s.start + (s.start === 0 ? 0.35 * fps : 0.15 * fps);
        const outF = s.end === total ? total - LOOP_S * fps : s.end - 0.12 * fps;
        if (frame < inF - 1 || frame > outF + 1) return null;
        const o = Math.min(
          interpolate(frame, [inF, inF + 0.35 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          interpolate(frame, [outF - 0.3 * fps, outF], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        );
        const credits = style === 'credits';
        const words = toWords(l.text, l.hl);
        const stagger = STAGGER_S[style] * fps;
        const doneF = inF + words.length * stagger + 0.25 * fps;
        const metaO = interpolate(frame, [doneF - 0.1 * fps, doneF + 0.3 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={s.id} style={{position: 'absolute', left: 72, top: 330, width: W - 144, opacity: Math.min(1, o * 4), display: 'flex', flexDirection: 'column', gap: 18}}>
            <div style={{fontFamily: credits ? MONO : SANS, fontWeight: style === 'body' ? 600 : credits ? 400 : 700, fontSize: SIZE[style], lineHeight: credits ? 1.5 : 1.16, letterSpacing: credits ? 0.5 : -0.8, color: C.ink, textWrap: 'balance', textShadow: '0 2px 24px rgba(0,0,0,0.6)'}}>
              {groupHighlights(words).map((grp, gi) => (
                <React.Fragment key={gi}>
                  <span style={{whiteSpace: 'nowrap'}}>
                    {grp.map(({wd, wi}, k) => {
                      const r = interpolate(frame, [inF + wi * stagger, inF + wi * stagger + 0.25 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                      const pop = wd.hl ? interpolate(r, [0, 1], [1.14, 1]) : 1;
                      return (
                        <React.Fragment key={wi}>
                          {k > 0 ? ' ' : null}
                          <span style={{display: 'inline-block', opacity: r * Math.min(1, o), transform: `translateY(${(1 - r) * 18}px) scale(${pop})`, transformOrigin: '0 80%'}}>
                            <span style={{color: wd.hl ? TEXT_RED : undefined}}>{wd.w}</span>
                            {wd.punct}
                          </span>
                        </React.Fragment>
                      );
                    })}
                  </span>{' '}
                </React.Fragment>
              ))}
            </div>
            {l.sub ? <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: TEXT_RED, textTransform: 'uppercase', opacity: metaO * o}}>{l.sub}</div> : null}
            {l.src ? <div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', opacity: metaO * o}}>Sumber: {l.src}</div> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Full lockup on the credits card; gone before the loop crossfade so the last frame still matches the first. */
const EndLogo: React.FC<{total: number}> = ({total}) => {
  const {fps, at, window} = useBeat();
  const o = window(at('L15', 0.3), total - LOOP_S * fps, 0.35);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 72, top: 560, opacity: o}}>
      <PaksiLockup height={90} color={C.ink} />
    </div>
  );
};

const Disclosure: React.FC = () => {
  const {frame, fps} = useBeat();
  const o = interpolate(frame, [0.3 * fps, 0.7 * fps, 2.7 * fps, 3.2 * fps], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 72, top: 700, width: W - 144, fontFamily: MONO, fontSize: 21, lineHeight: 1.5, letterSpacing: 1, color: C.ink, opacity: o * 0.85, textTransform: 'uppercase'}}>
      {script.disclosure}
    </div>
  );
};

type Cue = {line: string; at: number; sfx: string; vol: number};
// Volumes are relative to loudness-normalised clips in public/f1sepang/sfxn (about -16 LUFS each).
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'drone_low', vol: 0.35},
  {line: 'L01', at: 0.3, sfx: 'engine_passby', vol: 0.9},
  {line: 'L01', at: 0.35, sfx: 'streak', vol: 0.4},
  {line: 'L02', at: -0.3, sfx: 'stripe_wipe', vol: 0.5},
  {line: 'L02', at: 0.2, sfx: 'paper_slide', vol: 0.5},
  {line: 'L02', at: 0.9, sfx: 'map_tick', vol: 0.45},
  {line: 'L03', at: -2.56, sfx: 'riser', vol: 0.55},
  {line: 'L03', at: -0.25, sfx: 'stripe_wipe', vol: 0.45},
  {line: 'L03', at: 0, sfx: 'bass_hit', vol: 0.9},
  {line: 'L04', at: 1.2, sfx: 'coin_click', vol: 1},
  {line: 'L04', at: 4.5, sfx: 'stamp', vol: 1},
  {line: 'L05', at: -0.3, sfx: 'whoosh', vol: 0.3},
  {line: 'L05', at: 0.3, sfx: 'ratchet', vol: 0.45},
  {line: 'L05', at: 1.4, sfx: 'coin_click', vol: 0.8},
  {line: 'L06', at: 0.3, sfx: 'typewriter', vol: 0.4},
  {line: 'L07', at: -0.3, sfx: 'stripe_wipe', vol: 0.5},
  {line: 'L07', at: 0, sfx: 'crowd_swell', vol: 0.55},
  {line: 'L07', at: 0.6, sfx: 'counter_roll', vol: 0.4},
  {line: 'L08', at: 0.2, sfx: 'airbrake', vol: 0.5},
  {line: 'L09', at: -0.3, sfx: 'whoosh', vol: 0.3},
  {line: 'L09', at: 0, sfx: 'crowd_murmur', vol: 0.5},
  {line: 'L10', at: 0.3, sfx: 'clock_tick', vol: 0.6},
  {line: 'L11', at: 0.2, sfx: 'whistle', vol: 0.35},
  {line: 'L11', at: 1.0, sfx: 'traffic_flow', vol: 0.45},
  {line: 'L13', at: -0.3, sfx: 'stripe_wipe', vol: 0.5},
  {line: 'L13', at: 0, sfx: 'bass_hit', vol: 0.6},
  {line: 'L13', at: 1.0, sfx: 'coin_click', vol: 0.9},
  {line: 'L14', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L14', at: 0, sfx: 'engine_idle', vol: 0.45},
  {line: 'L15', at: 1.5, sfx: 'drone_low', vol: 0.3},
];

const Sound: React.FC<{total: number}> = ({total}) => {
  const {fps, at} = useBeat();
  const duck = (f: number, line: string, lenS: number) =>
    interpolate(f, [at(line, -0.3), at(line, 0), at(line, lenS), at(line, lenS + 0.8)], [1, 0.12, 0.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const musicVol = (f: number) =>
    0.3 *
    interpolate(f, [0, 1.2 * fps, total - 2.2 * fps, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) *
    duck(f, 'L03', 2.2) *
    duck(f, 'L10', 4.5) *
    duck(f, 'L14', 3.5);
  return (
    <>
      <Audio src={staticFile('f1sepang/music_n.mp3')} volume={musicVol} />
      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at(c.line, c.at)))} layout="none">
          <Audio src={staticFile(`f1sepang/sfxn/${c.sfx}.mp3`)} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};

/** Image + graphics layers that shake on impacts; text stays steady so it can be read. */
const ShakeLayer: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{transform: useShake()}}>{children}</AbsoluteFill>;

const Scene: React.FC<{total: number}> = ({total}) => (
  <AbsoluteFill style={{background: C.bg}}>
    <ShakeLayer>
      <Photos total={total} />
      <Rain total={total} />
      <Shade />
      <Streak />
      <CostBlocks />
      <Stamp />
      <Counter />
      <BusGrid />
      <Clock />
    </ShakeLayer>
    <Text />
    <Disclosure />
    <Chapters />
    <div style={{position: 'absolute', top: 244, right: 72, opacity: 0.8}}>
      <PaksiLockup height={30} color={C.ink} />
    </div>
    <EndLogo total={total} />
    <StripeWipes />
    <Grain />
    <Sound total={total} />
  </AbsoluteFill>
);

export const F1Film: React.FC<{fps: number}> = ({fps}) => {
  const {slots, total} = f1Timeline(fps);
  return (
    <TimelineProvider slots={slots}>
      <Scene total={total} />
    </TimelineProvider>
  );
};
