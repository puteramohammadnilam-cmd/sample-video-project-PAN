import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile} from 'remotion';
import {BeatMap, fromStart, useBeatMap} from '../../lib/beats';
import {BRAND, C, LABEL_PX, W} from '../../lib/theme';
import {KitSpec, kitCues, kitSound, sfxFile} from '../../lib/sfxKit';
import {MONO, SANS} from '../../lib/fonts';
import {Line, Slot, TimelineProvider, useBeat} from '../../lib/timeline';
import {PaksiLockup} from '../PaksiLogo';
import {BgGrid, Flash, Grain, Hit, StripeWipe, useShake} from '../fx';
import {FOLLOW_TAP_AT, FollowCard, FollowPill} from './Follow';
import {SeriesLabel, SeriesTag} from '../SeriesLabel';
import {ARRIVE, LEAVE, blurFor, drift, prog, speedOf} from '../../lib/motion';
import {DirBlur} from '../motion/DirBlur';
import {EventRail, RailNode, useRailCam} from './EventRail';
import {MarkWipe} from './MarkWipe';

/**
 * PAKSI silent-film engine (no narrator): kinetic text, a transition on every line, chapter wipes,
 * per-number SFX, shake/flash on impacts. A film supplies its script, graphics per line and its sound map.
 */
export type Style = 'hook' | 'body' | 'credits' | 'none'; // 'none': the line's graphic carries its own text (e.g. a clip with subtitles)
/** Motion grammar only: slide = the date changes (camera pans), step = next fact (old leaves, new arrives), cut = hard cut. */
export type Move = 'slide' | 'step' | 'cut';
/** reveal (grammar only): music and SFX hush to near silence for ~0.3 s before the line lands, then a hit (sfxn/impact). */
export type SilentLine = {id: string; dur: number; text: string; hl?: string[]; src?: string; style?: Style; viz: string; move?: Move; reveal?: true};
export type SilentScript = {lines: SilentLine[]; chapters: {from: string; label: string}[]; disclosure: string};
export type Cue = {line: string; at: number; sfx: string; vol: number};
export type Impact = {line: string; at: number; amp: number; flash?: boolean};
export type Duck = {line: string; from: number; to: number; level?: number}; // level: music gain while ducked (default 0.15; 0 = silence)
/** Static title card before line 1 (the platform cover frame); the film itself starts after it. */
/** label: series + topic chip top right, for the profile grid (new posts from 16 Oct 2026); top (px, default 268) moves it below a face box. */
/** at 'end': the card is the last frames instead (silent), so the film opens on motion and the card is still there for TikTok's cover picker. */
export type CoverConfig = {component: React.FC; seconds: number; sfx?: string; label?: SeriesTag & {top?: number}; at?: 'end'};
export type SilentConfig = {
  /** Sound kit, new posts only (4 Nov 2026): every cue comes from the Tactical or Stealth pool. Unset = the film's audioDir sounds. */
  kit?: KitSpec;
  script: SilentScript;
  viz: Record<string, React.FC<{id: string}>>;
  cues: Cue[];
  impacts: Impact[];
  ducks: Duck[];
  audioDir: string; // public/<audioDir>/music_n.mp3 and sfxn/*.mp3 (whip, shutter required)
  backdrop?: React.FC; // optional layer behind the lines (e.g. a photo for the hook)
  cover?: CoverConfig;
  /** Follow call-to-action: end card in the credits line + a mid-film pill on the corner logo. handle e.g. '@paksi.my' (default shows 'Cari “PAKSI”'). */
  follow?: {handle?: string; midLine?: string; midAt?: number};
  /** Lines that carry their own full-frame chrome (e.g. a series intro): the corner logo hides while they play. */
  bare?: string[];
  /** Series tag above the chapter row, e.g. 'PAKSI KUPAS: PISA, BAHAGIAN 1 DARI 4' (hidden on bare lines). */
  series?: string;
  /** New films from 7 Nov 2026: source line, chapter label, series tag, disclosure and follow pill at the 22 px label floor. Unset = the original sizes. */
  floor?: true;
  /** 'grammar' = PAKSI motion grammar (16 Oct 2026, new films only): moves by meaning, one scene at a time, stillness drift, house easing, blur by speed. Unset = the original line transitions. */
  motion?: 'grammar';
  /** Grammar only: dated lines on an event rail; each node after the first slides the camera when its line starts. */
  timeline?: RailNode[];
  /** Grammar only (opt-in): no mark wipe at chapter breaks, and a chapter-start line may set its own `move` (slide/step) instead of always cutting.
   * For films that keep one moving plate under every beat, where a chapter change is a card sliding over it (Pusat Data, 10 Nov 2026). */
  noWipe?: true;
  /** Grammar only. Beat sync to the sound the user adds in TikTok (memory paksi-beat-sync): map = public/beats/<map>.json from
   * tools/beatmap.py, start = where the sound starts in the song if not the map's own start. Line starts move to the nearest
   * beat (±0.25 s); reveal lines, slides and chapter starts prefer a bar line or the drop (±0.5 s). No line loses more than
   * 0.25 s and the total length stays the same, so the Root registration does not change. */
  beats?: {map: string; start?: number};
};

