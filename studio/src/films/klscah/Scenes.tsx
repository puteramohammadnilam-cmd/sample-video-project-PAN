import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {decode} from '../radar/ui';
import {BILL, CLOSING, HALL, HOOK, KNOWN, MINISTER, QUESTIONS, TIMELINE} from './data';
import {Bill} from './Bill';
import {Credit, DriftPhoto, Kicker, PersonCard, Reveal, Say, Src, TEXT_W, env, rise, wordsK} from './ui';

type Win = {t: number; a: number; b: number};

export const HookScene: React.FC<Win> = ({t, a, b}) => {
  const o = 1 - prog(t, b - 0.4, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a + 0.1} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 900}}>
        <Reveal text={HOOK.headline} k={wordsK(t, a + 0.35, HOOK.headline, 4.2)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '94px', letterSpacing: -2.6, color: C.ink}} />
      </div>
      <Say text={HOOK.sub} top={740} k={wordsK(t, a + 2.2, HOOK.sub, 4.5)} size={38} weight={500} />
      <DriftPhoto file="fokus/klscah/hall.jpg" top={930} w={800} h={560} o={rise(t, a + 2.8, 0.7)} k={prog(t, a + 2.8, b, CAMERA)} origin="50% 60%" from={1.03} to={1.2} />
      <Credit top={1520} o={rise(t, a + 3.6)} text={HOOK.credit} />
    </div>
  );
};

export const BillScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={BILL.kicker} t={t} s={a + 0.1} />
      <Say text={BILL.line} top={320} k={wordsK(t, a + 0.3, BILL.line, 3.4)} size={40} weight={600} />
      <Bill t={t} a={a} top={640} o={rise(t, a + 1.0, 0.7)} />
    </div>
  );
};

const STRIP_W = 850;
const STRIP_H = Math.round((STRIP_W * 345) / 963);
export const HallScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  const k = prog(t, a + 3.0, b, CAMERA);
  const s = 1 + 0.06 * k;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HALL.kicker} t={t} s={a + 0.1} />
      <Say text={HALL.line} top={320} k={wordsK(t, a + 0.3, HALL.line, 3.4)} size={44} weight={700} />
      <DriftPhoto file="fokus/klscah/hall2.jpg" top={540} w={850} h={419} o={rise(t, a + 0.9, 0.7)} k={prog(t, a + 0.9, b, CAMERA)} origin="40% 50%" from={1.04} to={1.18} />
      <Credit top={980} o={rise(t, a + 1.6)} text={HALL.credit} />
      <div style={{position: 'absolute', left: 64, top: 1050, width: STRIP_W, height: STRIP_H, overflow: 'hidden', opacity: rise(t, a + 2.6, 0.7), transform: `translateY(${(1 - rise(t, a + 2.6, 0.7)) * 30}px)`, boxShadow: '0 24px 50px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '88% 70%', transform: `scale(${s})`}}>
          <Img src={staticFile('fokus/klscah/jwn_row.png')} style={{width: STRIP_W, height: STRIP_H}} />
          <div style={{position: 'absolute', left: STRIP_W * 0.81, top: STRIP_H * 0.805, height: 7, width: STRIP_W * 0.135 * prog(t, a + 4.4, a + 5.2), background: BRAND.accent}} />
        </div>
      </div>
      <Src text={HALL.chip} top={1050 + STRIP_H + 36} o={rise(t, a + 3.2)} />
    </div>
  );
};

