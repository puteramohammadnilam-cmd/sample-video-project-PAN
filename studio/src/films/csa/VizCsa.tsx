import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, GREY, Mark, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS CSA, chapters 1 to 3 (research/fokus_csa_facts.md ids in comments).

// ---------- C01: the signing photo (S-ids: sign) ----------
export const Signing: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 1090, width: W - 224, height: 400, overflow: 'hidden', ...card, borderColor: AMBER, ...rise(k)}}>
        <Img src={staticFile('csa/signing.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.05 * prog(t, 0, 7, CAMERA)})`}} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1504, ...kick, fontSize: 19, color: C.mid, opacity: k}}>FOTO: BERNAMA. BANGUNAN PARLIMEN, KHAMIS 29 OKT 2026</div>
    </>
  );
};

// ---------- C02: the 13 signatories (S-ids: who) ----------
type Mp = {seat: string; name: string; party: 'BERSATU' | 'MUDA' | 'BEBAS'};
export const MPS: Mp[] = [
  {seat: 'PAGOH', name: 'Muhyiddin Yassin', party: 'BERSATU'},
  {seat: 'PUTRAJAYA', name: 'Radzi Jidin', party: 'BERSATU'},
  {seat: 'LANGKAWI', name: 'Mohd Suhaimi Abdullah', party: 'BERSATU'},
  {seat: 'SARATOK', name: 'Ali Biju', party: 'BERSATU'},
  {seat: 'MERBOK', name: 'Mohd Nazri Abu Hassan', party: 'BERSATU'},
  {seat: 'PADANG SERAI', name: 'Azman Nasrudin', party: 'BERSATU'},
  {seat: 'MUAR', name: 'Syed Saddiq', party: 'MUDA'},
  {seat: 'TANJUNG KARANG', name: 'Zulkafperi Hanapi', party: 'BEBAS'},
  {seat: 'BUKIT GANTANG', name: 'Syed Abu Hussin Hafiz', party: 'BEBAS'},
  {seat: 'JELI', name: 'Zahari Kechik', party: 'BEBAS'},
  {seat: 'GUA MUSANG', name: 'Mohd Azizi Abu Naim', party: 'BEBAS'},
  {seat: 'KUALA KANGSAR', name: 'Iskandar Dzulkarnain', party: 'BEBAS'},
  {seat: 'LABUAN', name: 'Suhaili Abdul Rahman', party: 'BEBAS'},
];
const PARTY_COLOR = {BERSATU: AMBER, MUDA: C.ink, BEBAS: GREY} as const;
const CHIP_W = 262;
const CHIP_H = 92;
export const chipXY = (i: number) => ({x: 72 + (i % 3) * (CHIP_W + 14), y: 730 + Math.floor(i / 3) * (CHIP_H + 12)});

export const Roster: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 672, display: 'flex', gap: 34, opacity: prog(t, 0.1, 0.5)}}>
        {(['BERSATU', 'MUDA', 'BEBAS'] as const).map((p) => (
          <div key={p} style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <span style={{width: 18, height: 18, background: PARTY_COLOR[p]}} />
            <span style={{...kick, fontSize: 22, color: C.ink}}>
              {p} {MPS.filter((m) => m.party === p).length}
            </span>
          </div>
        ))}
      </div>
      {MPS.map((m, i) => {
        const {x, y} = chipXY(i);
        const k = prog(t, 0.4 + i * 0.12, 0.7 + i * 0.12, ARRIVE);
        return (
          <div key={m.seat} style={{position: 'absolute', left: x, top: y, width: CHIP_W, height: CHIP_H, ...card, borderColor: PARTY_COLOR[m.party], borderLeftWidth: 10, padding: '12px 16px', ...rise(k)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.ink, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{m.seat}</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: GREY, marginTop: 8, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{m.name}</div>
          </div>
        );
      })}
      <Src text="BERNAMA 29 OKT. 6 MP BEBAS: BEKAS AHLI BERSATU" y={1300} k={prog(t, 2.6, 3.0)} />
    </>
  );
};

