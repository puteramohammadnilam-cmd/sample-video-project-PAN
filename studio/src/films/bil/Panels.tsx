import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop} from '../../components/lab/hud';

// Panels for the Bil Oktober film. Everything below the line text (y > 640) and above the caption zone (y < 1530).

const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 19, letterSpacing: 1, color: C.mid, textTransform: 'uppercase'};
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};

// ---------- L03: an illustrative bill prints out; the two adjustment lines light up ----------
export const BILL = {print: [0.2, 2.2], hl1: 2.5, hl2: 3.3} as const;
const ROWS: {l: string; r: string; hl?: 1 | 2}[] = [
  {l: 'Tempoh penggunaan', r: 'SEP 2026'},
  {l: 'Penggunaan', r: '700 kWj'},
  {l: 'Caj tenaga, kapasiti, rangkaian', r: 'RM ···'},
  {l: 'PELARASAN BIL (SEP 2026)', r: 'KREDIT', hl: 1},
  {l: 'PELARASAN CUKAI PERKHIDMATAN (8%) (SEP 2026)', r: 'KREDIT', hl: 2},
  {l: 'Jumlah perlu dibayar', r: 'RM ···'},
];
export const Bill: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const out = ease(t, BILL.print[0], BILL.print[1]);
  const paperH = 760;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 640, width: W - 180, height: 30, background: '#1E1E1C', borderRadius: 8, boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', left: 120, top: 662, width: W - 240, height: paperH * out, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: paperH, background: '#F2F0E8', fontFamily: MONO, color: '#151514', padding: '30px 30px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 38, fontWeight: 700, letterSpacing: 2}}>BIL ELEKTRIK</div>
          <div style={{fontSize: 24, color: '#5E5D58', marginTop: 2}}>OKTOBER 2026, DOMESTIK</div>
          <div style={{height: 2, background: '#151514', margin: '18px 0 10px'}} />
          {ROWS.map((r) => {
            const on = r.hl === 1 ? ease(t, BILL.hl1, BILL.hl1 + 0.3) : r.hl === 2 ? ease(t, BILL.hl2, BILL.hl2 + 0.3) : 0;
            return (
              <div key={r.l} style={{position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, padding: '12px 0', borderBottom: '1px dashed #BEBBB2', fontSize: r.hl ? 26 : 27, fontWeight: r.hl ? 700 : 400}}>
                <div style={{position: 'absolute', left: -14, right: -14, top: 2, bottom: 2, background: ACCENT, transform: `scaleX(${on})`, transformOrigin: '0 50%'}} />
                <span style={{position: 'relative', maxWidth: 560}}>{r.l}</span>
                <span style={{position: 'relative', whiteSpace: 'nowrap'}}>{r.r}</span>
              </div>
            );
          })}
          <div style={{marginTop: 22, fontSize: 19, color: '#8C8B85', letterSpacing: 1}}>CONTOH ILUSTRASI, BUKAN BIL SEBENAR</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L05: the three charges that are waived ----------
