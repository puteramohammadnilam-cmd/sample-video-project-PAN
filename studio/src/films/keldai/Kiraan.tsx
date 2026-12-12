import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {EmblemChip} from '../radar/ui';

const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};
const rm = (n: number) => `RM${Math.round(n).toLocaleString('en-US')}`;

// ---------- L08: Kiraan Paksi — the mules' pay against the street value they carried ----------
// Tokyo: 5 × RM8,000 = RM40,000 vs ¥120 juta ≈ RM3.1 juta → 1.29%. Hat Yai: 3 × RM8,000 = RM24,000 vs RM4.3 juta → 0.56%.
const TOKYO = {value: 3_100_000, pay: 5 * 8_000} as const;
const HATYAI = {value: 4_300_000, pay: 3 * 8_000} as const;
const pct = (x: {value: number; pay: number}) => (x.pay / x.value) * 100;
if (Math.abs(pct(TOKYO) - 1.29) > 0.01 || Math.abs(pct(HATYAI) - 0.56) > 0.01) throw new Error('Kiraan Paksi: percentages drifted from the fact file');

export const KIRAAN = {fill: [0.5, 2.2], sliver: 2.6, lens: 3.0, hy: 4.8, note: 6.2} as const;
const BAR = {x: 72, w: W - 144} as const;

const ValueBar: React.FC<{top: number; h: number; fill: number; sliver: number; share: number; label: string; value: string}> = ({top, h, fill, sliver, share, label, value}) => (
  <div style={{position: 'absolute', left: BAR.x, top, width: BAR.w}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>{label}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: C.ink, letterSpacing: -1.5}}>{value}</div>
    </div>
    <div style={{position: 'relative', width: BAR.w, height: h, background: '#151412', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: '#3A3A37', transform: `scaleX(${fill})`, transformOrigin: '0 0'}} />
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(4, (BAR.w * share) / 100), background: ACCENT, opacity: sliver, boxShadow: `0 0 ${24 * sliver}px ${ACCENT}`}} />
    </div>
  </div>
);

