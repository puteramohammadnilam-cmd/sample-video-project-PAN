import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {Led} from './Led';
import {Board} from './Clips';

// Editorial rule for this film: every ringgit figure is attributed to the minister, state government or document that
// gave it; organising cost (RM700 juta) and venue upgrades are kept apart because the sources keep them apart.
const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 17, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};

// ---------- L02: the hook — three hard beats ----------
export const HOOK = {a: 0.25, b: 1.05, c: 1.9} as const;
export const Hook: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const beat = (s: number) => pop(t, s, s + 0.2);
  const row = (k: number, big: string, rest: string, top: number, size: number, color = ACCENT): React.ReactNode =>
    k > 0 ? (
      <div style={{position: 'absolute', left: 72, top, opacity: Math.min(1, k * 1.5), transform: `scale(${1.5 - 0.5 * k})`, transformOrigin: '0 60%'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, color, letterSpacing: -5, lineHeight: 1}}>{big}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 54, color: C.ink, letterSpacing: -1, marginTop: 6}}>{rest}</div>
      </div>
    ) : null;
  return (
    <AbsoluteFill>
      {row(beat(HOOK.a), 'RM700 juta', 'kos anjuran sahaja.', 470, 170)}
      {row(beat(HOOK.b), '+RM280 juta', 'naik taraf venue di Sarawak, berasingan.', 760, 150)}
      {beat(HOOK.c) > 0 ? <div style={{position: 'absolute', left: 72, top: 1040, opacity: Math.min(1, beat(HOOK.c) * 1.5), transform: `scale(${1.4 - 0.4 * beat(HOOK.c)})`, transformOrigin: '0 60%', fontFamily: SANS, fontWeight: 800, fontSize: 96, color: C.ink, letterSpacing: -3}}>Jumlah penuh?</div> : null}
      <div style={{position: 'absolute', left: 72, top: 1180, ...SRC, opacity: ease(t, HOOK.c + 0.4, HOOK.c + 0.8)}}>Hannah Yeoh, Okt 2024 · Mohammed Taufiq Johari, Apr 2026</div>
    </AbsoluteFill>
  );
};

// ---------- L04: who pays the RM700 juta organising cost ----------
export const SPLIT = {bar: 0.4, fed: 1.4, bajet: 2.6} as const;
export const WhoPays: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const w = W - 144;
  const half = w / 2;
  const sw = smooth(t, SPLIT.bar, SPLIT.bar + 0.8) * half;
  const fw = smooth(t, SPLIT.fed, SPLIT.fed + 0.8) * half;
  const bk = ease(t, SPLIT.bajet, SPLIT.bajet + 0.5);
  const seg = (width: number, bg: string, fg: string, label: string, amount: string) => (
    <div style={{width, height: 190, background: bg, overflow: 'hidden', padding: '18px 18px', boxSizing: 'border-box', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 1.5, color: fg, textTransform: 'uppercase', opacity: 0.85}}>{label}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, color: fg, letterSpacing: -2, marginTop: 8}}>{amount}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 700, ...SRC, color: C.ink, fontSize: 20}}>RM700 juta · kos anjuran</div>
      <div style={{position: 'absolute', left: 72, top: 740, width: w, display: 'flex', background: '#141310'}}>
        {seg(sw, ACCENT, C.bg, 'Kerajaan Sarawak', 'RM350 juta')}
        {seg(fw, '#F2F1EC', C.bg, 'Kerajaan Persekutuan', 'RM350 juta')}
      </div>
      <div style={{position: 'absolute', left: 72 + half, top: 948, width: (240 / 350) * half, opacity: bk}}>
        <div style={{height: 14, borderLeft: `3px solid ${C.ink}`, borderRight: `3px solid ${C.ink}`, borderBottom: `3px solid ${C.ink}`}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, marginTop: 10, whiteSpace: 'nowrap'}}>RM240 juta</div>
        <div style={{...SRC, color: C.ink}}>Belanjawan 2027</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L05: venue upgrades sit outside the RM700 juta — Sarawak's 11 venues ----------
