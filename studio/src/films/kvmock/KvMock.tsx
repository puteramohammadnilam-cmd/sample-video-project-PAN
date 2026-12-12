import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {Grain} from '../../components/fx';
import {PaksiLockup} from '../../components/PaksiLogo';
import {SeriesLabel, SeriesTag} from '../../components/SeriesLabel';
import {CamPose, Globe, Patch, projector} from '../radar/globe';
import {AMBER, DateStamp, MONO, Scope} from '../radar/ui';
import {SEASIA, WORLD} from '../radar/card';
import FIRMS from '../radar/sawit/firms.json';

// MOCKUP ONLY (not for posting, engine untouched): the sawit RADAR redrawn with the seven key-visual fixes, plus
// redesigned RADAR cover cards for the profile grid. One second per frame; render stills at 0.5, 1.5, 2.5 ...
// Fixes shown: (1) designed cover card, (2) 2 to 4 words or one number + one hero element, (3) type floor 28 px read /
// 22 px labels, (4) one amber hero per frame, (5) no barcode, micro text or source pill, brief <= 15 words,
// (6) sans 800 headlines, mono only for data, (7) HUD for maps and data, paper only for documents.

const GREY = '#3A3A37';
const LABEL = '#A9A8A2';
const PATCHES: Patch[] = [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'}];
type F = {pts: [number, number, number, string][]};
const PTS = (FIRMS as unknown as F).pts;
const TAG: SeriesTag = {series: 'RADAR', topic: 'Jerebu'};

// ---------- shared pieces ----------
const Hud: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={{position: 'absolute', left: 112, top: 222}}>
        <DateStamp date="16//OKT//2026" frame={frame} p={1} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 200}}>
        <Scope t={frame / fps} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 344}}>
        <SeriesLabel tag={TAG} />
      </div>
    </>
  );
};

/** Fix 5 + 6: sans headline, one amber word, brief of 15 words or fewer, nothing else in the block. */
const TextBlock: React.FC = () => (
  <div style={{position: 'absolute', left: 80, right: 80, top: 1080}}>
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: C.ink}}>
      <span style={{width: 8, height: 28, background: AMBER}} />
      TERKINI
    </div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: -2.5, color: C.ink, marginTop: 18}}>
      Kerajaan: <span style={{color: AMBER}}>tiada</span>
      <br />
      syarikat sawit
      <br />
      Malaysia terbabit
    </div>
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: '#D8D7D1', marginTop: 24, maxWidth: 880}}>
      Semakan dengan syarikat sendiri. Indonesia ada 9 syarikat sawit suspek.
    </div>
  </div>
);

const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.5) 0px, rgba(5,5,5,0) 380px, rgba(5,5,5,0) 760px, rgba(5,5,5,0.9) 1020px, #050505 1500px)'}} />;

// ---------- after: opening frame ----------
const Side: React.FC<{icon: string; who: string; line: string}> = ({icon, who, line}) => (
  <div style={{flex: 1, background: 'rgba(8,8,8,0.94)', border: `2px solid ${GREY}`, padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center'}}>
    <div style={{width: 76, height: 76, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${GREY}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0}}>
      <Img src={staticFile(`shared/assets/${icon}`)} style={{width: 54, height: 54, objectFit: 'contain'}} />
    </div>
    <div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: LABEL}}>{who}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.12, color: C.ink, marginTop: 4}}>{line}</div>
    </div>
  </div>
);
const OPEN_POSE: CamPose = {lat: 2.0, lon: 110.5, alt: 14000};
const AfterOpen: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Globe patches={PATCHES} pose={OPEN_POSE} hl={{}} />
    <Shade />
    <Hud />
    <div style={{position: 'absolute', left: 80, right: 80, top: 640}}>
      <div style={{background: 'rgba(12,12,11,0.94)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 22, padding: '18px 24px'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, color: LABEL}}>Soalan penonton</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: C.ink, marginTop: 6}}>"tak kisah company malaysia ke apa, kalau bersalah hukumlah. indonesia ada hukum kan?"</div>
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 16}}>
        <Side icon="flag_malaysia_pd.svg" who="KERAJAAN MALAYSIA" line="Tiada syarikat sawit kita terbabit" />
        <Side icon="emblem_indonesia_pd.svg" who="POLIS INDONESIA" line="9 syarikat sawit jadi suspek" />
      </div>
    </div>
    <TextBlock />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);

