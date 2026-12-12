import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {Stamp} from '../radar/fxBold';
import {AMBER, GREY, Src, big, card, rise, useT} from '../waze/VizA';
import {Crop, MONO_LABEL, Tag, WW, X} from './VizCip';

// Lines C07 to C15: MITI's statement (real PDF crop), MITI's denial, Anwar, RM385.7 bilion, the blank disclosure form, the closing choice.

/** C15: the premise under the closing question (user's pick, 14 Nov): the check is running, no result announced yet. */
const PREMISE: {tag: string; text: string; amber?: boolean}[] = [
  {tag: '13 NOV', text: 'MITI: semakan dengan Kastam sedang berjalan'},
  {tag: 'HASIL', text: 'Belum diumumkan', amber: true},
];

const Scrim: React.FC = () => <div style={{position: 'absolute', left: 0, top: 620, width: W, height: 880, background: 'rgba(5,5,5,0.8)'}} />;

// ---------- C07: MITI's statement: the page, then a push in to the one phrase (text ends near 39 px, readable on a phone) ----------
const DOC_W = 2382; // source page, 4x render
const WIN_H = 360;
type DocCam = {s: number; fx: number; fy: number}; // scale, and the source pixel held at the window centre
const DOC_WIDE: DocCam = {s: 0.451, fx: 1190, fy: 950};
const DOC_CLOSE: DocCam = {s: 0.95, fx: 904, fy: 940};
const DOC_PUSH = {from: 2.0, to: 3.6};
const DMARKS = [
  {x: 1150, y: 636, w: 508, h: 31, at: 1.2, amber: false}, // "Strategic Trade Permit" in the headline
  {x: 568, y: 910, w: 672, h: 41, at: 3.7, amber: true}, // "all exports, tranships and transits"
];
export const Doc: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  const z = prog(t, DOC_PUSH.from, DOC_PUSH.to, CAMERA);
  const s = DOC_WIDE.s + (DOC_CLOSE.s - DOC_WIDE.s) * z;
  const fx = DOC_WIDE.fx + (DOC_CLOSE.fx - DOC_WIDE.fx) * z;
  const fy = DOC_WIDE.fy + (DOC_CLOSE.fy - DOC_WIDE.fy) * z;
  const ox = WW / 2 - fx * s;
  const oy = WIN_H / 2 - fy * s;
  return (
    <>
      <Scrim />
      <div style={{position: 'absolute', left: X, top: 690, width: WW, height: WIN_H, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px rgba(0,0,0,0.7)', ...rise(k)}}>
        <Img src={staticFile('cipfokus/miti_2025-07-14.png')} style={{position: 'absolute', left: ox, top: oy, width: DOC_W * s}} />
        {DMARKS.map((m, i) => {
          const sw = prog(t, m.at, m.at + 0.6, CAMERA);
          const box = {left: ox + (m.x - 8) * s, top: oy + (m.y - 6) * s, height: (m.h + 12) * s};
          return m.amber ? (
            <div key={i} style={{position: 'absolute', ...box, width: (m.w + 16) * s * sw, background: AMBER, mixBlendMode: 'multiply'}} />
          ) : (
            <div key={i} style={{position: 'absolute', ...box, width: (m.w + 16) * s, border: `3px solid ${C.bg}`, opacity: sw * (1 - z)}} />
          );
        })}
      </div>
      <div style={{position: 'absolute', left: X, top: 690 + WIN_H + 14, ...MONO_LABEL, color: GREY, opacity: k}}>KENYATAAN MEDIA MITI, 14 JULAI 2025 (MITI.GOV.MY)</div>
      <div style={{position: 'absolute', left: X, top: 690 + WIN_H + 90, width: WW, boxSizing: 'border-box', border: `3px dashed ${AMBER}`, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...rise(prog(t, 5.2, 5.6, ARRIVE))}}>
        <div style={{...big(52, AMBER), letterSpacing: -1.2}}>IMPORT TIDAK DISEBUT</div>
        <Tag text="NOTA PAKSI" />
      </div>
    </>
  );
};

// ---------- C10: the denial ----------
export const Never: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  return (
    <>
      <Scrim />
      <div style={{position: 'absolute', left: X, top: 700, width: WW, ...card, borderColor: C.ink, padding: '34px 36px', ...rise(k)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.08, letterSpacing: -2, color: C.ink}}>“Sebarang gambaran sebaliknya adalah tidak tepat.”</div>
        <div style={{height: 6, width: 120 * prog(t, 0.8, 1.6, CAMERA), background: AMBER, marginTop: 28}} />
        <div style={{...MONO_LABEL, color: AMBER, marginTop: 22, fontWeight: 700}}>Any suggestion otherwise is inaccurate.</div>
      </div>
      <Src text="MITI, MELALUI MALAY MAIL, 13 NOV" y={1176} k={prog(t, 1.4, 1.8)} />
    </>
  );
};

