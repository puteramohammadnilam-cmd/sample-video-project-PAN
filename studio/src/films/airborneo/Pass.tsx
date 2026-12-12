import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {CLOSING, Field, HOOK, SIDES, SIDES_HEAD, SIDES_RULE, Side, Stub} from './data';

// The boarding pass (PAKSI FOKUS AirBorneo). Paper is off-white with dark type; amber only for the key number, marker highlights and stamps.
// Text stays inside x 148..912 on the phone (pass is 880 wide at x 100): left of the TikTok rail.

export const PASS_W = 880;
export const PASS_H = 1340;
export const STRIP_H = 340;
export const PAD_L = 48;
export const PAD_R = 68;
export const INNER_W = PASS_W - PAD_L - PAD_R;
export const INK = '#0b0b0a';
const SUB = '#4f4f4a';
const FIELD_TOP = 350;
const FIELD_PITCH = 210;
const PERF_Y = 1190;

const bars = (n: number, seed: number): number[] => {
  let s = seed;
  return Array.from({length: n}, () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return 2 + (s % 5);
  });
};

export const Barcode: React.FC<{w: number; h: number; scan?: number; seed?: number}> = ({w, h, scan = 0, seed = 152}) => {
  const b = bars(46, seed);
  const total = b.reduce((a, x) => a + x + 3, 0);
  const k = w / total;
  let x = 0;
  return (
    <svg width={w} height={h} style={{display: 'block', overflow: 'visible'}}>
      {b.map((bw, i) => {
        const r = <rect key={i} x={x * k} y={0} width={bw * k} height={h} fill={INK} />;
        x += bw + 3;
        return r;
      })}
      {scan > 0 && scan < 1 ? <rect x={scan * w - 3} y={-10} width={6} height={h + 20} fill={BRAND.accent} /> : null}
    </svg>
  );
};

export const Notch: React.FC<{y: number}> = ({y}) => (
  <>
    <div style={{position: 'absolute', left: -22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: C.bg}} />
    <div style={{position: 'absolute', left: PASS_W - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: C.bg}} />
  </>
);

export const Perf: React.FC<{y: number; o?: number}> = ({y, o = 1}) => (
  <div style={{position: 'absolute', left: 30, right: 30, top: y - 1, borderTop: '3px dashed #8d8c83', opacity: o}} />
);

/** Off-white card stock: soft gradient, grain, a slow sheen that follows the drift. */
export const Paper: React.FC<{w?: number; h: number; sheen?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = PASS_W, h, sheen = 0.5, children, style}) => (
  <div style={{position: 'relative', width: w, height: h, background: 'linear-gradient(172deg, #F6F5F0 0%, #EEEDE6 55%, #E4E3DB 100%)', boxShadow: '0 50px 110px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.05)', overflow: 'visible', ...style}}>
    <Img src={staticFile('shared/grain/g1.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.17, pointerEvents: 'none'}} />
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${sheen * 100 - 22}%, rgba(255,255,255,0.32) ${sheen * 100}%, rgba(255,255,255,0) ${sheen * 100 + 22}%)`, pointerEvents: 'none'}} />
    {children}
  </div>
);

const Header: React.FC<{right?: string}> = ({right = HOOK.kicker}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 88, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${PAD_R}px 0 ${PAD_L}px`}}>
    <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.ink}}>PAKSI AIR · BOARDING PASS</span>
    <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, background: BRAND.accent, color: C.bg, padding: '4px 14px'}}>{right}</span>
  </div>
);

const Label: React.FC<{children: React.ReactNode; top: number}> = ({children, top}) => (
  <div style={{position: 'absolute', left: PAD_L, top, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: SUB}}>{children}</div>
);

export type FrontState = {
  /** 0..1: how far the amount has slammed in */
  amount: number;
  /** 0..1 per field: value typing */
  type: number[];
  /** 0..1 per field: explainer wipe */
  explain: number[];
  active: number;
  /** 0 = full pass, 1 = strip */
  collapse: number;
  scan: number;
  t: number;
};

