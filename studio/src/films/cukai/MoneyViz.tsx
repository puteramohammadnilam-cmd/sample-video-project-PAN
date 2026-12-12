import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';
import tax from './tax.json';

const ACCENT = BRAND.accent;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
const pop = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
const rm = (v: number) => `RM${Math.round(v).toLocaleString('en-US')}`;
const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

const Tag: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.mid, size = 20}) => (
  <div style={{fontFamily: MONO, fontSize: size, letterSpacing: 1.5, color, textTransform: 'uppercase'}}>{children}</div>
);

// ---------- payslips ----------
export const SLIP = {strike: 1.4, countFrom: 1.6, countTo: 2.6, saving: 2.8} as const;

const Row: React.FC<{label: string; children: React.ReactNode}> = ({label, children}) => (
  <div style={{display: 'flex', alignItems: 'baseline', gap: 12, padding: '14px 0', borderBottom: `1px dashed ${C.line}`}}>
    <div style={{fontFamily: MONO, fontSize: 24, color: C.mid, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{label}</div>
    <div style={{flex: 1}} />
    {children}
  </div>
);

const Payslip: React.FC<{id: string; monthly: number}> = ({id, monthly}) => {
  const {frame, fps, at} = useBeat();
  const ex = tax.examples.find((e) => e.monthly === monthly)!;
  const enter = ease(frame, at(id, 0), at(id, 0.4));
  const strike = ease(frame, at(id, SLIP.strike), at(id, SLIP.strike + 0.3));
  const after = interpolate(frame, [at(id, SLIP.countFrom), at(id, SLIP.countTo)], [ex.before, ex.after], {...clamp, easing: Easing.out(Easing.cubic)});
  const save = pop(frame, at(id, SLIP.saving), at(id, SLIP.saving) + 0.3 * fps);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 720, width: 760, padding: '26px 32px', boxSizing: 'border-box', background: '#0E0E0D', border: `2px solid ${C.line}`, borderTop: `8px solid ${ACCENT}`, transform: `translateY(${(1 - enter) * 160}px)`, opacity: enter, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
          <Tag color={C.ink} size={22}>Slip gaji · contoh</Tag>
          <Tag color={ACCENT} size={18}>Bujang</Tag>
        </div>
        <Row label="Gaji bulanan">
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink}}>{rm(monthly)}</div>
        </Row>
        <Row label="Cukai setahun · 2026">
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 36, color: strike > 0.5 ? C.mid : C.ink}}>
            {rm(ex.before)}
            <div style={{position: 'absolute', left: -4, top: '50%', height: 5, width: `calc(${strike * 100}% + 8px)`, background: ACCENT}} />
          </div>
        </Row>
        <Row label="Cukai setahun · 2027">
          <div style={{fontFamily: MONO, fontSize: 36, color: C.ink, opacity: interpolate(frame, [at(id, SLIP.countFrom - 0.2), at(id, SLIP.countFrom)], [0, 1], clamp)}}>{rm(after)}</div>
        </Row>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 18, transform: `scale(${0.6 + 0.4 * save})`, transformOrigin: '0 60%', opacity: Math.min(1, save * 2)}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.ink}}>JIMAT</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 1, color: ACCENT, letterSpacing: -3}}>{rm(ex.saving)}</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.mid}}>/ tahun</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1340, width: 760, opacity: enter}}>
        <Tag size={16}>Kiraan Paksi · andaian: bujang, pelepasan individu dan KWSP sahaja · pelepasan lain mengurangkan cukai lagi</Tag>
      </div>
    </AbsoluteFill>
  );
};

export const Slip5: React.FC<{id: string}> = ({id}) => <Payslip id={id} monthly={5000} />;
export const Slip9: React.FC<{id: string}> = ({id}) => <Payslip id={id} monthly={9000} />;
export const Slip14: React.FC<{id: string}> = ({id}) => <Payslip id={id} monthly={14000} />;

