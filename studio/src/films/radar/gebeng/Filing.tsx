import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {A, A_S, B2, B2_S, B3, CHIP_FROM, CHIP_TO, X0, kick, life, rise, said} from './shared';

// The two real-filing scenes (Bursa announcement, Citaglobal, 16 Nov 2026): a paper frame with the PNG excerpt, a slow pan along
// the lines and an amber underline drawn under the key words. Beat 2a ends with "1,300 MW" lifting off the page as a chip.

type Mark = {x0: number; x1: number; y: number; at: number; dur: number}; // source px of the PNG, seconds into the scene
const FX = 52;
const FW = 976;
const FTOP = 600;
const HEAD = 48;
const WTOP = FTOP + HEAD;
const WINDOW_W = FW;
const S = 0.9; // PNG scale: text reads about 34 px high
const FIT = FW / 1568; // the whole line width fits the frame (establishing view), then the push-in to S
const ZOOM_S = 0.8;

type Pan = {from: number; to: number; at: number; dur: number}; // PNG x offset (source px) of the window's left edge
const panAt = (u: number, p: Pan) => p.from + (p.to - p.from) * prog(u, p.at, p.at + p.dur, CAMERA);

type DocSpec = {src: string; w: number; h: number; zoomAt: number; pans: Pan[]; marks: Mark[]};

/** Window left edge (source px) at u, following the pans one after another. */
const offsetAt = (u: number, d: DocSpec) => d.pans.reduce((o, p) => (u >= p.at ? panAt(u, p) : o), d.pans[0].from);
/** Push-in from the full-width view: 0 before zoomAt, 1 after zoomAt + ZOOM_S. */
const zoomK = (u: number, d: DocSpec) => prog(u, d.zoomAt, d.zoomAt + ZOOM_S, CAMERA);
const scaleAt = (u: number, d: DocSpec) => FIT + (S - FIT) * zoomK(u, d);
const viewOff = (u: number, d: DocSpec) => offsetAt(u, d) * zoomK(u, d);

export const DOC_A: DocSpec = {
  src: 'radar/gebeng/doc_21a.png',
  w: 1568,
  h: 256,
  zoomAt: 0.6,
  pans: [{from: 200, to: 200, at: 0, dur: 0.1}], // window x 200 to 1284 keeps both marks whole
  marks: [
    {x0: 628, x1: 996, y: 141, at: 1.3, dur: 0.6}, // off-grid electricity supply
    {x0: 262, x1: 839, y: 180, at: 2.1, dur: 0.7}, // maximum demand of up to 1,300 MW
  ],
};
export const DOC_B: DocSpec = {
  src: 'radar/gebeng/doc_15.png',
  w: 1568,
  h: 132,
  zoomAt: 0.3,
  pans: [{from: 455, to: 60, at: 2.3, dur: 1.0}],
  marks: [
    {x0: 927, x1: 1322, y: 50, at: 1.1, dur: 0.6}, // does not commit any Party
    {x0: 1019, x1: 1539, y: 90, at: 1.7, dur: 0.6}, // No equity participation, investment,
    {x0: 139, x1: 521, y: 129, at: 3.3, dur: 0.5}, // generation capacity, tariff,
  ],
};

