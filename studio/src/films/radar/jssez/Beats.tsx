// On-screen layers for RADAR jssez (Fri 27 Nov 2026): launch of the JS-SEZ master plan postponed again.
// Facts: research/radar_jssez_facts.md + verbatim checks in research/plan_jssez.md. Fable fixes (binding): research/plan_jssez_advisor.md:
// "ditangguh lagi / sekali lagi" (not a count), name the actor, minister's line without quote marks (translated), "Jumaat 27 Nov"
// (never "hari ini"), no party names, no "jawab", RM88.83 bilion caption only, "di Johor" not "di selatan Johor".
// Timeline: 30 Mac 2026 (asal) -> ditangguh, keputusan Kabinet 17 Mac (Sinar) -> Disember, oleh PM Malaysia dan Singapura
// (Akmal, Julai: RTM; MB 27 Nov reported speech: "ditangguhkan kepada Disember ini") -> MB 27 Nov: tahun ini belum dapat dilaksana,
// tarikh baharu belum ditetapkan -> Akmal 27 Nov (statement to Bernama, FMT 12:48): dijangka awal tahun depan.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const S = {
  mapK: 'APA ITU JS-SEZ?',
  map: 'Ini Zon Ekonomi Khas Johor-Singapura, yang dimeterai Januari 2025.',
  mapSrc: 'SUMBER: MIDA. PETA ZON: ENTERPRISE SINGAPORE',
  zonesChip: '9 ZON UTAMA DI JOHOR',
  trackK: 'BILA PELAN INDUK DILANCAR?',
  cards: [
    {head: 'TARIKH ASAL', big: '30 MAC', small: '2026', stamp: 'DITANGGUH'},
    {head: 'SASARAN BAHARU', big: 'DISEMBER', small: '2026', stamp: 'DITANGGUH LAGI'},
    {head: 'DIJANGKA', big: 'AWAL', small: '2027', stamp: ''},
  ],
  says: [
    {t: 'Tarikh asal ditangguh selepas keputusan Kabinet pada 17 Mac.', src: 'SUMBER: SINAR HARIAN, 27 NOV'},
    {t: 'Sasaran baharu ialah Disember, dilancar bersama PM Malaysia dan Singapura. Kini ia ditangguh lagi.', src: 'SUMBER: BERITA RTM (2026); MB JOHOR, 27 NOV (SINAR)'},
    {t: 'Menteri Ekonomi kata ia dijangka awal 2027. Tarikh tepat belum diumumkan.', src: 'SUMBER: KENYATAAN KEPADA BERNAMA (FMT, 27 NOV)'},
  ],
  voicesK: 'MB JOHOR DAN MENTERI EKONOMI, 27 NOV',
  voices: [
    {photo: 'jssez/sinar_photo.jpg', focus: '42% 22%', zoom: 1.7, who: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR', text: '“Kita tidak mahu penangguhan ini menyebabkan Johor kehilangan momentum dan peluang pelaburan.”', src: 'SUMBER: DUN JOHOR (SINAR HARIAN). FOTO: SINAR HARIAN'},
    {photo: 'jssez/minister_fix.jpg', focus: '50% 45%', zoom: 1.0, who: 'AKMAL NASRULLAH, MENTERI EKONOMI', text: 'Persiapan pelancaran sudah masuk fasa akhir penyelarasan dengan Singapura.', src: 'SUMBER: KENYATAAN KEPADA BERNAMA (FMT). FOTO: WIKIMEDIA COMMONS'},
  ],
};

