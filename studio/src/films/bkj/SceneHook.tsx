import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {GROUPS, HOOK} from './data';
import {Kicker, Say, env, rise, wordsK} from './ui';

// Torn poster hook. Local timeline (s after line start): a 0.2, poster in 0.6, tear 1.7, rows 2.4 / 2.8 / 3.2, b 3.4, note 6.0.
const POSTER = {file: 'bkj/poster.jpg', iw: 1169, ih: 1280};
const CARD_W = 620;
const SC = CARD_W / POSTER.iw;
const CARD_H = Math.round(POSTER.ih * SC);
const CARD_LEFT = 130;
const CARD_TOP = 480;
const TEAR_Y = 1062 / POSTER.ih; // just below poster row 12, above the wordmark
const TILT = -1.6;
const T_TEAR = 1.7;
const T_ROWS = [2.4, 2.8, 3.2];
const T_B = 3.4;
const T_NOTE = 6.0;
const ROW_H = 88;
const ROW_GAP = 8;

/** Deterministic jagged tear line as clip-path points (percent). */
const jag = (): {x: number; y: number}[] => {
  const n = 18;
  return Array.from({length: n + 1}, (_, i) => ({x: (i / n) * 100, y: TEAR_Y * 100 + (((i * 37) % 11) - 5) * 0.2}));
};
const JAG = jag();
const top = `polygon(0% 0%, 100% 0%, ${[...JAG].reverse().map((p) => `${p.x}% ${p.y}%`).join(', ')})`;
const bottom = `polygon(${JAG.map((p) => `${p.x}% ${p.y}%`).join(', ')}, 100% 100%, 0% 100%)`;

/** Blur patch that hides fan branding (portrait, wordmark). */
const Patch: React.FC<{x0: number; y0: number; x1: number; y1: number}> = ({x0, y0, x1, y1}) => (
  <div style={{position: 'absolute', left: `${x0 * 100}%`, top: `${y0 * 100}%`, width: `${(x1 - x0) * 100}%`, height: `${(y1 - y0) * 100}%`, background: 'rgba(8,16,60,0.55)', backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)'}} />
);

const PosterImage: React.FC<{clip: string; showPortrait: boolean; showWordmark: boolean}> = ({clip, showPortrait, showWordmark}) => (
  <div style={{position: 'absolute', inset: 0, clipPath: clip}}>
    <Img src={staticFile(POSTER.file)} style={{width: CARD_W, height: CARD_H}} />
    {showPortrait ? <Patch x0={0} y0={0} x1={0.27} y1={0.225} /> : null}
    {showWordmark ? <Patch x0={0.34} y0={0.83} x1={0.66} y1={0.985} /> : null}
  </div>
);

const MissingRow: React.FC<{k: string; r: number; idx: number}> = ({k, r, idx}) => {
  const g = GROUPS.find((x) => x.key === k);
  if (!g) return null;
  return (
    <div style={{height: ROW_H, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', background: '#0d0d0c', borderLeft: `8px solid ${BRAND.accent}`, border: `2px solid ${C.line}`, opacity: r, transform: `translateX(${(1 - r) * 60}px)`}}>
      <div style={{width: 44, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: BRAND.accent}}>{`+${idx + 1}`}</div>
      <div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 25, lineHeight: '30px', color: C.ink}}>{g.name}</div>
      <div style={{padding: '6px 12px', background: BRAND.accent, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 1}}>{`RM${g.rm.toLocaleString('en-US')}`}</div>
    </div>
  );
};

/** Word-by-word text with phrases in `hot` shown amber. */
const HotText: React.FC<{text: string; k: number; hot: string[]; size: number}> = ({text, k, hot, size}) => {
  const words = text.split(' ');
  const hotIdx = new Set<number>();
  hot.forEach((h) => {
    const hw = h.split(' ').length;
    for (let i = 0; i + hw <= words.length; i++) {
      if (words.slice(i, i + hw).join(' ').replace(/[.,]$/, '') === h) for (let j = i; j < i + hw; j++) hotIdx.add(j);
    }
  });
  return (
    <span style={{fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.24)}px`, letterSpacing: -size * 0.016, color: C.ink}}>
      {words.map((w, i) => (
        <span key={i} style={{opacity: Math.min(1, Math.max(0, k * (words.length + 2) - i)), color: hotIdx.has(i) ? BRAND.accent : undefined}}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const pIn = rise(t, a + 0.6, 0.6);
  const tear = prog(lt, T_TEAR, T_TEAR + 1.1);
  const cardDrift = Math.sin(lt * 0.9) * 3;
  // paper piece: slides down, rotates, accelerates, leaves frame
  const fall = tear * tear;
  const pieceY = fall * 1500;
  const pieceRot = ARRIVE(tear) * 16;
  const pieceX = tear * 40;
  const stripTop = CARD_H * TEAR_Y - 4;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <Say text={HOOK.a} top={310} k={wordsK(t, a + 0.2, HOOK.a, 4)} size={44} weight={700} />
      <div style={{position: 'absolute', left: CARD_LEFT, top: 438, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 4, color: C.mid, opacity: rise(t, a + 0.5)}}>{HOOK.posterLabel}</div>

      <div style={{position: 'absolute', left: CARD_LEFT, top: CARD_TOP, width: CARD_W, height: CARD_H, opacity: pIn, transform: `translateY(${(1 - pIn) * 50}px) rotate(${TILT + cardDrift * 0.15}deg)`, transformOrigin: '0 0'}}>
        {/* dark strip revealed under the tear */}
        <div style={{position: 'absolute', left: 0, top: stripTop, width: CARD_W}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: ROW_GAP}}>
            {HOOK.missing.map((k, i) => (
              <MissingRow key={k} k={k} idx={i} r={rise(t, a + T_ROWS[i], 0.5)} />
            ))}
          </div>
        </div>
        <div style={{position: 'absolute', inset: 0, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', clipPath: top}}>
          <PosterImage clip="none" showPortrait showWordmark={false} />
        </div>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '10% 85%', transform: `translate(${pieceX}px, ${pieceY}px) rotate(${pieceRot}deg)`, filter: 'drop-shadow(0 18px 20px rgba(0,0,0,0.6))'}}>
          <PosterImage clip={bottom} showPortrait={false} showWordmark />
        </div>
      </div>

      <div style={{position: 'absolute', left: 64, top: 1345, width: 850, opacity: rise(t, a + T_B, 0.3)}}>
        <HotText text={HOOK.b} k={wordsK(t, a + T_B, HOOK.b, 4.6)} hot={HOOK.hot} size={44} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1525, width: 850, fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: '38px', color: C.mid, opacity: rise(t, a + T_NOTE, 0.5)}}>{HOOK.note}</div>
    </div>
  );
};
