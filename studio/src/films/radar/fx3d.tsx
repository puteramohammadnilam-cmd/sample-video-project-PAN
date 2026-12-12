import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, clamp01, decode, ramp} from './ui';

// Data-on-the-map kit for local RADAR stories, where plain land needs something to say:
// light columns (a 3D bar chart standing on the map), money streams, account nodes, an odometer and phone lures.

type P = {x: number; y: number};
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const lerpP = (a: P, b: P, k: number): P => ({x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});

/** Brand logo in full colour on a white tile (one treatment for app/company logos). */
export const LogoTile: React.FC<{src: string; size: number}> = ({src, size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.22, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}}>
    <Img src={staticFile(`shared/assets/${src}`)} style={{width: size * 0.68, height: size * 0.68, objectFit: 'contain'}} />
  </div>
);

/** A column of light standing on the map; base/top are projected points, k grows it from the ground. */
/** slot: put the label on a fixed rail position (top-centre of the box) with a leader line down to the column tip. */
export const LightColumn: React.FC<{base: P; top: P; k: number; t: number; value: string; label: string; icon?: string; frame: number; slot?: P}> = ({base, top, k, t, value, label, icon, frame, slot}) => {
  if (k <= 0) return null;
  const tip = lerpP(base, top, easeOut(clamp01(k)));
  const dx = tip.x - base.x;
  const dy = tip.y - base.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const wb = 26;
  const wt = 16;
  const poly = [
    [base.x + nx * wb, base.y + ny * wb],
    [tip.x + nx * wt, tip.y + ny * wt],
    [tip.x - nx * wt, tip.y - ny * wt],
    [base.x - nx * wb, base.y - ny * wb],
  ]
    .map((p) => p.join(','))
    .join(' ');
  const id = `col${Math.round(base.x)}${Math.round(base.y)}`;
  const ring = (t * 0.9) % 1;
  const labelK = ramp(k, 0.7, 1);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={base.x} y1={base.y} x2={tip.x} y2={tip.y}>
            <stop offset="0" stopColor={AMBER} stopOpacity={0.95} />
            <stop offset="1" stopColor={AMBER} stopOpacity={0.18} />
          </linearGradient>
          <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <ellipse cx={base.x} cy={base.y} rx={70} ry={24} fill={AMBER} opacity={0.35} filter={`url(#${id}b)`} />
        <ellipse cx={base.x} cy={base.y} rx={30 + 80 * ring} ry={(30 + 80 * ring) * 0.34} fill="none" stroke={AMBER} strokeWidth={3} opacity={(1 - ring) * 0.8} />
        <polygon points={poly} fill={AMBER} opacity={0.35} filter={`url(#${id}b)`} />
        <polygon points={poly} fill={`url(#${id})`} />
        <line x1={base.x} y1={base.y} x2={tip.x} y2={tip.y} stroke="#FFF6DA" strokeWidth={4} opacity={0.8} />
        <circle cx={tip.x} cy={tip.y} r={9} fill="#FFF6DA" />
        {slot ? <line x1={slot.x} y1={slot.y + 86} x2={tip.x} y2={tip.y - 10} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" opacity={labelK} /> : null}
      </svg>
      <div style={{position: 'absolute', left: slot ? slot.x : tip.x, top: slot ? slot.y : tip.y - 16, transform: slot ? `translateX(-50%) translateY(${(1 - labelK) * 20}px)` : `translate(-50%, -100%) scale(${0.8 + 0.2 * labelK})`, opacity: labelK, display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '8px 14px 8px 8px', whiteSpace: 'nowrap', fontFamily: MONO}}>
        {icon ? <LogoTile src={icon} size={54} /> : null}
        <div>
          <div style={{fontSize: 40, fontWeight: 800, color: AMBER, lineHeight: 1}}>{decode(value, labelK, frame, 81)}</div>
          <div style={{fontSize: 19, color: C.ink, marginTop: 4, letterSpacing: 1}}>{label}</div>
        </div>
      </div>
    </>
  );
};

