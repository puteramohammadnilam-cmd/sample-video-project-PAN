// RADAR Menyorok Bawah Katil (14 Nov 2026), the two story scenes.
// 1. BedPhoto: the real frame from JIM Selangor's operation video (TikTok, 13 Nov), as printed by Kosmo on 14 Nov (left half of
//    Kosmo's lead collage; the right half, the surau group, is NOT used: JIM found no immigration offence there). The frame
//    opens as a slit at the bed's edge, then the camera pushes in on the legs under the bed.
// 2. Tally: JIM Selangor's own numbers, one cell per person detained. A flag cell = one detainee whose nationality the
//    statement gives (Ampang 8 Myanmar, 1 Indonesia, 1 India; Hulu Langat 1 Poland); a dashed cell = one of the 23 the
//    statement does not itemise (34 less 10 less 1, PAKSI's subtraction).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {emblem} from '../emblems';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const DARK = '#050505';
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const mix = (a: number, b: number, k: number): number => a + (b - a) * k;

// ---------- 1. the real frame ----------
const IMG = {w: 1076, h: 1348}; // public/radar/katil/bed.jpg (Kosmo's 538 x 674 half, upscaled 2x)
export const PHOTO_W = 790; // clear of TikTok's right rail
export const PHOTO_H = 536;
/** A point of the image (image px) seen at scale s, placed mid-window and clamped so the image always covers the window. */
type Focus = {x: number; y: number; s: number};
const place = (f: Focus) => ({
  tx: Math.min(0, Math.max(PHOTO_W - f.s * IMG.w, PHOTO_W / 2 - f.s * f.x)),
  ty: Math.min(0, Math.max(PHOTO_H - f.s * IMG.h, PHOTO_H / 2 - f.s * f.y)),
});
const WIDE: Focus = {x: IMG.w / 2, y: 470, s: PHOTO_W / IMG.w}; // bed frame and legs, the whole width
const LEGS: Focus = {x: 560, y: 590, s: 0.8}; // the jeans fill the window, the bed's edge still across the top
const SLIT_Y = 0.3; // the slit opens at the bed's lower edge (fraction of the window height)
export const PHOTO_AT = {open: 0.1, push: 0.75, bed: 0.65, legs: 0.95, where: 1.9};
// name tags in image px (they scale with the frame: 38 px shows at 28 to 30 px)
const TAG_PX = 38;
const BED_TAG = {x: 96, y: 286}; // on the bed's maroon side rail
const LEG_TAG = {x: 110, y: 590, lead: 120}; // in the shadow under the bed, its line running to the jeans
const OPEN_S = 0.55;
const PUSH_S = 2.6;