const FieldRow: React.FC<{f: Field; i: number; type: number; explain: number; active: boolean; t: number}> = ({f, i, type, explain, active, t}) => {
  const n = Math.floor(type * f.value.length);
  const typing = type > 0 && type < 1;
  const blink = Math.floor(t * 4) % 2 === 0;
  return (
    <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: FIELD_TOP + i * FIELD_PITCH, height: 185}}>
      <div style={{position: 'absolute', left: -26, top: 2, width: 7, height: 172 * Math.min(1, type + explain * 0.01 + (active ? 0.001 : 0)), background: BRAND.accent, opacity: active ? 1 : 0}} />
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: SUB}}>{f.key}</div>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', height: 60, marginTop: 4}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, letterSpacing: -1, color: INK, lineHeight: '60px', whiteSpace: 'pre'}}>
          {type > 0 ? f.value.slice(0, n) : <span style={{color: '#bdbcb2'}}>· · · · ·</span>}
          {typing && blink ? <span style={{display: 'inline-block', width: 22, height: 46, background: BRAND.accent, marginLeft: 4, verticalAlign: 'middle'}} /> : null}
        </span>
        <span style={{fontFamily: MONO, fontWeight: 400, fontSize: 24, color: SUB, opacity: prog(type, 0.6, 1)}}>{f.sub}</span>
      </div>
      <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 500, fontSize: 40, lineHeight: '46px', color: '#22221f', clipPath: `inset(0 ${(1 - explain) * 100}% 0 0)`}}>{f.explain}</div>
    </div>
  );
};

