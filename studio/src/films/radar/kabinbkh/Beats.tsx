// RADAR kabin Bukit Kayu Hitam (9 Dis 2026): card beats over the map. Facts: research/kabinbkh_facts.md.
// Flag-safe for a drug story (memory paksi-flagged-posts): no drug picture, no drug names on screen, police wording only.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';

export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
export const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number) => (t >= a ? prog(t, a, a + 0.4, ARRIVE) : 0);

export const ASK = 'Bilakah PDRM dan Kastam patut menjelaskan status tugas dua pegawai itu?'; // Fable pick A, user OK 9 Dis

const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const X0 = 64;
const TOP = 470;
export const SRC_ALL = 'KETUA POLIS KEDAH VIA SINAR HARIAN, UTUSAN, RTM, 9 DIS';
const am: React.CSSProperties = {color: AMBER};

const Src: React.FC<{text: string; k?: number}> = ({text, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 14, opacity: k}}>SUMBER: {text}</div>
);
const Kick: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, marginBottom: 14}}>{children}</div>
);
const Line: React.FC<{k: number; size?: number; children: React.ReactNode}> = ({k, size = 46, children}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>{children}</div>
);

// ---------- 1. the raid site: line + two real photos from the police press board ----------
export const CABIN_LINE = 'Polis menyerbu kabin kontena yang diubah suai menjadi tempat karaoke persendirian, berhampiran kandang lembu.';
export const CABIN_S = Math.round((wordsOf(CABIN_LINE) / 3 + 2.6) * 10) / 10;
export const CabinBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + CABIN_S);
  if (k <= 0) return null;
  const ph = (i: number) => inK(t, a + 0.9 + i * 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 40}}>
        <Kick>AHAD 6 DIS, KIRA-KIRA 2.30 PAGI</Kick>
        <Line k={inK(t, a + 0.2)} size={46}>
          Polis menyerbu kabin kontena yang diubah suai menjadi <span style={am}>tempat karaoke persendirian,</span> berhampiran kandang lembu.
        </Line>
        <Src text={SRC_ALL} />
        <div style={{display: 'flex', gap: 28, marginTop: 26}}>
          {['kabin1_utusan.jpg', 'kabin2_utusan.jpg'].map((f, i) => (
            <div key={f} style={{flex: 1, opacity: ph(i), transform: `translateY(${(1 - ph(i)) * 16}px)`}}>
              <Img src={staticFile(`radar/kabinbkh/${f}`)} style={{width: '100%', height: 320, objectFit: 'cover', display: 'block', border: `3px solid ${DIM}`}} />
            </div>
          ))}
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 14, opacity: ph(1)}}>GAMBAR LOKASI DARIPADA POLIS. FOTO: UTUSAN</div>
      </div>
    </div>
  );
};

// ---------- 2. who was held: count line + two role tiles (no faces) ----------
const WHO_LINE = 'Sembilan orang ditahan: 6 lelaki dan 3 wanita, berusia 26 hingga 44 tahun.';
const TILES = [
  {role: 'PEGAWAI POLIS', age: '41 TAHUN'},
  {role: 'PEGAWAI KASTAM', age: '38 TAHUN'},
];
const WHO_NOTE = 'Kedua-duanya bertugas di sempadan Malaysia-Thailand.';
export const WHO_S = Math.round((wordsOf(WHO_LINE, WHO_NOTE, ...TILES.map((x) => `${x.role} ${x.age}`)) / 3 + 1.4) * 10) / 10;
export const WhoBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + WHO_S);
  if (k <= 0) return null;
  const tileAt = (i: number) => a + 4.2 + i * 0.6;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <Kick>MENURUT KETUA POLIS KEDAH</Kick>
        <Src text="KETUA POLIS KEDAH VIA SINAR HARIAN, UTUSAN (UMUR), RTM, 9 DIS" k={inK(t, a + 0.2)} />
        <div style={{height: 14}} />
        <Line k={inK(t, a + 0.2)} size={54}>
          <span style={am}>Sembilan orang ditahan:</span> 6 lelaki dan 3 wanita, berusia 26 hingga 44 tahun.
        </Line>
        <div style={{display: 'flex', gap: 28, marginTop: 40}}>
          {TILES.map((x, i) => {
            const on = inK(t, tileAt(i));
            return (
              <div key={x.role} style={{flex: 1, border: `4px solid ${AMBER}`, padding: '26px 28px', opacity: on, transform: `translateY(${(1 - on) * 16}px)`, background: 'rgba(255,176,0,0.08)'}}>
                <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: AMBER}}>{x.role}</div>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.05, color: C.ink, marginTop: 8}}>{x.age}</div>
              </div>
            );
          })}
        </div>
        <Line k={inK(t, tileAt(1) + 0.8)} size={42}>
          <div style={{marginTop: 30}}>Kedua-duanya bertugas di sempadan <span style={{whiteSpace: 'nowrap'}}>Malaysia-Thailand.</span></div>
        </Line>
      </div>
    </div>
  );
};

