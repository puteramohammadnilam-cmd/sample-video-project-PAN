import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog, speedOf, blurFor} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {GROUPS, RIVER} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Money river (Sankey, vertical). SCALE: every stream is SC px wide per RM1 juta of allocation (speech figures in data.ts),
// so the trunk is sum(alloc) * SC wide and each stream below is alloc * SC wide. "Kumpulan lain" = sum of all other GROUPS.
const SC = 1.9;
const FPS = 30;
const TRUNK_TOP = 590; // trunk enters here
const SPLIT_Y = 705; // trunk splits here
const POOL_Y = 945; // streams land here
const POOL_H = 64;
const POOL_BOTTOM = POOL_Y + POOL_H;
const LEFT = 64;
const RIGHT = 898;
const T0 = 3.0; // first split (s after a)
const STAG = 0.55;
const DUR = 0.95;

type Row = {key: string; label: string; alloc: number};
// Short label = data name cut at its first comma or " dan " (nothing invented).
const shortName = (n: string): string => n.split(',')[0].split(' dan ')[0];
const juta = (v: number): string => `RM${v.toFixed(1)} juta`;
const hotWords = (h: string[]): string[] => h.flatMap((p) => p.split(' ').flatMap((w) => [w, `${w},`, `${w}.`]));

const named: Row[] = RIVER.named.map((k) => {
  const g = GROUPS.find((x) => x.key === k)!;
  return {key: k, label: shortName(g.name), alloc: g.alloc};
});
const sumNamed = named.reduce((s, r) => s + r.alloc, 0);
const OFFICIAL_TOTAL = 263.72; // official total (data.ts TOTAL.rm): the six labels add up to this
const sumAll = OFFICIAL_TOTAL;
const ROWS: Row[] = [...named, {key: 'other', label: RIVER.otherLabel, alloc: sumAll - sumNamed}];
const WID = ROWS.map((r) => r.alloc * SC);
const TRUNK_W = WID.reduce((s, w) => s + w, 0);
const GAP = (RIGHT - LEFT - TRUNK_W) / (ROWS.length - 1);
const TRUNK_L = (LEFT + RIGHT) / 2 - TRUNK_W / 2;
const SRC_X: number[] = [];
const DST_X: number[] = [];
{
  let s = TRUNK_L;
  let d = LEFT;
  WID.forEach((w) => {
    SRC_X.push(s + w / 2);
    DST_X.push(d + w / 2);
    s += w;
    d += w + GAP;
  });
}
// Labels sit centred under their own pool, in two rows (A just under, B lower) so narrow neighbours never collide.
const ROW = [1, 0, 1, 0, 1, 0];
const LBL_W = [270, 190, 190, 190, 190, 190];
const ROW_GAP = 150;
const LABEL_X = (i: number): number => Math.min(RIGHT - LBL_W[i], Math.max(LEFT, i === 0 ? LEFT : DST_X[i] - LBL_W[i] / 2));
const LEVEL_Y = [POOL_BOTTOM + 30, POOL_BOTTOM + 30 + ROW_GAP];

// Filled ribbon between two beziers (left edge down, right edge back up): neighbours never overlap on the bend.
const ribbonD = (i: number): string => {
  const ym = (SPLIT_Y + POOL_Y) / 2;
  const sl = SRC_X[i] - WID[i] / 2;
  const sr = SRC_X[i] + WID[i] / 2;
  const dl = DST_X[i] - WID[i] / 2;
  const dr = DST_X[i] + WID[i] / 2;
  return `M ${sl} ${SPLIT_Y - 1} C ${sl} ${ym} ${dl} ${ym} ${dl} ${POOL_Y + 1} L ${dr} ${POOL_Y + 1} C ${dr} ${ym} ${sr} ${ym} ${sr} ${SPLIT_Y - 1} Z`;
};
const pathD = (i: number): string => {
  const ym = (SPLIT_Y + POOL_Y) / 2;
  return `M ${SRC_X[i]} ${SPLIT_Y - 1} C ${SRC_X[i]} ${ym} ${DST_X[i]} ${ym} ${DST_X[i]} ${POOL_Y + 1}`;
};

