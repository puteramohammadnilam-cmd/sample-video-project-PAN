import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {Cam, Chamber, Pat, SeatView} from './Chamber';
import {CLOSING, HOOK, NEXT, ROUNDS, ROUND_T, Round, SEATS, Seat, TALLY, revealAt} from './data';

// FOKUS PRN MELAKA: the backdrop draws everything. One chamber stays on screen; each beat states one fact over it and
// lights the seats that prove it, then a supporting sentence lands under the chamber.

const AMB = BRAND.accent;
const INK = C.ink;
const L = 72; // left margin
const TW = 936; // text width above y 900
const BW = 840; // width below y 900 (keeps x <= 912, clear of the TikTok rail)

/** Seats in chart order: PH on the left, BN in the middle, PN on the right, each group by seat number. */
const ORDER: Seat[] = (['PH', 'BN', 'PN'] as const).flatMap((b) => SEATS.filter((s) => s.win === b));

export const BASE_CAM: Cam = {yaw: 0, pitch: 0.6, dist: 11.6, f: 880, cx: 540, cy: 880};

// ---------- small type atoms ----------
export const Chip: React.FC<{children: React.ReactNode; tone?: 'amb' | 'ink' | 'line'; size?: number}> = ({children, tone = 'amb', size = 24}) => (
  <div
    style={{
      display: 'inline-block',
      fontFamily: MONO,
      fontWeight: 500,
      fontSize: size,
      letterSpacing: 2,
      textTransform: 'uppercase',
      padding: '5px 14px',
      background: tone === 'amb' ? AMB : tone === 'ink' ? INK : 'rgba(5,5,5,0.9)',
      color: tone === 'line' ? INK : C.bg,
      border: tone === 'line' ? `3px solid ${INK}` : 'none',
    }}
  >
    {children}
  </div>
);

