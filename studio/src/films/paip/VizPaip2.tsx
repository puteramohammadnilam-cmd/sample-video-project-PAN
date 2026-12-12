import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {Karaoke, Sub} from '../../components/clip/Karaoke';
import {Cover} from '../../components/silent/Cover';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';
import MAP from '../jerebu/map.json';

// 2D graphics for FOKUS Paip, chapters 3 and 4 (claims: research/fokus_paip_facts.md).

const PAPER = '#D8D6CF';

// ---------- P07: cancelled, but the loan stays (Anwar, Dewan Rakyat, 3 Nov 2026) ----------
export const Owed: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 700, width: 830, ...card, borderColor: AMBER, padding: '18px 26px', ...rise(prog(t, 0.6, 1, ARRIVE))}}>
        <div style={{...kick, fontSize: 22, color: AMBER}}>BAYARAN BALIK KEPADA CHINA EXIM BANK</div>
        <div style={{...big(110, AMBER), letterSpacing: -3, marginTop: 4}}>RM8 bilion</div>
        <div style={{...big(36), fontWeight: 700, marginTop: 6, lineHeight: 1.14}}>Kena teruskan sebab ada jaminan kerajaan, kata Anwar.</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1030, width: 830, ...rise(prog(t, 4, 4.4, ARRIVE))}}>
        <div style={{...kick, fontSize: 22, color: C.ink}}>CUBA RUNDING, TAK BERHASIL, KATA ANWAR</div>
        <div style={{...big(40), marginTop: 6}}>Mahathir, Muhyiddin, Ismail Sabri</div>
      </div>
      <Src text="ANWAR IBRAHIM, DEWAN RAKYAT, 3 NOV 2026" y={1200} k={prog(t, 4.2, 4.6)} />
    </>
  );
};

// ---------- P12: RM8b splits, to scale ----------
export const VOICE_AT = 5.8;
const C1_S = 2.0;
const C2_S = 3.85;
const C2_AT = VOICE_AT + C1_S + 0.1;
export const SPLIT_S = C2_AT + C2_S + 0.5;
const CHUNKS_C: Sub[][] = [
  [['Jadi', VOICE_AT], ['5', VOICE_AT + 0.32, true], ['bilion', VOICE_AT + 0.62, true], ['daripada', VOICE_AT + 1], ['8.', VOICE_AT + 1.28]],
  [['1', C2_AT, true], ['bilion', C2_AT + 0.3, true], ['itu', C2_AT + 0.74], ['memang', C2_AT + 0.92], ['hilang', C2_AT + 1.62, true], ['awang-awangan.', C2_AT + 2.6, true]],
];
export const Split: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const {at, fps} = useBeat();
  const x = 72;
  const w = 830;
  const whole = prog(t, 0.3, 1.2, CAMERA);
  const part = prog(t, 3, 3.9, ARRIVE);
  const gap = 18 * part;
  const w5 = (w * 5) / 8 - gap / 2;
  const w3 = (w * 3) / 8 - gap / 2;
  const y = 680;
  const card2 = prog(t, VOICE_AT - 0.3, VOICE_AT, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: part > 0 ? w5 : w * whole, height: 96, background: part > 0 ? PAPER : GREY}} />
      <div style={{position: 'absolute', left: x + w5 + gap, top: y, width: part > 0 ? w3 : 0, height: 96, background: AMBER, opacity: part}} />
      {part < 1 ? <div style={{position: 'absolute', left: x, top: y + 110, ...big(64), opacity: prog(t, 0.3, 0.7, ARRIVE) * (1 - part)}}>RM8 bilion</div> : null}
      <div style={{position: 'absolute', left: x, top: y + 110, width: w5, ...rise(part)}}>
        <div style={{...big(60, PAPER)}}>RM5 bilion</div>
        <div style={{...big(30), fontWeight: 700, marginTop: 2, lineHeight: 1.12}}>Jadi pembiayaan projek air</div>
      </div>
      <div style={{position: 'absolute', left: x + w5 + gap, top: y + 110, width: w3, ...rise(part)}}>
        <div style={{...big(60, AMBER)}}>RM3 bilion</div>
        <div style={{...big(30), fontWeight: 700, marginTop: 2, lineHeight: 1.12}}>Kerugian</div>
      </div>
      <div style={{position: 'absolute', left: x, top: 950, width: 400, height: 225, overflow: 'hidden', border: `3px solid ${AMBER}`, boxSizing: 'border-box', background: '#000', ...rise(card2)}}>
        <Sequence from={Math.round(at(id, VOICE_AT))} durationInFrames={Math.round(C1_S * fps)} layout="none">
          <OffthreadVideo src={staticFile('paip/clips/c1.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
        <Sequence from={Math.round(at(id, C2_AT))} durationInFrames={Math.round(C2_S * fps)} layout="none">
          <OffthreadVideo src={staticFile('paip/clips/c2.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
      </div>
      <Karaoke t={t} chunks={CHUNKS_C} x={492} y={950} w={420} size={46} />
      <Src text="ANWAR, 3 NOV 2026. KENYATAAN MOF, 30 OKT 2026" y={1200} k={prog(t, 3.6, 4)} />
    </>
  );
};

// ---------- P13: what nobody has said about the RM5b ----------
const ASKED: string[] = ['Siapa bayar balik pinjaman', 'Kadar faedah', 'Tempoh bayar balik'];
export const STAMP_AT = [2.4, 3, 3.6];
export const NotSaid: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, width: 830, ...rise(prog(t, 0.2, 0.6, ARRIVE))}}>
        <div style={{...kick, fontSize: 22, color: AMBER}}>KATA ANWAR, VIA THE MALAYSIA PRESS</div>
        <div style={{...big(38), fontWeight: 700, marginTop: 6, lineHeight: 1.14}}>"mendapat balik nilai RM5 bilion dalam bentuk pembiayaan"</div>
      </div>
      {ASKED.map((row, i) => {
        const k = prog(t, 1.5 + i * 0.3, 1.9 + i * 0.3, ARRIVE);
        const s = prog(t, STAMP_AT[i], STAMP_AT[i] + 0.2, ARRIVE);
        return (
          <div key={row} style={{position: 'absolute', left: 72, top: 880 + i * 112, width: 830, height: 96, ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', ...rise(k)}}>
            <div style={{...big(36)}}>{row}</div>
            <div style={{...big(32, C.bg), background: AMBER, padding: '4px 12px', whiteSpace: 'nowrap', opacity: s, transform: `scale(${1.2 - 0.2 * s})`}}>TAK DISEBUT</div>
          </div>
        );
      })}
      <Src text="DALAM KENYATAAN MOF 30 OKT DAN LAPORAN 3 NOV YANG KAMI BACA" y={1230} k={prog(t, 4, 4.4)} />
    </>
  );
};

