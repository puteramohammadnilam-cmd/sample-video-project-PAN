import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {Act, PENDING} from './data';

export const CARD = {x: 64, y: 1062, w: 836, h: 478};
const PHOTO = {w: 200, h: 240};

/** Words fade in one by one (no scrambled glyphs). */
export const Words: React.FC<{text: string; t: number; t0: number; per?: number; style: React.CSSProperties}> = ({text, t, t0, per = 0.07, style}) => (
  <div style={style}>
    {text.split(' ').map((w, i) => (
      <span key={i} style={{opacity: prog(t, t0 + i * per, t0 + i * per + 0.3)}}>
        {w}{' '}
      </span>
    ))}
  </div>
);

/** Shell: slides up 40 px and fades with ARRIVE at `land`, leaves with LEAVE from `leave`. */
const Shell: React.FC<{t: number; land: number; leave: number; children: React.ReactNode}> = ({t, land, leave, children}) => {
  const a = prog(t, land, land + 0.65, ARRIVE);
  const l = prog(t, leave, leave + 0.5, LEAVE);
  const o = a * (1 - l);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, boxSizing: 'border-box', opacity: o, transform: `translateY(${(1 - a) * 40 - l * 24}px)`, background: '#0c0c0b', border: `1px solid ${C.line}`, borderTop: `2px solid ${C.dim}`, padding: '26px 30px'}}>
      {children}
    </div>
  );
};

export const ActCard: React.FC<{t: number; start: number; next: number; act: Act}> = ({t, start, next, act}) => {
  const land = start + 0.95;
  const ph = act.photo;
  const photoIn = prog(t, land + 0.1, land + 0.6);
  return (
    <Shell t={t} land={land} leave={next}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, fontFamily: MONO, fontWeight: 500}}>
        <span style={{fontSize: 30, color: BRAND.accent, letterSpacing: 2}}>{act.date}</span>
        <span style={{fontSize: 24, color: C.ink, letterSpacing: 2}}>{act.head}</span>
      </div>
      <div style={{display: 'flex', gap: 26, marginTop: 16}}>
        {ph ? (
          <div style={{width: PHOTO.w, flexShrink: 0, opacity: photoIn}}>
            <div style={{width: PHOTO.w, height: PHOTO.h, overflow: 'hidden', border: `2px solid ${C.dim}`, background: '#111'}}>
              <Img src={staticFile(ph.file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: ph.pos ?? '50% 22%', transform: `scale(${1.06 - 0.06 * prog(t, land, next)})`}} />
            </div>
            <div style={{marginTop: 10, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '26px', letterSpacing: 1, color: C.ink}}>{ph.name}</div>
          </div>
        ) : null}
        <div style={{flex: 1}}>
          <Words text={act.act} t={t} t0={land + 0.35} style={{fontFamily: SANS, fontWeight: 700, fontSize: ph ? 42 : 48, lineHeight: ph ? '50px' : '56px', color: C.ink}} />
          {act.quote ? (
            <div style={{marginTop: 16, borderLeft: `6px solid ${BRAND.accent}`, paddingLeft: 18}}>
              <Words text={`“${act.quote}”`} t={t} t0={land + 1.2} per={0.06} style={{fontFamily: SANS, fontWeight: 500, fontSize: ph ? 33 : 38, lineHeight: ph ? '41px' : '46px', color: C.ink}} />
            </div>
          ) : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 20, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: C.mid}}>{act.source}</div>
    </Shell>
  );
};

export const TextCard: React.FC<{t: number; start: number; next: number; label: string; text: string}> = ({t, start, next, label, text}) => {
  const land = start + 0.95;
  return (
    <Shell t={t} land={land} leave={next}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 3, color: BRAND.accent}}>{label}</div>
      <Words text={text} t={t} t0={land + 0.35} style={{marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '62px', color: C.ink}} />
    </Shell>
  );
};

export const PendingCard: React.FC<{t: number; start: number; next: number; label: string}> = ({t, start, next, label}) => {
  const land = start + 0.95;
  return (
    <Shell t={t} land={land} leave={next}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 3, color: BRAND.accent}}>{label}</div>
      {PENDING.rows.map((r, i) => {
        const k = prog(t, land + 0.3 + i * 0.7, land + 0.9 + i * 0.7);
        const belum = r.state === 'BELUM';
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 22, paddingBottom: 18, borderBottom: `1px solid ${C.line}`, opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
            <span style={{width: 130, fontFamily: MONO, fontWeight: 500, fontSize: 28, color: C.ink, letterSpacing: 1}}>{r.date}</span>
            <span style={{flex: 1, fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: '40px', color: C.ink}}>{r.text}</span>
            <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, padding: '6px 12px', border: `2px solid ${belum ? BRAND.accent : C.mid}`, color: belum ? BRAND.accent : C.ink}}>{r.state}</span>
          </div>
        );
      })}
    </Shell>
  );
};
