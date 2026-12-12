// On-screen layers for RADAR Harimau Sungai Siput (20 Nov 2026): the three-date rail, the claims board, the facts beat with the
// credited paw print, the advice card and the closing board. Every string traces to research/radar_harimausiput_facts.md.
// Sensitive: no names, no carcass, no victim photo, no injury detail.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export {life, readS, wordsOf};
const DIM = '#4A4944';
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

export const ASK = 'Apa patut dibuat untuk penduduk Kampung Bawong?'; // user's line, word for word (20 Nov)
export const PREMISE = ['Lebih 500 penduduk.', 'Dianggarkan 80 hingga 90 peratus cari rezeki dari hasil hutan, lapor Sinar Harian.'];

export const S = {
  l1: 'Isnin 21 Sep: lelaki Orang Asli, 42, maut di Pos Perwor.',
  l2: 'Rabu 18 Nov: lelaki Orang Asli, 65, maut dekat Kampung Bawong.',
  l3: 'Khamis 19 Nov, 1.30 pagi: Perhilitan tembak harimau.',
  facts2: 'Pemeriksaan awal: taring bawah kiri tiada, taring lain tumpul. Hasil bedah siasat belum diumumkan.',
  advice: 'Jangan masuk hutan seorang diri. Elak awal pagi dan lewat petang. Jangan dekati atau kejar harimau.',
  hotline: '1-800-88-5151',
  knownA: 'Dua kematian dalam dua bulan. Harimau ditembak 19 Nov.',
  unknown: 'Keputusan bedah siasat. Sama ada harimau yang sama.',
};

// ---------- timeline helpers ----------
export const HERO_L = [3.2, 3.2, 3.2]; // ~3 words/s, trimmed 20 Nov
export const HERO_S = Math.round((HERO_L[0] + HERO_L[1] + HERO_L[2] + 0.2) * 20) / 20;
export const FACTS_S = 5.6;
export const ADVICE_S = 5.6;
export const CLAIMS_S = 9.5;

// ---------- the rail: three dates, amber bar drawn left to right with the lines ----------
const RAIL_Y = 540;
const RX0 = 150;
const RX1 = 842;
const NODES = [{name: 'ISNIN', date: '21 SEP'}, {name: 'RABU', date: '18 NOV'}, {name: 'KHAMIS', date: '19 NOV', note: '1.30 PAGI'}];
const nx = (i: number) => RX0 + ((RX1 - RX0) * i) / 2;
const KICK = ['THE STAR, 23 SEP', 'SINAR HARIAN, BERNAMA, 19 NOV', 'SINAR HARIAN, UTUSAN, RTM, 20 NOV'];

