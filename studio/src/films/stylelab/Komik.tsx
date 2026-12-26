// Demo 4: comic page, the camera travels panel to panel. Story: four Malaysian sailors rescued, 24 Dis 2026.
// Facts: worktree hungry-joliot research/pelayar_facts.md. All rescue details come from the Chinese side (said on screen).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, hot, useT} from './Frame';

const PAPER = '#EFEBDF';
const INK = '#0B0B0A';
const B = 5.0;
const CC = 10.0;
const D = 14.0;
const PAGE = 16.2; // the whole page shows
const OUT = 18.6;
export const KOMIK_DUR = OUT + OUTRO_S;

const PW = 2000;
const PH = 3040;
type Panel = {src: string; x: number; y: number; w: number; h: number; slant: [number, number]; at: number; from: [number, number, number]; to: [number, number, number]};
/** slant = how far the top left and bottom right corners cut in, px; from/to = picture scale, x %, y %. */
const PANELS: Panel[] = [
  {src: 'yacht2', x: 40, y: 40, w: 1920, h: 760, slant: [0, 60], at: 0, from: [1.05, 0, 0], to: [1.16, -3, -2]},
  {src: 'panel', x: 40, y: 840, w: 640, h: 640, slant: [0, 60], at: 2.5, from: [1.25, 2, 2], to: [1.08, 0, 0]},
  {src: 'radio', x: 650, y: 840, w: 680, h: 640, slant: [60, 60], at: B, from: [1.06, 0, 0], to: [1.18, -3, 0]},
  {src: 'ship', x: 1300, y: 840, w: 660, h: 1320, slant: [60, 0], at: B + 2.4, from: [1.0, 0, 0], to: [1.22, 0, 3]},
  {src: 'meet', x: 40, y: 1520, w: 1230, h: 640, slant: [0, 0], at: CC, from: [1.16, 3, 0], to: [1.04, -1, 0]},
  {src: 'crew', x: 40, y: 2200, w: 1920, h: 800, slant: [0, 0], at: D, from: [1.14, 0, -2], to: [1.04, 0, 0]},
];

/** Camera stops: centre and width of the page part in view. */
const STOPS: {t: number; x: number; y: number; w: number}[] = [
  {t: 0, x: 1290, y: 420, w: 860},
  {t: 1.9, x: 1180, y: 420, w: 800},
  {t: 2.6, x: 360, y: 1160, w: 740},
  {t: B - 0.35, x: 370, y: 1160, w: 700},
  {t: B + 0.3, x: 985, y: 1160, w: 760},
  {t: B + 2.1, x: 985, y: 1160, w: 730},
  {t: B + 2.8, x: 1640, y: 1300, w: 900},
  {t: CC - 0.35, x: 1640, y: 1240, w: 840},
  {t: CC + 0.4, x: 655, y: 1840, w: 1330},
  {t: D - 0.4, x: 655, y: 1840, w: 1270},
  {t: D + 0.4, x: 840, y: 2600, w: 1180},
  {t: PAGE - 0.4, x: 1130, y: 2600, w: 1180},
  {t: PAGE + 0.6, x: 1000, y: 1520, w: 3240},
  {t: OUT + 0.5, x: 1000, y: 1520, w: 3180},
];
const cam = (t: number) => {
  const i = Math.max(0, STOPS.findIndex((s, n) => n === STOPS.length - 1 || t < STOPS[n + 1].t));
  const [a, b] = [STOPS[i], STOPS[Math.min(i + 1, STOPS.length - 1)]];
  const k = prog(t, a.t, b.t, CAMERA);
  return {x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w + (b.w - a.w) * k};
};
const STAGE_Y = 955; // middle of the stage under the headline

