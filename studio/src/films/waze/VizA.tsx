import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {Stamp} from '../radar/fxBold';

// 2D graphics for FOKUS Waze, chapters 1 to 3. Every fact maps to a row in research/fokus_waze_facts.md (ids in comments).
// Literal pictures only: the real terms clause, a letter, a drawn day route labelled ILUSTRASI.

export const AMBER = BRAND.accent;
export const GREY = '#A9A8A2';
export const card: React.CSSProperties = {background: 'rgba(5,5,5,0.94)', border: `2px solid ${C.dim}`, boxSizing: 'border-box'};
export const kick: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: GREY, textTransform: 'uppercase'};
export const big = (size: number, color: string = C.ink): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: -1.2, color});
export const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 24}px)`});

/** Seconds into this line. */
export const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return (frame - at(id)) / fps;
};

export const Src: React.FC<{text: string; y: number; k: number; x?: number}> = ({text, y, k, x = 72}) => (
  <div style={{position: 'absolute', left: x, top: y, ...kick, fontSize: 19, color: C.mid, opacity: k}}>{text}</div>
);

/** The Waze wordmark (Commons, public domain), drawn white on dark. */
export const WazeMark: React.FC<{h: number; style?: React.CSSProperties}> = ({h, style}) => (
  <Img src={staticFile('shared/assets/waze_logo_2022.png')} style={{height: h, width: (h * 1024) / 296, filter: 'invert(1)', ...style}} />
);

/** A highlighter pass over inline text that may wrap: the background grows left to right across the line fragments. */
export const Sweep: React.FC<{s: number; children: React.ReactNode}> = ({s, children}) => (
  <span style={{backgroundImage: `linear-gradient(${AMBER}, ${AMBER})`, backgroundRepeat: 'no-repeat', backgroundSize: `${s * 100}% 100%`, padding: '0 4px'}}>{children}</span>
);

/** Ticks and crosses, drawn (the brand fonts have no glyphs for them). */
export const Mark: React.FC<{ok: boolean; k: number; size?: number}> = ({ok, k, size = 60}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{transform: `scale(${k})`, flex: 'none'}}>
    <rect x={2} y={2} width={60} height={60} fill="none" stroke={ok ? AMBER : C.mid} strokeWidth={4} />
    {ok ? <path d="M15 33 L27 45 L49 19" fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M18 18 L46 46 M46 18 L18 46" stroke={C.mid} strokeWidth={7} strokeLinecap="round" />}
  </svg>
);

// ---------- W01: the ban (A2, A3) ----------
export const Ban: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 1060, width: W - 144, height: 360, ...card, ...rise(k)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 50, display: 'flex', justifyContent: 'center'}}>
          <WazeMark h={110} style={{opacity: 1 - 0.4 * prog(t, 1.2, 1.6)}} />
        </div>
      </div>
      <Stamp text="DILARANG UNTUK TUGAS RASMI" k={prog(t, 1.2, 1.7, STAMP)} size={40} rot={-4} style={{left: W / 2, top: 1330}} />
      <Src text="SURAT KETUA SETIAUSAHA NEGARA, 20 OKT 2026" y={1440} k={prog(t, 1.6, 2.0)} />
    </>
  );
};

// ---------- W02: two signals the same day (A6, A8) ----------
export const Signals: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cards = [
    {who: 'KETUA EKSEKUTIF NACSA', when: '22 OKT', what: 'Semua rakyat, buang Waze', hot: false},
    {who: 'KETUA PENGARAH MKN', when: '22 OKT', what: 'Orang awam tidak dilarang', hot: true},
  ];
  return (
    <>
      {cards.map((c, i) => {
        const k = prog(t, 0.6 + i * 1.4, 1.1 + i * 1.4, ARRIVE);
        return (
          <div key={c.who} style={{position: 'absolute', left: 72, top: 700 + i * 290, width: W - 144, height: 250, ...card, borderColor: c.hot ? AMBER : C.dim, padding: '28px 34px', ...rise(k)}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <div style={{...kick, color: C.ink, fontSize: 24}}>{c.who}</div>
              <div style={kick}>{c.when}</div>
            </div>
            <div style={{...big(62, c.hot ? AMBER : C.ink), marginTop: 34}}>{c.what}</div>
          </div>
        );
      })}
      <Src text="NACSA: AGENSI KESELAMATAN SIBER NEGARA. MKN: MAJLIS KESELAMATAN NEGARA" y={1290} k={prog(t, 2.4, 2.8)} />
    </>
  );
};

// ---------- W04: Google buys Waze (B5) ----------
export const Buy: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kW = prog(t, 0.3, 0.8, ARRIVE);
  const kG = prog(t, 0.9, 1.4, ARRIVE);
  const slide = prog(t, 1.6, 2.6, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 680, width: W - 144, height: 360, ...card, ...rise(kG)}}>
        <div style={{position: 'absolute', left: 34, top: 26, ...kick, color: C.ink, fontSize: 24}}>GOOGLE</div>
        <div style={{position: 'absolute', right: 34, top: 26, ...kick}}>AMERIKA SYARIKAT</div>
      </div>
      <div style={{position: 'absolute', left: 72 + 34, top: 1100 - slide * 310, width: W - 144 - 68, height: 200, ...card, borderColor: AMBER, display: 'flex', alignItems: 'center', gap: 30, padding: '0 30px', ...rise(kW)}}>
        <WazeMark h={78} />
        <div style={{...kick, color: AMBER, fontSize: 22, lineHeight: 1.4}}>SYARIKAT<br />ISRAEL</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1110, ...rise(prog(t, 2.6, 3.1, ARRIVE))}}>
        <div style={big(76, AMBER)}>~US$1.1 hingga 1.3 bilion</div>
        <div style={{...kick, marginTop: 14}}>HARGA TIDAK DIDEDAH. ANGGARAN LAPORAN MEDIA</div>
      </div>
    </>
  );
};

// ---------- W05, W06: the governing-law clause, 2018 and 2026 (B1, B2, B3) ----------
const CLAUSE_A = 'These Terms will be governed solely by ';
const CLAUSE_HL1 = 'the laws of the State of Israel';
const CLAUSE_B = ', without giving effect to any conflicts of law principles. Any dispute ... will be under the exclusive jurisdiction of the competent court in ';
const CLAUSE_HL2 = 'the Tel Aviv district in Israel.';
export const Clause: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const second = id === 'W06';
  const k = second ? 1 : prog(t, 0.2, 0.7, ARRIVE);
  const sweep1 = second ? 1 : prog(t, 1.4, 2.2, CAMERA);
  const sweep2 = second ? 1 : prog(t, 2.4, 3.2, CAMERA);
  const flip = second ? prog(t, 0.5, 1.0, ARRIVE) : 0;
  const hl = (text: string, s: number) => <Sweep s={s}>{text}</Sweep>;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, width: W - 144, height: 610, background: '#EDEBE4', color: '#111', padding: '34px 40px', boxSizing: 'border-box', ...rise(k)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: '#111'}}>Waze Terms of Use</div>
        <div style={{position: 'relative', height: 40, marginTop: 6, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: -40 * flip, fontFamily: MONO, fontSize: 24, color: '#555'}}>Last modified: 17 May 2018</div>
          <div style={{position: 'absolute', top: 40 - 40 * flip, fontFamily: MONO, fontSize: 24, color: '#111', fontWeight: 700}}>Last modified: July 8, 2026</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: '#555', marginTop: 26}}>GOVERNING LAW AND JURISDICTION</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: 1.32, color: '#111', marginTop: 14}}>
          {CLAUSE_A}
          {hl(CLAUSE_HL1, sweep1)}
          {CLAUSE_B}
          {hl(CLAUSE_HL2, sweep2)}
        </div>
      </div>
      {second ? <Stamp text="KLAUSA SAMA" k={prog(t, 1.4, 1.9, STAMP)} size={44} style={{left: W - 300, top: 760}} /> : null}
      <Src text={second ? 'TERMA WAZE, 8 JUL 2026 (WAYBACK MACHINE, 3 OGOS 2026)' : 'TERMA WAZE VERSI 17 MEI 2018 (WAYBACK MACHINE)'} y={1290} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- W07: the NACSA study (A5) ----------
export const Study: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = ['Data lokasi', 'Corak pergerakan'];
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>KAJIAN NACSA, 1 OGOS 2026</div>
      {rows.map((r, i) => {
        const k = prog(t, 0.7 + i * 0.6, 1.2 + i * 0.6, ARRIVE);
        return (
          <div key={r} style={{position: 'absolute', left: 72, top: 750 + i * 170, width: W - 144, height: 140, ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', ...rise(k)}}>
            <div style={big(54)}>{r}</div>
            <div style={{...kick, color: AMBER, fontSize: 24}}>BOLEH DISALAH GUNA</div>
          </div>
        );
      })}
      <Src text="BERNAMA DAN THE STAR, 22 OKT 2026" y={1100} k={prog(t, 1.8, 2.2)} />
    </>
  );
};

// ---------- W08: the circular (A1, A2) ----------
export const Letter: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 670, width: W - 144, height: 560, background: '#EDEBE4', padding: '36px 40px', boxSizing: 'border-box', ...rise(k)}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: '#555'}}>SURAT KETUA SETIAUSAHA NEGARA</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: '#555', marginTop: 6}}>20 OKTOBER 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.12, color: '#111', marginTop: 34}}>Penjawat awam dilarang guna Waze untuk tugas rasmi.</div>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: 1.35, color: '#333', marginTop: 26}}>Kepada semua kementerian, jabatan, badan berkanun, kerajaan negeri dan PBT.</div>
      </div>
      <Stamp text="SERTA-MERTA" k={prog(t, 1.6, 2.1, STAMP)} size={46} color="#C24A1C" bg="rgba(237,235,228,0.9)" style={{left: W - 290, top: 1150}} />
      <Src text="NST, THE VIBES, DAGANGNEWS 21 OKT. SKOP: SOALAN LAZIM NACSA" y={1250} k={prog(t, 1.0, 1.4)} />
    </>
  );
};

// ---------- W09: the PM's call (A4) ----------
export const Pm: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 670, width: 400, ...rise(k)}}>
        <div style={{position: 'relative', width: 400, height: 470, overflow: 'hidden'}}>
          <Img src={staticFile('shared/assets/anwar_2025-10_asean_ccby.jpg')} style={{width: 400, height: 470, objectFit: 'cover', objectPosition: '50% 20%', filter: 'grayscale(1) contrast(1.15) brightness(0.92)'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 34, height: 34, borderLeft: `5px solid ${AMBER}`, borderTop: `5px solid ${AMBER}`}} />
        </div>
        <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 8}}>FOTO: WIKIMEDIA COMMONS, CC BY</div>
      </div>
      <div style={{position: 'absolute', left: 520, top: 690, width: W - 520 - 72}}>
        <div style={{display: 'inline-block', background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1.5, padding: '3px 10px', ...rise(k)}}>PERDANA MENTERI</div>
        <div style={{...big(44), marginTop: 12, ...rise(k)}}>Anwar Ibrahim</div>
        <div style={{...kick, marginTop: 34, ...rise(prog(t, 1.0, 1.4, ARRIVE))}}>KENYATAAN PMO, 21 OKT</div>
        <div style={{...big(44), marginTop: 12, lineHeight: 1.15, ...rise(prog(t, 1.0, 1.4, ARRIVE))}}>Beralih ke app tempatan seperti</div>
        <div style={{display: 'inline-block', marginTop: 14, background: AMBER, padding: '2px 16px', ...big(68, C.bg), ...rise(prog(t, 1.7, 2.1, ARRIVE))}}>TuJu</div>
      </div>
    </>
  );
};

// ---------- W10, W12: what a day of trips shows (B4, A7). Drawn town, labelled ILUSTRASI ----------
type P = [number, number];
const STOPS: {label: string; time: string; p: P}[] = [
  {label: 'RUMAH', time: '7:05 PG', p: [170, 1180]},
  {label: 'SEKOLAH ANAK', time: '7:20 PG', p: [520, 930]},
  {label: 'PEJABAT', time: '7:45 PG', p: [880, 700]},
];
// the route follows the drawn streets: right angles only
const PATH: P[] = [[170, 1180], [170, 1060], [520, 1060], [520, 930], [520, 820], [880, 820], [880, 700]];
const segLen = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const TOTAL = PATH.slice(1).reduce((s, p, i) => s + segLen(PATH[i], p), 0);
const pathD = PATH.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
const STREETS = [
  'M60 1060 H1020', 'M60 820 H1020', 'M60 1250 H1020', 'M60 640 H1020', 'M60 940 H360', 'M640 940 H1020',
  'M170 620 V1300', 'M520 620 V1300', 'M880 620 V1300', 'M340 620 V820', 'M700 1060 V1300', 'M340 1060 V1300',
];
const Blocks: React.FC<{k: number}> = ({k}) => (
  <g opacity={k}>
    {STREETS.map((d) => (
      <path key={d} d={d} stroke={C.line} strokeWidth={26} fill="none" />
    ))}
    {STREETS.map((d) => (
      <path key={`c${d}`} d={d} stroke={C.faint} strokeWidth={2} strokeDasharray="10 14" fill="none" />
    ))}
  </g>
);
const DAYS = ['ISN', 'SEL', 'RAB', 'KHA', 'JUM'];
export const Route: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const week = id === 'W12';
  const kMap = week ? 1 : prog(t, 0.1, 0.6);
  const draw = week ? 1 : prog(t, 0.6, 3.0, CAMERA);
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <Blocks k={kMap} />
        {week
          ? DAYS.map((d, i) => {
              const k = prog(t, 0.4 + i * 0.35, 0.8 + i * 0.35, ARRIVE);
              return <path key={d} d={pathD} stroke={AMBER} strokeWidth={8} fill="none" opacity={0.25 * k} transform={`translate(${(i - 2) * 6} ${(i - 2) * 6})`} />;
            })
          : null}
        <path d={pathD} stroke={AMBER} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${TOTAL}`} strokeDashoffset={TOTAL * (1 - draw)} />
      </svg>
      {STOPS.map((s, i) => {
        const reach = week ? 1 : prog(t, 0.6 + i * 1.15, 1.0 + i * 1.15, STAMP);
        const right = s.p[0] < 600;
        return (
          <div key={s.label} style={{position: 'absolute', left: s.p[0], top: s.p[1], opacity: reach > 0 ? 1 : 0}}>
            <div style={{position: 'absolute', left: -16, top: -16, width: 32, height: 32, borderRadius: '50%', background: AMBER, boxShadow: `0 0 24px ${AMBER}`, transform: `scale(${reach})`}} />
            <div style={{position: 'absolute', top: -34, left: right ? 30 : undefined, right: right ? undefined : 30, whiteSpace: 'nowrap', textAlign: right ? 'left' : 'right', ...rise(reach)}}>
              <div style={{...big(36)}}>{s.label}</div>
              <div style={{...kick, color: AMBER, fontSize: 22, marginTop: 4}}>{s.time}</div>
            </div>
          </div>
        );
      })}
      {week ? (
        <div style={{position: 'absolute', left: 72, top: 1330, display: 'flex', gap: 10, ...rise(prog(t, 0.3, 0.7, ARRIVE))}}>
          {DAYS.map((d, i) => (
            <div key={d} style={{...card, borderColor: prog(t, 0.4 + i * 0.35, 0.6 + i * 0.35) > 0.5 ? AMBER : C.dim, padding: '6px 14px', ...kick, color: C.ink, fontSize: 22}}>{d}</div>
          ))}
          <div style={{...kick, color: AMBER, fontSize: 22, alignSelf: 'center', marginLeft: 10, opacity: prog(t, 2.2, 2.6)}}>LALUAN SAMA SETIAP HARI</div>
        </div>
      ) : null}
      <Src text="ILUSTRASI. BUKAN DATA SEBENAR" y={1440} k={kMap} />
    </>
  );
};