export const TimelineScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  const S = TIMELINE.stops;
  const at = [a + 1.2, a + 3.2, a + 5.2, a + 7.2];
  const RX = 90;
  const ys = [500, 770, 1040, 1310];
  const my = (i: number) => ys[i] + 22;
  const seg = at.map((s) => prog(t, s - 0.9, s, CAMERA));
  const lead = my(0) + (my(3) - my(0)) * ((seg[1] + seg[2] + seg[3]) / 3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={TIMELINE.kicker} t={t} s={a + 0.1} />
      <div style={{position: 'absolute', left: RX - 3, top: my(0), width: 6, height: my(3) - my(0), background: C.dim}} />
      <div style={{position: 'absolute', left: RX - 3, top: my(0), width: 6, height: lead - my(0), background: C.ink}} />
      {S.map((s, i) => {
        const reached = rise(t, at[i], 0.4);
        const on = reached > 0.3;
        return (
          <React.Fragment key={s.d}>
            <div style={{position: 'absolute', left: RX - 14, top: my(i) - 14, width: 28, height: 28, borderRadius: 14, background: on ? BRAND.accent : '#050505', border: `4px solid ${on ? BRAND.accent : C.mid}`, boxSizing: 'border-box', transform: `scale(${1 + 0.25 * Math.sin(reached * Math.PI)})`}} />
            <div style={{position: 'absolute', left: 140, top: ys[i], width: 770, display: 'flex', gap: 26, alignItems: 'flex-start', opacity: reached}}>
              <div style={{width: 160, flexShrink: 0, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: '50px', color: BRAND.accent}}>{s.d}</div>
              <div style={{flex: 1, fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '50px', letterSpacing: -0.5, color: C.ink}}>{decode(s.t, prog(t, at[i] + 0.1, at[i] + 0.1 + s.t.length / 38))}</div>
            </div>
          </React.Fragment>
        );
      })}
      <Src text={TIMELINE.src} top={1480} o={rise(t, a + 8.0)} />
    </div>
  );
};

const ARROW_W = 60;
const LINE_Y = 880;
const LINE_SIZE = 52;
const BOX: React.CSSProperties = {fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 3, padding: '8px 20px', boxSizing: 'border-box', whiteSpace: 'nowrap'};

/** B4 and B5 share one layout: kicker, tag card, device at y 600, one line at a time at y 880, source chip. */
const Argument: React.FC<Win & {kicker: string; hot?: string; card: React.ReactNode; device: (w: number[]) => React.ReactNode; lines: string[]; w: number[]; src: string}> = ({t, a, b, kicker, hot, card, device, lines, w, src}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  const lo = (i: number) => env(t, w[i], w[i + 1], 0.45, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={kicker} t={t} s={a + 0.1} hot={hot} />
      <PersonCard top={330} o={rise(t, a + 0.4, 0.6)}>{card}</PersonCard>
      {device(w)}
      {lines.map((line, i) => (lo(i) > 0 ? <Say key={i} text={line} top={LINE_Y} k={wordsK(t, w[i] + 0.1, line, 6)} o={lo(i)} size={LINE_SIZE} /> : null))}
      <Src text={src} top={1400} o={rise(t, a + 6.0)} />
    </div>
  );
};

export const MinisterScene: React.FC<Win> = ({t, a, b}) => {
  const strike = prog(t, a + 2.0, a + 2.6);
  const stamp = STAMP(prog(t, a + 3.0, a + 3.5));
  return (
    <Argument
      t={t} a={a} b={b} kicker={MINISTER.kicker} hot="RM1,000?" lines={MINISTER.lines} w={[a + 0.9, a + 4.2, a + 8.8, b]} src={MINISTER.src}
      card={<div>{MINISTER.person}</div>}
      device={() => (
        <>
          <div style={{position: 'absolute', left: 64, top: 570, opacity: rise(t, a + 1.4), fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid}}>{MINISTER.label}</div>
          <div style={{position: 'absolute', left: 64, top: 620, display: 'flex', alignItems: 'center', gap: 20, opacity: rise(t, a + 1.4)}}>
            <div style={{...BOX, position: 'relative', border: `3px solid ${C.dim}`, color: C.mid}}>
              {MINISTER.from}
              <span style={{position: 'absolute', left: 8, top: '50%', height: 5, width: `${strike * 94}%`, background: C.mid}} />
            </div>
            <div style={{width: ARROW_W, height: 5, background: C.mid, position: 'relative'}}>
              <span style={{position: 'absolute', right: -2, top: -9, borderLeft: `18px solid ${C.mid}`, borderTop: '11px solid transparent', borderBottom: '11px solid transparent'}} />
            </div>
            <div style={{...BOX, border: `4px solid ${C.ink}`, color: C.ink, opacity: Math.min(1, stamp * 1.6), transform: `rotate(-3deg) scale(${1.5 - 0.5 * stamp})`}}>{MINISTER.to}</div>
          </div>
        </>
      )}
    />
  );
};