// ---------- savings curve ----------
export const CURVE = {draw: [0.4, 2.6], dots: 2.8, dotStep: 0.35} as const;
const X_MAX = 300000;
const Y_MAX = 1700;

/** L09: saving (RM/year) against chargeable income; the four example salaries marked on it. */
export const Curve: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const box = {x: 150, y: 790, w: 720, h: 470};
  const X = (v: number) => box.x + (box.w * v) / X_MAX;
  const Y = (v: number) => box.y + box.h - (box.h * v) / Y_MAX;
  // step path: hold each value until the next point
  const pts = tax.curve as [number, number][];
  const d = pts.map(([x, y], i) => (i === 0 ? `M ${X(x)} ${Y(y)}` : `H ${X(x)} V ${Y(y)}`)).join(' ');
  const draw = ease(frame, at(id, CURVE.draw[0]), at(id, CURVE.draw[1]));
  const LEN = 4000;
  // label offsets per dot: [dx, anchor, name dy, value dy]
  const dots = [
    {ci: tax.examples[0].ci26, s: tax.examples[0].saving, label: 'RM3k/bln', dx: 16, anchor: 'start', ny: 44, vy: 74},
    {ci: tax.examples[1].ci26, s: tax.examples[1].saving, label: 'RM5k/bln', dx: 20, anchor: 'start', ny: 2, vy: 32},
    {ci: tax.examples[2].ci26, s: tax.examples[2].saving, label: 'RM9k/bln', dx: -18, anchor: 'end', ny: -16, vy: -42},
    {ci: tax.examples[3].ci26, s: tax.examples[3].saving, label: 'RM14k/bln', dx: 0, anchor: 'middle', ny: -26, vy: -52},
  ] as const;
  const axisO = ease(frame, at(id, 0.1), at(id, 0.4));
  return (
    <AbsoluteFill>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <g opacity={axisO}>
          {[0, 500, 1000, 1500].map((v) => (
            <g key={v}>
              <line x1={box.x} x2={box.x + box.w} y1={Y(v)} y2={Y(v)} stroke={C.line} strokeWidth={1} />
              <text x={box.x - 14} y={Y(v) + 7} textAnchor="end" fill={C.mid} fontFamily={MONO} fontSize={20}>{v.toLocaleString('en-US')}</text>
            </g>
          ))}
          {[0, 100000, 200000, 300000].map((v) => (
            <text key={v} x={X(v)} y={box.y + box.h + 34} textAnchor="middle" fill={C.mid} fontFamily={MONO} fontSize={20}>{v === 0 ? '0' : `${v / 1000}k`}</text>
          ))}
          <line x1={box.x} x2={box.x + box.w} y1={Y(1600)} y2={Y(1600)} stroke={C.ink} strokeWidth={2} strokeDasharray="10 8" />
          <text x={box.x + box.w} y={Y(1600) - 12} textAnchor="end" fill={C.ink} fontFamily={MONO} fontSize={20}>RM1,600 · UCAPAN</text>
        </g>
        <path d={d} fill="none" stroke={ACCENT} strokeWidth={6} strokeLinejoin="round" strokeDasharray={LEN} strokeDashoffset={LEN * (1 - draw)} />
        {dots.map((p, i) => {
          const k = pop(frame, at(id, CURVE.dots + i * CURVE.dotStep), at(id, CURVE.dots + i * CURVE.dotStep) + 0.25 * fps);
          if (k <= 0) return null;
          return (
            <g key={p.label} transform={`translate(${X(p.ci)} ${Y(p.s)}) scale(${k})`}>
              <circle r={12} fill={C.ink} stroke={C.bg} strokeWidth={3} />
              <text x={p.dx} y={p.ny} textAnchor={p.anchor} fill={C.ink} fontFamily={MONO} fontSize={21}>{p.label}</text>
              <text x={p.dx} y={p.vy} textAnchor={p.anchor} fill={ACCENT} fontFamily={SANS} fontWeight={800} fontSize={30}>{rm(p.s)}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: box.x, top: box.y + box.h + 104, opacity: axisO}}>
        <Tag size={18}>Pendapatan bercukai setahun (RM) · jimat setahun (RM) · Kiraan Paksi</Tag>
        <Tag size={16}>Lonjakan sekitar RM35k: rebat cukai RM400 · bujang, pelepasan individu dan KWSP</Tag>
      </div>
    </AbsoluteFill>
  );
};

// ---------- new reliefs ----------
const RELIEFS = ['Kasut sukan', 'Langganan AI', 'Tuisyen anak', 'Jagaan selepas bersalin', 'Haiwan peliharaan angkat', 'Jagaan ibu bapa & datuk nenek'];
export const RELIEF_STEP = {start: 0.7, step: 0.25} as const;

export const Reliefs: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 780, width: W - 216, display: 'flex', flexWrap: 'wrap', gap: 18}}>
        {RELIEFS.map((r, i) => {
          const k = pop(frame, at(id, RELIEF_STEP.start + i * RELIEF_STEP.step), at(id, RELIEF_STEP.start + i * RELIEF_STEP.step) + 0.25 * fps);
          return (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 22px', border: `3px solid ${i < 2 ? ACCENT : '#5A5A55'}`, background: i < 2 ? ACCENT : 'rgba(255,255,255,0.04)', transform: `scale(${k})`, opacity: Math.min(1, k * 2)}}>
              <div style={{fontFamily: MONO, fontSize: 22, color: i < 2 ? C.bg : ACCENT}}>+</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: i < 2 ? C.bg : C.ink}}>{r}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 72, top: 1330, opacity: ease(frame, at(id, 2.4), at(id, 2.8))}}>
        <Tag size={18}>Pelepasan individu yang diperluas · mulai tahun taksiran 2027</Tag>
      </div>
    </AbsoluteFill>
  );
};

