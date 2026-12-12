import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS "Bil elektrik lepas 31 Disember" (claims: research/fokus_afa_facts.md). Real artifacts: TNB's 2 Oct 2026 press
// release (PDF page crop), the Energy Commission and Single Buyer AFA figures (chart in PlateAfa), the meter and substation photos.

const X = 72;
const RX = 920; // keep graphics left of the TikTok rail below y 900
const WW = RX - X;
const INK2 = '#8C8A84';

// ---------- the RM248 juta, split by charge (Fadillah's written reply, FMT 12 Nov): 180 + 36 + 32 = 248 ----------
type Part = {name: string; short: string; rm: number; color: string; payer: string[]};
const PARTS: Part[] = [
  {name: 'Surcaj AFA', short: 'AFA', rm: 180, color: AMBER, payer: ['SEPTEMBER: KERAJAAN DAN TNB', 'OKTOBER HINGGA DISEMBER: TNB']},
  {name: 'Caj peruncitan', short: 'PERUNCITAN', rm: 36, color: '#C98A00', payer: ['TNB']},
  {name: 'SST 8%', short: 'SST', rm: 32, color: C.ink, payer: ['KERAJAAN']},
];
const TOTAL = 248;
const Bar: React.FC<{t: number; y: number; h: number; from: number; to: number}> = ({t, y, h, from, to}) => {
  const k = prog(t, from, to, CAMERA);
  let x = X;
  return (
    <>
      {PARTS.map((p) => {
        const w = (p.rm / TOTAL) * WW;
        const left = x;
        x += w;
        const shown = Math.max(0, Math.min(w, k * WW - (left - X)));
        return <div key={p.name} style={{position: 'absolute', left, top: y, width: Math.max(0, shown - 4), height: h, background: p.color}} />;
      })}
    </>
  );
};

