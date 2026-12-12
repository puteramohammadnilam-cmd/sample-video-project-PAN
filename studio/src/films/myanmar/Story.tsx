import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {PhotoCard, ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

// ---------- L05: who pays while they wait in the depots ----------
// JIM via Utusan, 15 Mei 2026: about RM1.87 juta a day for 20,775 detainees (31 Mac), about RM90 each.
export const COST = {day: [0.5, 4.0], per: 4.4, quote: 5.0, year: 6.2} as const;
const PER_DAY = 1870000;
const R = 130;
export const Cost: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const u = smooth(t, COST.day[0], COST.day[1]);
  const k = ease(t, 0.1, 0.5);
  const per = pop(t, COST.per, COST.per + 0.35);
  const ring = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <svg width={300} height={300} style={{position: 'absolute', left: 72, top: 700, opacity: k}}>
        <g transform="translate(150,150)">
          <circle r={R} fill="rgba(5,5,5,0.6)" stroke={C.line} strokeWidth={2} />
          {Array.from({length: 24}, (_, i) => <line key={i} x1={0} y1={-R + 6} x2={0} y2={-R + (i % 6 === 0 ? 26 : 14)} stroke={C.mid} strokeWidth={i % 6 === 0 ? 3 : 1.5} transform={`rotate(${i * 15})`} />)}
          <circle r={R} fill="none" stroke={ACCENT} strokeWidth={8} strokeDasharray={`${ring * u} ${ring}`} transform="rotate(-90)" style={{filter: 'drop-shadow(0 0 10px rgba(255,176,0,0.6))'}} />
          <line x1={0} y1={0} x2={0} y2={-R + 30} stroke={C.ink} strokeWidth={4} strokeLinecap="round" transform={`rotate(${360 * u})`} />
          <text y={52} textAnchor="middle" fill={C.ink} style={{fontFamily: MONO, fontSize: 26, fontWeight: 500}}>{String(Math.floor(24 * u)).padStart(2, '0')}:00</text>
          <text y={84} textAnchor="middle" fill={C.mid} style={{fontFamily: MONO, fontSize: 16}}>24 JAM</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 404, top: 730, width: W - 72 - 404, opacity: k}}>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase'}}>Kos depoh imigresen · sehari</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 80, color: ACCENT, letterSpacing: -2, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>RM{Math.round(PER_DAY * u).toLocaleString('en-US')}</div>
        <div style={{fontFamily: MONO, fontSize: 17, color: C.ink, marginTop: 6, textTransform: 'uppercase'}}>20,775 tahanan asing · 31 Mac 2026</div>
        {per > 0 ? <div style={{display: 'inline-block', marginTop: 18, border: `3px solid ${ACCENT}`, padding: '6px 14px', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, transform: `scale(${1.3 - 0.3 * per})`, transformOrigin: '0 50%', opacity: Math.min(1, per * 1.5)}}>≈ RM90 seorang sehari</div> : null}
      </div>
      <div style={{position: 'absolute', left: 72, top: 1040, width: W - 144, ...GLASS, padding: '16px 20px', boxSizing: 'border-box', opacity: ease(t, COST.quote, COST.quote + 0.4), transform: `translateY(${(1 - ease(t, COST.quote, COST.quote + 0.4)) * 30}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.25}}>Tahanan ramai dan lama ditahan: tekanan pada kapasiti depoh, kerajaan <span style={{color: ACCENT}}>menanggung perbelanjaan yang besar</span>.</div>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', marginTop: 8}}>KDN, 6 Okt 2026 (Bernama)</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1250, width: W - 144, opacity: ease(t, COST.year, COST.year + 0.4)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink, letterSpacing: -1}}>≈ RM683 juta setahun</div>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', marginTop: 4}}>Kiraan Paksi: RM1.87 juta × 365, jika jumlah tahanan kekal · semua warga asing, bukan Myanmar sahaja</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L06: the visit ----------
export const VISIT = {photo: 0.3, head: 1.8, cost: 4.2} as const;
export const Visit: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const head = 'bernama_presiden_myanmar_2026-10-08.jpg';
  const cost = pop(t, VISIT.cost, VISIT.cost + 0.35);
  return (
    <AbsoluteFill>
      <PhotoCard src="shared/assets/minaunghlaing_2019_ccby.jpg" credit={lic['minaunghlaing_2019_ccby.jpg'].credit} name="Min Aung Hlaing" role="Presiden Myanmar · foto 2019" tag="PRESIDEN MYANMAR" k={ease(t, VISIT.photo, VISIT.photo + 0.5)} x={72} y={690} w={330} ratio={1408 / 885} />
      <ScreenshotCard src={`shared/assets/${head}`} credit={lic[head].credit} k={ease(t, VISIT.head, VISIT.head + 0.45)} x={440} y={690} w={570} ratio={165 / 765} rotate={1.2} />
      {cost > 0 ? (
        <div style={{position: 'absolute', left: 440, top: 1040, width: 570, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', transform: `scale(${0.9 + 0.1 * cost})`, opacity: Math.min(1, cost * 1.4)}}>
          <div style={{fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase'}}>Hasil lawatan · Bernama</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink, lineHeight: 1.15, marginTop: 6}}>Myanmar setuju terima pulang rakyatnya, <span style={{color: ACCENT}}>atas belanja sendiri</span></div>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, marginTop: 8, textTransform: 'uppercase'}}>Daripada semua kumpulan etnik</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L07: context timeline ----------
const EVENTS = [
  {when: 'Feb 2021', what: 'Min Aung Hlaing ketuai rampasan kuasa tentera', src: 'HRW', at: 0.6},
  {when: 'Apr 2026', what: 'Jadi presiden selepas pilihan raya yang dikritik ramai', src: 'Reuters', at: 1.8},
  {when: '25 Jun 2026', what: 'Menteri Luar: Malaysia tidak mengiktiraf pentadbiran itu', src: 'Dewan Rakyat', at: 3.0},
  {when: '7–8 Okt 2026', what: 'Lawatan rasmi ke Putrajaya', src: 'Wisma Putra', at: 4.2},
];
export const EVENT_AT = EVENTS.map((e) => e.at);
export const Timeline: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const line = smooth(t, 0.4, 4.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 720, width: 5, height: 580 * line, background: ACCENT, boxShadow: '0 0 18px rgba(255,176,0,0.6)'}} />
      {EVENTS.map((e, i) => {
        const k = ease(t, e.at, e.at + 0.45);
        return k > 0 ? (
          <div key={e.when} style={{position: 'absolute', left: 72, top: 700 + i * 160, width: W - 144, opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{position: 'absolute', left: 66, top: 18, width: 26, height: 26, borderRadius: 13, background: C.bg, border: `5px solid ${i === EVENTS.length - 1 ? ACCENT : C.ink}`}} />
            <div style={{marginLeft: 120}}>
              <div style={{display: 'inline-block', background: i === EVENTS.length - 1 ? ACCENT : C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, padding: '3px 10px'}}>{e.when}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, marginTop: 8, lineHeight: 1.15}}>{e.what}</div>
              <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', marginTop: 4}}>Sumber: {e.src}</div>
            </div>
          </div>
        ) : null;
      })}
    </AbsoluteFill>
  );
};

// ---------- L07: critics, then the government's answer ----------
const CRIT = [
  {q: 'Myanmar masih belum selamat untuk pelarian pulang', by: 'UNHCR, via NST, Sep 2026', at: 0.8},
  {q: 'Gantung semua penghantaran ke Myanmar', by: 'Human Rights Watch, 6 Okt', at: 1.8},
];
const GOV = [
  {q: 'Setiap tahanan disaring: kewarganegaraan, dokumen, kesihatan dan identiti', by: 'KDN, 6 Okt', at: 3.2},
  {q: 'Senarai nama disahkan kerajaan Myanmar melalui nota diplomatik 13 Ogos', by: 'KDN, 6 Okt', at: 4.3},
  {q: 'Pulang secara sukarela, selamat dan bermaruah', by: 'KDN & Wisma Putra, 6 Okt', at: 5.4},
];
export const SIDE_AT = [...CRIT, ...GOV].map((x) => x.at);
const Card: React.FC<{q: string; by: string; k: number; hot?: boolean}> = ({q, by, k, hot}) => (
  <div style={{...GLASS, padding: '16px 18px', marginTop: 16, borderColor: hot ? 'rgba(255,176,0,0.55)' : 'rgba(242,241,236,0.25)', opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 27, color: C.ink, lineHeight: 1.2}}>{q}</div>
    <div style={{fontFamily: MONO, fontSize: 15, color: hot ? ACCENT : C.mid, textTransform: 'uppercase', marginTop: 8}}>{by}</div>
  </div>
);
export const TwoSides: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const col = (W - 144 - 24) / 2;
  return (
    <AbsoluteFill>
      {[
        {title: 'Pengkritik', items: CRIT, x: 72, hot: false},
        {title: 'Jawapan kerajaan', items: GOV, x: 72 + col + 24, hot: true},
      ].map((c) => (
        <div key={c.title} style={{position: 'absolute', left: c.x, top: 690, width: col}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1.5, textTransform: 'uppercase', color: c.hot ? ACCENT : C.ink, borderBottom: `3px solid ${c.hot ? ACCENT : C.ink}`, paddingBottom: 8, opacity: ease(t, 0.2, 0.5)}}>{c.title}</div>
          {c.items.map((x) => <Card key={x.by} q={x.q} by={x.by} k={ease(t, x.at, x.at + 0.45)} hot={c.hot} />)}
        </div>
      ))}
      <div style={{position: 'absolute', left: W / 2 - 1, top: 690, width: 2, height: 600 * ease(t, 0.3, 1.2), background: C.line}} />
    </AbsoluteFill>
  );
};

// ---------- L08: what Malaysia already hosts, without being a Convention party ----------
export const REF = {bar: [0.4, 1.8], roh: 2.2, conv: 3.6} as const;
export const Refugees: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const g = smooth(t, REF.bar[0], REF.bar[1]);
  const roh = ease(t, REF.roh, REF.roh + 0.6);
  const conv = pop(t, REF.conv, REF.conv + 0.35);
  const w = W - 144;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 720, width: w, opacity: ease(t, 0.3, 0.6)}}>
        <div style={{fontFamily: MONO, fontSize: 19, color: C.mid, textTransform: 'uppercase'}}>Berdaftar dengan UNHCR di Malaysia (AP)</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, color: C.ink, letterSpacing: -3, lineHeight: 1.05}}>{Math.round(215600 * g).toLocaleString('en-US')}</div>
        <div style={{position: 'relative', height: 70, marginTop: 12, background: '#1c1c1a', border: `1px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${100 * g}%`, background: C.dim}} />
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(126000 / 215600) * 100 * roh}%`, background: ACCENT, boxShadow: '0 0 30px rgba(255,176,0,0.45)'}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: MONO, fontSize: 20, color: C.ink, opacity: roh}}>
          <span><span style={{color: ACCENT}}>■</span> ~126,000 Rohingya</span>
          <span style={{color: C.mid}}>pelarian & pencari suaka</span>
        </div>
      </div>
      {conv > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1110, transform: `scale(${1.4 - 0.4 * conv}) rotate(-2deg)`, transformOrigin: '0 50%', opacity: Math.min(1, conv * 1.5), border: `4px solid ${ACCENT}`, color: ACCENT, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1.5, padding: '6px 14px', background: C.bg}}>MALAYSIA BUKAN PIHAK KONVENSYEN PELARIAN PBB</div>
      ) : null}
    </AbsoluteFill>
  );
};
