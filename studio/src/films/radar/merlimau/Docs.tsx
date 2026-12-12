// RADAR Merlimau, the two real documents. Each sits in a fixed paper frame and the camera pushes in on the marked words,
// so the document text is large enough to read (v2, 14 Nov 2026: v1 held both pages still and drew two small tiles).
// 1. The complainant's police report (photo via MalaysiaGazette, 14 Nov 2026): only the title strip and the "Pengadu Menyatakan"
//    paragraph are shown, with the station, report number, date and time rows, so no name, IC number, address or phone is on screen.
// 2. Regulation 19A(2), Peraturan-Peraturan Pilihan Raya (Penjalanan Pilihan Raya) 1981, official reprint as at 1 Jan 2022,
//    page 30 of the PDF on spr.gov.my (rendered 3x with tools/pdfpage.py).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {MONO} from '../ui';
import {LBL, X0, rise} from '../hpg/Targets';

export const DOC_W = 790; // clear of TikTok's right rail
const PAPER = '#F4F2EC';
const MARK = 'rgba(255,176,0,0.62)';
const MARK_SOFT = 'rgba(255,176,0,0.34)';
const frame = (top: number, h: number, k: number): React.CSSProperties => ({position: 'absolute', left: X0, top, width: DOC_W, height: h, background: PAPER, borderRadius: 4, boxShadow: '0 18px 40px rgba(0,0,0,0.55)', overflow: 'hidden', ...rise(k, 18)});

