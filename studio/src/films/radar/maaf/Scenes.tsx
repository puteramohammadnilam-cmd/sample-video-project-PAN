// RADAR Jerebu, 16 Nov 2026: Prabowo's apology to Malaysia and Singapore, in his own voice (Setpres official video of the
// 49th ASEAN Summit plenary, Manila, 15 Nov), and whether the haze is here now (DOE APIMS, same hour one month apart).
// Scenes: (1) the two clips, word-timed English with the Malay translation under the card; (2) the rest of what he said in
// the same speech, numbers rolling; (3) every APIMS station on the peninsula, 16 Okt 7 am flipping to 16 Nov 7 am.
// Claim table: research/radar_maaf_facts.md. Word timings: tools/words.py (medium) on the cut files.
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {RollingNumber} from '../../../components/motion/RollingNumber';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {INK, LBL} from '../hpg/Targets';
import D from './apims.json';

const DARK = '#050505';
const life = (t: number, a: number, b: number, i = 0.3, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const mono = (size: number, color: string): React.CSSProperties => ({fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- 1. his own words ----------
type W = [string, number, boolean?]; // word, start in the file (s), amber
type Sub = {en: W[]; ms: string; msHot?: string};
export const CLIPS = {
  a: {src: 'radar/maaf/clip_maaf.mp4', len: 6.9},
  b: {src: 'radar/maaf/clip_bukan.mp4', len: 4.7},
};
const SUBS_A: Sub[] = [
  {en: [['I', 0.27], ['would', 0.38], ['like', 0.66], ['to', 1.3], ['apologise', 1.6, true]], ms: 'Saya ingin minta maaf', msHot: 'minta maaf'},
  {en: [['to', 2.36], ['my', 3.1], ['neighbouring', 3.32], ['countries,', 3.7]], ms: 'kepada negara jiran saya,'},
  {en: [['Malaysia', 4.68, true], ['and', 5.67], ['Singapore.', 5.88]], ms: 'Malaysia dan Singapura.', msHot: 'Malaysia'},
];
const SUBS_B: Sub[] = [
  {en: [['It', 0.34], ['is', 0.46], ['not', 0.72, true], ['our', 1.78, true], ['fault,', 1.94, true]], ms: 'Ini bukan salah kami,', msHot: 'bukan salah kami'},
  {en: [['but', 2.38], ['once', 2.72], ['again', 2.98], ['we', 3.34], ['apologise.', 3.7, true]], ms: 'tapi sekali lagi kami minta maaf.', msHot: 'minta maaf'},
];

const hot = (text: string, h?: string) => {
  if (!h || !text.includes(h)) return text;
  const [a, b] = text.split(h);
  return (
    <>
      {a}
      <span style={{color: AMBER}}>{h}</span>
      {b}
    </>
  );
};

const Subs: React.FC<{subs: Sub[]; ct: number}> = ({subs, ct}) => {
  const sub = subs.filter((s) => ct >= s.en[0][1] - 0.08).pop();
  if (!sub) return null;
  return (
    <>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.15, color: LBL}}>
        {sub.en.map(([w, at, h], i) => (
          <span key={w + at} style={{color: ct >= at - 0.05 ? (h ? AMBER : INK) : 'rgba(169,168,162,0.45)'}}>
            {w}
            {i < sub.en.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
      <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.08, letterSpacing: -0.8, color: INK, whiteSpace: 'nowrap'}}>{hot(sub.ms, sub.msHot)}</div>
    </>
  );
};

const CARD = {x: 64, y: 436, w: 952, h: 536}; // subtitles end ~1085, clear of the tall text block (~1140)
/** Both clips in one card: a hard cut between them, the card itself never leaves. */
export const Clips: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const end = b + CLIPS.b.len;
  const k = life(t, a, end + 0.15, 0.25, 0.25);
  if (k <= 0) return null;
  const inB = t >= b;
  const at = inB ? b : a;
  const len = inB ? CLIPS.b.len : CLIPS.a.len;
  const push = 1.04 + 0.06 * prog(t, at, at + len, CAMERA); // slow push-in so each take moves
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1130, background: 'rgba(5,5,5,0.86)', opacity: k}} />
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y - 100, width: 760, ...rise(k)}}>
        <div style={mono(24, LBL)}>VIDEO RASMI SEKRETARIAT PRESIDEN INDONESIA</div>
        <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: INK, whiteSpace: 'nowrap'}}>
          Sidang <span style={{color: AMBER}}>ASEAN</span>, Manila, Ahad 15 Nov
        </div>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, opacity: k, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        <Sequence from={Math.round(a * FPS)} durationInFrames={Math.round(CLIPS.a.len * FPS)} layout="none">
          <OffthreadVideo src={staticFile(CLIPS.a.src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '40% 35%'}} />
        </Sequence>
        <Sequence from={Math.round(b * FPS)} durationInFrames={Math.round(CLIPS.b.len * FPS)} layout="none">
          <OffthreadVideo src={staticFile(CLIPS.b.src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '40% 35%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 10px', ...mono(24, DARK)}}>PRABOWO SUBIANTO, PRESIDEN INDONESIA</div>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y + CARD.h + 16, width: CARD.w, opacity: k}}>
        <Subs subs={inB ? SUBS_B : SUBS_A} ct={t - at} />
      </div>
    </>
  );
};

