import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, HudLabel, clamp, ease, pop} from '../../components/lab/hud';
import {FloatScreen} from '../../components/lab/FloatScreen';
import {Stamp} from '../radar/fxBold';
import {PAPER, PLANE_D, decode, ramp} from '../radar/ui';

const Tick: React.FC<{k: number}> = ({k}) => (
  <svg width={34} height={34} viewBox="0 0 34 34" style={{flexShrink: 0}}>
    <circle cx={17} cy={17} r={15} fill="none" stroke={ACCENT} strokeWidth={3} opacity={k} />
    <path d="M9 17 L15 23 L26 11" fill="none" stroke={ACCENT} strokeWidth={4} strokeDasharray={30} strokeDashoffset={30 * (1 - k)} />
  </svg>
);

// ---------- L04: KLK's denial (NST 6 Okt headline, rebuilt as a clipping; claims via the ministry statement, FMT 9 Okt) ----------
export const DENIAL = {card: 0.3, claims: [1.6, 2.2, 2.8, 3.4]} as const;
const CLAIMS = ['Dasar sifar pembakaran (RSPO)', 'Tiada penanaman semula di kawasan itu', 'Kebanyakan api bermula di luar konsesi', 'Semua api sudah dipadam'];

export const Denial: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, DENIAL.card, DENIAL.card + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 650, width: W - 144, background: '#EDEAE1', color: PAPER.ink, padding: '26px 32px 30px', boxSizing: 'border-box', transform: `rotate(${-1.6 * k}deg) translateY(${(1 - k) * 80}px)`, opacity: k, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', clipPath: 'polygon(0 0, 100% 0, 100% 94%, 96% 100%, 91% 95%, 85% 100%, 78% 96%, 70% 100%, 62% 95%, 55% 100%, 47% 96%, 40% 100%, 31% 95%, 24% 100%, 15% 96%, 7% 100%, 0 95%)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: `3px solid ${PAPER.ink}`, paddingBottom: 10}}>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 36, letterSpacing: 1}}>New Straits Times</div>
          <div style={{fontFamily: MONO, fontSize: 18, color: PAPER.mid}}>6 OKT 2026</div>
        </div>
        <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 50, lineHeight: 1.15, marginTop: 18, letterSpacing: -0.5}}>KLK: Majority of fires originated from beyond concession area, all have been put out</div>
        <div style={{fontFamily: MONO, fontSize: 15, color: PAPER.mid, marginTop: 16}}>TAJUK BERITA DIBINA SEMULA, TEKS ASAL</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1080, width: W - 144, ...GLASS, padding: '22px 28px', boxSizing: 'border-box', opacity: ease(t, DENIAL.claims[0] - 0.3, DENIAL.claims[0])}}>
        <HudLabel text="Kata KLK" />
        {CLAIMS.map((c, i) => {
          const ck = ease(t, DENIAL.claims[i], DENIAL.claims[i] + 0.35);
          return (
            <div key={c} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, opacity: ck, transform: `translateX(${(1 - ck) * 40}px)`}}>
              <Tick k={ease(t, DENIAL.claims[i] + 0.1, DENIAL.claims[i] + 0.45)} />
              <div style={{fontFamily: SANS, fontSize: 38, fontWeight: 700, color: C.ink}}>{c}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: the police case file; company names hidden; Prabowo asked for them (RRI 8 Sep) ----------
export const DOSSIER = {file: 0.3, rows: [1.0, 1.5], redact: [2.3, 2.6, 2.9, 3.2], stamp: 3.8, quote: 5.0} as const;
const Bar: React.FC<{k: number; w: number}> = ({k, w}) => <div style={{height: 26, width: w * k, background: PAPER.ink, marginTop: 8}} />;

export const Dossier: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, DOSSIER.file, DOSSIER.file + 0.5);
  const q = ease(t, DOSSIER.quote, DOSSIER.quote + 0.45);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 92, top: 660, width: W - 184, height: 620, background: '#E9E5DA', color: PAPER.ink, padding: '28px 34px', boxSizing: 'border-box', transform: `rotate(${1.2 * k}deg) translateY(${(1 - k) * 90}px)`, opacity: k, boxShadow: '0 30px 80px rgba(0,0,0,0.65)'}}>
        <div style={{position: 'absolute', left: 0, top: -34, width: 260, height: 38, background: '#E9E5DA', clipPath: 'polygon(0 100%, 8% 0, 92% 0, 100% 100%)'}} />
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: PAPER.mid}}>FAIL KES, KEBAKARAN HUTAN DAN LAHAN 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 6, letterSpacing: -1}}>Polis Indonesia (Bareskrim)</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: PAPER.mid, marginTop: 2}}>DATA SETAKAT 30 SEP 2026</div>
        <div style={{height: 3, background: PAPER.ink, margin: '18px 0'}} />
        {[
          ['Suspek individu', '196'],
          ['Suspek korporat', '4'],
        ].map(([label, n], i) => {
          const rk = ease(t, DOSSIER.rows[i], DOSSIER.rows[i] + 0.35);
          return (
            <div key={label} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', opacity: rk, marginTop: i ? 6 : 0}}>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 38}}>{label}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 70, letterSpacing: -2, lineHeight: 1.1}}>{n}</div>
            </div>
          );
        })}
        <div style={{height: 2, background: PAPER.line, margin: '14px 0'}} />
        <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 1.5, color: PAPER.mid}}>NAMA SYARIKAT</div>
        {[520, 430, 600].map((w, i) => (
          <Bar key={i} k={ramp(t, DOSSIER.redact[i], DOSSIER.redact[i] + 0.25)} w={w} />
        ))}
        <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 1.5, color: PAPER.mid, marginTop: 16}}>NEGARA ASAL</div>
        <Bar k={ramp(t, DOSSIER.redact[3], DOSSIER.redact[3] + 0.25)} w={300} />
        <div style={{position: 'absolute', left: 560, top: 440}}>
          <Stamp text="BELUM DIDEDAH" k={interpolate(t, [DOSSIER.stamp, DOSSIER.stamp + 0.3], [0, 1], clamp)} size={46} rot={-10} color="#C0392B" bg="rgba(233,229,218,0.9)" />
        </div>
      </div>
      {q > 0 ? (
        <div style={{position: 'absolute', left: 72, right: 72, top: 1310, ...GLASS, padding: '20px 26px', display: 'flex', gap: 20, alignItems: 'center', opacity: q, transform: `translateY(${(1 - q) * 40}px)`}}>
          <div style={{width: 84, height: 84, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
            <Img src={staticFile('shared/assets/emblem_indonesia_pd.svg')} style={{width: 60, height: 60, objectFit: 'contain', filter: 'grayscale(1) brightness(1.4)'}} />
          </div>
          <div>
            <div style={{fontFamily: SANS, fontSize: 38, fontWeight: 700, color: C.ink, lineHeight: 1.2}}>{decode('"Saya mahu nama korporat ini dibawa kepada saya, segera."', ramp(t, DOSSIER.quote + 0.1, DOSSIER.quote + 0.9), frame, 5)}</div>
            <div style={{fontFamily: MONO, fontSize: 17, color: ACCENT, marginTop: 8}}>PRESIDEN PRABOWO, 7 SEP 2026 (RRI, DITERJEMAH)</div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L09: Anwar doorstop, Putrajaya, 8 Sep 2026 (Astro AWANI S6i77mct6dA, 37.10 to 43.80 + 48.31 to 50.60, 0.8 s hold) ----------
// The doorstop audio is noisy: Whisper and the captions disagree on a word, so no karaoke. The quote card uses the words
// that the auto captions, Whisper (medium) and Bernama's print agree on.
const CLIP = 'jerebuya/anwar_2026-09-08_awani.mp4';
export const ANWAR_CUT = 6.7;
export const ANWAR_LEN = 9.0;

export const Anwar: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const a = ease(t, 0.5, 0.9) * (1 - ease(t, ANWAR_CUT - 0.25, ANWAR_CUT));
  const b = ease(t, ANWAR_CUT, ANWAR_CUT + 0.3);
  return (
    <AbsoluteFill>
      <FloatScreen
        id={id}
        segs={[
          {file: CLIP, src: 0, dur: ANWAR_CUT, tc: 37.1},
          {file: CLIP, src: ANWAR_CUT, dur: 9.8 - ANWAR_CUT, tc: 48.31},
        ]}
        chunks={[]}
        label="Rakaman Putrajaya, 8 Sep 2026"
        credit="Video: Astro AWANI"
        tag="PM ANWAR IBRAHIM"
      />
      <div style={{position: 'absolute', left: 72, right: 72, top: 1300, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.2, color: C.ink, letterSpacing: -0.5}}>
        <div style={{position: 'absolute', inset: 0, opacity: a}}>
          "Walau bagaimanapun, kalau ada syarikat Malaysia terkesan, kita beri ruang <span style={{background: ACCENT, color: C.bg, padding: '0 8px'}}>Indonesia harus ambil tindakan.</span>"
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: b}}>
          "...kita <span style={{background: ACCENT, color: C.bg, padding: '0 8px'}}>tidak mempertahankan.</span>"
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L10: what Malaysia has done (KPK via NST 9 Okt; aid offer 17 Sep; Prabowo's permission at Hambalang 18 Sep, announced 19 Sep (The Vibes, Katadata); letters unanswered, Bernama 11 Okt) ----------
export const ACTIONS = {p1: 0.3, firms: 0.9, p2: 2.6, icons: [3.2, 3.6, 4.0], status: 5.0} as const;

const Building: React.FC<{lit: number}> = ({lit}) => (
  <svg width={52} height={50} viewBox="0 0 46 44" style={{opacity: 0.3 + 0.7 * lit}}>
    <rect x={4} y={10} width={38} height={32} fill={lit > 0.5 ? ACCENT : '#3A3A37'} />
    <rect x={10} y={2} width={10} height={10} fill={lit > 0.5 ? ACCENT : '#3A3A37'} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={9 + c * 11} y={16 + r * 8} width={6} height={4} fill="#050505" />))}
  </svg>
);
const Heli: React.FC = () => (
  <svg width={70} height={46} viewBox="0 0 70 46">
    <rect x={4} y={4} width={62} height={3} fill={C.ink} />
    <rect x={33} y={6} width={3} height={8} fill={C.ink} />
    <path d="M14 14 H44 C54 14 58 22 58 28 C58 34 52 36 44 36 H24 C18 36 14 30 14 24 Z" fill={C.ink} />
    <rect x={2} y={22} width={14} height={4} fill={C.ink} />
    <rect x={22} y={38} width={30} height={3} fill={C.ink} />
  </svg>
);
const Crew: React.FC = () => (
  <svg width={52} height={46} viewBox="0 0 52 46">
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i * 16} 0)`}>
        <circle cx={10} cy={10} r={6} fill={C.ink} />
        <path d="M2 40 V26 C2 20 6 18 10 18 C14 18 18 20 18 26 V40 Z" fill={C.ink} />
      </g>
    ))}
  </svg>
);

export const Actions: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const p1 = ease(t, ACTIONS.p1, ACTIONS.p1 + 0.45);
  const p2 = ease(t, ACTIONS.p2, ACTIONS.p2 + 0.45);
  const ok = ease(t, ACTIONS.status - 0.6, ACTIONS.status - 0.3);
  const st = ease(t, ACTIONS.status, ACTIONS.status + 0.3);
  const blink = Math.floor(t * 2.5) % 2 ? 0.45 : 1;
  const items: {icon: React.ReactNode; n: string; label: string}[] = [
    {icon: <svg width={60} height={60} viewBox="0 0 64 62"><path d={PLANE_D} fill={C.ink} /></svg>, n: '1', label: 'pesawat pemadam api CL-415'},
    {icon: <Heli />, n: '3', label: 'helikopter'},
    {icon: <Crew />, n: '52', label: 'anggota'},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, right: 72, top: 720, ...GLASS, padding: '22px 28px', opacity: p1, transform: `translateY(${(1 - p1) * 40}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontSize: 22, fontWeight: 500, padding: '4px 12px'}}>10 SEP</div>
          <HudLabel text="Kementerian Perladangan dan Komoditi" />
        </div>
        <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 700, color: C.ink, marginTop: 14}}>Sesi libat urus dengan 6 syarikat perladangan Malaysia</div>
        <div style={{display: 'flex', gap: 16, marginTop: 14}}>
          {Array.from({length: 6}, (_, i) => (
            <Building key={i} lit={ramp(t, ACTIONS.firms + i * 0.12, ACTIONS.firms + i * 0.12 + 0.15)} />
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, right: 72, top: 1060, ...GLASS, padding: '22px 28px', opacity: p2, transform: `translateY(${(1 - p2) * 40}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontSize: 22, fontWeight: 500, padding: '4px 12px'}}>17 SEP</div>
          <HudLabel text="Bantuan Malaysia kepada Indonesia" />
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16}}>
          {items.map((it, i) => {
            const ik = pop(t, ACTIONS.icons[i], ACTIONS.icons[i] + 0.35);
            return (
              <div key={it.label} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, ik * 2), transform: `translateX(${(1 - ik) * 30}px)`}}>
                <div style={{width: 78, display: 'flex', justifyContent: 'center'}}>{it.icon}</div>
                <div style={{fontFamily: SANS, fontSize: 60, fontWeight: 800, color: ACCENT, width: 90, letterSpacing: -2}}>{it.n}</div>
                <div style={{fontFamily: SANS, fontSize: 36, fontWeight: 600, color: C.ink}}>{it.label}</div>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 18, borderTop: '1px solid rgba(255,176,0,0.35)', paddingTop: 14, opacity: ok}}>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink}}>18 SEP: PRABOWO BERI KEBENARAN</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, opacity: st}}>
            <div style={{width: 14, height: 14, borderRadius: 7, background: ACCENT, opacity: blink}} />
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: ACCENT}}>11 OKT: SURAT RASMI BELUM BERJAWAB</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