// 9 flagship zones (Enterprise Singapore JS-SEZ map, 2025); centres from OpenStreetMap, approximate. Labelled: 2 only (Fable).
export const ZONES: {lat: number; lon: number; label?: string; anchor?: 'left' | 'right'}[] = [
  {lat: 1.7127, lon: 103.5257}, // Sedenak
  {lat: 1.6012, lon: 103.6447}, // Senai-Skudai
  {lat: 1.4523, lon: 103.6145, label: 'ISKANDAR PUTERI', anchor: 'right'},
  {lat: 1.4582, lon: 103.7649, label: 'JOHOR BAHRU'},
  {lat: 1.4953, lon: 103.9207}, // Pasir Gudang
  {lat: 1.3552, lon: 103.5542}, // Tanjung Pelepas dan Tanjung Bin
  {lat: 1.338, lon: 103.5868}, // Forest City
  {lat: 1.541, lon: 104.2643}, // Desaru
  {lat: 1.36, lon: 104.2}, // Pengerang (PIPC), estimate from the ESG map
];

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.35, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const Cite: React.FC<{text: string; k: number; top: number; left?: number; width?: number}> = ({text, k, top, left = X0, width = 856}) => (
  <div style={{position: 'absolute', left, top, width, opacity: k}}>
    <span style={{...small, color: '#D8D6CC', background: 'rgba(5,5,5,0.78)', border: '1px solid rgba(255,255,255,0.22)', padding: '4px 10px', display: 'inline-block'}}>{text}</span>
  </div>
);
const Tag: React.FC<{x: number; y: number; text: string; k: number; tone?: string; anchor?: 'left' | 'right' | 'center'}> = ({x, y, text, k, tone = INK, anchor = 'center'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0'}, 0)`, opacity: k, whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: tone, background: 'rgba(5,5,5,0.82)', padding: '4px 8px'}}>
    {text}
  </div>
);

// ---------- timings (beat seconds) ----------
export const MAP_S = 4.6;
export const ZONE_DOT = 0.16; // one dot every 0.16 s
const sayDur = S.says.map((s) => Math.max(readS(wordsOf(s.t)), 2.8));
export const TRACK = {card: [0.5, 0.5 + sayDur[0], 0.5 + sayDur[0] + sayDur[1]], strike: 1.3, dur: Math.round((0.5 + sayDur[0] + sayDur[1] + sayDur[2] + 0.6) * 20) / 20};
const vDur = S.voices.map((v) => Math.max(readS(wordsOf(v.text)), 3.2));
export const VOICES = {st: [0.4, 0.4 + vDur[0]], dur: Math.round((0.4 + vDur[0] + vDur[1] + 0.5) * 20) / 20};

/** Map beat: the 9 zone dots light one by one, two labels, the zone chip; the sentence sits low over a dark gradient. */
export const ZoneLayer: React.FC<{t: number; proj: Proj; from: number; to: number}> = ({t, proj, from, to}) => {
  const k = life(t, from, to, 0.4, 0.4);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {ZONES.map((z, i) => {
          const p = proj(z.lat, z.lon, 0);
          const zk = prog(T, 0.3 + i * ZONE_DOT, 0.6 + i * ZONE_DOT, ARRIVE);
          return (
            <g key={i} opacity={zk}>
              <circle cx={p.x} cy={p.y} r={18 * zk} fill="rgba(255,176,0,0.18)" stroke={AMBER} strokeWidth={2} />
              <circle cx={p.x} cy={p.y} r={9} fill={AMBER} stroke="#050505" strokeWidth={3} />
            </g>
          );
        })}
      </svg>
      {ZONES.filter((z) => z.label).map((z) => {
        const p = proj(z.lat, z.lon, 0);
        return <Tag key={z.label} x={p.x + (z.anchor === 'right' ? -16 : 0)} y={p.y - (z.anchor ? 58 : 100)} text={z.label as string} k={prog(T, 2.0, 2.4, ARRIVE)} tone={AMBER} anchor={z.anchor ?? 'center'} />;
      })}
      <div style={{position: 'absolute', left: 420, top: 386, ...rise(prog(T, 1.8, 2.3, ARRIVE), 6)}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: '#050505', background: AMBER, padding: '5px 12px'}}>{S.zonesChip}</span>
      </div>
    </div>
  );
};

export const MapText: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, height: 360, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.86) 28%, rgba(5,5,5,0.86) 100%)'}} />
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, textShadow: '0 2px 8px #050505', opacity: prog(T, 0, 0.5, ARRIVE)}}>{S.mapK}</div>
      <div style={{position: 'absolute', left: X0, top: 950, width: 856, ...said, fontSize: 40, ...rise(prog(T, 0.3, 0.8, ARRIVE))}}>{S.map}</div>
      <Cite text={S.mapSrc} k={prog(T, 0.6, 1.1, ARRIVE)} top={1060} />
    </div>
  );
};

