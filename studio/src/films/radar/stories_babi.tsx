// RADAR, 11 Nov 2026: two separate operations on Tuesday 10 Nov seized 110.7 tonnes of pork and chicken (PAKSI sum).
// 1) Kulai, Johor (police GOF Battalion 5, Op Salju Mega, ~7 am, Sri Kulai Industrial Area): 49,048 kg (42,520 kg pork, 6,528 kg
//    chicken) at a frozen-food plant that ran two years without a business licence; 9 of 11 held: the 30-year-old local owner and
//    8 Myanmar workers without valid travel documents; meat from China, Thailand, Brazil and local suppliers, sold to non-Muslim
//    traders in the district, says the police (Kosmo, NST). Not a halal-certificate case.
// 2) DVS Ops Salju and Ops Frozen Fly with JAIS and the police (Selangor and KL): Port Klang 8,562.5 kg pork, Semenyih 7,440 kg
//    pork, Taman Ehsan Industrial Park KL 45,684 kg chicken "disyaki menggunakan sijil halal palsu"; total 61,686.5 kg, RM2.04 juta
//    with a container and two forklifts; Akta Binatang 1953 and Akta Perihal Dagangan 2011 (Bernama 11 Nov 5.32 ptg, Utusan).
// Facts: research/radar_babi_facts.md. No single site and no close dive, so no mission layer (as hujan, fibre). Open: whole Johor
// with the orbit seal, Kulai beat with the Kosmo photo, one move to the Klang Valley (Selangor and KL seals), three DVS sites to
// scale in words, then known/unknown with the halal check at halal.gov.my (decision). Cover B (the post before was A). Kit: tactical.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {stateView, statePatch} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

type LL = [number, number];
const KULAI: LL = [1.657, 103.606]; // Kulai town (OSM); the plant is in Kawasan Perindustrian Sri Kulai, not pinned to a building
const PORT_KLANG: LL = [3.0, 101.391]; // Pelabuhan Klang (OSM)
const SEMENYIH: LL = [2.947, 101.846]; // Semenyih town (OSM)
const TAMAN_EHSAN: LL = [3.221, 101.627]; // Taman Ehsan, Kepong (OSM); DVS: "Taman Ehsan Industrial Park" in Kuala Lumpur

const OPEN = stateView('Johor');
// Kulai beat: drift north of Kulai and down, so Kulai sits at y ~920 under the photo card
const KULAI_VIEW = {lat: 2.62, lon: 103.62, alt: 900, tilt: 0, head: 0}; // Kulai's chip clears the police note under the card
const KV = {lat: 3.08, lon: 101.62, alt: 300, tilt: 0, head: 0}; // ~700 px/deg: Port Klang, Semenyih and Taman Ehsan all in the band

const KULAI_AT = 2.8; // whole-Johor seal 0.15 to 2.75 on a still map (calm intro)
const KULAI_S = 6.2; // photo + 2 lines (12 words) + police note (6 words)
const MOVE: [number, number] = [KULAI_AT + KULAI_S, KULAI_AT + KULAI_S + 3.2]; // Johor to the Klang Valley, one slow move
const SEALS_TO = MOVE[1] + 2.6; // Selangor and KL seals on the still landing, before the sites (they share the band)
const KV_FROM = SEALS_TO - 0.2;
const KV_S = 6.0; // three sites (12 words) + the halal note (6 words)
const SUM_FROM = KV_FROM + KV_S + 0.1;

const ASK = 'Siapa patut pastikan ayam di pasaran halal?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Status halal boleh disemak di halal.gov.my.', src: 'JAKIM, DIBACA 11 NOV'}], // the viewer's own check (decision context)
  unknown: ['Ke mana ayam ini diedarkan.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 1.0; // the question stays ≥ 6 s after it finishes typing (reading-time rule)
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: INK};

