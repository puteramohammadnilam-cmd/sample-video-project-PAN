import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {BgGrid} from '../../components/fx';
import {BARREL_H, BARREL_W, Barrel} from './Barrel';
import {PriceChart, monthAt} from './Chart';
import {ArticleCard, Big, CostBar, Headline, HelpRow, Label, MarginBars, QuoteCard, Rolling} from './Panels';
import {CHART, CLOSING, COST, GOVT, HELP, HOOK, JET_USD, LITRE, MAG, MARGIN, RINGGIT, RMBBL} from './data';

// FOKUS "Bahan api jet dan tambang": one drum of jet fuel and its price board carry the first half (forecast, litres,
// real monthly prices, ringgit, the price in ringgit, cost share); statement cards and the help rows carry the rest.
// Everything keys off the line starts. One scene leaves before the next lands.

type Pose = {x: number; y: number; s: number};
const P_BIG: Pose = {x: 76, y: 790, s: 1.12};
const P_SIDE: Pose = {x: 60, y: 1080, s: 0.74};
const P_COST: Pose = {x: 150, y: 950, s: 0.6};
const mix = (a: Pose, b: Pose, k: number): Pose => ({x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, s: a.s + (b.s - a.s) * k});

/** in/out envelope for a scene living from a to b (seconds). */
const env = (t: number, a: number, b: number, fi = 0.55, fo = 0.35): number => ARRIVE(prog(t, a, a + fi)) * (1 - LEAVE(prog(t, b - fo, b)));

const IDS = ['H', 'C', 'R', 'RM', 'K', 'M', 'MG', 'G', 'D', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];

const HEADS: Partial<Record<Id, string>> = {
  H: HOOK.headline,
  C: CHART.headline,
  R: RINGGIT.headline,
  RM: RMBBL.headline,
  K: COST.headline,
  M: MAG.headline,
  MG: MARGIN.headline,
  G: GOVT.headline,
  D: HELP.headline,
};

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Tambang backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const end = (id: Id): number => at[IDS[IDS.indexOf(id) + 1]] ?? at.CR + 8;
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);

  // drum pose: big for H and L, aside for the chart beats, under the fuel slice in K, gone from M
  const toSide = CAMERA(prog(t, at.C, at.C + 1.0));
  const toCost = CAMERA(prog(t, at.K, at.K + 1.0));
  const pose = mix(mix(P_BIG, P_SIDE, toSide), P_COST, toCost);
  const drop = ARRIVE(prog(t, at.H + 0.1, at.H + 1.0));
  const drumO = drop * (1 - LEAVE(prog(t, at.M - 0.4, at.M)));
  const fill = 0.12 + 0.73 * CAMERA(prog(t, at.H + 1.4, at.H + 3.6));
  const sway = Math.sin(t * 0.6) * 4;

  // chart
  const reveal = CAMERA(prog(t, at.C + 0.9, at.C + 6.6));
  const marks = prog(t, at.C + 6.8, at.C + 7.4);
  const chartO = env(t, at.C + 0.4, at.K, 0.6, 0.4);
  const chartDim = prog(t, at.R, at.R + 0.6);

  // board
  const board = boardFor(t, at, reveal);

  return (
    <AbsoluteFill style={{opacity: 1 - dim}}>
      <BgGrid step={120} color="#10100f" />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 45% at 30% 62%, rgba(255,176,0,0.07), rgba(5,5,5,0) 70%)'}} />

      {IDS.filter((id) => HEADS[id]).map((id) => {
        const o = env(t, at[id], end(id), 0.45, 0.3);
        if (o <= 0) return null;
        const text = HEADS[id] as string;
        return <Headline key={id} text={text} k={prog(t, at[id] + 0.1, at[id] + 0.1 + text.split(' ').length / 9)} o={o} y={(1 - o) * -16} />;
      })}

      {chartO > 0 ? <PriceChart reveal={reveal} marks={marks} dimK={chartDim} o={chartO} /> : null}

      {drumO > 0 ? (
        <div style={{position: 'absolute', left: pose.x, top: pose.y + (1 - drop) * -900, width: BARREL_W, height: BARREL_H, transformOrigin: '0 0', transform: `scale(${pose.s}) rotate(${sway * 0.08}deg)`, opacity: drumO}}>
          <Barrel draw={prog(t, at.H + 0.2, at.H + 1.4)} fill={fill} glow={board.glow} />
        </div>
      ) : null}

      {board.el}

      <CostScene t={t} a={at.K} b={at.M} />
      <MagScene t={t} a={at.M} b={at.MG} />
      <MarginScene t={t} a={at.MG} b={at.G} />
      <GovtScene t={t} a={at.G} b={at.D} />
      <HelpScene t={t} a={at.D} b={at.Q} />
      <QuestionScene t={t} a={at.Q} b={at.CR + 0.3} />
    </AbsoluteFill>
  );
};