const ACCENT = BRAND.accent;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Slots are relative to the start of line 1; `total` also counts the cover, if any (coverS), wherever it sits (start or end). */
export const silentTimeline = (lines: SilentLine[], fps: number, coverS = 0): {slots: Slot[]; total: number} => {
  let cursor = 0;
  const slots = lines.map((l) => {
    const start = Math.round(cursor * fps);
    cursor += l.dur;
    return {id: l.id, start, end: Math.round(cursor * fps), line: {id: l.id, text: l.text, label: ''} as Line};
  });
  return {slots, total: Math.round(cursor * fps) + Math.round(coverS * fps)};
};

// ---------- kinetic text ----------
type Word = {w: string; punct: string; hl: boolean; phrase: number}; // phrase = index into hl[], -1 if none
const toWords = (text: string, hl: string[] = []): Word[] => {
  const ranges = hl.map((ph) => [text.indexOf(ph), text.indexOf(ph) + ph.length]);
  let pos = 0;
  return text.split(' ').map((raw) => {
    const start = text.indexOf(raw, pos);
    pos = start + raw.length;
    const [, w, punct] = raw.match(/^(.*?)([.,?!:;]*)$/) ?? [raw, raw, ''];
    const phrase = ranges.findIndex(([a, b]) => start < b && start + w.length > a);
    return {w, punct, hl: phrase >= 0, phrase};
  });
};
/** Words of the same highlight phrase wrap and get boxed as one unit (commas inside a phrase stay inside). */
const groups = (words: Word[]) =>
  words.reduce<{wd: Word; wi: number}[][]>((acc, wd, wi) => {
    const last = acc[acc.length - 1];
    const joins = last && wd.hl && last[last.length - 1].wd.phrase === wd.phrase;
    return joins ? [...acc.slice(0, -1), [...last, {wd, wi}]] : [...acc, [{wd, wi}]];
  }, []);

const STAGGER_S: Record<Style, number> = {hook: 0.08, body: 0.026, credits: 0.015, none: 0};

