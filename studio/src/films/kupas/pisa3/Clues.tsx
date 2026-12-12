import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop, smooth} from '../../../components/lab/hud';
import {Stamp} from '../../radar/fxBold';
import {NextCard} from '../pisa1/Detail';

// PISA Part 3 "Kenapa markah matematik jatuh?" as an investigation file. Facts: research/kupas_pisa_p3_facts.md.
// The OECD country note gives NO cause for the maths drop, and most of its correlates are about science (2025's main
// subject), so every clue carries an evidence tag and a plain verdict. No week counts, no teacher numbers (not found).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});

export type Tag = 'DATA OECD' | 'DIAKUI KPM' | 'PANDANGAN PAKAR' | 'FAKTA MASA' | 'SUMBER RASMI' | 'LAPORAN MEDIA';
export const TagChip: React.FC<{tag: Tag; k?: number}> = ({tag, k = 1}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 17, fontWeight: 700, letterSpacing: 2, padding: '3px 10px', background: tag === 'DATA OECD' || tag === 'SUMBER RASMI' ? C.ink : tag === 'DIAKUI KPM' ? ACCENT : 'transparent', color: tag === 'PANDANGAN PAKAR' || tag === 'FAKTA MASA' || tag === 'LAPORAN MEDIA' ? C.ink : C.bg, border: `2px solid ${tag === 'DIAKUI KPM' ? ACCENT : C.ink}`, opacity: k}}>{tag}</span>
);
/** Verdict stamp, bottom-right of a clue beat. */
export const Verdict: React.FC<{text: string; t: number; at: number; x?: number; y?: number}> = ({text, t, at, x = 760, y = 1440}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <Stamp text={text} k={ease(t, at, at + 0.25)} size={26} rot={-7} />
  </div>
);

// ---------- L01: the country note, scanned; no cause stated ----------
export const CASE = {doc: 0.2, scan: [0.6, 2.6], stamp: 2.8} as const;
export const CaseFile: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const s = smooth(t, CASE.scan[0], CASE.scan[1]);
  const mx = 180 + 560 * Math.sin(s * Math.PI * 1.5) ** 2;
  const my = 720 + 520 * s;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 90, top: 620, width: 900, height: 800, background: '#ECEAE3', transform: `rotate(-1.2deg) translateY(${(1 - ease(t, CASE.doc, CASE.doc + 0.5)) * 60}px)`, opacity: ease(t, CASE.doc, CASE.doc + 0.5), boxShadow: '0 40px 80px rgba(0,0,0,0.6)', fontFamily: MONO, padding: '30px 36px', boxSizing: 'border-box'}}>
        <div style={{fontSize: 18, letterSpacing: 2, color: '#5E5D58'}}>PISA 2025 RESULTS (VOLUME I): MALAYSIA, OECD, 8 SEP 2026</div>
        {Array.from({length: 16}, (_, i) => (
          <div key={i} style={{height: 12, background: '#C9C6BD', marginTop: 28, width: `${96 - ((i * 7) % 30)}%`}} />
        ))}
      </div>
      {t > CASE.scan[0] && t < CASE.scan[1] + 0.4 ? (
        <div style={{position: 'absolute', left: mx - 90, top: my - 90, width: 180, height: 180, borderRadius: '50%', border: `6px solid ${ACCENT}`, boxShadow: `0 0 30px ${ACCENT}, inset 0 0 40px rgba(255,176,0,0.25)`, background: 'rgba(255,246,218,0.12)'}}>
          <div style={{position: 'absolute', left: 150, top: 150, width: 90, height: 14, background: ACCENT, transform: 'rotate(45deg)', transformOrigin: '0 50%'}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 540, top: 1020}}>
        <Stamp text="PUNCA: TIDAK DINYATAKAN" k={ease(t, CASE.stamp, CASE.stamp + 0.25)} size={36} rot={-8} />
      </div>
    </div>
  );
};

