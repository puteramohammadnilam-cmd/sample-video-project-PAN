// RADAR Lahad Datu (9 Dis 2026): card beats over the map. Facts: research/lahaddatu_facts.md (all via outlets, 9 Dis).
// Malaysia-first: the Malaysian side is named first on every board row; the government has the last word (ESSCOM, Fahmi).
// No Sulu / Tanduo 2013 link anywhere: no official has made one. Arrest spot is not pinned (Tanjung Batu is not on OSM).
import React from 'react';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';

export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
export const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number) => (t >= a ? prog(t, a, a + 0.4, ARRIVE) : 0);
const r10 = (s: number) => Math.round(s * 10) / 10;

export const ASK = 'Bilakah polis patut mendedahkan tujuan sebenar kumpulan itu?';

const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const X0 = 64;
const TOP = 440;
const am: React.CSSProperties = {color: AMBER};

const Src: React.FC<{text: string; k?: number}> = ({text, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 14, opacity: k}}>SUMBER: {text}</div>
);
const Kick: React.FC<{children: React.ReactNode; k?: number}> = ({children, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, marginBottom: 14, opacity: k}}>{children}</div>
);
const Line: React.FC<{k: number; size?: number; children: React.ReactNode}> = ({k, size = 46, children}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>{children}</div>
);

// ---------- 1. the arrest + what was seized (tile grid, not a ledger: the post before used a seizure list) ----------
const ARMS_LINE = 'Tentera mengesan sebuah bot pancung berhampiran pos keselamatan di pantai Tanjung Batu.';
const GEAR = ['SENAPANG M16', 'SENAPANG GALIL ACE', 'SENAPANG M4 DENGAN PELANCAR GRENAD', '3 PISTOL', '3 JAKET KALIS PELURU', 'SEBILAH PARANG'];
const UNIFORM = 'Dua daripada mereka memakai pakaian yang menyerupai seragam polis Filipina.';
const GEAR_AT = r10(wordsOf(ARMS_LINE) / 3 + 0.6);
const UNI_AT = r10(GEAR_AT + 0.4 + GEAR.length * 0.35 + 2.2); // tiles are read as they land
export const ARMS_S = r10(UNI_AT + wordsOf(UNIFORM) / 3 + 1.0);
export const ARMS_CUES = (a: number) => [
  {at: a + 0.2, sfx: 'cut' as const, vol: 0.18},
  ...GEAR.map((_, i) => ({at: a + GEAR_AT + 0.4 + i * 0.35, sfx: 'tick' as const, vol: 0.16})),
];
export const ArmsBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + ARMS_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 60}}>
        <Kick>SELASA 8 DIS, KIRA-KIRA 8.40 MALAM</Kick>
        <div style={{paddingRight: 230}}>
          <Line k={inK(t, a + 0.2)} size={46}>
            Tentera mengesan sebuah <span style={am}>bot pancung</span> berhampiran pos keselamatan di pantai Tanjung Batu.
          </Line>
        </div>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, marginTop: 24, opacity: inK(t, a + GEAR_AT)}}>DIRAMPAS DARIPADA 7 WARGA FILIPINA</div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14}}>
          {GEAR.map((g, i) => {
            const on = inK(t, a + GEAR_AT + 0.4 + i * 0.35);
            return (
              <div key={g} style={{border: `3px solid ${i < 4 ? AMBER : DIM}`, background: i < 4 ? 'rgba(255,176,0,0.08)' : 'rgba(5,5,5,0.5)', padding: '12px 18px', minHeight: 72, display: 'flex', alignItems: 'center', opacity: on, transform: `translateY(${(1 - on) * 14}px)`}}>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 29, lineHeight: 1.1, color: i < 4 ? C.ink : LBL}}>{g}</div>
              </div>
            );
          })}
        </div>
        <Src text="MENTERI PERTAHANAN, PANGLIMA ATM VIA FMT, SINAR HARIAN, 9 DIS" k={inK(t, a + GEAR_AT + 1.2)} />
        <Line k={inK(t, a + UNI_AT)} size={40}>
          <div style={{marginTop: 16}}>{UNIFORM}</div>
        </Line>
      </div>
    </div>
  );
};

