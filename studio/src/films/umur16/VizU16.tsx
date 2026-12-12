import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {Question} from '../../components/silent/Question';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS "Umur 16" (research/fokus_umur16_facts.md). Real artifacts: the MCMC Child Protection Code and its FAQ (PDF pages
// rendered from mcmc.gov.my, 11 Nov 2026) and Teo Nie Ching's own answer (Parlimen feed). Page-wording cards are re-set text, labelled as quotes.

const PAPER = '#EDEBE4';
const INK = '#151515';
const RED = '#C24A1C';
const X = 72;
const WW = W - 144;

const Label: React.FC<{text: string; color: string; k: number}> = ({text, color, k}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color, border: `2px solid ${color}`, padding: '3px 10px', opacity: k}}>{text}</span>
);

// ---------- U01 (hook): the rule, as MCMC's own three age bands ----------
const BANDS = [
  {age: '15 KE BAWAH', rule: 'Tiada akaun media sosial', hot: true},
  {age: '16 DAN 17', rule: 'Dibenarkan, dengan kawalan ibu bapa', hot: false},
  {age: '18 KE ATAS', rule: 'Bebas guna', hot: false},
];
export const Rule: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      {BANDS.map((b, i) => {
        const k = prog(t, 0.9 + i * 0.7, 1.3 + i * 0.7, ARRIVE);
        const stamp = b.hot ? prog(t, 1.5, 1.9, STAMP) : 0;
        return (
          <div key={b.age} style={{position: 'absolute', left: X, top: 1100 + i * 100, width: WW, height: 88, display: 'flex', alignItems: 'center', gap: 22, borderBottom: `2px solid ${C.dim}`, ...rise(k)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: b.hot ? AMBER : GREY, width: 218, flexShrink: 0}}>{b.age}</div>
            <div style={{...big(36, b.hot ? AMBER : C.ink), flex: 1, letterSpacing: -0.6}}>{b.rule}</div>
            {stamp > 0 ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.bg, background: AMBER, padding: '4px 10px', opacity: stamp, transform: `scale(${1.3 - 0.3 * stamp})`}}>KOD MCMC</div> : null}
          </div>
        );
      })}
      <Src text="LAMAN MCMC, BAWAH 16 TAHUN, DIBACA 11 NOV" y={1408} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U02: which platforms ----------
const PLATFORMS = ['Facebook', 'Instagram', 'TikTok', 'YouTube'];
export const Platforms: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 690, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>TERMASUK</div>
      {PLATFORMS.map((p, i) => {
        const k = prog(t, 0.6 + i * 0.35, 1.0 + i * 0.35, ARRIVE);
        return (
          <div key={p} style={{position: 'absolute', left: X + (i % 2) * (WW / 2 + 8), top: 750 + Math.floor(i / 2) * 190, width: WW / 2 - 8, height: 170, ...card, borderColor: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', ...big(60), ...rise(k)}}>{p}</div>
        );
      })}
      <Src text="FAQ MCMC, SOALAN 27" y={1270} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- real document crops: one source page, a band of it, highlights on lines ----------
const DOC_W = 1191; // the PDF pages are rendered at 2x (595 x 842 pt)
type Band = {y: number; h?: number; x?: number; w?: number; at: number; to: number}; // y, h, x, w in source pixels
const DocCrop: React.FC<{t: number; src: string; y0: number; h: number; top: number; k: number; bands: Band[]}> = ({t, src, y0, h, top, k, bands}) => {
  const s = WW / DOC_W;
  return (
    <div style={{position: 'absolute', left: X, top, width: WW, height: h * s, overflow: 'hidden', background: '#fff', ...rise(k)}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: -y0 * s, width: WW}} />
      {bands.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: (b.x ?? 160) * s, top: (b.y - y0 - 4) * s, width: (b.w ?? 940) * s * prog(t, b.at, b.to, CAMERA), height: (b.h ?? 34) * s, background: 'rgba(255,176,0,0.4)', mixBlendMode: 'multiply'}} />
      ))}
    </div>
  );
};

