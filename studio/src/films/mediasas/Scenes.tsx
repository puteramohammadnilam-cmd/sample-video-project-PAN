import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {Big, Label, Words} from '../tambang/Panels';
import {CARD_H, CARD_W, MedCard} from './Card';
import {AZNAN, BASICS, CARD, CLOSING, HOOK, MONEY, Row, WAIVE} from './data';

// FOKUS MediAsas: one component per 2D beat, each given its window [a, b) in seconds. The 3D beat (P1, P2) is Hospital3D.
// Text stays left of x 914 between y 900 and 1550 (TikTok rail), story rows end above y 1460; labels >= 22 px.

type Win = {t: number; a: number; b: number};
const TEXT_W = 850;
const SRC = '#a8a39a';

/** in/out envelope for a scene living from a to b (seconds). */
export const env = (t: number, a: number, b: number, fi = 0.55, fo = 0.35): number => ARRIVE(prog(t, a, a + fi)) * (1 - LEAVE(prog(t, b - fo, b)));
const rise = (t: number, s: number, d = 0.5): number => ARRIVE(prog(t, s, s + d));
const wordsK = (t: number, s: number, text: string, wps = 5): number => prog(t, s, s + text.split(' ').length / wps);

const Src: React.FC<{children: React.ReactNode; top: number; o?: number; plain?: boolean}> = ({children, top, o = 1, plain}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, fontFamily: plain ? SANS : MONO, fontWeight: plain ? 600 : 400, fontSize: plain ? 26 : 22, lineHeight: plain ? '34px' : '30px', letterSpacing: plain ? 0 : 1, color: SRC, opacity: o}}>{children}</div>
);

/** A real page strip (screenshot crop) with amber underlines on the words that matter. marks are in source pixels. */
type Mark = {x: number; y: number; w: number};
const DocStrip: React.FC<{file: string; w: number; h: number; label: string; top: number; k: number; marks: Mark[]; markK: number}> = ({file, w, h, label, top, k, marks, markK}) => {
  const W = 836;
  const s = W / w;
  return (
    <div style={{position: 'absolute', left: 64, top, opacity: k, transform: `translateY(${(1 - k) * 24}px) rotate(-0.5deg)`}}>
      <div style={{position: 'relative', width: W, height: h * s, overflow: 'hidden', boxShadow: '0 26px 50px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile(file)} style={{position: 'absolute', left: 0, top: 0, width: W}} />
        {marks.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: m.x * s, top: m.y * s, width: m.w * s * Math.max(0, Math.min(1, markK * marks.length - i)), height: 5, background: BRAND.accent}} />
        ))}
      </div>
      <div style={{marginTop: 10, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: SRC}}>{label}</div>
    </div>
  );
};

