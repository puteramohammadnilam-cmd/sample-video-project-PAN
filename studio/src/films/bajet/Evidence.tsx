import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, clamp, ease, pop} from '../../components/lab/hud';
import {DocStrip} from '../../components/lab/DocStrip';
import {ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

/** Two labelled bars on one scale; the longer one is amber. */
const Duel: React.FC<{t: number; at: number; y: number; rows: {label: string; v: number; text: string; amber?: boolean}[]}> = ({t, at, y, rows}) => {
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <div style={{position: 'absolute', left: 72, top: y, width: W - 144}}>
      {rows.map((r, i) => {
        const k = ease(t, at + i * 0.25, at + i * 0.25 + 0.7);
        return (
          <div key={r.label} style={{marginTop: i ? 22 : 0, opacity: Math.min(1, k * 2)}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 20, color: r.amber ? ACCENT : C.ink, textTransform: 'uppercase', letterSpacing: 1}}>
              <span>{r.label}</span>
              <span>{r.text}</span>
            </div>
            <div style={{marginTop: 8, height: 46, width: `${(r.v / max) * 100 * k}%`, background: r.amber ? ACCENT : C.dim, boxShadow: r.amber ? '0 0 40px rgba(255,176,0,0.45)' : 'none'}} />
          </div>
        );
      })}
    </div>
  );
};

