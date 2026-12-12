import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {RollingNumber} from '../../components/motion/RollingNumber';
import type {Quote} from './data';

// Flat 2D panels for the FOKUS "Bahan api jet dan tambang". Every text block stays left of x 910 below y 900.

const clamp01 = (k: number): number => Math.max(0, Math.min(1, k));

/** Words fade in one by one over `k` 0..1 (real letters only, no scramble). */
export const Words: React.FC<{text: string; k: number; style?: React.CSSProperties}> = ({text, k, style}) => {
  const w = text.split(' ');
  return (
    <span style={style}>
      {w.map((x, i) => {
        const o = clamp01(k * (w.length + 2) - i);
        return (
          <span key={i} style={{opacity: o}}>
            {x}
            {i < w.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
};

/** The beat's sentence at the top of the stage (y 300 to ~500). */
export const Headline: React.FC<{text: string; k: number; o: number; y: number}> = ({text, k, o, y}) => (
  <div style={{position: 'absolute', left: 64, top: 300, width: 900, opacity: o, transform: `translateY(${y}px)`}}>
    <Words text={text} k={k} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '64px', letterSpacing: -1.2, color: C.ink}} />
  </div>
);

export const Label: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.mid, size = 24}) => (
  <div style={{fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: 3, color, textTransform: 'uppercase'}}>{children}</div>
);

export const Big: React.FC<{children: React.ReactNode; size: number; color?: string}> = ({children, size, color = C.ink}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.03, color, whiteSpace: 'nowrap'}}>{children}</div>
);

/** A rolling figure with a prefix, e.g. US$ 188 or RM 768. */
export const Rolling: React.FC<{prefix: string; value: number; digits: number; decimals?: number; size: number; color?: string}> = ({prefix, value, digits, decimals = 0, size, color = BRAND.accent}) => (
  <div style={{display: 'flex', alignItems: 'flex-start'}}>
    <span style={{fontFamily: SANS, fontWeight: 800, fontSize: size * 0.5, lineHeight: 1, color, marginTop: size * 0.08, marginRight: 8}}>{prefix}</span>
    <RollingNumber value={value} digits={digits} decimals={decimals} size={size} color={color} />
  </div>
);

