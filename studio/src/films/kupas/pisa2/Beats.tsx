import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop} from '../../../components/lab/hud';
import {Stamp} from '../../radar/fxBold';
import {NextCard} from '../pisa1/Detail';
import {BLUE, Ladder, Pattern, QuizCard} from './Quiz';

// Part 2 beats. Facts: research/kupas_pisa_p2_facts.md (claim table rows 1 to 15).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});

export const LADDER_IN = {base: 1.2} as const;
export const LadderBuild: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return <Ladder t={t} marks={[]} base={ease(t, LADDER_IN.base, LADDER_IN.base + 0.5)} />;
};
export const LadderBase: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return <Ladder t={t} marks={[]} build={false} base={ease(t, 0.3, 1.0)} />;
};
export const LADDER_MY = {my: 0.3, oecd: 0.8, sg: 1.2} as const;
export const LadderMy: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <Ladder
      t={t}
      build={false}
      base={1}
      marks={[
        {v: 397, label: 'MALAYSIA', at: LADDER_MY.my, hot: true},
        {v: 463, label: 'PURATA OECD', at: LADDER_MY.oecd},
        {v: 563, label: 'SINGAPURA', at: LADDER_MY.sg},
      ]}
    />
  );
};
export const LadderQ1: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return <Ladder t={t} build={false} base={1} marks={[{v: 397, label: 'MALAYSIA', at: -1}, {v: 448, label: 'SOALAN 1', at: 0.4, hot: true}]} />;
};
export const LadderQ2: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <>
      <Ladder t={t} build={false} base={1} marks={[{v: 397, label: 'MALAYSIA', at: -1}, {v: 448, label: 'SOALAN 1', at: 0.1}, {v: 620, label: 'SOALAN 2', at: 0.3, hot: true}]} />
      <div style={{position: 'absolute', left: 250, top: 600, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: ACCENT, padding: '4px 12px', ...up(ease(t, 0.8, 1.1), 12)}}>TAHAP 5 KE ATAS: MALAYSIA 0.6%, SINGAPURA 37%</div>
    </>
  );
};

// ---------- L03: OECD's own Level 2 examples (country note) ----------
export const L2EX = {a: 0.2, b: 0.7} as const;
export const Level2Examples: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const route = ease(t, L2EX.a + 0.2, L2EX.a + 1.0);
  const cards = [
    {
      k: ease(t, L2EX.a, L2EX.a + 0.4),
      title: 'Banding jumlah jarak dua laluan',
      art: (
        <svg width={360} height={220} viewBox="0 0 360 220">
          <circle cx={40} cy={180} r={14} fill={C.ink} />
          <circle cx={320} cy={40} r={14} fill={ACCENT} />
          <path d="M40 180 L120 60 L320 40" stroke={C.ink} strokeWidth={6} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - route)} />
          <path d="M40 180 L250 170 L320 40" stroke={ACCENT} strokeWidth={6} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - route)} />
          <text x={92} y={112} fontFamily={MONO} fontSize={22} fill={C.ink}>A</text>
          <text x={230} y={204} fontFamily={MONO} fontSize={22} fill={ACCENT}>B</text>
        </svg>
      ),
    },
    {
      k: ease(t, L2EX.b, L2EX.b + 0.4),
      title: 'Tukar harga ke mata wang lain',
      art: (
        <svg width={360} height={220} viewBox="0 0 360 220">
          <rect x={20} y={60} width={130} height={100} rx={10} fill="none" stroke={C.ink} strokeWidth={5} />
          <text x={85} y={124} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill={C.ink}>RM</text>
          <rect x={210} y={60} width={130} height={100} rx={10} fill="none" stroke={ACCENT} strokeWidth={5} />
          <text x={275} y={124} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill={ACCENT}>$</text>
          <path d="M160 100 H200 M188 88 L200 100 L188 112" stroke={C.ink} strokeWidth={5} fill="none" opacity={ease(t, L2EX.b + 0.3, L2EX.b + 0.6)} />
        </svg>
      ),
    },
  ];
  return (
    <div style={{position: 'absolute', left: 72, top: 620, width: 936, fontFamily: MONO}}>
      {cards.map((c) => (
        <div key={c.title} style={{display: 'flex', alignItems: 'center', gap: 28, marginBottom: 30, padding: '20px 24px', background: 'rgba(14,14,13,0.95)', border: '2px solid rgba(242,241,236,0.3)', ...up(c.k, 30)}}>
          {c.art}
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.15, color: C.ink}}>{c.title}</div>
        </div>
      ))}
      <div style={{fontSize: 18, color: C.mid, letterSpacing: 1, opacity: ease(t, 1.3, 1.6)}}>CONTOH DARIPADA NOTA NEGARA MALAYSIA, OECD 2026. LUKISAN ILUSTRASI.</div>
    </div>
  );
};

