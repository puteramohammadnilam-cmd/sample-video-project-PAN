import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {Big, Label, QuoteCard, Words} from '../tambang/Panels';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {emblem} from '../radar/emblems';
import {CLOSING, COMPARE, FILING, HISTORY, HOOK, MARKET, MP, NEXT, PROBE, SCALE, VALUE} from './data';

// FOKUS "KWSP dan Nvidia" v3: one component per beat. Each gets the beat window [a, b) in seconds.
// Text stays left of x 914 between y 900 and 1550 (TikTok rail) and above y 1460; labels >= 22 px.

type Win = {t: number; a: number; b: number};
const TEXT_W = 850;

/** in/out envelope for a scene living from a to b (seconds). */
export const env = (t: number, a: number, b: number, fi = 0.55, fo = 0.35): number => ARRIVE(prog(t, a, a + fi)) * (1 - LEAVE(prog(t, b - fo, b)));

const Src: React.FC<{children: React.ReactNode; top: number; o?: number}> = ({children, top, o = 1}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, fontFamily: MONO, fontSize: 24, lineHeight: '32px', letterSpacing: 1, color: '#a8a39a', opacity: o}}>{children}</div>
);

export const HookScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.15, b);
  if (o <= 0) return null;
  const strip = ARRIVE(prog(t, a + 2.6, a + 3.3));
  const k = 836 / 1250;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 700}}>
        <Label color={C.mid} size={24}>{HOOK.boardLabel}</Label>
        <div style={{marginTop: 18}}><Big size={132} color={BRAND.accent}>{HOOK.usd}</Big></div>
        <div style={{marginTop: 14, opacity: prog(t, a + 1.6, a + 2.1)}}><Big size={64}>{HOOK.rm}</Big></div>
        <div style={{marginTop: 22, opacity: prog(t, a + 2.2, a + 2.7)}}><Label color={C.mid} size={22}>{HOOK.note}</Label></div>
      </div>
      {/* the real 13F row behind the number */}
      <div style={{position: 'absolute', left: 64, top: 1150, width: 836, height: 68 * k + 12, overflow: 'hidden', background: '#fff', opacity: strip, transform: `translateY(${(1 - strip) * 30}px) rotate(-0.6deg)`, boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile(FILING.rows.file)} style={{position: 'absolute', left: 0, top: -384 * k, width: 836}} />
      </div>
      <Src top={1230} o={strip}>{HOOK.strip}</Src>
    </div>
  );
};

/** Value of KWSP's Nvidia holding at every quarter end since 2017 (13F), bars drawn left to right. */
export const HistoryScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const pts = HISTORY.points;
  const X0 = 64;
  const W = 836;
  const Y1 = 1160; // baseline
  const H = 460;
  const max = 1400;
  const step = W / pts.length;
  const reveal = CAMERA(prog(t, a + 1.0, a + 4.4)) * pts.length;
  const ends = prog(t, a + 4.4, a + 4.9);
  const yOf = (v: number): number => Y1 - (v / max) * H;
  const years = pts.map(([q], i) => ({q, i})).filter(({q}) => q.endsWith('-03') && Number(q.slice(0, 4)) % 2 === 1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 600, opacity: prog(t, a + 0.6, a + 1.1)}}>
        <Label size={24}>{HISTORY.label}</Label>
      </div>
      <svg width={1080} height={1300} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {[500, 1000].map((v) => (
          <line key={v} x1={X0} x2={X0 + W} y1={yOf(v)} y2={yOf(v)} stroke={C.line} strokeWidth={1.5} />
        ))}
        <line x1={X0} x2={X0 + W} y1={Y1} y2={Y1} stroke={C.dim} strokeWidth={2} />
        {pts.map(([q, v], i) => {
          const g = Math.max(0, Math.min(1, reveal - i));
          if (g <= 0) return null;
          const last = i === pts.length - 1;
          return <rect key={q} x={X0 + i * step + 2} y={yOf(v * g)} width={step - 4} height={Y1 - yOf(v * g)} fill={last ? BRAND.accent : C.mid} />;
        })}
      </svg>
      {[500, 1000].map((v) => (
        <div key={v} style={{position: 'absolute', left: X0, top: yOf(v) - 30, fontFamily: MONO, fontSize: 22, color: C.mid}}>{v === 500 ? 'US$500 JUTA' : 'US$1 BILION'}</div>
      ))}
      {years.map(({q, i}) => (
        <div key={q} style={{position: 'absolute', left: X0 + i * step - 10, top: Y1 + 12, fontFamily: MONO, fontSize: 22, color: C.mid, opacity: reveal > i ? 1 : 0}}>{q.slice(0, 4)}</div>
      ))}
      <div style={{position: 'absolute', left: X0, top: yOf(pts[0][1]) - 120, opacity: ends}}>
        <Label color={C.ink} size={24}>{HISTORY.first}</Label>
        <div style={{width: 3, height: 70, background: C.ink, marginLeft: step / 2, marginTop: 8}} />
      </div>
      <div style={{position: 'absolute', left: X0 + W - 520, top: yOf(pts[pts.length - 1][1]) - 60, width: 500, textAlign: 'right', opacity: ends}}>
        <Label color={BRAND.accent} size={24}>{HISTORY.last}</Label>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1250, width: TEXT_W, opacity: prog(t, a + 5.4, a + 5.9)}}>
        <Words text={HISTORY.line} k={prog(t, a + 5.5, a + 7.6)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '48px', color: C.ink}} />
      </div>
      <Src top={1370} o={prog(t, a + 6.4, a + 6.9)}>{HISTORY.source}</Src>
    </div>
  );
};

