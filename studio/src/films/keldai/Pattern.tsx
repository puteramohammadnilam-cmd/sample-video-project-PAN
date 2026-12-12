import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {EmblemChip, PLANE_D} from '../radar/ui';
import MAP from './map.json';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};
const EMBLEM = {th: 'emblem_thailand_pd.svg', id: 'emblem_indonesia_pd.svg', jp: 'emblem_japan_pd.svg'} as const;

// ---------- L03: the hook — numbers first ----------
export const HOOK = {a: 0.25, b: 1.05, c: 1.85, prior: 2.7} as const;
export const Hook: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const a = pop(t, HOOK.a, HOOK.a + 0.2);
  const b = pop(t, HOOK.b, HOOK.b + 0.2);
  const c = pop(t, HOOK.c, HOOK.c + 0.2);
  const p = ease(t, HOOK.prior, HOOK.prior + 0.5);
  return (
    <AbsoluteFill>
      {a > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 360, display: 'flex', alignItems: 'baseline', gap: 26, opacity: Math.min(1, a * 1.5), transform: `scale(${1.5 - 0.5 * a})`, transformOrigin: '0 60%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 330, color: ACCENT, letterSpacing: -14, lineHeight: 0.9}}>13</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 70, color: C.ink, letterSpacing: -2, lineHeight: 1}}>rakyat<br />Malaysia.</div>
        </div>
      ) : null}
      {b > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 720, display: 'flex', alignItems: 'center', gap: 22, opacity: Math.min(1, b * 1.5), transform: `translateX(${(1 - b) * 40}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, color: C.ink, letterSpacing: -4, lineHeight: 1}}>3 negara.</div>
          {[EMBLEM.th, EMBLEM.id, EMBLEM.jp].map((src, i) => (
            <EmblemChip key={src} src={src} size={84} k={ease(t, HOOK.b + 0.15 + i * 0.12, HOOK.b + 0.5 + i * 0.12)} />
          ))}
        </div>
      ) : null}
      {c > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 870, opacity: Math.min(1, c * 1.5), transform: `scale(${1.4 - 0.4 * c})`, transformOrigin: '0 60%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 110, letterSpacing: -4, lineHeight: 1, padding: '6px 20px 14px'}}>71 hari.</div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1030, ...SRC, opacity: ease(t, HOOK.c + 0.3, HOOK.c + 0.7)}}>31 Jul – 10 Okt 2026 · Hat Yai · Jakarta · Tokyo</div>
      <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144, ...GLASS, padding: '20px 24px', boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, color: C.ink, lineHeight: 1.2}}>
          Sebelum ini: <span style={{color: ACCENT}}>180 rakyat Malaysia</span> ditahan di luar negara sebagai disyaki keldai dadah.
        </div>
        <div style={{...SRC, marginTop: 10}}>PDRM (JSJN Bukit Aman), Jul 2026 · tempoh 2024 – Apr 2026</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L04: three arrests on one map (Natural Earth, equirectangular 92–146°E, 9°S–38°N) ----------
const MAP_TOP = 600;
type Pt = {x: number; y: number};
const P = Object.fromEntries(Object.entries(MAP.points).map(([k, [x, y]]) => [k, {x, y: y + MAP_TOP}])) as Record<keyof typeof MAP.points, Pt>;
const arc = (a: Pt, b: Pt, lift: number) => (p: number): Pt => {
  const c = {x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - lift};
  return {x: (1 - p) ** 2 * a.x + 2 * (1 - p) * p * c.x + p * p * b.x, y: (1 - p) ** 2 * a.y + 2 * (1 - p) * p * c.y + p * p * b.y};
};
const line = (a: Pt, b: Pt) => (p: number): Pt => ({x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p});
const pathD = (f: (p: number) => Pt, p: number, n = 48) =>
  Array.from({length: n + 1}, (_, i) => f((i / n) * p)).map((q, i) => `${i ? 'L' : 'M'}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join('');

type Case = {
  key: string; country: string; emblem: string; route: (p: number) => Pt; go: [number, number]; mode: 'train' | 'plane';
  at: Pt; card: {x: number; y: number}; title: string; when: string; what: string; link: string; linkSrc: string;
};
export const ROUTE_LAND = [2.4, 4.2, 6.6] as const;
const CASES: Case[] = [
  {key: 'HDY', country: 'Thailand', emblem: EMBLEM.th, route: line(P.BKK, P.HDY), go: [1.2, ROUTE_LAND[0]], mode: 'train', at: P.HDY, card: {x: 262, y: 1010}, title: 'HAT YAI, THAILAND', when: '31 JUL · 3 DITAHAN', what: '87 kg syabu · kereta api', link: '→ untuk sindiket di Malaysia', linkSrc: 'siasatan awal Thailand'},
  {key: 'CGK', country: 'Indonesia', emblem: EMBLEM.id, route: arc(P.KUL, P.CGK, 60), go: [2.8, ROUTE_LAND[1]], mode: 'plane', at: P.CGK, card: {x: 392, y: 1352}, title: 'JAKARTA, INDONESIA', when: '25 SEP · 5 DITAHAN', what: '5 kg etomidate · dari KL', link: '→ dikawal "Madam" di Malaysia', linkSrc: 'polis Indonesia'},
  {key: 'HND', country: 'Japan', emblem: EMBLEM.jp, route: arc(P.KUL, P.HND, 220), go: [4.6, ROUTE_LAND[2]], mode: 'plane', at: P.HND, card: {x: 430, y: 690}, title: 'TOKYO, JEPUN', when: '10 OKT · 5 DITAHAN', what: '5 kg kokain · dari KLIA', link: '→ siasat sindiket di Malaysia', linkSrc: 'polis Tokyo'},
];
const CARD_W = 440;

const CaseCard: React.FC<{c: Case; k: number}> = ({c, k}) => (
  <div style={{position: 'absolute', left: c.card.x, top: c.card.y, width: CARD_W, ...GLASS, padding: '14px 18px', boxSizing: 'border-box', opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 18}px) scale(${0.94 + 0.06 * k})`, transformOrigin: '0 0'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <EmblemChip src={c.emblem} size={70} k={k} />
      <div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: C.ink}}>{c.title}</div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1, color: C.bg, background: ACCENT, padding: '1px 8px', marginTop: 6, display: 'inline-block'}}>{c.when}</div>
      </div>
    </div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 27, color: C.ink, marginTop: 10}}>{c.what}</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: ACCENT, marginTop: 4}}>{c.link}</div>
    <div style={{...SRC, fontSize: 15, marginTop: 2}}>{c.linkSrc}</div>
  </div>
);

export const Routes: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const mapO = ease(t, 0.2, 0.9);
  const lit = (name: string) => CASES.some((c) => c.country === name && t >= c.go[1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={MAP.h + MAP_TOP} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: mapO}}>
        <g transform={`translate(0,${MAP_TOP})`}>
          {Object.entries(MAP.countries).map(([name, d]) => (
            <path key={name} d={d} fill={name === 'Malaysia' ? '#2a2720' : lit(name) ? '#2a2416' : '#141310'} stroke={lit(name) ? '#5c4a1c' : '#2e2b25'} strokeWidth={1.2} />
          ))}
        </g>
        <circle cx={P.KUL.x} cy={P.KUL.y} r={10} fill={C.ink} />
        <text x={P.KUL.x + 18} y={P.KUL.y + 8} fontFamily={MONO} fontSize={22} fill={C.ink} letterSpacing={2}>KUALA LUMPUR</text>
        {CASES.map((c) => {
          const p = interpolate(t, c.go, [0, 1], {...clamp, easing: (x) => 0.5 - 0.5 * Math.cos(Math.PI * x)});
          if (t < c.go[0] - 0.2) return null;
          const pos = c.route(p);
          const ahead = c.route(Math.min(1, p + 0.01));
          const ang = (Math.atan2(ahead.y - pos.y, ahead.x - pos.x) * 180) / Math.PI;
          const landed = t >= c.go[1];
          const ring = landed ? ((t - c.go[1]) % 1.4) / 1.4 : 0;
          return (
            <g key={c.key}>
              {c.mode === 'train' ? <circle cx={P.BKK.x} cy={P.BKK.y} r={6} fill={C.mid} /> : null}
              {c.mode === 'train' ? <text x={P.BKK.x + 16} y={P.BKK.y + 7} fontFamily={MONO} fontSize={18} fill={C.mid}>BANGKOK</text> : null}
              <path d={pathD(c.route, p)} fill="none" stroke={ACCENT} strokeWidth={4} strokeDasharray={c.mode === 'train' ? '10 8' : undefined} strokeLinecap="round" />
              {!landed ? (
                c.mode === 'plane' ? (
                  <g transform={`translate(${pos.x},${pos.y}) rotate(${ang + 90}) scale(0.62) translate(-32,-31)`}>
                    <path d={PLANE_D} fill={ACCENT} />
                  </g>
                ) : (
                  <rect x={pos.x - 9} y={pos.y - 16} width={18} height={32} rx={5} fill={ACCENT} />
                )
              ) : (
                <>
                  <circle cx={c.at.x} cy={c.at.y} r={12} fill={ACCENT} />
                  <circle cx={c.at.x} cy={c.at.y} r={12 + 60 * ring} fill="none" stroke={ACCENT} strokeWidth={3} opacity={1 - ring} />
                </>
              )}
            </g>
          );
        })}
      </svg>
      {CASES.map((c) => (t >= c.go[1] ? <Stamp key={c.key} x={c.at.x} y={c.at.y} k={pop(t, c.go[1], c.go[1] + 0.25)} /> : null))}
      {CASES.map((c) => (
        <CaseCard key={c.key} c={c} k={ease(t, c.go[1] + 0.15, c.go[1] + 0.6)} />
      ))}
    </AbsoluteFill>
  );
};

/** Rotated "DITAHAN" stamp that slams onto an arrest point and fades back to a small tag. */
const Stamp: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <div style={{position: 'absolute', left: x - 70, top: y - 66, transform: `rotate(-8deg) scale(${1.9 - 0.9 * k})`, opacity: Math.min(1, k * 2), border: `4px solid ${ACCENT}`, color: ACCENT, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, padding: '2px 8px', background: 'rgba(5,5,5,0.7)'}}>DITAHAN</div>
);

// ---------- L05: the shoe method, Jakarta vs Tokyo, as two customs X-ray panels (illustration) ----------
export const KASUT = {scanA: [0.7, 2.4], scanB: [2.3, 4.0], gap: 4.3, eq: 5.2} as const;
const PANEL = {x: 72, w: W - 144, h: 310} as const;
// Side-view sneaker in a 760 × 250 box, toe to the right: upper with collar dip, eyelets, insole line, sole.
const UPPER_D = 'M44 192 C36 150 42 112 64 96 C92 76 132 70 162 78 C192 86 212 102 238 102 C264 102 292 72 332 64 C372 58 402 76 432 94 C502 122 602 132 682 150 C722 160 744 176 742 192 Z';
const SOLE_THIN = 'M30 188 L748 188 C756 196 754 214 738 218 L58 218 C36 216 24 204 30 188 Z';
const SOLE_THICK = 'M30 188 L748 188 C758 200 756 236 738 242 L58 242 C34 240 22 220 30 188 Z';
const EYELETS = [[340, 72], [372, 76], [404, 86], [436, 98]] as const;

const XrayShoe: React.FC<{scan: number; reveal: number; thick?: boolean}> = ({scan, reveal, thick}) => {
  const beamX = 20 + scan * 740;
  const sole = thick ? SOLE_THICK : SOLE_THIN;
  const clip = `seen-${thick ? 't' : 'j'}`;
  return (
    <svg width={684} height={225} viewBox="0 0 760 250" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id={clip}>
          <rect x={0} y={-80} width={beamX} height={340} />
        </clipPath>
      </defs>
      <path d={UPPER_D} fill="#1b1a17" />
      <path d={sole} fill="#232220" />
      <g clipPath={`url(#${clip})`}>
        <path d={UPPER_D} fill="#0d1112" stroke="#C9CCC6" strokeWidth={2.5} />
        <path d={sole} fill="#11171a" stroke="#C9CCC6" strokeWidth={2.5} />
        {EYELETS.map(([x, y]) => (
          <circle key={x} cx={x} cy={y + 8} r={5} fill="none" stroke="#C9CCC6" strokeWidth={2} />
        ))}
        <path d="M80 160 C220 154 520 154 712 162" fill="none" stroke="#8C8C88" strokeWidth={2.5} strokeDasharray="8 6" />
        <rect x={100} y={164} width={590} height={22} rx={10} fill={ACCENT} opacity={0.3 + 0.6 * reveal} />
        <rect x={100} y={164} width={590} height={22} rx={10} fill="none" stroke={ACCENT} strokeWidth={3} />
      </g>
      {scan > 0 && scan < 1 ? (
        <>
          <rect x={beamX - 70} y={-20} width={70} height={290} fill="rgba(255,176,0,0.08)" />
          <rect x={beamX - 3} y={-20} width={6} height={290} fill={ACCENT} />
        </>
      ) : null}
      <g opacity={reveal}>
        <line x1={560} y1={58} x2={560} y2={162} stroke={ACCENT} strokeWidth={3} />
        <circle cx={560} cy={175} r={7} fill={ACCENT} />
        <text x={580} y={20} fontFamily={SANS} fontWeight={800} fontSize={46} fill={ACCENT}>500 g</text>
        <text x={582} y={50} fontFamily={MONO} fontSize={20} letterSpacing={2} fill={C.ink}>BAWAH TAPAK</text>
        {thick ? (
          <>
            <line x1={770} y1={188} x2={770} y2={242} stroke={C.ink} strokeWidth={2.5} />
            <line x1={760} y1={188} x2={780} y2={188} stroke={C.ink} strokeWidth={2.5} />
            <line x1={760} y1={242} x2={780} y2={242} stroke={C.ink} strokeWidth={2.5} />
          </>
        ) : null}
      </g>
    </svg>
  );
};

const ShoePanel: React.FC<{top: number; head: string; sub: string; scan: number; reveal: number; k: number; thick?: boolean}> = ({top, head, sub, scan, reveal, k, thick}) => (
  <div style={{position: 'absolute', left: PANEL.x, top, width: PANEL.w, height: PANEL.h, ...GLASS, boxSizing: 'border-box', opacity: k, transform: `translateX(${(1 - k) * 50}px)`}}>
    <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>{head}</div>
    <div style={{position: 'absolute', right: 22, top: 16, fontFamily: MONO, fontSize: 17, letterSpacing: 1.5, color: C.mid, textTransform: 'uppercase'}}>X-ray · ilustrasi</div>
    <div style={{position: 'absolute', left: 22, top: 46, fontFamily: MONO, fontSize: 19, letterSpacing: 1, color: ACCENT, textTransform: 'uppercase', opacity: 0.4 + 0.6 * reveal}}>{sub}</div>
    <div style={{position: 'absolute', left: 90, top: 76}}>
      <XrayShoe scan={scan} reveal={reveal} thick={thick} />
    </div>
  </div>
);

export const Kasut: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const sA = smooth(t, ...KASUT.scanA);
  const sB = smooth(t, ...KASUT.scanB);
  const g = pop(t, KASUT.gap, KASUT.gap + 0.25);
  const eq = ease(t, KASUT.eq, KASUT.eq + 0.5);
  return (
    <AbsoluteFill>
      <ShoePanel top={580} head="25 Sep · Soekarno-Hatta, Jakarta" sub="Etomidate · 2 paket seorang" scan={sA} reveal={ease(t, KASUT.scanA[0] + 0.9, KASUT.scanA[0] + 1.2)} k={ease(t, 0.2, 0.6)} />
      <ShoePanel top={950} head="10 Okt · Haneda, Tokyo" sub="Kokain · tapak tebal luar biasa (FNN)" scan={sB} reveal={ease(t, KASUT.scanB[0] + 0.9, KASUT.scanB[0] + 1.2)} k={ease(t, 1.8, 2.2)} thick />
      {g > 0 ? <div style={{position: 'absolute', left: W / 2 - 170, top: 896, width: 340, textAlign: 'center', transform: `scale(${g})`, background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 0', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}}>15 HARI KEMUDIAN</div> : null}
      <div style={{position: 'absolute', left: 72, top: 1300, width: W - 144, opacity: eq, transform: `translateY(${(1 - eq) * 20}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.ink, letterSpacing: -1.5, lineHeight: 1.1}}>
          5 orang × 2 kasut × 500 g = <span style={{color: ACCENT}}>5 kg</span>
        </div>
        <div style={{...SRC, marginTop: 10}}>Sama di kedua-dua kes · ~1 kg seorang</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L06: who the mules are ----------
type Grp = {place: string; dots: ('sarawak' | 'pahang' | 'na')[]; note: string; sub: string};
const GROUPS: Grp[] = [
  {place: 'HAT YAI', dots: ['sarawak', 'sarawak', 'sarawak'], note: '3 lelaki · 32 – 36 tahun', sub: 'Semua ada rekod dadah'},
  {place: 'JAKARTA', dots: ['sarawak', 'sarawak', 'sarawak', 'pahang', 'pahang'], note: '4 lelaki, 1 wanita · 21 – 30 tahun', sub: '1 ada rekod dadah'},
  {place: 'TOKYO', dots: ['na', 'na', 'na', 'na', 'na'], note: 'Termasuk suami isteri', sub: '2 beritahu kastam: "melancong"'},
];
const DOT_COL = {sarawak: ACCENT, pahang: C.ink, na: '#3A3A37'} as const;
export const SIAPA_AT = [0.6, 2.2, 3.8] as const;

const Person: React.FC<{color: string; k: number}> = ({color, k}) => (
  <svg width={58} height={92} viewBox="0 0 58 92" style={{opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 16}px)`}}>
    <circle cx={29} cy={18} r={15} fill={color} />
    <path d="M4 92 L4 58 C4 44 16 36 29 36 C42 36 54 44 54 58 L54 92 Z" fill={color} />
  </svg>
);

export const Siapa: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {GROUPS.map((g, gi) => {
        const k0 = SIAPA_AT[gi];
        const top = 600 + gi * 255;
        const k = ease(t, k0, k0 + 0.4);
        return (
          <div key={g.place} style={{position: 'absolute', left: 72, top, width: W - 144, opacity: k}}>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>{g.place}</div>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 24, marginTop: 10}}>
              <div style={{display: 'flex', gap: 10}}>
                {g.dots.map((d, i) => (
                  <Person key={i} color={DOT_COL[d]} k={ease(t, k0 + 0.1 + i * 0.08, k0 + 0.4 + i * 0.08)} />
                ))}
              </div>
              <div>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, lineHeight: 1.15}}>{g.note}</div>
                <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: gi === 0 ? ACCENT : C.mid, marginTop: 4}}>{g.sub}</div>
              </div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1380, display: 'flex', gap: 30, fontFamily: MONO, fontSize: 21, letterSpacing: 1, color: C.ink, opacity: ease(t, 4.6, 5.0)}}>
        {([['sarawak', 'Sarawak'], ['pahang', 'Pahang'], ['na', 'Negeri tidak didedahkan']] as const).map(([k, label]) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 20, height: 20, background: DOT_COL[k]}} />
            {label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
