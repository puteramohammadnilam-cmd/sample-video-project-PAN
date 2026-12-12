import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, HudLabel, clamp, ease, pop} from '../../components/lab/hud';
import {Stamp} from '../radar/fxBold';
import {PAPER, decode, ramp} from '../radar/ui';

// Facts: research/najib_facts.md. Pardon terms are shown only as officially announced (BHEUU, AG); nothing on the decision itself.

const Sweep: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <span style={{position: 'relative', display: 'inline-block', zIndex: 0}}>
    <span style={{position: 'absolute', left: '-0.12em', right: '-0.12em', top: '0.06em', bottom: '-0.02em', background: ACCENT, transform: `scaleX(${k})`, transformOrigin: '0 50%', zIndex: -1}} />
    <span style={{color: k > 0.5 ? C.bg : C.ink}}>{children}</span>
  </span>
);

// ---------- L01: cold open, a padlock marked RM50 JUTA over Kajang, days since the pardon ----------
export const LOCK = {chip: 0.2, drop: 0.55, clunk: 1.45, count: [2.1, 3.7], line: 4.2} as const;
const DAYS = 27; // 18 Sep to 15 Okt 2026

const Padlock: React.FC<{t: number}> = ({t}) => {
  const d = pop(t, LOCK.drop, LOCK.drop + 0.5);
  const shut = ease(t, LOCK.clunk - 0.12, LOCK.clunk);
  const swing = Math.sin((t - LOCK.clunk) * 9) * 3 * Math.exp(-Math.max(0, t - LOCK.clunk) * 3) * (t > LOCK.clunk ? 1 : 0);
  if (d <= 0) return null;
  return (
    <svg width={460} height={470} viewBox="0 0 460 470" style={{position: 'absolute', left: W / 2 - 230, top: 600, transform: `translateY(${(1 - d) * -260}px) rotate(${swing}deg)`, transformOrigin: '50% 10%', opacity: Math.min(1, d * 2), overflow: 'visible'}}>
      <defs>
        <linearGradient id="shackle" x1="0" x2="1">
          <stop offset="0" stopColor="#6E6D68" />
          <stop offset="0.45" stopColor="#E4E2DA" />
          <stop offset="1" stopColor="#5A5954" />
        </linearGradient>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC43D" />
          <stop offset="1" stopColor="#C98A00" />
        </linearGradient>
      </defs>
      <path d={`M120 ${190 - 24 * (1 - shut)} V120 A110 110 0 0 1 340 120 V${210 - 24 * (1 - shut)}`} fill="none" stroke="url(#shackle)" strokeWidth={46} strokeLinecap="round" />
      <rect x={50} y={170} width={360} height={290} rx={36} fill="url(#body)" stroke="#050505" strokeWidth={6} />
      <text x={230} y={278} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={56} letterSpacing={-1.5} fill="#050505">RM50 JUTA</text>
      <circle cx={230} cy={350} r={24} fill="#050505" />
      <path d="M216 360 L244 360 L252 420 L208 420 Z" fill="#050505" />
      <rect x={70} y={186} width={320} height={10} rx={5} fill="#FFFFFF" opacity={0.25} />
    </svg>
  );
};

