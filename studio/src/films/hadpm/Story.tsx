import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';

// ---------- L03: what the bill says (Article 43, new clauses 2A, 4A–4D) ----------
export const CLAUSE = {main: 0.4, ruler: [1.2, 3.6], subs: 4.0} as const;
const SUBS = [
  ['(4A)', 'Jawatan PM dan Kabinet tamat apabila had 10 tahun dicapai'],
  ['(4C)', 'Boleh terus sebagai kerajaan sementara sehingga PM baharu dilantik'],
  ['(4D)', 'Tempoh lalu turut dikira; tempoh kerajaan sementara selepas Parlimen bubar tidak dikira'],
];
export const Clause: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, CLAUSE.main, CLAUSE.main + 0.5);
  const r = smooth(t, CLAUSE.ruler[0], CLAUSE.ruler[1]);
  const w = W - 144;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 690, width: w, background: '#F2F1EC', color: C.bg, padding: '22px 26px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 30}px) rotate(${-0.6 * k}deg)`, boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 1, textTransform: 'uppercase', color: '#5a5a55'}}>Perlembagaan Persekutuan · Perkara 43 · fasal baharu</div>
        <div style={{display: 'flex', gap: 18, marginTop: 12, alignItems: 'baseline'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44}}>(2A)</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.25}}>Perdana Menteri tidak boleh memegang jawatan <span style={{background: ACCENT, padding: '0 6px'}}>lebih 10 tahun</span> secara agregat, berterusan atau tidak.</div>
        </div>
      </div>
      {/* 10-year ruler that fills */}
      <div style={{position: 'absolute', left: 72, top: 960, width: w, opacity: ease(t, CLAUSE.ruler[0] - 0.2, CLAUSE.ruler[0])}}>
        <div style={{position: 'relative', height: 46, border: `2px solid ${C.dim}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${r * 100}%`, background: 'repeating-linear-gradient(90deg, #FFB000 0 calc(10% - 3px), #050505 calc(10% - 3px) 10%)'}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 6, fontFamily: MONO, fontSize: 16, color: C.mid}}>
          {Array.from({length: 11}, (_, i) => <span key={i} style={{color: i === 10 && r >= 1 ? ACCENT : C.mid}}>{i}</span>)}
        </div>
      </div>
      {SUBS.map(([c, s], i) => {
        const q = ease(t, CLAUSE.subs + i * 0.45, CLAUSE.subs + i * 0.45 + 0.4);
        return (
          <div key={c} style={{position: 'absolute', left: 72, top: 1070 + i * 92, width: w, display: 'flex', gap: 16, opacity: q, transform: `translateX(${(1 - q) * 30}px)`}}>
            <div style={{flex: 'none', width: 70, fontFamily: MONO, fontWeight: 500, fontSize: 20, color: ACCENT}}>{c}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, color: C.ink, lineHeight: 1.25}}>{s}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L05: the 222 seats ----------
export const SEATS_AT = {fill: 0.4, gap: 2.4, labels: 3.0} as const;
const GROUPS = [
  {n: 146, label: 'setuju', style: {background: '#E8E6DE'}},
  {n: 44, label: 'tidak mengundi', style: {background: 'repeating-linear-gradient(45deg, #8C8C88 0 4px, #55554f 4px 8px)'}},
  {n: 32, label: 'tidak hadir', style: {background: 'transparent', border: `2px dashed ${C.mid}`}},
];
export const Breakdown: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const rows = 7;
  const R1 = 440;
  const R0 = R1 - (rows - 1) * 46;
  const radii = Array.from({length: rows}, (_, r) => R0 + r * 46);
  const sum = radii.reduce((a, b) => a + b, 0);
  const perRow = radii.map((r) => Math.round((222 * r) / sum));
  perRow[rows - 1] += 222 - perRow.reduce((a, b) => a + b, 0);
  const cy = 1180;
  const pts = radii.flatMap((r, ri) => Array.from({length: perRow[ri]}, (_, k) => {
    const a = Math.PI - (Math.PI * (k + 0.5)) / perRow[ri];
    return {x: W / 2 + r * Math.cos(a), y: cy - r * Math.sin(a), a};
  })).sort((p, q) => q.a - p.a);
  const owner = GROUPS.flatMap((g, gi) => Array.from({length: g.n}, () => gi));
  const gap = pop(t, SEATS_AT.gap, SEATS_AT.gap + 0.3);
  return (
    <AbsoluteFill>
      {pts.map((p, i) => {
        const k = ease(t, SEATS_AT.fill + i * (1.6 / 222), SEATS_AT.fill + i * (1.6 / 222) + 0.2);
        const missing = i === 146 || i === 147;
        return k > 0 ? (
          <div key={i} style={{position: 'absolute', left: p.x - 15, top: p.y - 15, width: 30, height: 30, borderRadius: 15, boxSizing: 'border-box', opacity: k, ...GROUPS[owner[i]].style, ...(missing && gap > 0 ? {boxShadow: `0 0 0 ${5 * gap}px ${ACCENT}, 0 0 24px rgba(255,176,0,0.7)`} : {})}} />
        ) : null;
      })}
      {gap > 0 ? (
        <div style={{position: 'absolute', left: W / 2 - 160, top: cy - 120, width: 320, textAlign: 'center', opacity: Math.min(1, gap * 1.5)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, color: ACCENT, lineHeight: 1}}>146</div>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.ink, textTransform: 'uppercase', marginTop: 4}}>perlu 148 · kurang 2</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: cy + 40, width: W - 144, display: 'flex', justifyContent: 'space-between'}}>
        {[...GROUPS, {n: 0, label: 'menentang', style: {background: 'transparent', border: `2px solid ${C.ink}`}}].map((g, i) => {
          const q = ease(t, SEATS_AT.labels + i * 0.25, SEATS_AT.labels + i * 0.25 + 0.35);
          return (
            <div key={g.label} style={{opacity: q, transform: `translateY(${(1 - q) * 14}px)`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}><span style={{display: 'inline-block', width: 20, height: 20, borderRadius: 10, boxSizing: 'border-box', ...g.style}} /><span style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>{g.label}</span></div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, color: i === 3 ? ACCENT : C.ink, lineHeight: 1.1}}>{g.n}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 72, top: cy + 175, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 4.4, 4.8)}}>Pindaan Perlembagaan perlu 2/3 daripada 222 ahli · bukan 2/3 yang hadir</div>
    </AbsoluteFill>
  );
};