// ---------- P14: where the water goes (MoF, 30 Okt) ----------
type LL = [number, number];
const zoomProj = (s: number, ox: number, oy: number) => ([lat, lon]: LL) => ({x: ox + (lon - MAP.proj.lon0) * MAP.proj.k * s, y: oy + (MAP.proj.lat1 - lat) * MAP.proj.k * s});
const Tag: React.FC<{x: number; y: number; k: number; big1: string; small: string; amber?: boolean}> = ({x, y, k, big1, small, amber}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, background: 'rgba(5,5,5,0.86)', padding: '8px 12px', ...rise(k)}}>
    <div style={{...big(36, amber ? AMBER : C.ink)}}>{big1}</div>
    <div style={{...big(26), fontWeight: 700, lineHeight: 1.1, marginTop: 2}}>{small}</div>
  </div>
);
export const Water: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const s = 2.6;
  const ox = -35;
  const oy = 263;
  const P = zoomProj(s, ox, oy);
  const sungai = P([4.72, 100.95]);
  const merah = P([5.03, 100.66]);
  const pg = P([5.38, 100.3]);
  const go = prog(t, 0.8, 2.4, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 650, width: W, height: 620, overflow: 'hidden'}}>
        <svg width={W} height={620} viewBox={`0 650 ${W} 620`} style={{display: 'block'}}>
          <g transform={`translate(${ox} ${oy}) scale(${s})`} opacity={prog(t, 0.05, 0.5)}>
            {Object.entries(MAP.states).map(([n, p]) => (
              <path key={n} d={p as string} fill={n === 'Perak' || n === 'Penang' ? '#33322E' : '#1C1C1A'} stroke="#55544F" strokeWidth={0.7} />
            ))}
          </g>
          <line x1={sungai.x} y1={sungai.y} x2={sungai.x + (merah.x - sungai.x) * go} y2={sungai.y + (merah.y - sungai.y) * go} stroke={AMBER} strokeWidth={7} strokeDasharray="14 10" />
          {[sungai, merah, pg].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={10} fill={C.ink} opacity={prog(t, 0.5 + i * 0.5, 0.9 + i * 0.5)} />
          ))}
        </svg>
      </div>
      <div style={{position: 'absolute', left: sungai.x + 18, top: sungai.y - 18, ...big(30), opacity: prog(t, 0.5, 0.9), background: 'rgba(5,5,5,0.8)', padding: '0 6px'}}>Sungai Perak</div>
      <div style={{position: 'absolute', left: merah.x + 18, top: merah.y - 36, ...big(30), opacity: prog(t, 1, 1.4), background: 'rgba(5,5,5,0.8)', padding: '0 6px'}}>Empangan Bukit Merah</div>
      <div style={{position: 'absolute', left: pg.x + 18, top: pg.y - 30, ...big(30), opacity: prog(t, 1.5, 1.9), background: 'rgba(5,5,5,0.8)', padding: '0 6px'}}>Pulau Pinang</div>
      <Tag x={620} y={1060} k={prog(t, 2.6, 3, ARRIVE)} big1="700 juta liter" small="sehari, utara Perak" amber />
      <Tag x={620} y={1168} k={prog(t, 3.1, 3.5, ARRIVE)} big1="300 juta liter" small="sehari, Pulau Pinang" amber />
      <Src text="MOF, 30 OKT. THE STAR, 20 OKT 2026. GARIS ILUSTRASI" y={1280} k={prog(t, 2.6, 3)} />
    </>
  );
};