const VENUES = ['Stadium Sarawak', 'Stadium Perpaduan', 'Arena Boling Padang', 'Pusat Latihan Wushu', 'Pusat Tenis Sarawak', 'Lapang Sasar Sarawak', 'Pusat Skuasy Sarawak', 'Padang Kriket & Ragbi', 'Pusat Akuatik Pandelela Rinong', 'Pusat Memanah Sarawak', 'Pusat Petanque Sarawak'];
export const UPG = {list: 0.4, feb: 2.4, apr: 4.0} as const;
export const Upgrades: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const n = Math.round(smooth(t, UPG.list, UPG.list + 1.8) * VENUES.length);
  const tk = ease(t, UPG.feb, UPG.feb + 0.5);
  const sk = ease(t, UPG.apr, UPG.apr + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 640, width: 520}}>
        <div style={{...SRC, color: C.ink, marginBottom: 10}}>11 venue Sarawak · RMK13</div>
        {VENUES.map((v, i) => (
          <div key={v} style={{display: 'flex', alignItems: 'center', gap: 12, height: 50, borderBottom: '1px solid #24221c', opacity: i < n ? 1 : 0.15}}>
            <div style={{width: 10, height: 10, background: i < n ? ACCENT : '#3a3833'}} />
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 23, color: C.ink, whiteSpace: 'nowrap'}}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', right: 72, top: 690, width: 380}}>
        {[
          {k: tk, when: '12 Feb 2026', what: '11 projek diluluskan', amt: 'RM184.3 juta', who: 'Kerajaan Sarawak (UKAS)'},
          {k: sk, when: '28 Apr 2026', what: 'Naik taraf kemudahan', amt: '~RM280 juta', who: 'Menteri Belia & Sukan (UKAS)'},
        ].map((r, i) => (
          <div key={r.when} style={{...GLASS, padding: '16px 18px', marginBottom: 20, opacity: r.k, transform: `translateY(${(1 - r.k) * 20}px)`, borderColor: i ? ACCENT : 'rgba(255,176,0,0.3)', borderWidth: i ? 2 : 1}}>
            <div style={{...SRC, color: C.ink}}>{r.when}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.mid, marginTop: 4}}>{r.what}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, color: i ? ACCENT : C.ink, letterSpacing: -2, marginTop: 2}}>{r.amt}</div>
            <div style={{...SRC, fontSize: 14, marginTop: 4}}>{r.who}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};


// ---------- L06: Kuala Lumpur — the National Stadium works, value not disclosed ----------
export const BJ = {card: 0.4, value: 1.6, macc: 3.4, psm: 4.6} as const;
export const BukitJalil: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const row = (k: number, when: string, text: React.ReactNode, src: string, hot = false) => (
    <div style={{display: 'flex', gap: 18, padding: '16px 0', borderTop: '1px solid #2a271f', opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
      <div style={{width: 120, flexShrink: 0, fontFamily: MONO, fontSize: 19, color: hot ? ACCENT : C.mid, textTransform: 'uppercase'}}>{when}</div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.2}}>{text}</div>
        <div style={{...SRC, fontSize: 14, marginTop: 6}}>{src}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 650, width: W - 144, ...GLASS, padding: '20px 24px', boxSizing: 'border-box', opacity: ease(t, BJ.card, BJ.card + 0.5)}}>
        <div style={{...SRC, color: C.ink}}>Stadium Nasional Bukit Jalil · Sukan SEA 2027</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, marginTop: 8, lineHeight: 1.1}}>Trek larian baharu + lantai pelindung</div>
        <div style={{marginTop: 18}}>
          {row(ease(t, BJ.value, BJ.value + 0.4), '20 Mei', <>Nilai dipercayai <span style={{color: ACCENT}}>~RM24 juta</span>. PSM tidak dedahkan nilai kontrak.</>, 'FMT', true)}
          {row(ease(t, BJ.macc, BJ.macc + 0.4), '29 Mei', 'SPRM sahkan siasat dakwaan berkaitan naik taraf stadium.', 'Kenyataan SPRM via FMT')}
          {row(ease(t, BJ.psm, BJ.psm + 0.4), 'PSM', 'Tender dinilai ikut keupayaan teknikal, harga dan prestasi.', 'Perbadanan Stadium Malaysia via FMT, 20 Mei')}
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1360, width: W - 144, ...SRC, opacity: ease(t, BJ.psm + 0.5, BJ.psm + 0.9)}}>Dakwaan belum dibuktikan</div>
    </AbsoluteFill>
  );
};

