import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop} from '../../../components/lab/hud';
import {Stamp} from '../../radar/fxBold';
import {PAPER} from '../../radar/ui';

// PISA Part 1: SPM side, the 13 Okt Kamar Khas exchange, the PPPM admission and KPM's measures.
// Facts: research/kupas_pisa_p1_facts.md sections 6, 7 and 9 (Bernama via Sinar Bestari 14 Okt; FMT and The Star 13 Okt).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});

// ---------- L06: the SPM 2025 national result slip ----------
export const SPM = {slip: 0.3, gpn: 1.3, a: 2.3, stamp: 3.4} as const;
export const Spm: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const slip = ease(t, SPM.slip, SPM.slip + 0.6);
  const g = ease(t, SPM.gpn, SPM.gpn + 0.8);
  const gpn = 4.49 - 0.07 * g;
  const a = ease(t, SPM.a, SPM.a + 0.8);
  const row = (label: string, value: React.ReactNode, k: number, note?: string) => (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `2px solid ${PAPER.line}`, padding: '18px 0', ...up(k, 14)}}>
      <div style={{fontSize: 26, fontWeight: 700}}>
        {label}
        {note ? <div style={{fontSize: 18, fontWeight: 400, color: PAPER.mid, marginTop: 4}}>{note}</div> : null}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -2}}>{value}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 100, top: 760, width: 880, ...up(slip, 120)}}>
      <div style={{background: '#ECEAE3', color: PAPER.ink, padding: '30px 40px 20px', fontFamily: MONO, transform: 'rotate(-1.2deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{fontSize: 18, letterSpacing: 3, color: PAPER.mid}}>LEMBAGA PEPERIKSAAN, KEPUTUSAN NASIONAL</div>
        <div style={{fontSize: 44, fontWeight: 800, marginTop: 4, marginBottom: 12}}>SPM 2025</div>
        {row('GPN 2024', '4.49', ease(t, 0.8, 1.2))}
        {row('GPN 2025', <span style={{background: ACCENT, padding: '0 10px'}}>{gpn.toFixed(2)}</span>, g, 'Gred purata nasional. Makin rendah, makin baik.')}
        {row('Calon semua A', Math.round(13779 * a).toLocaleString('en-US'), a, '3.55% daripada 413,299 calon')}
      </div>
      <div style={{position: 'absolute', left: 560, top: 60}}>
        <Stamp text="TERBAIK DALAM 5 TAHUN" k={ease(t, SPM.stamp, SPM.stamp + 0.25)} size={26} rot={-8} color="#B8320F" bg="rgba(236,234,227,0.92)" />
      </div>
    </div>
  );
};

// ---------- L07 and L08: the Kamar Khas exchange, 13 Okt 2026 ----------
type Speaker = {name: string; role: string; quote: string; note: string; chip: string; side: 'left' | 'right'};
const WEE: Speaker = {
  name: 'Datuk Seri Dr Wee Ka Siong',
  role: 'AHLI PARLIMEN AYER HITAM (BN)',
  quote: '“Mesti ada sebab kenapa keputusan SPM bagus tapi PISA tidak.”',
  note: 'The Star, diterjemah',
  chip: 'Banding dengan IGCSE yang guna julat markah tetap',
  side: 'left',
};
const WONG: Speaker = {
  name: 'Wong Kah Woh',
  role: 'TIMBALAN MENTERI PENDIDIKAN',
  quote: '“Penentuan gred melibatkan proses penetapan standard ataupun standard fixing bagi memastikan keputusan peperiksaan yang adil dan boleh dibandingkan.”',
  note: 'Bernama',
  chip: 'SPM dan PISA ada tujuan dan kaedah berbeza',
  side: 'right',
};
export const DEBATE = {card: 0.25, quote: 0.7, chip: 2.4} as const;