/** Statement card: who and when, the sentence in quotes, the source. */
export const QuoteCard: React.FC<{q: Quote; top: number; k: number; o: number}> = ({q, top, k, o}) => (
  <div style={{position: 'absolute', left: 64, top, width: 836, opacity: o, transform: `translateY(${(1 - clamp01(o)) * 30}px)`}}>
    <div style={{display: 'flex', gap: 16, alignItems: 'baseline', flexWrap: 'wrap'}}>
      <Label color={C.ink}>{q.who}</Label>
      <Label color={BRAND.accent}>{q.when}</Label>
    </div>
    <div style={{display: 'flex', marginTop: 22}}>
      <div style={{width: 8, background: BRAND.accent, marginRight: 28, flexShrink: 0}} />
      <Words text={`“${q.text}”`} k={k} style={{fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '58px', letterSpacing: -0.6, color: C.ink}} />
    </div>
    <div style={{marginTop: 22, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>{q.source}</div>
  </div>
);

/** Share of operating cost: solid amber to `lo`, hatched amber from `lo` to `hi` (a range), the rest dark. */
export const CostBar: React.FC<{lo: number; hi: number; k: number; top: number; fuelLabel: string; restLabel: string}> = ({lo, hi, k, top, fuelLabel, restLabel}) => {
  const W = 952;
  const H = 150;
  const g = clamp01(k);
  const loW = (W * lo) / 100;
  const hiW = (W * hi) / 100;
  return (
    <div style={{position: 'absolute', left: 64, top, width: W}}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
        <Label color={BRAND.accent} size={26}>
          {fuelLabel} {Math.round(lo * g)}% hingga {Math.round(hi * g)}%
        </Label>
      </div>
      <svg width={W} height={H} style={{display: 'block'}}>
        <defs>
          <pattern id="hatchAmber" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="14" height="14" fill="#2a2008" />
            <rect width="6" height="14" fill={BRAND.accent} />
          </pattern>
        </defs>
        <rect x={0} y={0} width={W} height={H} fill="#121211" stroke={C.dim} strokeWidth={2} />
        <rect x={0} y={0} width={loW * g} height={H} fill={BRAND.accent} />
        <rect x={loW * g} y={0} width={Math.max(0, (hiW - loW) * g)} height={H} fill="url(#hatchAmber)" />
        <line x1={hiW * g} x2={hiW * g} y1={-8} y2={H + 8} stroke={C.ink} strokeWidth={3} opacity={g} />
      </svg>
      <div style={{marginTop: 18, marginLeft: hiW + 20, width: W - hiW - 40, opacity: g}}>
        <Label>{restLabel}</Label>
      </div>
    </div>
  );
};

/** Two horizontal bars on one scale (per cent). `usual` is a band, `now` a bar that stops short of 1%. */
export const MarginBars: React.FC<{k: number; top: number; usualLabel: string; usualValue: string; nowLabel: string; nowValue: string}> = ({k, top, usualLabel, usualValue, nowLabel, nowValue}) => {
  const PX = 240; // px per 1%
  const g = clamp01(k);
  const g2 = clamp01(k * 1.6 - 0.6);
  const row = (label: string, value: string, el: React.ReactNode, o: number) => (
    <div style={{opacity: o, marginBottom: 46}}>
      <Label>{label}</Label>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 12}}>
        {el}
      </div>
      <div style={{marginTop: 10}}>
        <Big size={54} color={label === nowLabel ? BRAND.accent : C.ink}>{value}</Big>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 64, top, width: 840}}>
      {row(
        usualLabel,
        usualValue,
        <svg width={3 * PX + 4} height={70}>
          <defs>
            <pattern id="hatchInk" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="14" height="14" fill="#151514" />
              <rect width="5" height="14" fill={C.mid} />
            </pattern>
          </defs>
          <rect x={0} y={0} width={2 * PX * g} height={70} fill={C.mid} />
          <rect x={2 * PX * g} y={0} width={PX * g} height={70} fill="url(#hatchInk)" />
        </svg>,
        g > 0 ? 1 : 0,
      )}
      {row(
        nowLabel,
        nowValue,
        <svg width={3 * PX + 4} height={70}>
          <rect x={0} y={0} width={0.92 * PX * g2} height={70} fill={BRAND.accent} />
          <line x1={PX} x2={PX} y1={-10} y2={80} stroke={C.ink} strokeWidth={2} strokeDasharray="6 6" opacity={g2} />
        </svg>,
        g2 > 0 ? 1 : 0,
      )}
    </div>
  );
};

export const HelpRow: React.FC<{big: string; title: string; body: string; k: number; top: number}> = ({big, title, body, k, top}) => {
  const o = clamp01(k * 3);
  return (
    <div style={{position: 'absolute', left: 64, top, width: 836, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, borderTop: `2px solid ${C.line}`, paddingTop: 26}}>
      <Big size={92} color={BRAND.accent}>{big}</Big>
      <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '46px', color: C.ink}}>{title}</div>
      <Words text={body} k={clamp01(k * 1.4 - 0.25)} style={{display: 'block', marginTop: 10, fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: '44px', color: C.mid}} />
    </div>
  );
};

/** Real article crop in a paper frame; `marks` are y bands (image px) that get an amber marker after `hl` 0..1. */
export const ArticleCard: React.FC<{file: string; w: number; h: number; marks: [number, number][]; credit: string; top: number; o: number; hl: number; width?: number}> = ({file, w, h, marks, credit, top, o, hl, width = 836}) => {
  const k = width / w;
  return (
    <div style={{position: 'absolute', left: 64, top, width, opacity: o, transform: `translateY(${(1 - clamp01(o)) * 30}px) rotate(${-0.6 * clamp01(o)}deg)`}}>
      <div style={{position: 'relative', width, height: h * k, background: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', overflow: 'hidden'}}>
        <Img src={staticFile(file)} style={{position: 'absolute', left: 0, top: 0, width, height: h * k}} />
        {marks.map(([a, b], i) => (
          <div key={i} style={{position: 'absolute', left: 8, top: a * k, height: (b - a) * k, width: (width - 16) * clamp01(hl * marks.length - i), background: BRAND.accent, mixBlendMode: 'multiply', opacity: 0.75}} />
        ))}
      </div>
      <div style={{marginTop: 16, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{credit}</div>
    </div>
  );
};