// ---------- L02: the board of clues ----------
const CLUES: {title: string; tag: Tag; icon: string}[] = [
  {title: 'COVID', tag: 'FAKTA MASA', icon: 'M12 4 V12 L18 16 M24 12 A12 12 0 1 1 0 12 A12 12 0 1 1 24 12'},
  {title: 'GURU', tag: 'DIAKUI KPM', icon: 'M4 22 V8 H20 V22 M8 4 H16 M12 8 V22'},
  {title: 'RUMAH', tag: 'DATA OECD', icon: 'M2 12 L12 3 L22 12 M5 10 V22 H19 V10'},
  {title: 'BULI', tag: 'DATA OECD', icon: 'M12 2 L22 20 H2 Z M12 9 V14 M12 17 V18'},
  {title: 'SUKATAN', tag: 'PANDANGAN PAKAR', icon: 'M4 3 H20 V21 H4 Z M8 8 H16 M8 12 H16 M8 16 H13'},
];
export const BOARD = {centre: 0.2, cards: [0.6, 0.9, 1.2, 1.5, 1.8]} as const;
export const Board: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const cx = 540;
  const cy = 1030;
  const pos = CLUES.map((_, i) => {
    const a = -Math.PI / 2 + (i / CLUES.length) * Math.PI * 2;
    return {x: cx + 330 * Math.cos(a), y: cy + 300 * Math.sin(a)};
  });
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {pos.map((p, i) => {
          const k = ease(t, BOARD.cards[i], BOARD.cards[i] + 0.4);
          return <line key={i} x1={cx} y1={cy} x2={cx + (p.x - cx) * k} y2={cy + (p.y - cy) * k} stroke={ACCENT} strokeWidth={3} strokeDasharray="10 8" opacity={0.8} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: cx - 120, top: cy - 70, width: 240, height: 140, background: ACCENT, color: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(t, BOARD.centre, BOARD.centre + 0.4)})`}}>
        <div style={{fontSize: 18, letterSpacing: 2, fontWeight: 700}}>MATEMATIK</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1}}>397</div>
      </div>
      {CLUES.map((c, i) => {
        const k = pop(t, BOARD.cards[i], BOARD.cards[i] + 0.4);
        return (
          <div key={c.title} style={{position: 'absolute', left: pos[i].x - 120, top: pos[i].y - 70, width: 240, padding: '14px 14px', background: 'rgba(14,14,13,0.96)', border: '2px solid rgba(242,241,236,0.35)', transform: `scale(${0.6 + 0.4 * Math.min(1, k)}) rotate(${(i % 2 ? 2 : -2) * Math.min(1, k)}deg)`, opacity: Math.min(1, k * 2), textAlign: 'center'}}>
            <svg width={48} height={48} viewBox="0 0 24 24">
              <path d={c.icon} stroke={ACCENT} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, margin: '4px 0 8px'}}>{c.title}</div>
            <TagChip tag={c.tag} />
          </div>
        );
      })}
    </div>
  );
};

// ---------- L03: closure dates (UNICEF), no week count ----------
const SPANS = [
  {from: 2020 + 77 / 366, to: 2020 + 175 / 366, label: '18 Mac 2020: ditutup', end: '24 Jun: dibuka berperingkat'},
  {from: 2021 + 131 / 365, to: 2021 + 275 / 365, label: '12 Mei 2021: ditutup lagi', end: '3 Okt: dibuka separa'},
];
export const COVID = {axis: 0.2, spans: [0.8, 1.8]} as const;
export const CovidTimeline: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const X0 = 110;
  const X1 = 970;
  const x = (y: number) => X0 + ((y - 2020) / 2) * (X1 - X0);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: X0, width: (X1 - X0) * ease(t, COVID.axis, COVID.axis + 0.6), top: 1000, height: 4, background: C.mid}} />
      {[2020, 2021, 2022].map((y) => (
        <div key={y} style={{position: 'absolute', left: x(y) - 40, width: 80, top: 1020, textAlign: 'center', fontSize: 26, fontWeight: 700, color: C.ink, opacity: ease(t, COVID.axis, COVID.axis + 0.4)}}>{y}</div>
      ))}
      {SPANS.map((s, i) => {
        const k = ease(t, COVID.spans[i], COVID.spans[i] + 0.7);
        const top = i ? 1100 : 760;
        return (
          <React.Fragment key={s.label}>
            <div style={{position: 'absolute', left: x(s.from), top: 940, width: (x(s.to) - x(s.from)) * k, height: 60, background: ACCENT, boxShadow: `0 0 24px rgba(255,176,0,0.5)`}} />
            <div style={{position: 'absolute', left: Math.min(x(s.from), 600), top, width: 440, ...up(k, 14)}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink}}>{s.label}</div>
              <div style={{fontSize: 22, color: C.mid, marginTop: 6}}>{s.end}</div>
            </div>
            <div style={{position: 'absolute', left: x(s.from), top: i ? 1000 : 840, width: 3, height: i ? 100 : 100, background: ACCENT, opacity: k}} />
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 1300, opacity: ease(t, 2.6, 3.0)}}>
        <TagChip tag="FAKTA MASA" />
        <span style={{fontSize: 18, color: C.mid, marginLeft: 14}}>TARIKH: UNICEF. TEMPOH SEBENAR BERBEZA IKUT NEGERI.</span>
      </div>
    </div>
  );
};

// ---------- L04: the cohort's age ----------
const STEPS = [
  {y: '2009 hingga 2010', a: 'Lahir', s: 0.5},
  {y: '2020', a: 'Umur 10 hingga 11, Tahun 4 hingga 6', s: 0.36, hot: true},
  {y: '2025', a: 'Umur 15, duduki PISA', s: 0.72},
];
export const COHORT = {steps: [0.3, 1.0, 1.7]} as const;
export const Cohort: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 640, width: 936, fontFamily: MONO}}>
      {STEPS.map((st, i) => {
        const k = ease(t, COHORT.steps[i], COHORT.steps[i] + 0.45);
        const hs = 120 + 220 * (i === 0 ? 0.25 : i === 1 ? 0.6 : 1);
        return (
          <div key={st.y} style={{display: 'flex', alignItems: 'flex-end', gap: 30, marginTop: i ? 26 : 0, ...up(k, 20)}}>
            <svg width={110} height={hs} viewBox="0 0 36 56" preserveAspectRatio="xMidYMax meet" style={{height: hs * 0.6}}>
              <circle cx={18} cy={10} r={9} fill={st.hot ? ACCENT : C.ink} />
              <path d="M4 56 V30 Q4 20 18 20 Q32 20 32 30 V56 Z" fill={st.hot ? ACCENT : C.ink} />
            </svg>
            <div style={{paddingBottom: 8}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: st.hot ? ACCENT : C.ink, lineHeight: 1}}>{st.y}</div>
              <div style={{fontSize: 26, color: C.ink, marginTop: 8}}>{st.a}</div>
            </div>
          </div>
        );
      })}
      <div style={{fontSize: 17, color: C.mid, marginTop: 30, letterSpacing: 1, opacity: ease(t, 2.3, 2.6)}}>KIRAAN PAKSI DARIPADA PERATURAN UMUR OECD (15 TAHUN 3 BULAN HINGGA 16 TAHUN 2 BULAN)</div>
    </div>
  );
};

// ---------- L05: after reopening, still falling ----------
export const AFTER = {line: [0.3, 1.6], stamp: 3.0} as const;
export const AfterReopen: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const pts = [
    {y: 2018, v: 440},
    {y: 2022, v: 409},
    {y: 2025, v: 397},
  ];
  const X = (y: number) => 140 + ((y - 2018) / 7) * 800;
  const Y = (v: number) => 1300 - ((v - 380) / 70) * 500;
  const d = ease(t, AFTER.line[0], AFTER.line[1]);
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.y)} ${Y(p.v)}`).join(' ');
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: X(2020.2), width: X(2021.8) - X(2020.2), top: 720, height: 620, background: 'rgba(255,176,0,0.12)', borderLeft: `2px dashed ${ACCENT}`, borderRight: `2px dashed ${ACCENT}`, opacity: ease(t, 0.1, 0.4)}}>
        <div style={{fontSize: 20, color: ACCENT, textAlign: 'center', marginTop: 10, letterSpacing: 2}}>SEKOLAH TUTUP</div>
      </div>
      <div style={{position: 'absolute', left: X(2022), width: X(2025) - X(2022), top: 720, height: 30, fontSize: 20, color: C.ink, textAlign: 'center', letterSpacing: 2, opacity: ease(t, 1.0, 1.4)}}>SEKOLAH SUDAH DIBUKA</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={path} stroke={C.ink} strokeWidth={6} fill="none" strokeDasharray="2000" strokeDashoffset={2000 * (1 - d)} />
        {pts.map((p, i) => (
          <circle key={p.y} cx={X(p.y)} cy={Y(p.v)} r={i === 2 ? 16 : 11} fill={i === 2 ? ACCENT : C.ink} opacity={ease(t, AFTER.line[0] + i * 0.6, AFTER.line[0] + i * 0.6 + 0.2)} />
        ))}
      </svg>
      {pts.map((p, i) => (
        <div key={p.y} style={{position: 'absolute', left: X(p.y) - 60, width: 120, top: Y(p.v) - 70, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 44, color: i === 2 ? ACCENT : C.ink, opacity: ease(t, AFTER.line[0] + i * 0.6, AFTER.line[0] + i * 0.6 + 0.3)}}>{p.v}</div>
      ))}
      {pts.map((p) => (
        <div key={`y${p.y}`} style={{position: 'absolute', left: X(p.y) - 50, width: 100, top: 1330, textAlign: 'center', fontSize: 22, color: C.ink}}>{p.y}</div>
      ))}
      <Verdict text="PETUNJUK, BUKAN BUKTI" t={t} at={AFTER.stamp} x={560} y={1420} />
    </div>
  );
};