// ---------- the item ----------
const TITLE = 'TRIANGULAR PATTERN, PISA 2022 (OECD)';
const STIM = 'Alex drew the following pattern of red and blue triangles. The first four rows of the pattern are shown below.';
const Q2 = 'If Alex were to extend the pattern to a fifth row, what would be the percentage of blue triangles in all five rows of the pattern?';
const Q3 = 'Alex is going to add more rows to his pattern. He claims that the percentage of blue triangles in the pattern will always be less than 50%. Is Alex correct? Explain your answer.';

export const ItemIntro: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 560, width: 936, fontFamily: MONO, ...up(ease(t, 0.1, 0.4), 12)}}>
        <div style={{fontSize: 19, letterSpacing: 2, color: ACCENT}}>{TITLE}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.3, color: C.ink, marginTop: 8}}>{STIM}</div>
      </div>
      <Pattern rows={4} t={t} build={[0.3, 1.3]} cx={540} top={780} side={150} />
      <div style={{position: 'absolute', left: 72, top: 1340, fontFamily: MONO, fontSize: 17, color: C.mid, letterSpacing: 1, opacity: ease(t, 1.3, 1.6)}}>CORAK DILUKIS SEMULA OLEH PAKSI DARIPADA SOALAN ASAL OECD</div>
    </>
  );
};

export const QUIZ1 = {count: [0.8, 5.8]} as const;
export const Quiz1: React.FC<{id: string}> = ({id}) => {
  const {t, frame} = useT(id);
  return (
    <>
      <Pattern rows={4} t={t} cx={540} top={560} side={100} />
      <QuizCard t={t} frame={frame} title={`${TITLE}, SOALAN 1`} question={Q2} options={['40.0%', '50.0%', '60.0%', '66.7%']} hint="Tambah baris ke-5 dulu, kemudian kira. 5 saat!" count={[QUIZ1.count[0], QUIZ1.count[1]]} />
    </>
  );
};