// ---------- 2. the rest of the same speech ----------
export const BOARD_AT = {elnino: 0.3, rows: [1.7, 2.7, 3.7]};
const ROWS: {n: number; digits: number; text: string}[] = [
  {n: 17, digits: 2, text: 'konsesi syarikat dibatalkan'},
  {n: 11, digits: 2, text: 'syarikat didakwa'},
  {n: 104, digits: 3, text: 'syarikat disiasat polis'},
];
export const Board: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1130, background: 'rgba(5,5,5,0.84)'}} />
      <div style={{position: 'absolute', left: 64, top: 372, width: 760}}>
        <div style={mono(24, LBL)}>DALAM UCAPAN YANG SAMA</div>
        <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK}}>Kata Prabowo:</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 488, width: 900, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.08, letterSpacing: -0.8, color: INK, ...rise(prog(s, BOARD_AT.elnino, BOARD_AT.elnino + 0.4, ARRIVE))}}>
        El Nino <span style={{color: AMBER}}>paling teruk dalam 50 tahun.</span>
      </div>
      {ROWS.map((r, i) => {
        const at = BOARD_AT.rows[i];
        const rk = prog(s, at, at + 0.4, ARRIVE);
        const roll = prog(s, at, at + 0.7, CAMERA);
        return (
          <div key={r.text} style={{position: 'absolute', left: 64, top: 650 + i * 140, width: 900, height: 124, display: 'flex', alignItems: 'center', borderTop: `2px solid rgba(242,240,232,0.25)`, ...rise(rk)}}>
            <div style={{width: 250, display: 'flex', fontFamily: SANS, fontWeight: 800, fontSize: 104, letterSpacing: -3, color: AMBER}}>
              {roll < 1 ? <RollingNumber value={r.n * roll} digits={r.digits} size={104} color={AMBER} /> : r.n}
            </div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.05, color: INK}}>{r.text}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 3. every APIMS station, the same hour one month apart ----------
type Row = [string, string, number, number, number | null, number | null, string];
const ROWS_D = (D as unknown as {rows: Row[]}).rows;
export const COUNT = {okt: ROWS_D.filter((r) => (r[4] ?? 0) > 100).length, nov: ROWS_D.filter((r) => (r[5] ?? 0) > 100).length};
const BAND = (v: number) => (v > 300 ? '#E5383B' : v > 200 ? '#F28A1F' : v > 100 ? '#F2C230' : v > 50 ? '#3DBE6B' : '#3D8BFF'); // DOE APIMS colours
const LEGEND: [string, string][] = [['#3D8BFF', 'BAIK'], ['#3DBE6B', 'SEDERHANA'], ['#F2C230', 'TIDAK SIHAT'], ['#F28A1F', 'SANGAT TIDAK SIHAT']];
const CALL: {id: string; side: 'left' | 'right'}[] = [{id: 'CA34J', side: 'right'}, {id: 'CA66J', side: 'left'}]; // Pasir Gudang (Okt high), Tangkak (Nov high)
export const ST_AT = {flip: 2.6, sweep: 0.8};

const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`;
};

export const Stations: React.FC<{t: number; from: number; to: number; proj: Proj}> = ({t, from, to, proj}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const flipK = prog(s, ST_AT.flip, ST_AT.flip + ST_AT.sweep + 0.35, CAMERA);
  const dotK = (lat: number) => prog(s, ST_AT.flip + ((6.6 - lat) / 5.3) * ST_AT.sweep, ST_AT.flip + ((6.6 - lat) / 5.3) * ST_AT.sweep + 0.35, CAMERA); // north to south
  const oldK = 1 - prog(s, ST_AT.flip, ST_AT.flip + 0.4, LEAVE);
  const newK = prog(s, ST_AT.flip + 0.5, ST_AT.flip + 0.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 470, background: 'linear-gradient(180deg, rgba(5,5,5,0.9) 70%, rgba(5,5,5,0))'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {ROWS_D.map((r) => {
          if (r[4] == null && r[5] == null) return null;
          const p = proj(r[2], r[3], 0);
          if (!p.visible) return null;
          const dk = dotK(r[2]);
          const c = mix(BAND(r[4] ?? r[5] ?? 0), BAND(r[5] ?? r[4] ?? 0), dk);
          const pop = 1 + 0.35 * Math.sin(Math.PI * dk);
          return <circle key={r[0]} cx={p.x} cy={p.y} r={15 * pop} fill={c} stroke={DARK} strokeWidth={4} />;
        })}
      </svg>
      {CALL.map(({id, side}) => {
        const r = ROWS_D.find((x) => x[0] === id);
        if (!r) return null;
        const p = proj(r[2], r[3], 0);
        const v = Math.round((r[4] ?? 0) + ((r[5] ?? 0) - (r[4] ?? 0)) * dotK(r[2]));
        const name = r[1].split(',')[0];
        return (
          <div key={id} style={{position: 'absolute', left: side === 'right' ? p.x + 26 : undefined, right: side === 'left' ? 1080 - p.x + 26 : undefined, top: p.y - 30, background: 'rgba(5,5,5,0.88)', padding: '4px 12px', textAlign: side}}>
            <div style={mono(22, LBL)}>{name.toUpperCase()}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1, color: v > 100 ? '#F2C230' : INK}}>{v}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 300, width: 740}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: -1, color: INK, ...rise(prog(s, 0, 0.4, ARRIVE))}}>Jerebu masih ada?</div>
        <div style={{position: 'relative', height: 110, marginTop: 6}}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: oldK * prog(s, 0.4, 0.8, ARRIVE), transform: `translateX(${-60 * (1 - oldK)}px)`}}>
            <div style={mono(24, LBL)}>16 OKT, 7 PAGI, SELURUH NEGARA</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: '#F2C230'}}>{COUNT.okt} stesen tidak sihat</div>
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: newK, transform: `translateX(${60 * (1 - newK)}px)`}}>
            <div style={mono(24, AMBER)}>PAGI INI, 16 NOV, 7 PAGI, SELURUH NEGARA</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: INK}}>Tiada stesen tidak sihat</div>
          </div>
        </div>
      </div>
      {/* legend in the empty South China Sea, east of the coast dots and below the tag chip */}
      <div style={{position: 'absolute', left: 736, top: 560, display: 'flex', flexDirection: 'column', gap: 10, opacity: prog(s, 0.6, 1.0, ARRIVE) * (0.6 + 0.4 * flipK), background: 'rgba(5,5,5,0.8)', padding: '10px 14px'}}>
        {LEGEND.map(([c, l]) => (
          <div key={l} style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <div style={{width: 18, height: 18, borderRadius: 9, background: c}} />
            <div style={mono(20, INK)}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
