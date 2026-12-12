// RADAR Mahkamah Rayuan: 72 tahun penjara diganti hukuman mati (30 Nov 2026) hero beats. Plan: research/plan_hukumgantung.md
// (+ _advisor.md). Calm: no gore words, no victim names or photos, no stamp. Rows are by charge, never by victim alone.
// 1 LEDGER: two charge rows, High Court term (36 years + 12 strokes each) quietly struck, then one typed Court of Appeal line.
// 2 JUDGE: the court's reason (Bernama verbatim) + paraphrase. 3 LAW: real Penal Code s.302 (AGC reprint) + Malay reading + bridge.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {readS, wordsOf} from '../sbpkk/Beats';
import {FollowPill} from '../../../components/silent/Follow';

export const X0 = 112;
export const W0 = 818;
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIR = 'radar/hukumgantung/';

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3): number => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const amber = (s: string): React.ReactNode => <span style={{color: AMBER}}>{s}</span>;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const tag: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
const src: React.CSSProperties = {...tag, display: 'inline-block', maxWidth: 818, boxSizing: 'border-box', padding: '3px 10px', border: '2px solid #4A4A47', background: 'rgba(22,22,21,0.92)', color: '#d6d3ca', lineHeight: '28px'};

export const LEDGER_S = 13.5; // 4 kicker + 10 line + ~30 ledger words (2 rows, header, total, final line, chips)
export const JUDGE_S = 10.0; // 4 kicker + 9 line + 15 quote + 9 paraphrase
export const LAW_S = 11.5; // 3 kicker + 11 line + crop label 8 + 15 reading + 9 bridge
export const HERO_S = LEDGER_S + JUDGE_S + LAW_S;
export const AT = {ledger: 0, judge: LEDGER_S, law: LEDGER_S + JUDGE_S};

// ---------- beat 1: the sentence ledger ----------
const ROWS = [
  {k: 'PERTUDUHAN 1', who: 'Bunuh isteri, 27 tahun'},
  {k: 'PERTUDUHAN 2', who: 'Bunuh anak tiri, 11 tahun'},
];
export const LedgerBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, LEDGER_S, 0.4, 0.35);
  if (k <= 0) return null;
  const head = prog(T, 0.2, 0.7, ARRIVE);
  const total = prog(T, 2.6, 3.1, ARRIVE);
  const strike = prog(T, 4.6, 5.4, ARRIVE);
  const fin = prog(T, 5.6, 6.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 610, ...tag, ...rise(head, 8), opacity: head * (1 - fin)}}>MAHKAMAH TINGGI MELAKA, 18 OGOS 2025</div>
      <div style={{position: 'absolute', left: X0, top: 610, ...tag, color: AMBER, opacity: fin}}>MAHKAMAH RAYUAN, 30 NOV 2026</div>
      {ROWS.map((r, i) => {
        const v = prog(T, 0.6 + i * 0.7, 1.1 + i * 0.7, ARRIVE);
        const y = 652 + i * 112;
        return (
          <div key={r.k} style={{position: 'absolute', left: X0, top: y, width: W0, height: 98, boxSizing: 'border-box', padding: '12px 18px', background: 'rgba(22,22,21,0.94)', borderLeft: '6px solid #8C8C88', ...rise(v, 12)}}>
            <div style={{...tag, color: INK}}>{r.k}</div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
              <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: INK}}>{r.who}</span>
              <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 32, color: INK}}>
                <span style={{opacity: 1 - fin, position: 'relative'}}>
                  36 tahun + 12 sebatan
                  <span style={{position: 'absolute', left: 0, top: '52%', height: 4, width: `${100 * strike}%`, background: INK}} />
                </span>
                <span style={{position: 'absolute', right: 0, top: 0, whiteSpace: 'nowrap', color: AMBER, opacity: fin}}>Hukuman mati</span>
              </span>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 884, width: W0, ...tag, color: INK, lineHeight: 1.35, ...rise(total, 8), opacity: total * (1 - 0.45 * strike)}}>
        SEBELUM INI: JUMLAH 72 TAHUN DAN 24 SEBATAN, DIJALANI BERTURUT-TURUT. SUMBER: THE STAR, 18 OGOS 2025
      </div>
      <div style={{position: 'absolute', left: X0, top: 950, width: W0, ...tag, color: AMBER, lineHeight: 1.35, ...rise(fin, 8)}}>SEBULAT SUARA, PANEL TIGA HAKIM. SUMBER: BERNAMA, 30 NOV</div>
    </div>
  );
};