// ---------- U03: FAQ page, the six-month grace period ----------
export const FaqGrace: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.4, 0.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>FAQ MCMC VERSI INGGERIS, SOALAN 14</div>
      <DocCrop t={t} src="umur16/faq_p5.png" y0={1140} h={380} top={690} k={k} bands={[{y: 1290, at: 1.6, to: 2.4, h: 34}]} />
      <div style={{position: 'absolute', left: X, top: 690 + 380 * (WW / DOC_W) + 28, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 2.2, 2.6, ARRIVE))}}>
        <div style={{...big(96, AMBER), letterSpacing: -3}}>6 bulan</div>
        <div style={{...big(34), letterSpacing: -0.3}}>untuk akaun sedia ada</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1150, opacity: prog(t, 3.4, 3.8)}}><Label text="DISAHKAN KENYATAAN MCMC, 1 JUN" color={AMBER} k={1} /></div>
      <Src text="FAQ MCMC; KENYATAAN MCMC 1 JUN (BERNAMA)" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U04: the six months, to scale, with the day of the Dewan Rakyat answer ----------
const MONTHS = ['JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS'];
export const SixMonths: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cell = WW / 7;
  const fill = prog(t, 0.6, 2.4, CAMERA);
  const today = X + (5 + 10 / 30) * cell; // 11 Nov: five months and ten days after 1 Jun
  const done = prog(t, 2.4, 2.9, STAMP);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 700, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>TEMPOH ENAM BULAN, DIKIRA DARI 1 JUN</div>
      <div style={{position: 'absolute', left: X, top: 800, width: WW, height: 72, border: `2px solid ${C.dim}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: X, top: 800, width: Math.min(today - X, 6 * cell * fill), height: 72, background: AMBER}} />
      <div style={{position: 'absolute', left: today, top: 800, width: Math.max(0, 6 * cell * fill - (today - X)), height: 72, background: 'rgba(255,176,0,0.3)'}} />
      {MONTHS.map((m, i) => (
        <div key={m} style={{position: 'absolute', left: X + i * cell, top: 890, width: cell, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: i === 6 ? AMBER : GREY}}>{m}</div>
      ))}
      <div style={{position: 'absolute', left: today - 2, top: 752, width: 4, height: 120, background: C.ink, opacity: prog(t, 1.6, 2.0)}} />
      <div style={{position: 'absolute', left: today - 70, top: 712, width: 140, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.bg, background: C.ink, padding: '3px 0', opacity: prog(t, 1.8, 2.2)}}>11 NOV</div>
      <div style={{position: 'absolute', left: X + 6.5 * cell - 60, top: 944, width: 120, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.bg, background: AMBER, padding: '3px 0', opacity: done, transform: `scale(${1.3 - 0.3 * done})`}}>TAMAT</div>
      <Src text="KENYATAAN MCMC 1 JUN; WONG SHU QI 11 NOV; KIRAAN PAKSI" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U05: who MCMC has already directed ----------
const DIRECTED = ['Meta', 'TikTok', 'Google'];
export const Directed: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const w = (WW - 2 * 16) / 3;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 700, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>ARAHAN MCMC SUDAH DIKELUARKAN KEPADA</div>
      {DIRECTED.map((p, i) => (
        <div key={p} style={{position: 'absolute', left: X + i * (w + 16), top: 760, width: w, height: 120, ...card, borderColor: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', ...big(46), ...rise(prog(t, 0.5 + i * 0.35, 0.9 + i * 0.35, ARRIVE))}}>{p}</div>
      ))}
      <div style={{position: 'absolute', left: X, top: 920, opacity: prog(t, 1.8, 2.1)}}><Label text="DI BAWAH AKTA KESELAMATAN DALAM TALIAN 2025" color={AMBER} k={1} /></div>
      <div style={{position: 'absolute', left: X, top: 986, ...big(34), letterSpacing: -0.3, ...rise(prog(t, 2.3, 2.7, ARRIVE))}}>Mereka turut diminta beri maklumat tentang pelaksanaannya.</div>
      <Src text="TEO NIE CHING, DEWAN RAKYAT, 11 NOV" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U07: existing accounts, two lanes ----------
export const Lanes: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = [
    {age: '16 KE ATAS', head: 'Sahkan umur', note: 'kaedahnya berbeza di setiap platform', color: C.ink},
    {age: 'BAWAH 16', head: 'Sebulan muat turun gambar dan video', note: 'sebelum platform bertindak', color: AMBER},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>AKAUN YANG SUDAH ADA</div>
      {rows.map((r, i) => (
        <div key={r.age} style={{position: 'absolute', left: X, top: 710 + i * 270, width: WW, ...card, borderColor: i === 1 ? AMBER : C.dim, padding: '24px 28px', ...rise(prog(t, 0.5 + i * 1.6, 0.9 + i * 1.6, ARRIVE))}}>
          <div style={{...kick, fontSize: 24, color: i === 1 ? AMBER : GREY}}>{r.age}</div>
          <div style={{...big(46, r.color), marginTop: 12, letterSpacing: -0.8}}>{r.head}</div>
          <div style={{...kick, fontSize: 22, marginTop: 10, textTransform: 'none', letterSpacing: 0.4}}>{r.note}</div>
        </div>
      ))}
      <Src text="FAQ MCMC, SOALAN 14" y={1296} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U08: the Code's own clause on age checks ----------
export const CpcAge: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.4, 0.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>KOD PERLINDUNGAN KANAK-KANAK, SEKSYEN 3</div>
      <DocCrop t={t} src="umur16/cpc_p6.png" y0={214} h={530} top={690} k={k} bands={[{y: 313, at: 1.0, to: 1.5, x: 500, w: 215}, {y: 650, at: 1.8, to: 2.4, w: 900}]} />
      <DocCrop t={t} src="umur16/cpc_p6.png" y0={1224} h={70} top={690 + 530 * (WW / DOC_W) + 18} k={prog(t, 2.8, 3.3, ARRIVE)} bands={[{y: 1236, at: 3.6, to: 4.3, x: 380, w: 385}]} />
      <Src text="MCMC, KOD PERLINDUNGAN KANAK-KANAK, 22 MEI 2026" y={1296} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U10: parents are not the target, the platform is ----------
export const Penalty: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.4, 0.9, ARRIVE);
  const s = WW / DOC_W;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>FAQ MCMC, SOALAN 24 DAN 23</div>
      <DocCrop t={t} src="umur16/faqbm_p11.png" y0={1255} h={160} top={690} k={k} bands={[{y: 1347, at: 1.2, to: 2.0, x: 214, w: 832, h: 66}]} />
      <DocCrop t={t} src="umur16/faqbm_p11.png" y0={745} h={235} top={690 + 160 * s + 16} k={prog(t, 2.6, 3.1, ARRIVE)} bands={[{y: 880, at: 3.4, to: 3.9, x: 495, w: 551, h: 32}, {y: 913, at: 3.9, to: 4.2, x: 212, w: 72, h: 32}]} />
      <div style={{position: 'absolute', left: X, top: 690 + 395 * s + 44, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 4.2, 4.6, ARRIVE))}}>
        <div style={{...big(120, AMBER), letterSpacing: -4}}>RM10 juta</div>
        <div style={{...big(34), letterSpacing: -0.3}}>penalti terhadap platform</div>
      </div>
      <Src text="MCMC.GOV.MY, FAQ KOD PERLINDUNGAN KANAK-KANAK" y={1296} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U11: two MCMC documents, one question ----------
const Quote: React.FC<{y: number; k: number; who: string; children: React.ReactNode; hot?: boolean}> = ({y, k, who, children, hot}) => (
  <div style={{position: 'absolute', left: X, top: y, width: WW, background: PAPER, padding: '20px 28px', boxSizing: 'border-box', borderLeft: hot ? `10px solid ${AMBER}` : '10px solid #888', ...rise(k)}}>
    <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: '#555'}}>{who}</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: INK, marginTop: 10}}>{children}</div>
  </div>
);
const Mark: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <span style={{background: `linear-gradient(90deg, ${AMBER} ${k * 100}%, transparent ${k * 100}%)`, fontWeight: 800}}>{children}</span>
);
// The page quote is MCMC's own Malay (mcmc.gov.my/ms/onsa/under-16, read 11 Nov); the FAQ half below is the real PDF page 10 of the BM FAQ.
export const TXT = {
  page: 'Namun, anda masih boleh menggunakan media sosial melalui akaun ibu bapa atau penjaga dengan pemantauan mereka.',
  pageMark: 'masih boleh',
};
export const Tension: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const [a0, a1] = TXT.page.split(TXT.pageMark);
  return (
    <>
      <Quote y={650} k={prog(t, 0.5, 1.0, ARRIVE)} who="LAMAN MCMC, BAWAH 16 TAHUN, DIBACA 11 NOV">
        {a0}<Mark k={prog(t, 2.0, 2.6, CAMERA)}>{TXT.pageMark}</Mark>{a1}
      </Quote>
      <div style={{position: 'absolute', left: X, top: 930, ...kick, fontSize: 22, color: AMBER, opacity: prog(t, 3.4, 3.7)}}>FAQ MCMC, SOALAN 21</div>
      <DocCrop t={t} src="umur16/faqbm_p10.png" y0={480} h={168} top={974} k={prog(t, 3.6, 4.1, ARRIVE)} bands={[{y: 576, at: 5.0, to: 5.8, x: 214, w: 840, h: 62}]} />
      <Src text="MCMC.GOV.MY, LAMAN DAN FAQ VERSI BM" y={1296} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- U12: what is settled and what is not ----------
const KNOWN = ['Bawah 16 tak dibenarkan daftar akaun', 'Platform 8 juta pengguna ke atas kena patuh', 'Ibu bapa bukan sasaran tindakan'];
const UNKNOWN = ['Berapa akaun sudah disahkan dan ditutup', 'Mula laksana: awal Disember atau awal Januari', 'Bila sebulan muat turun data bermula'];
export const Board: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const row = (txt: string, i: number, y: number, hot: boolean, at: number) => (
    <div key={txt} style={{position: 'absolute', left: X, top: y + i * 80, width: WW, height: 72, display: 'flex', alignItems: 'center', gap: 18, borderBottom: `2px solid ${C.dim}`, ...rise(prog(t, at + i * 0.5, at + 0.4 + i * 0.5, ARRIVE))}}>
      {hot ? (
        <div style={{width: 34, height: 34, flexShrink: 0, border: `3px solid ${AMBER}`}} />
      ) : (
        <svg width="34" height="34" viewBox="0 0 34 34" style={{flexShrink: 0}}><rect x="1" y="1" width="32" height="32" fill={GREY} /><polyline points="8,18 15,25 27,9" fill="none" stroke={C.bg} strokeWidth="4" /></svg>
      )}
      <div style={{...big(34, hot ? AMBER : C.ink), letterSpacing: -0.4}}>{txt}</div>
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...kick, fontSize: 24, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>SUDAH JELAS</div>
      {KNOWN.map((r, i) => row(r, i, 690, false, 0.4))}
      <div style={{position: 'absolute', left: X, top: 960, ...kick, fontSize: 24, color: AMBER, opacity: prog(t, 2.6, 2.9)}}>BELUM JELAS</div>
      {UNKNOWN.map((r, i) => row(r, i, 1010, true, 3.0))}
    </>
  );
};

// ---------- question + its premise ----------
const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: X, top: 470, width: WW, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, textTransform: 'none', letterSpacing: 0.5, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      MCMC kata platform kena sahkan umur. Ibu bapa digalakkan memantau.
    </div>
  );
};
export const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

// ---------- cover ----------
export const U16Cover: React.FC = () => (
  <Cover
    floor
    photo={{src: 'umur16/cover_crop.jpg', credit: 'Foto: Tracy Le Blanc, CC0', focusX: 540, scale: 1.0, top: 150}}
    kicker="Kata MCMC, sejak 1 Jun 2026"
    pre="Akaun media sosial"
    lines={['BAWAH 16']}
  />
);
