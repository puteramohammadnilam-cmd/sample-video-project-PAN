import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Tag, VIZ, ease, pop} from './style';

type VizProps = {id: string};

/** L08: two flip cards — the two things not yet announced. */
export const Unknowns: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const cards = [
    {label: 'Bilangan pekerja dikecualikan', at: 0.8},
    {label: 'Tempoh pengecualian', at: 1.5},
  ];
  const CARD_W = 380;
  return (
    <AbsoluteFill style={{perspective: 1400}}>
      {cards.map((c, i) => {
        const k = pop(frame, at(id, c.at), at(id, c.at) + 0.35 * fps);
        if (k <= 0) return null;
        return (
          <div key={c.label} style={{position: 'absolute', left: VIZ.left + i * (CARD_W + 40), top: VIZ.top + 20, width: CARD_W, height: 440, background: '#0E0E0D', border: `3px solid ${ACCENT}`, transform: `rotateY(${(1 - k) * 90}deg)`, transformOrigin: '50% 50%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 28, boxSizing: 'border-box'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 240, lineHeight: 1, color: ACCENT}}>?</div>
            <Tag color={C.ink} size={24}>{c.label}</Tag>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const STAIRS = [
  {year: 2013, rm: 900},
  {year: 2016, rm: 1000},
  {year: 2019, rm: 1100},
  {year: 2020, rm: 1200, note: true},
  {year: 2022, rm: 1500},
  {year: 2025, rm: 1700},
  {year: 2027, rm: 2000},
] as const;
export const STAIR_STEP_S = 0.5;
export const STAIR_START_S = 0.6;

/** L09: staircase of every rate since 2013. */
export const Stairs: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const base = 1400;
  const maxH = 440;
  const BAR_W = 92;
  const GAP = 23;
  return (
    <AbsoluteFill>
      {STAIRS.map((s, i) => {
        const t0 = at(id, STAIR_START_S + i * STAIR_STEP_S);
        const k = pop(frame, t0, t0 + 0.25 * fps);
        if (k <= 0) return null;
        const h = (s.rm / 2000) * maxH;
        const last = i === STAIRS.length - 1;
        const x = VIZ.left + i * (BAR_W + GAP);
        return (
          <div key={s.year}>
            <div style={{position: 'absolute', left: x, top: base - h, width: BAR_W, height: h, background: last ? ACCENT : i === STAIRS.length - 2 ? C.ink : '#3A3A37', transform: `scaleY(${k})`, transformOrigin: '50% 100%'}} />
            <div style={{position: 'absolute', left: x - 10, width: BAR_W + 20, top: base - h - 40, textAlign: 'center', opacity: Math.min(1, k), fontFamily: MONO, fontSize: last ? 26 : 21, color: last ? ACCENT : C.ink}}>
              {s.rm.toLocaleString('en-US')}
              {'note' in s ? '*' : ''}
            </div>
            <div style={{position: 'absolute', left: x, width: BAR_W, top: base + 12, textAlign: 'center', opacity: Math.min(1, k), fontFamily: MONO, fontSize: 21, color: C.mid}}>{s.year}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top - 10}}>
        <Tag>Gaji minimum sebulan (RM)</Tag>
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: base + 50, opacity: ease(frame, at(id, 2.4), at(id, 3.0))}}>
        <Tag size={18}>* 2020: 57 kawasan bandar sahaja · 2013–2016: kadar Semenanjung</Tag>
      </div>
    </AbsoluteFill>
  );
};

const RANK = [
  {year: 2022, pct: 25.0},
  {year: 2027, pct: 17.6},
  {year: 2025, pct: 13.3},
  {year: 2016, pct: 11.1},
  {year: 2019, pct: 10.0},
  {year: 2020, pct: 9.1},
] as const;

/** L10: every increase ranked by %, 2027 highlighted at #2. */
export const Rank: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const ROW = 82;
  const maxW = 520;
  const barX = VIZ.left + 110;
  const hi = pop(frame, at(id, 2.4), at(id, 2.4) + 0.3 * fps);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top - 10}}>
        <Tag>Kenaikan setiap kali (%)</Tag>
      </div>
      {RANK.map((r, i) => {
        const k = ease(frame, at(id, 0.5 + i * 0.18), at(id, 0.5 + i * 0.18 + 0.6));
        const is27 = r.year === 2027;
        const y = VIZ.top + 50 + i * ROW;
        return (
          <div key={r.year}>
            <div style={{position: 'absolute', left: VIZ.left, top: y + 8, fontFamily: MONO, fontSize: 28, color: is27 ? ACCENT : C.ink}}>{r.year}</div>
            <div style={{position: 'absolute', left: barX, top: y, width: (r.pct / 25) * maxW * k, height: 52, background: is27 ? ACCENT : '#3A3A37'}} />
            <div style={{position: 'absolute', left: barX + (r.pct / 25) * maxW * k + 14, top: y + 8, fontFamily: MONO, fontSize: 28, color: is27 ? ACCENT : C.mid, opacity: k}}>{r.pct.toFixed(1)}%</div>
          </div>
        );
      })}
      {hi > 0 ? (
        <div style={{position: 'absolute', left: barX + (17.6 / 25) * maxW + 150, top: VIZ.top + 50 + ROW - 4, transform: `scale(${hi})`, background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '2px 16px'}}>#2</div>
      ) : null}
    </AbsoluteFill>
  );
};

const TIERS = [
  {label: 'Kini', sub: 'gaji minimum', rm: 1700, color: '#3A3A37', at: 0.4},
  {label: 'Jun 2027', sub: 'gaji minimum', rm: 2000, color: C.ink, at: 1.1},
  {label: 'Permulaan', sub: 'separa mahir & graduan', rm: 2500, color: ACCENT, at: 1.9},
] as const;

/** L11: three wage floors side by side. */
export const Tiers: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const base = 1400;
  const maxH = 440;
  const BAR_W = 220;
  const GAP = 40;
  return (
    <AbsoluteFill>
      {TIERS.map((t, i) => {
        const k = pop(frame, at(id, t.at), at(id, t.at) + 0.3 * fps);
        if (k <= 0) return null;
        const h = (t.rm / 2500) * maxH;
        const x = VIZ.left + i * (BAR_W + GAP);
        return (
          <div key={t.label}>
            <div style={{position: 'absolute', left: x, top: base - h, width: BAR_W, height: h, background: t.color, transform: `scaleY(${k})`, transformOrigin: '50% 100%'}} />
            <div style={{position: 'absolute', left: x, width: BAR_W, top: base - h - 64, textAlign: 'center', opacity: Math.min(1, k), fontFamily: SANS, fontWeight: 800, fontSize: 44, color: t.color === '#3A3A37' ? C.mid : t.color}}>RM{t.rm.toLocaleString('en-US')}</div>
            <div style={{position: 'absolute', left: x, width: BAR_W, top: base + 14, opacity: Math.min(1, k)}}>
              <Tag color={C.ink} size={22}>{t.label}</Tag>
              <Tag size={18}>{t.sub}</Tag>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export {Question} from '../../components/silent/Question';