// ---------- push-in inside the frame ----------
/** A point of the page (px at scale 1) and the scale it is seen at. */
type Focus = {x: number; y: number; s: number};
/** Puts the focus mid-frame, clamped so the page always covers the frame. */
const place = (f: Focus, w: number, h: number) => ({
  tx: Math.min(0, Math.max(w - f.s * w, w / 2 - f.s * f.x)),
  ty: Math.min(0, Math.max(h - f.s * h, h / 2 - f.s * f.y)),
});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Page transform between two focuses; both ends cover the frame, so every mix does too. */
const pushIn = (from: Focus, to: Focus, k: number, w: number, h: number): React.CSSProperties => {
  const a = place(from, w, h);
  const b = place(to, w, h);
  return {position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${mix(a.tx, b.tx, k)}px, ${mix(a.ty, b.ty, k)}px) scale(${mix(from.s, to.s, k)})`};
};
const Marks: React.FC<{boxes: number[][]; k: number; scale: number; top: number; left: number; color?: string; slope?: number}> = ({boxes, k, scale, top, left, color = MARK, slope = 0}) => (
  <>
    {boxes.map(([x0, y0, x1, y1], i) => (
      <div key={i} style={{position: 'absolute', left: left + x0 * scale, top: top + y0 * scale, width: (x1 - x0) * scale, height: (y1 - y0) * scale, background: color, transformOrigin: 'left center', transform: `rotate(${slope}deg) scaleX(${k})`}} />
    ))}
  </>
);

// ---------- the police report ----------
const HEAD_SRC = {w: 490, h: 96}; // report_head.png: the title, "POLIS DIRAJA MALAYSIA, REPOT POLIS"
const SAY_SRC = {w: 1144, h: 244}; // report_say.png: the complainant's statement
const HEAD_W = 300;
const HEAD_H = Math.round((HEAD_W * HEAD_SRC.h) / HEAD_SRC.w);
const SAY_W = DOC_W - 28;
const SAY_K = SAY_W / SAY_SRC.w;
const SAY_H = Math.round(SAY_SRC.h * SAY_K);
const ROWS_SRC = {w: 460, h: 202}; // report_rows.png: Balai, Daerah, Kontinjen, No. Repot, Tarikh, Waktu (levelled 2.2 degrees)
const ROWS_W = 300;
const ROWS_H = Math.round((ROWS_W * ROWS_SRC.h) / ROWS_SRC.w);
const ROWS_TOP = 12 + HEAD_H + 4;
const SAY_TOP = ROWS_TOP + ROWS_H + 8;
export const REPORT_H = SAY_TOP + SAY_H + 12;
const TEXT_SLOPE = -1.3; // the photographed lines rise to the right
// marks in report_say.png px: [x0, y0, x1, y1]
const SAY_MARKS = {
  num: [[1068, 72, 1124, 99]], // "(730)"
  cut: [[13, 127, 217, 155]], // "TELAH DIPOTONG"
  ink: [[668, 144, 1124, 172]], // "JARI SAYA MASIH BELUM DICELUP DAKWAT"
};
const REPORT_ZOOM = 1.55;
const WHOLE: Focus = {x: DOC_W / 2, y: REPORT_H / 2, s: 1};
const ON_CUT: Focus = {x: 14 + 115 * SAY_K, y: SAY_TOP + 141 * SAY_K, s: REPORT_ZOOM};
const ON_INK: Focus = {x: 14 + 896 * SAY_K, y: SAY_TOP + 158 * SAY_K, s: REPORT_ZOOM};
/** Scene seconds: the page whole, "(730)" marked, push in to "TELAH DIPOTONG"; from `inkAt` the page slides to the finger line. */
export const REPORT_AT = {num: 0.45, push: 0.7, cut: 1.5, slide: 0.1, ink: 0.9};
const MOVE_S = 0.9;
export const ReportCard: React.FC<{top: number; s: number; inkAt: number}> = ({top, s, inkAt}) => {
  const s2 = s - inkAt;
  const toCut = prog(s, REPORT_AT.push, REPORT_AT.push + MOVE_S, CAMERA);
  const toInk = prog(s2, REPORT_AT.slide, REPORT_AT.slide + MOVE_S, CAMERA);
  const page = toInk > 0 ? pushIn(ON_CUT, ON_INK, toInk, DOC_W, REPORT_H) : pushIn(WHOLE, ON_CUT, toCut, DOC_W, REPORT_H);
  return (
    <div style={frame(top, REPORT_H, prog(s, 0.05, 0.45, ARRIVE))}>
      <div style={page}>
        <Img src={staticFile('radar/merlimau/report_head.png')} style={{position: 'absolute', left: (DOC_W - HEAD_W) / 2, top: 12, width: HEAD_W, height: HEAD_H, mixBlendMode: 'multiply'}} />
        <Img src={staticFile('radar/merlimau/report_rows.png')} style={{position: 'absolute', left: 14, top: ROWS_TOP, width: ROWS_W, height: ROWS_H, mixBlendMode: 'multiply'}} />
        <Marks boxes={SAY_MARKS.num} k={prog(s, REPORT_AT.num, REPORT_AT.num + 0.35, ARRIVE)} scale={SAY_K} top={SAY_TOP} left={14} slope={TEXT_SLOPE} />
        <Marks boxes={SAY_MARKS.cut} k={prog(s, REPORT_AT.cut, REPORT_AT.cut + 0.4, ARRIVE)} scale={SAY_K} top={SAY_TOP} left={14} slope={TEXT_SLOPE} />
        <Marks boxes={SAY_MARKS.ink} k={prog(s2, REPORT_AT.ink, REPORT_AT.ink + 0.45, ARRIVE)} scale={SAY_K} top={SAY_TOP} left={14} slope={TEXT_SLOPE} />
        <Img src={staticFile('radar/merlimau/report_say.png')} style={{position: 'absolute', left: 14, top: SAY_TOP, width: SAY_W, height: SAY_H, mixBlendMode: 'multiply'}} />
      </div>
    </div>
  );
};

// ---------- regulation 19A(2) ----------
const REG_SRC_W = 1060; // reg19a_head.png (1060 x 64) and reg19a_2.png (1060 x 402), cut from page 30 at x 240
const REG_W = 740;
const REG_K = REG_W / REG_SRC_W;
const REG_LEFT = (DOC_W - REG_W) / 2;
const REG_HEAD_H = Math.round(64 * REG_K);
const REG_BODY_H = Math.round(402 * REG_K);
const REG_GAP = 34; // the cut marker: 19A(1) sits between the heading and (2) on the page
const REG_BODY_TOP = 12 + REG_HEAD_H + REG_GAP;
export const REG_H = REG_BODY_TOP + REG_BODY_H + 12;
// marks in reg19a_2.png px, in reading order: the name is marked, the finger is not, the officer must refuse
const REG_MARKS: {boxes: number[][]; at: number; color: string}[] = [
  {boxes: [[24, 88, 801, 125]], at: 0.6, color: MARK_SOFT}, // "pengundi dalam daftar pemilih telah ditandakan"
  {boxes: [[780, 166, 1031, 203], [24, 205, 362, 242]], at: 1.1, color: MARK_SOFT}, // "tidak ditandakan / dengan dakwat kekal,"
  {boxes: [[738, 244, 1031, 281], [24, 283, 756, 320]], at: 1.8, color: MARK}, // "hendaklah enggan / mengeluarkan kertas undi kepada pengundi itu;"
];
export const REG_MARK_AT = REG_MARKS.map((m) => m.at);
const REG_PUSH_AT = 0.4; // a slow drift down to subregulation (2) while the three marks land
const REG_DRIFT_S = 4.2;
const REG_WHOLE: Focus = {x: DOC_W / 2, y: REG_H / 2, s: 1};
const ON_REFUSE: Focus = {x: DOC_W / 2, y: REG_BODY_TOP + 282 * REG_K, s: 1.05}; // 740 px of text in a 790 px frame: any closer cuts the line ends
export const RegCard: React.FC<{top: number; s: number}> = ({top, s}) => (
  <div style={frame(top, REG_H, prog(s, 0, 0.4, ARRIVE))}>
    <div style={pushIn(REG_WHOLE, ON_REFUSE, prog(s, REG_PUSH_AT, REG_PUSH_AT + REG_DRIFT_S, CAMERA), DOC_W, REG_H)}>
      <Img src={staticFile('radar/merlimau/reg19a_head.png')} style={{position: 'absolute', left: REG_LEFT, top: 12, width: REG_W, mixBlendMode: 'multiply'}} />
      <div style={{position: 'absolute', left: REG_LEFT, width: REG_W, top: 12 + REG_HEAD_H + REG_GAP / 2 - 1, borderTop: '2px dashed #9A988F'}} />
      <div style={{position: 'absolute', left: DOC_W / 2 - 34, top: 12 + REG_HEAD_H + REG_GAP / 2 - 13, width: 68, textAlign: 'center', background: PAPER, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#77756E'}}>[…]</div>
      {REG_MARKS.map((m, i) => (
        <Marks key={i} boxes={m.boxes} k={prog(s, m.at, m.at + 0.45, ARRIVE)} scale={REG_K} top={REG_BODY_TOP} left={REG_LEFT} color={m.color} />
      ))}
      <Img src={staticFile('radar/merlimau/reg19a_2.png')} style={{position: 'absolute', left: REG_LEFT, top: REG_BODY_TOP, width: REG_W, mixBlendMode: 'multiply'}} />
    </div>
  </div>
);
export const docLabel: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
