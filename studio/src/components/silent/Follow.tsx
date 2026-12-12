import React from 'react';
import {Easing, interpolate} from 'remotion';
import {BRAND, C, LABEL_PX} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {PaksiLockup} from '../PaksiLogo';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
const pop = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});

// Simple monochrome platform glyphs (drawn here, not the official artwork).
const Glyph: React.FC<{name: Platform; size: number; color: string}> = ({name, size, color}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    {name === 'tiktok' ? (
      <path d="M14.5 3h3c.2 1.9 1.6 3.4 3.5 3.6v3.1c-1.3 0-2.5-.4-3.5-1.1v6.6c0 3.4-2.6 5.8-5.7 5.8S6 18.6 6 15.4s2.7-5.8 6-5.6v3.2c-1.5-.2-2.8.9-2.8 2.4 0 1.4 1.1 2.5 2.5 2.5s2.8-1.1 2.8-2.7V3z" fill={color} />
    ) : name === 'instagram' ? (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke={color} strokeWidth="2.2" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke={color} strokeWidth="2.2" />
        <circle cx="17.4" cy="6.6" r="1.4" fill={color} />
      </>
    ) : (
      <text x="12" y="18.5" textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize="21" fill={color}>@</text>
    )}
  </svg>
);

export type Platform = 'tiktok' | 'threads' | 'instagram';
// The brand fonts have no ✓ glyph, so the tick is drawn.
const Tick: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'inline-block', verticalAlign: '-0.12em', marginRight: '0.25em'}}>
    <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PLATFORMS: {id: Platform; label: string}[] = [
  {id: 'tiktok', label: 'TikTok'},
  {id: 'threads', label: 'Threads'},
  {id: 'instagram', label: 'Instagram'},
];
/** Same handle on TikTok, Instagram and Threads (confirmed by the user, 14 Oct 2026). */
export const HANDLE = '@paksinews';
export const FOLLOW_TAP_AT = 1.7; // seconds into the end card: the follow button gets "tapped"

/**
 * End-of-film follow card (inside the credits line): lockup + a follow button that gets tapped,
 * the three platforms, and the handle.
 */
export const FollowCard: React.FC<{t: number; handle?: string}> = ({t, handle}) => {
  const k = ease(t, 0.3, 0.8);
  const tap = pop(t, FOLLOW_TAP_AT, FOLLOW_TAP_AT + 0.25);
  const ripple = ease(t, FOLLOW_TAP_AT, FOLLOW_TAP_AT + 0.7);
  const followed = t >= FOLLOW_TAP_AT + 0.08;
  const press = t >= FOLLOW_TAP_AT - 0.12 && t < FOLLOW_TAP_AT + 0.12 ? 0.92 : 1;
  return (
    <div style={{marginTop: 70, opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <PaksiLockup height={104} color={C.ink} accent={BRAND.accent} />
        <div style={{position: 'relative', transform: `scale(${press})`}}>
          <div style={{position: 'absolute', left: '50%', top: '50%', width: 220, height: 220, marginLeft: -110, marginTop: -110, borderRadius: '50%', border: `3px solid ${BRAND.accent}`, transform: `scale(${0.2 + ripple})`, opacity: t >= FOLLOW_TAP_AT ? 1 - ripple : 0}} />
          <div style={{position: 'relative', padding: '14px 30px', borderRadius: 44, fontFamily: SANS, fontWeight: 800, fontSize: 42, whiteSpace: 'nowrap', ...(followed ? {background: 'transparent', color: C.ink, border: `3px solid ${C.ink}`} : {background: BRAND.accent, color: C.bg, border: `3px solid ${BRAND.accent}`, boxShadow: '0 0 40px rgba(255,176,0,0.45)'})}}>
            {followed ? <><Tick size={34} color={C.ink} />Follow</> : '+ Follow'}
          </div>
        </div>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.15, color: C.ink, marginTop: 40, letterSpacing: -0.5}}>
        Ikuti PAKSI untuk isu semasa yang dikupas dengan <span style={{color: BRAND.accent}}>fakta, angka dan rekod rasmi.</span>
      </div>
      <div style={{display: 'flex', gap: 18, marginTop: 36}}>
        {PLATFORMS.map((p, i) => {
          const pk = pop(t, 0.7 + i * 0.15, 1.0 + i * 0.15);
          return (
            <div key={p.id} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '14px 22px', borderRadius: 16, background: '#141412', border: `1px solid ${C.line}`, transform: `scale(${pk})`, opacity: Math.min(1, pk * 1.5)}}>
              <Glyph name={p.id} size={42} color={C.ink} />
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink}}>{p.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 32, opacity: ease(t, 1.2, 1.6)}}>
        <div style={{background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 36, padding: '6px 16px'}}>{handle ?? HANDLE}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: C.mid, textTransform: 'uppercase', letterSpacing: 1}}>Kongsi kepada yang perlu tahu</div>
      </div>
    </div>
  );
};

/** Mid-film reminder: the corner lockup grows a follow button for a few seconds. */
export const FollowPill: React.FC<{t: number; dur: number; floor?: boolean}> = ({t, dur, floor}) => {
  const k = ease(t, 0, 0.45) * (1 - ease(t, dur - 0.45, dur));
  if (k <= 0) return null;
  const tapped = t >= 1.3;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 10px 8px 16px', borderRadius: 30, background: 'rgba(5,5,5,0.85)', border: `1px solid ${C.line}`, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
      <PaksiLockup height={28} color={C.ink} accent={BRAND.accent} />
      <div style={{fontFamily: MONO, fontSize: floor ? LABEL_PX : 19, color: C.ink, opacity: 0.85, whiteSpace: 'nowrap'}}>{HANDLE}</div>
      <div style={{padding: '4px 14px', borderRadius: 20, fontFamily: SANS, fontWeight: 800, fontSize: 22, whiteSpace: 'nowrap', background: BRAND.accent, color: C.bg, border: `2px solid ${BRAND.accent}`, transform: `scale(${tapped && t < 1.5 ? 0.9 : 1})`}}>Follow</div>
    </div>
  );
};