export const EXEMPT_AT = [1.2, 2.2, 3.2] as const;
const CHARGES = [
  {name: 'Surcaj AFA', val: '3.67 sen', unit: 'setiap kWj (Sep)'},
  {name: 'Caj peruncitan', val: 'RM10', unit: 'sebulan'},
  {name: 'Cukai perkhidmatan', val: 'SST 8%', unit: 'atas penggunaan'},
];
export const Exempt: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <AbsoluteFill>
      {CHARGES.map((c, i) => {
        const k = ease(t, 0.2 + i * 0.25, 0.6 + i * 0.25);
        const strike = ease(t, EXEMPT_AT[i], EXEMPT_AT[i] + 0.35);
        const stamp = pop(t, EXEMPT_AT[i] + 0.3, EXEMPT_AT[i] + 0.6);
        return (
          <div key={c.name} style={{position: 'absolute', left: 72, top: 660 + i * 230, width: W - 144, height: 200, ...GLASS, boxSizing: 'border-box', padding: '26px 32px', opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.mid}}>{c.name.toUpperCase()}</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 6}}>
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, color: strike > 0.5 ? '#6A6A66' : C.ink, letterSpacing: -3, lineHeight: 1}}>{c.val}</span>
              <span style={{fontFamily: MONO, fontSize: 24, color: C.mid}}>{c.unit}</span>
            </div>
            <div style={{position: 'absolute', left: 24, top: 118, height: 10, width: `${strike * 62}%`, background: ACCENT, borderRadius: 5}} />
            {stamp > 0 ? (
              <div style={{position: 'absolute', right: 30, top: 54, transform: `rotate(-8deg) scale(${1.8 - 0.8 * stamp})`, opacity: Math.min(1, stamp * 2), border: `5px solid ${ACCENT}`, color: ACCENT, fontFamily: SANS, fontWeight: 800, fontSize: 36, padding: '4px 16px', background: 'rgba(5,5,5,0.8)'}}>DIKECUALIKAN</div>
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L06: 100 houses = all TNB domestic users (illustration, 1 house = 1%) ----------
export const HOMES = {base: [0.3, 1.6], fresh: 2.6} as const;
const House: React.FC<{fill: string; glow?: boolean}> = ({fill, glow}) => (
  <svg width={64} height={60} viewBox="0 0 64 60" style={{filter: glow ? `drop-shadow(0 0 10px ${ACCENT})` : undefined}}>
    <path d="M32 4 L60 28 L52 28 L52 56 L12 56 L12 28 L4 28 Z" fill={fill} />
    <rect x={26} y={38} width={12} height={18} fill="rgba(5,5,5,0.55)" />
  </svg>
);
export const Homes: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const cols = 10;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 650, display: 'grid', gridTemplateColumns: `repeat(${cols}, 84px)`, rowGap: 8}}>
        {Array.from({length: 100}, (_, i) => {
          const kind = i < 80 ? 0 : i < 90 ? 1 : 2;
          const k = kind === 0 ? ease(t, HOMES.base[0] + (i / 80) * (HOMES.base[1] - HOMES.base[0]), HOMES.base[0] + 0.2 + (i / 80) * (HOMES.base[1] - HOMES.base[0])) : kind === 1 ? pop(t, HOMES.fresh + (i - 80) * 0.05, HOMES.fresh + 0.3 + (i - 80) * 0.05) : ease(t, 1.6, 2.0);
          const fill = kind === 0 ? '#BDBCB6' : kind === 1 ? ACCENT : '#2E2E2B';
          return (
            <div key={i} style={{opacity: kind === 2 ? 0.3 + 0.7 * k : k, transform: `scale(${kind === 1 ? 0.6 + 0.4 * k : 1})`}}>
              <House fill={k > 0 ? fill : '#1A1A18'} glow={kind === 1 && k > 0.8} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 1350, display: 'flex', flexDirection: 'column', gap: 8, fontFamily: MONO, fontSize: 22, color: C.ink}}>
        {[
          ['#BDBCB6', 'Bawah 600 kWj: kira-kira 7 juta rumah, sudah dilindungi', ease(t, 0.8, 1.2)],
          [ACCENT, '601 hingga 800 kWj: hampir 1 juta rumah, baru masuk', ease(t, HOMES.fresh + 0.4, HOMES.fresh + 0.8)],
          ['#4A4A46', 'Atas 800 kWj: SST 8% sahaja', ease(t, 1.8, 2.2)],
        ].map(([c, l, k]) => (
          <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: k as number}}>
            <div style={{width: 22, height: 22, background: c as string}} />
            {l as string}
          </div>
        ))}
        <div style={{...SRC, fontSize: 16, marginTop: 4}}>Ilustrasi: 1 rumah = 1% pengguna domestik TNB</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L07: the bill drops about 13%, up to RM47 a month; TNB and the KWIE fund cover the AFA ----------