// ---------- 2. HERO: DUA VERSI claims board, Malaysia left, Philippine police right, mismatches lit ----------
type Row = {k: string; my: string; ph: string};
const ROWS: Row[] = [
  {k: 'SENJATA API', my: '6 pucuk: 3 senapang, 3 pistol.', ph: '4 pucuk: 3 senapang, 1 pistol.'},
  {k: 'SIAPA MEREKA', my: 'Tiada dokumen pengenalan diri yang sah.', ph: '2 anggota polis Tawi-Tawi, 5 orang awam.'},
  {k: 'SEBAB BERADA DI SINI', my: 'Dakwaan enjin rosak masih disiasat polis.', ph: 'Enjin rosak, bot hanyut ke perairan Malaysia.'},
];
const BOARD = (() => {
  let at = 1.2;
  const rows = ROWS.map((r) => {
    const s = at;
    at += Math.max(3.4, wordsOf(r.my, r.ph) / 3 + 0.8);
    return r10(s);
  });
  return {rows, s: r10(at + 0.6)};
})();
export const BOARD_S = BOARD.s;
export const BOARD_CUES = (a: number) => [
  {at: a + 0.3, sfx: 'marker' as const, vol: 0.2},
  ...BOARD.rows.map((r) => ({at: a + r, sfx: 'tick' as const, vol: 0.18})),
];
const Cell: React.FC<{text: string; on: number; lit: boolean}> = ({text, on, lit}) => (
  <div style={{flex: 1, padding: '14px 18px', border: `3px solid ${lit ? AMBER : DIM}`, background: lit ? 'rgba(255,176,0,0.08)' : 'rgba(5,5,5,0.55)', opacity: on, transform: `translateY(${(1 - on) * 12}px)`}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 31, lineHeight: 1.16, color: C.ink}}>{text}</div>
  </div>
);
export const BoardBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + BOARD_S, 0.5, 0.35);
  if (k <= 0) return null;
  const head = inK(t, a + 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 120}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -1, color: AMBER, opacity: head}}>DUA VERSI</div>
        <Kick k={head}>SETAKAT 9 DIS</Kick>
        <div style={{display: 'flex', gap: 14, opacity: head}}>
          {[
            ['PIHAK MALAYSIA', 'MENTERI PERTAHANAN, PANGLIMA ATM, POLIS SABAH'],
            ['POLIS FILIPINA', 'POLIS WILAYAH BANGSAMORO, KENYATAAN 9 DIS'],
          ].map(([h, s]) => (
            <div key={h} style={{flex: 1, borderTop: `5px solid ${C.ink}`, paddingTop: 10}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: C.ink}}>{h}</div>
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, marginTop: 4}}>{s}</div>
            </div>
          ))}
        </div>
        {ROWS.map((r, i) => {
          const on = inK(t, a + BOARD.rows[i]);
          const lit = t >= a + BOARD.rows[i] + 1.4;
          return (
            <div key={r.k} style={{marginTop: 22}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 23, letterSpacing: 2, color: lit ? AMBER : LBL, opacity: on, marginBottom: 8}}>{r.k}</div>
              <div style={{display: 'flex', gap: 14}}>
                <Cell text={r.my} on={on} lit={lit} />
                <Cell text={r.ph} on={inK(t, a + BOARD.rows[i] + 0.5)} lit={lit} />
              </div>
            </div>
          );
        })}
        <Src text="FMT, THE STAR, SINAR HARIAN, KOSMO, 9 DIS" k={inK(t, a + BOARD.rows[2] + 0.6)} />
      </div>
    </div>
  );
};

