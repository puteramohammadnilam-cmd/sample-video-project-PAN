import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, H, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';

// Editorial rule for this film: allegations appear only as "dakwaan", always next to the denial, no businessman is named,
// and every status line comes from an official statement, a parliamentary answer or a court filing.

/** Backdrop: one faint dot per day since the Bloomberg report (11 Feb → 11 Okt 2026 = 243 days), lighting up as the film runs. */
const DAYS = 243;
export const DayGrid: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const lit = Math.floor(DAYS * Math.min(1, f / (durationInFrames * 0.92)));
  const cols = 12;
  const pitch = W / cols;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f0d0a, #050505 72%)'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: DAYS}, (_, i) => {
          const x = pitch / 2 + (i % cols) * pitch;
          const y = 40 + Math.floor(i / cols) * 92;
          const on = i < lit;
          return <circle key={i} cx={x} cy={y} r={on ? 5 : 3.5} fill={on ? '#FFB000' : '#2a2822'} opacity={on ? 0.35 : 0.6} />;
        })}
      </svg>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.85), rgba(5,5,5,0.5) 30%, rgba(5,5,5,0.55) 75%, rgba(5,5,5,0.85))'}} />
    </AbsoluteFill>
  );
};

const Stamp: React.FC<{k: number; text: string; color?: string}> = ({k, text, color = ACCENT}) =>
  k > 0 ? <div style={{display: 'inline-block', transform: `rotate(-4deg) scale(${1.5 - 0.5 * k})`, transformOrigin: '0 50%', opacity: Math.min(1, k * 1.5), border: `4px solid ${color}`, color, fontFamily: SANS, fontWeight: 800, fontSize: 30, padding: '2px 12px', letterSpacing: 1}}>{text}</div> : null;

// ---------- L03: the allegation, and the denial beside it ----------
export const ALLEGE = {left: 0.5, right: 2.6, stampL: 1.2, stampR: 3.3, police: 4.8, note: 6.4} as const;
export const Allegation: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const col = (W - 144 - 24) / 2;
  const card = (k: number): React.CSSProperties => ({position: 'absolute', top: 760, width: col, height: 600, ...GLASS, padding: '20px 22px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 30}px)`});
  const l = ease(t, ALLEGE.left, ALLEGE.left + 0.45);
  const r = ease(t, ALLEGE.right, ALLEGE.right + 0.45);
  return (
    <AbsoluteFill>
      <div style={{...card(l), left: 72}}>
        <Stamp k={pop(t, ALLEGE.stampL, ALLEGE.stampL + 0.25)} text="DAKWAAN" />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.25, marginTop: 22}}>Pegawai SPRM didakwa membantu sekumpulan ahli perniagaan mengambil alih kawalan syarikat tersenarai.</div>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 16, textTransform: 'uppercase', lineHeight: 1.45}}>Laporan Bloomberg · 11 Feb 2026<br />Istilah “mafia korporat” mula muncul dalam sebuah blog berbahasa Melayu, 2023</div>
      </div>
      <div style={{...card(r), left: 72 + col + 24, borderColor: 'rgba(242,241,236,0.4)'}}>
        <Stamp k={pop(t, ALLEGE.stampR, ALLEGE.stampR + 0.25)} text="DINAFIKAN" color={C.ink} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.25, marginTop: 22}}>SPRM: dakwaan dipercayai berasal daripada blog tanpa pemilik atau penulis yang dikenal pasti.</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.ink, lineHeight: 1.3, marginTop: 14}}>Ahli perniagaan yang dinamakan dalam laporan turut menafikan.</div>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 16, textTransform: 'uppercase'}}>Kenyataan SPRM · 24 Feb 2026</div>
        <div style={{opacity: ease(t, ALLEGE.police, ALLEGE.police + 0.4), marginTop: 18, borderTop: '1px solid rgba(242,241,236,0.2)', paddingTop: 14}}>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 23, color: C.ink, lineHeight: 1.3}}>Polis: keterangan 58 saksi belum kaitkan mana-mana pegawai SPRM. Siasatan diteruskan.</div>
          <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 8, textTransform: 'uppercase', lineHeight: 1.4}}>Menteri Dalam Negeri · jawapan bertulis Dewan Rakyat, Jul 2026</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1390, width: W - 144, fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase', opacity: ease(t, ALLEGE.note, ALLEGE.note + 0.4)}}>Paksi tidak menamakan individu yang disebut dalam laporan · dakwaan belum dibuktikan di mahkamah</div>
    </AbsoluteFill>
  );
};