export const SAVE = {shrink: [0.5, 1.8], count: [0.8, 2.6], payers: 3.8} as const;
export const Saving: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const shrink = ease(t, SAVE.shrink[0], SAVE.shrink[1]);
  const h = 560;
  const rm = Math.round(47 * ease(t, SAVE.count[0], SAVE.count[1]));
  const payers = (i: number) => pop(t, SAVE.payers + i * 0.3, SAVE.payers + 0.35 + i * 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 660, width: 220, height: h, border: `3px solid ${C.line}`, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h * (1 - 0.13 * shrink) - 6, background: '#BDBCB6', margin: 3}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h * 0.13 * shrink, background: `repeating-linear-gradient(45deg, ${ACCENT} 0 10px, transparent 10px 20px)`, opacity: 0.9}} />
        <div style={{position: 'absolute', left: '100%', top: h * 0.13 * shrink * 0.5 - 30, marginLeft: 16, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: ACCENT, opacity: shrink, whiteSpace: 'nowrap'}}>−13%</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: h + 14, textAlign: 'center', ...SRC}}>Bil sebulan</div>
      </div>
      <div style={{position: 'absolute', left: 440, top: 760, opacity: ease(t, 0.6, 1.0)}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.mid}}>JIMAT SEHINGGA</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 200, color: ACCENT, letterSpacing: -8, lineHeight: 1}}>RM{rm}</div>
        <div style={{fontFamily: MONO, fontSize: 28, color: C.ink}}>sebulan, menurut TNB</div>
      </div>
      <div style={{position: 'absolute', left: 440, top: 1080, width: W - 440 - 72}}>
        <div style={{...SRC, opacity: payers(0)}}>Surcaj AFA ditampung oleh</div>
        <div style={{display: 'flex', gap: 18, marginTop: 14}}>
          <div style={{width: 230, height: 120, background: '#FFFFFF', borderRadius: 18, border: `3px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: payers(0), transform: `scale(${0.7 + 0.3 * payers(0)})`}}>
            <Img src={staticFile('shared/assets/logo_tnb.svg')} style={{width: 180, height: 80, objectFit: 'contain'}} />
          </div>
          <div style={{width: 230, height: 120, ...GLASS, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: payers(1), transform: `scale(${0.7 + 0.3 * payers(1)})`}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: C.ink}}>KWIE</div>
            <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textAlign: 'center'}}>Kumpulan Wang Industri Elektrik</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: September to December covered; January 2027 not decided ----------
export const MONTHS_AT = [0.4, 0.7, 1.0, 1.3, 2.6] as const;
const MONTHS = ['SEP', 'OKT', 'NOV', 'DIS'];
export const Months: React.FC<{id: string}> = ({id}) => {
  const {t, frame} = useT(id);
  const tile = (i: number) => pop(t, MONTHS_AT[i], MONTHS_AT[i] + 0.35);
  const jan = pop(t, MONTHS_AT[4], MONTHS_AT[4] + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 700, display: 'flex', gap: 14}}>
        {MONTHS.map((m, i) => (
          <div key={m} style={{width: 168, height: 220, background: ACCENT, opacity: tile(i), transform: `translateY(${(1 - tile(i)) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.bg}}>{m}</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: C.bg, letterSpacing: 1}}>2026</div>
            <svg width={56} height={56} viewBox="0 0 24 24" style={{marginTop: 8}}>
              <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={C.bg} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 72, top: 950, width: 4 * 168 + 3 * 14, textAlign: 'center', ...SRC, color: C.ink, opacity: ease(t, 1.5, 1.9)}}>Dilindungi hingga 800 kWj</div>
      <div style={{position: 'absolute', left: 72 + 4 * 182, top: 700, width: 168, height: 220, border: `4px dashed ${C.ink}`, boxSizing: 'border-box', opacity: jan * (Math.floor(frame / 10) % 2 ? 1 : 0.6), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.ink}}>JAN</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.mid}}>2027</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: ACCENT, lineHeight: 1}}>?</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1010, width: W - 144, ...GLASS, padding: '22px 26px', boxSizing: 'border-box', opacity: ease(t, 3.4, 3.8)}}>
        <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: ACCENT}}>SELEPAS DISEMBER</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, marginTop: 6, lineHeight: 1.25}}>Belum ada keputusan. Kerajaan kata akan pantau kos bahan api dulu.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L09: TNB's tips: under 25 kWj a day, aircond 24 to 26°C with the timer ----------
export const TIPS_AT = [0.4, 2.2, 3.6] as const;
export const Tips: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const k = (i: number) => pop(t, TIPS_AT[i], TIPS_AT[i] + 0.4);
  const day = 25 * ease(t, TIPS_AT[0] + 0.2, TIPS_AT[0] + 1.4);
  const temp = 26 - 2 * ((Math.sin(t * 1.4) + 1) / 2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 670, width: W - 144, height: 300, ...GLASS, boxSizing: 'border-box', padding: '24px 30px', opacity: k(0), transform: `scale(${0.9 + 0.1 * k(0)})`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>SEHARI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, color: ACCENT, letterSpacing: -6, lineHeight: 1}}>
          {'<'} {Math.round(day)}
          <span style={{fontSize: 52, color: C.ink, marginLeft: 12}}>kWj</span>
        </div>
        <div style={{position: 'absolute', left: 30, right: 30, bottom: 26, height: 14, background: '#1A1A18'}}>
          <div style={{width: `${(day / 25) * 100}%`, height: '100%', background: ACCENT}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1000, width: (W - 144 - 20) / 2, height: 330, ...GLASS, boxSizing: 'border-box', padding: '24px 26px', opacity: k(1), transform: `translateY(${(1 - k(1)) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>PENGHAWA DINGIN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, color: C.ink, letterSpacing: -4, marginTop: 10}}>{temp.toFixed(0)}°C</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: ACCENT}}>antara 24 dan 26°C</div>
      </div>
      <div style={{position: 'absolute', left: 72 + (W - 144 - 20) / 2 + 20, top: 1000, width: (W - 144 - 20) / 2, height: 330, ...GLASS, boxSizing: 'border-box', padding: '24px 26px', opacity: k(2), transform: `translateY(${(1 - k(2)) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>PEMASA</div>
        <svg width={150} height={150} viewBox="-60 -60 120 120" style={{marginTop: 10}}>
          <circle r={50} fill="none" stroke={C.ink} strokeWidth={6} />
          <path d={`M0 0 L0 -50 A50 50 0 ${t * 40 % 360 > 180 ? 1 : 0} 1 ${50 * Math.sin(((t * 40) % 360) * (Math.PI / 180))} ${-50 * Math.cos(((t * 40) % 360) * (Math.PI / 180))} Z`} fill={ACCENT} opacity={0.6} />
          <line x1={0} y1={0} x2={0} y2={-36} stroke={C.ink} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 40})`} />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1350, ...SRC, opacity: ease(t, 1, 1.4)}}>Saranan TNB, 2 Okt 2026</div>
    </AbsoluteFill>
  );
};