// ---------- after: map frame (one amber hero: the 9) ----------
const MAP_POSE: CamPose = {lat: -1.3, lon: 112.9, alt: 3200, tilt: 12, head: 0};
const SUSPECTS: {at: [number, number]; n: number; name: string; side: 'left' | 'right'}[] = [
  {at: [0.0, 111.0], n: 7, name: 'KALIMANTAN BARAT', side: 'right'},
  {at: [-1.7, 113.4], n: 1, name: 'KALIMANTAN TENGAH', side: 'right'},
  {at: [-2.9, 115.3], n: 1, name: 'KALIMANTAN SELATAN', side: 'left'},
];
const HudPin: React.FC<{x: number; y: number; n: number; name: string; side: 'left' | 'right'}> = ({x, y, n, name, side}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <div style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.ink, boxShadow: '0 0 0 6px rgba(242,241,236,0.18)'}} />
    <div style={{position: 'absolute', top: -34, [side === 'right' ? 'left' : 'right']: 24, whiteSpace: 'nowrap', textAlign: side === 'right' ? 'left' : 'right', background: 'rgba(8,8,8,0.9)', padding: '6px 12px', borderLeft: side === 'right' ? `3px solid ${C.ink}` : undefined, borderRight: side === 'left' ? `3px solid ${C.ink}` : undefined}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1, color: C.ink}}>{n} suspek</div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, color: LABEL, marginTop: 4}}>{name}</div>
    </div>
  </div>
);
const AfterMap: React.FC = () => {
  const proj = projector(MAP_POSE);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Globe patches={PATCHES} pose={MAP_POSE} hl={{'seasia_idn.png': 0.3}} fillAlt={[4000, 14000]} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {PTS.map(([la, lo], i) => {
          const p = proj(la, lo);
          return <circle key={i} cx={p.x} cy={p.y} r={3.2} fill="#7A5A1E" opacity={0.75} />;
        })}
      </svg>
      <Shade />
      <Hud />
      {SUSPECTS.map((s) => {
        const p = proj(...s.at);
        return <HudPin key={s.name} x={p.x} y={p.y} n={s.n} name={s.name} side={s.side} />;
      })}
      <div style={{position: 'absolute', left: 80, top: 540, background: 'rgba(8,8,8,0.92)', borderLeft: `8px solid ${C.ink}`, padding: '10px 20px', fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink}}>Nama belum didedah</div>
      <div style={{position: 'absolute', left: 80, top: 830, width: 430, background: 'rgba(8,8,8,0.94)', border: `2px solid ${GREY}`, padding: '14px 20px'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: LABEL}}>POLIS INDONESIA, 14 OKT</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: 1, color: AMBER}}>9</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: C.ink}}>syarikat sawit suspek</span>
        </div>
      </div>
      <TextBlock />
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};

// ---------- after: cover cards (fix 1 + 2) ----------
type CoverSpec = {
  pose?: CamPose;
  hl?: Record<string, number>;
  img?: {src: string; w: number; top: number; rot?: number};
  kicker: string;
  big: React.ReactNode;
  sub: string;
  topic: string;
  bigSize?: number;
};
const CoverCard: React.FC<CoverSpec> = ({pose, hl = {}, img, kicker, big, sub, topic, bigSize = 250}) => (
  <AbsoluteFill style={{background: C.bg}}>
    {pose ? <Globe patches={PATCHES} pose={pose} hl={hl} fillAlt={[2000, 14000]} /> : <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 32%, rgba(255,176,0,0.10), rgba(5,5,5,0) 55%), #050505'}} />}
    {img ? <Img src={staticFile(`kvmock/${img.src}`)} style={{position: 'absolute', left: (1080 - img.w) / 2, top: img.top, width: img.w, transform: `rotate(${img.rot ?? 0}deg)`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.7))'}} /> : null}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.35) 0px, rgba(5,5,5,0) 420px, rgba(5,5,5,0) 760px, rgba(5,5,5,0.92) 1080px, #050505 1500px)'}} />
    <div style={{position: 'absolute', left: 80, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={AMBER} />
    </div>
    <div style={{position: 'absolute', right: 64, top: 300}}>
      <SeriesLabel tag={{series: 'RADAR', topic}} />
    </div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 1040}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: LABEL}}>{kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: bigSize, lineHeight: 0.92, letterSpacing: -8, color: C.ink, marginTop: 10}}>{big}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, lineHeight: 1.1, letterSpacing: -1, color: C.ink, marginTop: 18}}>{sub}</div>
    </div>
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
const a = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const COVERS: CoverSpec[] = [
  {pose: {lat: -0.6, lon: 112.4, alt: 5200, tilt: 8}, hl: {'seasia_idn.png': 0.25}, kicker: 'KERAJAAN, 16 OKT', big: a('TIADA'), sub: 'syarikat sawit Malaysia terbabit', topic: 'Jerebu', bigSize: 230},
  {img: {src: 'box.png', w: 620, top: 540, rot: -4}, kicker: 'SEKOLAH NILAI DAN TAMPIN', big: a('TEPUNG'), sub: 'isi bungkusan misteri itu', topic: 'Sekolah', bigSize: 210},
  {img: {src: 'receipt.png', w: 700, top: 540, rot: 3}, kicker: 'IMF, 15 OKT', big: <>GST {a('BALIK?')}</>, sub: 'siapa cakap apa sejak Ogos', topic: 'Cukai', bigSize: 190},
  {pose: {lat: 1.6, lon: 103.9, alt: 900, tilt: 10}, hl: {'seasia_malaysia.png': 0.3}, kicker: 'PASIR GUDANG, IPU 24 JAM', big: a('208'), sub: 'sangat tidak sihat', topic: 'Jerebu', bigSize: 300},
  {pose: {lat: 2.3, lon: 112.8, alt: 2600, tilt: 10}, hl: {'seasia_malaysia.png': 0.3}, kicker: 'DUN SARAWAK, 15 OKT', big: <>{a('62')} lawan 1</>, sub: 'Chong Chieng Jen digantung', topic: 'Sarawak', bigSize: 170},
  {pose: {lat: 5.75, lon: 100.55, alt: 900, tilt: 10}, hl: {'seasia_malaysia.png': 0.2}, kicker: 'MAHKAMAH GURUN, 15 OKT', big: a('14'), sub: 'dituduh bunuh remaja 19 tahun', topic: 'Mahkamah', bigSize: 300},
];

export const KV_MOCK_S = 2 + COVERS.length;
export const KvMock: React.FC = () => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Sequence durationInFrames={fps}>
        <AfterOpen />
      </Sequence>
      <Sequence from={fps} durationInFrames={fps}>
        <AfterMap />
      </Sequence>
      {COVERS.map((c, i) => (
        <Sequence key={i} from={(2 + i) * fps} durationInFrames={fps}>
          <CoverCard {...c} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
