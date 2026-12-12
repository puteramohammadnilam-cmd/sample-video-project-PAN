import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Brackets, GLASS, clamp, ease, pop, smooth} from '../../components/lab/hud';

type Cam = {t: number; cx: number; cy: number; s: number}; // camera centre (image px) and scale, reached at line time t
type Box = {x: number; y: number; w: number; h: number; label: string}; // image px
type Face = {src: string; year: string; credit: string; keys: Cam[]; boxes: Box[]; scan: number; lock: number};

const VIEW = {x: 72, y: 752, w: W - 144, h: 340} as const;
export const FLIP_AT = 2.8;
const FLIP_S = 0.5;
const SCAN_S = 1.0;
const BOX_STEP = 0.12;

// Cell boxes from pypdfium2 text search on the renders (research/sara_facts.md): the "<RM2,500 · 1–2 anak" row.
const Y2026: Face = {
  src: 'shared/assets/mof_touchpoint2026_p131.png',
  year: '2026',
  credit: 'Dokumen: Ucapan Belanjawan 2026, MOF · hlm 131',
  keys: [{t: 0, cx: 740, cy: 470, s: 0.78}, {t: 1.6, cx: 790, cy: 507, s: 1.25}],
  boxes: [{x: 570, y: 492, w: 116, h: 28, label: 'STR'}, {x: 719, y: 492, w: 116, h: 28, label: 'SARA'}, {x: 889, y: 492, w: 119, h: 28, label: 'JUMLAH'}],
  scan: 0.6,
  lock: 1.7,
};
const Y2027: Face = {
  src: 'shared/assets/mof_touchpoint2027_p2.png',
  year: '2027',
  credit: 'Dokumen: Touchpoint Belanjawan 2027, MOF · hlm 2',
  keys: [{t: 3.1, cx: 900, cy: 1080, s: 0.6}, {t: 4.3, cx: 900, cy: 1152, s: 1.3}],
  boxes: [{x: 776, y: 1137, w: 61, h: 30, label: 'STR'}, {x: 896, y: 1137, w: 72, h: 30, label: 'SARA'}, {x: 1036, y: 1137, w: 73, h: 30, label: 'JUMLAH'}],
  scan: 3.4,
  lock: 4.4,
};
export const SCAN_AT = [Y2026.scan, Y2027.scan];
export const LOCK_AT = [Y2026.lock, Y2027.lock];

const camAt = (keys: Cam[], t: number) => {
  const seg = keys.findIndex((k, i) => i === keys.length - 1 || t < keys[i + 1].t);
  const k0 = keys[seg];
  const k1 = keys[Math.min(seg + 1, keys.length - 1)];
  const u = k1 === k0 ? 0 : smooth(t, k1.t - 0.9, k1.t);
  const mix = (a: number, b: number) => a + (b - a) * u;
  return {cx: mix(k0.cx, k1.cx), cy: mix(k0.cy, k1.cy), s: mix(k0.s, k1.s)};
};

/** One side of the floating document: camera move, laser scan, detection boxes locking onto the cells. */
const DocFace: React.FC<{f: Face; t: number; back?: boolean}> = ({f, t, back}) => {
  const {cx, cy, s} = camAt(f.keys, t);
  const scanP = interpolate(t, [f.scan, f.scan + SCAN_S], [0, 1], clamp);
  const scanning = t >= f.scan && t <= f.scan + SCAN_S + 0.05;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#fff', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : undefined, boxShadow: '0 30px 90px rgba(0,0,0,0.75)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${VIEW.w / 2 - cx * s}px, ${VIEW.h / 2 - cy * s}px) scale(${s})`}}>
        <Img src={staticFile(f.src)} style={{display: 'block'}} />
      </div>
      {scanning ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: scanP * VIEW.h, background: 'linear-gradient(to bottom, transparent 55%, rgba(255,176,0,0.25))'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: scanP * VIEW.h - 2, height: 4, background: ACCENT, boxShadow: '0 0 26px 8px rgba(255,176,0,0.65)'}} />
        </>
      ) : null}
      {f.boxes.map((b, i) => {
        const lk = pop(t, f.lock + i * BOX_STEP, f.lock + i * BOX_STEP + 0.25);
        if (lk <= 0) return null;
        const pad = 8;
        return (
          <div key={b.label} style={{position: 'absolute', left: VIEW.w / 2 + (b.x - pad - cx) * s, top: VIEW.h / 2 + (b.y - pad - cy) * s, width: (b.w + 2 * pad) * s, height: (b.h + 2 * pad) * s, transform: `scale(${1.5 - 0.5 * lk})`, opacity: Math.min(1, lk * 1.5)}}>
            <div style={{position: 'absolute', inset: 0, background: 'rgba(255,176,0,0.18)', border: `2px solid ${ACCENT}`}} />
            <div style={{position: 'absolute', left: -2, bottom: '100%', marginBottom: 4, background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 17, padding: '2px 8px', whiteSpace: 'nowrap'}}>{b.label}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 14, top: 14, background: C.bg, color: ACCENT, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, padding: '4px 12px'}}>BELANJAWAN {f.year}</div>
    </div>
  );
};

