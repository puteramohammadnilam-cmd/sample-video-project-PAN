import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop} from '../../../components/lab/hud';
import {NextCard} from '../pisa1/Detail';
import {TagChip, Tag} from '../pisa3/Clues';
import {CountryStop, Stop} from './Tour';

// PISA Part 4 "Negara lain buat apa?". Facts: research/kupas_pisa_p4_facts.md (claim table rows 1 to 29).
// Nothing here claims a policy CAUSED a score: cards read "apa mereka buat", and each carries an evidence tag.
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});

// ---------- L01: the OECD Secretary-General's formula (press release, 8 Sep 2026, CC BY 4.0) ----------
const FOUR = ['Fokus pada lebih sedikit topik, lebih mendalam', 'Labur pada guru', 'Libatkan ibu bapa', 'Bantu pelajar dan sekolah yang paling perlu'];
export const FORMULA = {quote: 0.2, chips: [0.8, 1.05, 1.3, 1.55]} as const;
export const Formula: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 600, width: 936, fontFamily: MONO}}>
      <div style={{padding: '22px 26px', background: '#ECEAE3', color: '#0D0D0C', ...up(ease(t, FORMULA.quote, FORMULA.quote + 0.4), 30)}}>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#5E5D58'}}>MATHIAS CORMANN, SETIAUSAHA AGUNG OECD, 8 SEP 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.28, marginTop: 10}}>“The most successful education systems focus on fewer areas in greater depth, invest in teachers, engage parents and provide targeted support for the students and schools that need it the most.”</div>
      </div>
      {FOUR.map((f, i) => (
        <div key={f} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, ...up(pop(t, FORMULA.chips[i], FORMULA.chips[i] + 0.3), 14)}}>
          <div style={{width: 54, height: 54, background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink, lineHeight: 1.15}}>{f}</div>
        </div>
      ))}
    </div>
  );
};

// ---------- L02 to L05: the tour ----------
const KL = {lat: 3.14, lon: 101.69, alt: 2600};
export const STOPS: Record<string, Stop> = {
  th: {name: 'THAILAND', flag: 'flag_thailand_pd.svg', lat: 13.75, lon: 100.5, alt: 2400, score: '407', scoreNote: 'NAIK 13', did: ['Jawatankuasa PISA kebangsaan, ditubuh Okt 2023', 'Pasukan petugas PISA bersama institut sains (IPST)', 'Rancangan seterusnya: kembalikan masa guru untuk mengajar'], src: 'Khaosod English, 9 Dis 2023; Thairath, 8 Sep 2026', tag: 'LAPORAN MEDIA'},
  vn: {name: 'VIETNAM', flag: 'flag_vietnam_pd.svg', lat: 21.03, lon: 105.85, alt: 2400, score: '443*', scoreNote: 'UJIAN KOMPUTER PERTAMA', did: ['Pelajar paling miskin skor 425 dalam sains, antara tertinggi bagi latar sama', 'Kajian Bank Dunia: disiplin dan harapan ibu bapa yang tinggi mungkin membantu'], src: 'OECD, nota negara Vietnam, 8 Sep 2026; Bank Dunia, 2016', tag: 'DATA OECD'},
  sg: {name: 'SINGAPURA', flag: 'flag_singapore_pd.svg', lat: 1.29, lon: 103.85, alt: 1600, score: '563', scoreNote: 'NO. 2 DUNIA', did: ['Kerangka matematik berpaksikan penyelesaian masalah, sejak 1990', 'Kaedah konkrit, gambar, abstrak (model bar)', 'Hapus peperiksaan pertengahan tahun menjelang 2023'], src: 'MOE Singapura; laman sekolah MOE', tag: 'SUMBER RASMI'},
  tr: {name: 'TÜRKIYE', flag: 'flag_turkiye_pd.svg', lat: 39.93, lon: 32.86, alt: 4200, score: '462', scoreNote: 'NAIK 9', did: ['Kenaikan terbesar dalam kalangan negara OECD', 'Kini hampir setaraf purata OECD (463)'], src: 'Hurriyet Daily News; Kementerian Pendidikan Türkiye, 8 Sep 2026', tag: 'LAPORAN MEDIA'},
};
export const Thailand: React.FC<{id: string}> = ({id}) => <CountryStop id={id} from={KL} stop={STOPS.th} />;
export const Vietnam: React.FC<{id: string}> = ({id}) => <CountryStop id={id} from={STOPS.th} stop={STOPS.vn} />;
export const Singapore: React.FC<{id: string}> = ({id}) => <CountryStop id={id} from={STOPS.vn} stop={STOPS.sg} />;
export const Turkiye: React.FC<{id: string}> = ({id}) => <CountryStop id={id} from={STOPS.sg} stop={STOPS.tr} />;