/** Particles of money flowing along a curve from one point to another. */
export const MoneyStream: React.FC<{from: P; to: P; t: number; k: number; bend?: number; n?: number}> = ({from, to, t, k, bend = 120, n = 14}) => {
  if (k <= 0) return null;
  const mid = lerpP(from, to, 0.5);
  const len = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const c = {x: mid.x - ((to.y - from.y) / len) * bend, y: mid.y + ((to.x - from.x) / len) * bend};
  const at = (s: number): P => ({x: (1 - s) ** 2 * from.x + 2 * (1 - s) * s * c.x + s * s * to.x, y: (1 - s) ** 2 * from.y + 2 * (1 - s) * s * c.y + s * s * to.y});
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: k}}>
      <path d={`M${from.x} ${from.y} Q${c.x} ${c.y} ${to.x} ${to.y}`} stroke={AMBER} strokeWidth={2} strokeDasharray="4 10" fill="none" opacity={0.6} />
      {Array.from({length: n}, (_, i) => {
        const s = (t * 0.7 + i / n) % 1;
        const p = at(s);
        const o = Math.sin(Math.PI * s);
        return i % 4 === 0 ? (
          <text key={i} x={p.x} y={p.y} fontFamily={MONO} fontWeight={800} fontSize={18} fill={AMBER} opacity={o} textAnchor="middle" dominantBaseline="middle">
            RM
          </text>
        ) : (
          <rect key={i} x={p.x - 5} y={p.y - 5} width={10} height={10} rx={2} fill={AMBER} opacity={o} />
        );
      })}
    </svg>
  );
};

