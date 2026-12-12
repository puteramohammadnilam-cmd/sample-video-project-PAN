import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {Karaoke, Sub} from '../../components/clip/Karaoke';
import {Cover} from '../../components/silent/Cover';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS CSA, chapters 3 and 4 (research/fokus_csa_facts.md ids in comments).

// ---------- C08: the 13 Sep 2021 MoU, cover page of the official PDF (S-ids: mou) ----------
export const MouCover: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 1.0, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 680, width: 400, height: 566, overflow: 'hidden', ...card, transform: `rotate(${-3 * k}deg) translateY(${(1 - k) * 40}px)`, opacity: k, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile('csa/mou2021_cover.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 520, top: 700, width: 400}}>
        {[
          ['KERAJAAN', 'Ismail Sabri, Perdana Menteri'],
          ['PAKATAN HARAPAN', 'Anwar, Lim Guan Eng, Mohamad Sabu, Madius Tangau'],
        ].map(([who, names], i) => (
          <div key={who} style={{marginBottom: 34, ...rise(prog(t, 1.0 + i * 0.8, 1.4 + i * 0.8, ARRIVE))}}>
            <div style={{...kick, fontSize: 21, color: AMBER}}>{who}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.18, color: C.ink, marginTop: 8}}>{names}</div>
          </div>
        ))}
      </div>
      <Src text="MOU PENUH: LAMAN WEB PARLIMEN MALAYSIA" y={1270} k={prog(t, 2.2, 2.6)} />
    </>
  );
};

// ---------- C09: clause 2.3 and 2.4 of the MoU, zoomed (S-ids: clause) ----------
// Page coordinates in public/csa/mou2021_p13.png (1654 x 2340, rendered at 200 dpi from the official scan).
const PAGE = {w: 1654, h: 2340};
const PANEL = {x: 72, y: 660, w: W - 224, h: 600};
const CL23 = {x: 250, y: 1472, w: 1215, h: 212};
const CL24 = {x: 250, y: 1782, w: 1215, h: 130};
export const Clause: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const z = prog(t, 0.3, 2.8, CAMERA);
  const s = 0.256 + (0.685 - 0.256) * z;
  const cx = 827 + (855 - 827) * z;
  const cy = 1170 + (1692 - 1170) * z;
  const hi = (box: typeof CL23, a: number) => {
    const k = prog(t, a, a + 0.6, CAMERA);
    return <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w * k, height: box.h, background: 'rgba(255,176,0,0.30)', borderLeft: `10px solid ${AMBER}`}} />;
  };
  return (
    <>
      <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, overflow: 'hidden', ...card, background: '#141410', opacity: prog(t, 0, 0.3)}}>
        <div style={{position: 'absolute', left: PANEL.w / 2 - cx * s, top: PANEL.h / 2 - cy * s, width: PAGE.w, height: PAGE.h, transformOrigin: '0 0', transform: `scale(${s})`}}>
          <Img src={staticFile('csa/mou2021_p13.png')} style={{width: PAGE.w, height: PAGE.h}} />
          {hi(CL23, 3.0)}
          {hi(CL24, 4.6)}
        </div>
      </div>
      <Src text="MOU 13 SEP 2021, LAMPIRAN, KLAUSA 2.3 DAN 2.4. SUMBER: PARLIMEN MALAYSIA" y={1280} k={prog(t, 1.0, 1.4)} />
    </>
  );
};

// ---------- C10: the Speaker reads the result, 2 Mac 2026 (S-ids: vote) ----------
// Official Dewan Rakyat stream (Parlimen Malaysia, j0pj5jTkwRo), cut reused from films/hadpm (word times checked there).
const CLIP_AT = 1.2;
const CLIP_DUR = 5.15;
const VOTE_SUBS: Sub[][] = [
  [['Jadi', 0.15], ['keputusannya', 0.3], ['ialah', 0.84], ['kurang', 2.32, true], ['daripada', 2.8, true], ['dua', 3.3, true], ['pertiga', 3.6, true], ['majoriti.', 4.1]],
];
export const ClipVote: React.FC<{id: string}> = ({id}) => {
  const {at, fps} = useBeat();
  const t = useT(id);
  const k = prog(t, 0, 0.5, ARRIVE);
  const done = prog(t, CLIP_AT + CLIP_DUR - 0.15, CLIP_AT + CLIP_DUR + 0.25, ARRIVE); // clip over: the result takes its place
  const SH = Math.round(((W - 224) * 9) / 16);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, fontSize: 20, color: C.ink, opacity: k}}>SPEAKER JOHARI ABDUL, DEWAN RAKYAT, 2 MAC 2026</div>
      <div style={{position: 'absolute', left: 72, top: 690, width: W - 224, height: SH, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, ...card, borderColor: AMBER, opacity: done}}>
        <div style={{textAlign: 'center'}}>
          <div style={big(130, C.ink)}>146</div>
          <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 6}}>SETUJU</div>
        </div>
        <div style={{textAlign: 'center'}}>
          <div style={big(130, AMBER)}>148</div>
          <div style={{...kick, fontSize: 22, color: AMBER, marginTop: 6}}>PERLU</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 690, width: W - 224, height: SH, overflow: 'hidden', background: '#000', border: `3px solid ${AMBER}`, ...rise(k), opacity: k * (1 - done)}}>
        <Sequence from={Math.round(at(id, CLIP_AT))} durationInFrames={Math.round(CLIP_DUR * fps)} layout="none">
          <OffthreadVideo src={staticFile('hadpm/clips/vote_b.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)', transformOrigin: '55% 20%'}} />
        </Sequence>
      </div>
      <div style={{position: 'absolute', right: 152, top: 690 + SH + 8, ...kick, fontSize: 15, color: C.mid, opacity: k}}>VIDEO: SALURAN YOUTUBE RASMI PARLIMEN MALAYSIA</div>
      <div style={{opacity: 1 - done}}>
        <Karaoke t={t - CLIP_AT} chunks={VOTE_SUBS} x={72} y={690 + SH + 40} w={W - 224} size={40} />
      </div>
    </>
  );
};