// ---------- L04: the shares report and the RM100 juta suit ----------
export const SUIT = {card: 0.4, money: [1.4, 3.0], police: 4.6} as const;
export const Lawsuit: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, SUIT.card, SUIT.card + 0.5);
  const m = Math.round(100 * smooth(t, SUIT.money[0], SUIT.money[1]));
  const p = ease(t, SUIT.police, SUIT.police + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 700, width: W - 144, background: '#F2F1EC', color: C.bg, padding: '22px 26px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 30}px) rotate(${-0.5 * k}deg)`, boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 1, color: '#5a5a55', textTransform: 'uppercase'}}>Mahkamah Tinggi Kuala Lumpur · difailkan 20 Feb 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, marginTop: 10, lineHeight: 1.1}}>Azam Baki <span style={{fontWeight: 600, color: '#5a5a55'}}>lwn</span> Bloomberg L.P. & Bloomberg (Malaysia) Sdn Bhd</div>
        <div style={{fontFamily: MONO, fontSize: 17, color: '#3a3a37', marginTop: 12, textTransform: 'uppercase', lineHeight: 1.45}}>Saman fitnah atas laporan pemilikan saham, 10 Feb 2026 · Bloomberg pertahan laporannya</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, letterSpacing: -3, lineHeight: 1, background: ACCENT, padding: '0 10px'}}>RM{m} juta</div>
          <div style={{fontFamily: MONO, fontSize: 16, color: '#3a3a37', textTransform: 'uppercase'}}>ganti rugi am<br />+ injunksi, permohonan maaf</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144, ...GLASS, padding: '16px 20px', boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>Siasatan polis terhadap laporan Bloomberg</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1.25, marginTop: 6}}>Seksyen 500 Kanun Keseksaan & Seksyen 233 Akta Komunikasi dan Multimedia · kertas siasatan ke Jabatan Peguam Negara, 4 Jun</div>
        <div style={{fontFamily: MONO, fontSize: 15, color: ACCENT, marginTop: 8, textTransform: 'uppercase'}}>Keputusan belum dilaporkan · kes saman sivil belum diputuskan</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L05: what the government did with it, Feb → Jun ----------