/** 6 to 13 Nov change for Nvidia and chip peers: columns up or down from one baseline. */
export const MarketScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const BASE = 960;
  const PX = 12; // px per 1%
  const COLW = 150;
  const X = [90, 290, 490, 690];
  const pin = ARRIVE(prog(t, a + 6.2, a + 6.8));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 590, opacity: prog(t, a + 0.6, a + 1.1)}}>
        <Label size={24}>{MARKET.label}</Label>
      </div>
      <div style={{position: 'absolute', left: 64, top: BASE, width: 800, height: 2, background: C.dim, opacity: prog(t, a + 0.8, a + 1.2)}} />
      {MARKET.bars.map((bar, i) => {
        const s0 = a + 1.0 + (i === 0 ? 1.8 : (i - 1) * 0.5);
        const g = CAMERA(prog(t, s0, s0 + 1.0));
        const h = Math.abs(bar.pct) * PX * g;
        const up = bar.pct > 0;
        const nv = i === 0;
        const col = nv ? BRAND.accent : C.mid;
        return (
          <React.Fragment key={bar.name}>
            <div style={{position: 'absolute', left: X[i], top: up ? BASE - h : BASE, width: COLW, height: h, background: col}} />
            <div style={{position: 'absolute', left: X[i] - 20, width: COLW + 40, textAlign: 'center', top: up ? BASE - h - 66 : BASE + h + 8, opacity: prog(t, s0 + 0.8, s0 + 1.1)}}>
              <Big size={48} color={nv ? BRAND.accent : C.ink}>{`${up ? '+' : ''}${bar.pct.toFixed(1)}%`}</Big>
            </div>
            <div style={{position: 'absolute', left: X[i] - 20, width: COLW + 40, textAlign: 'center', top: up ? BASE + 14 : BASE - 50, opacity: prog(t, s0, s0 + 0.4)}}>
              <Label color={nv ? BRAND.accent : C.ink} size={22}>{bar.name}</Label>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 1200, width: TEXT_W, opacity: prog(t, a + 4.6, a + 5.1)}}>
        <Label size={22}>{MARKET.sector}</Label>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1275, width: 120, height: 150, overflow: 'hidden', opacity: pin, boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>
        <Img src={staticFile(MARKET.photo.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 210, top: 1277, width: 700, opacity: pin}}>
        <Words text={MARKET.event} k={prog(t, a + 6.4, a + 8.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: '42px', color: C.ink}} />
        <div style={{marginTop: 8}}><Label size={22}>{MARKET.photo.credit}</Label></div>
      </div>
      <Src top={1445} o={prog(t, a + 7.0, a + 7.5)}>{MARKET.source}</Src>
    </div>
  );
};

