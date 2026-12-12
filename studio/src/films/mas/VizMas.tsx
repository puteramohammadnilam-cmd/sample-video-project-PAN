import React from 'react';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {Stamp} from '../radar/fxBold';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS MAS / Amadeus (research/fokus_mas_amadeus_facts.md). Primary notices only on screen: MAS website
// (31 Okt), JAL (30 Okt), Cathay Pacific (30 Okt). The phishing message is a drawn ILUSTRASI, never a real one.

const PAPER = '#EDEBE4';
const INK = '#151515';

// ---------- M01: MAS's own words (malaysiaairlines.com, "Cybersecurity Incident Involving Third-Party Technology Provider") ----------
export const Notice: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const doc = prog(t, 0.9, 1.4, ARRIVE);
  const mark = prog(t, 2.2, 2.8, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144, background: PAPER, padding: '26px 32px', boxSizing: 'border-box', ...rise(doc)}}>
        <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: '#555'}}>KENYATAAN MALAYSIA AIRLINES, 31 OKT: INSIDEN SIBER DI AMADEUS</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 31, lineHeight: 1.32, color: INK, marginTop: 14}}>
          The incident{' '}
          <span style={{background: `linear-gradient(90deg, ${AMBER} ${mark * 100}%, transparent ${mark * 100}%)`, fontWeight: 800}}>may have affected certain customer information</span> processed through Amadeus between August 2023 and September 2026.
        </div>
      </div>
    </>
  );
};

// ---------- M02: the exposure window, 10 Aug 2023 to 23 Sep 2026 (JAL notice, from Amadeus) ----------
const M0 = 2023; // axis: Jan 2023 .. Dec 2026, 48 months
const mx = (y: number, m: number, d = 1) => (y - M0) * 12 + (m - 1) + (d - 1) / 30;
export const Window: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const L = 72;
  const R = W - 72;
  const X = (v: number) => L + ((R - L) * v) / 48;
  const run = prog(t, 0.9, 3.6, CAMERA);
  const a = mx(2023, 8); // MAS gives months only (Aug 2023 to Sep 2026); v1 showed JAL's exact days on MAS's scene
  const b = mx(2026, 10);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>TEMPOH DATA BOLEH DICAPAI</div>
      {[2023, 2024, 2025, 2026].map((y) => (
        <React.Fragment key={y}>
          <div style={{position: 'absolute', left: X(mx(y, 1)), top: 760, width: 2, height: 150, background: '#3A3A37', opacity: prog(t, 0.2, 0.6)}} />
          <div style={{position: 'absolute', left: X(mx(y, 1)) + 10, top: 930, ...kick, fontSize: 24, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>{y}</div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: L, top: 800, width: R - L, height: 70, background: '#1E1E1C', opacity: prog(t, 0.3, 0.7)}} />
      <div style={{position: 'absolute', left: X(a), top: 800, width: (X(b) - X(a)) * run, height: 70, background: AMBER}} />
      <div style={{position: 'absolute', left: X(a), top: 712, ...kick, fontSize: 21, color: AMBER, opacity: prog(t, 0.9, 1.3)}}>OGOS 2023</div>
      <div style={{position: 'absolute', left: X(b) - 300, top: 712, width: 300, textAlign: 'right', ...kick, fontSize: 21, color: AMBER, opacity: prog(t, 3.4, 3.8)}}>SEPTEMBER 2026</div>
      <div style={{position: 'absolute', left: 72, top: 1010, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 1.0, 1.4, ARRIVE))}}>
        <div style={{...big(120, AMBER), letterSpacing: -5}}>3</div>
        <div style={{...big(40)}}>tahun lebih</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1150, width: W - 144, ...big(34), lineHeight: 1.25, ...rise(prog(t, 4.2, 4.6, ARRIVE))}}>
        Tempah tiket MAS dalam tempoh ini? Data anda mungkin terlibat.
      </div>
      <Src text="MALAYSIA AIRLINES, 31 OKT" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- M03: where the data sits: you, the airline, Amadeus ----------
