import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Brackets, GLASS, HudLabel, ease, pop} from '../../components/lab/hud';

// ---------- L05: every category, 2026 vs 2027 totals (MOF tables) ----------
type Row = {label: string; sub: string; y26: string; y27: string; plus?: string; at: number};
const ROWS: Row[] = [
  {label: 'Bawah RM2,500', sub: 'tiada anak', y26: '1,900', y27: '2,000', plus: '+RM100', at: 3.6},
  {label: 'Bawah RM2,500', sub: '1–2 anak', y26: '2,400', y27: '2,400', at: 0.5},
  {label: 'Bawah RM2,500', sub: '3–4 anak', y26: '2,900', y27: '2,900', at: 0.62},
  {label: 'Bawah RM2,500', sub: '≥5 anak', y26: '3,400', y27: '3,400', at: 0.74},
  {label: 'RM2,501–5,000', sub: 'semua saiz', y26: '1,400–2,150', y27: '1,400–2,150', at: 1.3},
  {label: 'Warga emas', sub: '≥60, tiada pasangan', y26: '1,200', y27: '1,200', at: 1.8},
  {label: 'Bujang', sub: '21–59 tahun', y26: '600', y27: '600', at: 2.3},
];
export const MATRIX_ROW_AT = ROWS.map((r) => r.at);
export const PLUS_AT = ROWS[0].at;
const M = {x: 72, y: 772, w: W - 144, rowH: 72, head: 48} as const;
const COL = {label: 24, y26: 380, y27: 590, badge: 800} as const;

