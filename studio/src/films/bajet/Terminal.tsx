import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Brackets, GLASS, clamp, ease, pop} from '../../components/lab/hud';

type TLine = {at: number; text: string; kind: 'cmd' | 'out' | 'ok'; typeS?: number; y: number};
export const TYPE_AT = [0.35, 3.45];
export const SCAN = {from: 1.75, to: 3.3};
export const FOUND_AT = 4.2;
export const MARK_AT = 4.5;
export const TOTAL_AT = {from: 5.1, lock: 6.1};
const LINES: TLine[] = [
  {at: TYPE_AT[0], text: '$ buka Anggaran_Perbelanjaan_Persekutuan_2027.pdf', kind: 'cmd', typeS: 0.95, y: 72},
  {at: 1.4, text: '  586 halaman · Kertas Perintah 22 Tahun 2026', kind: 'out', y: 116},
  {at: TYPE_AT[1], text: '$ cari "JUMLAH BESAR"', kind: 'cmd', typeS: 0.6, y: 220},
  {at: FOUND_AT, text: '  ✓ ditemui · hlm 33 · Ringkasan Keseluruhan', kind: 'ok', y: 264},
];
const WIN = {x: 72, y: 352, w: W - 144, h: 980} as const;
// not p1: the Anggaran cover carries the Jata Negara
const PAGES = [12, 34, 35, 42, 188, 44].map((p) => `shared/assets/mof_anggaran2027_p${p}.png`);
// p44 (3x render): the "Ringkasan Keseluruhan" block and the JUMLAH BESAR cell (research: docboxes)
const CROP = {src: 'shared/assets/mof_anggaran2027_p44.png', x: 160, y: 1740, w: 1520, h: 470};
const HIT = {x: 1458, y: 2153, w: 192, h: 21};
const CROP_W = WIN.w - 48;
const CS = CROP_W / CROP.w;

const typed = (l: TLine, t: number) => (l.typeS ? l.text.slice(0, Math.floor(l.text.length * interpolate(t, [l.at, l.at + l.typeS], [0, 1], clamp))) : l.text);