// ---------- generic: Malaysia vs OECD bars ----------
export type Row = {label: string; my: number; ref: number; refLabel?: string; myLabel?: string};
export const BARS = {rows: 0.3, step: 0.5} as const;
export const VsBars: React.FC<{t: number; title: string; rows: Row[]; tag: Tag; note?: string; top?: number}> = ({t, title, rows, tag, note, top = 680}) => (
  <div style={{position: 'absolute', left: 72, top, width: 936, fontFamily: MONO}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, ...up(ease(t, 0.1, 0.4), 10)}}>
      <TagChip tag={tag} />
      <span style={{fontSize: 19, letterSpacing: 2, color: C.mid}}>{title}</span>
    </div>
    {rows.map((r, i) => {
      const k = ease(t, BARS.rows + i * BARS.step, BARS.rows + i * BARS.step + 0.8);
      return (
        <div key={r.label} style={{marginTop: 34, opacity: Math.min(1, k * 3)}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, marginBottom: 12}}>{r.label}</div>
          {[
            {n: r.myLabel ?? 'MALAYSIA', v: r.my, hot: true},
            {n: r.refLabel ?? 'PURATA OECD', v: r.ref, hot: false},
          ].map((b) => (
            <div key={b.n} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 8}}>
              <div style={{width: 200, fontSize: 20, color: b.hot ? ACCENT : C.mid, letterSpacing: 1}}>{b.n}</div>
              <div style={{width: 560 * (b.v / 100) * k, height: 44, background: b.hot ? ACCENT : C.ink, opacity: b.hot ? 1 : 0.8}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: b.hot ? ACCENT : C.ink}}>{Math.round(b.v * k)}%</div>
            </div>
          ))}
        </div>
      );
    })}
    {note ? <div style={{fontSize: 18, color: C.mid, marginTop: 30, letterSpacing: 1, lineHeight: 1.4, opacity: ease(t, 1.6, 2.0)}}>{note}</div> : null}
  </div>
);