// ---------- P15: RM3b, per person ----------
export const PerHead: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 720, ...kick, fontSize: 24, color: C.ink, opacity: prog(t, 0.2, 0.5)}}>RM3 BILION BAGI 34.4 JUTA PENDUDUK</div>
      <div style={{position: 'absolute', left: 72, top: 770, ...big(240, AMBER), letterSpacing: -8, ...rise(prog(t, 1.6, 2.1, ARRIVE))}}>RM87</div>
      <div style={{position: 'absolute', left: 72, top: 1030, ...big(40), ...rise(prog(t, 2.2, 2.6, ARRIVE))}}>Seorang, ikut kiraan PAKSI</div>
      <Src text="PENDUDUK: DOSM, PERTENGAHAN 2026" y={1270} k={prog(t, 2.2, 2.6)} />
    </>
  );
};

// ---------- P16: what the record shows ----------
const REC: {k: string; v: string; amber?: boolean}[] = [
  {k: 'JUL 2018', v: 'SPRM serbu pejabat dan rampas dokumen.'},
  {k: 'SEKARANG', v: 'Hasil siasatan tu tak kami jumpa.'},
  {k: 'SEKARANG', v: 'Pertuduhan atas kontrak paip ni pun tak kami jumpa.', amber: true},
];
export const Record: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      {REC.map((r, i) => (
        <div key={r.v} style={{position: 'absolute', left: 72, top: 700 + i * 170, width: 830, ...card, borderColor: r.amber ? AMBER : '#3A3A37', padding: '16px 24px', ...rise(prog(t, 0.3 + i * 1.5, 0.7 + i * 1.5, ARRIVE))}}>
          <div style={{...kick, fontSize: 20, color: r.amber ? AMBER : GREY}}>{r.k}</div>
          <div style={{...big(38), fontWeight: 700, marginTop: 6, lineHeight: 1.14}}>{r.v}</div>
        </div>
      ))}
      <Src text="MALAYSIAKINI, THE EDGE, 2018. CARIAN PAKSI, 3 NOV 2026" y={1270} k={prog(t, 3.4, 3.8)} />
    </>
  );
};

// ---------- P17: the premise above the question ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      RM8.3 bilion dibayar, kerja dilaporkan 13%, dan kerugian kini RM3 bilion, kata Anwar.
    </div>
  );
};

// ---------- cover ----------
export const PaipCover: React.FC = () => (
  <Cover
    photo={{src: 'paip/anwar_cover.jpg', credit: 'Rakaman: Parlimen Malaysia via Astro AWANI', focusX: 740, scale: 1.3, top: 170}}
    kicker="Dewan Rakyat, 3 Nov 2026"
    pre="Dua paip batal, kerja dilaporkan 13%, dah dibayar"
    lines={['RM8.3 BILION']}
  />
);
