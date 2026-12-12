import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {SealChip} from '../politik/kit';
import {Stamp} from '../radar/fxBold';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS "Skandal Nvidia dan cip Malaysia", lines C01 to C05 and the cover. C07 onward: VizCip2.tsx.
// Real artifacts: Nvidia's own press release (12 Nov 2026), photos of Jensen Huang and the Anwar portrait. Labels are the final strings.

export {Doc, Never, Pm, Stake, Law, Choice} from './VizCip2';

export const X = 72;
export const RX = 920; // keep graphics left of the TikTok rail below y 900
export const WW = RX - X;
export const PHOTO_FILTER = 'grayscale(1) contrast(1.15) brightness(0.95)';
export const MONO_LABEL: React.CSSProperties = {fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, color: C.ink};

/** A photo cropped inside a box: s = scale, (ox, oy) = source pixel at the box's top-left. */
export const Crop: React.FC<{src: string; iw: number; s: number; ox: number; oy: number; w: number; h: number; style?: React.CSSProperties}> = ({src, iw, s, ox, oy, w, h, style}) => (
  <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: '#111', ...style}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left: -ox * s, top: -oy * s, width: iw * s, filter: PHOTO_FILTER}} />
  </div>
);

export const Tag: React.FC<{text: string; solid?: boolean; style?: React.CSSProperties}> = ({text, solid, style}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, padding: '8px 14px', color: solid ? C.bg : C.ink, background: solid ? AMBER : 'rgba(5,5,5,0.9)', border: `3px solid ${solid ? AMBER : C.ink}`, ...style}}>{text}</div>
);

// ---------- C01 (hook): the bar, its last 11% leaves ----------
const BAR_Y = 1196;
const BAR_H = 76;
const LOSS = 0.11;
export const Hook: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kin = prog(t, 0.1, 0.5, ARRIVE);
  const mainW = WW * (1 - LOSS);
  const segW = WW * LOSS;
  const go = prog(t, 0.6, 2.2, CAMERA);
  const col = prog(t, 0.6, 0.9);
  const fillOut = prog(go, 0.35, 1);
  return (
    <div style={{opacity: kin}}>
      <div style={{position: 'absolute', left: X, top: BAR_Y, width: WW, height: BAR_H, boxSizing: 'border-box', border: `3px solid ${C.ink}`}} />
      <div style={{position: 'absolute', left: X, top: BAR_Y, width: mainW, height: BAR_H, background: C.ink, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box'}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, color: C.bg, whiteSpace: 'nowrap'}}>NILAI PASARAN NVIDIA</span>
      </div>
      <div style={{position: 'absolute', left: X + WW, top: BAR_Y - 12, transform: 'translate(-100%, -100%)', lineHeight: 1, ...big(56, AMBER), letterSpacing: -1.5, whiteSpace: 'nowrap', opacity: col}}>−11%</div>

      <div style={{position: 'absolute', left: X + mainW, top: BAR_Y, width: segW, height: BAR_H, boxSizing: 'border-box', border: `3px dashed ${AMBER}`, opacity: col * 0.8}} />
      <div style={{position: 'absolute', left: X + mainW, top: BAR_Y + 36 * go, width: segW, height: BAR_H, boxSizing: 'border-box', border: `3px solid ${AMBER}`, background: `rgba(255,176,0,${1 - fillOut})`, opacity: 1}}>
        <div style={{position: 'absolute', inset: -3, background: C.ink, opacity: 1 - col}} />
      </div>
      <div style={{position: 'absolute', left: X, top: BAR_Y + BAR_H + 58, width: WW, ...MONO_LABEL, letterSpacing: 0.2, opacity: prog(t, 1.4, 1.9)}}>SAHAM NVIDIA JATUH KIRA-KIRA 11% MINGGU INI, SETAKAT KHAMIS</div>
      <Src text="NBC NEWS, 12 NOV" y={BAR_Y + BAR_H + 98} k={prog(t, 1.8, 2.2)} />
    </div>
  );
};

// ---------- C02: Nvidia's own release (phone-width screenshot so the words are readable: header strip + title to first paragraph) ----------
const REL_W = 1040;
const REL_H = 830;
const R = WW / REL_W;
/** The sentence "Jensen Huang has resigned as President, Chief Executive Officer, and a member of the Board, effective immediately." (rows measured in the image). */
const MARKS = [
  {x: 24, y: 706, w: 976, h: 50, a: 1.8, b: 2.5},
  {x: 24, y: 756, w: 658, h: 50, a: 2.5, b: 3.0},
];
export const Release: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.6, ARRIVE);
  const top = 690;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...MONO_LABEL, opacity: prog(t, 0.1, 0.5)}}>TANGKAPAN SKRIN NVIDIANEWS.NVIDIA.COM, 12 NOV 2026</div>
      <div style={{position: 'absolute', left: X, top, width: WW, height: REL_H * R, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px rgba(0,0,0,0.7)', ...rise(k)}}>
        <Img src={staticFile('cipfokus/nvidia_release_2026-11-12.png')} style={{position: 'absolute', left: 0, top: 0, width: WW}} />
        {MARKS.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: m.x * R, top: m.y * R, width: m.w * R * prog(t, m.a, m.b, CAMERA), height: m.h * R, background: AMBER, mixBlendMode: 'multiply'}} />
        ))}
      </div>
    </>
  );
};

