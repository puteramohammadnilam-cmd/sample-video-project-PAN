import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, clamp01, decode, ramp} from './ui';
import {Stamp} from './fxBold';

// Fact-check kit (syabu debunk short, 14 Okt 2026): a viral post on a phone that gets stamped PALSU and glitches apart,
// a ferry with a wake, a baggage X-ray scan that finds the packets, and a profile card that flips from the claim to the fact.

type P = {x: number; y: number};
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Phone with a viral post (illustration). stamp 0..1 slams PALSU; glitch 0..1 slices it sideways; out 0..1 shrinks it away. */
export const ViralPost: React.FC<{x: number; y: number; k: number; stamp: number; glitch: number; out: number; frame: number; text: string; note: string}> = ({x, y, k, stamp, glitch, out, frame, text, note}) => {
  if (k <= 0 || out >= 1) return null;
  const w = 380;
  const h = 560;
  const phone = (
    <div style={{width: w, height: h, borderRadius: 46, background: '#141413', padding: 12, boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 36, background: '#0B0B0B', position: 'relative', overflow: 'hidden', fontFamily: MONO, color: C.ink}}>
        <div style={{position: 'absolute', left: '50%', top: 10, width: 96, height: 22, borderRadius: 12, background: '#000', transform: 'translateX(-50%)'}} />
        <div style={{position: 'absolute', left: 22, right: 22, top: 50, display: 'flex', gap: 22, fontSize: 17, color: '#8C8C88'}}>
          <span>Mengikuti</span>
          <span style={{color: C.ink, fontWeight: 800, borderBottom: `3px solid ${C.ink}`}}>Untuk Anda</span>
        </div>
        <div style={{position: 'absolute', left: 18, right: 18, top: 96, height: 250, borderRadius: 14, background: 'linear-gradient(160deg, #2A2A28, #121211)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={70} height={70} viewBox="0 0 70 70">
            <circle cx={35} cy={35} r={33} fill="rgba(255,255,255,0.12)" />
            <path d="M28 22 L50 35 L28 48 Z" fill={C.ink} />
          </svg>
        </div>
        <div style={{position: 'absolute', left: 22, right: 22, top: 362, display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 40, height: 40, borderRadius: '50%', background: '#3A3A37'}} />
          <div style={{fontSize: 17}}>
            <div style={{fontWeight: 800}}>akaun_tular</div>
            <div style={{color: '#8C8C88', fontSize: 14}}>2 jam lalu</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 22, right: 22, top: 418, fontSize: 21, lineHeight: 1.3, fontWeight: 700}}>{text}</div>
      </div>
    </div>
  );
  const s = (0.85 + 0.15 * easeOut(clamp01(k))) * (1 - 0.6 * easeOut(out));
  const slices = glitch > 0 && glitch < 1 ? 7 : 0;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: clamp01(k * 2) * (1 - out), transform: `scale(${s}) rotate(${-3 + 3 * out}deg)`}}>
      {slices ? (
        Array.from({length: slices}, (_, i) => {
          const off = (rnd(i, Math.floor(frame / 2)) - 0.5) * 120 * Math.sin(Math.PI * glitch);
          return (
            <div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(${(i / slices) * 100}% 0 ${100 - ((i + 1) / slices) * 100}% 0)`, transform: `translateX(${off}px)`}}>
              {phone}
            </div>
          );
        })
      ) : (
        <div style={{position: 'absolute', inset: 0}}>{phone}</div>
      )}
      {slices ? <div style={{position: 'absolute', inset: 0, borderRadius: 46, mixBlendMode: 'screen', background: `rgba(255,176,0,${0.25 * Math.sin(Math.PI * glitch)})`}} /> : null}
      <div style={{position: 'absolute', left: w / 2, top: h * 0.42}}>
        <Stamp text="PALSU" k={stamp} size={92} rot={-12} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: h + 18, textAlign: 'center', fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BDBCB6'}}>{decode(note, ramp(k, 0.3, 1), frame, 31)}</div>
    </div>
  );
};

/** Top-view ferry heading in screen degrees (0 = up), with a V-shaped wake behind it. */
export const Ferry: React.FC<{at: P; head: number; k: number; t: number; size?: number}> = ({at, head, k, t, size = 96}) => {
  if (k <= 0) return null;
  const w = size * 0.42;
  return (
    <div style={{position: 'absolute', left: at.x - w / 2, top: at.y - size / 2, width: w, height: size, transform: `rotate(${head}deg)`, opacity: k}}>
      <svg width={w * 5} height={size * 3} viewBox={`${-w * 2} 0 ${w * 5} ${size * 3}`} style={{position: 'absolute', left: -w * 2, top: 0, overflow: 'visible'}}>
        {[0, 1, 2].map((i) => {
          const ph = ((t * 1.4 + i / 3) % 1);
          return <path key={i} d={`M${w / 2} ${size * 0.9} L${w / 2 - w * 1.6 * ph} ${size * (0.9 + 1.8 * ph)} M${w / 2} ${size * 0.9} L${w / 2 + w * 1.6 * ph} ${size * (0.9 + 1.8 * ph)}`} stroke="#F2F1EC" strokeWidth={3} opacity={0.55 * (1 - ph)} fill="none" />;
        })}
      </svg>
      <svg width={w} height={size} viewBox="0 0 40 96" style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.8))'}}>
        <path d="M20 2 C30 14 36 30 36 46 L36 88 C36 92 33 94 30 94 L10 94 C7 94 4 92 4 88 L4 46 C4 30 10 14 20 2 Z" fill={C.ink} stroke="#050505" strokeWidth={3} />
        <rect x={10} y={40} width={20} height={36} rx={3} fill="#3A3A37" />
        <rect x={13} y={44} width={14} height={6} fill={AMBER} />
        <rect x={13} y={56} width={14} height={6} fill={AMBER} />
      </svg>
    </div>
  );
};

/** Baggage X-ray monitor: the beam sweeps a suitcase and the packets light up (orange = organic, as on real scanners). */
export const XRayScan: React.FC<{k: number; t: number; frame: number; packets: number; grams: string; place: string; when: string}> = ({k, t, frame, packets, grams, place, when}) => {
  if (k <= 0) return null;
  const W = 900;
  const H = 600;
  const beam = clamp01((t - 0.4) / 1.8);
  const bx = 120 + beam * 560;
  const after = clamp01((t - 2.3) / 0.4);
  const pk = Array.from({length: packets}, (_, i) => ({x: 210 + (i % 4) * 100 + (i >= 4 ? 30 : 0), y: 250 + Math.floor(i / 4) * 92, r: (rnd(i, 3) - 0.5) * 18}));
  return (
    <div style={{position: 'absolute', left: 90, top: 300, width: W, height: H, opacity: clamp01(k * 2), transform: `scale(${0.92 + 0.08 * easeOut(clamp01(k))})`, fontFamily: MONO}}>
      <div style={{position: 'absolute', inset: 0, background: '#0A0E14', border: `3px solid ${AMBER}`, boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px)'}} />
      <div style={{position: 'absolute', left: 24, top: 18, display: 'flex', alignItems: 'baseline', gap: 16}}>
        <span style={{fontSize: 40, fontWeight: 800, color: AMBER}}>X-RAY</span>
        <span style={{fontSize: 18, color: '#BDBCB6'}}>{place}</span>
      </div>
      <div style={{position: 'absolute', right: 24, top: 26, fontSize: 18, color: '#8C9BAA'}}>{when}</div>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="xr">
            <rect x={0} y={0} width={bx} height={H} />
          </clipPath>
          <filter id="xglow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        <g opacity={0.35}>
          <rect x={150} y={180} width={520} height={330} rx={26} fill="none" stroke="#5C6B7A" strokeWidth={3} strokeDasharray="8 8" />
        </g>
        <g clipPath="url(#xr)">
          <rect x={150} y={180} width={520} height={330} rx={26} fill="rgba(120,160,200,0.12)" stroke="#9FB4C8" strokeWidth={5} />
          <rect x={360} y={140} width={100} height={44} rx={10} fill="none" stroke="#9FB4C8" strokeWidth={5} />
          {[190, 630].map((cx) => (
            <circle key={cx} cx={cx} cy={524} r={14} fill="none" stroke="#9FB4C8" strokeWidth={4} />
          ))}
          {Array.from({length: 14}, (_, i) => (
            <ellipse key={i} cx={180 + rnd(i, 1) * 460} cy={200 + rnd(i, 2) * 290} rx={30 + rnd(i, 4) * 50} ry={14 + rnd(i, 5) * 22} fill="rgba(140,170,200,0.10)" />
          ))}
          {pk.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
              <rect x={-38} y={-30} width={76} height={60} rx={10} fill={AMBER} opacity={0.45 + 0.3 * after * (0.5 + 0.5 * Math.sin(frame * 0.25 + i))} filter="url(#xglow)" />
              <rect x={-38} y={-30} width={76} height={60} rx={10} fill="rgba(255,176,0,0.55)" stroke={AMBER} strokeWidth={3} />
            </g>
          ))}
        </g>
        {beam > 0 && beam < 1 ? (
          <>
            <rect x={bx - 30} y={150} width={30} height={400} fill={AMBER} opacity={0.25} filter="url(#xglow)" />
            <line x1={bx} y1={140} x2={bx} y2={560} stroke="#FFF6DA" strokeWidth={4} />
          </>
        ) : null}
      </svg>
      <div style={{position: 'absolute', right: 30, bottom: 26, textAlign: 'right', opacity: after}}>
        <div style={{fontSize: 22, color: '#BDBCB6', letterSpacing: 2}}>{packets} BUNGKUS, BERAT KASAR</div>
        <div style={{fontSize: 76, fontWeight: 800, color: AMBER, lineHeight: 1}}>{decode(grams, after, frame, 77)}</div>
      </div>
    </div>
  );
};

/** Card that flips from the viral claim to the fact (front: claim with a flag, back: the confirmed nationality and emblem). */
export const ProfileFlip: React.FC<{k: number; flip: number; frame: number; frontFlag: string; backEmblem: string; claim: string; fact: string; rows: string[]}> = ({k, flip, frame, frontFlag, backEmblem, claim, fact, rows}) => {
  if (k <= 0) return null;
  const ang = 180 * easeOut(clamp01(flip));
  const back = ang > 90;
  const W = 760;
  const H = 400;
  const chip = (src: string) => (
    <div style={{width: 140, height: 140, borderRadius: '50%', background: '#0B0B0A', border: `4px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <Img src={staticFile(`shared/assets/${src}`)} style={{width: 104, height: 104, objectFit: 'contain', filter: 'grayscale(1) brightness(1.6) contrast(1.15)'}} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 540 - W / 2, top: 380, width: W, height: H, perspective: 1400, opacity: clamp01(k * 2)}}>
      <div style={{position: 'absolute', inset: 0, transform: `rotateY(${back ? ang - 180 : ang}deg) scale(${0.9 + 0.1 * easeOut(clamp01(k))})`, background: 'rgba(8,8,8,0.92)', border: `3px solid ${back ? AMBER : '#5A5A57'}`, boxShadow: '0 30px 60px rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px', boxSizing: 'border-box', fontFamily: MONO}}>
        {chip(back ? backEmblem : frontFlag)}
        <div style={{flex: 1}}>
          <div style={{fontSize: 20, letterSpacing: 4, color: '#BDBCB6'}}>{back ? 'FAKTA' : 'DAKWAAN TULAR'}</div>
          <div style={{fontSize: back ? 52 : 44, fontWeight: 800, color: back ? AMBER : C.ink, lineHeight: 1.05, marginTop: 6}}>{back ? decode(fact, ramp(flip, 0.55, 1), frame, 83) : claim}</div>
          {back
            ? rows.map((r, i) => (
                <div key={r} style={{fontSize: 24, color: C.ink, marginTop: i ? 4 : 14, opacity: ramp(flip, 0.7 + i * 0.1, 0.9 + i * 0.1)}}>
                  {r}
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  );
};