// ---------- C03, C05: what the 13 give and what they get (S-ids: give, get) ----------
const GIVE = ['Sokong kerajaan dalam undi percaya', 'Sokong Belanjawan 2027', 'Hingga akhir penggal Parlimen'];
const GET = ['Peruntukan kawasan sama seperti MP kerajaan'];
export const Ledger: React.FC<{id: string; side: 'give' | 'get'}> = ({id, side}) => {
  const t = useT(id);
  const colW = (W - 224 - 20) / 2;
  const col = (title: string, rows: string[], x: number, live: boolean, done: boolean) => (
    <div style={{position: 'absolute', left: x, top: 670, width: colW, height: 470, ...card, borderColor: live ? AMBER : C.dim, opacity: live || done ? 1 : 0.35}}>
      <div style={{background: live ? AMBER : C.dim, color: live ? C.bg : C.ink, fontFamily: MONO, fontSize: 26, letterSpacing: 3, padding: '14px 22px'}}>{title}</div>
      {rows.map((r, i) => {
        const k = done ? 1 : prog(t, 0.6 + i * 1.1, 1.0 + i * 1.1, ARRIVE);
        return (
          <div key={r} style={{display: 'flex', gap: 16, alignItems: 'flex-start', padding: '22px 22px 0', ...rise(k)}}>
            <Mark ok k={done ? 1 : prog(t, 0.8 + i * 1.1, 1.1 + i * 1.1, STAMP)} size={44} />
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: C.ink}}>{r}</div>
          </div>
        );
      })}
    </div>
  );
  return (
    <>
      {col('13 MP BERI', GIVE, 72, side === 'give', side === 'get')}
      {col('13 MP DAPAT', side === 'get' ? GET : [], 72 + colW + 20, side === 'get', false)}
      <Src text={side === 'give' ? 'BERNAMA, MALAYSIAKINI 29 OKT' : 'MUHYIDDIN, DIPETIK MALAYSIAKINI 29 OKT'} y={1160} k={prog(t, 2.4, 2.8)} />
    </>
  );
};

// ---------- C04: Muhyiddin, "not joining the government" (S-ids: oppo) ----------
export const Quote: React.FC<{id: string; photo: string; who: string; quote: string; src: string; credit: string}> = ({id, photo, who, quote, src, credit}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 700, width: 300, height: 380, overflow: 'hidden', ...card, ...rise(prog(t, 0.2, 0.7, ARRIVE))}}>
        <Img src={staticFile(photo)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.25)'}} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1090, ...kick, fontSize: 17, color: C.mid, opacity: prog(t, 0.5, 0.9)}}>{credit}</div>
      <div style={{position: 'absolute', left: 400, top: 700, width: 520, ...rise(prog(t, 0.6, 1.1, ARRIVE))}}>
        <div style={{...kick, fontSize: 22, color: AMBER}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.12, color: C.ink, marginTop: 16}}>{quote}</div>
      </div>
      <Src text={src} y={1150} k={prog(t, 1.6, 2.0)} />
    </>
  );
};

// ---------- C06: about RM3 juta each a year, 13 of them (S-ids: rm3) ----------
export const Money: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const shown = Math.floor(13 * prog(t, 1.2, 4.2, CAMERA));
  return (
    <>
      {MPS.map((m, i) => {
        const {x, y} = chipXY(i);
        const on = i < shown;
        return (
          <div key={m.seat} style={{position: 'absolute', left: x, top: y - 40, width: CHIP_W, height: CHIP_H, ...card, borderColor: on ? AMBER : C.line, background: on ? 'rgba(255,176,0,0.14)' : card.background, padding: '12px 16px', opacity: prog(t, 0.2 + i * 0.03, 0.5 + i * 0.03)}}>
            <div style={{fontFamily: MONO, fontSize: 18, color: GREY, whiteSpace: 'nowrap'}}>{m.seat}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: on ? AMBER : C.mid, marginTop: 6}}>RM3 juta</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1190, display: 'flex', alignItems: 'baseline', gap: 14, opacity: shown > 0 ? 1 : 0}}>
        <span style={big(90, AMBER)}>RM</span>
        <RollingNumber value={shown * 3} digits={2} size={90} />
        <span style={big(90, AMBER)}>juta</span>
        <span style={{...kick, fontSize: 22, color: C.ink, marginLeft: 14, width: 230, lineHeight: 1.4}}>SETAHUN, 13 MP</span>
      </div>
      <Src text="RM3 JUTA: KEFAHAMAN MUHYIDDIN (MALAYSIAKINI). JUMLAH: KIRAAN PAKSI" y={1320} k={prog(t, 3.6, 4.0)} />
    </>
  );
};

// ---------- C07: the two reforms they asked for (S-ids: reform) ----------
const REFORMS = [
  {title: 'Had tempoh Perdana Menteri', sub: 'MAKSIMUM DUA PENGGAL'},
  {title: 'Asingkan Peguam Negara dan Pendakwa Raya', sub: 'DUA JAWATAN BERBEZA'},
];
export const Reforms: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 680, ...kick, fontSize: 23, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>REFORMASI DALAM CSA, SEBELUM PENGGAL TAMAT</div>
      {REFORMS.map((r, i) => (
        <div key={r.title} style={{position: 'absolute', left: 72, top: 750 + i * 250, width: W - 224, height: 220, ...card, borderColor: i === 0 ? AMBER : C.dim, padding: '28px 32px', transform: `translateX(${(1 - prog(t, 0.6 + i * 1.2, 1.3 + i * 1.2, ARRIVE)) * -80}px)`, opacity: prog(t, 0.6 + i * 1.2, 1.1 + i * 1.2)}}>
          <div style={{...kick, fontSize: 21, color: i === 0 ? AMBER : GREY}}>{r.sub}</div>
          <div style={{...big(52), marginTop: 14, lineHeight: 1.1}}>{r.title}</div>
        </div>
      ))}
      <Src text="BERNAMA 29 OKT" y={1270} k={prog(t, 2.6, 3.0)} />
    </>
  );
};