/** Words rise in one by one; highlighted groups get an amber box that sweeps in behind them. pre: words already in (the box still sweeps). */
const Words: React.FC<{l: SilentLine; inF: number; pre?: boolean}> = ({l, inF, pre}) => {
  const {frame, fps} = useBeat();
  const stagger = STAGGER_S[l.style ?? 'body'] * fps;
  return (
    <>
      {groups(toWords(l.text, l.hl)).map((grp, gi) => {
        const isHl = grp[0].wd.hl;
        const lastWi = grp[grp.length - 1].wi;
        const box = isHl ? interpolate(frame, [inF + lastWi * stagger + 0.1 * fps, inF + lastWi * stagger + 0.32 * fps], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}) : 0;
        return (
          <React.Fragment key={gi}>
            <span style={{position: 'relative', whiteSpace: 'nowrap', display: 'inline-block', zIndex: 0}}>
              {isHl ? <span style={{position: 'absolute', left: '-0.12em', right: '-0.12em', top: '0.06em', bottom: '-0.02em', background: ACCENT, transform: `scaleX(${box})`, transformOrigin: '0 50%', zIndex: -1}} /> : null}
              {grp.map(({wd, wi}, k) => {
                const r = pre ? 1 : interpolate(frame, [inF + wi * stagger, inF + wi * stagger + 0.22 * fps], [0, 1], clamp);
                return (
                  <React.Fragment key={wi}>
                    {k > 0 ? ' ' : null}
                    <span style={{display: 'inline-block', opacity: r, transform: `translateY(${(1 - r) * 22}px)`, color: isHl ? (box > 0.5 ? C.bg : ACCENT) : undefined}}>{wd.w}</span>
                    <span style={{opacity: r}}>{wd.punct}</span>
                  </React.Fragment>
                );
              })}
            </span>{' '}
          </React.Fragment>
        );
      })}
    </>
  );
};

/** Hook line with a kicker + a giant slammed highlight (viz "slam"). */
const Slam: React.FC<{l: SilentLine; s: Slot}> = ({l, s}) => {
  const {frame, fps} = useBeat();
  const big = l.hl?.[0] ?? '';
  const kicker = l.text.slice(0, l.text.indexOf(big)).trim();
  const kIn = interpolate(frame, [s.start + 0.05 * fps, s.start + 0.35 * fps], [0, 1], clamp);
  const slam = interpolate(frame, [s.start + 0.55 * fps, s.start + 0.72 * fps], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
  const bigSize = Math.min(205, Math.floor((W - 144) / (big.length * 0.6))); // keep e.g. "RM1,600?" inside the frame
  return (
    <div style={{position: 'absolute', left: 72, top: 560, width: W - 144}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 70, color: C.ink, opacity: kIn, transform: `translateY(${(1 - kIn) * 20}px)`, letterSpacing: -1}}>{kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: bigSize, lineHeight: 1, color: ACCENT, letterSpacing: -6, marginTop: 10, opacity: slam > 0 ? 1 : 0, transform: `scale(${2.2 - 1.2 * slam})`, transformOrigin: '0 60%'}}>{big}</div>
    </div>
  );
};