/** Words with the hl phrases boxed in amber. */
export const Hl: React.FC<{text: string; hl?: string[]}> = ({text, hl = []}) => {
  if (!hl.length) return <>{text}</>;
  const re = new RegExp(`(${hl.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
  return (
    <>
      {text.split(re).map((part, i) =>
        hl.includes(part) ? (
          <span key={i} style={{background: AMB, color: C.bg, padding: '0 8px', margin: '0 -2px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};

const Swatch: React.FC<{pat: Pat; size: number}> = ({pat, size}) => {
  const base: React.CSSProperties = {width: size, height: size * 0.62, flexShrink: 0};
  if (pat === 'BN') return <div style={{...base, background: INK}} />;
  if (pat === 'PH') return <div style={{...base, background: `repeating-linear-gradient(45deg, ${INK} 0 5px, ${C.bg} 5px 10px)`}} />;
  return <div style={{...base, border: `3px dashed ${INK}`, boxSizing: 'border-box'}} />;
};

const Legend: React.FC<{o: number}> = ({o}) => (
  <div style={{position: 'absolute', left: L, top: 1084, display: 'flex', gap: 34, opacity: o, fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: C.mid}}>
    {(['BN', 'PH', 'PN'] as const).map((b) => (
      <div key={b} style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <Swatch pat={b} size={36} />
        <span>
          {b} {TALLY[b]}
        </span>
      </div>
    ))}
  </div>
);

// ---------- one fact beat ----------
const Detail: React.FC<{r: Round; u: number}> = ({r, u}) => {
  const a = revealAt() + ROUND_T.card;
  const k = prog(u, a, a + 0.5, ARRIVE);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: L, top: 1176, width: BW, opacity: k, transform: `translateY(${((1 - k) * 18).toFixed(1)}px)`}}>
      <div style={{borderLeft: `6px solid ${AMB}`, paddingLeft: 26, fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: INK, textWrap: 'pretty'}}>
        <Hl text={r.detail} hl={r.dhl} />
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', marginTop: 18}}>Sumber: {r.src}</div>
    </div>
  );
};

const RoundLayer: React.FC<{r: Round; i: number; u: number; out: number}> = ({r, i, u, out}) => {
  const qk = prog(u, 0, 0.45, ARRIVE);
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <div style={{position: 'absolute', left: L, top: 240, display: 'flex', alignItems: 'center', gap: 18, opacity: qk}}>
        <Chip>
          {i + 1} / {ROUNDS.length} · {r.label}
        </Chip>
        <div style={{display: 'flex', gap: 8}}>
          {ROUNDS.map((_, j) => (
            <div key={j} style={{width: 34, height: 6, background: j < i ? INK : j === i ? AMB : C.dim}} />
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: L, top: 318, width: TW, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1.05, letterSpacing: -2, color: INK, opacity: qk, transform: `translateY(${((1 - qk) * 22).toFixed(1)}px)`, textWrap: 'balance'}}>
        <Hl text={r.head} hl={r.hl} />
      </div>
      <Detail r={r} u={u} />
    </AbsoluteFill>
  );
};

// ---------- beats after the quiz ----------
const Quote: React.FC<{who: string; role: string; quote: string; tone: 'ink' | 'line'; big?: boolean}> = ({who, role, quote, tone, big}) => (
  <div style={{borderLeft: `6px solid ${tone === 'ink' ? INK : C.dim}`, paddingLeft: 26}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: big ? 46 : 38, color: INK}}>{who}</div>
    <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>{role}</div>
    <div style={{fontFamily: SANS, fontWeight: big ? 700 : 600, fontSize: big ? 54 : 40, lineHeight: 1.14, color: big ? INK : '#cfcec8', marginTop: 16, textWrap: 'balance'}}>“{quote}”</div>
  </div>
);

const TalkBeat: React.FC<{u: number; o: number}> = ({u, o}) => {
  const a = prog(u, 0, 0.45, ARRIVE);
  const b = prog(u, 0.9, 1.4, ARRIVE);
  const stamp = prog(u, 1.5, 1.8, STAMP);
  const c = prog(u, 4.2, 4.7, ARRIVE);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: L, top: 300, width: TW, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.06, letterSpacing: -1.5, color: INK, opacity: a, textWrap: 'balance'}}>{NEXT.lead}</div>
      <div style={{position: 'absolute', left: L, top: 560, width: TW, opacity: b, transform: `translateY(${((1 - b) * 20).toFixed(1)}px)`}}>
        <div style={{position: 'absolute', right: 0, top: -6, opacity: stamp > 0 ? 1 : 0, transform: `scale(${(1.8 - 0.8 * stamp).toFixed(3)}) rotate(-4deg)`}}>
          <Chip tone="line" size={30}>CAKAP</Chip>
        </div>
        <Quote who={NEXT.puad.who} role={NEXT.puad.role} quote={NEXT.puad.quote} tone="ink" big />
      </div>
      <div style={{position: 'absolute', left: L, top: 960, width: BW, opacity: c, transform: `translateY(${((1 - c) * 20).toFixed(1)}px)`}}>
        <Quote who={NEXT.saarani.who} role={NEXT.saarani.role} quote={NEXT.saarani.quote} tone="line" />
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', marginTop: 22}}>{NEXT.note}</div>
      </div>
    </AbsoluteFill>
  );
};

const emptySeats = (n: number): SeatView[] => Array.from({length: n}, () => ({pat: 'EMPTY' as Pat}));

const TermBeat: React.FC<{u: number; o: number; t: number}> = ({u, o, t}) => {
  const a = prog(u, 0, 0.45, ARRIVE);
  const m = prog(u, 2.4, 2.9, ARRIVE);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: L, top: 300, width: TW, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.06, letterSpacing: -1.5, color: INK, opacity: a, textWrap: 'balance'}}>
        <Hl text={NEXT.term.lead} hl={[NEXT.term.hl]} />
      </div>
      {NEXT.term.states.map((s, i) => {
        const k = prog(u, 0.5 + i * 0.3, 1.1 + i * 0.3, ARRIVE);
        const cx = i ? 790 : 290;
        const cam: Cam = {yaw: Math.sin(t * 0.3 + i) * 0.08, pitch: 0.62, dist: 13.5, f: 450, cx, cy: 880};
        return (
          <AbsoluteFill key={s.name} style={{opacity: k, transform: `translateY(${((1 - k) * 30).toFixed(1)}px)`}}>
            <Chamber id={`st${i}`} seats={emptySeats(s.seats)} cam={cam} floor={false} />
            <div style={{position: 'absolute', left: cx - 150, top: 990, width: 300, textAlign: 'center'}}>
              <Img src={staticFile(s.emblem)} style={{height: 84, objectFit: 'contain'}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: INK, marginTop: 8}}>{s.name}</div>
              <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: C.mid}}>{s.seats} KERUSI</div>
              <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: AMB, marginTop: 4}}>TARIKH: BELUM</div>
            </div>
          </AbsoluteFill>
        );
      })}
      <div style={{position: 'absolute', left: L, top: 1300, width: BW, opacity: m, fontFamily: MONO, fontSize: 26, lineHeight: 1.35, letterSpacing: 0.5, color: C.mid}}>{NEXT.term.math}</div>
    </AbsoluteFill>
  );
};

const HookLayer: React.FC<{u: number; o: number}> = ({u, o}) => {
  const sub = prog(u, 1.6, 2.1, ARRIVE);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: L, top: 240}}>
        <Chip>{HOOK.kicker}</Chip>
      </div>
      <div style={{position: 'absolute', left: L, top: 312, fontFamily: SANS, fontWeight: 700, fontSize: 46, color: C.mid}}>{HOOK.top}</div>
      <div style={{position: 'absolute', left: L, top: 380, width: TW, display: 'flex', justifyContent: 'space-between'}}>
        {(['BN', 'PH', 'PN'] as const).map((b, i) => {
          const k = prog(u, 0.15 + i * 0.18, 0.5 + i * 0.18, STAMP);
          return (
            <div key={b} style={{display: 'flex', alignItems: 'flex-end', gap: 16, opacity: k > 0 ? 1 : 0, transform: `scale(${(1.5 - 0.5 * k).toFixed(3)})`, transformOrigin: '0 100%'}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 18}}>
                <Swatch pat={b} size={52} />
                <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 34, color: INK, letterSpacing: 2}}>{b}</div>
              </div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 0.9, letterSpacing: -6, color: b === 'BN' ? AMB : INK}}>{TALLY[b]}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: L, top: 1200, width: BW, fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: 1.12, color: INK, opacity: sub, transform: `translateY(${((1 - sub) * 18).toFixed(1)}px)`, textWrap: 'balance'}}>
        <Hl text={HOOK.sub} hl={[HOOK.hl]} />
      </div>
    </AbsoluteFill>
  );
};

const ClosingLayer: React.FC<{u: number; o: number}> = ({u, o}) => {
  const a = prog(u, 0, 0.4, ARRIVE);
  const b = prog(u, 0.5, 0.75, STAMP);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: L, top: 300, width: TW, fontFamily: SANS, fontWeight: 700, fontSize: 48, color: C.mid, opacity: a}}>{CLOSING.pre}</div>
      <div style={{position: 'absolute', left: L, top: 372, width: TW, fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.02, letterSpacing: -3, color: INK, opacity: b > 0 ? 1 : 0, transform: `scale(${(1.25 - 0.25 * b).toFixed(3)})`, transformOrigin: '0 0', textWrap: 'balance'}}>
        <Hl text={CLOSING.q} hl={[CLOSING.hl]} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- seats per beat ----------
const seatsFor = (beat: string, u: number): SeatView[] => {
  const r = ROUNDS.find((x) => x.id === beat);
  if (!r) return ORDER.map((s) => ({pat: s.win}));
  const rev = revealAt();
  const lit = prog(u, rev + 0.15, rev + 0.6, ARRIVE);
  return ORDER.map((s) => {
    const on = r.focus.seats(s);
    if (r.focus.flip) {
      const changed = s.win !== s.was;
      const fl = changed ? prog(u, rev + 0.2, rev + 1.2, CAMERA) : 0;
      return changed ? (fl > 0 ? {pat: s.win, was: s.was, flip: fl, hl: lit} : {pat: s.was}) : {pat: s.win, dim: 0.75 * lit};
    }
    if (beat === 'Q5') return {pat: s.win, dim: 0.95 * lit};
    return {pat: s.win, hl: on ? lit : 0, dim: on ? 0 : 0.72 * lit};
  });
};

const SeatTags: React.FC<{r: Round; u: number}> = ({r, u}) => {
  // names of the lit seats, listed beside the chamber (the seats are too small to carry type)
  const rev = revealAt();
  const k = prog(u, rev + 0.5, rev + 1.0, ARRIVE);
  if (r.id === 'Q4' || r.id === 'Q5' || k <= 0) return null;
  const lit = SEATS.filter(r.focus.seats);
  return (
    <div style={{position: 'absolute', left: L, top: 560, opacity: k * 0.98, display: 'flex', flexDirection: 'column', gap: 8}}>
      {lit.map((s) => (
        <div key={s.n} style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: C.bg, background: AMB, padding: '3px 10px', alignSelf: 'flex-start'}}>
          {r.focus.flip ? `${s.name.toUpperCase()}: ${s.was} → ${s.win}` : `${s.name.toUpperCase()}${s.party ? ` · ${s.party.toUpperCase()}` : ''}`}
        </div>
      ))}
    </div>
  );
};

const Badge: React.FC<{beat: string; u: number}> = ({beat, u}) => {
  // chamber year badge for round 3 and the two-thirds line for round 4
  const rev = revealAt();
  if (beat === 'Q3') {
    const now = u >= rev + 0.7;
    return (
      <div style={{position: 'absolute', right: 72, top: 560}}>
        <Chip tone={now ? 'amb' : 'line'}>{now ? 'PRN 2026' : 'PRN 2021'}</Chip>
      </div>
    );
  }
  if (beat === 'Q4') {
    const k = prog(u, rev + 0.5, rev + 1.0, ARRIVE);
    return (
      <div style={{position: 'absolute', left: L, top: 540, opacity: k}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, letterSpacing: -3, color: AMB, lineHeight: 1}}>24 / 28</div>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: INK, marginTop: 6}}>DUA PERTIGA = 19 KERUSI</div>
      </div>
    );
  }
  if (beat === 'Q5') {
    const k = prog(u, rev + 0.4, rev + 0.8, STAMP);
    return (
      <div style={{position: 'absolute', left: 0, width: 1080, top: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: k > 0 ? 1 : 0, transform: `scale(${(1.4 - 0.4 * k).toFixed(3)})`}}>
        <Img src={staticFile('shared/assets/silver_emblem_sarawak_pd.png')} style={{height: 120, objectFit: 'contain'}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -1, color: INK, marginTop: 10}}>SARAWAK</div>
        <div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 2, color: C.mid, marginTop: 6}}>PENAMAAN 28 NOV · UNDI AWAL 8 DIS</div>
      </div>
    );
  }
  return null;
};

export const QuizStage: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const span = (id: string): [number, number] => {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`QuizStage: no line "${id}"`);
    return [s.start / fps, s.end / fps];
  };
  const live = slots.findLast((s) => frame >= s.start) ?? slots[0];
  const beat = live.id;
  const [b0, b1] = span(beat);
  const u = t - b0;
  const out = prog(t, b1 - 0.28, b1);

  const [n0] = span('N1');
  const [cq0] = span('CQ');
  const [cr0] = span('CR');
  const termO = prog(t, span('N2')[0] - 0.2, span('N2')[0] + 0.3) * (1 - prog(t, cq0 - 0.3, cq0));
  const roundIdx = ROUNDS.findIndex((r) => r.id === beat);
  const push = roundIdx >= 0 ? 0.035 * prog(u, revealAt(), revealAt() + 1.2, CAMERA) : 0;
  const cam: Cam = {...BASE_CAM, yaw: Math.sin(t * 0.22) * 0.13, dist: BASE_CAM.dist * (1 - push)};
  const n2 = span('N2')[0];
  const back = prog(t, cq0 - 0.3, cq0 + 0.3);
  const low = prog(t, n0 - 0.2, n0 + 0.4) * (1 - back);
  const gone = prog(t, n2 - 0.2, n2 + 0.3) * (1 - back);
  const chamberO = (1 - 0.96 * low) * (1 - gone) * (1 - prog(t, cr0 - 0.1, cr0 + 0.5));

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 52%, rgba(255,176,0,0.06), rgba(5,5,5,0) 70%)'}} />
      <Chamber id="mk" seats={seatsFor(beat, u)} cam={cam} opacity={chamberO} />
      <Legend o={(roundIdx >= 0 || beat === 'H' ? 1 : 0) * (beat === 'Q5' ? 1 - prog(u, revealAt(), revealAt() + 0.3) : 1) * (1 - out * (beat === 'Q5' ? 1 : 0))} />
      {beat === 'H' ? <HookLayer u={u} o={1 - out} /> : null}
      {roundIdx >= 0 ? (
        <>
          <RoundLayer r={ROUNDS[roundIdx]} i={roundIdx} u={u} out={out} />
          <AbsoluteFill style={{opacity: 1 - out}}>
            <SeatTags r={ROUNDS[roundIdx]} u={u} />
            <Badge beat={beat} u={u} />
          </AbsoluteFill>
        </>
      ) : null}
      {beat === 'N1' ? <TalkBeat u={u} o={1 - out} /> : null}
      {termO > 0 ? <TermBeat u={t - span('N2')[0]} o={termO} t={t} /> : null}
      {beat === 'CQ' ? <ClosingLayer u={u} o={1 - prog(t, cr0 - 0.25, cr0)} /> : null}
    </AbsoluteFill>
  );
};