// ---------- C12: the Prime Minister ----------
export const Pm: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  const k2 = prog(t, 1.0, 1.5, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 680, ...rise(k)}}>
        <Crop src="shared/assets/anwar_2025-10_asean_ccby.jpg" iw={532} s={0.85} ox={40} oy={0} w={360} h={470} style={{border: `2px solid ${C.dim}`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(5,5,5,0.92)', borderTop: `4px solid ${AMBER}`, padding: '10px 14px', ...MONO_LABEL}}>ANWAR IBRAHIM, PERDANA MENTERI</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1176, ...MONO_LABEL, color: GREY, fontWeight: 700, opacity: prog(t, 0.6, 1.0)}}>FOTO: SEKRETARIAT KABINET RI (CC BY 4.0)</div>
      <div style={{position: 'absolute', left: 462, top: 680, width: RXW - 462, boxSizing: 'border-box', ...card, borderLeft: `8px solid ${AMBER}`, padding: '26px 26px', ...rise(k2)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -1.2, color: C.ink}}>“There has not been any indication of that (so far).”</div>
        <div style={{...MONO_LABEL, color: AMBER, marginTop: 22, lineHeight: 1.35}}>BRICKFIELDS, JUMAAT 13 NOV (THE STAR)</div>
      </div>
    </>
  );
};
const RXW = 920;

// ---------- C13: the stake ----------
export const Stake: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 700, width: W, height: 640, background: 'rgba(5,5,5,0.55)'}} />
      <div style={{position: 'absolute', left: X, top: 790, width: WW, opacity: prog(t, 0, 0.3)}}>
        <div style={{...big(104, AMBER), letterSpacing: -4, whiteSpace: 'nowrap'}}>RM385.7 BILION</div>
        <div style={{height: 10, width: WW * prog(t, 0.3, 1.8, CAMERA), background: AMBER, marginTop: 16}} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.2, color: C.ink, marginTop: 28, letterSpacing: -0.8}}>pelaburan berkaitan pusat data diluluskan sejak 2021</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1190, ...MONO_LABEL, color: GREY, opacity: prog(t, 2.0, 2.4)}}>ANGKA MITI, DILAPORKAN THE EDGE, 13 NOV</div>
    </>
  );
};

// ---------- C14: the blank disclosure form ----------
const FIELDS = ['PEMILIK', 'LOKASI', 'PENGGUNAAN ELEKTRIK', 'JUMLAH CIP DIIMPORT'];
const FIELD_AT = [0.3, 1.2, 1.9, 2.6]; // the first field is in from the start, so the form is never blank
const PAPER = '#EDEBE4';
const INKD = '#111';
export const Law: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  const blink = Math.floor(t * 2.4) % 2 === 0;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, width: WW, height: 560, background: PAPER, boxShadow: '0 24px 60px rgba(0,0,0,0.7)', ...rise(k)}}>
        <div style={{height: 76, background: INKD, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px'}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: C.ink}}>PENDEDAHAN PUSAT DATA</div>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: AMBER, border: `2px solid ${AMBER}`, padding: '2px 10px'}}>ILUSTRASI</div>
        </div>
        {FIELDS.map((f, i) => {
          const u = t - FIELD_AT[i];
          const n = Math.max(0, Math.min(f.length, Math.floor(u * 40)));
          const last = i === FIELDS.length - 1;
          return (
            <div key={f} style={{position: 'absolute', left: 24, right: 24, top: 100 + i * 112, opacity: u >= 0 ? 1 : 0}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: INKD, height: 28}}>{f.slice(0, n)}</div>
              <div style={{marginTop: 8, height: 60, boxSizing: 'border-box', border: `${last ? 4 : 2}px solid ${last ? AMBER : '#8C8A84'}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 14px'}}>
                <div style={{width: 3, height: 34, background: INKD, opacity: blink ? 1 : 0}} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: X, top: 1236, ...MONO_LABEL, opacity: prog(t, 4.0, 4.4)}}>UNDANG-UNDANG INI MASIH DIGUBAL</div>
      <Src text="JOHARI ABDUL GHANI, GOBIND SINGH DEO, 12 NOV" y={1280} k={prog(t, 4.2, 4.6)} />
    </>
  );
};

// ---------- C15: the closing choice ----------
export const Choice: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      {PREMISE.map((r, i) => {
        const a = 2.0 + i * 0.9;
        const k = prog(t, a, a + 0.45, ARRIVE);
        return (
          <div key={r.tag} style={{position: 'absolute', left: X, top: 1100 + i * 96, width: WW, height: 80, boxSizing: 'border-box', border: `3px solid ${r.amber ? AMBER : C.ink}`, background: 'rgba(5,5,5,0.9)', display: 'flex', alignItems: 'center', ...rise(k)}}>
            <div style={{alignSelf: 'stretch', display: 'flex', alignItems: 'center', padding: '0 18px', background: r.amber ? AMBER : C.ink, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, whiteSpace: 'nowrap'}}>{r.tag}</div>
            <div style={{...big(31, r.amber ? AMBER : C.ink), letterSpacing: -0.5, padding: '0 18px', whiteSpace: 'nowrap'}}>{r.text}</div>
          </div>
        );
      })}
    </>
  );
};