export const Shortage: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <>
      <VsBars t={t} tag="DATA OECD" title="PENGETUA: KURANG GURU GANGGU PENGAJARAN" rows={[{label: 'Pelajar di sekolah yang lapor masalah ini', my: 18, ref: 39}]} note="TAK BERUBAH BERBANDING 2022. SUMBER: NOTA NEGARA MALAYSIA, OECD 2026." />
      <Verdict text="BUKAN ISU UTAMA" t={t} at={2.4} x={700} y={1240} />
    </>
  );
};
export const Family: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <VsBars
      t={t}
      tag="DATA OECD"
      title="SOKONGAN KELUARGA, SEKURANG-KURANGNYA SEMINGGU SEKALI"
      rows={[
        {label: 'Bincang masalah di sekolah dengan ibu bapa', my: 34, ref: 46, myLabel: '2025', refLabel: '2022'},
        {label: 'Ibu bapa tanya apa buat di sekolah', my: 51, ref: 57, myLabel: '2025', refLabel: '2022'},
      ]}
      note="OECD: SOKONGAN KELUARGA MENURUN DI HAMPIR SEMUA NEGARA PESERTA, BUKAN MALAYSIA SAHAJA."
    />
  );
};
export const Bully: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return <VsBars t={t} tag="DATA OECD" title="DIBULI BEBERAPA KALI SEBULAN ATAU LEBIH" rows={[{label: 'Pelajar yang dibuli', my: 27, ref: 20}]} note="BULI SIBER: 5% PELAJAR KITA (OECD 3%). MEREKA SKOR 40 MATA LEBIH RENDAH DALAM SAINS." />;
};
export const Mindset: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return <VsBars t={t} tag="DATA OECD" title="GROWTH MINDSET: PERCAYA KEBOLEHAN BOLEH DILATIH" rows={[{label: 'Pelajar yang percaya', my: 37, ref: 69}]} note="DATA OECD MENGAITKANNYA DENGAN SKOR SAINS, BUKAN PUNCA KEJATUHAN MATEMATIK." />;
};
export const Phones: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <>
      <VsBars
        t={t}
        tag="DATA OECD"
        title="GAJET DAN TELEFON"
        rows={[
          {label: 'Rakan selalu terganggu gajet dalam kelas sains', my: 15, ref: 28},
          {label: 'Pelajar di sekolah yang larang telefon', my: 84, ref: 49},
        ]}
      />
      <Verdict text="DATA TAK SOKONG" t={t} at={2.4} x={720} y={1330} />
    </>
  );
};
export const Positive: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <VsBars
      t={t}
      tag="DATA OECD"
      title="BERITA BAIK DALAM DATA YANG SAMA"
      rows={[
        {label: 'Ingin tahu dan suka belajar perkara baru', my: 80, ref: 73},
        {label: 'Sanggup usaha lebih bila tugasan susah', my: 79, ref: 60},
      ]}
    />
  );
};