/** Same-date 13F share of Nvidia for three state funds: flag, name, bar on one scale, value line. */
export const CompareScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const PX = 60; // px per 1%
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 600, opacity: prog(t, a + 0.6, a + 1.1)}}>
        <Label size={24}>{COMPARE.label}</Label>
      </div>
      {COMPARE.rows.map((r, i) => {
        const s = a + 1.0 + i * 1.6;
        const k = ARRIVE(prog(t, s, s + 0.5));
        const g = CAMERA(prog(t, s + 0.3, s + 1.5));
        const us = i === 0;
        return (
          <div key={r.name} style={{position: 'absolute', left: 64, top: 670 + i * 210, width: TEXT_W, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <Img src={staticFile(`shared/assets/${emblem(r.place).flagFile}`)} style={{height: 46, width: 69, objectFit: 'cover', boxShadow: '0 0 0 2px rgba(255,255,255,0.18)'}} />
              <Label color={us ? BRAND.accent : C.ink} size={28}>{r.name}</Label>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}>
              <div style={{width: r.pct * PX * g, height: 58, background: us ? BRAND.accent : C.mid}} />
              <div style={{opacity: prog(t, s + 1.2, s + 1.6)}}><Big size={60} color={us ? BRAND.accent : C.ink}>{r.pct.toFixed(2)}%</Big></div>
            </div>
            <div style={{marginTop: 10, opacity: prog(t, s + 1.4, s + 1.8)}}><Label size={22}>{r.usd}</Label></div>
          </div>
        );
      })}
      <Src top={1330} o={prog(t, a + 6.0, a + 6.5)}>{COMPARE.source}</Src>
    </div>
  );
};

/** 100 squares = RM100 of EPF investment assets; the camera zooms into one square, which becomes 100 sen, 36 lit. */
export const ScaleScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const X0 = 64;
  const Y0 = 680;
  const G = 560; // grid size
  const N = 10;
  const cell = G / N;
  const gap = 6;
  const z = CAMERA(prog(t, a + 4.2, a + 6.8));
  const s = 1 + (N - 1) * z; // cell 0 grows to the whole grid
  const coarse = 1 - prog(t, a + 6.0, a + 6.8);
  const fine = prog(t, a + 6.4, a + 7.0);
  const lit = Math.round(SCALE.nvda.sen * prog(t, a + 7.2, a + 8.6));
  const lab1 = prog(t, a + 1.6, a + 2.1) * (1 - prog(t, a + 4.0, a + 4.5));
  const lab2 = prog(t, a + 7.0, a + 7.5);
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < N * N; i++) {
    const cx = (i % N) * cell * s;
    const cy = Math.floor(i / N) * cell * s;
    if (cx > G || cy > G) continue;
    const abroad = i < SCALE.global.cells;
    const show = prog(t, a + 0.8 + i * 0.008, a + 1.1 + i * 0.008);
    cells.push(
      <rect key={i} x={cx + gap / 2} y={cy + gap / 2} width={cell * s - gap} height={cell * s - gap} fill={abroad ? '#3a2c08' : '#151514'} stroke={abroad ? '#8a6510' : C.dim} strokeWidth={2} opacity={show * coarse} />,
    );
  }
  const fineCells: React.ReactNode[] = [];
  if (fine > 0) {
    for (let i = 0; i < N * N; i++) {
      const on = i < lit;
      fineCells.push(<rect key={i} x={(i % N) * cell + 3} y={Math.floor(i / N) * cell + 3} width={cell - 6} height={cell - 6} fill={on ? BRAND.accent : '#3a2c08'} stroke={on ? BRAND.accent : '#8a6510'} strokeWidth={2} />);
    }
  }
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 600, opacity: prog(t, a + 0.6, a + 1.1)}}>
        <Label size={24}>{SCALE.gridLabel}</Label>
      </div>
      <svg width={G} height={G} style={{position: 'absolute', left: X0, top: Y0, overflow: 'hidden'}}>
        {cells}
        <g opacity={fine}>{fineCells}</g>
      </svg>
      <div style={{position: 'absolute', left: X0 + G + 30, top: Y0, width: 260}}>
        <div style={{opacity: lab1}}>
          <Label color={C.ink} size={24}>{SCALE.cellRM}</Label>
          <div style={{marginTop: 26}}><Label color={BRAND.accent} size={24}>{SCALE.global.label}</Label></div>
          <div style={{marginTop: 14}}><Label size={24}>{SCALE.local.label}</Label></div>
        </div>
      </div>
      <div style={{position: 'absolute', left: X0 + G + 30, top: Y0, width: 260, opacity: lab2}}>
        <Label color={C.ink} size={24}>{SCALE.cellSen}</Label>
        <div style={{marginTop: 26}}><Big size={60} color={BRAND.accent}>36 sen</Big></div>
        <div style={{marginTop: 8}}><Label color={BRAND.accent} size={24}>DALAM NVIDIA</Label></div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1270, width: TEXT_W, opacity: prog(t, a + 7.8, a + 8.2)}}>
        <Words text={SCALE.caveat} k={prog(t, a + 7.8, a + 10.0)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: '42px', color: C.ink}} />
      </div>
    </div>
  );
};