const Caption: React.FC<{x: number; y: number; size: number; k: number; amber?: boolean; rot?: number; children: React.ReactNode}> = ({x, y, size, k, amber, rot = -1.5, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, padding: `${size * 0.32}px ${size * 0.5}px`, background: amber ? AMBER : PAPER, color: INK, border: `${size * 0.09}px solid ${INK}`, boxShadow: `${size * 0.14}px ${size * 0.14}px 0 ${INK}`, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.02, whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${0.7 + 0.3 * k})`, transformOrigin: '0 100%', opacity: Math.min(1, k * 2)}}>{children}</div>
  ) : null;

const HEADS: Head[] = [
  {at: 0, end: B, lines: ['Empat pelayar Malaysia', hot('diselamatkan di laut.')]},
  {at: B, end: CC, lines: ['Laporan APMM diterima', hot('pada 9.17 pagi.')]},
  {at: CC, end: D, lines: ['Kapal peronda China tiba', hot('lapan jam kemudian.')]},
  {at: D, end: OUT, lines: ['Keempat-empat pelayar', hot('dalam keadaan sihat.')]},
];
const SOURCES: Source[] = [
  {at: 0.6, end: CC, label: 'KOMIK ILUSTRASI. SUMBER', text: 'PENGAWAL PANTAI CHINA, MELALUI XINHUA DAN THE STAR'},
  {at: CC, end: D, label: 'KOMIK ILUSTRASI. SUMBER', text: 'THE STAR, MALAY MAIL. TEMPOH DIKIRA PAKSI'},
  {at: D, end: OUT, label: 'KOMIK ILUSTRASI. SUMBER', text: 'SEMUA BUTIRAN DARIPADA PENGAWAL PANTAI CHINA'},
];
const CUES: Cue[] = [
  {at: 0.5, sfx: 'g_cut_photo', vol: 0.35},
  {at: 2.1, sfx: 'g_cut_proj', vol: 0.3},
  {at: 3.0, sfx: 'g_cut_static', vol: 0.3},
  {at: B, sfx: 'g_pin_squelch', vol: 0.35},
  {at: B + 0.9, sfx: 'g_tick_dial', vol: 0.35},
  {at: B + 2.4, sfx: 'g_hit_horn', vol: 0.28},
  {at: CC, sfx: 'g_cut_proj', vol: 0.3},
  {at: CC + 1.1, sfx: 'g_tick_dial', vol: 0.35},
  {at: D, sfx: 'g_cut_photo', vol: 0.35},
  {at: PAGE - 0.3, sfx: 'g_cut_folder', vol: 0.4},
];

export const Komik: React.FC = () => {
  const t = useT();
  const c = cam(t);
  const z = 1080 / c.w;
  const pop = (a: number) => prog(t, a, a + 0.32, STAMP);
  return (
    <LabFrame dur={KOMIK_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <AbsoluteFill style={{background: '#0A0A0A'}}>
        <div style={{position: 'absolute', left: 540 - c.x * z, top: STAGE_Y - c.y * z, width: PW, height: PH, transform: `scale(${z})`, transformOrigin: '0 0', background: PAPER}}>
          {PANELS.map((p) => {
            const on = p.at === 0 ? 1 : prog(t, p.at - 0.35, p.at + 0.15, ARRIVE);
            const life = prog(t, p.at - 0.3, p.at + 5);
            const [s, px, py] = p.from.map((v, i) => v + (p.to[i] - v) * life);
            const [a, d] = p.slant;
            const flash = p.at === 0 ? 0 : 1 - prog(t, p.at, p.at + 0.25);
            const clip = `polygon(${a}px 0, 100% 0, ${p.w - d}px 100%, 0 100%)`;
            return (
              <div key={p.src} style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, clipPath: clip, background: INK, opacity: 0.12 + 0.88 * on}}>
                <div style={{position: 'absolute', inset: 9, clipPath: `polygon(${a}px 0, 100% 0, ${p.w - 18 - d}px 100%, 0 100%)`, overflow: 'hidden', background: '#CFCABB'}}>
                  <Img src={staticFile(`stylelab/k_${p.src}.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.src === 'crew' ? '50% 22%' : '50% 50%', transform: `scale(${s}) translate(${px}%, ${py}%)`, opacity: on}} />
                  <div style={{position: 'absolute', inset: 0, background: AMBER, opacity: 0.8 * flash * on}} />
                </div>
              </div>
            );
          })}
          <Caption x={840} y={96} size={46} k={pop(0.7)} amber>Khamis, 24 Dis</Caption>
          <Caption x={78} y={1330} size={40} k={pop(3.1)}>Sistem elektrik kapal rosak.</Caption>
          <Caption x={720} y={880} size={64} k={pop(B + 0.8)} amber>9.17 pagi</Caption>
          <Caption x={1330} y={1520} size={44} k={pop(B + 3.0)} rot={1.5}>Kapal peronda Wanshan<br />menuju ke lokasi.</Caption>
          <Caption x={80} y={1556} size={74} k={pop(CC + 1.0)} amber>5.17 petang</Caption>
          <Caption x={84} y={2060} size={44} k={pop(CC + 1.9)}>Lebih 200 km dari Beting Scarborough.</Caption>
          <Caption x={610} y={2880} size={48} k={pop(D + 0.6)} amber>Mereka dipindahkan ke kapal itu.</Caption>
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 430, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, #050505 30%)'}} />
    </LabFrame>
  );
};