export const Matrix: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const panel = ease(t, 0.1, 0.5);
  const h = M.head + ROWS.length * M.rowH + 16;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: M.x, top: M.y, width: M.w, height: h, ...GLASS, opacity: panel, transform: `translateY(${(1 - panel) * 50}px)`}}>
        <Brackets x={-6} y={-6} w={M.w + 12} h={h + 12} size={26} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 14, fontFamily: MONO, fontSize: 17, letterSpacing: 1.5, color: C.mid, textTransform: 'uppercase'}}>
          <span style={{position: 'absolute', left: COL.label}}>Kategori · RM setahun</span>
          <span style={{position: 'absolute', left: COL.y26}}>2026</span>
          <span style={{position: 'absolute', left: COL.y27, color: ACCENT}}>2027</span>
        </div>
        {ROWS.map((r, i) => {
          const k = ease(t, r.at, r.at + 0.35);
          if (k <= 0) return null;
          const badge = pop(t, r.at + 0.15, r.at + 0.45);
          const hot = r.plus ? ease(t, r.at, r.at + 0.3) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, top: M.head + i * M.rowH, height: M.rowH, opacity: k, transform: `translateX(${(1 - k) * 40}px)`, borderTop: `1px solid ${C.line}`, background: `rgba(255,176,0,${0.16 * hot})`, boxShadow: hot ? `inset 6px 0 0 ${ACCENT}` : 'none'}}>
              <div style={{position: 'absolute', left: COL.label, top: 9, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.1}}>{r.label}</div>
              <div style={{position: 'absolute', left: COL.label, top: 45, fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase'}}>{r.sub}</div>
              <div style={{position: 'absolute', left: COL.y26, top: 19, fontFamily: MONO, fontSize: 28, color: C.mid}}>{r.y26}</div>
              <div style={{position: 'absolute', left: COL.y27, top: 19, fontFamily: MONO, fontWeight: 500, fontSize: 28, color: r.plus ? ACCENT : C.ink}}>{r.y27}</div>
              {badge > 0 ? (
                <div style={{position: 'absolute', left: COL.badge, top: 18, transform: `scale(${badge})`, transformOrigin: '0 50%', fontFamily: MONO, fontWeight: 500, fontSize: r.plus ? 22 : 18, letterSpacing: 1, padding: '4px 10px', textTransform: 'uppercase', ...(r.plus ? {background: ACCENT, color: C.bg} : {border: `2px solid ${C.dim}`, color: C.mid})}}>{r.plus ?? '= sama'}</div>
              ) : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- L07: who gets the RM100 — 2026 vs 2027 ----------
const MONTHS = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const TRACKS = [
  {year: '2026', name: 'SARA RM100', who: 'Semua rakyat 18 tahun ke atas', pins: [{m: 1, at: 1.0}], at: 0.3, tagAt: 1.5, hot: false},
  {year: '2027', name: 'SARA MADANI RM100 × 2', who: 'Bukan penerima STR · kira-kira 13 juta', pins: [{m: 1, at: 3.0}, {m: 7, at: 3.6}], at: 2.3, tagAt: 4.2, hot: true},
];
export const PIN_AT = TRACKS.flatMap((tr) => tr.pins.map((p) => p.at));
export const WHO_AT = TRACKS.map((tr) => tr.tagAt);
const T = {x: 72, y: 742, w: W - 144, h: 262, gap: 26, axisX: 40, axisW: W - 144 - 80} as const;

export const MadaniCompare: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {TRACKS.map((tr, i) => {
        const k = ease(t, tr.at, tr.at + 0.45);
        if (k <= 0) return null;
        const tag = pop(t, tr.tagAt, tr.tagAt + 0.3);
        const top = T.y + i * (T.h + T.gap);
        const mx = (m: number) => T.axisX + (m + 0.5) * (T.axisW / 12);
        return (
          <div key={tr.year} style={{position: 'absolute', left: T.x, top, width: T.w, height: T.h, ...GLASS, opacity: k, transform: `translateY(${(1 - k) * 50}px)`}}>
            <div style={{position: 'absolute', left: 24, top: 18, display: 'flex', alignItems: 'baseline', gap: 18}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 40, color: tr.hot ? ACCENT : C.ink}}>{tr.year}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, letterSpacing: -0.5}}>{tr.name}</div>
            </div>
            {/* month axis */}
            <div style={{position: 'absolute', left: T.axisX, top: 150, width: T.axisW, height: 2, background: C.dim}} />
            {MONTHS.map((m, j) => (
              <div key={m} style={{position: 'absolute', left: mx(j), top: 160, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 15, color: tr.pins.some((p) => p.m === j) ? C.ink : C.dim, textTransform: 'uppercase'}}>{m}</div>
            ))}
            {tr.pins.map((p) => {
              const pk = pop(t, p.at, p.at + 0.3);
              if (pk <= 0) return null;
              const ring = ease(t, p.at, p.at + 0.8);
              return (
                <React.Fragment key={p.m}>
                  <div style={{position: 'absolute', left: mx(p.m) - 30, top: 121, width: 60, height: 60, borderRadius: 30, border: `2px solid ${ACCENT}`, transform: `scale(${0.4 + 1.4 * ring})`, opacity: 1 - ring}} />
                  <div style={{position: 'absolute', left: mx(p.m) - 9, top: 142, width: 18, height: 18, borderRadius: 9, background: ACCENT, boxShadow: '0 0 24px rgba(255,176,0,0.8)', transform: `scale(${pk})`}} />
                  <div style={{position: 'absolute', left: mx(p.m), top: 84, transform: `translateX(-50%) scale(${pk})`, background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 26, padding: '2px 10px'}}>RM100</div>
                </React.Fragment>
              );
            })}
            {tag > 0 ? (
              <div style={{position: 'absolute', left: 24, top: 200, transform: `scale(${tag})`, transformOrigin: '0 50%'}}>
                <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, textTransform: 'uppercase', padding: '5px 12px', ...(tr.hot ? {background: ACCENT, color: C.bg} : {border: `2px solid ${C.ink}`, color: C.ink})}}>{tr.who}</div>
              </div>
            ) : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: T.x, top: T.y + 2 * T.h + T.gap + 12, opacity: ease(t, 2.3, 2.8)}}>
        <HudLabel text="Tarikh 2027: dianggar · Touchpoint Belanjawan 2027" />
      </div>
    </AbsoluteFill>
  );
};