export const Lock: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const chip = ease(t, LOCK.chip, LOCK.chip + 0.4);
  const cnt = interpolate(t, [LOCK.count[0], LOCK.count[1]], [0, DAYS], {...clamp, easing: (x) => 1 - (1 - x) ** 2});
  const cK = ease(t, LOCK.count[0] - 0.2, LOCK.count[0] + 0.2);
  const line = ease(t, LOCK.line, LOCK.line + 0.4);
  const sweep = ease(t, LOCK.line + 0.45, LOCK.line + 0.75);
  const push = 1.04 + 0.05 * (t / 7);
  return (
    <AbsoluteFill>
      <Img src={staticFile('shared/assets/kajang_penjara_hq_2023_ccbysa.jpg')} style={{position: 'absolute', left: -930, top: 120, height: 1100, transform: `scale(${push})`, transformOrigin: '70% 40%', filter: 'grayscale(1) contrast(1.15) brightness(0.42)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.55) 22%, rgba(5,5,5,0.35) 42%, rgba(5,5,5,0.8) 62%, #050505 74%)'}} />
      <div style={{position: 'absolute', left: 72, top: 330, display: 'flex', alignItems: 'center', gap: 16, opacity: chip, transform: `translateY(${(1 - chip) * -20}px)`}}>
        <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, padding: '4px 14px', letterSpacing: 1}}>18 SEP 2026</div>
        <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: C.ink}}>{decode('PENGAMPUNAN BERSYARAT', chip, frame, 3)}</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 400, fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: -1.5, opacity: chip}}>Najib dah balik rumah?</div>
      <Padlock t={t} />
      {cK > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1110, display: 'flex', alignItems: 'baseline', gap: 22, opacity: cK}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, lineHeight: 0.9, color: ACCENT, letterSpacing: -8, width: 230, textAlign: 'right'}}>{Math.round(cnt)}</div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, color: C.ink, lineHeight: 0.9}}>HARI</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: C.mid, letterSpacing: 1.5, marginTop: 10}}>SEJAK 18 SEP</div>
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1340, width: W - 144, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1.1, letterSpacing: -2, color: C.ink, opacity: line, transform: `translateY(${(1 - line) * 24}px)`}}>
        Dia <Sweep k={sweep}>belum pulang</Sweep> ke rumah.
      </div>
      <div style={{position: 'absolute', left: 72, top: 1478, fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: C.mid}}>FOTO: IBU PEJABAT JABATAN PENJARA, KAJANG. KHAIRUL HAZIM, CC BY-SA 4.0</div>
    </AbsoluteFill>
  );
};

// ---------- L02: the announced terms, other conditions not disclosed ----------
export const TERMS = {panel: 0.4, rows: [0.9, 1.6, 2.3, 3.0], redact: 3.2, stamp: 4.1} as const;

const TermRow: React.FC<{k: number; label: string; children: React.ReactNode; hot?: boolean}> = ({k, label, children, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 24, padding: '18px 0', borderTop: '1px solid rgba(255,176,0,0.25)', opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
    <div style={{width: 250, flexShrink: 0, fontFamily: MONO, fontSize: 19, letterSpacing: 1.5, color: hot ? ACCENT : C.mid}}>{label}</div>
    <div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: C.ink}}>{children}</div>
  </div>
);

export const Terms: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const p = ease(t, TERMS.panel, TERMS.panel + 0.5);
  const r = TERMS.rows.map((a) => ease(t, a, a + 0.4));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, right: 72, top: 720, ...GLASS, padding: '24px 30px 10px', opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>
        <HudLabel text="Terma yang diumumkan, 18 Sep 2026" />
        <div style={{marginTop: 14}}>
          <TermRow k={r[0]} label="DIPUTUSKAN">Mesyuarat Lembaga Pengampunan ke-64</TermRow>
          <TermRow k={r[1]} label="SYARAT" hot>
            Bayar denda <span style={{background: ACCENT, color: C.bg, padding: '0 8px'}}>RM50 juta</span>
          </TermRow>
          <TermRow k={r[2]} label="DI RUMAH">Hingga 23 Ogos 2028</TermRow>
          <TermRow k={r[3]} label="SYARAT LAIN">
            <div style={{position: 'relative', height: 92}}>
              {[440, 330].map((w, i) => (
                <div key={i} style={{height: 30, marginTop: i ? 14 : 4, width: w * ramp(t, TERMS.redact + i * 0.25, TERMS.redact + i * 0.25 + 0.3), background: C.ink, opacity: 0.85}} />
              ))}
              <div style={{position: 'absolute', left: 300, top: 46}}>
                <Stamp text="TIDAK DIDEDAHKAN" k={interpolate(t, [TERMS.stamp, TERMS.stamp + 0.3], [0, 1], clamp)} size={30} rot={-6} />
              </div>
            </div>
          </TermRow>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L03: two steps; step 1 (pay at the KL High Court) not reported done, so step 2 stays locked ----------