// ---------- C03: a claim, three tags ----------
const TAGS: {text: string; solid: boolean; at: number}[] = [
  {text: 'DAKWAAN, BELUM DISAHKAN', solid: true, at: 2.6},
  {text: 'CHINA: TIDAK BERASAS', solid: false, at: 3.4},
  {text: 'JABATAN KEHAKIMAN AS: BELUM ADA KESIMPULAN', solid: false, at: 4.2},
];
export const Claim: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 730, ...rise(k)}}>
        <Crop src="cipfokus/jensen_2026-04_stanford.jpg" iw={1652} s={0.36} ox={215} oy={60} w={400} h={520} style={{border: `2px solid ${C.dim}`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(5,5,5,0.92)', borderTop: `4px solid ${AMBER}`, padding: '10px 14px', ...MONO_LABEL}}>JENSEN HUANG, PENGASAS NVIDIA</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1276, ...kick, color: C.mid, fontSize: 22, opacity: prog(t, 0.6, 1.0)}}>FOTO: ANDERS EIDESVIK, 30 APRIL 2026 (CC BY-SA 4.0)</div>
      {TAGS.map((g, i) => {
        const ks = prog(t, g.at, g.at + 0.35, STAMP);
        return (
          <div key={g.text} style={{position: 'absolute', left: 508, top: 750 + i * 112, opacity: Math.min(1, ks * 3), transform: `scale(${1.25 - 0.25 * ks})`, transformOrigin: '0 50%'}}>
            <Tag text={g.text} solid={g.solid} style={{maxWidth: 412, boxSizing: 'border-box', lineHeight: 1.25}} />
          </div>
        );
      })}
    </>
  );
};

// ---------- C04: Megaspeed ----------
export const Megaspeed: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.1, 0.5, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, ...rise(k)}}>
        <div style={{...big(72), letterSpacing: -2}}>MEGASPEED</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12}}>
          <Img src={staticFile('shared/assets/flag_singapura_pd.png')} style={{height: 34, width: 'auto', border: `1px solid ${C.dim}`}} />
          <div style={{...MONO_LABEL, color: GREY}}>SYARIKAT SINGAPURA</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: X, top: 860, width: WW, opacity: prog(t, 0, 0.3)}}>
        <div style={{...big(60, AMBER), letterSpacing: -1.5}}>LEBIH</div>
        <div style={{...big(104, AMBER), letterSpacing: -4, whiteSpace: 'nowrap', marginTop: 2}}>US$4.8 BILION</div>
        <div style={{height: 8, width: WW * prog(t, 0.3, 1.4, CAMERA), background: AMBER, marginTop: 14}} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: C.ink, marginTop: 22, letterSpacing: -0.6}}>cip Nvidia dilaporkan dibeli dalam dua tahun</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1230, ...MONO_LABEL, color: GREY, opacity: prog(t, 2.2, 2.6)}}>LAPORAN THE NEW YORK TIMES, MELALUI FORTUNE</div>
    </>
  );
};