// ---------- hero: postponement track (calendar family). Left to right: struck date, struck date, dashed expectation. ----------
/** the one amber phrase inside a white sentence */
const hot = (text: string, phrase: string) => {
  const i = text.indexOf(phrase);
  if (i < 0) throw new Error(`jssez hot: '${phrase}' not in '${text}'`);
  return (
    <>
      {text.slice(0, i)}
      <span style={{color: AMBER}}>{phrase}</span>
      {text.slice(i + phrase.length)}
    </>
  );
};
const CW = 262;
const CG = 32;
const CT = 470;
const CH = 240;
const DateCard: React.FC<{i: number; T: number}> = ({i, T}) => {
  const c = S.cards[i];
  const a = TRACK.card[i];
  const k = prog(T, a, a + 0.45, ARRIVE);
  const expect = i === 2;
  const strike = expect ? 0 : prog(T, a + TRACK.strike, a + TRACK.strike + 0.35, ARRIVE);
  const stamp = expect ? 0 : prog(T, a + TRACK.strike + 0.3, a + TRACK.strike + 0.55, ARRIVE);
  const later = i < 2 ? prog(T, TRACK.card[i + 1], TRACK.card[i + 1] + 0.4, ARRIVE) : 0;
  const x = X0 + i * (CW + CG);
  const bigPx = c.big.length > 6 ? 46 : 58; // DISEMBER fits the card at 46
  return (
    <div style={{position: 'absolute', left: x, top: CT, width: CW, height: CH, opacity: k * (1 - 0.4 * later), transform: `translateY(${(1 - k) * 16}px)`}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', background: expect ? 'rgba(5,5,5,0.6)' : 'rgba(242,240,232,0.96)', border: expect ? `3px dashed ${AMBER}` : 'none'}} />
      <div style={{position: 'absolute', left: 18, top: 16, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: expect ? AMBER : '#4a4a47'}}>{c.head}</div>
      <div style={{position: 'absolute', left: 18, top: 56, fontFamily: SANS, fontWeight: 800, fontSize: bigPx, lineHeight: '70px', letterSpacing: -1.5, color: expect ? AMBER : '#111', whiteSpace: 'nowrap'}}>{c.big}</div>
      <div style={{position: 'absolute', left: 18, top: 126, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: '50px', letterSpacing: -1, color: expect ? AMBER : '#111'}}>{c.small}</div>
      {!expect ? <div style={{position: 'absolute', left: 12, top: 108, width: (CW - 24) * strike, height: 7, background: AMBER, transform: 'rotate(-4deg)', transformOrigin: '0 50%'}} /> : null}
      {!expect ? (
        <div style={{position: 'absolute', right: 12, bottom: 12, opacity: stamp, transform: `scale(${1.25 - 0.25 * stamp})`, transformOrigin: '100% 100%', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: '#050505', background: AMBER, padding: '3px 8px', whiteSpace: 'nowrap'}}>{c.stamp}</div>
      ) : null}
    </div>
  );
};

export const TrackCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const lineK = prog(T, 0.3, TRACK.card[2] + 0.4, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, ...rise(prog(T, 0, 0.5, ARRIVE), 8)}}>{S.trackK}</div>
      {[0, 1].map((g) => (
        <div key={g} style={{position: 'absolute', left: X0 + (g + 1) * CW + g * CG, top: CT + CH / 2 - 2, width: CG * prog(lineK, g * 0.5, g * 0.5 + 0.5), height: 4, background: 'rgba(242,240,232,0.5)'}} />
      ))}
      {S.cards.map((_, i) => (
        <DateCard key={i} i={i} T={T} />
      ))}
      {S.says.map((s, i) => {
        const v = life(T, TRACK.card[i], i < 2 ? TRACK.card[i + 1] : 999, 0.4, 0.3);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 740, width: 856, ...said, ...rise(v)}}>{i === 2 ? hot(s.t, 'awal 2027.') : s.t}</div>
            <Cite text={s.src} k={v} top={930} />
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- voices: two cards, one after the other, latest photos with credit ----------
export const VoiceCards: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, ...rise(prog(T, 0, 0.5, ARRIVE), 8)}}>{S.voicesK}</div>
      {S.voices.map((v, i) => {
        const vk = prog(T, VOICES.st[i], VOICES.st[i] + 0.45, ARRIVE);
        const top = 452 + i * 300;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, ...rise(vk)}}>
            <div style={{position: 'absolute', left: X0, top, width: 190, height: 190, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.22)'}}>
              <Img src={staticFile(v.photo)} style={{width: 190, height: 190, objectFit: 'cover', objectPosition: v.focus, transformOrigin: v.focus, transform: `scale(${v.zoom * (1 + 0.04 * prog(T, VOICES.st[i], to - from))})`, filter: 'grayscale(1) contrast(1.08)'}} /> {/* both speakers in mono: same treatment, and it removes the event-light cast on the minister's photo */}
            </div>
            <div style={{position: 'absolute', left: X0 + 214, top: top - 2, width: 642, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: AMBER}}>{v.who}</div>
            <div style={{position: 'absolute', left: X0 + 214, top: top + 34, width: 642, ...said, fontSize: 38, lineHeight: 1.14}}>{v.text}</div>
            <Cite text={v.src} k={1} top={top + 210} />
          </div>
        );
      })}
    </div>
  );
};