// ---------- L07: the running total — what is known, and what is not ----------
export const TALLY_AT = [0.4, 1.2, 2.0, 3.2] as const;
export const Tally: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const pitch = 9;
  const rows = [
    {label: 'Kos anjuran', led: 'RM700J'},
    {label: 'Naik taraf · Sarawak', led: '+RM280J'},
    {label: 'Naik taraf · KL, P.Pinang, Johor', led: '?'},
  ];
  const blink = Math.floor(t * 3) % 2 === 0 ? 1 : 0.4;
  return (
    <AbsoluteFill>
      <Board k={ease(t, 0.1, 0.5)} top={620} head="Kos Sukan SEA 2027 · yang diketahui">
        {rows.map((r, i) => {
          const k = ease(t, TALLY_AT[i], TALLY_AT[i] + 0.3);
          return (
            <div key={r.label} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 96, borderBottom: '1px solid #2a261c', opacity: k}}>
              <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 1, color: C.ink, textTransform: 'uppercase'}}>{r.label}</div>
              <Led text={r.led} pitch={pitch} on={r.led === '?' ? blink : 1} />
            </div>
          );
        })}
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 130, opacity: ease(t, TALLY_AT[3], TALLY_AT[3] + 0.3)}}>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: ACCENT, textTransform: 'uppercase'}}>Jumlah</div>
          <Led text="~RM980J+?" pitch={12} />
        </div>
      </Board>
      <div style={{position: 'absolute', left: 72, top: 1250, width: W - 144, ...SRC, opacity: ease(t, TALLY_AT[3] + 0.5, TALLY_AT[3] + 0.9)}}>J = juta · semakan PAKSI ke atas kenyataan KBS, MASOC dan kerajaan negeri setakat 11 Okt 2026</div>
    </AbsoluteFill>
  );
};

// ---------- L08: the benchmark — 2017, and the target ----------
export const BENCH_AT = [0.4, 1.4, 2.4] as const;
export const Benchmark: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const pitch = 8;
  const rows = [
    {y: '2017', cost: 'RM608.7J', res: '145 emas', rank: 'Juara'},
    {y: '2025', cost: '', res: '57 emas', rank: 'Ke-4 · di Thailand'},
    {y: '2027', cost: 'RM980J+?', res: 'Sasaran', rank: 'Juara'},
  ];
  return (
    <AbsoluteFill>
      <Board k={ease(t, 0.1, 0.5)} top={660} head="Tuan rumah · kos · keputusan">
        {rows.map((r, i) => {
          const k = ease(t, BENCH_AT[i], BENCH_AT[i] + 0.3);
          return (
            <div key={r.y} style={{display: 'flex', alignItems: 'center', gap: 22, height: 92, borderBottom: i < 2 ? '1px solid #2a261c' : 'none', opacity: k}}>
              <Led text={r.y} pitch={pitch} color="#F2F1EC" />
              <div style={{width: 390}}>{r.cost ? <Led text={r.cost} pitch={pitch} /> : null}</div>
              <div style={{flex: 1, textAlign: 'right'}}>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: i === 2 ? ACCENT : C.ink, lineHeight: 1}}>{r.res}</div>
                <div style={{...SRC, fontSize: 15, color: i === 2 ? ACCENT : C.mid, marginTop: 4}}>{r.rank}</div>
              </div>
            </div>
          );
        })}
      </Board>
      <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144, ...SRC, opacity: ease(t, BENCH_AT[2] + 0.4, BENCH_AT[2] + 0.8)}}>J = juta · kos 2017: Hannah Yeoh, Dewan Rakyat 2024 · sasaran: Mohammed Taufiq Johari, Jan 2026</div>
    </AbsoluteFill>
  );
};