// ---------- C11, C12: the 222 seats, and the 7 signatories who did not vote yes (S-ids: hansard, sum) ----------
// One dot per MP, grouped by how they voted (not the seating plan). Order from the left: yes, present but not voting, absent.
const N = 222;
const YES = 146;
const ABSTAIN = 44;
const SEVEN = [158, 176, 194, 200, 206, 212, 218]; // 2 present-not-voting (Putrajaya, Padang Serai), 5 absent (Pagoh, Langkawi, Saratok, Merbok, Bukit Gantang)
const CX = 490;
const CY = 1060;
const seatPts = (() => {
  const rows = 7;
  const R1 = 410;
  const R0 = R1 - (rows - 1) * 40;
  const radii = Array.from({length: rows}, (_, r) => R0 + r * 40);
  const sum = radii.reduce((a, b) => a + b, 0);
  const perRow = radii.map((r) => Math.round((N * r) / sum));
  perRow[rows - 1] += N - perRow.reduce((a, b) => a + b, 0);
  return radii
    .flatMap((r, ri) =>
      Array.from({length: perRow[ri]}, (_, k) => {
        const a = Math.PI - (Math.PI * (k + 0.5)) / perRow[ri];
        return {x: CX + r * Math.cos(a), y: CY - r * Math.sin(a), a};
      }),
    )
    .sort((p, q) => q.a - p.a);
})();
const groupOf = (m: number) => (m < YES ? 0 : m < YES + ABSTAIN ? 1 : 2);
const NEW_ORDER = [...Array.from({length: YES}, (_, i) => i), ...SEVEN, ...Array.from({length: N - YES}, (_, i) => YES + i).filter((m) => !SEVEN.includes(m))];
const newIdx = (m: number) => NEW_ORDER.indexOf(m);
const DOT = 26;
const dotStyle = (g: number): React.CSSProperties =>
  g === 0 ? {background: '#E8E6DE'} : g === 1 ? {background: 'repeating-linear-gradient(45deg, #8C8C88 0 4px, #55554f 4px 8px)'} : {background: 'transparent', border: `2px dashed ${C.mid}`};