const Card: React.FC<{s: Speaker; t: number; top: number; compact?: boolean; dim?: boolean}> = ({s, t, top, compact, dim}) => {
  const k = ease(t, DEBATE.card, DEBATE.card + 0.5);
  const q = ease(t, DEBATE.quote, DEBATE.quote + 0.6);
  const c = pop(t, DEBATE.chip, DEBATE.chip + 0.35);
  const dir = s.side === 'left' ? -1 : 1;
  return (
    <div style={{position: 'absolute', left: 90, width: 900, top, opacity: k * (dim ? 0.5 : 1), transform: `translateX(${(1 - k) * dir * 160}px)`, fontFamily: MONO}}>
      <div style={{background: 'linear-gradient(180deg, rgba(16,16,15,0.95), rgba(8,8,8,0.92))', border: `2px solid ${s.side === 'right' ? ACCENT : 'rgba(242,241,236,0.35)'}`, padding: compact ? '18px 26px' : '24px 30px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <svg width={compact ? 34 : 44} height={compact ? 34 : 44} viewBox="0 0 44 44">
            <rect x={15} y={4} width={14} height={24} rx={7} fill={s.side === 'right' ? ACCENT : C.ink} />
            <path d="M9 20 Q9 34 22 34 Q35 34 35 20" stroke={C.ink} strokeWidth={3} fill="none" />
            <line x1={22} y1={34} x2={22} y2={41} stroke={C.ink} strokeWidth={3} />
          </svg>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: compact ? 30 : 36, color: C.ink}}>{s.name}</div>
            <div style={{fontSize: 18, letterSpacing: 2, color: s.side === 'right' ? ACCENT : C.mid}}>{s.role}</div>
          </div>
        </div>
        {compact ? null : (
          <>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: s.quote.length > 90 ? 34 : 42, lineHeight: 1.22, color: C.ink, marginTop: 20, ...up(q, 12)}}>{s.quote}</div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18}}>
              <div style={{fontSize: 17, color: C.mid, letterSpacing: 1, opacity: q}}>{s.note.toUpperCase()}</div>
              {c > 0 ? <div style={{background: ACCENT, color: C.bg, fontWeight: 700, fontSize: 20, padding: '4px 12px', transform: `scale(${0.7 + 0.3 * c})`, transformOrigin: '100% 50%', maxWidth: 520}}>{s.chip}</div> : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const Debate: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const wong = id === 'L17';
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 90, top: 720, fontFamily: MONO, fontSize: 19, letterSpacing: 2, color: C.mid, opacity: ease(t, 0, 0.3)}}>KAMAR KHAS, DEWAN RAKYAT, 13 OKT 2026</div>
      {wong ? (
        <>
          <Card s={WEE} t={99} top={770} compact dim />
          <Card s={WONG} t={t} top={920} />
        </>
      ) : (
        <Card s={WEE} t={t} top={770} />
      )}
    </div>
  );
};