// ---------- W11: the privacy-policy line (B4; permission caveat from the NACSA FAQ, A3) ----------
export const Privacy: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  const sweep = prog(t, 1.2, 2.0, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 680, width: W - 144, background: '#EDEBE4', padding: '34px 40px', boxSizing: 'border-box', ...rise(k)}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: '#555'}}>DASAR PRIVASI WAZE, 8 JUL 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: 1.3, color: '#111', marginTop: 20}}>
          “... information about your location and travel (or lack thereof){' '}
          <Sweep s={sweep}>even when you are not using the app.”</Sweep>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1120, width: W - 144, height: 130, ...card, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', ...rise(prog(t, 2.6, 3.1, ARRIVE))}}>
        <svg width={56} height={70} viewBox="0 0 56 70" fill="none" stroke={C.ink} strokeWidth={4}>
          <rect x={4} y={2} width={48} height={66} rx={8} />
          <circle cx={28} cy={58} r={3} fill={C.ink} />
        </svg>
        <div style={{...big(36), lineHeight: 1.2}}>Bergantung pada kebenaran lokasi di telefon awak</div>
      </div>
    </>
  );
};

// ---------- W13: NACSA's own caveat, and Waze's denial (A9, A10) ----------
export const Quotes: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const items = [
    {who: 'SOALAN LAZIM NACSA, 21 OKT', what: '“Tiada bukti Waze buat analisis begitu.” Tetap dianggap risiko.', hot: true},
    {who: 'WAZE, 22 OKT', what: '“Dakwaan itu langsung tidak benar.”', hot: false},
  ];
  return (
    <>
      {items.map((c, i) => {
        const k = prog(t, 0.6 + i * 2.6, 1.1 + i * 2.6, ARRIVE);
        return (
          <div key={c.who} style={{position: 'absolute', left: 72, top: 690 + i * 330, width: W - 144, height: 290, ...card, borderColor: c.hot ? AMBER : C.dim, padding: '28px 34px', ...rise(k)}}>
            <div style={{...kick, color: C.ink, fontSize: 24}}>{c.who}</div>
            <div style={{...big(50, c.hot ? AMBER : C.ink), marginTop: 26, lineHeight: 1.15}}>{c.what}</div>
          </div>
        );
      })}
      <Src text="TERJEMAHAN PAKSI. MALAYSIAKINI DAN REUTERS, 22 OKT" y={1360} k={prog(t, 3.4, 3.8)} />
    </>
  );
};
