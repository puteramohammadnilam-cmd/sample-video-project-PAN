import React from 'react';
import {Img, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/JetBrainsMono';
import {C, BRAND} from '../../lib/theme';
import {PaksiMark} from '../../components/PaksiLogo';

// Overlay pieces for PAKSI RADAR, modelled on the @netwatchglobal1 layout (tag, 3-line mono headline, brief, source pill)
// but in PAKSI's palette and with our own badge (viewfinder corners, not their octagon) and a radar-scope logo.

export const MONO = loadFont('normal', {weights: ['400', '500', '700', '800'], subsets: ['latin']}).fontFamily;
export const AMBER = BRAND.accent;
export const TEXT_X = 112;
export const TEXT_W = 790;

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const easeOut = (x: number) => 1 - (1 - x) ** 3;
/** 0 before a, 1 between, 0 after b, with short fades. */
export const span = (t: number, a: number, b: number, fade = 0.25) => Math.min(ramp(t, a, a + fade), 1 - ramp(t, b - fade, b));

const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/**
 * Type-on reveal, left to right, p 0..1: a character is either its real self or blank, never a random glyph, so a paused
 * frame or screenshot never shows scrambled text (user, 28 Okt 2026; replaced the Netwatch-style scramble for posts from then
 * on). Same signature as before, so every caller (headline, pins, seals, date, cards, credits, sources) changed with it.
 */
export const decode = (text: string, p: number, _frame?: number, _seed = 0) =>
  text
    .split('')
    .map((ch, i) => {
      if (ch === ' ' || p >= 1) return ch;
      if (p <= 0) return '\u00A0';
      return p >= i / text.length ? ch : ' ';
    })
    .join('');

export type Seg = {w: string; s?: 'r' | 'b' | 'a'};

/** One headline line: decoded as one string (mono keeps widths), then split back into its styled words. */
export const HeadLine: React.FC<{segs: Seg[]; p: number; frame: number; seed: number; size: number}> = ({segs, p, frame, seed, size}) => {
  const full = segs.map((s) => s.w).join(' ');
  const shown = decode(full, p, frame, seed);
  let at = 0;
  return (
    <div style={{whiteSpace: 'pre', fontSize: size, lineHeight: 1.02, letterSpacing: -0.5}}>
      {segs.map((s, i) => {
        const part = shown.slice(at, at + s.w.length);
        at += s.w.length + 1;
        const style: React.CSSProperties = s.s === 'a' ? {color: AMBER, fontWeight: 800} : s.s === 'b' ? {color: C.ink, fontWeight: 800} : {color: C.ink, fontWeight: 400};
        return (
          <span key={i} style={style}>
            {part}
            {i < segs.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
};

/** TERKINI tag: outline first, then the amber fill runs across like a loading bar. */
export const Tag: React.FC<{label: string; p: number; frame: number}> = ({label, p, frame}) => {
  const fill = easeOut(ramp(p, 0.25, 1));
  const width = Math.max(236, label.length * 19 + 48);
  return (
    <div style={{position: 'relative', width, height: 44, border: `2px solid ${C.ink}`, opacity: p > 0 ? 1 : 0, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', inset: 3, width: `calc(${fill * 100}% - 6px)`, background: AMBER}} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.bg, letterSpacing: 2}}>
        {decode(label, ramp(p, 0.45, 1), frame, 7)}
      </div>
    </div>
  );
};

/** Barcode + micro text, like Netwatch's archive tag; ours carries the series name and date. */
export const Barcode: React.FC<{lines: string[]; k: number}> = ({lines, k}) => (
  <div style={{opacity: k, display: 'flex', flexDirection: 'column', gap: 3}}>
    <svg width={118} height={26}>
      {Array.from({length: 34}, (_, i) => (
        <rect key={i} x={i * 3.5} y={0} width={rnd(i, 3) > 0.55 ? 2.2 : 1} height={26} fill={C.mid} />
      ))}
    </svg>
    {lines.map((l) => (
      <div key={l} style={{fontFamily: MONO, fontSize: 11, lineHeight: 1.1, color: '#6A6A66', letterSpacing: 0.5}}>
        {l}
      </div>
    ))}
  </div>
);

/** PAKSI RADAR logo: the mark inside a radar scope with a rotating sweep (Netwatch's corner globe, made ours). */
export const Scope: React.FC<{t: number; size?: number}> = ({t, size = 124}) => {
  const ang = (t / 6) * 360;
  return (
    <div style={{position: 'relative', width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `2px solid rgba(242,241,236,0.28)`, background: 'rgba(5,5,5,0.55)'}}>
      <div style={{position: 'absolute', inset: 0, background: `conic-gradient(from ${ang}deg, rgba(255,176,0,0.55), rgba(255,176,0,0) 70deg, rgba(255,176,0,0) 360deg)`}} />
      <div style={{position: 'absolute', inset: size * 0.22, borderRadius: '50%', border: '1px solid rgba(242,241,236,0.18)'}} />
      <div style={{position: 'absolute', left: size / 2 - 0.5, top: 0, width: 1, height: size, background: 'rgba(242,241,236,0.14)'}} />
      <div style={{position: 'absolute', top: size / 2 - 0.5, left: 0, height: 1, width: size, background: 'rgba(242,241,236,0.14)'}} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <PaksiMark height={size * 0.38} color={C.ink} accent={AMBER} />
      </div>
    </div>
  );
};

/** Pixel checker + series line + date, top-left (Netwatch: tiny tag above an orange date). */
export const DateStamp: React.FC<{date: string; frame: number; p: number}> = ({date, frame, p}) => (
  <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>
    <svg width={34} height={34} style={{marginBottom: 4}}>
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => ((r + c) % 2 === 0 ? <rect key={`${r}${c}`} x={c * 8.5} y={r * 8.5} width={8.5} height={8.5} fill={(r * 4 + c) % 5 === 0 ? AMBER : '#5A5A57'} /> : null)))}
    </svg>
    <div>
      <div style={{fontFamily: MONO, fontSize: 14, color: '#77776F', letterSpacing: 1}}>PAKSI\\RADAR</div>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, color: AMBER, lineHeight: 1}}>{decode(date, p, frame, 3)}</div>
    </div>
  </div>
);

/** PAKSI badge: a dark glass square with amber viewfinder corners, holding the story's key number. */
/** img: a file in public/shared/assets. 'photo' fills the frame (greyscale), 'emblem' sits centred in silver, like Netwatch's seals. */
export type BadgeImg = {src: string; fit: 'photo' | 'emblem'; credit?: string};

/** Badge scale at reveal k. slam: drops in from 1.8x and lands hard (paired with a shake + flash in the engine). */
export const badgeScale = (k: number, slam?: boolean) => (slam ? 1 + 0.8 * (1 - easeOut(clamp01(k * 2.2))) : 0.7 + 0.3 * easeOut(clamp01(k * 1.4)) + 0.04 * Math.sin(Math.min(1, k) * Math.PI));

export const Badge: React.FC<{x: number; y: number; k: number; frame: number; label: string; big?: string; unit?: string; sub: string; img?: BadgeImg; slam?: boolean; icon?: string}> = ({x, y, k, frame, label, big = '', unit, sub, img, slam, icon}) => {
  if (k <= 0) return null;
  const w = 340;
  const h = 300;
  const s = badgeScale(k, slam);
  const flick = !slam && k < 0.35 ? (Math.floor(frame / 2) % 2 ? 0.35 : 1) : 1;
  const corner = (cx: number, cy: number, sx: number, sy: number) => (
    <path key={`${cx}${cy}`} d={`M${cx} ${cy + sy * 54} L${cx} ${cy} L${cx + sx * 54} ${cy}`} stroke={AMBER} strokeWidth={7} fill="none" strokeLinecap="square" />
  );
  const pBig = ramp(k, 0.3, 1);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(-4deg) scale(${s})`, opacity: Math.min(1, k * 2) * flick}}>
      <div style={{position: 'absolute', inset: 10, background: 'rgba(8,8,8,0.78)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', inset: 10, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 5px)'}} />
      <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {corner(4, 4, 1, 1)}
        {corner(w - 4, 4, -1, 1)}
        {corner(4, h - 4, 1, -1)}
        {corner(w - 4, h - 4, -1, -1)}
      </svg>
      {img ? (
        <>
          <Img
            src={staticFile(`shared/assets/${img.src}`)}
            style={{position: 'absolute', inset: img.fit === 'photo' ? 10 : 48, width: img.fit === 'photo' ? w - 20 : w - 96, height: img.fit === 'photo' ? h - 20 : h - 96, objectFit: img.fit === 'photo' ? 'cover' : 'contain', objectPosition: 'center 20%', filter: img.fit === 'photo' ? 'grayscale(1) contrast(1.1)' : 'grayscale(1) brightness(1.7) contrast(1.15)', opacity: ramp(k, 0.2, 0.7)}}
          />
          <div style={{position: 'absolute', inset: 10, background: 'linear-gradient(180deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0) 28%, rgba(5,5,5,0) 70%, rgba(5,5,5,0.85) 100%)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 3, color: C.ink}}>{decode(label, ramp(k, 0.1, 0.8), frame, 11)}</div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 24, display: 'flex', justifyContent: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: sub.length > 16 ? 19 : 22, letterSpacing: sub.length > 16 ? 0.5 : 2, color: C.bg, background: AMBER, padding: '2px 10px', fontWeight: 700}}>{decode(sub, ramp(k, 0.5, 1), frame, 19)}</div>
          </div>
          {img.credit ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 6, textAlign: 'center', fontFamily: MONO, fontSize: 13, color: '#8C8C88'}}>{img.credit}</div> : null}
        </>
      ) : (
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, color: C.ink, gap: 2}}>
        {icon ? <EmblemChip src={icon} size={76} k={k} /> : null}
        <div style={{fontSize: 24, letterSpacing: 4, color: '#BDBCB6'}}>{decode(label, ramp(k, 0.1, 0.8), frame, 11)}</div>
        <div style={{fontSize: icon ? 88 : 104, fontWeight: 800, lineHeight: 1, color: AMBER, letterSpacing: -3}}>{decode(big, pBig, frame, 13)}</div>
        {unit ? <div style={{fontSize: 46, fontWeight: 800, lineHeight: 1, letterSpacing: 2}}>{decode(unit, pBig, frame, 17)}</div> : null}
        <div style={{marginTop: 8, fontSize: sub.length > 15 ? 19 : 22, letterSpacing: sub.length > 15 ? 1 : 3, color: C.bg, background: AMBER, padding: '2px 10px', fontWeight: 700}}>{decode(sub, ramp(k, 0.5, 1), frame, 19)}</div>
      </div>
      )}
    </div>
  );
};

/** Radar blip: amber dot, sonar rings, label with a leader line. */
export const Pin: React.FC<{x: number; y: number; k: number; t: number; frame: number; label: string; sub?: string; side?: 'left' | 'right'; tone?: 'amber' | 'ink'; icon?: string; subPx?: number}> = ({x, y, k, t, frame, label, sub, side = 'right', tone = 'amber', icon, subPx = 22}) => {
  const col = tone === 'ink' ? C.ink : AMBER;
  if (k <= 0) return null;
  const rings = [0, 0.6].map((off) => ((t + off) % 1.2) / 1.2);
  const dir = side === 'right' ? 1 : -1;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, k * 3)}}>
      {rings.map((r, i) => (
        <div key={i} style={{position: 'absolute', left: -90 * r, top: -90 * r, width: 180 * r, height: 180 * r, borderRadius: '50%', border: `3px solid ${col}`, opacity: (1 - r) * 0.9}} />
      ))}
      <div style={{position: 'absolute', left: -11, top: -11, width: 22, height: 22, borderRadius: '50%', background: col, boxShadow: `0 0 24px ${col}`}} />
      <div style={{position: 'absolute', top: -1.5, left: dir > 0 ? 20 : -20 - 70 * easeOut(clamp01(k * 2)), width: 70 * easeOut(clamp01(k * 2)), height: 3, background: C.ink}} />
      <div style={{position: 'absolute', top: -26, [dir > 0 ? 'left' : 'right']: 100, whiteSpace: 'nowrap', fontFamily: MONO, textAlign: dir > 0 ? 'left' : 'right', display: 'flex', flexDirection: dir > 0 ? 'row' : 'row-reverse', alignItems: 'flex-start', gap: 10}}>
        {icon ? <EmblemChip src={icon} size={74} k={k} /> : null}
        <div>
        <div style={{fontSize: 34, fontWeight: 800, color: C.ink, background: 'rgba(5,5,5,0.72)', padding: '2px 10px'}}>{decode(label, ramp(k, 0.2, 1), frame, 23)}</div>
        {sub ? <div style={{fontSize: subPx, color: col, padding: '3px 10px', fontWeight: 700, background: 'rgba(5,5,5,0.62)', display: 'inline-block'}}>{decode(sub, ramp(k, 0.4, 1), frame, 29)}</div> : null}
        </div>
      </div>
    </div>
  );
};

/** Expanding sonar ring on the map: the RADAR sonic logo made visible. */
export const SonarRing: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 1.4) return null;
  const r = easeOut(t / 1.4) * 760;
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: `4px solid ${AMBER}`, opacity: 0.75 * (1 - t / 1.4)}} />;
};

// Deterministic torn edge: a jagged polygon all the way round.
const tornPath = (w: number, h: number, seed: number) => {
  const pts: string[] = [];
  const step = 16;
  const j = (i: number, a: number) => 4 + rnd(i + seed, a) * 13;
  for (let x = 0; x <= w; x += step) pts.push(`${x}px ${j(x, 1)}px`);
  for (let y = 0; y <= h; y += step) pts.push(`${w - j(y, 2)}px ${y}px`);
  for (let x = w; x >= 0; x -= step) pts.push(`${x}px ${h - j(x, 3)}px`);
  for (let y = h; y >= 0; y -= step) pts.push(`${j(y, 4)}px ${y}px`);
  return `polygon(${pts.join(',')})`;
};

/** Netwatch's torn-paper footage frame, used here as an evidence printout. eased: k is already eased by the caller (motion grammar). */
export const TORN_DROP = 220;
export const TornCard: React.FC<{k: number; credit: string; frame: number; h?: number; eased?: boolean; children: React.ReactNode}> = ({k, credit, frame, h = 1040, eased, children}) => {
  if (k <= 0) return null;
  const w = 940;
  const e = eased ? k : easeOut(k);
  return (
    <div style={{position: 'absolute', left: 70, top: 360, width: w}}>
      <div style={{filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.75))', transform: `translateY(${(1 - e) * TORN_DROP}px) rotate(${-1.2 - (1 - e) * 6}deg)`, opacity: Math.min(1, k * 2.5)}}>
        <div style={{width: w, height: h, background: '#ECEAE3', clipPath: tornPath(w, h, 5), position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.5), rgba(0,0,0,0.08) 90%)'}} />
          {children}
        </div>
      </div>
      <div style={{marginTop: 26, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: AMBER, opacity: Math.min(1, k * 2)}}>{decode(credit, ramp(k, 0.3, 1), frame, 37)}</div>
    </div>
  );
};

/** Ink colours for content printed on the torn card. */
export const PAPER = {ink: '#0D0D0C', mid: '#5E5D58', line: '#BEBBB2'} as const;

/** Top-view airliner, nose up, 64×64. */
export const PLANE_D = 'M32 2C35 2 36 6 36 10L36 24L60 36L60 41L36 34L36 50L44 56L44 60L32 57L20 60L20 56L28 50L28 34L4 41L4 36L28 24L28 10C28 6 29 2 32 2Z';

/** Top-view light fighter (FA-50 class: pointed nose, trapezoid wings, tailplanes, one nozzle), nose up, 64×64. */
export const FIGHTER_D = 'M32 2L34 10L35 18L37 24L58 37L59 42L37 42L36 48L48 55L48 59L35 58L34 62L30 62L29 58L16 59L16 55L28 48L27 42L5 42L6 37L27 24L29 18L30 10Z';

/** Plane flyby: icon heading along its path with a dashed trail behind; optional tag beside it.
 * hero: a big jet with engine glow and a fading contrail; formation: a wingman behind-right; fighter: fighter silhouette, amber canopy. */
export const Plane: React.FC<{pts: {x: number; y: number}[]; head: number; k: number; frame: number; tag?: string; tagK?: number; note?: string; tagSide?: 'left' | 'right'; hero?: boolean; formation?: boolean; fighter?: boolean; contrail?: {x: number; y: number}[]}> = ({pts, head, k, frame, tag, tagK = 0, note, tagSide = 'right', hero, formation, fighter, contrail = []}) => {
  if (k <= 0 || pts.length < 2) return null;
  const at = pts[pts.length - 1];
  const size = hero ? 150 : 72;
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const rad = (head * Math.PI) / 180;
  const fwd = {x: Math.sin(rad), y: -Math.cos(rad)};
  const right = {x: Math.cos(rad), y: Math.sin(rad)};
  const jets = [{x: at.x, y: at.y}, ...(formation ? [{x: at.x + right.x * 110 - fwd.x * 130, y: at.y + right.y * 110 - fwd.y * 130}] : [])];
  const tail = contrail;
  const jet = (p: {x: number; y: number}, i: number) => (
    <div key={i} style={{position: 'absolute', left: p.x - size / 2, top: p.y - size / 2, width: size, height: size, opacity: k, transform: `rotate(${head}deg)`, filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.75))'}}>
      {hero ? <div style={{position: 'absolute', left: size / 2 - 22, top: size * 0.86, width: 44, height: 44, borderRadius: '50%', background: `radial-gradient(circle, ${AMBER} 0%, rgba(255,176,0,0.35) 40%, rgba(255,176,0,0) 70%)`, opacity: 0.75 + 0.25 * Math.sin(frame * 0.9)}} /> : null}
      <svg width={size} height={size} viewBox="0 0 64 64" style={{position: 'absolute', inset: 0}}>
        <path d={fighter ? FIGHTER_D : PLANE_D} fill={C.ink} stroke={C.bg} strokeWidth={hero ? 1.2 : 2} />
        <path d={fighter ? 'M30.6 10Q32 5.5 33.4 10L33.4 19L30.6 19Z' : 'M28 24L36 24L36 34L28 34Z'} fill={AMBER} />
      </svg>
    </div>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k, overflow: 'visible'}}>
        {hero
          ? tail.slice(1).map((p, i) => (
              <line key={i} x1={tail[i].x} y1={tail[i].y} x2={p.x} y2={p.y} stroke="#F2F1EC" strokeWidth={24} strokeLinecap="butt" opacity={(0.55 * (i + 1)) / tail.length} />
            ))
          : null}
        <path d={d} stroke={AMBER} strokeWidth={hero ? 5 : 4} strokeDasharray="14 12" fill="none" strokeLinecap="round" opacity={0.85} />
      </svg>
      {jets.map(jet)}
      {tag && tagK > 0 ? (
        <div style={{position: 'absolute', top: at.y - 22 + (hero ? 70 : 0), opacity: tagK, fontFamily: MONO, whiteSpace: 'nowrap', textAlign: tagSide === 'left' ? 'right' : 'left', ...(tagSide === 'left' ? {right: 1080 - at.x + size * 0.6} : {left: at.x + size * 0.6})}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: hero ? 30 : 26, padding: '3px 10px'}}>{decode(tag, tagK, frame, 61)}</div>
          {note ? <div style={{fontSize: 16, color: '#9A9993', marginTop: 4, letterSpacing: 1}}>{note}</div> : null}
        </div>
      ) : null}
    </>
  );
};

/** Radar sweep spreading over the map from (x, y); blips light up as it passes. t = seconds since it started (lasts 1.8 s). */
export const RadarSweep: React.FC<{x: number; y: number; t: number; blips: {x: number; y: number}[]}> = ({x, y, t, blips}) => {
  if (t < 0 || t > 2.6) return null;
  const grow = easeOut(clamp01(t / 1.2));
  const r = 120 + 620 * grow;
  const fade = 1 - clamp01((t - 1.8) / 0.8);
  const ang = t * 300;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: fade, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', border: `3px solid rgba(255,176,0,0.8)`}}>
        <div style={{position: 'absolute', inset: 0, background: `conic-gradient(from ${ang}deg, rgba(255,176,0,0.45), rgba(255,176,0,0) 80deg, rgba(255,176,0,0) 360deg)`}} />
        {[0.33, 0.66].map((f) => (
          <div key={f} style={{position: 'absolute', inset: r * (1 - f), borderRadius: '50%', border: '1px solid rgba(255,176,0,0.35)'}} />
        ))}
      </div>
      {blips.map((b, i) => {
        const bk = clamp01((t - 0.6 - i * 0.12) / 0.2);
        const ring = ((t * 1.2 + i * 0.3) % 1);
        return bk > 0 ? (
          <div key={i} style={{position: 'absolute', left: b.x, top: b.y, opacity: bk}}>
            <div style={{position: 'absolute', left: -60 * ring, top: -60 * ring, width: 120 * ring, height: 120 * ring, borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 1 - ring}} />
            <div style={{position: 'absolute', left: -13, top: -13, width: 26, height: 26, borderRadius: '50%', background: AMBER, boxShadow: `0 0 30px ${AMBER}`}} />
          </div>
        ) : null;
      })}
    </div>
  );
};

/** Gunsight-style frame over a photo: ring, gapped crosshair, corner ticks. No fake readouts. */
export const Reticle: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const k = easeOut(clamp01(t / 0.5));
  const r = 150 - 40 * k;
  return (
    <svg width={2 * r + 80} height={2 * r + 80} style={{position: 'absolute', left: x - r - 40, top: y - r - 40, opacity: k, overflow: 'visible'}}>
      <g transform={`translate(${r + 40} ${r + 40}) rotate(${t * 12})`} stroke={AMBER} fill="none" strokeWidth={4}>
        <circle r={r} strokeDasharray="22 10" />
        <circle r={6} fill={AMBER} />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1={0} y1={-r - 30} x2={0} y2={-r * 0.45} transform={`rotate(${a})`} />
        ))}
      </g>
    </svg>
  );
};

/** Round dark chip holding a national emblem or flag in silver (Netwatch-style), from public/shared/assets. */
export const EmblemChip: React.FC<{src: string; size: number; k: number}> = ({src, size, k}) => (
  <div style={{width: size, height: size, flexShrink: 0, borderRadius: '50%', background: 'rgba(8,8,8,0.85)', border: `2px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', opacity: ramp(k, 0.1, 0.6), boxShadow: '0 6px 16px rgba(0,0,0,0.6)'}}>
    <Img src={staticFile(`shared/assets/${src}`)} style={{width: size * 0.72, height: size * 0.72, objectFit: 'contain', filter: 'grayscale(1) brightness(1.7) contrast(1.15)'}} />
  </div>
);

/** Territory seal (@insidegeopolitics look, 24 Oct 2026): the place's emblem in silver on its own land, inside a thin ring in
 * its two flag colours, name set round the bottom. k 0..1: ring draws on, emblem settles, name decodes. src is already silver
 * (tools/emblems.py); a flag stays in colour. */
export const Seal: React.FC<{x: number; y: number; k: number; frame: number; src: string; name: string; ring: [string, string]; flag?: boolean; size?: number; emblemK?: number; halo?: boolean}> = ({x, y, k, frame, src, name, ring, flag, size = 300, emblemK = 0.58, halo = true}) => {
  if (k <= 0) return null;
  const c = size / 2;
  const r = c - 4;
  const circ = 2 * Math.PI * r;
  const draw = easeOut(ramp(k, 0, 0.7));
  const em = easeOut(ramp(k, 0.15, 0.75));
  const arc = (col: string, from: number) => (
    <circle cx={c} cy={c} r={r} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${0.45 * circ * draw} ${circ}`} transform={`rotate(${from} ${c} ${c})`} />
  );
  const text = r - 16; // name baseline: inside the ring, letters face the centre
  const id = `seal-${name.replace(/\W/g, '')}`;
  return (
    <div style={{position: 'absolute', left: x - c, top: y - c, width: size, height: size, opacity: Math.min(1, k * 2.5)}}>
      {halo ? <div style={{position: 'absolute', inset: -size * 0.2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(5,5,5,0.6) 0%, rgba(5,5,5,0.3) 45%, rgba(5,5,5,0) 70%)'}} /> : null}
      <svg width={size} height={size} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <path id={id} d={`M ${c - text} ${c} A ${text} ${text} 0 0 0 ${c + text} ${c}`} />
        </defs>
        {arc(ring[0], 150)}
        {arc(ring[1], 330)}
        <circle cx={c} cy={c} r={r - 9} fill="none" stroke={C.ink} strokeOpacity={0.3 * draw} strokeWidth={1.5} strokeDasharray="2 7" />
        <text fill={C.ink} fontFamily={MONO} fontWeight={700} fontSize={Math.round(size * 0.064)} letterSpacing={size * 0.018} textAnchor="middle">
          <textPath href={`#${id}`} startOffset="50%">{decode(name.toUpperCase(), ramp(k, 0.4, 1), frame, 37)}</textPath>
        </text>
      </svg>
      <Img
        src={staticFile(`shared/assets/${src}`)}
        style={{position: 'absolute', left: c - (size * emblemK) / 2, top: c - size * (emblemK / 2 + 0.04), width: size * emblemK, height: size * emblemK, objectFit: 'contain', opacity: em, transform: `scale(${1.12 - 0.12 * em})`,
          borderRadius: flag ? 6 : 0, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.75))'}}
      />
    </div>
  );
};