// ---------- reactions wall ----------
const WALL = [
  {file: 'rtm_5116juta_2026-10-09.jpg', ratio: 110 / 512, label: 'Kerajaan', rot: -1.5},
  {file: 'thestar_wee_2026-10-09.jpg', ratio: 196 / 530, label: 'MCA', rot: 1.2},
  {file: 'mkini_pn_2026-10-09.jpg', ratio: 188 / 390, label: 'PN', rot: -1},
  {file: 'fmt_pilihanraya_2026-10-09.jpg', ratio: 215 / 670, label: 'Pakar ekonomi', rot: 1.4},
] as const;
export const WALL_AT = [0.6, 2.0, 3.4, 4.8];
const DECK = {x: 72, y: 900, w: 820, step: 55} as const;

/** L11: reaction headlines dealt like a deck — the newest card is on top, earlier ones step back and up. */
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const {frame, at} = useBeat();
  const dealt = WALL_AT.filter((t) => frame >= at(id, t)).length;
  return (
    <AbsoluteFill>
      {WALL.map((c, i) => {
        const k = ease(frame, at(id, WALL_AT[i]), at(id, WALL_AT[i] + 0.4));
        if (k <= 0) return null;
        // how far this card has been pushed back by later cards (animated)
        const depth = WALL_AT.slice(i + 1).reduce((d, t) => d + ease(frame, at(id, t), at(id, t + 0.4)), 0);
        const w = DECK.w * Math.pow(0.9, depth);
        const x = DECK.x + (DECK.w - w) / 2;
        const y = DECK.y - depth * DECK.step;
        const dim = 1 - Math.min(0.55, depth * 0.3);
        return (
          <div key={c.file} style={{position: 'absolute', inset: 0, opacity: dim, zIndex: i}}>
            <ScreenshotCard src={`shared/assets/${c.file}`} credit={i === dealt - 1 ? lic[c.file].credit : ''} k={k} x={x} y={y} w={w} ratio={c.ratio} rotate={c.rot} />
            <div style={{position: 'absolute', left: x + w - 190, top: y - 44, transform: `rotate(${c.rot}deg) scale(${k})`, background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, padding: '5px 14px', textTransform: 'uppercase'}}>{c.label}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
