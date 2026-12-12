import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, drift, prog} from '../../lib/motion';
import {Grain} from '../../components/fx';
import {PaksiLockup} from '../../components/PaksiLogo';
import {SeriesLabel, SeriesTag} from '../../components/SeriesLabel';
import MAP from './map.json';
import FIRMS from '../radar/sawit/firms.json';

// SAMPLES ONLY (17 Okt 2026, not for posting): three ideas from the @belltake.social study in the PAKSI look.
// (1) Harga Sebenar: specimen price tag + rows of icons. (2) Silap Baca Data: cream-paper data world + dots.
// (3) Etched line art made from real CC photos by tools/etch.py (no AI) for the hero images.
// Facts: LCS from research/lcs_facts.md (LKAN 2/2026, SA6); hotspots and suspects from research/radar_sawit_fahmi_facts.md.

const AMBER = BRAND.accent;
const PAPER = '#EFEBE1';
const INK = '#141412';
const LABEL = '#A9A8A2';
const life = (t: number, a: number, b: number) => prog(t, a, a + 0.45, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));

const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame / fps;
};

/** v2 text block: kicker, sans 800 headline (one amber word), on screen from frame 0. */
const Headline: React.FC<{kicker: string; lines: React.ReactNode[]; sub?: string}> = ({kicker, lines, sub}) => (
  <div style={{position: 'absolute', left: 112, width: 840, top: 1060}}>
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.ink}}>
      <span style={{width: 8, height: 28, background: AMBER}} />
      {kicker}
    </div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.0, letterSpacing: -3, color: C.ink, marginTop: 16}}>
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
    {sub ? <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: '#D8D7D1', marginTop: 20}}>{sub}</div> : null}
  </div>
);

const Chrome: React.FC<{tag: SeriesTag; source: string}> = ({tag, source}) => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0) 1010px, rgba(5,5,5,0.9) 1080px, #050505 1300px)'}} />
    <div style={{position: 'absolute', left: 112, top: 222}}>
      <PaksiLockup height={40} color={C.ink} accent={AMBER} />
    </div>
    <div style={{position: 'absolute', right: 64, top: 200}}>
      <SeriesLabel tag={tag} />
    </div>
    <div style={{position: 'absolute', left: 112, width: 840, top: 1560, fontFamily: MONO, fontSize: 22, lineHeight: 1.35, color: LABEL}}>{source}</div>
  </>
);

/** Etched hero (tools/etch.py) with a slow push and soft edges. */
const Etched: React.FC<{src: string; t: number; k: number; top: number; scale: number}> = ({src, t, k, top, scale}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, opacity: k, transform: `${drift(t)} scale(${scale + 0.04 * prog(t, 0, 6)})`, transformOrigin: '50% 50%', maskImage: 'linear-gradient(transparent, black 12%, black 82%, transparent)'}}>
    <Img src={staticFile(`belltake/${src}`)} style={{width: '100%', display: 'block'}} />
  </div>
);

