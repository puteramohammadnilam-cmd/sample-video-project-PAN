import React, {useMemo} from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {PhotoCard} from '../../components/Cards';
import {Stamp} from '../radar/fxBold';

// 2D graphics per script line of FOKUS Perancis. Every number here maps to a row in research/fokus_perancis_facts.md
// (ids in the comments). Literal pictures only: bars for "more than", a dot per school, a checklist for yes and no.

const AMBER = BRAND.accent;
const GREY = '#A9A8A2';
const card: React.CSSProperties = {background: 'rgba(5,5,5,0.94)', border: `2px solid ${C.dim}`, boxSizing: 'border-box'};
const kick: React.CSSProperties = {fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: GREY, textTransform: 'uppercase'};
const big = (size: number, color: string = C.ink): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -1.5, color});

/** Seconds into this line. */
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return (frame - at(id)) / fps;
};
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 24}px)`});
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

const Src: React.FC<{text: string; y: number; k: number; x?: number}> = ({text, y, k, x = 72}) => (
  <div style={{position: 'absolute', left: x, top: y, ...kick, fontSize: 19, color: C.mid, opacity: k}}>{text}</div>
);

// ---------- F02: the two angers (C2, D1) ----------
const SchoolIcon: React.FC = () => (
  <svg width={92} height={80} viewBox="0 0 92 80" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
    <path d="M6 34 L46 8 L86 34" />
    <rect x={14} y={34} width={64} height={40} />
    <rect x={38} y={50} width={16} height={24} />
    <rect x={20} y={42} width={12} height={10} />
    <rect x={60} y={42} width={12} height={10} />
  </svg>
);
const PumpIcon: React.FC = () => (
  <svg width={80} height={80} viewBox="0 0 80 80" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
    <rect x={10} y={8} width={38} height={66} />
    <rect x={17} y={16} width={24} height={16} />
    <path d="M48 26 L62 26 L68 34 L68 60 Q68 66 62 66 Q56 66 56 60 L56 44" />
    <path d="M4 74 L54 74" />
  </svg>
);
export const TwoCauses: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const items = [
    {icon: <SchoolIcon />, title: 'SEKOLAH SESAK', sub: 'PELAJAR PROTES SEJAK SEPTEMBER', from: -1, at: 0.9},
    {icon: <PumpIcon />, title: 'HARGA MINYAK', sub: 'DIESEL REKOD €2.41 SELITER', from: 1, at: 1.5},
  ];
  return (
    <>
      {items.map((it, i) => {
        const k = prog(t, it.at, it.at + 0.55, ARRIVE);
        if (k <= 0) return null;
        return (
          <div key={it.title} style={{position: 'absolute', left: 72, top: 760 + i * 250, width: W - 144, height: 210, ...card, borderColor: i === 0 ? C.dim : C.dim, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', opacity: k, transform: `translateX(${(1 - k) * it.from * 320}px)`}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 90, color: AMBER, width: 60}}>{i + 1}</div>
            {it.icon}
            <div>
              <div style={big(56)}>{it.title}</div>
              <div style={{...kick, marginTop: 12}}>{it.sub}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

// ---------- F04: debt bigger than a year's economy (A1) ----------
const BASE = 1400;
const PX100 = 500; // bar height for 100 (the economy in one year)
export const Debt: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const up = prog(t, 0.5, 1.5, CAMERA); // both bars to 100
  const over = prog(t, 1.8, 3.0, CAMERA); // debt keeps going to 119
  const debt = 100 * up + 19 * over;
  const showNum = up >= 1;
  const bar = (x: number, v: number, color: string, label: string, sub: string) => (
    <>
      <div style={{position: 'absolute', left: x, top: BASE - (v / 100) * PX100, width: 300, height: (v / 100) * PX100, background: color}} />
      <div style={{position: 'absolute', left: x, top: BASE + 16, width: 300, ...kick, fontSize: 24, color: C.ink}}>{label}</div>
      <div style={{position: 'absolute', left: x, top: BASE + 50, width: 300, ...kick, fontSize: 20}}>{sub}</div>
    </>
  );
  const lineK = prog(t, 1.5, 1.8);
  return (
    <>
      {bar(150, 100 * up, '#3A3A37', 'EKONOMI SETAHUN', 'KDNK')}
      {bar(560, debt, AMBER, 'HUTANG KERAJAAN', '€3.6 TRILION')}
      <div style={{position: 'absolute', left: 120, width: 800, top: BASE - PX100, borderTop: `3px dashed ${C.ink}`, opacity: 0.7 * lineK}} />
      <div style={{position: 'absolute', left: 150, top: BASE - PX100 - 70, ...big(52), opacity: lineK}}>100</div>
      {showNum ? (
        <div style={{position: 'absolute', left: 560, top: BASE - (debt / 100) * PX100 - 112, display: 'flex', alignItems: 'flex-start'}}>
          <RollingNumber value={debt} digits={3} size={100} />
          <div style={{...big(64, AMBER), marginTop: 8}}>%</div>
        </div>
      ) : null}
      <Src text="KDNK: NILAI SEMUA BARANG DAN SERVIS NEGARA DALAM SETAHUN" y={1490} k={lineK} />
      <Src text="HUTANG KERAJAAN PERANCIS, JUN 2026 (INSEE)" y={1520} k={lineK} />
    </>
  );
};

// ---------- F05: the deficit is the borrowed gap (A3) ----------
export const Deficit: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const full = W - 144;
  const hasil = 0.91 * full; // 2025: spending about 57% of GDP, deficit 5.1%: the gap is about a tenth of spending
  const kH = prog(t, 0.5, 1.4, CAMERA);
  const kB = prog(t, 1.2, 2.2, CAMERA);
  const kGap = prog(t, 2.2, 2.7, ARRIVE);
  const row = (y: number, label: string, w: number, gap: boolean) => (
    <>
      <div style={{position: 'absolute', left: 72, top: y - 46, ...kick, fontSize: 24, color: C.ink}}>{label}</div>
      <div style={{position: 'absolute', left: 72, top: y, width: w, height: 110, background: '#3A3A37'}} />
      {gap && kGap > 0 ? <div style={{position: 'absolute', left: 72 + hasil, top: y, width: (full - hasil) * kGap, height: 110, background: AMBER}} /> : null}
    </>
  );
  return (
    <>
      {row(780, 'HASIL YANG DIKUTIP', hasil * kH, false)}
      {row(1010, 'BELANJA KERAJAAN', full * kB, true)}
      {kGap > 0 ? (
        <div style={{position: 'absolute', right: 72, top: 1150, textAlign: 'right', ...rise(kGap)}}>
          <div style={{...kick, color: AMBER}}>DIPINJAM, 2025</div>
          <div style={{...big(72, AMBER), marginTop: 8}}>€152.5 bilion</div>
          <div style={{...kick, marginTop: 10}}>5.1% KDNK</div>
        </div>
      ) : null}
      <Src text="INSEE, 27 MAC 2026" y={1330} k={kGap} />
    </>
  );
};

// ---------- F06: borrowing cost, highest in 24 years (A4) ----------
export const Yield: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const x0 = 120;
  const x1 = 960;
  const yr = (y: number) => x0 + ((y - 2002) / 24) * (x1 - x0);
  const draw = prog(t, 0.4, 1.4, CAMERA);
  const back = prog(t, 1.6, 2.8, CAMERA); // from 2026 back to 2002
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 700, ...kick, opacity: draw}}>KADAR FAEDAH PINJAMAN 10 TAHUN, KERAJAAN PERANCIS</div>
      <div style={{position: 'absolute', left: x0, top: 960, width: (x1 - x0) * draw, height: 4, background: C.ink}} />
      {Array.from({length: 25}, (_, i) => 2002 + i).map((y) => {
        const k = draw >= (y - 2002) / 24 ? 1 : 0;
        const major = y % 4 === 2;
        return (
          <React.Fragment key={y}>
            <div style={{position: 'absolute', left: yr(y) - 1, top: major ? 940 : 950, width: 3, height: major ? 44 : 24, background: C.mid, opacity: k}} />
            {major ? <div style={{position: 'absolute', left: yr(y) - 40, width: 80, textAlign: 'center', top: 996, ...kick, fontSize: 22, opacity: k}}>{y}</div> : null}
          </React.Fragment>
        );
      })}
      {back > 0 ? <div style={{position: 'absolute', left: x1 - (x1 - x0) * back, top: 930, width: (x1 - x0) * back, borderTop: `4px dashed ${AMBER}`}} /> : null}
      <div style={{position: 'absolute', left: x1 - 14, top: 946, width: 28, height: 28, borderRadius: 14, background: AMBER, transform: `scale(${prog(t, 1.2, 1.6, STAMP)})`}} />
      <div style={{position: 'absolute', right: 72, top: 790, textAlign: 'right', ...rise(prog(t, 1.3, 1.8, ARRIVE))}}>
        <div style={big(72, AMBER)}>hampir 5%</div>
        <div style={{...kick, marginTop: 8}}>1 OKT 2026</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1080, ...rise(prog(t, 2.6, 3.1, ARRIVE))}}>
        <div style={big(60)}>24 tahun</div>
        <div style={{...kick, marginTop: 8}}>KALI TERAKHIR SETINGGI INI: 2002</div>
      </div>
      <Src text="REUTERS, FORTUNE, 2 DAN 17 OKT 2026" y={1240} k={prog(t, 2.6, 3.1)} />
    </>
  );
};

// ---------- F07: the savings plan (B1) ----------
export const Lecornu: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.5, 1.0, ARRIVE);
  const sheet = prog(t, 1.1, 1.7, ARRIVE);
  return (
    <>
      <PhotoCard src="shared/assets/lecornu_2025-10_ec_ccby_crop.jpg" credit="FOTO: THOMAS PADILLA, UE, WIKIMEDIA COMMONS, CC BY 4.0" tag="Perdana Menteri Perancis" name="Sébastien Lecornu" role="Sejak Sep 2025" k={k} x={72} y={640} w={250} ratio={1.25} />
      <div style={{position: 'absolute', left: 72, top: 990, width: W - 144, padding: '22px 34px', background: '#F4F2EA', color: '#0D0D0C', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `rotate(-1deg) translateY(${(1 - sheet) * 60}px)`, opacity: sheet, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', boxSizing: 'border-box'}}>
        <div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2}}>BAJET 2027, RANCANGAN JIMAT</div>
          <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 1, color: '#4A4A47', marginTop: 10}}>DIUMUM 17 SEP 2026</div>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3}}>€54 bilion</div>
      </div>
    </>
  );
};

// ---------- F13, F14: real photos next to the 3D Paris (D4, D5) ----------
export const PhotoMarch: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return <PhotoCard src="shared/assets/protest_2026-10-17_paris_gare-est_ccbysa.jpg" credit="FOTO: FRECHA, WIKIMEDIA COMMONS, CC BY-SA 4.0" tag="Foto sebenar" name="Paris, 17 Okt" role="Depan Gare de l'Est" k={prog(t, 1.0, 1.5, ARRIVE)} x={72} y={900} w={280} ratio={2 / 3} />;
};
export const PhotoVests: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return <PhotoCard src="shared/assets/gilets_jaunes_2018-11-17_bastille_ccbysa.jpg" credit="FOTO: JEAN-PAUL CORLIN, WIKIMEDIA COMMONS, CC BY-SA 4.0" tag="Foto sebenar, 2018" name="Jaket kuning" role="Paris, 17 Nov 2018" k={prog(t, 2.2, 2.7, ARRIVE)} x={72} y={1290} w={280} ratio={3 / 4} />;
};

// ---------- F10: school budget vs prices (C4, C5, C6) ----------
export const Race: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const PX = 210; // px per percentage point
  const rows = [
    {label: 'BAJET SEKOLAH 2027', v: 1.7, at: 0.6, color: AMBER, src: 'PUBLIC SÉNAT, 2 OKT'},
    {label: 'HARGA BARANG, SETAHUN', v: 3.1, at: 0.9, color: '#8C8C88', src: 'INFLASI SEPTEMBER, INSEE'},
  ];
  return (
    <>
      {rows.map((r, i) => {
        const k = prog(t, r.at, r.at + 1.4, CAMERA);
        const y = 720 + i * 200;
        return (
          <React.Fragment key={r.label}>
            <div style={{position: 'absolute', left: 72, top: y, ...kick, fontSize: 24, color: C.ink, opacity: prog(t, r.at - 0.3, r.at)}}>{r.label}</div>
            <div style={{position: 'absolute', left: 72, top: y + 40, width: r.v * PX * k, height: 84, background: r.color}} />
            <div style={{position: 'absolute', left: 72 + r.v * PX + 18, top: y + 46, ...big(64, r.color), opacity: prog(t, r.at + 1.1, r.at + 1.4)}}>naik {r.v}%</div>
            <Src text={r.src} y={y + 134} k={prog(t, r.at + 1.0, r.at + 1.4)} />
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: W / 2, top: 1190}}>
        <Stamp text="1,588 JAWATAN GURU DIPOTONG" k={prog(t, 2.8, 3.1, STAMP)} size={36} rot={-3} />
      </div>
    </>
  );
};

// ---------- F11: 400 of 3,700 high schools closed (C8, C9) ----------
const COLS = 74;
const ROWS = 50; // 74 x 50 = 3,700
const SP = 10;
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const Dots: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const order = useMemo(() => Array.from({length: COLS * ROWS}, (_, i) => i).sort((a, b) => rand(a) - rand(b)).slice(0, 400), []);
  const rank = useMemo(() => new Map(order.map((d, r) => [d, r])), [order]);
  const appear = prog(t, 0.3, 0.8);
  const lit = Math.floor(400 * prog(t, 1.0, 2.4, CAMERA));
  const x0 = (W - (COLS - 1) * SP) / 2;
  const y0 = 670;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 612, ...kick, opacity: appear}}>SETIAP TITIK: SATU SEKOLAH MENENGAH ATAS. JUMLAH 3,700</div>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: COLS * ROWS}, (_, i) => {
          const r = rank.get(i);
          const on = r !== undefined && r < lit;
          return <circle key={i} cx={x0 + (i % COLS) * SP} cy={y0 + Math.floor(i / COLS) * SP} r={on ? 4.6 : 3.2} fill={on ? AMBER : '#3A3A37'} opacity={appear} />;
        })}
      </svg>
      {lit > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1180, display: 'flex', alignItems: 'baseline', gap: 14}}>
          <span style={big(80, AMBER)}>{fmt(lit)}</span>
          <span style={kick}>DITUTUP, 2 OKT</span>
        </div>
      ) : null}
      <div style={{position: 'absolute', right: 72, top: 1196, ...rise(prog(t, 2.8, 3.3, ARRIVE)), background: AMBER, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 28, padding: '4px 14px'}}>85% YANG DITAHAN BAWAH UMUR</div>
    </>
  );
};

// ---------- F15: the night's count (D8, D9) ----------
export const Counters: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const tags = [
    {label: 'DITAHAN', v: 2397, at: 0.2},
    {label: 'POLIS DAN GENDARME CEDERA', v: 997, at: 0.9},
  ];
  return (
    <>
      {tags.map((g, i) => {
        const k = prog(t, g.at, g.at + 0.4, ARRIVE);
        const n = g.v * prog(t, g.at, g.at + 1.4, CAMERA);
        if (k <= 0) return null;
        return (
          <div key={g.label} style={{position: 'absolute', left: 72, top: 690 + i * 190, width: 460, padding: '18px 26px', ...card, borderColor: i === 0 ? AMBER : C.dim, ...rise(k)}}>
            <div style={kick}>{g.label}</div>
            <div style={{...big(96, i === 0 ? AMBER : C.ink), marginTop: 6}}>{fmt(Math.max(1, n))}</div>
          </div>
        );
      })}
      <Src text="GENDARME: POLIS TENTERA PERANCIS" y={1420} k={prog(t, 1.6, 2.0)} />
      <Src text="KEMENTERIAN DALAM NEGERI, 18 OKT" y={1452} k={prog(t, 1.6, 2.0)} />
    </>
  );
};

// ---------- F18: what Macron did and did not do (E3) ----------
const Mark: React.FC<{ok: boolean; k: number}> = ({ok, k}) => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{transform: `scale(${k})`}}>
    <rect x={2} y={2} width={60} height={60} fill="none" stroke={ok ? AMBER : C.mid} strokeWidth={4} />
    {ok ? <path d="M15 33 L27 45 L49 19" fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M18 18 L46 46 M46 18 L18 46" stroke={C.mid} strokeWidth={7} strokeLinecap="round" />}
  </svg>
);
export const Checklist: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = [
    {label: 'Darurat', ans: 'TIDAK', ok: false},
    {label: 'Perintah berkurung', ans: 'TIDAK', ok: false},
    {label: 'Larang perhimpunan', ans: 'BOLEH, IKUT BANDAR', ok: true},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 700, ...kick, opacity: prog(t, 0.4, 0.8)}}>UCAPAN MACRON, 18 OKT</div>
      {rows.map((r, i) => {
        const k = prog(t, 0.6 + i * 0.45, 1.0 + i * 0.45, ARRIVE);
        return (
          <div key={r.label} style={{position: 'absolute', left: 72, top: 760 + i * 150, width: W - 144, height: 124, ...card, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', ...rise(k)}}>
            <Mark ok={r.ok} k={prog(t, 0.9 + i * 0.45, 1.2 + i * 0.45, STAMP)} />
            <div style={{...big(46), flex: 1}}>{r.label}</div>
            <div style={{...kick, fontSize: 24, color: r.ok ? AMBER : C.mid}}>{r.ans}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- F19: reactions and the election (E6, E7, E8) ----------
const Portrait: React.FC<{src: string; credit: string; name: string; role: string; quote: string; x: number; k: number; q: number}> = ({src, credit, name, role, quote, x, k, q}) => {
  if (k <= 0) return null;
  const w = 430;
  const h = 470;
  return (
    <div style={{position: 'absolute', left: x, top: 640, width: w, ...rise(k)}}>
      <div style={{position: 'relative', width: w, height: h, overflow: 'hidden'}}>
        <Img src={staticFile(src)} style={{width: w, height: h, objectFit: 'cover', objectPosition: '50% 20%', filter: 'grayscale(1) contrast(1.15) brightness(0.92)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 34, height: 34, borderLeft: `5px solid ${AMBER}`, borderTop: `5px solid ${AMBER}`}} />
      </div>
      <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 8}}>{credit}</div>
      <div style={{display: 'inline-block', marginTop: 14, background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1.5, padding: '3px 10px'}}>{role}</div>
      <div style={{...big(40), marginTop: 10}}>{name}</div>
      <div style={{...big(44, AMBER), marginTop: 12, opacity: q}}>{quote}</div>
    </div>
  );
};
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <Portrait src="shared/assets/melenchon_2026-05_lfi_ccby.png" credit="FOTO: JLM2017.FR, WIKIMEDIA COMMONS, CC BY 4.0" role="LFI, KIRI" name="Jean-Luc Mélenchon" quote="“Bermain dengan api”" x={72} k={prog(t, 0.4, 0.9, ARRIVE)} q={prog(t, 0.9, 1.3)} />
      <Portrait src="shared/assets/bardella_2024-07_ep.jpg" credit="FOTO: DAINA LE LARDIC, PARLIMEN EROPAH" role="RN, KANAN JAUH" name="Jordan Bardella" quote="“Menyedihkan”" x={578} k={prog(t, 1.2, 1.7, ARRIVE)} q={prog(t, 1.7, 2.1)} />
      <div style={{position: 'absolute', left: 72, top: 1440, display: 'flex', alignItems: 'center', gap: 18, ...rise(prog(t, 2.8, 3.2, ARRIVE))}}>
        <div style={{...card, borderColor: AMBER, padding: '8px 16px', ...big(40, AMBER)}}>18 Apr 2027</div>
        <div style={kick}>PILIHAN RAYA PRESIDEN, PUSINGAN 1</div>
      </div>
    </>
  );
};

// ---------- F22, F23: side by side boards (A2, F3, B2, F2, C4, F5, B4, F7) ----------
type Cell = {text: string; bar?: number; hot?: boolean};
type BoardRow = {label: string; fr: Cell; my: Cell};
const Board: React.FC<{id: string; rows: BoardRow[]; src: string}> = ({id, rows, src}) => {
  const t = useT(id);
  const colX = [72, 312, 676];
  const colW = [220, 344, 332];
  const head = prog(t, 0.3, 0.7, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: colX[1], top: 640, width: colW[1], display: 'flex', alignItems: 'center', gap: 12, ...rise(head)}}>
        <Img src={staticFile('shared/assets/flag_france_pd.svg')} style={{width: 54, height: 36, objectFit: 'cover'}} />
        <div style={big(36)}>PERANCIS</div>
      </div>
      <div style={{position: 'absolute', left: colX[2], top: 640, width: colW[2], display: 'flex', alignItems: 'center', gap: 12, ...rise(head)}}>
        <Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{width: 54, height: 36, objectFit: 'cover'}} />
        <div style={big(36, AMBER)}>MALAYSIA</div>
      </div>
      {rows.map((r, i) => {
        const k = prog(t, 0.8 + i * 1.3, 1.3 + i * 1.3, ARRIVE);
        const grow = prog(t, 1.1 + i * 1.3, 2.0 + i * 1.3, CAMERA);
        const y = 720 + i * 290;
        const cell = (c: Cell, x: number, w: number, mine: boolean) => (
          <div style={{position: 'absolute', left: x, top: y + 24, width: w}}>
            <div style={{...big(c.text.length > 14 ? 34 : 54, mine ? AMBER : C.ink), lineHeight: 1.1}}>{c.text}</div>
            {c.bar !== undefined ? <div style={{marginTop: 18, width: c.bar * grow, height: 26, background: mine ? AMBER : '#8C8C88'}} /> : null}
          </div>
        );
        return (
          <div key={r.label} style={{position: 'absolute', inset: 0, ...rise(k)}}>
            <div style={{position: 'absolute', left: 72, right: 72, top: y, borderTop: `2px solid ${C.dim}`}} />
            <div style={{position: 'absolute', left: colX[0], top: y + 28, width: colW[0], ...kick, fontSize: 22, color: C.ink, lineHeight: 1.35}}>{r.label}</div>
            {cell(r.fr, colX[1], colW[1], false)}
            {cell(r.my, colX[2], colW[2], true)}
          </div>
        );
      })}
      <Src text={src} y={720 + rows.length * 290 + 16} k={prog(t, 2.0, 2.5)} />
    </>
  );
};
const PX_DEBT = 2.6; // px per % of GDP
const PX_DEF = 56; // px per % of GDP
export const BoardDebt: React.FC<{id: string}> = ({id}) => (
  <Board
    id={id}
    src="INSEE; UCAPAN BELANJAWAN 2027, 9 OKT"
    rows={[
      {label: 'HUTANG KERAJAAN, AKHIR 2025', fr: {text: '115.6% KDNK', bar: 115.6 * PX_DEBT}, my: {text: '65.2% KDNK', bar: 65.2 * PX_DEBT}},
      {label: 'SASARAN DEFISIT 2027', fr: {text: '5%', bar: 5 * PX_DEF}, my: {text: '3.3%', bar: 3.3 * PX_DEF}},
    ]}
  />
);
export const BoardSchool: React.FC<{id: string}> = ({id}) => (
  <Board
    id={id}
    src="PUBLIC SÉNAT; UCAPAN BELANJAWAN 2027, PERENGGAN 93 DAN 192"
    rows={[
      {label: 'BAJET SEKOLAH 2027', fr: {text: 'naik 1.7%', bar: 1.7 * 70}, my: {text: 'naik 4.2%', bar: 4.2 * 70}},
      {label: 'GAJI PENJAWAT AWAM', fr: {text: 'gaji asas dibekukan'}, my: {text: 'tiada kenaikan baharu, bantuan RM1,500'}},
    ]}
  />
);

// ---------- F24: two signals (F10, F9) ----------
export const Signals: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cards = [
    {who: 'IMF', when: '15 OKT, BANGKOK', what: 'Luaskan asas cukai'},
    {who: 'MENTERI KEWANGAN II', when: '12 OKT', what: 'Belanjawan 2027 tanpa cukai baharu'},
  ];
  return (
    <>
      {cards.map((c, i) => {
        const k = prog(t, 0.6 + i * 0.7, 1.1 + i * 0.7, ARRIVE);
        return (
          <div key={c.who} style={{position: 'absolute', left: 72, top: 720 + i * 260, width: W - 144, height: 220, ...card, borderColor: i === 0 ? C.dim : AMBER, padding: '26px 34px', ...rise(k)}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <div style={{...kick, color: C.ink, fontSize: 24}}>{c.who}</div>
              <div style={kick}>{c.when}</div>
            </div>
            <div style={{...big(58, i === 0 ? C.ink : AMBER), marginTop: 26}}>{c.what}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- F25: the choice question ----------
export const Choice: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 520, ...kick, fontSize: 30, color: AMBER, ...rise(prog(t, 0.1, 0.5, ARRIVE)), opacity: 1 - prog(t, 99, 100, LEAVE)}}>
      Untuk capai defisit 3% menjelang 2028:
    </div>
  );
};