export const REVEAL1 = {row: 0.2, count: [0.5, 1.6], frac: 1.7, badge: 2.3} as const;
export const Reveal1: React.FC<{id: string}> = ({id}) => {
  const {t, frame} = useT(id);
  const n = Math.floor(10 * ease(t, REVEAL1.count[0], REVEAL1.count[1]) + 0.0001);
  const f = pop(t, REVEAL1.frac, REVEAL1.frac + 0.4);
  return (
    <>
      <Pattern rows={5} t={t} build={[0, 0.001]} cx={400} top={560} side={84} countBlue={n} ghostRow={4} />
      <div style={{position: 'absolute', left: 660, top: 640, fontFamily: MONO, opacity: Math.min(1, f * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, f)})`, transformOrigin: '0 50%'}}>
        <div style={{fontSize: 22, color: C.mid, letterSpacing: 1}}>BIRU ÷ SEMUA</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink, lineHeight: 1.1}}>
          <span style={{color: BLUE}}>10</span> ÷ 25
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, color: ACCENT, lineHeight: 1}}>40%</div>
      </div>
      <div style={{position: 'absolute', left: 660, top: 880, fontFamily: MONO, ...up(ease(t, REVEAL1.badge, REVEAL1.badge + 0.3), 14)}}>
        <div style={{display: 'inline-block', background: C.ink, color: C.bg, fontWeight: 800, fontSize: 24, padding: '4px 12px'}}>TAHAP 2, 448 MATA</div>
        <div style={{fontSize: 21, color: ACCENT, marginTop: 8, lineHeight: 1.3, fontWeight: 700}}>CUMA 35% PELAJAR KITA
          <br />
          CAPAI TAHAP INI
        </div>
      </div>
      <QuizCard t={t + 20} frame={frame} title={`${TITLE}, SOALAN 1`} question={Q2} options={['40.0%', '50.0%', '60.0%', '66.7%']} hint="Baris ke-5 ada 5 merah dan 4 biru." count={[-9, -8]} reveal={ease(t, 0.3, 0.7)} answer={0} />
    </>
  );
};

export const QUIZ2 = {count: [2.0, 7.0]} as const;
export const Quiz2: React.FC<{id: string}> = ({id}) => {
  const {t, frame} = useT(id);
  return (
    <>
      <Pattern rows={4} t={t} cx={540} top={540} side={100} />
      <QuizCard t={t} frame={frame} title={`${TITLE}, SOALAN 2`} question={Q3} options={['Yes', 'No']} hint="Fikir baris demi baris. 5 saat!" count={[QUIZ2.count[0], QUIZ2.count[1]]} />
    </>
  );
};

export const REVEAL2 = {tags: 0.2, series: 1.4, stamp: 2.3} as const;
export const Reveal2: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const rows: [string, string][] = [
    ['4 baris', '37.5%'],
    ['5 baris', '40%'],
    ['10 baris', '45%'],
  ];
  return (
    <>
      <Pattern rows={5} t={t} cx={330} top={600} side={104} rowTags={5} />
      <div style={{position: 'absolute', left: 72, top: 1150, width: 936, display: 'flex', gap: 18, fontFamily: MONO}}>
        {rows.map(([a, b], i) => (
          <div key={a} style={{flex: 1, padding: '16px 18px', border: '2px solid rgba(242,241,236,0.3)', background: 'rgba(14,14,13,0.95)', ...up(ease(t, REVEAL2.series + i * 0.15, REVEAL2.series + i * 0.15 + 0.3), 16)}}>
            <div style={{fontSize: 20, color: C.mid}}>{a}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: BLUE}}>{b}</div>
            <div style={{fontSize: 16, color: C.mid}}>biru</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 72, top: 1340, fontFamily: MONO, fontSize: 17, color: C.mid, letterSpacing: 1, opacity: ease(t, REVEAL2.series + 0.5, REVEAL2.series + 0.8)}}>KIRAAN PAKSI: MAKIN DEKAT 50%, TAPI TAK PERNAH SAMPAI</div>
      <div style={{position: 'absolute', left: 800, top: 1075}}>
        <Stamp text="SENTIASA BAWAH 50%" k={ease(t, REVEAL2.stamp, REVEAL2.stamp + 0.25)} size={26} rot={-8} />
      </div>
    </>
  );
};

// ---------- L13: KPM's own reading of the PISA results (Bernama, 13 Okt 2026, reported speech) ----------
export const KPM = {card: 0.2, chips: [0.6, 0.85, 1.1]} as const;
export const KpmRead: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const chips = ['Faham konsep', 'Menaakul', 'Guna ilmu dalam situasi baharu'];
  return (
    <div style={{position: 'absolute', left: 72, top: 620, width: 936, fontFamily: MONO}}>
      <div style={{padding: '26px 30px', background: 'rgba(14,14,13,0.95)', border: `2px solid ${ACCENT}`, ...up(ease(t, KPM.card, KPM.card + 0.5), 30)}}>
        <div style={{fontSize: 19, letterSpacing: 2, color: ACCENT}}>TIMBALAN MENTERI PENDIDIKAN, DEWAN RAKYAT, 13 OKT 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.28, color: C.ink, marginTop: 14}}>Analisis PISA menunjukkan cabaran utama murid dalam Matematik juga melibatkan keupayaan:</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20}}>
          {chips.map((c, i) => (
            <div key={c} style={{alignSelf: 'flex-start', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 36, padding: '6px 16px', ...up(pop(t, KPM.chips[i], KPM.chips[i] + 0.35), 14)}}>
              {c}
            </div>
          ))}
        </div>
        <div style={{fontSize: 17, color: C.mid, marginTop: 20, letterSpacing: 1}}>WONG KAH WOH, DILAPOR BERNAMA (UCAPAN TIDAK LANGSUNG)</div>
      </div>
    </div>
  );
};

export const Next2: React.FC<{id: string}> = ({id}) => <NextCard id={id} part={2} />;