// ---------- 3. HERO: the seizure list, row by row, police total stamped last ----------
// No PAKSI ratio line: "500 kali" would hint the assets are drug money, which police have not said.
type Row = {k: string; v: number; note?: string};
const DRUG: Row = {k: 'Dadah, tiga jenis', v: 1924};
const ASSETS: Row[] = [
  {k: 'Toyota Land Cruiser', v: 382000},
  {k: 'Mercedes CLA45S', v: 310000},
  {k: 'Ford Everest', v: 250000},
  {k: 'Barang kemas, 63.20 gram', v: 29239.32},
  {k: 'Wang tunai', v: 5000},
];
const TOTAL = 976239.32; // police figure; equals the sum of ASSETS (drugs not included)
const OWNER_LINE = 'Polis tidak memperincikan pemilik harta itu.'; // S, U, R name no owner of the cars, cash or jewellery
const rm = (v: number) => `RM${v.toLocaleString('en-US', {minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2})}`;
const ROW_GAP = 1.0;
export const LEDGER = (() => {
  const drug = 0.7;
  const rows = ASSETS.map((_, i) => drug + 1.5 + i * ROW_GAP);
  const total = rows[rows.length - 1] + 1.3;
  const owner = total + 1.6;
  return {drug, rows, total, owner, s: Math.round((owner + wordsOf(OWNER_LINE) / 3 + 0.9) * 10) / 10};
})();
export const LEDGER_S = LEDGER.s;
export const LEDGER_CUES = (a: number) => [
  {at: a + LEDGER.drug, sfx: 'receipt' as const, vol: 0.2},
  ...LEDGER.rows.map((r) => ({at: a + r, sfx: 'tick' as const, vol: 0.18})),
  {at: a + LEDGER.total, sfx: 'stamp' as const, vol: 0.26},
];

const RowEl: React.FC<{r: Row; on: number; dim?: boolean}> = ({r, on, dim}) => (
  <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '6px 0', borderBottom: `2px solid ${DIM}`, opacity: on, transform: `translateX(${(1 - on) * -18}px)`}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 37, color: dim ? LBL : C.ink}}>{r.k}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: dim ? LBL : C.ink}}>{rm(r.v)}</div>
  </div>
);

export const LedgerBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + LEDGER_S, 0.5, 0.35);
  if (k <= 0) return null;
  const tot = inK(t, a + LEDGER.total);
  const stamp = 1 + 0.18 * (1 - prog(t, a + LEDGER.total, a + LEDGER.total + 0.35, ARRIVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 100}}>
        <Kick>MENURUT POLIS KEDAH</Kick>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, marginTop: 0, opacity: inK(t, a + LEDGER.drug)}}>DIRAMPAS</div>
        <RowEl r={DRUG} on={inK(t, a + LEDGER.drug)} dim />
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, marginTop: 18, opacity: inK(t, a + LEDGER.rows[0] - 0.3)}}>TURUT DISITA</div>
        {ASSETS.map((r, i) => <RowEl key={r.k} r={r} on={inK(t, a + LEDGER.rows[i])} />)}
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 16, padding: '10px 22px', border: `4px solid ${AMBER}`, opacity: tot, transform: `scale(${stamp})`, transformOrigin: 'right center'}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: AMBER}}>JUMLAH HARTA DISITA</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, color: AMBER}}>{rm(TOTAL)}</div>
        </div>
        <Src text="KETUA POLIS KEDAH VIA SINAR HARIAN, UTUSAN, 9 DIS" k={tot} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.1, color: C.ink, marginTop: 16, opacity: inK(t, a + LEDGER.owner)}}>{OWNER_LINE}</div>
      </div>
    </div>
  );
};

// ---------- 4. the probe: what police are checking, remand ----------
const PROBE_1 = 'Polis menyiasat kemungkinan dadah itu diseludup melalui sempadan, dan kemungkinan dua anggota penguat kuasa itu terlibat.';
const PROBE_2 = 'Kesemua 9 orang direman hingga 11 Dis. Belum ada pertuduhan setakat 9 Dis.';
export const PROBE_S = Math.round((wordsOf(PROBE_1, PROBE_2) / 3 + 1.8) * 10) / 10;
export const PROBE_2_AT = Math.round((wordsOf(PROBE_1) / 3 + 0.8) * 10) / 10;
export const ProbeBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + PROBE_S);
  if (k <= 0) return null;
  const k2 = inK(t, a + PROBE_2_AT);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <Kick>SIASATAN POLIS</Kick>
        <Line k={inK(t, a + 0.2)} size={54}>
          Polis menyiasat kemungkinan dadah itu <span style={am}>diseludup melalui sempadan,</span> dan kemungkinan dua anggota penguat kuasa itu terlibat.
        </Line>
        <Src text="KETUA POLIS KEDAH VIA RTM, 9 DIS" />
        <div style={{width: 80, height: 4, background: DIM, margin: '40px 0 22px', opacity: k2}} />
        <Line k={k2} size={48}>{PROBE_2}</Line>
        <Src text="RTM, UTUSAN, 9 DIS" k={k2} />
      </div>
    </div>
  );
};