export const HeroBeat: React.FC<{T: number}> = ({T}) => {
  const a = [0.1, 0.1 + HERO_L[0], 0.1 + HERO_L[0] + HERO_L[1]];
  const ends = [a[1], a[2], HERO_S];
  const k = life(T, 0, HERO_S, 0.4, 0.3);
  if (k <= 0) return null;
  const steps = prog(T, a[1], a[1] + 0.8, ARRIVE) + prog(T, a[2], a[2] + 0.8, ARRIVE);
  const barW = (RX1 - RX0) * (steps / 2);
  const lit = (i: number) => (i === 0 ? T > a[0] : T > a[i] - 0.02);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: RX0, top: RAIL_Y - 1.5, width: RX1 - RX0, height: 3, background: DIM}} />
      <div style={{position: 'absolute', left: RX0, top: RAIL_Y - 3, width: barW, height: 6, background: AMBER}} />
      {NODES.map((n, i) => (
        <div key={n.name}>
          <div style={{position: 'absolute', left: nx(i) - 13, top: RAIL_Y - 13, width: 26, height: 26, background: lit(i) ? AMBER : DIM, border: `3px solid ${lit(i) ? AMBER : '#6D6C66'}`, boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: nx(i) - 80, width: 160, top: RAIL_Y - 64, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: lit(i) ? INK : LBL}}>{n.name}</div>
          <div style={{position: 'absolute', left: nx(i) - 80, width: 160, top: RAIL_Y + 24, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: lit(i) ? AMBER : LBL}}>{n.date}</div>
          {n.note ? <div style={{position: 'absolute', left: nx(i) - 80, width: 160, top: RAIL_Y + 54, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: lit(i) ? AMBER : LBL}}>{n.note}</div> : null}
        </div>
      ))}
      {[S.l1, S.l2, S.l3].map((s, i) => {
        const v = life(T, a[i] + 0.05, ends[i], 0.35, 0.25);
        if (v <= 0) return null;
        const [head, ...rest] = s.split(': ');
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: X0, top: 645, ...kick, fontSize: 22, opacity: v}}>{KICK[i]}</div>
            <div style={{position: 'absolute', left: X0, top: 685, width: 770, ...said, ...rise(v)}}>
              {amber(head + ':')} {rest.join(': ')}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- claims board ----------
const ROWS: {claim: string; who: string; status: string; tone: 'amber' | 'ink'}[] = [
  {claim: 'Kematian, 18 Nov', who: 'ADUN Lintang, Tok Batin, Ahli Parlimen', status: 'DISAHKAN BEBERAPA PIHAK', tone: 'amber'},
  {claim: 'Harimau agresif, ditembak 19 Nov', who: 'Perhilitan, bagi mempertahankan diri', status: 'KENYATAAN PERHILITAN SAHAJA', tone: 'ink'},
  {claim: 'Harimau yang sama', who: 'Perhilitan, dipercayai', status: 'BELUM DISAHKAN', tone: 'ink'},
];
const MASTS = ['RTM', 'Bernama', 'Sinar Harian', 'Utusan', 'FMT', 'The Vibes'];
export const ClaimsBoard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const T = t - from;
  const col = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: LBL} as const;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick}}>SIAPA KATA APA</div>
      {ROWS.map((r, i) => {
        const v = life(T, 0.2 + i * 1.1, 99, 0.4, 0.01);
        const y = 470 + i * 172;
        return (
          <div key={r.claim} style={{position: 'absolute', left: X0, top: y, width: 790, borderTop: `2px solid ${DIM}`, paddingTop: 14, ...rise(v)}}>
            <div style={{...said, fontSize: 40}}>{r.claim}</div>
            <div style={{...col, marginTop: 8}}>KATA: <span style={{color: INK}}>{r.who}</span></div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, marginTop: 10, color: r.tone === 'amber' ? AMBER : INK, }}>
              {r.status}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 1000, width: 790, ...rise(life(T, 3.9, 99, 0.4, 0.01))}}>
        <div style={{...col, color: LBL}}>LAPORAN YANG PAKSI BACA PENUH</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px 18px', marginTop: 8}}>
          {MASTS.map((m) => (
            <span key={m} style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: INK, letterSpacing: -0.3}}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------- facts beat with the credited paw print ----------
export const FactsBeat: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick}}>KATA PERHILITAN, 19 DAN 20 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: 300, height: 350, overflow: 'hidden', border: `3px solid ${INK}`, ...rise(life(T, 0.2, 99, 0.4, 0.01), 10)}}>
        <Img src={staticFile('radar/harimausiput/paw.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 842, width: 300, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.25, color: LBL, opacity: life(T, 0.4, 99, 0.4, 0.01)}}>
        TAPAK KAKI HARIMAU. FOTO: FB MOHD ZOLKAFLY HARUN, LAPOR SINAR HARIAN DAN BERNAMA
      </div>
      <div style={{position: 'absolute', left: X0 + 340, top: 480, width: 440, height: 400, display: 'flex', flexDirection: 'column', gap: 36}}>
        <div style={{...said, fontSize: 38, color: INK, ...rise(life(T, 0.4, 99, 0.4, 0.01))}}>Pemeriksaan awal: taring bawah kiri tiada, taring lain tumpul.</div>
        <div style={{...said, fontSize: 38, ...rise(life(T, 1.9, 99, 0.4, 0.01))}}>{amber('Hasil bedah siasat belum diumumkan.')}</div>
      </div>
    </div>
  );
};

// ---------- advice + hotline ----------
export const AdviceBeat: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick}}>NASIHAT PERHILITAN, 23 SEP DAN 20 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: 790, ...said, ...rise(life(T, 0.2, 99, 0.4, 0.01))}}>{S.advice}</div>
      <div style={{position: 'absolute', left: X0, top: 860, ...kick, opacity: life(T, 1.8, 99, 0.4, 0.01)}}>JIKA NAMPAK HARIMAU, LAPOR</div>
      <div style={{position: 'absolute', left: X0, top: 900, fontFamily: SANS, fontWeight: 800, fontSize: 96, letterSpacing: -1.5, color: AMBER, fontVariantNumeric: 'tabular-nums', ...rise(life(T, 1.8, 99, 0.4, 0.01))}}>{S.hotline}</div>
    </div>
  );
};

// ---------- closing board over an opaque band (the engine's placeholder summary sits underneath) ----------
const BAND: [number, number] = [440, 1420];
export const ClosingBoard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = prog(t, from - 0.2, from + 0.1, ARRIVE); // stays solid to the last frame: no ghost of the placeholder summary
  if (k <= 0) return null;
  const T = t - from;
  const lab: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: BAND[0], height: BAND[1] - BAND[0], background: 'linear-gradient(180deg, rgb(5,5,5) 0, rgb(5,5,5) 88%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: X0, top: 520, width: 790, ...rise(life(T, 0.3, 99, 0.5, 0.01))}}>
        <div style={{...lab, color: LBL}}>KAMPUNG BAWONG</div>
        <div style={{...said, fontSize: 44, marginTop: 12}}>{PREMISE[0]} {PREMISE[1]}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 900, width: 790, ...said, fontSize: 56, ...rise(life(T, 2.0, 99, 0.5, 0.01))}}>
        {ASK.slice(0, -1)}
        {amber('?')}
      </div>
    </div>
  );
};