export const Chain: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const box = (y: number, k: number, title: string, sub: string, hot: boolean) => (
    <div style={{position: 'absolute', left: 72, top: y, width: W - 144, ...card, borderColor: hot ? AMBER : '#3A3A37', padding: '18px 26px', ...rise(k)}}>
      <div style={{...big(44, hot ? AMBER : C.ink)}}>{title}</div>
      <div style={{...kick, fontSize: 21, marginTop: 8, color: hot ? C.ink : GREY, textTransform: 'none', letterSpacing: 0.5}}>{sub}</div>
    </div>
  );
  const arrow = (y: number, k: number) => <div style={{position: 'absolute', left: W / 2 - 3, top: y, width: 6, height: 44 * k, background: '#4A4945'}} />;
  return (
    <>
      {box(650, prog(t, 0.2, 0.6, ARRIVE), 'Anda', 'Tempah tiket di laman, apl atau kaunter MAS', false)}
      {arrow(788, prog(t, 0.7, 1.0))}
      {box(840, prog(t, 0.9, 1.3, ARRIVE), 'Malaysia Airlines', 'Sistem IT MAS sendiri tidak diceroboh, kata MAS', false)}
      {arrow(978, prog(t, 1.4, 1.7))}
      {box(1030, prog(t, 1.6, 2.0, ARRIVE), 'Amadeus', 'Sistem tempahan ratusan syarikat penerbangan. Data tempahan dicapai tanpa izin, kata JAL dan Cathay', true)}
      <Stamp text="AKSES TANPA IZIN" k={prog(t, 2.6, 3.1, STAMP)} size={26} color="#C24A1C" bg="rgba(5,5,5,0.9)" rot={-3} style={{left: W - 72 - 360, top: 1054}} /> {/* inside the Amadeus box; v1 "DICEROBOH" sat under the MAS box */}
      <Src text="MAS 31 OKT; JAL 30 OKT; CATHAY PACIFIC 30 OKT" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- M04-M05 (hero): what each airline told its customers, from their own notices ----------
type Cell = {v: string; ok: boolean};
const COLS: {name: string; date: string; cells: Cell[]}[] = [
  {name: 'JAL', date: '30 OKT', cells: [{v: '92,000 pelanggan', ok: true}, {v: 'Disenarai, termasuk pasport', ok: true}, {v: 'Sudah e-mel', ok: true}]},
  {name: 'CATHAY', date: '30 OKT', cells: [{v: '53,000 tempahan', ok: true}, {v: 'Disenarai, termasuk dokumen', ok: true}, {v: 'Akan maklum', ok: true}]},
  {name: 'MAS', date: '31 OKT', cells: [{v: 'Tidak disebut', ok: false}, {v: 'Tidak disenarai', ok: false}, {v: 'Tidak disebut', ok: false}]},
];
const ROWS = ['Berapa terjejas', 'Data apa', 'Maklum terus pelanggan']; // v2: apology row dropped, the line lists three gaps
const ROW_Y = [790, 905, 1050];
const TABLE_R = 920; // TikTok's right rail starts at x 930
/** first: the JAL/Cathay line; masId: the line that fills the MAS column (the board stays put across both). */
export const makeScore = (first: string, masId: string): React.FC<{id: string}> => () => {
  const t = useT(first);
  const tm = useT(masId);
  const colW = (TABLE_R - 72 - 200) / 3;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 640, ...kick, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>APA YANG SETIAP SYARIKAT BERITAHU</div>
      {COLS.map((c, ci) => {
        const isMas = ci === 2;
        const head = isMas ? prog(tm, 0.2, 0.6, ARRIVE) : prog(t, 0.3 + ci * 0.3, 0.7 + ci * 0.3, ARRIVE);
        return (
          <div key={c.name} style={{position: 'absolute', left: 72 + 200 + ci * colW, top: 690, width: colW - 12, ...rise(head)}}>
            <div style={{...big(36, isMas ? AMBER : C.ink)}}>{c.name}</div>
            <div style={{...kick, fontSize: 18}}>{c.date}</div>
          </div>
        );
      })}
      {ROWS.map((r, ri) => {
        const y = ROW_Y[ri];
        const rk = prog(t, 0.9 + ri * 0.5, 1.3 + ri * 0.5, ARRIVE);
        return (
          <React.Fragment key={r}>
            <div style={{position: 'absolute', left: 72, top: y, width: TABLE_R - 72, height: 2, background: '#2A2A28', opacity: rk}} />
            <div style={{position: 'absolute', left: 72, top: y + 16, width: 190, ...big(28, '#CFCFCB'), letterSpacing: 0, lineHeight: 1.15, opacity: rk}}>{r}</div>
            {COLS.map((c, ci) => {
              const isMas = ci === 2;
              const k = isMas ? prog(tm, 0.6 + ri * 0.45, 1.0 + ri * 0.45, ARRIVE) : prog(t, 1.1 + ri * 0.5 + ci * 0.15, 1.5 + ri * 0.5 + ci * 0.15, ARRIVE);
              const cell = c.cells[ri];
              return (
                <div key={c.name} style={{position: 'absolute', left: 72 + 200 + ci * colW, top: y + 12, width: colW - 12, padding: '6px 10px', boxSizing: 'border-box', background: cell.ok ? 'transparent' : 'rgba(255,176,0,0.12)', border: cell.ok ? 'none' : `2px dashed ${AMBER}`, ...big(30, cell.ok ? C.ink : AMBER), letterSpacing: 0, lineHeight: 1.12, ...rise(k)}}>
                  {cell.v}
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
      <Src text="NOTIS RASMI JAL, CATHAY (30 OKT) DAN MAS (31 OKT)" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- M08: what a fake message could look like (ILUSTRASI, generic, no real link) ----------
export const Phish: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const msg = prog(t, 0.3, 0.8, ARRIVE);
  const flag = (y: number, k: number, text: string) => (
    <div style={{position: 'absolute', left: 120, top: y, display: 'flex', alignItems: 'center', gap: 16, ...rise(k)}}>
      <div style={{width: 18, height: 18, background: AMBER}} />
      <div style={{...big(30)}}>{text}</div>
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 640, ...kick, color: AMBER, opacity: prog(t, 0.1, 0.4)}}>CONTOH MESEJ PALSU, ILUSTRASI</div>
      <div style={{position: 'absolute', left: 120, top: 700, width: W - 240, background: '#26262A', borderRadius: 28, padding: '26px 30px', boxSizing: 'border-box', ...rise(msg)}}>
        <div style={{fontFamily: SANS, fontSize: 30, lineHeight: 1.35, color: '#E8E8E8'}}>
          Encik Ahmad, penerbangan <span style={{color: AMBER, fontWeight: 700}}>MH 0000</span> anda pada 12 Dis dibatalkan. Bayar RM15 untuk tukar tarikh: <span style={{textDecoration: 'underline'}}>pautan-palsu</span>
        </div>
      </div>
      <Stamp text="CONTOH PALSU" k={prog(t, 1.0, 1.5, STAMP)} size={36} color="#C24A1C" bg="rgba(38,38,42,0.92)" style={{left: W - 120 - 330, top: 840}} />
      <div style={{position: 'absolute', left: 120, top: 960, ...kick, color: AMBER, opacity: prog(t, 1.6, 2.0)}}>TANDA MESEJ PALSU</div>
      {flag(1010, prog(t, 1.8, 2.2, ARRIVE), 'Minta bayaran segera')}
      {flag(1080, prog(t, 2.6, 3.0, ARRIVE), 'Pautan bukan laman rasmi MAS')}
      {flag(1150, prog(t, 3.4, 3.8, ARRIVE), 'Desak anda bertindak cepat')}
      <Src text="ILUSTRASI PAKSI. NAMA DAN NOMBOR REKAAN" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- M09: what to do ----------
export const Dont: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const row = (y: number, k: number, head: string, sub: string) => (
    <div style={{position: 'absolute', left: 72, top: y, width: W - 144, ...card, borderColor: '#3A3A37', padding: '18px 26px', ...rise(k)}}>
      <div style={{...big(38)}}>{head}</div>
      <div style={{...kick, fontSize: 20, marginTop: 6}}>{sub}</div>
    </div>
  );
  return (
    <>
      {row(650, prog(t, 0.3, 0.7, ARRIVE), 'Jangan beri nombor kad atau OTP', 'MAS: TIADA BUKTI DATA KEWANGAN DICAPAI')}
      {row(820, prog(t, 1.4, 1.8, ARRIVE), 'Waspada mesej yang tidak diminta', 'NASIHAT MAS, 31 OKT')}
      {row(990, prog(t, 2.5, 2.9, ARRIVE), 'Semak tempahan di laman atau apl rasmi', 'BUKAN MELALUI PAUTAN DALAM MESEJ')}
      <Src text="MALAYSIA AIRLINES 31 OKT; AMADEUS, OKT 2026" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- M10: the premise above the question ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, textTransform: 'none', letterSpacing: 0.5, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      JAL dan Cathay sudah umum angka. Kenyataan MAS belum.
    </div>
  );
};

// ---------- cover: MAS A350 9M-MAF (Negaraku livery), Masakatsu Ukon, CC BY-SA 2.0 ----------
export const MasCover: React.FC = () => (
  <Cover
    photo={{src: 'fokusmas/mas_a350.jpg', credit: 'Foto: Masakatsu Ukon, CC BY-SA 2.0', focusX: 960, scale: 0.95, top: 120}}
    kicker="Malaysia Airlines, 31 Okt 2026"
    pre="Data pelanggan mungkin terjejas"
    lines={['3 TAHUN DATA']}
  />
);

