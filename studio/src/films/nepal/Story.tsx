import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';

// Editorial rule for this film: no names, faces or photos of the missing; every figure is from an official statement,
// a parliamentary answer or the families' association (MASFIH), and each is attributed on screen.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 17, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};
const Stamp: React.FC<{k: number; text: string; color?: string; size?: number; rot?: number}> = ({k, text, color = ACCENT, size = 30, rot = -4}) =>
  k > 0 ? <div style={{display: 'inline-block', transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * k})`, transformOrigin: '50% 50%', opacity: Math.min(1, k * 1.5), border: `4px solid ${color}`, color, fontFamily: SANS, fontWeight: 800, fontSize: size, padding: '2px 12px', letterSpacing: 1, whiteSpace: 'nowrap'}}>{text}</div> : null;

// ---------- L02: the hook — three hard beats, then the music and effects drop to silence (see ducks) ----------
export const HOOK = {a: 0.25, b: 0.95, c: 1.6, hush: 2.0} as const;
export const Hook: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const beat = (s: number) => pop(t, s, s + 0.2);
  const dim = interpolate(t, [HOOK.hush + 0.4, HOOK.hush + 1.6], [1, 0.82], clamp);
  const row = (k: number, big: string, rest: string, top: number, size: number): React.ReactNode =>
    k > 0 ? (
      <div style={{position: 'absolute', left: 72, top, display: 'flex', alignItems: 'baseline', gap: 22, opacity: Math.min(1, k * 1.5) * dim, transform: `scale(${1.5 - 0.5 * k})`, transformOrigin: '0 60%'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, color: ACCENT, letterSpacing: -6, lineHeight: 1}}>{big}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 66, color: C.ink, letterSpacing: -1.5}}>{rest}</div>
      </div>
    ) : null;
  return (
    <AbsoluteFill>
      {row(beat(HOOK.a), '54', 'rakyat Malaysia.', 470, 260)}
      {row(beat(HOOK.b), '46', 'hari.', 780, 200)}
      {beat(HOOK.c) > 0 ? <div style={{position: 'absolute', left: 72, top: 1050, opacity: Math.min(1, beat(HOOK.c) * 1.5), fontFamily: SANS, fontWeight: 800, fontSize: 112, color: C.ink, letterSpacing: -3, transform: `scale(${1.4 - 0.4 * beat(HOOK.c)})`, transformOrigin: '0 60%'}}>Masih hilang.</div> : null}
      <div style={{position: 'absolute', left: 72, top: 1210, ...SRC, opacity: ease(t, HOOK.c + 0.4, HOOK.c + 0.8)}}>26 Ogos → 11 Okt 2026 · angka: Wisma Putra, 5 Okt</div>
    </AbsoluteFill>
  );
};

// ---------- L03: 5,285 missing in Nepal — 636 of them foreigners — 54 of them Malaysian ----------
const MISSING = 5285;
const FOREIGN = 636;
const OURS = 54;
const COLS = 78;
const PITCH = 12;
const DOT_TOP = 640;
const pick = (() => {
  // deterministic scatter: first 636 of a seeded shuffle are foreign, the first 54 of those Malaysian
  const idx = Array.from({length: MISSING}, (_, i) => i).sort((a, b) => random(`m${a}`) - random(`m${b}`));
  const kind = new Uint8Array(MISSING);
  idx.slice(0, FOREIGN).forEach((i) => (kind[i] = 1));
  idx.slice(0, OURS).forEach((i) => (kind[i] = 2));
  return kind;
})();
export const MISS = {fill: [0.3, 1.8], foreign: 2.4, ours: 3.6} as const;
const DotField: React.FC<{rows: number; f: number; m: number}> = React.memo(({rows, f, m}) => (
  <svg width={COLS * PITCH} height={Math.ceil(MISSING / COLS) * PITCH} style={{position: 'absolute', left: 72, top: DOT_TOP}}>
    {Array.from({length: Math.min(MISSING, rows * COLS)}, (_, i) => {
      const k = pick[i];
      const fill = k === 2 && m > 0 ? ACCENT : k >= 1 && f > 0 ? `rgba(255,176,0,${0.12 + 0.28 * f})` : '#3a3833';
      const s = k === 2 && m > 0 ? 7 + 4 * m : 6;
      return <rect key={i} x={(i % COLS) * PITCH + (PITCH - s) / 2} y={Math.floor(i / COLS) * PITCH + (PITCH - s) / 2} width={s} height={s} fill={fill} />;
    })}
  </svg>
));
export const Missing: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const rows = Math.ceil(smooth(t, MISS.fill[0], MISS.fill[1]) * Math.ceil(MISSING / COLS));
  const f = ease(t, MISS.foreign, MISS.foreign + 0.6);
  const m = ease(t, MISS.ours, MISS.ours + 0.4);
  const legend = (o: number, color: string, text: string, big?: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: o}}>
      <div style={{width: big ? 18 : 12, height: big ? 18 : 12, background: color}} />
      <div style={{fontFamily: MONO, fontSize: big ? 26 : 20, letterSpacing: 1, color: big ? ACCENT : C.ink, textTransform: 'uppercase'}}>{text}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <DotField rows={rows} f={Math.round(f * 20) / 20} m={Math.round(m * 20) / 20} />
      <div style={{position: 'absolute', left: 72, top: DOT_TOP + Math.ceil(MISSING / COLS) * PITCH + 24, display: 'flex', flexDirection: 'column', gap: 10}}>
        {legend(ease(t, MISS.fill[0], MISS.fill[0] + 0.4), '#3a3833', '1 petak = 1 orang hilang')}
        {legend(f, 'rgba(255,176,0,0.4)', '636 warga asing')}
        {legend(m, ACCENT, '54 rakyat Malaysia', true)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- L06: the search ends — 40 days of search and rescue, then recovery only ----------
export const SAR = {bar: 0.3, stamp: 1.7, rest: 2.4} as const;
export const SarStop: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const total = 46;
  const w = W - 144;
  const sar = smooth(t, SAR.bar, SAR.stamp) * (40 / total) * w;
  const rest = ease(t, SAR.rest, SAR.rest + 0.6) * (6 / total) * w;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 760, width: w}}>
        <div style={{display: 'flex', height: 120}}>
          <div style={{width: sar, background: ACCENT, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', overflow: 'hidden', fontFamily: MONO, fontWeight: 500, fontSize: 24, color: C.bg, whiteSpace: 'nowrap'}}>MENCARI & MENYELAMAT · 40 HARI</div>
          <div style={{width: rest, background: 'repeating-linear-gradient(135deg, #2a2822 0 10px, #141310 10px 20px)'}} />
        </div>
        <div style={{position: 'relative', height: 30, marginTop: 12, ...SRC, color: C.ink, fontSize: 19}}>
          <span style={{position: 'absolute', left: 0}}>26 Ogos</span>
          <span style={{position: 'absolute', right: w - (40 / total) * w, opacity: ease(t, SAR.stamp, SAR.stamp + 0.3)}}>5 Okt</span>
          <span style={{position: 'absolute', right: 0, opacity: ease(t, SAR.rest + 0.3, SAR.rest + 0.7), color: C.mid}}>11 Okt</span>
        </div>
        <div style={{position: 'absolute', left: (40 / total) * w - 300, top: -110}}>
          <Stamp k={pop(t, SAR.stamp, SAR.stamp + 0.25)} text="DIHENTIKAN" size={54} rot={-6} />
        </div>
        <div style={{position: 'absolute', right: 0, top: 160, ...SRC, opacity: ease(t, SAR.rest + 0.4, SAR.rest + 0.8)}}>kini: fasa pemulihan sahaja</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L07: the ledger — 55 reported, one walked into the Kathmandu office on 1 Okt, 54 left ----------
export const LOG = {write: [0.3, 2.6], safe: 3.1, count: 3.9} as const;
const SAFE_ROW = 22;
export const LogBook: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const written = Math.floor(smooth(t, LOG.write[0], LOG.write[1]) * 55);
  const safe = pop(t, LOG.safe, LOG.safe + 0.25);
  const left = ease(t, LOG.count, LOG.count + 0.5);
  const cols = 5;
  const cw = (W - 144 - 52) / cols;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 650, width: W - 144, height: 760, background: '#EDE9DD', boxShadow: '0 40px 90px rgba(0,0,0,0.7)', transform: 'rotate(-1.2deg)', padding: '22px 26px', boxSizing: 'border-box', backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 55px, rgba(40,60,120,0.18) 55px 57px)', backgroundPosition: '0 70px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: '#5a5650', textTransform: 'uppercase'}}>
          <span>Buku log · rakyat Malaysia tidak dapat dihubungi</span>
          <span>Ilustrasi</span>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', marginTop: 30}}>
          {Array.from({length: 55}, (_, i) => {
            const on = i < written;
            const isSafe = i === SAFE_ROW;
            return (
              <div key={i} style={{width: cw, height: 57, position: 'relative', fontFamily: MONO, fontSize: 20, color: '#1d2a55', opacity: on ? 1 : 0, display: 'flex', alignItems: 'center'}}>
                <span style={{textDecoration: isSafe && safe > 0 ? 'line-through' : 'none', opacity: isSafe && safe > 0 ? 0.45 : 1}}>#{String(i + 1).padStart(2, '0')} MY</span>
                {!isSafe && left > 0 ? <div style={{position: 'absolute', left: 0, bottom: 10, width: 74 * left, height: 4, background: ACCENT}} /> : null}
                {isSafe ? (
                  <div style={{position: 'absolute', left: -30, top: -6}}>
                    <Stamp k={safe} text="SELAMAT · 1 OKT" color="#1f6b3a" size={22} rot={-8} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', right: 72, top: 1440, display: 'flex', alignItems: 'baseline', gap: 14, opacity: left, transform: `scale(${1.3 - 0.3 * left})`, transformOrigin: '100% 50%'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, color: ACCENT, letterSpacing: -4, lineHeight: 1}}>54</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.ink, textTransform: 'uppercase'}}>masih hilang</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L09: two clocks — Nepal cut 12 years to 45 days; Malaysian law presumes death after 7 years ----------
export const CLK = {nepal: 0.6, cut: 1.4, my: 3.4, lit: 4.4, ask: 6.2} as const;
const DAYS7 = 2555;
const C7 = 73;
const P7 = 12;
const Grid7: React.FC<{lit: number; o: number}> = React.memo(({lit, o}) => (
  <svg width={C7 * P7} height={Math.ceil(DAYS7 / C7) * P7} style={{opacity: o}}>
    {Array.from({length: DAYS7}, (_, i) => (
      <rect key={i} x={(i % C7) * P7 + 1.5} y={Math.floor(i / C7) * P7 + 1.5} width={9} height={9} fill={i < lit ? ACCENT : '#2c2a25'} />
    ))}
  </svg>
));
export const TwoClocks: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const w = W - 144;
  const nk = ease(t, CLK.nepal, CLK.nepal + 0.4);
  const cut = smooth(t, CLK.cut, CLK.cut + 1.1);
  const barW = interpolate(cut, [0, 1], [w, Math.max(14, (45 / 4383) * w)]);
  const mk = ease(t, CLK.my, CLK.my + 0.4);
  const lit = Math.round(smooth(t, CLK.lit, CLK.lit + 1) * 46);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 560, width: w, opacity: nk}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid, textTransform: 'uppercase'}}>Nepal · isytihar orang hilang meninggal</div>
        <div style={{position: 'relative', height: 70, marginTop: 14, background: '#141310'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: barW, background: cut < 1 ? '#5a554a' : ACCENT}} />
          <div style={{position: 'absolute', left: 20, top: 16, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, opacity: 1 - cut}}>12 tahun</div>
          <div style={{position: 'absolute', left: barW + 18, top: 14, fontFamily: SANS, fontWeight: 800, fontSize: 38, color: ACCENT, opacity: ease(t, CLK.cut + 0.9, CLK.cut + 1.2), whiteSpace: 'nowrap'}}>→ 45 hari</div>
        </div>
        <div style={{...SRC, marginTop: 10, opacity: ease(t, CLK.cut + 1, CLK.cut + 1.4)}}>Sebelum ini 12 tahun · ordinan 9 Okt 2026 · kes bencana</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 820, width: w, opacity: mk}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid, textTransform: 'uppercase'}}>Malaysia · Akta Keterangan 1950, s.108</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, marginTop: 8}}>Anggapan mati: tiada khabar <span style={{color: ACCENT}}>7 tahun</span> = 2,555 hari</div>
        <div style={{marginTop: 46, position: 'relative'}}>
          <Grid7 lit={lit} o={1} />
          <div style={{position: 'absolute', left: 0, top: -2, transform: 'translateY(-100%)', ...SRC, color: ACCENT, opacity: lit > 0 ? 1 : 0}}>Hari ke-{lit} ↓</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1430, width: w, opacity: ease(t, CLK.ask, CLK.ask + 0.5), ...GLASS, padding: '16px 20px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.25}}>Mana satu terpakai untuk 54 waris? Keluarga minta kerajaan jelaskan.</div>
        <div style={{...SRC, marginTop: 8}}>MASFIH · Bernama, 8 Okt 2026</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L10: what the missing certificate blocks (as listed by the families' association) ----------
export const PAPER_AT = [0.9, 1.5, 2.1, 2.7] as const;
const DOCS = ['Akaun bank', 'Aset & harta', 'Insurans', 'Pinjaman'];
export const Paperwork: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const cw = (W - 144 - 24) / 2;
  return (
    <AbsoluteFill>
      {DOCS.map((d, i) => {
        const k = ease(t, 0.3 + 0.1 * i, 0.7 + 0.1 * i);
        const x = 72 + (i % 2) * (cw + 24);
        const y = 720 + Math.floor(i / 2) * 330;
        return (
          <div key={d} style={{position: 'absolute', left: x, top: y, width: cw, height: 300, ...GLASS, padding: '22px 24px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 1.5, color: C.mid, textTransform: 'uppercase'}}>Borang tuntutan waris</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink, marginTop: 10}}>{d}</div>
            {[0, 1, 2].map((r) => <div key={r} style={{height: 3, width: `${80 - r * 18}%`, background: '#2a2822', marginTop: 18}} />)}
            <div style={{position: 'absolute', left: 20, bottom: 26}}>
              <Stamp k={pop(t, PAPER_AT[i], PAPER_AT[i] + 0.22)} text="PERLU SIJIL KEMATIAN" size={24} rot={-5} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L11: who is moving, and what is still pending ----------
export const MOVE_AT = [0.5, 1.2, 1.9, 3.0] as const;
const ROWS: {when: string; text: string; state: 'done' | 'set' | 'wait'}[] = [
  {when: '5 Okt', text: 'Wisma Putra, AGC, BNM & JPN bantu urusan waris', state: 'done'},
  {when: '9 Okt', text: 'Nepal keluarkan ordinan 45 hari', state: 'done'},
  {when: '12 Okt', text: 'Bank Negara jumpa waris: cadangan moratorium', state: 'set'},
  {when: 'Diminta keluarga', text: 'Pertemuan rasmi dengan PM & AGC', state: 'wait'},
];
export const Movers: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const blink = Math.floor(t * 2.5) % 2 === 0;
  return (
    <AbsoluteFill>
      {ROWS.map((r, i) => {
        const k = ease(t, MOVE_AT[i], MOVE_AT[i] + 0.4);
        const last = r.state === 'wait';
        return (
          <div key={r.text} style={{position: 'absolute', left: 72, top: 700 + i * 170, width: W - 144, height: 146, ...GLASS, borderColor: last ? ACCENT : 'rgba(255,176,0,0.3)', borderWidth: last ? 3 : 1, padding: '18px 22px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
            <div style={{width: 54, height: 54, flexShrink: 0, borderRadius: 27, border: `3px solid ${last ? ACCENT : C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink, background: r.state === 'done' ? 'rgba(242,241,236,0.08)' : 'transparent'}}>{r.state !== 'done' ? null : <svg width={28} height={28} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>}</div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: C.mid, textTransform: 'uppercase'}}>{r.when}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, lineHeight: 1.15, marginTop: 4}}>{r.text}</div>
            </div>
            {last ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.bg, background: ACCENT, padding: '6px 12px', opacity: blink ? 1 : 0.55}}>MENUNGGU</div> : null}
            {r.state === 'set' ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 2, color: C.ink, border: `2px solid ${C.ink}`, padding: '4px 10px'}}>DIJADUAL</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1390, ...SRC, opacity: ease(t, MOVE_AT[3] + 0.4, MOVE_AT[3] + 0.8)}}>MASFIH masih menunggu jawapan, setakat 8 Okt (Bernama)</div>
    </AbsoluteFill>
  );
};
