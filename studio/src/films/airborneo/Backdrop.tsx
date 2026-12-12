import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {BgGrid} from '../../components/fx';
import {FIELDS, FLIP_S, HOOK, ROUTES, SIDE_AT, STUBS, TEAR} from './data';
import {FrontPass, GateCard, PASS_H, PASS_W, STRIP_H, StubCard, SyaratBack} from './Pass';
import {MAP_H, MAP_W, RouteMap, legLabel} from './RouteMap';

// FOKUS AirBorneo backdrop: the money is the passenger, the film is one boarding pass. One stage, one pass, no cuts:
// it lands, prints its fields, folds to a strip over the flight map, tears off the money-trail stubs, flips to its back
// (two positions) and ends on the GATE field with the closing question. Everything keys off the line starts.

export const PASS_X = (W - PASS_W) / 2;
const TOP_FULL = 372;
const TOP_STRIP = 296;
const STUB_GAP = 24;
const MAP_TOP = TOP_STRIP + STRIP_H + 36;
const STUB_AREA = 1540 - TOP_STRIP - STRIP_H;

const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
const stubH = (n: number): number => Math.min(262, Math.floor((STUB_AREA - n * STUB_GAP) / n));
/** 0..1 of the settle (flutter happens in the same window). */
const SETTLE = [-1.6, 1.4, -1.0, 1.2];