/** L01 cold open: a terminal opens the official PDF, scans all 586 pages, finds JUMLAH BESAR, locks RM461.84 bilion. */
export const Terminal: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const win = ease(t, 0, 0.45);
  const scanP = interpolate(t, [SCAN.from, SCAN.to], [0, 1], clamp);
  const scanOn = t >= SCAN.from - 0.1 && t < SCAN.to + 0.25;
  const scanFade = 1 - interpolate(t, [SCAN.to, SCAN.to + 0.25], [0, 1], clamp);
  const page = Math.max(1, Math.round(scanP * 586));
  const crop = ease(t, FOUND_AT, FOUND_AT + 0.4);
  const mark = interpolate(t, [MARK_AT, MARK_AT + 0.35], [0, 1], clamp);
  const count = interpolate(t, [TOTAL_AT.from, TOTAL_AT.lock], [0, 461.84], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const lock = pop(t, TOTAL_AT.lock, TOTAL_AT.lock + 0.3);
  const last = [...LINES].reverse().find((l) => t >= l.at);
  const caretOn = Math.floor(t * 3) % 2 === 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, ...GLASS, opacity: win, transform: `translateY(${(1 - win) * 60}px) scale(${0.96 + 0.04 * win})`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 46, borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
          {[0, 1, 2].map((i) => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: i === 0 ? ACCENT : C.dim}} />)}
          <div style={{marginLeft: 12, fontFamily: MONO, fontSize: 17, color: C.mid, letterSpacing: 1}}>paksi@makmal: ~/belanjawan-2027</div>
        </div>
        {LINES.map((l) => {
          if (t < l.at) return null;
          const txt = typed(l, t);
          return (
            <div key={l.y} style={{position: 'absolute', left: 24, top: l.y, fontFamily: MONO, fontSize: 25, whiteSpace: 'pre', color: l.kind === 'cmd' ? C.ink : l.kind === 'ok' ? ACCENT : C.mid}}>
              {txt}
              {l === last && caretOn ? <span style={{display: 'inline-block', width: 13, height: 26, marginLeft: 2, background: ACCENT, verticalAlign: 'middle'}} /> : null}
            </div>
          );
        })}
        {scanOn ? (
          <div style={{position: 'absolute', left: 24, right: 24, top: 170, opacity: scanFade}}>
            <div style={{fontFamily: MONO, fontSize: 25, color: C.mid, whiteSpace: 'pre'}}>{`  mengimbas  ${String(page).padStart(3, '0')}/586`}</div>
            <div style={{position: 'absolute', left: 340, right: 0, top: 12, height: 6, background: C.line}}>
              <div style={{width: `${scanP * 100}%`, height: '100%', background: ACCENT, boxShadow: '0 0 12px rgba(255,176,0,0.8)'}} />
            </div>
            <div style={{position: 'absolute', left: (WIN.w - 48) / 2 - 150, top: 70, width: 300, height: 424, perspective: 1200}}>
              {PAGES.map((src, i) => {
                const idx = Math.floor(scanP * 40) % PAGES.length;
                const d = (i - idx + PAGES.length) % PAGES.length;
                if (d > 3) return null;
                return (
                  <Img key={src} src={staticFile(src)} style={{position: 'absolute', inset: 0, width: 300, height: 424, objectFit: 'cover', transform: `translate(${d * 22}px, ${-d * 14}px) rotateY(${-12 - d * 4}deg)`, opacity: 1 - d * 0.25, zIndex: 10 - d, boxShadow: '0 20px 50px rgba(0,0,0,0.7)', filter: d ? 'brightness(0.6)' : 'none'}} />
                );
              })}
              <div style={{position: 'absolute', left: -20, right: -20, top: ((scanP * 9) % 1) * 424, height: 4, background: ACCENT, boxShadow: '0 0 22px 6px rgba(255,176,0,0.6)', zIndex: 20}} />
            </div>
          </div>
        ) : null}
        {crop > 0 ? (
          <div style={{position: 'absolute', left: 24, top: 318, width: CROP_W, height: CROP.h * CS, overflow: 'hidden', background: '#fff', opacity: crop, transform: `translateY(${(1 - crop) * 30}px)`}}>
            <Img src={staticFile(CROP.src)} style={{position: 'absolute', left: -CROP.x * CS, top: -CROP.y * CS, width: 1786 * CS}} />
            <div style={{position: 'absolute', left: (HIT.x - CROP.x - 10) * CS, top: (HIT.y - CROP.y - 8) * CS, width: (HIT.w + 20) * CS * mark, height: (HIT.h + 16) * CS, background: ACCENT, mixBlendMode: 'multiply'}} />
            {mark > 0 ? <Brackets x={(HIT.x - CROP.x - 22) * CS} y={(HIT.y - CROP.y - 18) * CS} w={(HIT.w + 44) * CS} h={(HIT.h + 36) * CS} size={14} o={mark} /> : null}
          </div>
        ) : null}
        {t >= TOTAL_AT.from ? (
          <div style={{position: 'absolute', left: 24, top: 318 + CROP.h * CS + 44}}>
            <div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 1.5, color: C.mid, textTransform: 'uppercase'}}>Jumlah anggaran perbelanjaan persekutuan 2027</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 1.05, letterSpacing: -4, color: ACCENT, transform: `scale(${1 + 0.1 * (lock > 0 ? 1 - lock : 0)})`, transformOrigin: '0 50%', textShadow: lock > 0 ? '0 0 50px rgba(255,176,0,0.45)' : 'none'}}>
              RM{count.toFixed(2)} bilion
            </div>
            <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', marginTop: 6, opacity: lock}}>2026: RM421.20 bilion (anggaran asal) · +9.6%</div>
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: WIN.x, top: WIN.y + WIN.h + 10, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: crop}}>Dokumen: Anggaran Perbelanjaan Persekutuan 2027, MOF · hlm 33</div>
    </AbsoluteFill>
  );
};