/** The line's words, source and (on the credits line) the follow card. Shared by both motion modes. */
const LineText: React.FC<{cfg: SilentConfig; l: SilentLine; style: Style; inF: number; s: Slot; pre?: boolean}> = ({cfg, l, style, inF, s, pre}) => {
  const {frame, fps} = useBeat();
  return (
    <div style={{position: 'absolute', left: 72, top: style === 'hook' ? 620 : 330, width: W - 144, display: 'flex', flexDirection: 'column', gap: 18}}>
      <div style={{fontFamily: style === 'credits' ? MONO : SANS, fontWeight: style === 'hook' ? 800 : style === 'credits' ? 400 : 700, fontSize: style === 'hook' ? 100 : style === 'credits' ? 30 : 54, lineHeight: style === 'credits' ? 1.5 : 1.12, letterSpacing: style === 'credits' ? 0.5 : style === 'hook' ? -2.5 : -1, color: C.ink, textWrap: 'balance'}}>
        <Words l={l} inF={inF} pre={pre} />
      </div>
      {l.src ? <div style={{fontFamily: MONO, fontSize: cfg.floor ? LABEL_PX : 19, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', opacity: interpolate(frame, [inF + 0.6 * fps, inF + 1 * fps], [0, 1], clamp)}}>Sumber: {l.src}</div> : null}
      {style === 'credits' ? <FollowCard t={(frame - s.start) / fps} handle={cfg.follow?.handle} /> : null}
    </div>
  );
};
const l_style = (l: SilentLine): Style => l.style ?? 'body';

const moveFor = (cfg: SilentConfig, i: number): Move => {
  const l = cfg.script.lines[i];
  if (i === 0) return 'cut';
  if (cfg.script.chapters.some((c) => c.from === l.id) && !(cfg.noWipe && l.move)) return 'cut';
  if (l.move) return l.move;
  return cfg.timeline?.slice(1).some((n) => n.line === l.id) ? 'slide' : 'step';
};

const STEP_IN_S = 0.45;
const STEP_OUT_S = 0.25;
const SLIDE_IN_S = 0.55;
const SLIDE_OUT_S = 0.45;

/** Grammar line: leaves completely before the next arrives; slides pan sideways (blurred by speed), steps rise. */
const GrammarLineLayer: React.FC<{cfg: SilentConfig; s: Slot; i: number; isLast: boolean}> = ({cfg, s, i, isLast}) => {
  const {frame, fps} = useBeat();
  if (frame < s.start || frame >= s.end) return null;
  const t = frame / fps;
  const [a, b] = [s.start / fps, s.end / fps];
  const mIn = moveFor(cfg, i);
  const mOut: Move = isLast ? 'cut' : moveFor(cfg, i + 1);
  const xAt = (u: number) =>
    (mIn === 'slide' ? 0.35 * W * (1 - prog(u, a, a + SLIDE_IN_S, ARRIVE)) : 0) - (mOut === 'slide' ? 0.6 * W * prog(u, b - SLIDE_OUT_S, b, LEAVE) : 0);
  const yAt = (u: number) => (mIn === 'step' ? 40 * (1 - prog(u, a, a + STEP_IN_S, ARRIVE)) : 0) - (mOut === 'step' ? 60 * prog(u, b - STEP_OUT_S, b, LEAVE) : 0);
  const inK = mIn === 'cut' ? 1 : prog(t, a, a + (mIn === 'slide' ? SLIDE_IN_S : STEP_IN_S));
  const outK = isLast ? prog(t, b - 0.6, b - 0.2) : mOut === 'cut' ? 0 : prog(t, b - (mOut === 'slide' ? SLIDE_OUT_S : STEP_OUT_S), b, LEAVE);
  const style = l_style(cfg.script.lines[i]);
  const l = cfg.script.lines[i];
  const Viz = cfg.viz[l.viz];
  const inF = s.start + 0.12 * fps;
  return (
    <DirBlur x={blurFor(speedOf(xAt, t, fps), fps)} style={{position: 'absolute', inset: 0, opacity: Math.min(Math.min(1, inK * 3), 1 - outK), transform: `translate(${xAt(t)}px, ${yAt(t)}px) ${drift(t)}`}}>
      {Viz ? <Viz id={s.id} /> : null}
      {style === 'none' ? null : l.viz === 'slam' ? (
        <Slam l={l} s={s} />
      ) : (
        // the film's first frame (no cover in front) must already carry the fact
        <LineText cfg={cfg} l={l} style={style} inF={inF} s={s} pre={i === 0 && (!cfg.cover || cfg.cover.at === 'end')} />
      )}
    </DirBlur>
  );
};

type Trans = 'whip' | 'rise' | 'zoom' | 'cut';
const IN_S = 0.3;
const OUT_S = 0.2;

const LineLayer: React.FC<{cfg: SilentConfig; s: Slot; i: number; isLast: boolean}> = (props) => (props.cfg.motion === 'grammar' ? <GrammarLineLayer {...props} /> : <ClassicLineLayer {...props} />);

const ClassicLineLayer: React.FC<{cfg: SilentConfig; s: Slot; i: number; isLast: boolean}> = ({cfg, s, i, isLast}) => {
  const {frame, fps} = useBeat();
  if (frame < s.start || frame >= s.end) return null;
  const lines = cfg.script.lines;
  const chapterIds = cfg.script.chapters.map((c) => c.from);
  const transFor = (idx: number, id: string): Trans => (idx === 0 || chapterIds.includes(id) ? 'cut' : (['whip', 'rise', 'zoom'] as const)[idx % 3]);
  const l = lines[i];
  const tIn = transFor(i, s.id);
  const nextId = lines[i + 1]?.id;
  const tOut: Trans = isLast || !nextId ? 'cut' : transFor(i + 1, nextId);
  const enter = interpolate(frame, [s.start, s.start + IN_S * fps], [0, 1], {...clamp, easing: Easing.bezier(0.2, 1.3, 0.4, 1)});
  const exit = isLast ? interpolate(frame, [s.end - 0.6 * fps, s.end - 0.2 * fps], [0, 1], clamp) : interpolate(frame, [s.end - OUT_S * fps, s.end], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  // in: arrives from the right / below / larger; out: leaves to the left / above / smaller
  const xf = (t: Trans, k: number, phase: 'in' | 'out') => {
    const d = phase === 'in' ? 1 : -1;
    if (t === 'whip') return `translateX(${d * k * W * 0.9}px) skewX(${-d * 10 * k}deg)`;
    if (t === 'rise') return `translateY(${d * k * 240}px)`;
    if (t === 'zoom') return `scale(${phase === 'in' ? 1 + 0.3 * k : 1 - 0.2 * k})`;
    return '';
  };
  const transform = `${xf(tIn, 1 - enter, 'in')} ${xf(tOut, exit, 'out')}`.trim() || 'none';
  const opacity = Math.min(tIn === 'cut' ? 1 : enter * 1.5, tOut === 'cut' && !isLast ? 1 : 1 - exit);
  const style = l.style ?? 'body';
  const Viz = cfg.viz[l.viz];
  const inF = s.start + 0.12 * fps;
  return (
    <AbsoluteFill style={{transform, opacity}}>
      {Viz ? <Viz id={s.id} /> : null}
      {style === 'none' ? null : l.viz === 'slam' ? (
        <Slam l={l} s={s} />
      ) : (
        <LineText cfg={cfg} l={l} style={style} inF={inF} s={s} />
      )}
    </AbsoluteFill>
  );
};

/** "02 / 04 · LABEL" + progress segments. */
const Chapters: React.FC<{cfg: SilentConfig}> = ({cfg}) => {
  const {frame, at, window} = useBeat();
  const ch = cfg.script.chapters;
  const endId = cfg.script.lines[cfg.script.lines.length - 1].id;
  return (
    <>
      {ch.map((c, i) => {
        const from = at(c.from);
        const to = at(ch[i + 1]?.from ?? endId);
        const o = window(from + 8, to, 0.25);
        if (o <= 0) return null;
        const within = interpolate(frame, [from, to], [0, 1], clamp);
        return (
          <div key={c.from} style={{position: 'absolute', left: 72, top: 244, opacity: o}}>
            <div style={{fontFamily: MONO, fontSize: cfg.floor ? LABEL_PX : 20, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>
              <span style={{color: ACCENT}}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{color: C.mid}}> / {String(ch.length).padStart(2, '0')} · </span>
              {c.label}
            </div>
            <div style={{display: 'flex', gap: 6, marginTop: 10}}>
              {ch.map((_, j) => (
                <div key={j} style={{width: 44, height: 4, background: C.dim, overflow: 'hidden'}}>
                  <div style={{width: '100%', height: '100%', background: j < i ? C.ink : ACCENT, transform: `scaleX(${j < i ? 1 : j === i ? within : 0})`, transformOrigin: '0 0'}} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

const SeriesTag: React.FC<{cfg: SilentConfig}> = ({cfg}) => {
  const {active} = useBeat();
  if (!cfg.series || cfg.bare?.includes(active.id)) return null;
  return (
    <div style={{position: 'absolute', left: 72, top: 204, fontFamily: MONO, fontSize: cfg.floor ? LABEL_PX : 19, letterSpacing: 2, color: C.bg, background: ACCENT, padding: '3px 10px', textTransform: 'uppercase'}}>{cfg.series}</div>
  );
};

const PILL_S = 3.2;
/** Top-right lockup; once per film (default: 1 s into the third chapter) it becomes a follow pill. */
const CornerLogo: React.FC<{cfg: SilentConfig}> = ({cfg}) => {
  const {frame, fps, at, active} = useBeat();
  const ch = cfg.script.chapters;
  if (cfg.bare?.includes(active.id)) return null;
  const line = cfg.follow?.midLine ?? (ch[2] ?? ch[1] ?? ch[0])?.from;
  const t = line ? (frame - at(line, cfg.follow?.midAt ?? 1)) / fps : -1;
  const pill = t >= 0 && t < PILL_S;
  return (
    <div style={{position: 'absolute', top: pill ? 232 : 244, right: pill ? 60 : 72, opacity: pill ? 1 : 0.85}}>
      {pill ? <FollowPill t={t} dur={PILL_S} floor={cfg.floor} /> : <PaksiLockup height={30} color={C.ink} accent={ACCENT} />}
    </div>
  );
};

const Disclosure: React.FC<{text: string; floor?: boolean}> = ({text, floor}) => {
  const {frame, fps} = useBeat();
  const o = interpolate(frame, [0.3 * fps, 0.7 * fps, 2.8 * fps, 3.3 * fps], [0, 1, 1, 0], clamp);
  if (o <= 0 || !text) return null;
  return <div style={{position: 'absolute', left: 72, top: 1390, width: W - 144, fontFamily: MONO, fontSize: floor ? LABEL_PX : 21, letterSpacing: 1, color: C.ink, opacity: o * 0.8, textTransform: 'uppercase'}}>{text}</div>;
};

const HUSH_S = 0.3;
const HUSH_GAIN = 0.04;

const Sound: React.FC<{cfg: SilentConfig; total: number; noMusic?: boolean}> = ({cfg, total, noMusic}) => {
  const {fps, at} = useBeat();
  const chapterIds = cfg.script.chapters.map((c) => c.from);
  // Every line change gets its own sound: shutter on chapter wipes, whip on the rest.
  // Grammar: sound follows the move, so only slides whoosh; steps stay quiet.
  const transitionCues: Cue[] = cfg.script.lines.slice(1).flatMap((l, k) => {
    if (chapterIds.includes(l.id)) return [{line: l.id, at: -0.3, sfx: 'shutter', vol: 0.5}];
    if (cfg.motion !== 'grammar') return [{line: l.id, at: -0.12, sfx: 'whip', vol: 0.4}];
    return moveFor(cfg, k + 1) === 'slide' ? [{line: l.id, at: -0.3, sfx: 'whip', vol: 0.3}] : [];
  });
  const credits = cfg.script.lines.find((l) => l.style === 'credits');
  const followCues: Cue[] = credits ? [{line: credits.id, at: FOLLOW_TAP_AT, sfx: 'ping', vol: 0.55}] : [];
  const duck = (f: number, d: Duck) => interpolate(f, [at(d.line, d.from - 0.3), at(d.line, d.from), at(d.line, d.to), at(d.line, d.to + 0.8)], [1, d.level ?? 0.15, d.level ?? 0.15, 1], clamp);
  // Grammar reveals: hush before the line lands, hit on it. Music comes back over backS; SFX at once.
  const reveals = cfg.motion === 'grammar' ? cfg.script.lines.filter((l) => l.reveal).map((l) => at(l.id)) : [];
  const hush = (f: number, backS: number) => reveals.reduce((v, r) => v * interpolate(f, [r - (HUSH_S + 0.12) * fps, r - HUSH_S * fps, r, r + backS * fps], [1, HUSH_GAIN, HUSH_GAIN, 1], clamp), 1);
  const musicVol = (f: number) => cfg.ducks.reduce((v, d) => v * duck(f, d), 0.32 * interpolate(f, [0, 0.8 * fps, total - 2 * fps, total], [0, 1, 1, 0], clamp)) * hush(f, 0.5);
  return (
    <>
      {noMusic ? null : <Audio src={staticFile(`${cfg.audioDir}/music_n.mp3`)} volume={musicVol} />}
      {kitCues([...cfg.cues, ...transitionCues, ...followCues], cfg.kit).map((c, i) => {
        const from = Math.max(0, Math.round(at(c.line, c.at)));
        return (
          <Sequence key={i} from={from} layout="none">
            <Audio src={staticFile(sfxFile(c.sfx, `${cfg.audioDir}/sfxn/${c.sfx}.mp3`))} volume={reveals.length ? (f: number) => c.vol * hush(f + from, 0.02) : c.vol} />
          </Sequence>
        );
      })}
      {reveals.map((r) => (
        <Sequence key={`reveal${r}`} from={Math.round(r)} layout="none">
          <Audio src={staticFile(cfg.kit ? sfxFile(kitSound('impact', cfg.kit), '') : `${cfg.audioDir}/sfxn/impact.mp3`)} volume={0.7} />
        </Sequence>
      ))}
    </>
  );
};

const Scene: React.FC<{cfg: SilentConfig; total: number; noMusic?: boolean}> = ({cfg, total, noMusic}) => {
  const {slots, at} = useBeat();
  const hits: Hit[] = cfg.impacts.map((h) => ({at: at(h.line, h.at), amp: h.amp}));
  const shake = useShake(hits);
  const Backdrop = cfg.backdrop;
  const {camX} = useRailCam(cfg.motion === 'grammar' ? cfg.timeline : undefined);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <BgGrid panX={camX * 0.35} />
      {Backdrop ? <Backdrop /> : null}
      <AbsoluteFill style={{transform: shake}}>
        {slots.map((s, i) => (
          <LineLayer key={s.id} cfg={cfg} s={s} i={i} isLast={i === slots.length - 1} />
        ))}
      </AbsoluteFill>
      {cfg.motion === 'grammar' && cfg.timeline ? <EventRail nodes={cfg.timeline} /> : null}
      <Chapters cfg={cfg} />
      <SeriesTag cfg={cfg} />
      <Disclosure text={cfg.script.disclosure} floor={cfg.floor} />
      <CornerLogo cfg={cfg} />
      {/* grammar: the mark wipe at chapter breaks only, so line 1 is on screen from its first frame */}
      {cfg.motion === 'grammar'
        ? cfg.noWipe
          ? null
          : cfg.script.chapters.filter((c) => c.from !== slots[0].id).map((c) => <MarkWipe key={c.from} at={at(c.from)} />)
        : cfg.script.chapters.map((c) => <StripeWipe key={c.from} at={at(c.from)} accent={ACCENT} />)}
      <Flash at={cfg.impacts.filter((h) => h.flash).map((h) => at(h.line, h.at))} strength={0.28} />
      <Grain opacity={0.08} />
      <Sound cfg={cfg} total={total} noMusic={noMusic} />
    </AbsoluteFill>
  );
};

const NUDGE_S = 0.25; // a line start moves to a beat within this; no line gets shorter than its script by more than this
const KEY_NUDGE_S = 0.5; // reveal, slide and chapter starts: bar line or drop within this

/** Line durations with each line start (after the first) moved onto the beat, as video time = lead + line time.
 * A small Viterbi over each start's candidates (stay, beat, bar line or drop) so the reading-time rule holds for every line. */
export const beatLines = (cfg: SilentConfig, m: BeatMap, lead: number): SilentLine[] => {
  const lines = cfg.script.lines;
  const starts = lines.map((_, i) => lines.slice(0, i).reduce((a, l) => a + l.dur, 0));
  const end = starts[lines.length - 1] + lines[lines.length - 1].dur;
  const chapterIds = cfg.script.chapters.map((c) => c.from);
  const cands = (i: number): {d: number; cost: number}[] => {
    const v = lead + starts[i];
    const near = (grid: number[], win: number) => grid.filter((b) => Math.abs(b - v) <= win).map((b) => b - v);
    const key = lines[i].reveal || moveFor(cfg, i) === 'slide' || chapterIds.includes(lines[i].id);
    const drops = m.drops.map((x) => x.t);
    return [
      {d: 0, cost: key ? 2 : 1},
      ...near(m.beats, NUDGE_S).map((d) => ({d, cost: (key ? 1 : 0) + Math.abs(d)})),
      ...(key ? near(m.downbeats, KEY_NUDGE_S).map((d) => ({d, cost: 0.5 * Math.abs(d)})) : []),
      ...(lines[i].reveal ? near(drops, KEY_NUDGE_S).map((d) => ({d, cost: 0.2 * Math.abs(d)})) : []),
    ];
  };
  // best[j] = cheapest path to candidate j of the current start; line i-1 may lose at most NUDGE_S: d_i - d_(i-1) >= -NUDGE_S
  type Step = {d: number; cost: number; path: number[]};
  const fit = (prev: number, d: number) => d - prev >= -NUDGE_S - 1e-9;
  const last = lines.slice(1).reduce<Step[]>(
    (prev, _, k) =>
      cands(k + 1).flatMap((c) => {
        const from = prev.filter((p) => fit(p.d, c.d)).sort((a, b) => a.cost - b.cost)[0];
        return from ? [{d: c.d, cost: from.cost + c.cost, path: [...from.path, c.d]}] : [];
      }),
    [{d: 0, cost: 0, path: [0]}],
  );
  const best = last.filter((p) => fit(p.d, 0)).sort((a, b) => a.cost - b.cost)[0]; // the end stays put
  const at = [...starts.map((s, i) => s + best.path[i]), end];
  return lines.map((l, i) => ({...l, dur: at[i + 1] - at[i]}));
};

/** Build a film component from a config. Register with silentTimeline(cfg.script.lines, FPS, cfg.cover?.seconds).total frames. */
/** noMusic: drop the music bed (SFX and clips stay) so a licensed in-app sound can be added on TikTok/IG. Render with --props '{"fps":60,"noMusic":true}'. */
export const makeSilentFilm = (cfg: SilentConfig): React.FC<{fps: number; noMusic?: boolean}> => {
  if (cfg.beats && cfg.motion !== 'grammar') throw new Error("SilentConfig.beats needs motion: 'grammar'");
  const Film: React.FC<{fps: number; noMusic?: boolean; lines?: SilentLine[]}> = ({fps, noMusic, lines = cfg.script.lines}) => {
    const {slots, total} = silentTimeline(lines, fps);
    const coverF = cfg.cover ? Math.round(cfg.cover.seconds * fps) : 0;
    const atEnd = cfg.cover?.at === 'end';
    const lead = atEnd ? 0 : coverF;
    const CoverCard = cfg.cover?.component;
    return (
      <>
        {CoverCard ? (
          <Sequence from={atEnd ? total : 0} durationInFrames={coverF}>
            <CoverCard />
            {cfg.cover?.label ? (
              <div style={{position: 'absolute', right: 72, top: cfg.cover.label.top ?? 268}}>
                <SeriesLabel tag={cfg.cover.label} />
              </div>
            ) : null}
            {cfg.cover?.sfx && !atEnd ? <Audio src={staticFile(cfg.kit ? sfxFile(kitSound(cfg.cover.sfx, cfg.kit), '') : `${cfg.audioDir}/sfxn/${cfg.cover.sfx}.mp3`)} volume={0.6} /> : null}
          </Sequence>
        ) : null}
        <Sequence from={lead} durationInFrames={atEnd ? total : undefined}>
          <TimelineProvider slots={slots}>
            <Scene cfg={cfg} total={total} noMusic={noMusic} />
          </TimelineProvider>
        </Sequence>
      </>
    );
  };
  if (!cfg.beats) return Film;
  const beats = cfg.beats;
  const lead = cfg.cover && cfg.cover.at !== 'end' ? cfg.cover.seconds : 0;
  const BeatFilm: React.FC<{fps: number; noMusic?: boolean}> = ({fps, noMusic}) => {
    const m = useBeatMap(beats.map);
    const lines = useMemo(() => (m ? beatLines(cfg, fromStart(m, beats.start), lead) : undefined), [m]);
    return lines ? <Film fps={fps} noMusic={noMusic} lines={lines} /> : null;
  };
  return BeatFilm;
};