export const BedPhoto: React.FC<{top: number; s: number}> = ({top, s}) => {
  const open = prog(s, PHOTO_AT.open, PHOTO_AT.open + OPEN_S, CAMERA);
  const push = prog(s, PHOTO_AT.push, PHOTO_AT.push + PUSH_S, CAMERA);
  const a = place(WIDE);
  const b = place(LEGS);
  const scale = mix(WIDE.s, LEGS.s, push);
  const clipTop = (1 - open) * SLIT_Y * 100;
  const clipBottom = (1 - open) * (1 - SLIT_Y - 0.06) * 100;
  const tag = (at: number) => prog(s, at, at + 0.3, ARRIVE);
  return (
    <div style={{position: 'absolute', left: X0, top, width: PHOTO_W, height: PHOTO_H, overflow: 'hidden', background: DARK, clipPath: `inset(${clipTop}% 0 ${clipBottom}% 0)`}}>
      {/* the frame and its two name tags move as one sheet, so each tag stays on the thing it names during the push-in */}
      <div style={{position: 'absolute', left: 0, top: 0, width: IMG.w, height: IMG.h, transformOrigin: '0 0', transform: `translate(${mix(a.tx, b.tx, push)}px, ${mix(a.ty, b.ty, push)}px) scale(${scale})`}}>
        <Img src={staticFile('radar/katil/bed.jpg')} style={{position: 'absolute', left: 0, top: 0, width: IMG.w, height: IMG.h}} />
        <div style={{position: 'absolute', left: BED_TAG.x, top: BED_TAG.y, opacity: tag(PHOTO_AT.bed), ...mono(TAG_PX, DARK, 800), background: INK, padding: '4px 14px'}}>KATIL</div>
        <div style={{position: 'absolute', left: LEG_TAG.x, top: LEG_TAG.y, opacity: tag(PHOTO_AT.legs), display: 'flex', alignItems: 'center'}}>
          <div style={{...mono(TAG_PX, DARK, 800), background: AMBER, padding: '4px 14px'}}>KAKI DIA</div>
          <div style={{width: LEG_TAG.lead * tag(PHOTO_AT.legs), height: 5, background: AMBER}} />
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 3px ${INK}`}} />
      {/* no source says where the clip was filmed: said on the frame, so the map pins before it do not claim the bed */}
      <div style={{position: 'absolute', left: 22, bottom: 20, ...mono(22, INK), background: 'rgba(5,5,5,0.82)', padding: '4px 12px', opacity: tag(PHOTO_AT.where)}}>LOKASI TAK DINYATAKAN</div>
    </div>
  );
};

// ---------- 2. the tally, one cell per person ----------
const CELL_W = 74;
const CELL_H = 49;
const GAP = 8;
const SLIM_W = 28; // the 23 the statement does not itemise: 23 cells in one row
const SLIM_GAP = 6.5;
const flagOf = (place: string): string => {
  const f = emblem(place).flagFile;
  if (!f) throw new Error(`katil: no flag file for ${place}`);
  return `shared/assets/${f}`;
};
const Flag: React.FC<{place: string; k: number}> = ({place, k}) => (
  <Img src={staticFile(flagOf(place))} style={{width: CELL_W, height: CELL_H, objectFit: 'cover', outline: `2px solid ${INK}`, opacity: k, transform: `translateY(${(1 - k) * 12}px)`, flex: 'none'}} />
);
const Count: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => <div style={{...mono(28, INK, 800), opacity: k, marginLeft: 6}}>{children}</div>;
const row: React.CSSProperties = {position: 'absolute', left: X0, display: 'flex', alignItems: 'center', gap: GAP};
const placeTag: React.CSSProperties = {position: 'absolute', left: X0, ...mono(26, AMBER, 800)};

export const TALLY = {checked: 38, held: 34, ampang: 10, myanmar: 8, indonesia: 1, india: 1, langat: 1};
/** The detainees the statement does not itemise by place or nationality: PAKSI's subtraction, labelled as ours on screen. */
export const REST = TALLY.held - TALLY.ampang - TALLY.langat;
if (TALLY.myanmar + TALLY.indonesia + TALLY.india !== TALLY.ampang) throw new Error('katil: the Ampang nationalities do not add up to the Ampang total');
if (REST !== 23) throw new Error(`katil: expected 23 not itemised, got ${REST}`);

/** Scene seconds at which each group lands (also the sound cues). */
export const TALLY_AT = {line: 0.1, ampang: 0.8, cells: 1.0, indonesia: 2.1, india: 2.4, langat: 3.1, poland: 3.4, rest: 4.3, restCells: 4.5, src: 5.3};
const CELL_STEP = 0.1;
const Y = {line: 412, ampang: 506, myanmar: 546, pair: 608, langat: 698, poland: 738, rest: 830, restCells: 870, src: 940};

export const Tally: React.FC<{s: number}> = ({s}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: Y.line, width: 800, ...said(56), ...rise(at(TALLY_AT.line, 0.35))}}>
        {TALLY.checked} diperiksa, <span style={{color: AMBER, whiteSpace: 'nowrap'}}>{TALLY.held} ditahan.</span>
      </div>

      <div style={{...placeTag, top: Y.ampang, opacity: at(TALLY_AT.ampang)}}>AMPANG, {TALLY.ampang}</div>
      <div style={{...row, top: Y.myanmar}}>
        {Array.from({length: TALLY.myanmar}, (_, i) => (
          <Flag key={i} place="Myanmar" k={at(TALLY_AT.cells + i * CELL_STEP, 0.22)} />
        ))}
        <Count k={at(TALLY_AT.cells + TALLY.myanmar * CELL_STEP)}>{TALLY.myanmar} MYANMAR</Count>
      </div>
      <div style={{...row, top: Y.pair}}>
        <Flag place="Indonesia" k={at(TALLY_AT.indonesia, 0.22)} />
        <Count k={at(TALLY_AT.indonesia + 0.1)}>{TALLY.indonesia} INDONESIA</Count>
        <div style={{width: 30}} />
        <Flag place="India" k={at(TALLY_AT.india, 0.22)} />
        <Count k={at(TALLY_AT.india + 0.1)}>{TALLY.india} INDIA</Count>
      </div>

      <div style={{...placeTag, top: Y.langat, opacity: at(TALLY_AT.langat)}}>HULU LANGAT, {TALLY.langat}</div>
      <div style={{...row, top: Y.poland}}>
        <Flag place="Poland" k={at(TALLY_AT.poland, 0.22)} />
        <Count k={at(TALLY_AT.poland + 0.1)}>{TALLY.langat} POLAND</Count>
      </div>

      <div style={{...placeTag, top: Y.rest, color: INK, opacity: at(TALLY_AT.rest)}}>{REST} LAGI, BUTIRAN TAK DIPERINCI</div>
      <div style={{...row, top: Y.restCells, gap: SLIM_GAP}}>
        {Array.from({length: REST}, (_, i) => (
          <div key={i} style={{width: SLIM_W, height: CELL_H, boxSizing: 'border-box', border: `2px dashed ${LBL}`, opacity: at(TALLY_AT.restCells + i * 0.035, 0.2), flex: 'none'}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: Y.src, ...kick, fontSize: 22, opacity: at(TALLY_AT.src)}}>SUMBER: KENYATAAN JIM SELANGOR. BAKI {REST}: KIRAAN PAKSI.</div>
    </>
  );
};