/** A01 (hook): the bar fills, the three parts named under it. */
export const Split: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  let x = X;
  return (
    <>
      <Bar t={t} y={1110} h={110} from={0.6} to={2.4} />
      {PARTS.map((p) => {
        const w = (p.rm / TOTAL) * WW;
        const left = x;
        x += w;
        const last = p.color === C.ink; // SST: the narrow last part, its name right-aligned on a second row so names never touch
        return <div key={p.name} style={{position: 'absolute', left: last ? undefined : left, right: last ? W - RX : undefined, top: last ? 1266 : 1236, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, color: last ? C.ink : AMBER, opacity: prog(t, 2.6, 3.0)}}>{p.short}</div>;
      })}
      <Src text="SEPTEMBER HINGGA DISEMBER 2026, RUMAH DI SEMENANJUNG" y={1312} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

/** A02: who pays each part. */
export const Payers: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <Bar t={t} y={640} h={70} from={-1} to={0} />
      {PARTS.map((p, i) => {
        const k = prog(t, 0.8 + i * 0.7, 1.2 + i * 0.7, ARRIVE);
        const kp = prog(t, 1.6 + i * 0.7, 2.0 + i * 0.7, STAMP);
        return (
          <div key={p.name} style={{position: 'absolute', left: X, top: 760 + i * 170, width: WW, height: 150, ...card, borderLeft: `10px solid ${p.color}`, padding: '20px 26px', ...rise(k)}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
              <div style={{...big(40), letterSpacing: -0.8}}>{p.name}</div>
              <div style={{...big(40, AMBER), letterSpacing: -0.8}}>RM{p.rm} juta</div>
            </div>
            <div style={{display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap', opacity: kp, transform: `scale(${1.15 - 0.15 * kp})`, transformOrigin: '0 50%'}}>
              {p.payer.map((q) => (
                <span key={q} style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, color: C.bg, background: C.ink, padding: '3px 10px'}}>{q}</span>
              ))}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: 1282, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: GREY, opacity: prog(t, 3.6, 4.0)}}>JUMLAH TEPAT YANG TNB TANGGUNG TAK DIDEDAHKAN</div>
      <Src text="FADILLAH YUSOF, JAWAPAN BERTULIS KEPADA AHLI PARLIMEN BAGAN (FMT, 12 NOV)" y={1326} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- the kWh scale, 0 to 1,000 kWj a month ----------
const SX0 = X;
const SX1 = 900;
const sx = (kwh: number): number => SX0 + (kwh / 1000) * (SX1 - SX0);
const ScaleBase: React.FC<{t: number; y: number}> = ({t, y}) => {
  const k1 = prog(t, 0.6, 1.6, CAMERA);
  const k2 = prog(t, 1.8, 2.8, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: SX0, top: y, width: SX1 - SX0, height: 64, boxSizing: 'border-box', border: `2px solid ${C.dim}`}} />
      <div style={{position: 'absolute', left: SX0, top: y, width: (sx(600) - SX0) * k1, height: 64, background: INK2}} />
      <div style={{position: 'absolute', left: sx(600), top: y, width: (sx(800) - sx(600)) * k2, height: 64, background: AMBER}} />
      {[0, 600, 800, 1000].map((v) => (
        <div key={v} style={{position: 'absolute', left: sx(v) - (v === 1000 ? 120 : v === 0 ? 0 : 60), top: y + 76, width: 120, textAlign: v === 1000 ? 'right' : v === 0 ? 'left' : 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: v === 800 ? AMBER : C.ink}}>
          {v.toLocaleString('en-US')}
        </div>
      ))}
      <div style={{position: 'absolute', left: SX0, top: y + 112, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: GREY}}>KWJ SEBULAN</div>
    </>
  );
};

/** A03: who gets it. */
export const Scale: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const y = 900;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: y - 210, width: W, height: 560, background: 'rgba(5,5,5,0.6)'}} />
      <div style={{position: 'absolute', left: SX0, top: y - 170, width: sx(600) - SX0 - 12, ...rise(prog(t, 1.0, 1.4, ARRIVE))}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.ink}}>HAD ASAL, SEJAK JULAI 2025</div>
        <div style={{...big(36), marginTop: 6}}>600 kWj ke bawah</div>
      </div>
      <div style={{position: 'absolute', left: sx(600) - 2, top: y - 40, width: 4, height: 104, background: C.ink, opacity: prog(t, 1.0, 1.4)}} />
      <ScaleBase t={t} y={y} />
      <div style={{position: 'absolute', left: sx(800) - 2, top: y - 60, width: 5, height: 124, background: AMBER, opacity: prog(t, 2.6, 3.0)}} />
      <div style={{position: 'absolute', left: sx(800) + 14, top: y - 76, ...rise(prog(t, 2.8, 3.2, ARRIVE))}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.2, lineHeight: 1.3, color: AMBER}}>1 SEP HINGGA<br />31 DIS 2026</div>
      </div>
      <div style={{position: 'absolute', left: X, top: y + 170, ...rise(prog(t, 3.4, 3.8, ARRIVE))}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: GREY}}>800 KWJ SEBULAN ITU</div>
        <div style={{...big(52, AMBER), letterSpacing: -1.5, marginTop: 6}}>bil kira-kira RM328</div>
      </div>
      <div style={{position: 'absolute', left: X, top: y + 258, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.ink, opacity: prog(t, 4.0, 4.4)}}>LEBIH 800 KWJ: TIADA PENGECUALIAN</div>
      <Src text="FADILLAH, JAWAPAN BERTULIS (FMT, 12 NOV); TNB 2 OKT; HAD ASAL: UTUSAN, 23 JUL 2025" y={y + 300} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

/** A11: the 1,000 kWj proposal, dashed past the current cap on the same scale. */
export const Proposal: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const y = 900;
  const kp = prog(t, 3.2, 4.4, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: y - 110, width: W, height: 340, background: 'rgba(5,5,5,0.6)'}} />
      <ScaleBase t={t + 3} y={y} />
      <div style={{position: 'absolute', left: sx(800), top: y, width: (sx(1000) - sx(800)) * kp, height: 64, boxSizing: 'border-box', border: `3px dashed ${AMBER}`, background: 'rgba(255,176,0,0.15)'}} />
      <div style={{position: 'absolute', right: W - sx(1000), top: y - 60, textAlign: 'right', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: AMBER, opacity: prog(t, 4.2, 4.6)}}>CADANGAN</div>
      <Src text="FADILLAH, JAWAPAN BERTULIS KEPADA LIM GUAN ENG (FMT, 12 NOV)" y={y + 170} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- A09B: what TNB itself advises (release, 2 Oct) ----------