// ---------- L07: option mismatch (KPM) ----------
export const MISMATCH = {card: 0.3, arrow: 1.0, kpm: 1.8, expert: 2.6} as const;
export const Mismatch: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const a = ease(t, MISMATCH.arrow, MISMATCH.arrow + 0.6);
  return (
    <div style={{position: 'absolute', left: 72, top: 640, width: 936, fontFamily: MONO}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, ...up(ease(t, MISMATCH.card, MISMATCH.card + 0.4), 20)}}>
        <div style={{width: 380, padding: '18px 20px', background: '#ECEAE3', color: '#0D0D0C'}}>
          <div style={{fontSize: 16, letterSpacing: 2, color: '#5E5D58'}}>GURU, OPSYEN</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40}}>MATEMATIK</div>
        </div>
        <svg width={120} height={60} viewBox="0 0 120 60">
          <path d={`M0 30 H${100 * a}`} stroke={ACCENT} strokeWidth={6} />
          {a > 0.9 ? <path d="M88 16 L108 30 L88 44" stroke={ACCENT} strokeWidth={6} fill="none" /> : null}
        </svg>
        <div style={{width: 380, padding: '18px 20px', border: `3px dashed ${ACCENT}`, opacity: a}}>
          <div style={{fontSize: 16, letterSpacing: 2, color: C.mid}}>DITUGASKAN</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: ACCENT}}>SUBJEK LAIN</div>
        </div>
      </div>
      <div style={{marginTop: 34, padding: '20px 24px', background: 'rgba(14,14,13,0.95)', border: `2px solid ${ACCENT}`, ...up(ease(t, MISMATCH.kpm, MISMATCH.kpm + 0.4), 16)}}>
        <TagChip tag="DIAKUI KPM" />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.25, color: C.ink, marginTop: 12}}>KPM sedang semak data ketidakpadanan opsyen, termasuk guru Matematik yang mengajar subjek lain. Langkah baru: padankan guru ikut opsyen.</div>
        <div style={{fontSize: 17, color: C.mid, marginTop: 10, letterSpacing: 1}}>TIMBALAN KPPM, BERNAMA TV (9 SEP); TIMBALAN MENTERI, BERNAMA (13 OKT 2026)</div>
      </div>
      <div style={{marginTop: 22, padding: '16px 24px', border: '2px solid rgba(242,241,236,0.3)', ...up(ease(t, MISMATCH.expert, MISMATCH.expert + 0.4), 16)}}>
        <TagChip tag="PANDANGAN PAKAR" />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.25, color: C.ink, marginTop: 10}}>“It is important that teachers who teach mathematics graduate with a mathematics degree.”</div>
        <div style={{fontSize: 17, color: C.mid, marginTop: 8, letterSpacing: 1}}>PROF DATUK DR NORAINI IDRIS, PERSATUAN STEM KEBANGSAAN (THE STAR, 13 SEP 2026)</div>
      </div>
    </div>
  );
};