export const Seats: React.FC<{id: string; mode: 'mark' | 'move'}> = ({id, mode}) => {
  const t = useT(id);
  const move = mode === 'move' ? prog(t, 0.8, 3.0, CAMERA) : 0;
  const mark = mode === 'move' ? 1 : prog(t, 2.0, 2.4, STAMP);
  const yes = YES + Math.round(7 * move);
  const thr = seatPts[147];
  return (
    <>
      {Array.from({length: N}, (_, m) => {
        const k = mode === 'move' ? 1 : prog(t, 0.2 + m * (1.4 / N), 0.4 + m * (1.4 / N));
        const p0 = seatPts[m];
        const p1 = seatPts[newIdx(m)];
        const x = p0.x + (p1.x - p0.x) * move;
        const y = p0.y + (p1.y - p0.y) * move;
        const seven = SEVEN.includes(m);
        const hot = seven && mark > 0;
        return (
          <div
            key={m}
            style={{
              position: 'absolute', left: x - DOT / 2, top: y - DOT / 2, width: DOT, height: DOT, borderRadius: DOT / 2, boxSizing: 'border-box', opacity: k,
              ...(seven && move > 0.5 ? {background: AMBER} : dotStyle(groupOf(m))),
              ...(hot ? {boxShadow: `0 0 0 ${5 * mark}px ${AMBER}, 0 0 22px rgba(255,176,0,0.7)`} : {}),
            }}
          />
        );
      })}
      {/* the two-thirds line: 148 dots from the left */}
      <div style={{position: 'absolute', left: thr.x, top: thr.y - 70, width: 4, height: 100, background: AMBER, transformOrigin: '2px 70px', transform: `rotate(${90 - (thr.a * 180) / Math.PI}deg)`, opacity: prog(t, mode === 'move' ? 0 : 3.2, mode === 'move' ? 0.3 : 3.5)}} />
      <div style={{position: 'absolute', left: CX - 170, top: CY - 118, width: 340, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <RollingNumber value={yes} digits={3} size={88} />
        <div style={{...kick, fontSize: 20, color: C.ink, marginTop: 4}}>SETUJU. PERLU 148</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: CY + 40, width: W - 224, display: 'flex', justifyContent: 'space-between', opacity: mode === 'move' ? 1 : prog(t, 1.6, 2.0)}}>
        {[
          {n: yes, label: 'SETUJU', g: 0},
          {n: ABSTAIN - Math.round(2 * move), label: 'TAK MENGUNDI', g: 1},
          {n: N - YES - ABSTAIN - Math.round(5 * move), label: 'TAK HADIR', g: 2},
        ].map((x) => (
          <div key={x.label}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <span style={{display: 'inline-block', width: 20, height: 20, borderRadius: 10, boxSizing: 'border-box', ...dotStyle(x.g)}} />
              <span style={{...kick, fontSize: 18, color: C.mid}}>{x.label}</span>
            </div>
            <div style={big(50)}>{x.n}</div>
          </div>
        ))}
      </div>
      {mode === 'mark' ? (
        <div style={{position: 'absolute', left: 72, top: CY + 160, ...kick, fontSize: 22, color: AMBER, opacity: mark}}>
          AMBER: 7 MP CSA. 5 TAK HADIR, 2 TAK MENGUNDI
        </div>
      ) : null}
      <Src
        text={mode === 'mark' ? 'PENYATA RASMI DEWAN RAKYAT, 2 MAC 2026. SATU TITIK SATU MP, BUKAN PELAN TEMPAT DUDUK' : 'KIRAAN PAKSI: JIKA UNDI 215 MP LAIN SAMA SEPERTI 2 MAC'}
        y={CY + 210}
        k={prog(t, mode === 'mark' ? 2.6 : 3.0, mode === 'mark' ? 3.0 : 3.4)}
      />
    </>
  );
};

// ---------- C13: Melaka, where Bersatu and PH are expected to meet (S-ids: melaka) ----------
const SEATS_MLK = ['Ayer Keroh', 'Kelebang', 'Gadek', 'Pengkalan Batu'];
export const Versus: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 670, ...kick, fontSize: 23, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>PRN MELAKA, 14 NOV. DIJANGKA BERTEMBUNG</div>
      {SEATS_MLK.map((s, i) => (
        <div key={s} style={{position: 'absolute', left: 72, top: 730 + i * 130, width: W - 224, height: 112, ...card, display: 'flex', alignItems: 'center', padding: '0 26px', ...rise(prog(t, 0.7 + i * 0.45, 1.1 + i * 0.45, ARRIVE))}}>
          <div style={{...big(42), flex: 1}}>{s}</div>
          <span style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: C.ink, border: `2px solid ${C.ink}`, padding: '6px 14px'}}>PH</span>
          <span style={{fontFamily: MONO, fontSize: 22, color: GREY, margin: '0 16px'}}>LAWAN</span>
          <span style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: C.bg, background: AMBER, padding: '8px 14px'}}>BERSATU</span>
        </div>
      ))}
      <Src text="BERNAMA 30 OKT, IKUT LAPORAN MEDIA. SENARAI RASMI SELEPAS PENAMAAN CALON 31 OKT" y={1270} k={prog(t, 2.6, 3.0)} />
    </>
  );
};

// ---------- closing premise (question line) ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      Dijanji dalam MoU 2021. Kurang 2 undi pada Mac 2026. Kini dituntut dalam CSA.
    </div>
  );
};

// ---------- cover: the signing group at Parliament, 29 Okt (Bernama) ----------
export const CsaCover: React.FC = () => (
  <Cover
    photo={{src: 'csa/signing.jpg', credit: 'Foto: Bernama, Bangunan Parlimen, 29 Okt 2026', focusX: 560, scale: 1.45, top: 150, face: {x: 495, y: 282, w: 72, h: 84}, faceTag: 'Muhyiddin Yassin'}}
    kicker="Parlimen, 29 Okt 2026"
    pre="13 MP sokong kerajaan"
    lines={['APA DAPAT?']}
  />
);