// ---------- L06: what was reported after the vote ----------
export const REPORT_AT = [0.5, 2.0, 3.5];
export const Reported: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const cards = [
    {tag: 'Blok kerajaan', head: '8 Ahli Parlimen kerajaan dilaporkan tidak hadir', by: 'Sinar Harian, 3 Mac 2026'},
    {tag: 'Pembangkang', head: 'Syarat Bersatu: PM tidak boleh jadi Menteri Kewangan; Agong boleh beri pengecualian', by: 'Mas Ermieyati Samsudin (Masjid Tanah), 3 Mac 2026'},
    {tag: 'Kerajaan', head: 'Ada pembangkang salah faham, sangka RUU ini panjangkan tempoh Anwar 10 tahun lagi', by: 'Fahmi Fadzil, jurucakap kerajaan, 4 Mac 2026'},
  ];
  return (
    <AbsoluteFill>
      {cards.map((c, i) => {
        const k = ease(t, REPORT_AT[i], REPORT_AT[i] + 0.45);
        return (
          <div key={c.tag} style={{position: 'absolute', left: 72, top: 700 + i * 220, width: W - 144, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', opacity: k, transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{display: 'inline-block', background: i === 0 ? ACCENT : C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 16, padding: '2px 10px', textTransform: 'uppercase'}}>{c.tag}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, lineHeight: 1.2, marginTop: 10}}>{c.head}</div>
            <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 8, textTransform: 'uppercase'}}>{c.by}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L07: every PM against the 10-year line (Wikipedia list of PMs; Anwar as at 11 Okt 2026) ----------
const PMS: {name: string; yrs: number[]; note?: string}[] = [
  {name: 'Tunku Abdul Rahman', yrs: [13.06]},
  {name: 'Abdul Razak', yrs: [5.32]},
  {name: 'Hussein Onn', yrs: [5.5]},
  {name: 'Mahathir Mohamad', yrs: [22.29, 1.8]},
  {name: 'Abdullah Badawi', yrs: [5.42]},
  {name: 'Najib Razak', yrs: [9.1]},
  {name: 'Muhyiddin Yassin', yrs: [1.46]},
  {name: 'Ismail Sabri', yrs: [1.26]},
  {name: 'Anwar Ibrahim', yrs: [3.88], note: 'masih'},
];
export const BAR_AT = PMS.map((_, i) => 0.5 + i * 0.22);
export const LINE_AT = 2.8;
export const Tenures: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const x0 = 372;
  const scale = (W - 72 - x0) / 25; // px per year, axis 0–25
  const line = ease(t, LINE_AT, LINE_AT + 0.5);
  return (
    <AbsoluteFill>
      {line > 0 ? (
        <>
          <div style={{position: 'absolute', left: x0 + 10 * scale, top: 670, width: 4, height: PMS.length * 70 + 20, background: ACCENT, opacity: line, boxShadow: '0 0 18px rgba(255,176,0,0.7)'}} />
          <div style={{position: 'absolute', left: x0 + 10 * scale + 12, top: 640, fontFamily: MONO, fontWeight: 500, fontSize: 18, color: ACCENT, opacity: line}}>HAD 10 TAHUN</div>
        </>
      ) : null}
      {PMS.map((p, i) => {
        const k = smooth(t, BAR_AT[i], BAR_AT[i] + 0.7);
        const total = p.yrs.reduce((a, b) => a + b, 0);
        const over = total > 10;
        let acc = 0;
        return (
          <div key={p.name} style={{position: 'absolute', left: 72, top: 690 + i * 70, width: W - 144, height: 54, opacity: ease(t, BAR_AT[i] - 0.1, BAR_AT[i] + 0.2)}}>
            <div style={{position: 'absolute', left: 0, top: 12, width: x0 - 90, fontFamily: SANS, fontWeight: 700, fontSize: 24, color: over ? ACCENT : C.ink, whiteSpace: 'nowrap'}}>{p.name}</div>
            {p.yrs.map((y, j) => {
              const left = x0 - 72 + acc * scale + (j > 0 ? 6 : 0);
              acc += y;
              return <div key={j} style={{position: 'absolute', left, top: 8, height: 38, width: Math.max(0, y * scale * k - (j > 0 ? 6 : 0)), background: over ? ACCENT : '#E8E6DE', opacity: p.note === 'masih' ? 0.75 : 1}} />;
            })}
            <div style={{position: 'absolute', left: x0 - 72 + total * scale * k + 10, top: 14, fontFamily: MONO, fontSize: 18, color: over ? ACCENT : C.mid, opacity: k, whiteSpace: 'nowrap', background: C.bg, padding: '0 6px'}}>{total.toFixed(1)}{p.note ? ` · ${p.note}` : ''}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 690 + PMS.length * 70 + 20, width: W - 144, fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 3.4, 3.8)}}>Tempoh dalam tahun · Anwar setakat 11 Okt 2026 · sumber: senarai rasmi tarikh lantikan</div>
    </AbsoluteFill>
  );
};

// ---------- L08: it counts backwards too ----------
export const RETRO_AT = [0.5, 1.5, 2.5, 4.2];
export const Retro: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const cards = [
    {name: 'Mahathir Mohamad', used: '24 tahun', left: 'Tidak boleh dilantik semula'},
    {name: 'Najib Razak', used: '9 tahun 1 bulan', left: 'Baki kurang setahun'},
    {name: 'Anwar Ibrahim', used: '3 tahun 10 bulan', left: 'Baki kira-kira 6 tahun'},
  ];
  const quote = ease(t, RETRO_AT[3], RETRO_AT[3] + 0.5);
  return (
    <AbsoluteFill>
      {cards.map((c, i) => {
        const k = ease(t, RETRO_AT[i], RETRO_AT[i] + 0.45);
        return (
          <div key={c.name} style={{position: 'absolute', left: 72, top: 700 + i * 150, width: W - 144, height: 128, ...GLASS, padding: '14px 22px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 24}px)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink}}>{c.name}</div>
              <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase', marginTop: 4}}>Sudah memegang jawatan: {c.used}</div>
            </div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, color: i === 0 ? ACCENT : C.ink, textAlign: 'right', maxWidth: 330, lineHeight: 1.15}}>{c.left}</div>
          </div>
        );
      })}
      {quote > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1180, width: W - 144, opacity: quote, borderLeft: `5px solid ${ACCENT}`, paddingLeft: 20}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: C.ink, lineHeight: 1.1}}>“Bermula dengan saya.”</div>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, marginTop: 8, textTransform: 'uppercase'}}>Anwar Ibrahim, 20 Feb 2026 · kiraan baki oleh Paksi</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L09: what happens now (sitting 5 Okt – 8 Dis 2026) ----------
const EVENTS = [
  {when: '18 Ogos', what: 'Azalina: RUU akan dibentang semula pada sidang Oktober', at: 0.5},
  {when: '3 Sep', what: 'Azalina: sedia untuk bacaan kedua; tarikh terpulang kepada PM sebagai Ketua Dewan', at: 1.4},
  {when: '23 Sep', what: 'Speaker Johari Abdul: belum terima RUU itu', at: 2.3, hot: true},
];
export const NEXT_AT = EVENTS.map((e) => e.at);
export const CAL_AT = 3.6;
export const Next: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const cal = smooth(t, CAL_AT, CAL_AT + 1.2);
  const w = W - 144;
  return (
    <AbsoluteFill>
      {EVENTS.map((e, i) => {
        const k = ease(t, e.at, e.at + 0.4);
        return (
          <div key={e.when} style={{position: 'absolute', left: 72, top: 700 + i * 120, width: w, display: 'flex', gap: 18, opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
            <div style={{flex: 'none', width: 140, fontFamily: SANS, fontWeight: 800, fontSize: 28, color: e.hot ? ACCENT : C.ink, whiteSpace: 'nowrap'}}>{e.when}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: C.ink, lineHeight: 1.22}}>{e.what}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1090, width: w, opacity: ease(t, CAL_AT - 0.3, CAL_AT)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 17, color: C.ink, textTransform: 'uppercase'}}>
          <span>Sidang Dewan Rakyat</span><span style={{color: ACCENT}}>5 Okt – 8 Dis 2026</span>
        </div>
        <div style={{position: 'relative', height: 56, marginTop: 10, display: 'flex', gap: 3}}>
          {Array.from({length: 37}, (_, i) => <div key={i} style={{flex: 1, background: i / 37 < cal ? (i < 5 ? C.mid : '#2a2a28') : 'transparent', border: `1px solid ${C.line}`}} />)}
        </div>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 10, textTransform: 'uppercase'}}>37 hari bersidang · tarikh bacaan kedua belum diumumkan setakat laporan terkini</div>
      </div>
    </AbsoluteFill>
  );
};