export const STEPS = {one: 0.4, two: 0.9, status: 1.8, frost: 2.8, rattle: 4.0} as const;

const Snow: React.FC = () => (
  <svg width={34} height={34} viewBox="0 0 34 34">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a} 17 17)`} stroke={C.ink} strokeWidth={3} strokeLinecap="round">
        <line x1={17} y1={3} x2={17} y2={31} />
        <line x1={17} y1={8} x2={12} y2={4} />
        <line x1={17} y1={8} x2={22} y2={4} />
        <line x1={17} y1={26} x2={12} y2={30} />
        <line x1={17} y1={26} x2={22} y2={30} />
      </g>
    ))}
  </svg>
);

const MiniLock: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M12 18 V12 A8 8 0 0 1 28 12 V18" fill="none" stroke={color} strokeWidth={4} />
    <rect x={8} y={18} width={24} height={18} rx={3} fill={color} />
  </svg>
);

export const Steps: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const one = ease(t, STEPS.one, STEPS.one + 0.45);
  const two = ease(t, STEPS.two, STEPS.two + 0.45);
  const st = ease(t, STEPS.status, STEPS.status + 0.3);
  const blink = Math.floor(t * 2.5) % 2 ? 0.4 : 1;
  const frost = ease(t, STEPS.frost, STEPS.frost + 0.4);
  const rattle = t > STEPS.rattle && t < STEPS.rattle + 0.5 ? Math.sin(t * 70) * 5 * (1 - (t - STEPS.rattle) / 0.5) : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, right: 72, top: 720, ...GLASS, padding: '26px 30px', opacity: one, transform: `translateY(${(1 - one) * 50}px)`, border: `2px solid ${ACCENT}`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 76, height: 76, borderRadius: '50%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>1</div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, color: C.ink, letterSpacing: -1}}>Bayar denda RM50 juta</div>
            <div style={{fontFamily: MONO, fontSize: 20, color: C.mid, marginTop: 6, letterSpacing: 1}}>PEJABAT PENDAFTAR MAHKAMAH TINGGI KL</div>
          </div>
        </div>
        <div style={{display: 'flex', gap: 16, marginTop: 24, flexWrap: 'wrap'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, border: `3px solid ${ACCENT}`, padding: '8px 16px', opacity: st}}>
            <div style={{width: 14, height: 14, borderRadius: 7, background: ACCENT, opacity: blink}} />
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: ACCENT}}>{decode('TIADA LAPORAN DIBAYAR', st, frame, 7)}</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', background: `rgba(200,220,235,${0.12 + 0.1 * frost})`, border: '2px solid rgba(220,235,245,0.55)', opacity: frost, transform: `scale(${0.9 + 0.1 * frost})`, transformOrigin: '0 50%'}}>
            <Snow />
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink}}>PEGUAM: ASET DIBEKUKAN</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: W / 2 - 2, top: 1052, width: 4, height: 76, background: `repeating-linear-gradient(180deg, ${C.mid} 0 10px, transparent 10px 18px)`, opacity: two}} />
      <div style={{position: 'absolute', left: W / 2 - 34, top: 1060, transform: `translateX(${rattle}px)`, opacity: two}}>
        <div style={{background: C.bg, padding: 6, borderRadius: 8}}>
          <MiniLock size={56} color={ACCENT} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, right: 72, top: 1150, padding: '26px 30px', background: 'rgba(20,20,19,0.75)', border: '2px dashed #3A3A37', opacity: two * 0.9, transform: `translateY(${(1 - two) * 50}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 76, height: 76, borderRadius: '50%', border: '3px solid #5E5D58', color: C.mid, fontFamily: SANS, fontWeight: 800, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>2</div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, color: '#8C8C88', letterSpacing: -1}}>Pulang, tahanan di rumah</div>
            <div style={{fontFamily: MONO, fontSize: 20, color: '#5E5D58', marginTop: 6, letterSpacing: 1}}>HINGGA 23 OGOS 2028</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L04: the 2024 ledger: 12 years to 6, RM210 juta to RM50 juta ----------