/** The full pass; with `collapse` it folds up into the strip (header + passenger) that stays on screen for the map and the stubs. */
export const FrontPass: React.FC<{s: FrontState; fields: Field[]; sheen?: number}> = ({s, fields, sheen = 0.5}) => {
  const slam = STAMP(prog(s.amount, 0, 1));
  const inv = 1 - s.collapse;
  return (
    <div style={{position: 'relative', width: PASS_W, height: PASS_H}}>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 -60px ${s.collapse * (PASS_H - STRIP_H)}px -60px)`}}>
        <Paper h={PASS_H} sheen={sheen}>
          <Header />
          <Label top={112}>{HOOK.label}</Label>
          <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: 142, height: 176, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, letterSpacing: -4, color: BRAND.accent, whiteSpace: 'nowrap', opacity: Math.min(1, s.amount * 4), transform: `scale(${0.82 + 0.18 * slam})`}}>{HOOK.amount}</span>
          </div>
          <div style={{opacity: inv}}>
            {fields.map((f, i) => (
              <FieldRow key={f.key} f={f} i={i} type={s.type[i] ?? 0} explain={s.explain[i] ?? 0} active={s.active === i} t={s.t} />
            ))}
            <Notch y={PERF_Y} />
            <Perf y={PERF_Y} />
            <div style={{position: 'absolute', left: PAD_L, top: 1222}}>
              <Barcode w={520} h={86} scan={s.scan} />
            </div>
            <div style={{position: 'absolute', left: 590, top: 1222, fontFamily: MONO, fontSize: 24, lineHeight: '30px', color: SUB}}>RAS-0152<br />SWK · BOR</div>
          </div>
        </Paper>
      </div>
      {s.collapse > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: PASS_W, height: STRIP_H, opacity: prog(s.collapse, 0.4, 1)}}>
          <Notch y={STRIP_H} />
          <Perf y={STRIP_H - 1} />
        </div>
      ) : null}
    </div>
  );
};

/** One stub of the money trail. `tear` 0 = still attached (blank), >0 = torn: the top edge goes ragged. */
export const StubCard: React.FC<{s: Stub; h: number; reveal: number; torn: boolean; seed: number}> = ({s, h, reveal, torn, seed}) => {
  const rag = torn ? bars(24, seed) : [];
  const poly = torn ? `polygon(${rag.map((r, i) => `${(i / 23) * 100}% ${r * 1.8 - 2}px`).join(', ')}, 100% 100%, 0% 100%)` : undefined;
  return (
    <div style={{position: 'relative', width: PASS_W, height: h, filter: 'drop-shadow(0 12px 22px rgba(0,0,0,0.5))'}}>
      <div style={{position: 'absolute', inset: 0, clipPath: poly}}>
        <Paper h={h} sheen={0.7}>
          {torn ? null : <Perf y={1} o={0.9} />}
          <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: 22, opacity: reveal}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: SUB}}>{s.label}</div>
            <div style={{marginTop: 8}}>
              <span style={{display: 'inline-block', background: BRAND.accent, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 74, lineHeight: '84px', letterSpacing: -2, padding: '0 16px', marginLeft: -16}}>{s.value}</span>
            </div>
            <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 500, fontSize: 36, lineHeight: '42px', color: '#22221f'}}>{s.note}</div>
          </div>
          {!torn ? (
            <div style={{position: 'absolute', left: PAD_L, top: h / 2 - 3, width: INNER_W * 0.5, height: 6, background: '#d6d5cc', opacity: 1 - reveal}} />
          ) : null}
        </Paper>
      </div>
    </div>
  );
};

const Quote: React.FC<{side: Side; x: number; k: number; dark?: boolean}> = ({side, x, k, dark}) => {
  const n = Math.floor(k * side.quote.length);
  return (
    <div style={{position: 'absolute', left: x, top: 170, width: 366, opacity: Math.min(1, k * 6)}}>
      <div style={{borderTop: `6px solid ${dark ? BRAND.accent : INK}`, paddingTop: 12, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '29px', letterSpacing: 1.5, color: INK, minHeight: 88}}>{side.who}</div>
      <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: '51px', letterSpacing: -0.5, color: INK, minHeight: 360}}>
        “{side.quote.slice(0, n)}
        {k >= 1 ? '”' : ''}
      </div>
      <div style={{marginTop: 18, fontFamily: MONO, fontSize: 22, lineHeight: '28px', color: SUB, opacity: prog(k, 0.85, 1)}}>{side.source}</div>
    </div>
  );
};

/** The back of the pass: two quoted positions side by side. */
export const SyaratBack: React.FC<{k: [number, number]}> = ({k}) => (
  <Paper h={900} sheen={0.3}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 88, background: INK, display: 'flex', alignItems: 'center', padding: `0 ${PAD_R}px 0 ${PAD_L}px`}}>
      <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 6, color: C.ink}}>{SIDES_HEAD}</span>
    </div>
    <Label top={120}>DUA SEBAB YANG DIBERI</Label>
    <Quote side={SIDES[0]} x={PAD_L} k={k[0]} />
    <div style={{position: 'absolute', left: PAD_L + 366 + 18, top: 170, width: 0, height: 530, borderLeft: '3px dashed #8d8c83'}} />
    <Quote side={SIDES[1]} x={PAD_L + 366 + 36} k={k[1]} dark />
    <Notch y={730} />
    <Perf y={730} />
    <div style={{position: 'absolute', left: PAD_L, top: 756, width: 760, borderLeft: `6px solid ${BRAND.accent}`, paddingLeft: 20, fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: INK, opacity: prog(k[1], 0.9, 1)}}>{SIDES_RULE}</div>
  </Paper>
);

/** The last card: GATE: ? and the closing question. */
export const GateCard: React.FC<{k: number; q: number; t: number}> = ({k, q, t}) => {
  const n = Math.floor(q * CLOSING.q.length);
  const pulse = 1 + 0.04 * Math.sin(t * 5);
  return (
    <Paper h={720} sheen={0.62}>
      <Label top={26}>SOALAN UNTUK AWAK</Label>
      <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: 62, height: 250, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box', opacity: Math.min(1, k * 3)}}>
        <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 96, letterSpacing: 4, color: C.ink}}>{CLOSING.gate}</span>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 250, lineHeight: '250px', color: BRAND.accent, transform: `scale(${pulse})`}}>?</span>
      </div>
      <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: 350, fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: '64px', letterSpacing: -1, color: INK, minHeight: 200}}>{CLOSING.q.slice(0, n)}</div>
      <Notch y={590} />
      <Perf y={590} />
      <div style={{position: 'absolute', left: PAD_L, top: 620}}>
        <Barcode w={420} h={56} seed={209} />
      </div>
    </Paper>
  );
};