/** Ruled rows: amber head, the sentence word by word, a small source (italic = a verbatim quote, kept in its own case). */
const Rows: React.FC<{t: number; rows: Row[]; tops: number[]; starts: number[]; size?: number; quote?: boolean; wps?: number}> = ({t, rows, tops, starts, size = 46, quote, wps = 5}) => (
  <>
    {rows.map((r, i) => {
      const s = starts[i];
      const k = rise(t, s);
      return (
        <div key={r.head} style={{position: 'absolute', left: 64, top: tops[i], width: TEXT_W, opacity: k, transform: `translateY(${(1 - k) * 26}px)`, borderTop: `2px solid ${C.line}`, paddingTop: 22}}>
          <Label color={BRAND.accent} size={28}>{r.head}</Label>
          <Words text={r.body.replace(/-/g, '\u2011')} k={wordsK(t, s + 0.3, r.body, wps)} style={{display: 'block', marginTop: 14, fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.22)}px`, color: C.ink}} />
          {r.src ? (
            <div style={{marginTop: 14, opacity: prog(t, s + 1.2, s + 1.6), ...(quote ? {fontFamily: SANS, fontWeight: 600, fontStyle: 'italic', fontSize: 28, lineHeight: '36px', color: SRC} : {fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: SRC})}}>{r.src}</div>
          ) : null}
        </div>
      );
    })}
  </>
);

export const HookScene: React.FC<Win> = ({t, a, b}) => {
  const o = 1 - LEAVE(prog(t, b - 0.35, b)); // the price and its caveat are on screen from the line's first frame
  if (t < a || o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 590}}>
        <Label color={C.mid} size={26}>{HOOK.label}</Label>
        <div style={{marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 22}}>
          <Big size={116} color={BRAND.accent}>{`RM${HOOK.lo}`}</Big>
          <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 52, color: C.ink}}>hingga</span>
          <Big size={116} color={BRAND.accent}>{`RM${HOOK.hi}`}</Big>
        </div>
        <div style={{marginTop: 26, opacity: prog(t, a, a + 0.1)}}>
          <Label color={BRAND.accent} size={26}>{HOOK.kicker}</Label>
          <div style={{marginTop: 10}}>
            <Label color={C.mid} size={24}>{HOOK.age}</Label>
          </div>
        </div>
      </div>
    </div>
  );
};

/** One card from the hook to the card beat: big under the price (H, slow tilt), docked bottom left and slowly turning (A, K),
 * then it rises into the card beat (CardScene takes it from the dock pose at C). */
type CardPose = {left: number; top: number; scale: number; tilt: number; turn: number};
const HOOK_POSE = (t: number): CardPose => ({left: 64, top: 990 + Math.sin(t * 0.7) * 6, scale: 0.74, tilt: -3 + Math.sin(t * 0.45) * 1.6, turn: Math.sin(t * 0.5) * 7});
export const DOCK = (t: number): CardPose => ({left: 64, top: 1336, scale: 0.32, tilt: 0, turn: Math.sin(t * 0.9) * 22});
const mixPose = (p: CardPose, q: CardPose, k: number): CardPose => ({left: p.left + (q.left - p.left) * k, top: p.top + (q.top - p.top) * k, scale: p.scale + (q.scale - p.scale) * k, tilt: p.tilt + (q.tilt - p.tilt) * k, turn: p.turn + (q.turn - p.turn) * k});

export const CardTrack: React.FC<{t: number; h: number; a: number; c: number}> = ({t, h, a, c}) => {
  if (t < h + 0.9 || t >= c) return null;
  const k = prog(t, a, a + 0.9, CAMERA);
  const pose = mixPose(HOOK_POSE(t), DOCK(t), k);
  const o = rise(t, h + 0.9, 0.8) * (1 - prog(t, c - 0.35, c));
  const bottom = pose.top + CARD_H * pose.scale;
  const label = {left: 64 + (64 + CARD_W * 0.32 + 24 - 64) * k, top: (bottom + 14) * (1 - k) + 1494 * k};
  return (
    <>
      <MedCard flip={0} age60={0} rowK={[0, 0, 0]} left={pose.left} top={pose.top + (1 - rise(t, h + 0.9, 0.8)) * 60} scale={pose.scale} tilt={pose.tilt} turn={pose.turn} o={t < a ? o : 1} small />
      <div style={{position: 'absolute', left: label.left, top: label.top, opacity: o, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: SRC, whiteSpace: 'nowrap'}}>{CARD.honesty}</div>
    </>
  );
};

export const BasicsScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.3, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Rows t={t} rows={[BASICS.rows[0]]} tops={[560]} starts={[a + 0.6]} />
      <DocStrip file={BASICS.doc.file} w={BASICS.doc.w} h={BASICS.doc.h} label={BASICS.doc.label} top={820} k={rise(t, a + 1.6)} marks={[{x: 762, y: 44, w: 220}, {x: 26, y: 86, w: 610}]} markK={prog(t, a + 2.1, a + 3.0, CAMERA)} />
      <Rows t={t} rows={[BASICS.rows[1]]} tops={[1000]} starts={[a + 4.2]} />
    </div>
  );
};

export const MoneyScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.3, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Rows t={t} rows={MONEY.rows} tops={[560, 790]} starts={[a + 0.6, a + 4.0]} size={40} wps={4} />
      <DocStrip file={MONEY.doc.file} w={MONEY.doc.w} h={MONEY.doc.h} label={MONEY.doc.label} top={1172} k={rise(t, a + 5.6)} marks={[{x: 118, y: 77, w: 400}, {x: 668, y: 77, w: 230}, {x: 24, y: 120, w: 318}]} markK={prog(t, a + 6.1, a + 7.2, CAMERA)} />
    </div>
  );
};

/** Hero A: the card rises from the dock, turns over, its rows come in, then the age toggle moves and the numbers roll. */
export const CardScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.2, b);
  const out = 1 - LEAVE(prog(t, b - 0.35, b));
  if (t < a || out <= 0) return null;
  const k = prog(t, a, a + 1.0, CAMERA);
  const pose = mixPose(DOCK(a), {left: 64, top: 590, scale: 1, tilt: 0, turn: 0}, k);
  const flip = prog(t, a + 1.5, a + 2.4, CAMERA);
  const rowK = [a + 2.7, a + 3.7, a + 4.7].map((s) => rise(t, s));
  const age60 = prog(t, a + 6.6, a + 7.7, CAMERA);
  return (
    <>
      <MedCard flip={flip} age60={age60} rowK={rowK} left={pose.left} top={pose.top} scale={pose.scale} turn={pose.turn} o={out} small={pose.scale < 0.6} />
      <div style={{position: 'absolute', inset: 0, opacity: o}}>
        <Src top={1184} o={prog(t, a + 3.0, a + 3.5)}>{CARD.src}</Src>
      </div>
    </>
  );
};

const Tick: React.FC<{k: number}> = ({k}) => (
  <svg width={60} height={60} style={{flexShrink: 0}}>
    <rect x={3} y={3} width={54} height={54} fill="none" stroke={BRAND.accent} strokeWidth={4} />
    <path d="M15 31 L26 42 L46 19" fill="none" stroke={BRAND.accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - k)} />
  </svg>
);

export const WaiveScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.1, b, 0.4);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {/* kicker that goes with the headline */}
      <div style={{position: 'absolute', left: 64, top: 246}}>
        <Label color={BRAND.accent} size={28}>{WAIVE.kicker}</Label>
      </div>
      {WAIVE.rows.map((r, i) => {
        const s = a + 1.0 + i * 1.0;
        const k = rise(t, s);
        return (
          <div key={r} style={{position: 'absolute', left: 64, top: 640 + i * 200, width: TEXT_W, display: 'flex', alignItems: 'center', gap: 32, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, borderTop: `2px solid ${C.line}`, paddingTop: 40}}>
            <Tick k={prog(t, s + 0.2, s + 0.6)} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '64px', letterSpacing: -0.8, color: C.ink}}>{r}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 1290, width: TEXT_W, opacity: prog(t, a + 4.2, a + 4.7)}}>
        <Label color={C.mid} size={24}>{WAIVE.note}</Label>
      </div>
    </div>
  );
};

/** Aznan's photo and name, then his two points as rows. */
export const AznanScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.3, b);
  if (o <= 0) return null;
  const pin = rise(t, a + 0.5, 0.6);
  const PW = 180;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 560, width: PW, height: PW * 1.4, overflow: 'hidden', opacity: pin, transform: `translateY(${(1 - pin) * 24}px) scale(${1 + 0.03 * prog(t, a, b)})`, boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile(AZNAN.photo.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 64 + PW + 32, top: 590, width: 620, opacity: prog(t, a + 0.9, a + 1.4)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '58px', color: C.ink}}>{AZNAN.name}</div>
        <div style={{marginTop: 12}}>
          <Label size={24}>{AZNAN.role}</Label>
        </div>
        <div style={{marginTop: 16}}>
          <Label size={22}>{AZNAN.photo.credit}</Label>
        </div>
      </div>
      <Rows t={t} rows={[AZNAN.rows[0]]} tops={[860]} starts={[a + 1.4]} size={42} />
      <Rows t={t} rows={[AZNAN.rows[1]]} tops={[1150]} starts={[a + 6.4]} size={42} />
    </div>
  );
};

/** Closing: the premise as a sentence, the question, and a short rail that slides from HUJUNG 2026 to an empty 2027. */
export const QuestionScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.1, b, 0.4, 0.5);
  if (o <= 0) return null;
  const words = CLOSING.q.split(' ');
  const hl = 2; // "Bila patut" gets the amber box (both candidate questions start with it)
  const k = prog(t, a + 3.0, a + 4.4);
  const box = prog(t, a + 4.4, a + 4.8);
  const wo = (i: number): number => Math.max(0, Math.min(1, k * (words.length + 2) - i));
  const slide = prog(t, a + 0.3, a + 1.3, CAMERA);
  const RAIL_Y = 1340;
  const nodes = CLOSING.rail.map((label, i) => ({label, x: 340 + i * 400 - slide * 200, on: i === 1 ? prog(t, a + 1.2, a + 1.5) : 1}));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 600, width: TEXT_W}}>
        <Words text={CLOSING.premise} k={wordsK(t, a + 0.4, CLOSING.premise, 4.5)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 800, width: 860, fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: '104px', letterSpacing: -2.5, color: C.ink}}>
        <span style={{background: box > 0 ? `rgba(255,176,0,${box})` : 'transparent', color: box > 0.5 ? C.bg : C.ink, padding: '0 14px', marginLeft: -14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {words.slice(0, hl).map((w, i) => (
            <span key={i} style={{opacity: wo(i)}}>
              {w}
              {i < hl - 1 ? ' ' : ''}
            </span>
          ))}
        </span>{' '}
        {words.slice(hl).map((w, i) => (
          <span key={i} style={{opacity: wo(i + hl)}}>
            {w}{' '}
          </span>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, top: RAIL_Y, width: 1080, height: 4, background: C.line}} />
      {nodes.map((n, i) => (
        <div key={n.label} style={{position: 'absolute', left: n.x - 14, top: RAIL_Y - 12, opacity: n.x < -100 ? 0 : 1}}>
          <div style={{width: 28, height: 28, borderRadius: 14, boxSizing: 'border-box', background: i === 1 ? 'transparent' : C.mid, border: `4px solid ${i === 1 ? BRAND.accent : C.mid}`}} />
          <div style={{position: 'absolute', left: 14 - 170, top: 46, width: 340, textAlign: 'center', opacity: n.on}}>
            <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, padding: '8px 16px', background: i === 1 ? BRAND.accent : 'transparent', color: i === 1 ? C.bg : C.mid}}>{n.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