const HookHeadline: React.FC<{o: number}> = ({o}) => (
  <div style={{position: 'absolute', left: 64, top: 232, width: 800, opacity: o, transform: `translateY(${(1 - o) * -18}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '58px', letterSpacing: -1.2, color: C.ink}}>
    {HOOK.headline}
  </div>
);

const MapReadout: React.FC<{t: number}> = ({t}) => {
  const l = legLabel(t);
  if (!l) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: MAP_H + 40, width: 850}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid}}>
        CONTOH LALUAN {l.idx + 1} / {l.total}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '72px', letterSpacing: -1.5, color: C.ink, marginTop: 6}}>
        {l.from} <span style={{color: BRAND.accent}}>→</span> {l.to}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 40, lineHeight: '46px', color: C.mid, marginTop: 8}}>{ROUTES.note}</div>
    </div>
  );
};

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = (id: string): number => {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`AirBorneo backdrop: no line "${id}"`);
    return s.start / fps;
  };
  const tH = at('H');
  const tF = FIELDS.map((_, i) => at(`F${i + 1}`));
  const [tM, tT, tS, tQ, tCR] = [at('M'), at('T'), at('S'), at('Q'), at('CR')];

  const enter = ARRIVE(prog(t, tH, tH + 1.1));
  const c = CAMERA(prog(t, tM, tM + 0.9));
  const top = lerp(TOP_FULL, TOP_STRIP, c);
  const flip = 180 * CAMERA(prog(t, tS, tS + FLIP_S)) + 180 * CAMERA(prog(t, tQ, tQ + FLIP_S));
  const dim = prog(t, tCR - 0.1, tCR + 0.5);

  const activeF = tF.findLastIndex((s) => t >= s);
  const state = {
    amount: prog(t, tH + 1.15, tH + 1.6),
    type: tF.map((s) => prog(t, s + 0.15, s + 0.85)),
    explain: tF.map((s) => prog(t, s + 0.9, s + 1.6)),
    active: t < tM ? activeF : -1,
    collapse: c,
    scan: prog(t, tF[tF.length - 1] + 1.8, tF[tF.length - 1] + 3.2),
    t,
  };

  // stubs
  const n = STUBS.length;
  const sh = stubH(n);
  const tearAt = STUBS.map((_, i) => tT + TEAR.introS + i * TEAR.perStubS);
  const drop = (i: number): number => ARRIVE(prog(t, tearAt[i] + 0.3, tearAt[i] + 0.95)) * STUB_GAP;
  const stubOffset = (j: number): number => Array.from({length: j + 1}, (_, i) => drop(i)).reduce((a, b) => a + b, 0);
  const stubsIn = ARRIVE(prog(t, tT + 0.1, tT + 0.8));
  const showStubs = t >= tT && t < tQ + 0.3;
  const showGate = t >= tQ + 0.3;

  const mapIn = prog(t, tM + 0.7, tM + 1.3) * (1 - prog(t, tT - 0.5, tT));
  const mapT = t - tM;

  const sideK: [number, number] = [prog(t, tS + SIDE_AT[0], tS + SIDE_AT[0] + 1.8), prog(t, tS + SIDE_AT[1], tS + SIDE_AT[1] + 1.8)];
  const gateK = prog(t, tQ + FLIP_S, tQ + FLIP_S + 0.4);
  const qK = prog(t, tQ + FLIP_S + 0.5, tQ + FLIP_S + 2.4);

  const tiltX = Math.sin(t * 0.5) * 1.8;
  const tiltY = Math.sin(t * 0.4 + 1) * 2.4;
  const sheen = 0.5 + 0.3 * Math.sin(t * 0.5);
  const headO = (1 - prog(t, tF[0] + 0.1, tF[0] + 0.6)) * prog(t, tH, tH + 0.5);

  return (
    <AbsoluteFill style={{opacity: 1 - dim}}>
      <BgGrid step={120} color="#10100f" />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 48% at 50% 46%, rgba(255,176,0,0.09), rgba(5,5,5,0) 70%)'}} />
      {headO > 0 ? <HookHeadline o={headO} /> : null}

      {mapIn > 0 ? (
        <div style={{position: 'absolute', left: 64, top: MAP_TOP + (1 - mapIn) * 60, opacity: mapIn}}>
          <div style={{border: `2px solid ${C.line}`, width: MAP_W, height: MAP_H, boxSizing: 'content-box'}}>
            <RouteMap t={mapT} />
          </div>
          <MapReadout t={mapT} />
        </div>
      ) : null}

      <AbsoluteFill style={{perspective: 2400, perspectiveOrigin: '50% 45%'}}>
        <div
          style={{
            position: 'absolute', left: PASS_X, top, width: PASS_W, height: PASS_H,
            transformStyle: 'preserve-3d',
            transform: `translateY(${(1 - enter) * 1500}px) rotateX(${(1 - enter) * 30 + tiltX}deg) rotateY(${tiltY + flip}deg)`,
            transformOrigin: '50% 40%',
          }}
        >
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}>
            <FrontPass s={state} fields={FIELDS} sheen={sheen} />
            {showStubs
              ? STUBS.map((s, i) => {
                  const k = prog(t, tearAt[i], tearAt[i] + 0.35);
                  const wob = prog(t, tearAt[i], tearAt[i] + 0.3) * (1 - prog(t, tearAt[i] + 0.3, tearAt[i] + 0.4));
                  const fl = Math.exp(-5 * prog(t, tearAt[i] + 0.3, tearAt[i] + 1.4)) * Math.sin(prog(t, tearAt[i] + 0.3, tearAt[i] + 1.4) * 22);
                  const rot = -3 * wob + (t > tearAt[i] + 0.3 ? SETTLE[i % 4] * ARRIVE(prog(t, tearAt[i] + 0.3, tearAt[i] + 0.9)) + 5 * fl : 0);
                  const y = STRIP_H + i * sh + stubOffset(i) + (1 - stubsIn) * -30;
                  return (
                    <div key={s.label} style={{position: 'absolute', left: -12 * wob, top: y, opacity: stubsIn, transformOrigin: '0% 0%', transform: `rotate(${rot}deg)`}}>
                      <StubCard s={s} h={sh} reveal={prog(t, tearAt[i] + 0.2, tearAt[i] + 0.6)} torn={t >= tearAt[i]} seed={11 + i * 7} />
                    </div>
                  );
                })
              : null}
            {showGate ? (
              <div style={{position: 'absolute', left: 0, top: STRIP_H + 24}}>
                <GateCard k={gateK} q={qK} t={t} />
              </div>
            ) : null}
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, width: PASS_W, height: PASS_H, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
            <SyaratBack k={sideK} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