export const RiverScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const flow = lt * 170; // dash travel, px/s
  const trunkP = ARRIVE(prog(lt, 0.3, 1.5));
  const numP = prog(lt, 0.6, 2.4, CAMERA);
  const numV = 250 + 13.72 * numP;
  const numBlur = blurFor(speedOf((x) => 250 + 13.72 * prog(x, 0.6, 2.4, CAMERA), lt, FPS) * 8, FPS);
  const lineK = wordsK(lt, 0.2, RIVER.line, 3.4);

  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={RIVER.kicker} t={lt} s={0} />
      <Say text={RIVER.line} top={318} k={lineK} size={44} hot={hotWords(RIVER.hot)} />
      <div style={{position: 'absolute', left: LEFT, top: 452, display: 'flex', alignItems: 'flex-end', gap: 14, opacity: rise(lt, 0.5)}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: '86px', color: BRAND.accent}}>RM</span>
        <RollingNumber value={numV} digits={3} decimals={2} size={96} blur={numBlur} />
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: '86px', color: BRAND.accent}}>juta</span>
      </div>

      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          {ROWS.map((_, i) => (
            <clipPath key={i} id={`rvR${i}`}>
              <path d={ribbonD(i)} />
            </clipPath>
          ))}
          <clipPath id="rvTrunk">
            <rect x={0} y={TRUNK_TOP} width={1080} height={(SPLIT_Y - TRUNK_TOP + 2) * trunkP} />
          </clipPath>
          {ROWS.map((_, i) => {
            const p = ARRIVE(prog(lt, T0 + i * STAG, T0 + i * STAG + DUR));
            return (
              <clipPath key={i} id={`rvS${i}`}>
                <rect x={0} y={SPLIT_Y - 2} width={1080} height={(POOL_Y - SPLIT_Y + 4) * p} />
              </clipPath>
            );
          })}
        </defs>
        <g clipPath="url(#rvTrunk)">
          <rect x={TRUNK_L} y={TRUNK_TOP} width={TRUNK_W} height={SPLIT_Y - TRUNK_TOP + 2} fill={BRAND.accent} opacity={0.9} />
          <line x1={TRUNK_L + TRUNK_W / 2} y1={TRUNK_TOP - 80} x2={TRUNK_L + TRUNK_W / 2} y2={SPLIT_Y + 2} stroke="#FFE2A0" strokeOpacity={0.5} strokeWidth={TRUNK_W} strokeDasharray="16 52" strokeDashoffset={-flow} />
        </g>
        {ROWS.map((r, i) => {
          const t1 = T0 + i * STAG + DUR; // landed
          const fill = ARRIVE(prog(lt, t1 - 0.2, t1 + 0.9));
          const lx = DST_X[i] - WID[i] / 2;
          return (
            <g key={r.key}>
              <rect x={lx} y={POOL_Y} width={WID[i]} height={POOL_H} fill={C.faint} stroke={C.mid} strokeWidth={2} opacity={rise(lt, T0 + i * STAG - 0.3)} />
              <rect x={lx} y={POOL_BOTTOM - POOL_H * fill} width={WID[i]} height={POOL_H * fill} fill={BRAND.accent} />
              <g clipPath={`url(#rvS${i})`}>
                <path d={ribbonD(i)} fill={BRAND.accent} opacity={i % 2 ? 0.8 : 0.93} />
                <g clipPath={`url(#rvR${i})`}>
                  <path d={pathD(i)} fill="none" stroke="#FFE2A0" strokeOpacity={0.45} strokeWidth={WID[i] + 40} strokeDasharray="16 52" strokeDashoffset={-flow} />
                </g>
              </g>
            </g>
          );
        })}
        {ROWS.map((r, i) => {
          const t1 = T0 + i * STAG + DUR;
          const k = rise(lt, t1 - 0.1, 0.5);
          const ly = LEVEL_Y[ROW[i]];
          const lineEnd = ly - 4;
          return <line key={r.key} x1={DST_X[i]} y1={POOL_BOTTOM} x2={DST_X[i]} y2={POOL_BOTTOM + (lineEnd - POOL_BOTTOM) * k} stroke={C.mid} strokeWidth={2} />;
        })}
      </svg>

      {ROWS.map((r, i) => {
        const t1 = T0 + i * STAG + DUR;
        const k = rise(lt, t1 - 0.1, 0.5);
        const cx = DST_X[i];
        const x = LABEL_X(i);
        const al = i === 0 ? 'left' : 'center';
        return (
          <div key={r.key} style={{position: 'absolute', left: x, top: LEVEL_Y[ROW[i]], width: LBL_W[i], textAlign: al, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: '40px', letterSpacing: -0.4, color: C.ink, whiteSpace: 'nowrap'}}>{juta(r.alloc)}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, lineHeight: '31px', color: C.mid}}>{r.label}</div>
          </div>
        );
      })}
      <Src text={RIVER.src} top={1455} o={rise(lt, T0 + 5 * STAG + DUR)} />
    </div>
  );
};