/** Value of the 13F share count at three closes; the marker slides along the rail and the cents roll. */
export const ValueScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const n = VALUE.nodes;
  const m1 = CAMERA(prog(t, a + 2.8, a + 4.2));
  const m2 = CAMERA(prog(t, a + 5.6, a + 7.0));
  const pos = m1 + m2; // 0..2
  const bil = n[0].bil + (n[1].bil - n[0].bil) * m1 + (n[2].bil - n[1].bil) * m2;
  const RX = [150, 450, 750];
  const RY = 1060;
  const mx = RX[0] + (RX[1] - RX[0]) * m1 + (RX[2] - RX[1]) * m2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 640, opacity: prog(t, a + 0.7, a + 1.2)}}>
        <Label size={24}>{VALUE.label}</Label>
        {/* ponytail: the whole-billion digit is 1 at all three nodes, so it stays static and only the cents roll
            (RollingNumber's fixed-width wheel left a gap after a narrow "1"). Revisit if a node leaves 1.00-1.99. */}
        <div style={{display: 'flex', alignItems: 'flex-start', marginTop: 16, fontVariantNumeric: 'tabular-nums'}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 85, lineHeight: 1, color: BRAND.accent, marginTop: 14, marginRight: 8}}>US$</span>
          <Big size={170} color={BRAND.accent}>1.</Big>
          <RollingNumber value={Math.round(bil * 100) - 100} digits={2} size={170} color={BRAND.accent} />
          <div style={{marginLeft: 18, marginTop: 92}}><Big size={64} color={BRAND.accent}>bilion</Big></div>
        </div>
      </div>
      <svg width={1080} height={80} style={{position: 'absolute', left: 0, top: RY - 40, overflow: 'visible', opacity: prog(t, a + 1.0, a + 1.5)}}>
        <line x1={RX[0]} x2={RX[2]} y1={40} y2={40} stroke={C.dim} strokeWidth={4} />
        <line x1={RX[0]} x2={mx} y1={40} y2={40} stroke={BRAND.accent} strokeWidth={4} />
        {RX.map((x, i) => (
          <circle key={x} cx={x} cy={40} r={14} fill={pos >= i - 0.02 ? BRAND.accent : '#121211'} stroke={pos >= i - 0.02 ? BRAND.accent : C.dim} strokeWidth={3} />
        ))}
        <circle cx={mx} cy={40} r={24} fill="none" stroke={BRAND.accent} strokeWidth={3} />
      </svg>
      {n.map((node, i) => {
        const lit = Math.max(0.45, 1 - Math.min(1, Math.abs(pos - i)));
        return (
          <div key={node.date} style={{position: 'absolute', left: RX[i] - 140, top: RY + 46, width: 280, textAlign: 'center', opacity: prog(t, a + 1.2 + i * 0.25, a + 1.7 + i * 0.25) * lit}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink}}>{node.date}</div>
            <div style={{marginTop: 4}}><Label size={22}>{node.tag}</Label></div>
            <div style={{marginTop: 8, fontFamily: MONO, fontSize: 22, color: C.ink}}>US${node.price.toFixed(2)}</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: C.mid}}>SESAHAM</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 1300, width: TEXT_W, opacity: prog(t, a + 7.8, a + 8.3)}}>
        <Label color={BRAND.accent} size={26}>{VALUE.week}</Label>
      </div>
      <Src top={1390} o={prog(t, a + 8.4, a + 8.9)}>{VALUE.note}</Src>
    </div>
  );
};

type Row = {head: string; body: string; src: string; chip?: true};