export const LEDGER = {page: 0.3, rows: [0.8, 1.2, 1.6], strikes: [2.3, 2.7], marks: [3.1, 3.5, 3.9]} as const;

type LRow = {item: string; was: string; now: string; note?: string};
const LROWS: LRow[] = [
  {item: 'Penjara', was: '12 tahun', now: '6 tahun'},
  {item: 'Denda', was: 'RM210 juta', now: 'RM50 juta'},
  {item: 'Tarikh bebas', was: '', now: '23 Ogos 2028', note: '2029 jika denda tak dibayar'},
];
const COLS = [230, 250, 330];

export const Ledger: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, LEDGER.page, LEDGER.page + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 80, width: W - 160, top: 720, background: '#ECE8DC', color: PAPER.ink, padding: '30px 34px 34px', boxSizing: 'border-box', transform: `rotate(${-1.1 * k}deg) translateY(${(1 - k) * 90}px)`, opacity: k, boxShadow: '0 30px 80px rgba(0,0,0,0.65)', backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 63px, rgba(13,13,12,0.12) 63px 65px)'}}>
        <div style={{position: 'absolute', left: 290, top: 0, bottom: 0, width: 2, background: 'rgba(192,57,43,0.35)'}} />
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: PAPER.mid}}>LEJAR HUKUMAN, KES SRC INTERNATIONAL</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, marginTop: 6, letterSpacing: -1}}>Keputusan Lembaga Pengampunan, 2024</div>
        <div style={{display: 'flex', marginTop: 22, fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: PAPER.mid}}>
          <div style={{width: COLS[0]}}>PERKARA</div>
          <div style={{width: COLS[1]}}>ASAL</div>
          <div style={{width: COLS[2]}}>SELEPAS 2024</div>
        </div>
        {LROWS.map((r, i) => {
          const rk = ease(t, LEDGER.rows[i], LEDGER.rows[i] + 0.35);
          const strike = i < 2 ? ramp(t, LEDGER.strikes[i], LEDGER.strikes[i] + 0.3) : 0;
          const mk = ease(t, LEDGER.marks[i], LEDGER.marks[i] + 0.35);
          return (
            <div key={r.item} style={{display: 'flex', alignItems: 'center', minHeight: 96, borderBottom: `2px solid ${PAPER.line}`, opacity: rk}}>
              <div style={{width: COLS[0], fontFamily: SANS, fontWeight: 700, fontSize: 34}}>{r.item}</div>
              <div style={{width: COLS[1], position: 'relative', fontFamily: SANS, fontWeight: 600, fontSize: 40, color: strike > 0 ? PAPER.mid : PAPER.ink}}>
                {r.was}
                {strike > 0 ? <div style={{position: 'absolute', left: -6, top: '52%', height: 6, width: `${strike * 104}%`, background: '#C0392B', transform: 'rotate(-3deg)', transformOrigin: '0 50%'}} /> : null}
              </div>
              <div style={{width: COLS[2], opacity: mk, transform: `scale(${0.85 + 0.15 * mk})`, transformOrigin: '0 50%'}}>
                <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, background: ACCENT, padding: '0 10px', letterSpacing: -1}}>{r.now}</span>
                {r.note ? <div style={{fontFamily: MONO, fontSize: 17, color: PAPER.mid, marginTop: 8}}>{r.note.toUpperCase()}</div> : null}
              </div>
            </div>
          );
        })}
        <div style={{fontFamily: MONO, fontSize: 17, color: PAPER.mid, marginTop: 18, letterSpacing: 1}}>MESYUARAT KE-61, 29 JAN 2024. DIUMUMKAN 2 FEB 2024.</div>
      </div>
    </AbsoluteFill>
  );
};