// ---------- L09: the PPPM 2013 to 2025 PISA target, admitted unmet ----------
export const PPPM = {doc: 0.2, track: 0.8, stamp: 3.0, quote: 3.8} as const;
export const Pppm: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const d = ease(t, PPPM.doc, PPPM.doc + 0.6);
  const tr = ease(t, PPPM.track, PPPM.track + 1.8);
  const years = [2013, 2015, 2018, 2022, 2025];
  const pos = (y: number) => ((y - 2013) / 12) * 760;
  return (
    <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 520, height: 700, overflow: 'hidden', opacity: 0.55 * ease(t, 0, 0.6)}}>
      <Img src={staticFile('shared/assets/kpm_putrajaya_2013_ccbysa.jpg')} style={{width: 1080, height: 760, objectFit: 'cover', filter: 'grayscale(1) contrast(1.1) brightness(0.7)', transform: `scale(${1.05 + 0.05 * ease(t, 0, 6)})`}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.2) 30%, rgba(5,5,5,0.9) 100%)'}} />
      <div style={{position: 'absolute', right: 20, bottom: 14, fontFamily: MONO, fontSize: 13, color: '#9C9B95'}}>FOTO FAIL 2013: CEPHOTO, UWE ARANAS (CC BY-SA 3.0)</div>
    </div>
    <div style={{position: 'absolute', left: 90, top: 880, width: 900, fontFamily: MONO, ...up(d, 60)}}>
      <div style={{border: '2px solid rgba(242,241,236,0.35)', background: 'rgba(10,10,9,0.92)', padding: '24px 30px 30px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 19, letterSpacing: 2, color: C.mid}}>
          <span>PELAN PEMBANGUNAN PENDIDIKAN MALAYSIA</span>
          <span>2013 HINGGA 2025</span>
        </div>
        <div style={{fontSize: 20, letterSpacing: 2, color: ACCENT, marginTop: 22}}>SASARAN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: C.ink, marginTop: 6}}>Malaysia dalam sepertiga teratas negara PISA</div>
        <div style={{position: 'relative', height: 120, marginTop: 34}}>
          <div style={{position: 'absolute', left: 20, top: 40, width: 760, height: 4, background: '#2A2A28'}} />
          <div style={{position: 'absolute', left: 20, top: 40, width: 760 * tr, height: 4, background: ACCENT}} />
          {years.map((y) => {
            const k = tr * 760 >= pos(y) ? 1 : 0;
            return (
              <React.Fragment key={y}>
                <div style={{position: 'absolute', left: 20 + pos(y) - 9, top: 33, width: 18, height: 18, borderRadius: '50%', background: k ? ACCENT : '#2A2A28', border: `3px solid ${C.bg}`}} />
                <div style={{position: 'absolute', left: 20 + pos(y) - 40, width: 80, top: 66, textAlign: 'center', fontSize: 20, color: k ? C.ink : C.mid}}>{y}</div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 640, top: 300}}>
        <Stamp text="BELUM TERCAPAI" k={ease(t, PPPM.stamp, PPPM.stamp + 0.25)} size={34} rot={-9} />
      </div>
      <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: C.ink, ...up(ease(t, PPPM.quote, PPPM.quote + 0.6), 14)}}>
        “Kita tidak menafikan bahawa masih terdapat kelemahan yang perlu ditangani.”
        <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 18, letterSpacing: 1, color: C.mid, marginTop: 10}}>WONG KAH WOH, TIMBALAN MENTERI PENDIDIKAN (BERNAMA)</div>
      </div>
    </div>
    </>
  );
};

// ---------- L10: KPM's measures as an objectives list ----------
const OBJ = ['Rancangan Transformasi Pendidikan Matematik Malaysia 2026', 'Kesan jurang pembelajaran seawal Tahun Satu', 'Padankan guru dengan opsyen mata pelajaran'];
export const PLAN = {head: 0.2, rows: [0.9, 1.9, 2.9], status: 4.2} as const;
export const Plan: React.FC<{id: string}> = ({id}) => {
  const {t, frame} = useT(id);
  return (
    <div style={{position: 'absolute', left: 90, top: 740, width: 900, fontFamily: MONO}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, letterSpacing: 3, color: ACCENT, ...up(ease(t, PLAN.head, PLAN.head + 0.4), 10)}}>
        <div style={{width: 14, height: 14, background: ACCENT}} />
        LANGKAH KPM, DIUMUMKAN 13 OKT 2026
      </div>
      {OBJ.map((o, i) => {
        const k = ease(t, PLAN.rows[i], PLAN.rows[i] + 0.5);
        const n = Math.floor(o.length * ease(t, PLAN.rows[i] + 0.1, PLAN.rows[i] + 0.8));
        return (
          <div key={o} style={{display: 'flex', gap: 22, alignItems: 'flex-start', marginTop: 26, padding: '22px 24px', background: 'rgba(12,12,11,0.92)', border: '1.5px solid rgba(242,241,236,0.28)', ...up(k, 18)}}>
            <div style={{width: 40, height: 40, flexShrink: 0, border: `3px solid ${ACCENT}`, marginTop: 4}} />
            <div>
              <div style={{fontSize: 18, letterSpacing: 2, color: C.mid}}>LANGKAH {i + 1}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: C.ink, marginTop: 4}}>
                {o.slice(0, n)}
                {n < o.length && Math.floor(frame / 6) % 2 ? <span style={{color: ACCENT}}>▌</span> : null}
              </div>
            </div>
          </div>
        );
      })}
      <div style={{marginTop: 28, fontSize: 19, letterSpacing: 1, color: C.mid, opacity: ease(t, PLAN.status, PLAN.status + 0.4)}}>SUMBER: TIMBALAN MENTERI PENDIDIKAN DI DEWAN RAKYAT (BERNAMA)</div>
    </div>
  );
};