// ---------- split-flap board ----------
const TILE = {w: 48, h: 64};
const FLAPS = 6;
const FLAP_S = 0.055;
const DIGITS = '0123456789';
const flapEnd = (at: number, n: number) => at + (n - 1) * 0.05 + FLAPS * FLAP_S;

/** Changed characters spin through digits like an airport board, then land on the new value. */
const Flap: React.FC<{from: string; to: string; t: number; at: number; color?: string}> = ({from, to, t, at, color = C.ink}) => (
  <div style={{display: 'flex', gap: 5}}>
    {to.split('').map((ch, i) => {
      const fc = from[i] ?? ' ';
      const start = at + i * 0.05;
      const step = (t - start) / FLAP_S;
      const flipping = fc !== ch && step >= 0 && step < FLAPS;
      const shown = fc === ch || step < 0 ? fc : step >= FLAPS ? ch : DIGITS[(Math.max(0, DIGITS.indexOf(fc)) + Math.floor(step) + 1) % 10];
      const squash = flipping ? 1 - 0.55 * Math.sin((step % 1) * Math.PI) : 1;
      return (
        <div key={i} style={{position: 'relative', width: TILE.w, height: TILE.h, background: 'linear-gradient(#1d1c19, #0e0e0d)', border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 46, color: step >= FLAPS && fc !== ch ? color : C.ink, transform: `scaleY(${squash})`}}>{shown === ' ' ? '' : shown}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: TILE.h / 2, height: 1, background: '#000'}} />
        </div>
      );
    })}
  </div>
);

export const BOARD_AT = {enter: 5.0, year: 5.3, sara: 5.7, str: 7.0} as const;
const ROWS = [
  {label: 'SARA', from: '1,200', to: '1,800', at: BOARD_AT.sara, delta: '▲ +RM600', up: true},
  {label: 'STR tunai', from: '1,200', to: '  600', at: BOARD_AT.str, delta: '▼ −RM600', up: false},
] as const;
const BOARD_Y = 1132;

/** L03: 2026 table scanned, flips to 2027, the same row scanned; values drop onto a split-flap board. */
export const ScanFlap: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const enter = ease(t, 0, 0.5);
  const flip = 180 * smooth(t, FLIP_AT, FLIP_AT + FLIP_S);
  const board = ease(t, BOARD_AT.enter, BOARD_AT.enter + 0.45);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: VIEW.x, top: VIEW.y, width: VIEW.w, height: VIEW.h, perspective: 2000}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', opacity: enter, transform: `translateY(${(1 - enter) * 140}px) rotateX(${4 + 12 * (1 - enter)}deg) rotateY(${-6 + flip}deg)`}}>
          <DocFace f={Y2026} t={t} />
          <DocFace f={Y2027} t={t} back />
        </div>
      </div>
      <div style={{position: 'absolute', left: VIEW.x, top: VIEW.y + VIEW.h + 12, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: enter}}>{flip > 90 ? Y2027.credit : Y2026.credit}</div>
      {board > 0 ? (
        <div style={{position: 'absolute', left: 72, top: BOARD_Y, width: W - 144, height: 236, ...GLASS, opacity: board, transform: `translateY(${(1 - board) * 60}px)`}}>
          <Brackets x={-6} y={-6} w={W - 144 + 12} h={248} size={26} />
          <div style={{position: 'absolute', left: 230, top: 14, display: 'flex', alignItems: 'center', gap: 14}}>
            <Flap from="2026" to="2027" t={t} at={BOARD_AT.year} color={ACCENT} />
            <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase'}}>RM setahun · 1–2 anak</div>
          </div>
          {ROWS.map((r, i) => {
            const d = pop(t, flapEnd(r.at, 5), flapEnd(r.at, 5) + 0.3);
            return (
              <div key={r.label} style={{position: 'absolute', left: 24, top: 92 + i * 72, display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{width: 190, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink, letterSpacing: -0.5}}>{r.label}</div>
                <Flap from={r.from} to={r.to} t={t} at={r.at} color={r.up ? ACCENT : C.ink} />
                {d > 0 ? <div style={{marginLeft: 8, transform: `scale(${d})`, transformOrigin: '0 50%', background: r.up ? ACCENT : 'transparent', color: r.up ? C.bg : C.ink, border: r.up ? 'none' : `3px solid ${C.ink}`, fontFamily: MONO, fontWeight: 500, fontSize: 24, padding: '6px 12px', whiteSpace: 'nowrap'}}>{r.delta}</div> : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
export const STR_DOWN_AT = flapEnd(BOARD_AT.str, 5);
export const SARA_UP_AT = flapEnd(BOARD_AT.sara, 5);