/** Board value: holds each month's rounded price, rolls to the next in the last 35% of the month step. */
const snapK = (reveal: number): number => {
  const k = reveal * (JET_USD.length - 1);
  const i = Math.floor(k);
  return i + (k - i > 0.82 ? 1 : 0);
};
const snapPrice = (reveal: number): number => {
  const k = reveal * (JET_USD.length - 1);
  const i = Math.min(JET_USD.length - 1, Math.floor(k));
  const j = Math.min(JET_USD.length - 1, i + 1);
  const e = CAMERA(prog(k - i, 0.65, 1));
  return Math.round(JET_USD[i]) + (Math.round(JET_USD[j]) - Math.round(JET_USD[i])) * e;
};

/** The price board beside the drum, one face per beat (H, L, C, R, RM). */
const boardFor = (t: number, at: Record<Id, number>, reveal: number): {el: React.ReactNode; glow: number} => {
  const faces: {id: Id; to: Id; x: number; y: number; body: React.ReactNode}[] = [
    {
      id: 'H', to: 'C', x: 500, y: 870,
      body: (
        <>
          <Label color={C.mid}>{HOOK.boardLabel}</Label>
          <div style={{marginTop: 18}}><Big size={118} color={BRAND.accent}>US$178</Big></div>
          <div style={{marginTop: 6}}><Big size={56}>hingga US$186</Big></div>
          <div style={{marginTop: 18}}><Label color={C.ink} size={30}>{HOOK.boardUnit}</Label></div>
          <div style={{marginTop: 10, opacity: prog(t, at.H + 2.4, at.H + 2.9)}}><Label color={BRAND.accent} size={26}>{LITRE.value}</Label></div>
        </>
      ),
    },
    {
      id: 'C', to: 'R', x: 370, y: 1110,
      body: (
        <>
          <Label>HARGA SETONG, {monthAt(snapK(reveal))}</Label>
          <div style={{marginTop: 18}}><Rolling prefix="US$" value={snapPrice(reveal)} digits={3} size={150} /></div>
          <div style={{marginTop: 16, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>{CHART.source}</div>
        </>
      ),
    },
    {
      id: 'R', to: 'RM', x: 370, y: 1110,
      body: (
        <>
          <Label>{RINGGIT.label}</Label>
          {RINGGIT.rows.map((r, i) => {
            const o = prog(t, at.R + 1.6 + i * 1.6, at.R + 2.2 + i * 1.6);
            return (
              <div key={r.date} style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 20, opacity: o}}>
                <div style={{width: 210}}><Label color={C.ink}>{r.date}</Label></div>
                <Big size={96} color={i === 1 ? BRAND.accent : C.ink}>{r.value.toFixed(2)}</Big>
              </div>
            );
          })}
        </>
      ),
    },
    {
      id: 'RM', to: 'K', x: 370, y: 1110,
      body: (
        <>
          <Label>{RMBBL.label}</Label>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 16}}>
            <Label color={C.ink}>{t < at.RM + 2.4 ? RMBBL.from.date : RMBBL.to.date}</Label>
          </div>
          <div style={{marginTop: 10}}>
            <Rolling prefix="RM" value={RMBBL.from.value + (RMBBL.to.value - RMBBL.from.value) * prog(t, at.RM + 2.4, at.RM + 4.4, CAMERA)} digits={3} size={150} />
          </div>
          <div style={{marginTop: 14, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>{RMBBL.note}</div>
        </>
      ),
    },
  ];
  const els = faces.map((f) => {
    const a = at[f.id] + (f.id === 'C' ? 0.8 : 0.35);
    const o = env(t, a, at[f.to], 0.5, 0.3);
    if (o <= 0) return null;
    return (
      <div key={f.id} style={{position: 'absolute', left: f.x, top: f.y + (1 - o) * 24, width: 900 - f.x, opacity: o}}>
        {f.body}
      </div>
    );
  });
  const glow = prog(t, at.H + 1.2, at.H + 1.6) * (1 - prog(t, at.K, at.K + 0.5));
  return {el: <>{els}</>, glow};
};

const CostScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = env(t, a + 0.5, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <CostBar lo={COST.lo} hi={COST.hi} k={CAMERA(prog(t, a + 1.0, a + 2.6))} top={690} fuelLabel={COST.fuelLabel} restLabel={COST.restLabel} />
      <div style={{position: 'absolute', left: 64, top: 1440, width: 836, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>Sumber: {COST.source}</div>
    </div>
  );
};

const MagScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const c = MAG.card;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <ArticleCard file={c.file} w={c.w} h={c.h} marks={c.marks} credit={c.credit} top={640} o={prog(t, a + 0.8, a + 1.4)} hl={prog(t, a + 2.2, a + 3.4)} />
    </div>
  );
};

const MarginScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const c = MARGIN.card;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <MarginBars k={CAMERA(prog(t, a + 0.9, a + 3.2))} top={600} usualLabel={MARGIN.usual.label} usualValue={MARGIN.usual.value} nowLabel={MARGIN.now.label} nowValue={MARGIN.now.value} />
      <ArticleCard file={c.file} w={c.w} h={c.h} marks={c.marks} credit={c.credit} top={1110} o={prog(t, a + 2.6, a + 3.1)} hl={prog(t, a + 3.4, a + 4.4)} />
    </div>
  );
};

const GovtScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = env(t, a + 0.5, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <QuoteCard q={GOVT.quote} top={640} k={prog(t, a + 1.6, a + 4.6)} o={prog(t, a + 1.2, a + 1.7)} />
      <div style={{position: 'absolute', left: 64, top: 1120, width: 836, opacity: prog(t, a + 4.8, a + 5.3)}}>
        <Label color={C.mid} size={26}>{GOVT.note}</Label>
      </div>
    </div>
  );
};

const HelpScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {HELP.rows.map((r, i) => (
        <HelpRow key={r.big} big={r.big} title={r.title} body={r.body} k={prog(t, a + 0.9 + i * 6.4, a + 5.2 + i * 6.4)} top={540 + i * 450} />
      ))}
      <div style={{position: 'absolute', left: 64, top: 1420, width: 836, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, opacity: prog(t, a + 1.5, a + 2.0)}}>Sumber: {HELP.source}</div>
    </div>
  );
};

const QuestionScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = env(t, a + 0.2, b, 0.5, 0.5);
  if (o <= 0) return null;
  const words = CLOSING.q.split(' ');
  const hl = 2; // the question word pair gets the amber box
  const k = prog(t, a + 0.7, a + 1.9);
  const box = prog(t, a + 1.9, a + 2.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 700, width: 836, opacity: prog(t, a + 0.3, a + 0.8)}}>
        <Label color={C.mid}>{CLOSING.premise}</Label>
      </div>
      <div style={{position: 'absolute', left: 64, top: 820, width: 880, fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: '108px', letterSpacing: -2.5, color: C.ink}}>
        <span style={{background: box > 0 ? `rgba(255,176,0,${box})` : 'transparent', color: box > 0.5 ? C.bg : C.ink, padding: '0 14px', marginLeft: -14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {words.slice(0, hl).map((w, i) => (
            <span key={i} style={{opacity: Math.max(0, Math.min(1, k * (words.length + 2) - i))}}>{w}{i < hl - 1 ? ' ' : ''}</span>
          ))}
        </span>{' '}
        {words.slice(hl).map((w, i) => (
          <span key={i} style={{opacity: Math.max(0, Math.min(1, k * (words.length + 2) - i - hl))}}>{w} </span>
        ))}
      </div>
    </div>
  );
};