// ---------- beat 2: the court's reason ----------
export const JudgeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, JUDGE_S, 0.4, 0.3);
  if (k <= 0) return null;
  const q = prog(T, 0.3, 0.9, ARRIVE);
  const p = prog(T, 4.6, 5.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 620, width: W0, boxSizing: 'border-box', padding: '22px 26px', background: 'rgba(242,241,236,0.96)', ...rise(q, 16), boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: '#4a4a47'}}>HAKIM DATUK AZMAN ABDULLAH, MAHKAMAH RAYUAN</div>
        <div style={{marginTop: 12, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.15, color: '#111'}}>“Walaupun ia berlaku dalam transaksi yang sama tetapi ia melibatkan dua orang mangsa.”</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 900, width: W0, ...rise(p, 12)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.18, color: INK}}>Mahkamah sifatkan perbuatan itu {amber('kejam dan amat menyayat hati.')}</div>
        <div style={{marginTop: 14, ...src}}>SUMBER: BERNAMA, LAPORAN SINAR HARIAN, 30 NOV</div>
      </div>
    </div>
  );
};

// ---------- beat 3: the law (real s.302 crop) ----------
export const LawBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, LAW_S, 0.4, 0.35);
  if (k <= 0) return null;
  const crop = prog(T, 0.3, 0.9, ARRIVE);
  const read = prog(T, 2.4, 3.0, ARRIVE);
  const ch = (W0 / 1397) * 350;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 606, width: W0, height: ch, overflow: 'hidden', background: '#fff', borderRadius: 4, boxShadow: '0 14px 30px rgba(0,0,0,0.6)', ...rise(crop, 14)}}>
        <Img src={staticFile(`${DIR}s302.png`)} style={{width: W0, height: ch, display: 'block', transformOrigin: '30% 60%', transform: `scale(${1 + 0.04 * prog(T, 0, LAW_S)})`}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 606 + ch + 10, ...tag, opacity: crop}}>KANUN KESEKSAAN S.302, AGC, SETAKAT 4 JULAI 2023</div>
      <div style={{position: 'absolute', left: X0, top: 860, width: W0, ...rise(read, 12)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.18, color: INK}}>Hakim boleh pilih: {amber('hukuman mati,')} atau penjara 30 hingga 40 tahun dan sekurang-kurangnya 12 sebatan.</div>
      </div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line per beat. */
export const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [AT.ledger, AT.judge, 'MAHKAMAH RAYUAN, PUTRAJAYA', <>Hukuman {amber('72 tahun penjara')} diganti dengan {amber('hukuman mati.')}</>],
    [AT.judge, AT.law, 'SEBAB, KATA MAHKAMAH', <>Rayuan supaya hukuman dijalani serentak {amber('ditolak.')}</>],
    [AT.law, HERO_S, 'UNDANG-UNDANG SEJAK JULAI 2023', <>Hukuman mati {amber('tidak lagi wajib.')} Kali ini mahkamah {amber('memilihnya.')}</>],
  ];
  return (
    <>
      {items.map(([a, b, kk, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{kk}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

// ---------- sign-off (Fable pick A; user OK needed): condolences, no question ----------
export const END = {
  e1: 'Takziah kepada keluarga mangsa.',
  e2: 'Rayuan ke Mahkamah Persekutuan belum dilaporkan. Kami kemas kini bila ada.',
  src: 'SUMBER: BERNAMA, LAPORAN SINAR HARIAN (30 NOV). TIADA LAPORAN RAYUAN SETAKAT SELASA MALAM, 1 DIS.',
};
const E2_AT = readS(wordsOf(END.e1)) + 0.1;
const FOLLOW_AT = E2_AT + readS(wordsOf(END.e2)) + 0.2;
const PILL_S = 2.2;
export const SIGN_S = Math.round((FOLLOW_AT + PILL_S + 0.2) * 20) / 20;
export const SIGN_CUES = {end2: E2_AT};
const big: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const p1 = prog(T, 0.25, 0.75, ARRIVE);
  const p2 = prog(T, E2_AT, E2_AT + 0.5, ARRIVE);
  const drift = 1 + 0.025 * prog(T, 0, SIGN_S, (x) => x);
  const f = T - FOLLOW_AT;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${drift})`, transformOrigin: '10% 45%'}}>
        <div style={{position: 'absolute', left: X0, top: 600, width: 820, ...big, ...rise(p1)}}>{END.e1}</div>
        <div style={{position: 'absolute', left: X0, top: 760, width: 820, ...big, fontSize: 50, color: AMBER, ...rise(p2)}}>{END.e2}</div>
        <div style={{position: 'absolute', left: X0, top: 1010, width: 820, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, opacity: p1}}>{END.src}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{f > 0 && f < PILL_S ? <FollowPill t={f} dur={PILL_S} floor /> : null}</div>
    </div>
  );
};