const Paper: React.FC<{u: number; doc: DocSpec; k: number; head: string; ftop: number}> = ({u, doc, k, head, ftop}) => {
  const off = viewOff(u, doc);
  const sc = scaleAt(u, doc);
  const winH = Math.round(doc.h * S) + 8;
  const top = 4 + (doc.h * S - doc.h * sc) / 2; // the narrower establishing view sits centred in the fixed window
  return (
    <div style={{position: 'absolute', left: FX, top: ftop + (1 - k) * 22, width: FW, opacity: k, boxShadow: '0 26px 60px rgba(0,0,0,0.6)'}}>
      <div style={{height: HEAD, background: '#D9D5C6', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#2A2925', whiteSpace: 'nowrap'}}>
        <div style={{width: 10, height: 10, background: AMBER, marginRight: 12}} />
        {head}
      </div>
      <div style={{position: 'relative', width: WINDOW_W, height: winH, overflow: 'hidden', background: '#FFFFFF'}}>
        <Img src={staticFile(doc.src)} style={{position: 'absolute', left: -off * sc, top, width: doc.w * sc, height: doc.h * sc}} />
        {doc.marks.map((m, i) => {
          const d = prog(u, m.at, m.at + m.dur, ARRIVE);
          return d > 0 ? <div key={i} style={{position: 'absolute', left: (m.x0 - off) * sc, top: top + m.y * sc, width: (m.x1 - m.x0) * sc * d, height: 5, background: AMBER}} /> : null;
        })}
      </div>
    </div>
  );
};

type SceneProps = {t: number; from: number; dur: number; doc: DocSpec; kicker: string; line: React.ReactNode; head: string; ftop?: number};
/** One filing scene: kicker, the Malay line, the paper frame. Gone (opacity 0) at from + dur. */
const Scene: React.FC<SceneProps> = ({t, from, dur, doc, kicker, line, head, ftop = FTOP}) => {
  const u = t - from;
  if (u < 0 || u > dur) return null;
  const k = life(u, 0, dur, 0.4, 0.25);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>{kicker}</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 900, ...said, ...rise(life(u, 0.1, dur, 0.3, 0.25))}}>{line}</div>
      <Paper u={u} doc={doc} k={k} head={head} ftop={ftop} />
    </div>
  );
};

const HEAD_TXT = 'BURSA MALAYSIA, CITAGLOBAL BERHAD (7245), GA1-16112026-00064';
const hero = (s: string) => <span style={{color: AMBER, whiteSpace: 'nowrap'}}>{s}</span>;

export const FilingA: React.FC<{t: number}> = ({t}) => (
  <Scene t={t} from={A} dur={A_S} doc={DOC_A} kicker="PENGUMUMAN BURSA, 16 NOV" head={HEAD_TXT} line={<>Syarat kelulusan: cari bekalan elektrik {hero('off-grid,')} sehingga 1,300 MW.</>} />
);
export const FilingB: React.FC<{t: number}> = ({t}) => (
  <Scene t={t} from={B2} dur={B2_S} doc={DOC_B} ftop={664} kicker="PENGUMUMAN BURSA, 16 NOV" head={HEAD_TXT} line={<>MoU ini {hero('tak wajibkan')} sesiapa bina janakuasa atau jual elektrik. Tarif dan pelaburan belum dipersetujui.</>} />
);

// The chip: the "1,300 MW" words (PNG x 682 to 839, y 147 to 178) leave the page and land at the start of the bottom bar.
export const BAR_X = 112;
export const BAR2_Y = 652;
export const BAR_H = 64;
const CHIP_W = 190;
const CHIP_H = 60;
const CHIP_END = {x: BAR_X + CHIP_W / 2, y: BAR2_Y + BAR_H / 2};
export const Chip: React.FC<{t: number}> = ({t}) => {
  if (t < CHIP_FROM || t > CHIP_TO + 0.9) return null;
  const off = offsetAt(A_S, DOC_A);
  const start = {x: FX + ((682 + 839) / 2 - off) * S, y: WTOP + 4 + ((147 + 178) / 2) * S};
  const m = prog(t, CHIP_FROM + 0.25, CHIP_TO, CAMERA);
  const lift = prog(t, CHIP_FROM, CHIP_FROM + 0.25, ARRIVE);
  const x = start.x + (CHIP_END.x - start.x) * m;
  const y = start.y + (CHIP_END.y - start.y) * m - 46 * Math.sin(Math.PI * m) * lift;
  const gone = prog(t, CHIP_TO + 0.4, CHIP_TO + 0.7, LEAVE); // the bar's own cap takes over
  const w = 160 + (CHIP_W - 160) * m;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - CHIP_H / 2, width: w, height: CHIP_H, background: AMBER, color: C.bg, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 0, whiteSpace: 'nowrap', opacity: lift * (1 - gone), transform: `scale(${1 + 0.12 * lift * (1 - m)})`, boxShadow: `0 ${10 + 14 * lift}px 28px rgba(0,0,0,0.55)`}}>
      1,300 MW
    </div>
  );
};