// ---------- L06: Malaysia's 2030 target (13th Malaysia Plan) ----------
export const TARGET = {bar: 0.3, goal: 0.9, gap: 1.6} as const;
export const Target: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const scale = (v: number) => (v / 600) * 860;
  const now = ease(t, TARGET.bar, TARGET.bar + 0.6);
  const goal = ease(t, TARGET.goal, TARGET.goal + 0.5);
  return (
    <div style={{position: 'absolute', left: 72, top: 680, width: 936, fontFamily: MONO}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <TagChip tag="SUMBER RASMI" />
        <span style={{fontSize: 18, color: C.mid, letterSpacing: 1}}>RANCANGAN MALAYSIA KE-13, 2026 HINGGA 2030</span>
      </div>
      <div style={{marginTop: 40, fontSize: 22, color: C.ink, letterSpacing: 2}}>MALAYSIA SEKARANG</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 10}}>
        <div style={{width: scale(397) * now, height: 70, background: ACCENT}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: ACCENT}}>397</div>
      </div>
      <div style={{marginTop: 34, fontSize: 22, color: C.ink, letterSpacing: 2, opacity: goal}}>SASARAN 2030: PURATA ANTARABANGSA PISA</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 10, opacity: goal}}>
        <div style={{width: scale(463) * goal, height: 70, border: `4px dashed ${C.ink}`, boxSizing: 'border-box'}} />
        <div style={{fontSize: 22, color: C.mid, lineHeight: 1.3}}>purata OECD
          <br />
          kini 463
        </div>
      </div>
      <div style={{marginTop: 34, display: 'inline-block', background: C.ink, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '6px 16px', ...up(pop(t, TARGET.gap, TARGET.gap + 0.35), 12)}}>Jurang dengan purata OECD: 66 mata</div>
      <div style={{fontSize: 17, color: C.mid, marginTop: 14, letterSpacing: 1, opacity: ease(t, TARGET.gap + 0.3, TARGET.gap + 0.6)}}>SASARAN PPPM SEBELUM INI: SEPERTIGA TERATAS. JURANG: KIRAAN PAKSI.</div>
    </div>
  );
};

// ---------- L07: the new curriculum (KP2027) ----------
export const CURR = {rows: [0.3, 0.8, 1.4]} as const;
export const Curriculum: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const rows: [string, string, boolean][] = [
    ['2027', 'Tahun 1 dan Tingkatan 1 mula kurikulum baharu', true],
    ['2028', 'Tahun 2 dan Tingkatan 2', false],
    ['2025', 'Kohort PISA 2025 tidak melalui kurikulum ini', false],
  ];
  return (
    <div style={{position: 'absolute', left: 72, top: 660, width: 936, fontFamily: MONO}}>
      <TagChip tag="SUMBER RASMI" k={ease(t, 0.1, 0.4)} />
      {rows.map(([y, d, hot], i) => (
        <div key={y + d} style={{display: 'flex', gap: 26, alignItems: 'center', marginTop: 26, padding: '18px 22px', background: 'rgba(14,14,13,0.95)', border: `2px solid ${hot ? ACCENT : 'rgba(242,241,236,0.3)'}`, ...up(ease(t, CURR.rows[i], CURR.rows[i] + 0.35), 16)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: hot ? ACCENT : i === 2 ? C.mid : C.ink, width: 180}}>{y}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: i === 2 ? C.mid : C.ink}}>{d}</div>
        </div>
      ))}
      <div style={{fontSize: 17, color: C.mid, marginTop: 22, letterSpacing: 1, opacity: ease(t, 1.8, 2.1)}}>SUMBER: TIMBALAN MENTERI PENDIDIKAN VIA RTM, 11 FEB 2026. BARIS 3: KIRAAN PAKSI.</div>
    </div>
  );
};

