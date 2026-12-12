import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {MAP, ROUTES} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Hero: flat relief plate. Wide first (Turkiye in frame): a short grey stub out of Malaysia stops at a barrier bar.
// Then one slow push-in (2.8 s, sine) to Malaysia and Myanmar: country labels only, no city pins; two illustrative
// arrows (ship west, plane east) arrive with their rows. Every row carries its number rolling up.
type LL = [number, number]; // [lon, lat]
const BOX = {top: 330, w: 1080, h: 580};
const px = ([lon, lat]: LL): [number, number] => [((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * BOX.w, ((MAP.lat0 - lat) / (MAP.lat0 - MAP.lat1)) * BOX.h];
const MY: LL = [101.6, 4.3];
const MM: LL = [96.3, 19.6];
const TR: LL = [35.0, 39.0];
const WIDE = {f: [BOX.w / 2, BOX.h / 2] as [number, number], s: 1};
const CLOSE = {f: px([99.2, 12.6]), s: 2.6};
export const PUSH = [4.6, 7.4];
export const ROW_AT = [7.2, 9.6, 12.0];
const SEA: LL[] = [[100.2, 4.6], [97.8, 7.0], [96.7, 11.5], [96.4, 15.4]];
const AIR: LL[] = [[102.6, 4.9], [104.2, 11.5], [97.6, 18.2]];

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const withCommas = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** Quadratic/polyline sample in map pixels, cut at `draw` (0..1). */
const sample = (pts: [number, number][], draw: number, n = 48): [number, number][] => {
  if (pts.length === 3) {
    const [a, c, b] = pts;
    return Array.from({length: n + 1}, (_, i) => {
      const u = (i / n) * draw;
      return [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
    });
  }
  const segs = pts.length - 1;
  return Array.from({length: n + 1}, (_, i) => {
    const u = (i / n) * draw * segs;
    const j = Math.min(segs - 1, Math.floor(u));
    const f = u - j;
    return [lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f)];
  });
};

const Arrow: React.FC<{pts: [number, number][]; color: string; dash?: string; head: boolean}> = ({pts, color, dash = '10 12', head}) => {
  if (pts.length < 2) return null;
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[Math.max(0, pts.length - 4)];
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const hx = (r: number, da: number) => `${(x1 - r * Math.cos(ang + da)).toFixed(1)},${(y1 - r * Math.sin(ang + da)).toFixed(1)}`;
  return (
    <g>
      <path d={d} stroke="rgba(5,5,5,0.85)" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={5} fill="none" strokeDasharray={dash} strokeLinecap="round" />
      {head ? <polygon points={`${x1.toFixed(1)},${y1.toFixed(1)} ${hx(22, 0.45)} ${hx(22, -0.45)}`} fill={color} stroke="rgba(5,5,5,0.85)" strokeWidth={2} /> : null}
    </g>
  );
};

const Label: React.FC<{x: number; y: number; text: string; o: number; align?: 'left' | 'right'; color?: string; size?: number}> = ({x, y, text, o, align = 'left', color = C.ink, size = 30}) => (
  <div style={{position: 'absolute', left: align === 'left' ? x : undefined, right: align === 'right' ? BOX.w - x : undefined, top: y - size * 0.7, opacity: o, padding: '2px 10px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 3, color, whiteSpace: 'nowrap'}}>{text}</div>
);

export const RoutesScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const zk = prog(lt, PUSH[0], PUSH[1], CAMERA);
  const s = Math.exp(lerp(Math.log(WIDE.s), Math.log(CLOSE.s), zk));
  const fx = lerp(WIDE.f[0], CLOSE.f[0], zk);
  const fy = lerp(WIDE.f[1], CLOSE.f[1], zk);
  const drift = prog(lt, 0, b - a) * 0.04; // never still: a slow extra push across the whole beat
  const S = s * (1 + drift);
  const scr = (p: [number, number]): [number, number] => [(p[0] - fx) * S + BOX.w / 2, (p[1] - fy) * S + BOX.h / 2];
  const my = scr(px(MY));
  const mm = scr(px(MM));
  const tr = scr(px(TR));
  // the Turkiye stub: 16 percent of the way, grey, then a barrier bar across it
  const stubK = prog(lt, 0.8, 2.2, ARRIVE);
  const wideO = 1 - prog(lt, PUSH[0] - 0.2, PUSH[0] + 0.6);
  const stubEnd: [number, number] = [lerp(my[0], tr[0], 0.16 * stubK), lerp(my[1], tr[1], 0.16 * stubK)];
  const ang = Math.atan2(tr[1] - my[1], tr[0] - my[0]) + Math.PI / 2;
  const bar = 26 * prog(lt, 2.2, 2.6, ARRIVE);
  const sea = sample(SEA.map((p) => scr(px(p))), prog(lt, ROW_AT[1] + 0.2, ROW_AT[1] + 1.6, CAMERA));
  const air = sample(AIR.map((p) => scr(px(p))), prog(lt, ROW_AT[2] + 0.2, ROW_AT[2] + 1.6, CAMERA));
  const closeO = prog(lt, PUSH[1] - 0.6, PUSH[1]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={zk < 0.5 ? ROUTES.kickerWide : ROUTES.kicker} t={t} s={zk < 0.5 ? a : a + PUSH[0] + 1.4} />
      <div style={{position: 'absolute', left: 0, top: BOX.top, width: BOX.w, height: BOX.h, overflow: 'hidden', opacity: rise(t, a, 0.5)}}>
        <Img src={staticFile(MAP.file)} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, transformOrigin: '0 0', transform: `translate(${BOX.w / 2 - fx * S}px, ${BOX.h / 2 - fy * S}px) scale(${S})`, filter: 'brightness(0.55) contrast(1.1)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0) 18%, rgba(5,5,5,0) 82%, rgba(5,5,5,0.7) 100%)'}} />
        <svg width={BOX.w} height={BOX.h} style={{position: 'absolute', inset: 0}}>
          <g opacity={wideO}>
            <Arrow pts={[my, stubEnd]} color={C.mid} dash="8 12" head={false} />
            <line x1={stubEnd[0] - bar * Math.cos(ang)} y1={stubEnd[1] - bar * Math.sin(ang)} x2={stubEnd[0] + bar * Math.cos(ang)} y2={stubEnd[1] + bar * Math.sin(ang)} stroke={BRAND.accent} strokeWidth={8} strokeLinecap="round" />
          </g>
          <Arrow pts={sea} color={C.ink} head={lt > ROW_AT[1] + 1.5} />
          <Arrow pts={air} color={BRAND.accent} dash="2 12" head={lt > ROW_AT[2] + 1.5} />
          <circle cx={my[0]} cy={my[1]} r={9} fill={BRAND.accent} stroke="#050505" strokeWidth={3} />
        </svg>
        <Label x={my[0] + 18} y={my[1] + 34} text={ROUTES.labels.MY} o={rise(t, a + 0.3)} />
        <Label x={tr[0] + 16} y={tr[1]} text={ROUTES.labels.TR} o={rise(t, a + 0.5) * wideO} color={C.mid} />
        <Label x={mm[0] - 14} y={mm[1]} text={ROUTES.labels.MM} o={closeO} align="right" />
        <Label x={sea[sea.length - 1][0] - 40} y={lerp(my[1], mm[1], 0.45)} text="KAPAL" o={rise(t, a + ROW_AT[1] + 1.0)} align="right" size={24} color={C.ink} />
        <Label x={air[air.length - 1][0] + 160} y={lerp(my[1], mm[1], 0.5)} text="PESAWAT" o={rise(t, a + ROW_AT[2] + 1.0)} size={24} color={BRAND.accent} />
        <div style={{position: 'absolute', left: 24, bottom: 14, opacity: rise(t, a + ROW_AT[1] + 0.8) * 0.9, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>{ROUTES.illus}</div>
      </div>
      {/* under the map: wide = the Turkiye line; close = the three rows */}
      <div style={{position: 'absolute', left: 64, top: 960, width: 850, opacity: wideO}}>
        <Reveal text={ROUTES.wideLine} k={wordsK(lt, 1.0, ROUTES.wideLine, 3.0)} hot={['belum', 'sedia']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: '72px', letterSpacing: -1.6, color: C.ink}} />
      </div>
      {ROUTES.rows.map((r, i) => {
        const k = rise(t, a + ROW_AT[i], 0.45);
        const n = r.n * prog(lt, ROW_AT[i], ROW_AT[i] + 1.1, ARRIVE);
        return (
          <div key={r.t} style={{position: 'absolute', left: 64, top: 950 + i * 150, width: 850, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, display: 'flex', alignItems: 'baseline', gap: 22}}>
            <div style={{flex: '0 0 auto', fontFamily: SANS, fontWeight: 800, fontSize: 76, letterSpacing: -2.5, color: i === 0 ? C.ink : BRAND.accent, fontVariantNumeric: 'tabular-nums'}}>{withCommas(n)}</div>
            <Reveal text={r.t} k={wordsK(lt, ROW_AT[i] + 0.3, r.t, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: '44px', letterSpacing: -0.6, color: C.ink}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 1395, opacity: rise(t, a + ROW_AT[2] + 1.4), padding: '6px 14px', border: `3px solid ${BRAND.accent}`, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: BRAND.accent}}>{ROUTES.flightChip}</div>
      <Src text={ROUTES.src} top={1468} o={rise(t, a + 1.4)} />
    </div>
  );
};