// ---------- C05: the route (schematic, not a map) ----------
type P = [number, number];
const AS: P = [200, 1010];
const SG: P = [470, 1010];
const MY: P = [780, 930];
const ID: P = [780, 1140];
const CN: P = [790, 730];
const lerp = (a: P, b: P, u: number): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const NODES: {name: string; p: P; file: string; sub?: string; at: number}[] = [
  {name: 'AMERIKA SYARIKAT', p: AS, file: 'emblem_amerika_syarikat_pd.png', at: 0.1},
  {name: 'SINGAPURA', p: SG, file: 'emblem_singapura_ccbysa.png', sub: 'MEGASPEED', at: 0.3},
  {name: 'MALAYSIA', p: MY, file: 'emblem_malaysia_bulan_bintang_pd.svg', at: 0.5},
  {name: 'INDONESIA', p: ID, file: 'emblem_indonesia_pd.svg', at: 0.5},
  {name: 'CHINA', p: CN, file: 'emblem_china_2020_pd.png', at: 0.7},
];
const CHIP = 18;
export const Route: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  // the chips travel AS to SG, then split to MY and ID
  const cycle = 3.2;
  const travellers = [0, 1, 2].map((n) => {
    const u = (((t - 0.8 - n * 0.35) / cycle) % 1 + 1) % 1;
    if (t < 0.8 + n * 0.35) return null;
    return u < 0.4 ? lerp(AS, SG, u / 0.4) : lerp(SG, n % 2 === 0 ? MY : ID, (u - 0.4) / 0.6);
  });
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={AS[0]} y1={AS[1]} x2={SG[0]} y2={SG[1]} stroke={C.ink} strokeWidth={3} opacity={prog(t, 0.4, 0.8)} />
        <line x1={SG[0]} y1={SG[1]} x2={MY[0]} y2={MY[1]} stroke={C.ink} strokeWidth={3} opacity={prog(t, 0.6, 1.0)} />
        <line x1={SG[0]} y1={SG[1]} x2={ID[0]} y2={ID[1]} stroke={C.ink} strokeWidth={3} opacity={prog(t, 0.6, 1.0)} />
        <line x1={AS[0]} y1={AS[1] - 50} x2={CN[0] - 52} y2={CN[1] + 20} stroke={C.mid} strokeWidth={3} strokeDasharray="14 12" opacity={prog(t, 1.4, 1.9)} />
        <polyline points={`${MY[0] + 50},${MY[1]} 885,${MY[1]} 885,${CN[1]} ${CN[0] + 52},${CN[1]}`} fill="none" stroke={GREY} strokeWidth={3} strokeDasharray="12 10" opacity={prog(t, 3.4, 3.9)} />
        <polyline points={`${ID[0] + 50},${ID[1]} 885,${ID[1]} 885,${MY[1]}`} fill="none" stroke={GREY} strokeWidth={3} strokeDasharray="12 10" opacity={prog(t, 3.4, 3.9)} />
      </svg>
      {NODES.map((n) => (
        <div key={n.name} style={{position: 'absolute', left: n.p[0] - 130, top: n.p[1] - 52, width: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(prog(t, n.at, n.at + 0.4, ARRIVE))}}>
          <SealChip file={n.file} size={104} />
          <div style={{...MONO_LABEL, marginTop: 8, whiteSpace: 'nowrap'}}>{n.name}</div>
          {n.sub ? <div style={{...MONO_LABEL, color: AMBER, marginTop: 2}}>{n.sub}</div> : null}
        </div>
      ))}
      {travellers.map((p, i) => (p ? <div key={i} style={{position: 'absolute', left: p[0] - CHIP / 2, top: p[1] - CHIP / 2, width: CHIP, height: CHIP, background: AMBER}} /> : null))}
      <Stamp text="DIHADKAN" k={prog(t, 2.4, 2.8, STAMP)} size={40} rot={-8} style={{left: 470, top: 800}} />
      <div style={{position: 'absolute', right: W_R, top: 1050, display: 'flex', alignItems: 'baseline', gap: 10, opacity: prog(t, 3.6, 4.0)}}>
        <span style={{...big(44, AMBER)}}>?</span>
        <span style={MONO_LABEL}>DISIASAT</span>
      </div>
      <div style={{position: 'absolute', left: X, top: 1236, width: WW, ...MONO_LABEL, lineHeight: 1.35, opacity: prog(t, 4.2, 4.6)}}>NYT: HAMPIR US$2 BILION CIP DIPASANG DI MALAYSIA DAN INDONESIA</div>
      <div style={{position: 'absolute', left: X, top: 1318, opacity: Math.min(1, prog(t, 5.0, 5.35, STAMP) * 3), transform: `scale(${1.2 - 0.2 * prog(t, 5.0, 5.35, STAMP)})`, transformOrigin: '0 50%'}}>
        <Tag text="MEGASPEED NAFI" solid />
      </div>
    </>
  );
};
const W_R = 1080 - 880;

// ---------- cover ----------
export const CipCover: React.FC = () => (
  <Cover
    floor
    photo={{src: 'cipfokus/jensen_2026-04_stanford.jpg', credit: 'FOTO: ANDERS EIDESVIK (CC BY-SA 4.0)', focusX: 770, scale: 0.66, top: 190}}
    kicker="MITI DAN KASTAM SEDANG SEMAK"
    pre="Skandal Nvidia"
    lines={['CIP DI MALAYSIA', 'MASIH DI SINI?']}
  />
);