// ---------- L08: the maths plan ----------
const PLAN: [string, Tag][] = [
  ['Fokus konsep, penaakulan dan penyelesaian masalah', 'SUMBER RASMI'],
  ['Kesan jurang seawal Tahun Satu, padankan guru ikut opsyen', 'SUMBER RASMI'],
  ['Latih semula guru, panel pakar', 'LAPORAN MEDIA'],
];
export const MPLAN = {head: 0.2, rows: [0.6, 1.0, 1.4]} as const;
export const MathsPlan: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 640, width: 936, fontFamily: MONO}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, lineHeight: 1.15, ...up(ease(t, MPLAN.head, MPLAN.head + 0.35), 14)}}>Rancangan Transformasi Pendidikan Matematik</div>
      {PLAN.map(([p, tag], i) => (
        <div key={p} style={{marginTop: 22, padding: '18px 22px', borderLeft: `6px solid ${ACCENT}`, background: 'rgba(14,14,13,0.95)', ...up(ease(t, MPLAN.rows[i], MPLAN.rows[i] + 0.35), 14)}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: C.ink}}>{p}</div>
          <div style={{marginTop: 10}}>
            <TagChip tag={tag} />
          </div>
        </div>
      ))}
      <div style={{fontSize: 17, color: C.mid, marginTop: 22, letterSpacing: 1, opacity: ease(t, 1.8, 2.1)}}>SUMBER: BERNAMA, 8 SEP, 9 SEP DAN 13 OKT 2026</div>
    </div>
  );
};

// ---------- L09: the OECD's advice to Malaysia (Schleicher, video at the KPM launch, Bernama 8 Sep 2026) ----------
export const ADVICE = {quote: 0.2, chips: [1.0, 1.3, 1.6]} as const;
export const Advice: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const chips = ['Tak perlu cipta semula sistem', 'Kurang salur isi, lebih fikir seperti ahli matematik', 'AI bantu berfikir, bukan ganti'];
  return (
    <div style={{position: 'absolute', left: 72, top: 620, width: 936, fontFamily: MONO}}>
      <div style={{padding: '24px 28px', background: 'rgba(14,14,13,0.95)', border: `2px solid ${ACCENT}`, ...up(ease(t, ADVICE.quote, ADVICE.quote + 0.4), 24)}}>
        <div style={{fontSize: 18, letterSpacing: 2, color: ACCENT}}>ANDREAS SCHLEICHER, PENGARAH PENDIDIKAN OECD</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.22, color: C.ink, marginTop: 12}}>“Young people learn more when there is an adult in school who believes they can succeed.”</div>
        <div style={{fontSize: 17, color: C.mid, marginTop: 12, letterSpacing: 1}}>BERNAMA, 8 SEP 2026</div>
      </div>
      {chips.map((c, i) => (
        <div key={c} style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 16, ...up(pop(t, ADVICE.chips[i], ADVICE.chips[i] + 0.3), 12)}}>
          <div style={{width: 18, height: 18, background: ACCENT, flexShrink: 0}} />
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink}}>{c}</div>
        </div>
      ))}
    </div>
  );
};

export const Next4: React.FC<{id: string}> = ({id}) => <NextCard id={id} part={4} />;