const TIPS: {head: string; body: string}[] = [
  {head: 'Bawah 25 kWj sehari', body: 'Pantau dalam aplikasi myTNB, untuk rumah ada meter pintar'},
  {head: 'Aircond 24°C hingga 26°C', body: 'Guna fungsi pemasa'},
];
export const Tips: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 680, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>NASIHAT TNB</div>
      {TIPS.map((r, i) => {
        const k = prog(t, 0.8 + i * 0.8, 1.2 + i * 0.8, ARRIVE);
        return (
          <div key={r.head} style={{position: 'absolute', left: X, top: 730 + i * 200, width: WW, height: 176, ...card, borderLeft: `8px solid ${AMBER}`, padding: '26px 28px', ...rise(k)}}>
            <div style={{...big(52, AMBER), letterSpacing: -1.5}}>{r.head}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.ink, marginTop: 12, letterSpacing: -0.3}}>{r.body}</div>
          </div>
        );
      })}
      <Src text="TNB, SIARAN AKHBAR 2 OKT 2026" y={1150} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- A04: TNB's own release, the three charges ----------
const TNB_W = 820;
const TNB_H = 145;
const CHARGES = ['Surcaj AFA', 'Caj peruncitan RM10', 'Cukai perkhidmatan 8%'];
export const Release: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  const w = WW;
  const h = (TNB_H * w) / TNB_W;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, ...kick, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>SIARAN AKHBAR TNB, 2 OKT 2026</div>
      <div style={{position: 'absolute', left: X, top: 690, width: w, height: h + 30, background: '#fff', padding: '15px 0', boxSizing: 'content-box', ...rise(k)}}>
        <Img src={staticFile('afa/tnb_bullets.png')} style={{width: w, height: h}} />
      </div>
      {CHARGES.map((c, i) => {
        const kr = prog(t, 1.4 + i * 0.5, 1.8 + i * 0.5, ARRIVE);
        const ks = prog(t, 1.8 + i * 0.5, 2.1 + i * 0.5, STAMP);
        return (
          <div key={c} style={{position: 'absolute', left: X, top: 920 + i * 96, width: w, height: 80, ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', ...rise(kr)}}>
            <div style={{...big(36), letterSpacing: -0.6}}>{c}</div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.bg, background: AMBER, padding: '4px 10px', opacity: ks, transform: `scale(${1.3 - 0.3 * ks})`}}>DIKECUALIKAN</div>
          </div>
        );
      })}
      <Src text="TERJEMAHAN PAKSI; UNTUK RUMAH YANG GUNA 800 KWJ ATAU KURANG" y={1220} k={prog(t, 2.8, 3.2)} />
    </>
  );
};

