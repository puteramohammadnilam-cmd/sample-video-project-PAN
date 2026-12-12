import React from 'react';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, drift, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';
import {KJ} from './kjLine';

// 2D graphics for FOKUS Tren, chapters 1 and 2 (research/fokus_tren_facts.md ids in comments).
// Literal pictures only: one glyph per counted train, distances drawn to scale, months as cells.

/** A 4-car train seen from the side, one glyph per counted train. */
export const TrainGlyph: React.FC<{w: number; color: string; fill?: string; style?: React.CSSProperties}> = ({w, color, fill = 'none', style}) => {
  const h = w * 0.22;
  const car = w / 4;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', overflow: 'visible', ...style}}>
      {[0, 1, 2, 3].map((i) => {
        const x = i * car + 1.5;
        const cw = car - 3;
        const nose = i === 0 || i === 3;
        return (
          <g key={i}>
            <rect x={x} y={1.5} width={cw} height={h - 3} rx={nose ? h * 0.35 : h * 0.12} fill={fill} stroke={color} strokeWidth={Math.max(1.5, w / 110)} />
            {[0.28, 0.62].map((f) => (
              <rect key={f} x={x + cw * f - cw * 0.09} y={h * 0.24} width={cw * 0.18} height={h * 0.3} fill={color} opacity={fill === 'none' ? 0.9 : 0.35} />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

// ---------- T01: the Threads complaint and the PM's reply (T-ids: thread, pm) ----------
export const Threads: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const post = (k: number, who: string, body: string, hot: boolean, y: number) => (
    <div style={{position: 'absolute', left: 72, top: y, width: W - 224, ...card, borderColor: hot ? AMBER : C.dim, padding: '22px 30px', ...rise(k)}}>
      <div style={{...kick, fontSize: 21, color: hot ? AMBER : GREY}}>{who}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.22, color: C.ink, marginTop: 10}}>{body}</div>
    </div>
  );
  return (
    <>
      {post(prog(t, 0.3, 0.8, ARRIVE), 'PENGGUNA THREADS, MALAM 29 OKT', '“Nak minta gerabak train lebih sikit boleh? … naik train full”', false, 1110)}
      {post(prog(t, 2.6, 3.1, ARRIVE), 'BALASAN PM ANWAR DI THREADS', '“Kita mesti lebih peka dan bertindak.”', true, 1335)}
      <Src text="HANTARAN THREADS, DIPETIK FMT DAN MALAY MAIL 30 OKT" y={1530} k={prog(t, 3.2, 3.6)} />
    </>
  );
};

// ---------- T02: the Kelana Jaya line, Gombak to Putra Heights, 290,000 a day (T-ids: ridership) ----------
const LABELS = ['Gombak', 'KLCC', 'KL Sentral', 'Kelana Jaya', 'Putra Heights'];
export const Line: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const draw = prog(t, 0.2, 1.8, CAMERA);
  const n = 290000 * prog(t, 1.4, 3.0, CAMERA);
  // train dot runs the line once the line is drawn
  const run = prog(t, 1.8, 5.4, CAMERA);
  const at = KJ.pointAt(run);
  return (
    <>
      <svg width={W} height={760} viewBox={`0 0 ${W} 760`} style={{position: 'absolute', left: 0, top: 600, transform: drift(t)}}>
        <path d={KJ.path} fill="none" stroke={C.dim} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d={KJ.path} fill="none" stroke={AMBER} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
        {KJ.stations.map((s, i) => (
          <circle key={s.name} cx={s.x} cy={s.y} r={LABELS.includes(s.name) ? 13 : 7} fill={C.bg} stroke={i / KJ.stations.length <= draw ? AMBER : C.dim} strokeWidth={4} />
        ))}
        {run > 0 && run < 1 ? <circle cx={at.x} cy={at.y} r={18} fill={C.ink} /> : null}
      </svg>
      {KJ.stations
        .filter((s) => LABELS.includes(s.name))
        .map((s, i) => (
          <div key={s.name} style={{position: 'absolute', top: 600 + s.y + (s.name === 'Kelana Jaya' ? 16 : -16), ...(s.x > W / 2 ? {right: W - s.x + 26} : {left: s.x + 26}), ...kick, fontSize: 24, color: C.ink, opacity: prog(t, 0.6 + i * 0.25, 1.0 + i * 0.25)}}>
            {s.name}
          </div>
        ))}
      <div style={{position: 'absolute', left: 590, top: 1120, width: 420, ...rise(prog(t, 1.2, 1.6, ARRIVE))}}>
        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          <RollingNumber value={n / 1000} digits={3} size={92} />
          <span style={big(92, AMBER)}>,000</span>
        </div>
        <div style={{...kick, fontSize: 24, color: C.ink, marginTop: 10, lineHeight: 1.4}}>PENUMPANG SEHARI</div>
      </div>
      <Src text="PRASARANA, BERNAMA 13 OKT. PETA: © OPENSTREETMAP" y={1400} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

// ---------- T03: the answer up front, first new train March 2029 (T-ids: delivery) ----------
export const Teaser: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.9, 1.3, STAMP);
  return (
    <div style={{position: 'absolute', left: 72, top: 1080, display: 'flex', alignItems: 'center', gap: 34, ...rise(prog(t, 0.5, 0.9, ARRIVE))}}>
      <div style={{width: 230, height: 250, ...card, borderColor: AMBER, textAlign: 'center', transform: `scale(${0.8 + 0.2 * k})`}}>
        <div style={{background: AMBER, color: C.bg, fontFamily: MONO, fontSize: 30, letterSpacing: 3, padding: '10px 0'}}>MAC</div>
        <div style={{...big(96, C.ink), marginTop: 30}}>2029</div>
      </div>
      <div style={{...kick, fontSize: 26, color: C.ink, lineHeight: 1.5, width: 560}}>TREN BAHARU PERTAMA TIBA, LALUAN KELANA JAYA</div>
    </div>
  );
};

// ---------- T04: 74 trains, 26 of them first generation (T-ids: fleet) ----------
export const Fleet: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const COLS = 6;
  const GW = 124;
  return (
    <>
      {Array.from({length: 74}, (_, i) => {
        const old = i < 26;
        const k = prog(t, 0.3 + i * 0.022, 0.6 + i * 0.022, ARRIVE);
        const hot = old && t > 2.4;
        return (
          <div key={i} style={{position: 'absolute', left: 72 + (i % COLS) * (GW + 14), top: 650 + Math.floor(i / COLS) * 44, opacity: k}}>
            <TrainGlyph w={GW} color={hot ? AMBER : old ? C.ink : GREY} fill={hot ? 'rgba(255,176,0,0.18)' : 'none'} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1270, ...rise(prog(t, 2.4, 2.8, ARRIVE))}}>
        <span style={{...big(56, AMBER)}}>26</span>
        <span style={{...kick, fontSize: 26, color: C.ink, marginLeft: 18}}>GENERASI PERTAMA, LEBIH 17 TAHUN</span>
      </div>
      <Src text="PRASARANA, BERNAMA 13 OKT. SATU IKON UNTUK SATU TREN" y={1350} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

// ---------- T05, T06: distance between incidents, drawn to scale (T-ids: mkbf) ----------
const TRACK_W = W - 144;
const Track: React.FC<{t: number; y: number; km: number; label: string; a: number; hot: boolean}> = ({t, y, km, label, a, hot}) => {
  const len = (km / 1066) * TRACK_W;
  const run = prog(t, a, a + 2.4, CAMERA);
  const x = 72 + len * run;
  const flag = prog(t, a + 2.4, a + 2.7, STAMP);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: y, ...kick, fontSize: 24, color: hot ? AMBER : C.ink}}>{label}</div>
      <div style={{position: 'absolute', left: 72, top: y + 120, width: TRACK_W, height: 4, background: C.line}} />
      <div style={{position: 'absolute', left: 72, top: y + 120, width: len * run, height: 4, background: hot ? AMBER : C.ink}} />
      <div style={{position: 'absolute', left: x - 150, top: y + 80}}>
        <TrainGlyph w={150} color={hot ? AMBER : C.ink} />
      </div>
      <div style={{position: 'absolute', left: 72 + len - 3, top: y + 50, width: 6, height: 74, background: hot ? AMBER : C.ink, opacity: flag}} />
      <div style={{position: 'absolute', left: Math.min(72 + len - 200, W - 72 - 330), top: y + 150, width: 330, textAlign: 'right', opacity: flag}}>
        <span style={big(46, hot ? AMBER : C.ink)}>{km.toLocaleString('en-US')} km</span>
        <div style={{...kick, fontSize: 21, color: GREY, marginTop: 6}}>1 INSIDEN</div>
      </div>
    </>
  );
};
export const Distance: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const second = id === 'T06';
  const tt = second ? t + 4 : t; // T06 opens with the 2025 row already run
  return (
    <>
      <Track t={tt} y={660} km={1066} label="JAN HINGGA OGOS 2025: SATU INSIDEN SETIAP" a={0.4} hot={false} />
      {second ? <Track t={t} y={960} km={749} label="JAN HINGGA OGOS 2026: SETIAP" a={0.3} hot /> : null}
      <Src text="PRASARANA, BERNAMA 13 OKT. JARAK TREN BERGERAK ANTARA INSIDEN" y={1350} k={prog(t, 2.6, 3.0)} />
    </>
  );
};

// ---------- T07, T08: what breaks, 100 squares (T-ids: cause, brake) ----------
export const Cause: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const brake = id === 'T08';
  const S = 66;
  return (
    <>
      {Array.from({length: 100}, (_, i) => {
        const tr = i < 90;
        const fill = brake ? 1 : prog(t, 0.4 + i * 0.018, 0.55 + i * 0.018);
        const eb = brake && i < 60 && t > 0.6 + i * 0.02;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 72 + (i % 10) * (S + 16) + 18,
              top: 650 + Math.floor(i / 10) * (S - 14),
              width: S - 14,
              height: S - 28,
              background: tr ? `rgba(255,176,0,${(eb ? 1 : 0.55) * fill})` : 'transparent',
              border: `2px solid ${tr && fill > 0.5 ? AMBER : C.dim}`,
              boxSizing: 'border-box',
            }}
          />
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1230, ...rise(prog(t, brake ? 1.8 : 2.2, brake ? 2.2 : 2.6, ARRIVE))}}>
        <span style={big(56, AMBER)}>{brake ? '2/3' : '90%'}</span>
        <span style={{...kick, fontSize: 24, color: C.ink, marginLeft: 18}}>{brake ? 'DARIPADANYA: BREK KECEMASAN' : 'GANGGUAN BERPUNCA DARIPADA TREN'}</span>
      </div>
      <Src text="PRASARANA, BERNAMA 13 OKT. LALUAN KELANA JAYA, SETIAP PETAK 1%" y={1350} k={prog(t, 2.6, 3.0)} />
    </>
  );
};

// ---------- T09: the spare part takes 8 to 12 months (T-ids: tacho) ----------
export const Months: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const CW = (W - 144 - 11 * 12) / 12;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, ...kick, fontSize: 24, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>MASA MENUNGGU ALAT GANTI SENSOR</div>
      {Array.from({length: 12}, (_, i) => {
        const k = prog(t, 0.5 + i * 0.22, 0.75 + i * 0.22, ARRIVE);
        const maybe = i >= 8;
        return (
          <div key={i} style={{position: 'absolute', left: 72 + i * (CW + 12), top: 760, width: CW, height: 120, boxSizing: 'border-box', border: `3px ${maybe ? 'dashed' : 'solid'} ${AMBER}`, background: maybe ? 'transparent' : `rgba(255,176,0,${0.85 * k})`, opacity: k}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: maybe ? AMBER : C.bg}}>{i + 1}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 930, ...rise(prog(t, 3.2, 3.6, ARRIVE))}}>
        <span style={big(72, AMBER)}>8 hingga 12 bulan</span>
      </div>
      <Src text="PRASARANA, BERNAMA 13 OKT. SETIAP PETAK SEBULAN" y={1350} k={prog(t, 3.4, 3.8)} />
    </>
  );
};