/** Specimen tag (paper world): mono kicker, big value, source foot. */
const SpecimenTag: React.FC<{k: number; kicker: string; value: React.ReactNode; foot: string; rot?: number; x: number; y: number}> = ({k, kicker, value, foot, rot = -3, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 30}px) rotate(${rot}deg)`, background: PAPER, color: INK, padding: '18px 26px 16px', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', minWidth: 460}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: '#5E5D58'}}>{kicker}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.05, letterSpacing: -2, marginTop: 6}}>{value}</div>
    <div style={{borderTop: '2px dashed #B4B1A8', marginTop: 12, paddingTop: 8, fontFamily: MONO, fontSize: 22, color: '#5E5D58'}}>{foot}</div>
  </div>
);

const Ship: React.FC<{k: number; lit?: boolean}> = ({k, lit}) => (
  <svg width={150} height={70} viewBox="0 0 150 70" style={{opacity: 0.3 + 0.7 * k, transform: `translateY(${(1 - k) * 16}px)`}}>
    <path d="M6 44 L144 44 L130 62 L18 62 Z" fill="none" stroke={lit ? AMBER : C.ink} strokeWidth={3} strokeDasharray={lit ? '8 5' : undefined} />
    <path d="M44 44 L44 30 L96 30 L104 44" fill="none" stroke={lit ? AMBER : C.ink} strokeWidth={3} />
    <path d="M70 30 L70 8 M62 16 L78 16" fill="none" stroke={lit ? AMBER : C.ink} strokeWidth={3} />
  </svg>
);
const Factory: React.FC<{k: number}> = ({k}) => (
  <svg width={110} height={90} viewBox="0 0 110 90" style={{opacity: 0.25 + 0.75 * k, transform: `scale(${0.8 + 0.2 * k})`}}>
    <path d="M6 84 L6 44 L32 58 L32 44 L58 58 L58 44 L84 58 L84 14 L100 14 L100 84 Z" fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M18 84 L18 72 L30 72 L30 84 M46 84 L46 72 L58 72 L58 84" fill="none" stroke={C.ink} strokeWidth={3} />
  </svg>
);

// ---------- Sample 1: HARGA SEBENAR (LCS) ----------
export const SAMPLE_S = 18;
export const SampleHargaSebenar: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Etched src="ship_etch.png" t={t} k={1 - prog(t, 8.6, 9.0, LEAVE)} top={330} scale={1.25} />
      <SpecimenTag k={life(t, 1.0, 4.4)} kicker="LCS · 5 KAPAL · KONTRAK SA6" value="RM11.227 bilion" foot="LKAN 2/2026, 5 OKT 2026" x={300} y={560} />
      <SpecimenTag k={life(t, 4.6, 8.6)} kicker="SEBUAH, PURATA" value="RM2.24 bilion" foot="KIRAAN PAKSI: RM11.227 BILION DIBAHAGI 5" rot={2} x={300} y={560} />
      {/* rows of icons: 5 ships, none handed over */}
      <div style={{position: 'absolute', left: 112, right: 112, top: 430, opacity: life(t, 9.0, 18.2)}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: LABEL}}>KAPAL DISERAHKAN SETAKAT INI</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 24, width: 520}}>
          {Array.from({length: 5}, (_, i) => (
            <Ship key={i} k={prog(t, 9.3 + i * 0.12, 9.8 + i * 0.12, ARRIVE)} lit={i === 0} />
          ))}
        </div>
        <div style={{position: 'absolute', right: 0, top: 30, fontFamily: SANS, fontWeight: 800, fontSize: 240, lineHeight: 1, color: AMBER, transform: `scale(${1.5 - 0.5 * prog(t, 10.4, 10.7, STAMP)})`, opacity: prog(t, 10.4, 10.5)}}>0</div>
        <div style={{marginTop: 34, display: 'inline-block', background: 'rgba(8,8,8,0.92)', border: '2px solid #3A3A37', padding: '12px 18px', opacity: prog(t, 11.6, 12.0, ARRIVE)}}>
          <div style={{fontFamily: MONO, fontSize: 22, color: LABEL, letterSpacing: 2}}>LCS1, KAPAL PERTAMA</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink}}>Dijangka 26 Dis 2026</div>
        </div>
        <div style={{marginTop: 14, display: 'inline-block', marginLeft: 14, background: 'rgba(8,8,8,0.92)', border: '2px solid #3A3A37', padding: '12px 18px', opacity: prog(t, 13.4, 13.8, ARRIVE)}}>
          <div style={{fontFamily: MONO, fontSize: 22, color: LABEL, letterSpacing: 2}}>OPERASI PENUH, UNJURAN</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink}}>Dis 2035</div>
        </div>
      </div>
      <Chrome tag={{series: 'FOKUS', topic: 'Pertahanan'}} source="SAMPEL, BUKAN UNTUK SIARAN · SUMBER: LKAN 2/2026 (5 OKT 2026), KONTRAK SA6 (26 MEI 2023) · ILUSTRASI DARIPADA FOTO LCS 2 DAN LCS 3 DI LUNAS, MEI 2026 (WIKIMEDIA COMMONS, CC BY-SA 4.0)" />
      <Headline kicker="HARGA SEBENAR" lines={[<>5 kapal.</>, <>RM11.2 bilion.</>, <>Diserahkan: <span style={{color: AMBER}}>0</span></>]} />
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};

// ---------- Sample 2: SILAP BACA DATA (hotspots) ----------
type F = {count: number; pts: [number, number, number, string][]};
const DATA = FIRMS as unknown as F;
const MAPW = 920;
const proj = (lat: number, lon: number) => ({x: ((lon - MAP.box[0]) / (MAP.box[2] - MAP.box[0])) * MAP.w, y: ((MAP.box[3] - lat) / (MAP.box[3] - MAP.box[1])) * MAP.h});
const LENS = proj(-1.7, 113.4);

export const SampleSilapData: React.FC = () => {
  const t = useT();
  const paper = life(t, 4.2, 13.4);
  const n = Math.round(DATA.count * prog(t, 4.8, 7.4, ARRIVE));
  const lens = prog(t, 9.0, 9.5, ARRIVE);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Etched src="haze_etch.png" t={t} k={1 - prog(t, 3.8, 4.2, LEAVE)} top={380} scale={1.15} />
      {/* cream paper data world */}
      <div style={{position: 'absolute', left: 80, top: 400, width: MAPW, height: 640, background: PAPER, opacity: Math.min(1, paper * 1.5), transform: `translateY(${(1 - paper) * 30}px)`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <svg width={MAPW} height={MAP.h} viewBox={`0 0 ${MAPW} ${MAP.h}`} style={{position: 'absolute', left: 0, top: 96}}>
          {Object.entries(MAP.paths).map(([k, d]) => (d ? <path key={k} d={d as string} fill={k === 'Indonesia' ? '#E3DED1' : '#F5F2EA'} stroke={INK} strokeWidth={1.4} /> : null))}
          {DATA.pts.map(([la, lo, day], i) => {
            const at = 4.8 + ((day - 9) / 6) * 2.4;
            if (t < at) return null;
            const p = proj(la, lo);
            return <circle key={i} cx={p.x} cy={p.y} r={2.2} fill={INK} opacity={0.75} />;
          })}
          {lens > 0 ? <circle cx={LENS.x} cy={LENS.y} r={90 * lens} fill="none" stroke={AMBER} strokeWidth={6} /> : null}
        </svg>
        <div style={{position: 'absolute', left: 28, top: 22, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: '#5E5D58'}}>TITIK PANAS SATELIT NASA, 9 HINGGA 15 OKT</div>
        <div style={{position: 'absolute', left: 28, top: 52, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: INK}}>{n > 0 ? n.toLocaleString('en-US') : ''}</div>
        <div style={{position: 'absolute', left: 28, right: 28, bottom: 26, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.15, color: INK, opacity: prog(t, 9.6, 10.0, ARRIVE)}}>
          Titik panas tunjuk di mana api.
          <br />
          Bukan siapa yang mula.
        </div>
      </div>
      {/* rows of icons: 9 suspect firms, names withheld */}
      <div style={{position: 'absolute', left: 112, right: 112, top: 430, opacity: life(t, 13.6, 18.2)}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: LABEL}}>POLIS INDONESIA, 14 OKT</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 6}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: AMBER}}>9</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink}}>syarikat sawit suspek</span>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 110px)', gap: 22, marginTop: 26}}>
          {Array.from({length: 9}, (_, i) => (
            <Factory key={i} k={prog(t, 14.0 + i * 0.1, 14.4 + i * 0.1, ARRIVE)} />
          ))}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: '#D8D7D1', marginTop: 22, opacity: prog(t, 15.4, 15.8)}}>Nama belum didedah. Siasatan yang tentukan punca.</div>
      </div>
      <Chrome tag={{series: 'SEMAK FAKTA', topic: 'Jerebu'}} source="SAMPEL, BUKAN UNTUK SIARAN · SUMBER: NASA FIRMS (VIIRS), ANTARA 14 OKT 2026 · ILUSTRASI DARIPADA FOTO JEREBU KL (WIKIMEDIA COMMONS, CC0)" />
      <Headline kicker="SILAP BACA DATA" lines={[<>34,286 titik panas.</>, <><span style={{color: AMBER}}>Siapa</span> yang bakar?</>]} />
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};