// ---------- L12: experts ----------
const EXPERTS = [
  {who: 'Prof Datuk Dr Ahmad Ibrahim, UCSI', said: '“Too much is taught, and too little is learnt.”', src: 'THE STAR, 13 SEP 2026'},
  {who: 'Fouzi Singon, Setiausaha Agung NUTP', said: 'Jangan terus tambah tugas pentadbiran kepada guru.', src: 'THE STAR, 13 SEP 2026 (DITERJEMAH)'},
  {who: 'Andreas Schleicher, OECD', said: 'Terlalu banyak fokus salurkan isi, terlalu sedikit pemikiran matematik.', src: 'BERNAMA, 8 SEP 2026 (UCAPAN TIDAK LANGSUNG)'},
];
export const EXPERT = {cards: [0.3, 1.1, 1.9]} as const;
export const Experts: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 620, width: 936, fontFamily: MONO}}>
      <TagChip tag="PANDANGAN PAKAR" k={ease(t, 0.1, 0.4)} />
      {EXPERTS.map((e, i) => (
        <div key={e.who} style={{marginTop: 22, padding: '20px 24px', background: 'rgba(14,14,13,0.95)', borderLeft: `6px solid ${ACCENT}`, ...up(ease(t, EXPERT.cards[i], EXPERT.cards[i] + 0.45), 18)}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.25, color: C.ink}}>{e.said}</div>
          <div style={{fontSize: 19, color: ACCENT, marginTop: 10}}>{e.who}</div>
          <div style={{fontSize: 16, color: C.mid, marginTop: 4, letterSpacing: 1}}>{e.src}</div>
        </div>
      ))}
    </div>
  );
};

// ---------- L14: KPM's last word ----------
export const LAST = {quote: 0.3, chips: [1.4, 1.8, 2.2]} as const;
export const KpmLast: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const chips = ['Rancangan Transformasi Pendidikan Matematik 2026', 'Kesan jurang seawal Tahun Satu', 'Padankan guru ikut opsyen'];
  return (
    <div style={{position: 'absolute', left: 72, top: 620, width: 936, fontFamily: MONO}}>
      <div style={{padding: '26px 30px', background: 'rgba(14,14,13,0.95)', border: `2px solid ${ACCENT}`, ...up(ease(t, LAST.quote, LAST.quote + 0.5), 24)}}>
        <TagChip tag="DIAKUI KPM" />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.25, color: C.ink, marginTop: 14}}>“Kita tidak menafikan bahawa masih terdapat kelemahan yang perlu ditangani.”</div>
        <div style={{fontSize: 18, color: C.mid, marginTop: 12, letterSpacing: 1}}>WONG KAH WOH, TIMBALAN MENTERI PENDIDIKAN, 13 OKT 2026 (BERNAMA)</div>
      </div>
      {chips.map((c, i) => (
        <div key={c} style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 16, ...up(pop(t, LAST.chips[i], LAST.chips[i] + 0.35), 14)}}>
          <div style={{width: 18, height: 18, background: ACCENT}} />
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink}}>{c}</div>
        </div>
      ))}
    </div>
  );
};

export const Next3: React.FC<{id: string}> = ({id}) => <NextCard id={id} part={3} />;