export const Kiraan: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const fill = smooth(t, ...KIRAAN.fill);
  const sl = ease(t, KIRAAN.sliver, KIRAAN.sliver + 0.3);
  const lens = pop(t, KIRAAN.lens, KIRAAN.lens + 0.35);
  const hy = ease(t, KIRAAN.hy, KIRAAN.hy + 0.5);
  const LX = 330;
  const LY = 930;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 560, ...SRC, color: ACCENT, opacity: ease(t, 0.2, 0.5)}}>Kiraan Paksi</div>
      <ValueBar top={600} h={110} fill={fill} sliver={sl} share={pct(TOKYO)} label="TOKYO · NILAI KOKAIN" value={rm(TOKYO.value * fill)} />
      {lens > 0 ? (
        <>
          <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: Math.min(1, lens * 2)}}>
            <line x1={BAR.x + 6} y1={790} x2={LX - 120} y2={LY - 60} stroke={ACCENT} strokeWidth={2} />
            <line x1={BAR.x + 12} y1={790} x2={LX + 120} y2={LY - 60} stroke={ACCENT} strokeWidth={2} />
          </svg>
          <div style={{position: 'absolute', left: LX - 150, top: LY - 150, width: 300, height: 300, borderRadius: 150, border: `5px solid ${ACCENT}`, background: 'radial-gradient(circle, #1a1710, #0b0a08)', transform: `scale(${lens})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.7)'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, color: ACCENT, letterSpacing: -4, lineHeight: 1}}>1.3%</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: C.ink, marginTop: 6}}>{rm(TOKYO.pay)}</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 4}}>5 × RM8,000</div>
          </div>
          <div style={{position: 'absolute', left: LX + 190, top: LY - 70, width: 440, fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.2, opacity: ease(t, KIRAAN.lens + 0.3, KIRAAN.lens + 0.7)}}>
            Setiap keldai bawa ~1 kg ≈ <span style={{color: ACCENT}}>RM620,000</span>. Upahnya RM8,000.
          </div>
        </>
      ) : null}
      <div style={{opacity: hy}}>
        <ValueBar top={1130} h={70} fill={hy} sliver={hy} share={pct(HATYAI)} label="HAT YAI · NILAI SYABU" value={rm(HATYAI.value)} />
        <div style={{position: 'absolute', left: 72, top: 1270, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink}}>
          Upah 3 keldai: {rm(HATYAI.pay)} = <span style={{color: ACCENT}}>0.6%</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1350, width: W - 144, ...SRC, fontSize: 16, opacity: ease(t, KIRAAN.note, KIRAAN.note + 0.5)}}>
        Andaian: RM8,000 seorang (dakwaan suspek Tokyo; laporan kes Hat Yai). Nilai: ¥120 juta ≈ RM3.1 juta (polis Tokyo); RM4.3 juta (anggaran media).
      </div>
    </AbsoluteFill>
  );
};

// ---------- L09: what each country's law carries for these charges ----------
type Pen = {emblem: string; country: string; max: string; src: string; hot?: boolean};
const PENALTIES: Pen[] = [
  {emblem: 'emblem_thailand_pd.svg', country: 'THAILAND · HAT YAI', max: 'Hingga 15 tahun + denda 1.5 juta baht', src: 'Pertuduhan memiliki & mengedar · pihak Thailand'},
  {emblem: 'emblem_indonesia_pd.svg', country: 'INDONESIA · JAKARTA', max: 'Hingga 20 tahun atau seumur hidup', src: 'Polis Indonesia (Bernama, 29 Sep)'},
  {emblem: 'emblem_japan_pd.svg', country: 'JEPUN · TOKYO', max: 'Hingga penjara seumur hidup', src: 'Import untuk untung · Kementerian Kesihatan Jepun', hot: true},
];
export const HUKUM_AT = [0.6, 2.3, 4.0] as const;

const Bars: React.FC<{k: number; h: number}> = ({k, h}) => (
  <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: h, overflow: 'hidden', pointerEvents: 'none'}}>
    {Array.from({length: 11}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: 30 + i * 88, top: 0, width: 12, height: h, background: 'linear-gradient(90deg, #2a2824, #6b675d, #2a2824)', transform: `translateY(${(k - 1) * h}px)`, opacity: 0.55}} />
    ))}
  </div>
);

export const Hukuman: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 470, display: 'flex', alignItems: 'baseline', gap: 16, opacity: ease(t, 0.2, 0.5)}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.mid}}>UPAH</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: -2}}>RM8,000</div>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.mid}}>→ RISIKO</div>
      </div>
      {PENALTIES.map((p, i) => {
        const k = ease(t, HUKUM_AT[i], HUKUM_AT[i] + 0.35);
        const bars = smooth(t, HUKUM_AT[i] + 0.25, HUKUM_AT[i] + 0.55);
        const top = 590 + i * 270;
        return (
          <div key={p.country} style={{position: 'absolute', left: 72, top, width: W - 144, height: 240, ...GLASS, border: p.hot ? `2px solid ${ACCENT}` : GLASS.border, boxSizing: 'border-box', overflow: 'hidden', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
            <Bars k={bars} h={240} />
            <div style={{position: 'absolute', left: 26, top: 24, display: 'flex', alignItems: 'center', gap: 16}}>
              <EmblemChip src={p.emblem} size={74} k={k} />
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.ink}}>{p.country}</div>
            </div>
            <div style={{position: 'absolute', left: 26, top: 112, right: 26, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.08, letterSpacing: -1.2, color: p.hot ? ACCENT : C.ink, textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>{p.max}</div>
            <div style={{position: 'absolute', left: 26, bottom: 16, ...SRC, fontSize: 16}}>{p.src}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L10: who is doing what about the recruiters ----------
type Resp = {logo: {src: string} | {text: string}; who: string; what: string};
const RESPONSES: Resp[] = [
  {logo: {src: 'logo_pdrm.svg'}, who: 'PDRM · 29 SEP', what: 'Sedang kesan sindiket yang rekrut kes Jakarta.'},
  {logo: {src: 'emblem_japan_pd.svg'}, who: 'POLIS TOKYO · 12 OKT', what: 'Siasat sindiket berpangkalan di Malaysia.'},
  {logo: {src: 'logo_telegram_mono.svg'}, who: 'TELEGRAM', what: 'Berlesen SKMM sejak 2 Jan 2025.'},
  {logo: {text: 'SKMM'}, who: 'SKMM · NOV 2025', what: 'Rekrut jenayah di platform: kesalahan s.233.'},
];
export const RESP_AT = [0.9, 2.7, 4.6, 6.4] as const;

export const Respons: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {RESPONSES.map((r, i) => {
        const k = ease(t, RESP_AT[i], RESP_AT[i] + 0.4);
        return (
          <div key={r.who} style={{position: 'absolute', left: 72, top: 560 + i * 200, width: W - 144, height: 176, ...GLASS, padding: '20px 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, opacity: k, transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{width: 110, height: 110, flexShrink: 0, borderRadius: 55, background: 'rgba(8,8,8,0.85)', border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
              {'src' in r.logo ? (
                <Img src={staticFile(`shared/assets/${r.logo.src}`)} style={{width: 76, height: 76, objectFit: 'contain', filter: 'grayscale(1) brightness(1.6) contrast(1.1)'}} />
              ) : (
                <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1, color: C.ink}}>{r.logo.text}</div>
              )}
            </div>
            <div>
              <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: ACCENT}}>{r.who}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.15, marginTop: 6}}>{r.what}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