/** Where the money went: a row of bank-card glyphs; `gone` stamps it LESAP, `caught` stamps DITAHAN instead. */
export const AccountNode: React.FC<{at: P; k: number; count: number; label: string; sub: string; gone: number; caught?: boolean; frame: number}> = ({at, k, count, label, sub, gone, caught, frame}) => {
  if (k <= 0) return null;
  const card = (i: number) => (
    <svg key={i} width={40} height={28} style={{opacity: caught ? 1 : 1 - 0.75 * gone, transform: `translateX(${caught ? 0 : gone * 30 * (i + 1)}px)`}}>
      <rect x={1} y={1} width={38} height={26} rx={4} fill="rgba(5,5,5,0.9)" stroke={C.ink} strokeWidth={2} />
      <rect x={1} y={7} width={38} height={5} fill={C.ink} opacity={0.6} />
      <rect x={6} y={17} width={10} height={5} fill={AMBER} />
    </svg>
  );
  return (
    <div style={{position: 'absolute', left: at.x, top: at.y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * easeOut(k)})`, opacity: Math.min(1, k * 2), fontFamily: MONO, textAlign: 'center'}}>
      <div style={{display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 140 * 1.6}}>{Array.from({length: count}, (_, i) => card(i))}</div>
      <div style={{marginTop: 8, fontSize: 26, fontWeight: 800, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '2px 10px', display: 'inline-block'}}>{decode(label, ramp(k, 0.2, 1), frame, 91)}</div>
      <div style={{fontSize: 17, color: '#BDBCB6', marginTop: 4}}>{sub}</div>
      {gone > 0 ? (
        <div style={{position: 'absolute', left: '50%', top: '30%', transform: `translate(-50%, -50%) rotate(-10deg) scale(${1 + 0.8 * (1 - easeOut(clamp01(gone * 2)))})`, opacity: clamp01(gone * 3), border: `5px solid ${caught ? C.ink : AMBER}`, color: caught ? C.ink : AMBER, background: 'rgba(5,5,5,0.85)', fontWeight: 800, fontSize: 40, letterSpacing: 3, padding: '2px 14px', whiteSpace: 'nowrap'}}>
          {caught ? 'DITAHAN' : 'LESAP'}
        </div>
      ) : null}
    </div>
  );
};

/** Rolling-digit counter (each digit wheel turns continuously, like a petrol pump). */
export const Odometer: React.FC<{value: number; max: number; k: number; x: number; y: number; label: string; sub: string; plus?: boolean}> = ({value, max, k, x, y, label, sub, plus}) => {
  if (k <= 0) return null;
  const L = String(Math.round(max)).length;
  const h = 70;
  const digits = Array.from({length: L}, (_, i) => {
    const pow = 10 ** (L - 1 - i);
    // real odometer: a wheel only turns while everything to its right rolls over (no half-turned digits at rest)
    const base = Math.floor(value / pow) % 10;
    const carry = pow === 1 ? value % 1 : Math.max(0, (value % pow) - (pow - 1));
    const d = base + carry;
    const lead = value < pow && i < L - 1;
    return {d, lead, comma: (L - 1 - i) % 3 === 0 && i < L - 1};
  });
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: k, fontFamily: MONO, textAlign: 'center'}}>
      <div style={{fontSize: 20, letterSpacing: 4, color: '#BDBCB6'}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginTop: 6, background: 'rgba(5,5,5,0.82)', border: `2px solid ${AMBER}`, padding: '6px 16px'}}>
        <span style={{fontSize: 44, fontWeight: 800, color: AMBER, marginRight: 6, lineHeight: `${h}px`}}>RM</span>
        {digits.map((g, i) => (
          <React.Fragment key={i}>
            <div style={{height: h, overflow: 'hidden', opacity: g.lead ? 0.15 : 1}}>
              <div style={{transform: `translateY(${-g.d * h}px)`}}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, j) => (
                  <div key={j} style={{height: h, fontSize: 62, fontWeight: 800, color: AMBER, lineHeight: `${h}px`}}>
                    {n}
                  </div>
                ))}
              </div>
            </div>
            {g.comma ? <span style={{fontSize: 52, fontWeight: 800, color: AMBER, lineHeight: `${h}px`, opacity: g.lead ? 0.15 : 1}}>,</span> : null}
          </React.Fragment>
        ))}
        {plus ? <span style={{fontSize: 52, fontWeight: 800, color: C.ink, lineHeight: `${h}px`, marginLeft: 4}}>+</span> : null}
      </div>
      <div style={{fontSize: 19, color: C.ink, marginTop: 8, letterSpacing: 2}}>{sub}</div>
    </div>
  );
};

/** Phone mock-up of a scam lure: an ad in a feed, or an incoming call. Illustrative only. */
export const LurePhone: React.FC<{kind: 'ad' | 'call'; logo: string; app: string; title: string; line: string; k: number; t: number}> = ({kind, logo, app, title, line, k, t}) => {
  const w = 236;
  const h = 330;
  return (
    <div style={{width: w, height: h, borderRadius: 34, background: '#141413', padding: 9, boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - easeOut(k)) * 60}px)`, boxShadow: '0 16px 30px rgba(0,0,0,0.35)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 26, background: '#0B0B0B', position: 'relative', overflow: 'hidden', fontFamily: MONO, color: C.ink}}>
        <div style={{position: 'absolute', left: '50%', top: 8, width: 70, height: 16, borderRadius: 10, background: '#000', transform: 'translateX(-50%)'}} />
        {kind === 'ad' ? (
          <div style={{position: 'absolute', inset: '34px 12px 12px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <LogoTile src={logo} size={34} />
              <div style={{fontSize: 15, lineHeight: 1.1}}>
                <div style={{fontWeight: 800}}>{app}</div>
                <div style={{color: '#8C8C88', fontSize: 12}}>Ditaja</div>
              </div>
            </div>
            <div style={{marginTop: 14, height: 120, background: AMBER, color: C.bg, borderRadius: 8, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontWeight: 800, fontSize: 21, textAlign: 'center', padding: 8, boxSizing: 'border-box'}}>
              {title}
            </div>
            <div style={{marginTop: 10, fontSize: 14, color: '#BDBCB6', lineHeight: 1.3}}>{line}</div>
            <div style={{marginTop: 10, background: '#2A2A28', borderRadius: 6, fontSize: 14, fontWeight: 800, textAlign: 'center', padding: '6px 0'}}>Hubungi via WhatsApp</div>
          </div>
        ) : (
          <div style={{position: 'absolute', inset: '40px 12px 12px', textAlign: 'center'}}>
            <div style={{fontSize: 13, color: '#8C8C88'}}>Panggilan masuk</div>
            <div style={{marginTop: 10, fontSize: 21, fontWeight: 800}}>{title}</div>
            <div style={{marginTop: 6, fontSize: 14, color: '#BDBCB6', lineHeight: 1.3}}>{line}</div>
            <div style={{position: 'relative', margin: '26px auto 0', width: 76, height: 76}}>
              <div style={{position: 'absolute', inset: -14 * ((t * 1.4) % 1), borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 1 - ((t * 1.4) % 1)}} />
              <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Img src={staticFile(`shared/assets/${logo}`)} style={{width: 38, height: 38}} />
              </div>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-around', marginTop: 22, fontSize: 13, color: '#8C8C88'}}>
              <span>Tolak</span>
              <span style={{color: AMBER, fontWeight: 800}}>Jawab</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