const HeadChip: React.FC<{text: string; k: number}> = ({text, k}) => (
  <div style={{position: 'absolute', left: 64, top: 392, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,0.86)', padding: '8px 14px', ...rise(k, 8)}}>
    <span style={{width: 18, height: 18, borderRadius: 9, background: AMBER}} />
    <span style={kick}>{text}</span>
  </div>
);

// ---------- Kulai: the plant, in Kosmo's photo of the raid ----------
const CARD_Y = 448;
const CARD_H = 400;
const KulaiScene: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, KULAI_AT, MOVE[0] + 0.2);
  if (k <= 0) return null;
  const s = t - KULAI_AT;
  const p = proj(KULAI[0], KULAI[1]);
  const pin = prog(s, 2.0, 2.4, ARRIVE); // after the 2.4 s move, once Kulai has cleared the card and the police note
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <HeadChip text="KULAI, JOHOR. SELASA 10 NOV" k={prog(s, 0.0, 0.3, ARRIVE)} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <circle cx={p.x} cy={p.y} r={10} fill={AMBER} opacity={pin} />
        <circle cx={p.x} cy={p.y} r={10 + 26 * prog(s % 1.6, 0, 1.6)} fill="none" stroke={AMBER} strokeWidth={3} opacity={pin * (1 - prog(s % 1.6, 0, 1.6))} />
      </svg>
      <div style={{position: 'absolute', left: p.x + 22, top: p.y - 26, ...rise(pin, 8)}}>
        <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>KULAI</div>
        <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: '3px 10px'}}>49 TAN</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y, width: W0, height: CARD_H, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', ...rise(prog(s, 0.6, 1.0, ARRIVE), 16)}}>
        <Img src={staticFile('radar/babi/kulai_kosmo.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%', transform: `scale(${1.04 + 0.06 * prog(s, 0.6, KULAI_S)})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '70px 24px 16px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.92) 40%)', fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.12, color: INK}}>
          <div style={rise(prog(s, 1.2, 1.6, ARRIVE), 8)}>Kilang tanpa lesen, <span style={{color: AMBER}}>2 tahun</span>.</div>
          <div style={rise(prog(s, 2.6, 3.0, ARRIVE), 8)}>Pemilik dan <span style={{color: AMBER}}>8 warga Myanmar</span> ditahan.</div>
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: 'rgba(5,5,5,0.8)', padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>GAMBAR: KOSMO</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: CARD_Y + CARD_H + 12, width: W0, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, ...rise(prog(s, 3.8, 4.2, ARRIVE), 6)}}>
        DIJUAL KEPADA PENIAGA BUKAN ISLAM, KATA POLIS
      </div>
    </div>
  );
};

// ---------- Klang Valley: DVS's three sites, weights in tonnes ----------
type Site = {name: string; note: string; at: LL; x: number; y: number; t0: number; hot?: boolean};
const SITES: Site[] = [
  {name: 'PELABUHAN KLANG', note: '8.6 TAN BABI', at: PORT_KLANG, x: X0, y: 820, t0: 0.2},
  {name: 'SEMENYIH', note: '7.4 TAN BABI', at: SEMENYIH, x: 640, y: 840, t0: 0.6},
  {name: 'TAMAN EHSAN, KL', note: '45.7 TAN AYAM', at: TAMAN_EHSAN, x: X0, y: 540, t0: 1.0, hot: true}, // under its point: the leader rises from the chip's top edge
];
const KvScene: React.FC<OverlayProps> = ({t, proj}) => {
  const from = KV_FROM;
  const k = life(t, from, SUM_FROM);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <HeadChip text="SERBUAN DVS, SELASA 10 NOV" k={prog(s, 0.0, 0.3, ARRIVE)} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {SITES.map((it) => {
          const p = proj(it.at[0], it.at[1]);
          const a = prog(s, it.t0, it.t0 + 0.4, ARRIVE);
          return (
            <g key={it.name} opacity={a}>
              <line x1={it.x + 24} y1={p.y < it.y ? it.y : it.y + 24} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
              <circle cx={p.x} cy={p.y} r={it.hot ? 10 : 7} fill={it.hot ? AMBER : '#fff'} />
            </g>
          );
        })}
      </svg>
      {SITES.map((it) => (
        <div key={it.name} style={{position: 'absolute', left: it.x, top: it.y, ...rise(prog(s, it.t0, it.t0 + 0.4, ARRIVE), 10)}}>
          <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: it.hot ? 28 : 24, letterSpacing: 2, padding: '5px 14px', display: 'inline-block'}}>{it.name}</div>
          <div />
          <div style={{background: it.hot ? AMBER : '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: it.hot ? 34 : 24, padding: '3px 10px', display: 'inline-block'}}>{it.note}</div>
          {it.hot ? (
            <div style={{marginTop: 8, background: 'rgba(5,5,5,0.86)', padding: '6px 12px', fontFamily: SANS, fontWeight: 700, fontSize: 32, color: INK, ...rise(prog(s, 1.6, 2.0, ARRIVE), 6)}}>
              Disyaki guna <span style={{color: AMBER}}>sijil halal palsu</span>, kata DVS.
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <KulaiScene {...p} />
    <KvScene {...p} />
  </>
);

// Draw order: the whole peninsula under everything, then Johor (shown until the move), then Selangor and KL (shown from the move).
// Both Klang Valley textures carry one Selangor + KL mask: the sharper KL texture covers Semenyih, so its own mask would hide it.
const PEN = {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105, 7.2] as [number, number, number, number]};
const JO = {...statePatch('Johor'), show: 'jo_show'};
const SEL = {...statePatch('Selangor'), maskA: 'babi/sel_kv.png', show: 'kv_show'};
const KLP = {...statePatch('Kuala Lumpur'), maskA: 'babi/kl_kv.png', show: 'kv_show'};
const lit = 0.85;

export const babi: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 136},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'DUA OPERASI, SELASA 10 NOV',
    big: [{w: '110.7 TAN', s: 'a'}, {w: 'BABI DAN AYAM', s: 'b'}],
    sub: 'Di KL, 45.7 tan ayam disyaki guna sijil halal palsu.',
    // ~225 px/deg; pose 2.4 deg north of the sites' midpoint, so the Klang Valley sits at y ~1020 and Kulai at y ~1340, under the text and left of the tag
    hero: {kind: 'map', pose: {lat: 4.6, lon: 103.2, alt: 1550, tilt: 0, head: 0}, hl: {jo_show: 1, kv_show: 1, 'states/johor_mask.png': 0.95, 'babi/sel_kv.png': 0.95, 'babi/kl_kv.png': 0.95}, marks: [{lat: KULAI[0], lon: KULAI[1], label: 'Kulai 49 tan', side: 'left'}, {lat: TAMAN_EHSAN[0], lon: TAMAN_EHSAN[1], label: 'Selangor, KL 61.7 tan', side: 'right'}]},
  },
  dur: DUR,
  date: '10//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: '110.7 tan daging babi dan ayam', s: 'b'}],
    [{w: 'dirampas dalam dua operasi', s: 'a'}],
    [{w: 'di Johor, Selangor dan KL.', s: 'b'}],
  ],
  brief: 'Di KL, 45.7 tan ayam disyaki guna sijil halal palsu.',
  pill: 'PDRM, DVS',
  sources: ['bernama.com (DVS, 11 Nov, 5.32 ptg)', 'utusan.com.my (11 Nov, 1.02 ptg)', 'kosmo.com.my (11 Nov, 12.43 tgh)', 'nst.com.my (11 Nov)', 'halal.gov.my (dibaca 11 Nov)'],
  barcode: ['PAKSI\\RADAR', '10.11.2026', 'KULAI, KLANG, SEMENYIH, KL'],
  patches: [WORLD, PEN, JO, SEL, KLP],
  hl: {
    jo_show: (t) => 1 - prog(t, MOVE[0] + 1.0, MOVE[0] + 2.0, LEAVE),
    'states/johor_mask.png': (t) => lit * prog(t, 0.6, 1.4, ARRIVE),
    kv_show: (t) => prog(t, MOVE[0] + 1.0, MOVE[0] + 2.0, ARRIVE),
    'babi/sel_kv.png': () => lit,
    'babi/kl_kv.png': () => lit,
  },
  cam: [
    {t: 0, ...OPEN},
    {t: KULAI_AT, ...OPEN},
    {t: KULAI_AT + 2.4, ...KULAI_VIEW},
    {t: MOVE[0], ...KULAI_VIEW, lat: KULAI_VIEW.lat - 0.04, alt: KULAI_VIEW.alt * 0.94}, // slow drift under the card
    {t: MOVE[1], ...KV},
    {t: SUM_FROM, ...KV, lat: KV.lat + 0.03, alt: KV.alt * 0.93},
    {t: DUR, ...KV, lat: KV.lat + 0.06, alt: KV.alt * 0.82},
  ],
  seals: [
    {place: 'Johor', from: 0.15, to: 2.75, style: 'orbit', tag: 'SERBUAN PGA'}, // a place word here read as a label in the sea
    {place: 'Selangor', from: MOVE[1], to: SEALS_TO, lat: 2.85, lon: 101.5, size: 150},
    {place: 'Kuala Lumpur', from: MOVE[1], to: SEALS_TO, lat: 3.15, lon: 101.7, size: 150},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA DAN UTUSAN (DVS, 11 NOV), KOSMO DAN NST (PGA, 11 NOV), HALAL.GOV.MY. GAMBAR: KOSMO. JUMLAH 110.7 TAN: KIRAAN PAKSI. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: KULAI_AT + 2.0, sfx: 'pin', vol: 0.3},
    {at: KULAI_AT + 0.6, sfx: 'cut', vol: 0.26},
    {at: KULAI_AT + 1.2, sfx: 'type', vol: 0.2},
    {at: KULAI_AT + 2.6, sfx: 'type', vol: 0.2},
    {at: MOVE[0] + 0.1, sfx: 'dive', vol: 0.34},
    {at: MOVE[1], sfx: 'ping', vol: 0.28},
    ...SITES.map((it) => ({at: KV_FROM + it.t0, sfx: it.hot ? 'hit' : 'tick', vol: it.hot ? 0.32 : 0.24})),
  ],
};

export const RadarBabi = makeRadar(babi);