// ---------- 3. the route the Philippine police named, and where the boat was found (no drift line: not known) ----------
type LL = [number, number];
export const SITANGKAI: LL = [4.66255, 119.39389]; // OSM
export const BONGAO: LL = [5.02897, 119.77131]; // OSM
export const LAHAD_DATU: LL = [5.0216, 118.3276]; // town (OSM); Tanjung Batu itself is not on OSM: not pinned
export const ROUTE_LINE_1 = 'Menurut polis Filipina, mereka dalam perjalanan dari Sitangkai ke Bongao di Tawi-Tawi.';
export const ROUTE_LINE_2 = 'Bot itu dikesan di pantai Lahad Datu, Sabah.';
/** Text waits for the camera to settle (the overlay blurs during moves). */
export const ROUTE_TEXT_AT = 4.9;
export const ROUTE_2_AT = r10(ROUTE_TEXT_AT + wordsOf(ROUTE_LINE_1) / 3 + 0.3);
export const ROUTE_S = r10(ROUTE_2_AT + wordsOf(ROUTE_LINE_2) / 3 + 1.8);
const DRAW = 1.6;
export const RouteText: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a + ROUTE_TEXT_AT, a + ROUTE_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 40, width: 1000, top: 450, opacity: k}}>
      <div style={{background: 'rgba(5,5,5,0.82)', padding: '20px 24px'}}>
        <Kick k={inK(t, a + ROUTE_TEXT_AT)}>MENURUT POLIS FILIPINA</Kick>
        <Line k={inK(t, a + ROUTE_TEXT_AT + 0.2)} size={38}>
          Mereka dalam perjalanan dari <span style={am}>Sitangkai ke Bongao</span> di Tawi-Tawi.
        </Line>
        <Line k={inK(t, a + ROUTE_2_AT)} size={38}>
          <div style={{marginTop: 12}}>Bot itu dikesan di pantai Lahad Datu, Sabah.</div>
        </Line>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, opacity: inK(t, a + 5.4)}}>
          <span style={{width: 40, height: 0, borderTop: '6px dashed #fff'}} />
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>LALUAN YANG DINYATAKAN POLIS FILIPINA, GARIS LURUS</span>
        </div>
      </div>
    </div>
  );
};
/** Map layer: the named route dashed Sitangkai to Bongao, a ring on Lahad Datu (places are engine pins in the story). */
export const RouteMap: React.FC<OverlayProps & {a: number}> = ({t, proj, cover, a}) => {
  const k = life(t, a + 4.8, a + ROUTE_S) * (1 - cover);
  if (k <= 0) return null;
  const u = prog(t, a + 5.2, a + 5.2 + DRAW);
  const s = proj(...SITANGKAI);
  const b = proj(...BONGAO);
  const l = proj(...LAHAD_DATU);
  const hx = s.x + (b.x - s.x) * u;
  const hy = s.y + (b.y - s.y) * u;
  const kL = inK(t, a + ROUTE_2_AT);
  const ring = 26 + 10 * Math.sin((t - a) * 3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <line x1={s.x} y1={s.y} x2={hx} y2={hy} stroke="#050505" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
        <line x1={s.x} y1={s.y} x2={hx} y2={hy} stroke="#fff" strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" />
        <circle cx={l.x} cy={l.y} r={ring} fill="none" stroke={AMBER} strokeWidth={4} opacity={kL * 0.8} />
      </svg>
    </div>
  );
};

// ---------- 4. status: remand, then the government's position ----------
const ST_1 = 'Ketujuh-tujuh direman 10 hingga 13 Dis di bawah Akta Senjata Api 1960.';
const ST_2 = 'Kerajaan menunggu hasil siasatan sebelum memutuskan nota diplomatik kepada Filipina.';
export const STATUS_2_AT = r10(wordsOf(ST_1) / 3 + 0.9);
export const STATUS_S = r10(STATUS_2_AT + wordsOf(ST_2) / 3 + 1.2);
export const StatusBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + STATUS_S);
  if (k <= 0) return null;
  const k2 = inK(t, a + STATUS_2_AT);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <Kick>STATUS SETAKAT 9 DIS</Kick>
        <Line k={inK(t, a + 0.2)} size={50}>
          Ketujuh-tujuh <span style={am}>direman 10 hingga 13 Dis</span> di bawah Akta Senjata Api 1960.
        </Line>
        <Src text="PESURUHJAYA POLIS SABAH VIA THE STAR, SINAR HARIAN, KOSMO, 9 DIS" />
        <div style={{width: 80, height: 4, background: DIM, margin: '36px 0 22px', opacity: k2}} />
        <Line k={k2} size={46}>{ST_2}</Line>
        <Src text="MENTERI KOMUNIKASI FAHMI FADZIL VIA FMT, 9 DIS" k={k2} />
      </div>
    </div>
  );
};