const Stamp: React.FC<{k: number; x: number; y: number; text: string; size?: number; rot?: number}> = ({k, x, y, text, size = 44, rot = -3}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${1.6 - 0.6 * k}) rotate(${rot}deg)`, opacity: Math.min(1, k * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: size, padding: '4px 16px', whiteSpace: 'nowrap', boxShadow: '0 0 50px rgba(255,176,0,0.5)'}}>{text}</div>
  ) : null;

// ---------- L06: debt service vs health (T.13, B.42) ----------
export const DEBT_MARK_AT = 0.9;
export const DUEL_AT = 2.2;
export const GAP_AT = 3.9;
export const Debt: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <DocStrip t={t} y={640} src="shared/assets/mof_anggaran2027_p34.png" crop={{x: 180, y: 420, w: 1520, h: 110}} marks={[{x: 1229, y: 488, w: 177, h: 21, t: DEBT_MARK_AT, label: '2026'}, {x: 1473, y: 488, w: 178, h: 21, t: DEBT_MARK_AT + 0.4, amber: true, label: '2027'}]} credit="Dokumen: Anggaran Perbelanjaan Persekutuan 2027, MOF · T.13, hlm 23" />
      <div style={{position: 'absolute', left: 72, top: 820, fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', opacity: ease(t, DEBT_MARK_AT + 0.4, DEBT_MARK_AT + 0.8)}}>Anggaran asal 2026: RM58.3b → 2027: RM61.0b</div>
      <Duel t={t} at={DUEL_AT} y={890} rows={[{label: 'Hutang negara (T.13)', v: 61.013, text: 'RM61.0 bilion', amber: true}, {label: 'Kementerian Kesihatan (B.42)', v: 47.704, text: 'RM47.7 bilion'}]} />
      <Stamp k={pop(t, GAP_AT, GAP_AT + 0.3)} x={500} y={1130} text="+RM13.3 bilion" />
    </AbsoluteFill>
  );
};

// ---------- L08: Subsidi dan Bantuan Tunai under B.11 ----------
export const SUB_MARK_AT = [0.9, 1.4];
export const SUB_COUNT = {from: 2.2, to: 3.4};
export const SUB_STAMP_AT = 3.6;
export const Subsidi: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const v = interpolate(t, [SUB_COUNT.from, SUB_COUNT.to], [29.8, 53.0], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const show = ease(t, SUB_COUNT.from - 0.3, SUB_COUNT.from);
  return (
    <AbsoluteFill>
      <DocStrip t={t} y={720} src="shared/assets/mof_anggaran2027_p188.png" crop={{x: 330, y: 1540, w: 1110, h: 70}} marks={[{x: 986, y: 1565, w: 176, h: 21, t: SUB_MARK_AT[0], label: '2026'}, {x: 1230, y: 1565, w: 177, h: 21, t: SUB_MARK_AT[1], amber: true, label: '2027'}]} credit="Dokumen: Anggaran Perbelanjaan Persekutuan 2027, MOF · B.11 Perkhidmatan Am Perbendaharaan, hlm 177" />
      {show > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 900, opacity: show}}>
          <div style={{fontFamily: MONO, fontSize: 20, color: C.mid, textTransform: 'uppercase', letterSpacing: 1}}>Subsidi dan bantuan tunai</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -6, color: ACCENT, marginTop: 6}}>RM{v.toFixed(1)}b</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 10}}>daripada RM29.8b pada 2026</div>
        </div>
      ) : null}
      <Stamp k={pop(t, SUB_STAMP_AT, SUB_STAMP_AT + 0.3)} x={640} y={1180} text="+78%" size={64} />
      <Stamp k={pop(t, SUB_STAMP_AT + 0.4, SUB_STAMP_AT + 0.7)} x={72} y={1200} text="+RM23.3 bilion" size={34} rot={2} />
    </AbsoluteFill>
  );
};

// ---------- L10: Election Commission (B.4) ----------
export const SPR_MARK_AT = [0.8, 1.3];
export const SPR_STAMP_AT = 2.6;
export const Spr: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <DocStrip t={t} y={680} src="shared/assets/mof_anggaran2027_p35.png" crop={{x: 180, y: 1325, w: 1520, h: 100}} marks={[{x: 1265, y: 1392, w: 142, h: 21, t: SPR_MARK_AT[0], label: '2026'}, {x: 1488, y: 1392, w: 163, h: 21, t: SPR_MARK_AT[1], amber: true, label: '2027'}]} credit="Dokumen: Anggaran Perbelanjaan Persekutuan 2027, MOF · B.4, hlm 24" />
      <Duel t={t} at={1.6} y={860} rows={[{label: 'Anggaran asal 2026', v: 367.4, text: 'RM367 juta'}, {label: 'Anggaran 2027', v: 1178.3, text: 'RM1.18 bilion', amber: true}]} />
      <Stamp k={pop(t, SPR_STAMP_AT, SPR_STAMP_AT + 0.3)} x={640} y={1150} text="×3.2" size={84} />
    </AbsoluteFill>
  );
};

// ---------- L11: reactions ----------
const CARDS = [
  {file: 'fmt_pilihanraya_2026-10-09.jpg', ratio: 214 / 670, label: 'Pakar ekonomi', at: 0.5, x: 72, y: 610, w: 760, rot: -1.5},
  {file: 'mkini_pn_2026-10-09.jpg', ratio: 188 / 390, label: 'PN', at: 2.2, x: 250, y: 925, w: 760, rot: 1.5},
] as const;
export const REACT_AT = CARDS.map((c) => c.at);
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {CARDS.map((c) => {
        const k = ease(t, c.at, c.at + 0.45);
        return (
          <React.Fragment key={c.file}>
            <ScreenshotCard src={`shared/assets/${c.file}`} credit={lic[c.file].credit} k={k} x={c.x} y={c.y} w={c.w} ratio={c.ratio} rotate={c.rot} />
            {k > 0 ? <div style={{position: 'absolute', left: c.x + c.w - 210, top: c.y - 46, transform: `rotate(${c.rot}deg) scale(${pop(t, c.at + 0.2, c.at + 0.5)})`, background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, padding: '5px 14px', textTransform: 'uppercase'}}>{c.label}</div> : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1356, opacity: ease(t, 3.5, 4)}}>
        <div style={{...GLASS, display: 'inline-block', padding: '8px 14px', fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', letterSpacing: 1}}>Kerajaan: defisit turun ke 3.3% pada 2027 (lihat bab 03)</div>
      </div>
    </AbsoluteFill>
  );
};