export const QuestionsScene: React.FC<Win> = ({t, a, b}) => {
  const w = [a + 0.8, a + 4.1, a + 8.3, b];
  const dimA = t >= w[2] ? 1 : 0.45;
  const dimB = t >= w[2] ? 0.45 : 1;
  return (
    <Argument
      t={t} a={a} b={b} kicker={QUESTIONS.kicker} lines={QUESTIONS.lines} w={w} src={QUESTIONS.src}
      card={QUESTIONS.persons.map((p, i) => (
        <div key={p} style={{padding: '4px 0', opacity: i === 0 ? dimA : dimB}}>{p}</div>
      ))}
      device={(ws) => (
        <div style={{position: 'absolute', left: 64, top: 570, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10}}>
          {QUESTIONS.board.map((r, i) => {
            const k = rise(t, ws[i] + 0.2, 0.5);
            return (
              <div key={r} style={{...BOX, fontSize: 28, padding: '6px 18px', border: `3px solid ${C.ink}`, color: C.ink, opacity: k, transform: `translateX(${(1 - k) * -30}px)`}}>{r}</div>
            );
          })}
        </div>
      )}
    />
  );
};

const Mark: React.FC<{kind: 'tick' | 'dash'; k: number}> = ({kind, k}) =>
  kind === 'tick' ? (
    <div style={{width: 40, height: 40, flexShrink: 0, position: 'relative', opacity: k}}>
      <div style={{position: 'absolute', left: 8, top: 2, width: 16, height: 30, borderRight: `7px solid ${BRAND.accent}`, borderBottom: `7px solid ${BRAND.accent}`, transform: 'rotate(40deg)'}} />
    </div>
  ) : (
    <div style={{width: 40, height: 40, flexShrink: 0, position: 'relative', opacity: k}}>
      <div style={{position: 'absolute', left: 4, top: 17, width: 32, height: 7, background: C.mid}} />
    </div>
  );

export const KnownScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  const rows = [
    ...KNOWN.known.map((x) => ({x, kind: 'tick' as const})),
    ...KNOWN.unknown.map((x) => ({x, kind: 'dash' as const})),
  ];
  const at = [a + 0.9, a + 2.1, a + 3.9, a + 5.7, a + 7.5];
  const tops = [380, 540, 800, 1010, 1220];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={KNOWN.kicker} t={t} s={a + 0.1} />
      {rows.map((r, i) => {
        const k = rise(t, at[i], 0.5);
        const tick = r.kind === 'tick';
        return (
          <div key={r.x} style={{position: 'absolute', left: 64, top: tops[i], width: TEXT_W, display: 'flex', gap: 22, alignItems: 'flex-start', opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
            <Mark kind={r.kind} k={1} />
            <div style={{flex: 1, fontFamily: SANS, fontWeight: tick ? 700 : 500, fontSize: 44, lineHeight: '54px', letterSpacing: -0.6, color: tick ? C.ink : '#b9b4aa'}}>
              {tick && i === 0 ? (
                <>
                  Premium <span style={{color: BRAND.accent}}>RM1,000</span>, pajakan hingga 99 tahun.
                </>
              ) : r.x}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 705, width: 300 * rise(t, a + 3.2, 0.6), height: 3, background: C.dim}} />
    </div>
  );
};

export const CloseScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.1, b, 0.4, 0.5);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Say text={CLOSING.premise} top={460} k={wordsK(t, a + 0.3, CLOSING.premise, 4)} size={56} weight={700} />
      <div style={{position: 'absolute', left: 64, top: 820, width: 840, boxSizing: 'border-box', border: `3px dashed ${BRAND.accent}`, padding: '34px 34px 38px', opacity: rise(t, a + 1.8, 0.5)}}>
        <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, padding: '6px 14px', background: BRAND.accent, color: C.bg}}>SOALAN</span>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: '82px', letterSpacing: -2, color: C.ink}}>
          <Reveal text={CLOSING.ask} k={prog(t, a + 2.2, a + 3.6)} hot={[CLOSING.hot]} />
        </div>
      </div>
    </div>
  );
};