/** Rows that land one by one (probe and the dates ahead share it). gap/step: offset per row (px, s). */
const Rows: React.FC<{t: number; a: number; rows: Row[]; top: number; gap: number[]; step: number[]}> = ({t, a, rows, top, gap, step}) => (
  <>
    {rows.map((r, i) => {
      const s = a + 0.9 + step[i];
      const k = ARRIVE(prog(t, s, s + 0.5));
      return (
        <div key={r.head} style={{position: 'absolute', left: 64, top: top + gap[i], width: TEXT_W, opacity: k, transform: `translateY(${(1 - k) * 26}px)`, borderTop: `2px solid ${C.line}`, paddingTop: 22}}>
          {r.chip ? (
            <span style={{display: 'inline-block', background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: 2, padding: '6px 14px'}}>{r.head}</span>
          ) : (
            <Label color={BRAND.accent} size={26}>{r.head}</Label>
          )}
          <Words text={r.body} k={prog(t, s + 0.3, s + 0.3 + r.body.split(' ').length / 5)} style={{display: 'block', marginTop: 14, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: C.ink}} />
          <div style={{marginTop: 10, fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: '#a8a39a', opacity: prog(t, s + 1.2, s + 1.6)}}>{r.src}</div>
        </div>
      );
    })}
  </>
);

export const ProbeScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Rows t={t} a={a} top={500} gap={[0, 290, 620]} step={[0, 3.6, 8.4]} rows={PROBE.rows.map((r) => ({head: r.who, body: r.what, src: r.src}))} />
      <div style={{position: 'absolute', left: 64, top: 1385, width: TEXT_W, opacity: prog(t, a + 11.4, a + 11.9)}}>
        <Label color={BRAND.accent} size={26}>{PROBE.note}</Label>
      </div>
    </div>
  );
};

export const NextScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Rows t={t} a={a} top={620} gap={[0, 400]} step={[0, 3.8]} rows={NEXT.rows.map((r) => ({head: r.date, body: r.text, src: r.src, chip: true as const}))} />
    </div>
  );
};

export const MpScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.4, b);
  if (o <= 0) return null;
  const pin = ARRIVE(prog(t, a + 0.6, a + 1.2));
  const q = {...MP.quote, who: 'KENYATAAN'};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 560, width: 250, height: 296, overflow: 'hidden', opacity: pin, transform: `translateY(${(1 - pin) * 24}px)`, boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile(MP.photo.file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 344, top: 600, width: 570, opacity: prog(t, a + 1.0, a + 1.5)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '58px', color: C.ink}}>Wan Saiful Wan Jan</div>
        <div style={{marginTop: 12}}><Label size={24}>AHLI PARLIMEN TASEK GELUGOR</Label></div>
        <div style={{marginTop: 16}}><Label size={22}>{MP.photo.credit}</Label></div>
      </div>
      <QuoteCard q={q} top={900} k={prog(t, a + 2.0, a + 6.0)} o={prog(t, a + 1.6, a + 2.1)} />
      <div style={{position: 'absolute', left: 64, top: 1250, width: TEXT_W, opacity: prog(t, a + 7.2, a + 7.7)}}>
        <Words text={MP.calm} k={prog(t, a + 7.3, a + 9.4)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: '42px', color: '#c9c4ba'}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1380, width: TEXT_W, opacity: prog(t, a + 10.0, a + 10.5)}}>
        <Label color={BRAND.accent} size={26}>{MP.pending}</Label>
      </div>
    </div>
  );
};

export const QuestionScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.2, b, 0.5, 0.5);
  if (o <= 0) return null;
  const words = CLOSING.q.split(' ');
  const hl = 2; // the question word pair gets the amber box
  const k = prog(t, a + 0.7, a + 1.9);
  const box = prog(t, a + 1.9, a + 2.3);
  const wo = (i: number): number => Math.max(0, Math.min(1, k * (words.length + 2) - i));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 720, width: TEXT_W, opacity: prog(t, a + 0.3, a + 0.8)}}>
        <Label color={C.mid} size={26}>{CLOSING.premise}</Label>
      </div>
      <div style={{position: 'absolute', left: 64, top: 860, width: 860, fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: '108px', letterSpacing: -2.5, color: C.ink}}>
        <span style={{background: box > 0 ? `rgba(255,176,0,${box})` : 'transparent', color: box > 0.5 ? C.bg : C.ink, padding: '0 14px', marginLeft: -14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {words.slice(0, hl).map((w, i) => (
            <span key={i} style={{opacity: wo(i)}}>{w}{i < hl - 1 ? ' ' : ''}</span>
          ))}
        </span>{' '}
        {words.slice(hl).map((w, i) => (
          <span key={i} style={{opacity: wo(i + hl)}}>{w} </span>
        ))}
      </div>
    </div>
  );
};