// ---------- A09: the protected months, and January ----------
const MONTHS = [
  {m: 'SEP', y: '2026', on: true},
  {m: 'OKT', y: '2026', on: true},
  {m: 'NOV', y: '2026', on: true},
  {m: 'DIS', y: '2026', on: true},
  {m: 'JAN', y: '2027', on: false},
];
export const Months: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cw = 156;
  const gap = 12;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 700, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>HAD 800 KWJ</div>
      {MONTHS.map((d, i) => {
        const k = prog(t, 0.6 + i * 0.3, 1.0 + i * 0.3, ARRIVE);
        return (
          <div key={d.m} style={{position: 'absolute', left: X + i * (cw + gap), top: 750, width: cw, height: 200, boxSizing: 'border-box', background: d.on ? AMBER : 'transparent', border: d.on ? undefined : `3px dashed ${C.ink}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...rise(k)}}>
            <div style={{...big(48, d.on ? C.bg : C.ink)}}>{d.m}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: d.on ? C.bg : GREY, marginTop: 6}}>{d.y}</div>
            {!d.on ? <div style={{...big(64, AMBER), marginTop: 4, opacity: prog(t, 2.4, 2.8)}}>?</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X + 2 * (cw + gap) + cw / 2 - 120, top: 970, width: 240, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.ink, opacity: prog(t, 1.8, 2.2)}}>KITA DI SINI</div>
      <div style={{position: 'absolute', right: W - (X + 4 * (cw + gap) + cw), top: 1004, whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: AMBER, opacity: prog(t, 2.6, 3.0)}}>JANUARI: BELUM DIPUTUSKAN</div>
      <Src text="TNB, 2 OKT; FADILLAH, JAWAPAN BERTULIS (FMT, 12 NOV)" y={1070} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- A10: a worked example, PAKSI's own arithmetic, labelled ----------
const ROWS: {label: string; sum: string; hot: boolean}[] = [
  {label: 'Sekarang, hingga 31 Disember', sum: 'AFA dikecualikan', hot: false},
  {label: 'Januari, unjuran 6.23 sen: 700 kWj × 6.23 sen', sum: 'RM43.61', hot: true},
  {label: 'Februari, unjuran 6.27 sen: 700 kWj × 6.27 sen', sum: 'RM43.89', hot: true},
];
export const Example: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 670, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>CONTOH: RUMAH GUNA 700 KWJ SEBULAN, AFA SAHAJA</div>
      {ROWS.map((r, i) => {
        const k = prog(t, 0.9 + i * 0.9, 1.3 + i * 0.9, ARRIVE);
        return (
          <div key={r.label} style={{position: 'absolute', left: X, top: 720 + i * 170, width: WW, height: 150, ...card, borderLeft: `8px solid ${r.hot ? AMBER : C.ink}`, padding: '22px 26px', ...rise(k)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: GREY, textTransform: 'uppercase'}}>{r.label}</div>
            <div style={{...big(48, r.hot ? AMBER : C.ink), letterSpacing: -1.2, marginTop: 12}}>{r.sum}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: 1240, width: WW, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.2, color: GREY, lineHeight: 1.4, opacity: prog(t, 3.8, 4.2)}}>
        KIRAAN PAKSI, JIKA HAD KEMBALI 600 KWJ: AFA ATAS SEMUA KWJ BULAN ITU. TANPA CAJ PERUNCITAN DAN SST.
      </div>
    </>
  );
};

// ---------- A11: the minister's own words on 2027 (Dewan Rakyat, 15 Oct, Berita RTM) ----------
export const UserPay: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.6, 1.1, ARRIVE);
  const mark = prog(t, 3.0, 4.2, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 690, width: WW, padding: '36px 36px', ...card, borderColor: C.ink, ...rise(k)}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: GREY}}>FADILLAH YUSOF, DEWAN RAKYAT, 15 OKT 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.2, letterSpacing: -0.8, color: C.ink, marginTop: 20}}>
          “... sesiapa yang menggunakan lebih, dia kena bayar lebih, terutamanya yang menggunakan tenaga dalam jumlah besar, termasuk{' '}
          <span style={{backgroundImage: 'linear-gradient(rgba(255,176,0,0.5), rgba(255,176,0,0.5))', backgroundSize: `${mark * 100}% 100%`, backgroundRepeat: 'no-repeat'}}>pusat data, industri yang banyak menggunakan tenaga</span> ...”
        </div>
      </div>
      <Src text="BERITA RTM, 15 OKT, JAWAPAN KEPADA AHLI PARLIMEN SHAH ALAM; KATEGORI PENGGUNA: THE STAR, 27 OKT" y={1340} k={prog(t, 1.0, 1.4)} />
    </>
  );
};

// ---------- A13: the closing choice, three identical cards ----------
type Opt = {big: string; note: string};
const OPTS: Opt[] = [
  {big: '600', note: 'HAD ASAL'},
  {big: '800', note: 'HAD SEKARANG'},
  {big: '1,000', note: 'CADANGAN MP BAGAN'},
];
export const Choice: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cw = (WW - 2 * 16) / 3;
  return (
    <>
      {OPTS.map((o, i) => {
        const k = prog(t, 2.4 + i * 0.25, 2.9 + i * 0.25, ARRIVE);
        return (
          <div key={o.big} style={{position: 'absolute', left: X + i * (cw + 16), top: 1150, width: cw, height: 240, ...card, borderColor: C.ink, borderTop: `6px solid ${C.ink}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...rise(k)}}>
            <div style={{...big(72), letterSpacing: -2}}>{o.big}</div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.ink, marginTop: 6}}>KWJ SEBULAN</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: GREY, marginTop: 14}}>{o.note}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- cover: the real meter, the deadline as the question ----------
export const AfaCover: React.FC = () => (
  <Cover
    floor
    photo={{src: 'afa/plate_meter.jpg', credit: 'Foto meter: Hezery99, Wikimedia Commons, domain awam', focusX: 1740, scale: 0.78, top: -560}}
    kicker="Jawapan bertulis Parlimen"
    pre="BIL ELEKTRIK:"
    lines={['HAD 800 KWJ', 'LEPAS 31 DIS?']}
  />
);