const STEPS = [
  {when: 'Feb', what: 'Kabinet bentuk jawatankuasa khas siasat isu pemilikan saham Azam', done: true},
  {when: '3 Mac', what: 'Anwar di Dewan Rakyat: RCI terlalu awal; laporan Peguam Negara “siap minggu ini”', done: true},
  {when: '11 Mac', what: 'Kabinet bincang dapatan; tindakan lanjut diserah kepada Ketua Setiausaha Negara', done: true},
  {when: '1 Apr', what: 'Fahmi: perkembangan siasatan akan didedahkan kepada umum', done: true},
  {when: '25 Apr', what: 'Fahmi: siasatan saham selesai; proses seterusnya diurus Ketua Setiausaha Negara', done: true},
  {when: '13 Mei', what: 'Azam bersara; bekas hakim Abdul Halim Aman ketua baharu SPRM', done: true},
  {when: '10 Jun', what: 'AGC: aduan ugutan jenayah terhadap Azam NFA, bukti tidak mencukupi', done: true},
  {when: '?', what: 'Dapatan jawatankuasa khas didedahkan kepada umum', done: false},
];
export const STEP_AT = STEPS.map((_, i) => 0.4 + i * 0.75);
export const Tracker: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const line = smooth(t, 0.3, STEP_AT[STEP_AT.length - 1] + 0.3);
  const pulse = 0.6 + 0.4 * Math.abs(Math.sin(t * 4));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 102, top: 700, width: 4, height: (STEPS.length - 1) * 104 * line, background: C.dim}} />
      {STEPS.map((s, i) => {
        const k = ease(t, STEP_AT[i], STEP_AT[i] + 0.35);
        return (
          <div key={s.what} style={{position: 'absolute', left: 72, top: 684 + i * 104, width: W - 144, display: 'flex', gap: 20, alignItems: 'flex-start', opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
            <div style={{flex: 'none', width: 64, display: 'flex', justifyContent: 'center', paddingTop: 4}}>
              {s.done ? (
                <svg width={32} height={32} viewBox="0 0 32 32"><circle cx={16} cy={16} r={15} fill={C.ink} /><path d="M9,16.5 L14,21 L23,11" fill="none" stroke={C.bg} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
              ) : (
                <div style={{width: 32, height: 32, borderRadius: 16, border: `4px solid ${ACCENT}`, boxSizing: 'border-box', opacity: pulse, boxShadow: `0 0 ${20 * pulse}px rgba(255,176,0,0.7)`}} />
              )}
            </div>
            <div style={{flex: 'none', width: 100, fontFamily: SANS, fontWeight: 800, fontSize: 26, color: s.done ? C.ink : ACCENT}}>{s.when}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 25, color: s.done ? C.ink : ACCENT, lineHeight: 1.22}}>{s.what}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L07: the promise vs the July answer ----------
export const PROMISE = {a: 0.5, b: 2.6, c: 4.6} as const;
export const Promises: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const cards = [
    {when: '1 Apr 2026', who: 'Fahmi Fadzil, jurucakap kerajaan', what: 'Perkembangan siasatan pemilikan saham Azam akan didedahkan kepada umum.', at: PROMISE.a},
    {when: 'Jul 2026', who: 'Azalina Othman Said, jawapan bertulis Dewan Rakyat', what: 'Butiran transaksi saham Azam ialah dokumen siasatan yang dilindungi undang-undang, bukan dokumen awam.', at: PROMISE.b, hot: true},
    {when: 'Jul 2026', who: 'Azalina Othman Said, jawapan bertulis Dewan Rakyat', what: 'Kerajaan tidak menolak RCI; keputusan bergantung pada hasil siasatan.', at: PROMISE.c},
  ];
  return (
    <AbsoluteFill>
      {cards.map((c, i) => {
        const k = ease(t, c.at, c.at + 0.45);
        return (
          <div key={i} style={{position: 'absolute', left: 72, top: 700 + i * 222, width: W - 144, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', opacity: k, transform: `translateX(${(1 - k) * 50}px)`, borderColor: c.hot ? 'rgba(255,176,0,0.6)' : undefined}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 15, color: c.hot ? ACCENT : C.mid, textTransform: 'uppercase'}}><span>{c.who}</span><span>{c.when}</span></div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 31, color: C.ink, lineHeight: 1.22, marginTop: 10}}>{c.what}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L08: who is asking ----------
const ASKS = [
  {who: 'DAP', what: 'Resolusi jawatankuasa tertinggi parti gesa RCI', when: 'Mac 2026'},
  {who: 'Transparency International Malaysia', what: 'Tanya status siasatan selepas hampir 5 bulan', when: 'Jul 2026'},
  {who: 'Bersih · #RCINOW', what: 'Dakwa 34 Ahli Parlimen rentas parti sokong RCI', when: 'Jul 2026'},
  {who: 'PAS', what: 'Usul gesa RCI lulus di muktamar', when: 'Sep 2026'},
  {who: 'Himpunan awam', what: 'Lebih 150 orang berhimpun, tuntut RCI', when: '27 Sep 2026'},
];
export const ASK_AT = ASKS.map((_, i) => 0.4 + i * 0.6);
export const Pressure: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {ASKS.map((a, i) => {
        const k = ease(t, ASK_AT[i], ASK_AT[i] + 0.4);
        return (
          <div key={a.who} style={{position: 'absolute', left: 72, top: 700 + i * 128, width: W - 144, height: 112, ...GLASS, padding: '12px 20px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 24}px)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
            <div>
              <div style={{fontFamily: MONO, fontSize: 15, color: ACCENT, textTransform: 'uppercase'}}>{a.who}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 29, color: C.ink, marginTop: 4}}>{a.what}</div>
            </div>
            <div style={{flex: 'none', fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>{a.when}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
