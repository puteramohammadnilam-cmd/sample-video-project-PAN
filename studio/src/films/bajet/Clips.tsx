import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, clamp, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Speech section downloaded from 01:56:05; Whisper on short windows + official text (Ucapan para 188–189) for the words.
const SECTION_TC = 6966.9; // speech seconds at the start of the downloaded section

// ---------- L07: "Insya-Allah, defisit 2027 akan turun lagi kepada 3.3 peratus, menuju sasaran 3 peratus…" ----------
export const DEF_33_AT = 4.19;
const DEF_SUBS: Sub[][] = [
  [['Insya-Allah,', 0.05], ['defisit', 0.51], ['2027', 1.17, true]],
  [['akan', 2.79], ['turun', 3.37], ['lagi', 3.77], ['kepada', 3.99], ['3.3', DEF_33_AT, true], ['peratus,', 4.8, true]],
  [['menuju', 5.43], ['sasaran', 6.83], ['3', 7.45, true], ['peratus…', 8.11, true]],
];
// Ucapan Belanjawan 2027 para 188–189 (2028 is the stated target)
const DEF = [
  {year: '2022', v: 5.5},
  {year: '2025', v: 3.7},
  {year: '2026', v: 3.6, note: 'unjuran'},
  {year: '2027', v: 3.3, note: 'unjuran'},
  {year: '2028', v: 3.0, note: 'sasaran'},
];
export const DEF_DRAW = {from: 0.4, to: 2.6};
const CH = {x: 110, y: 400, w: W - 220, h: 200, max: 6.5};

export const ClipDefisit: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const draw = interpolate(t, [DEF_DRAW.from, DEF_DRAW.to], [0, 1], clamp);
  // x is proportional to the year (2022…2028), so the gap before 2025 is honest
  const pts = DEF.map((d) => ({...d, x: CH.x + ((Number(d.year) - 2022) / 6) * CH.w, y: CH.y + CH.h - (d.v / CH.max) * CH.h}));
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  const len = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p.x - pts[i].x, p.y - pts[i].y), 0);
  return (
    <AbsoluteFill>
      <Kicker text="Defisit fiskal (% KDNK)" o={ease(t, 0.1, 0.5)} />
      <svg width={W} height={720} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={path} fill="none" stroke={ACCENT} strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
      </svg>
      {pts.map((p, i) => {
        const k = pop(t, DEF_DRAW.from + (i / (DEF.length - 1)) * (DEF_DRAW.to - DEF_DRAW.from), DEF_DRAW.from + (i / (DEF.length - 1)) * (DEF_DRAW.to - DEF_DRAW.from) + 0.25);
        const hot = p.year === '2027';
        return k > 0 ? (
          <React.Fragment key={p.year}>
            <div style={{position: 'absolute', left: p.x - 9, top: p.y - 9, width: 18, height: 18, borderRadius: 9, background: hot ? ACCENT : C.bg, border: `3px solid ${ACCENT}`, transform: `scale(${k})`}} />
            <div style={{position: 'absolute', left: p.x, top: p.y - 62, transform: `translateX(-50%) scale(${k})`, fontFamily: SANS, fontWeight: 800, fontSize: hot ? 40 : 30, color: hot ? ACCENT : C.ink}}>{p.v.toFixed(1)}%</div>
            <div style={{position: 'absolute', left: p.x, top: CH.y + CH.h + 14, transform: 'translateX(-50%)', textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.mid, opacity: k}}>
              {p.year}
              {p.note ? <div style={{fontSize: 13, textTransform: 'uppercase'}}>{p.note}</div> : null}
            </div>
          </React.Fragment>
        ) : null;
      })}
      <FloatScreen id={id} segs={[{file: 'bajet/clips/defisit33.mp4', src: 0, dur: 8.55, tc: SECTION_TC + 80.25}]} chunks={DEF_SUBS} />
    </AbsoluteFill>
  );
};

// ---------- L09: "Krisis Asia Barat meningkatkan subsidi bahan api hingga 40 bilion ringgit." ----------
export const FUEL_40_AT = 3.74;
const FUEL_SUBS: Sub[][] = [
  [['Krisis', 0.63], ['Asia', 1.08], ['Barat', 1.26]],
  [['meningkatkan', 1.66], ['subsidi', 2.26, true], ['bahan', 2.68, true], ['api', 3.16, true]],
  [['hingga', 3.48], ['40', FUEL_40_AT, true], ['bilion', 4.26, true], ['ringgit.', 4.74]],
];
// The clip is zoomed onto the PM: the broadcast's side graphic (revenue RM380.8b) belongs to the previous sentence.
export const ClipSubsidi: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Hujah kerajaan · subsidi bahan api" o={ease(t, 0.1, 0.5)} />
      <BigNum k={pop(t, FUEL_40_AT, FUEL_40_AT + 0.25)} top={390} text="RM40 bilion" size={150} />
      <Chip k={pop(t, FUEL_40_AT + 0.35, FUEL_40_AT + 0.6)} top={572} text="Dijangka kekal tinggi pada 2027" />
      <div style={{position: 'absolute', left: 72, top: 640, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: ease(t, FUEL_40_AT + 0.5, FUEL_40_AT + 0.9)}}>Ucapan Belanjawan 2027, para 25 dan 188</div>
      <FloatScreen id={id} segs={[{file: 'bajet/clips/subsidi40.mp4', src: 0, dur: 5.4, tc: SECTION_TC + 53.5, zoom: {s: 2.0, ox: '6%', oy: '40%'}}]} chunks={FUEL_SUBS} />
    </AbsoluteFill>
  );
};
