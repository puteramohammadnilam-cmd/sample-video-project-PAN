import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, clamp, ease, pop, smooth} from '../../components/lab/hud';
import {ScreenshotCard} from '../../components/Cards';
import {AppCard, AppHeader, Phone} from './Phone';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read
const PH = {x: (W - 440) / 2, y: 700, w: 440, h: 830} as const;
const rm = (n: number) => `RM${Math.round(n).toLocaleString('en-US')}`;

/** Notification banner sliding down inside the phone. */
const Banner: React.FC<{k: number; title: string; body: string}> = ({k, title, body}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 14, right: 14, top: 74, zIndex: 6, padding: '14px 18px', borderRadius: 22, background: 'rgba(38,36,30,0.96)', border: '1px solid rgba(255,176,0,0.4)', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', transform: `translateY(${(1 - k) * -120}px)`, opacity: Math.min(1, k * 1.5)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>
        <span style={{width: 18, height: 18, borderRadius: 5, background: ACCENT}} /> Belanjawan 2027 · sekarang
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.ink, marginTop: 6}}>{title}</div>
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.mid, marginTop: 2}}>{body}</div>
    </div>
  ) : null;

// ---------- L04: what the package covers ----------
const ITEMS = [
  {icon: '↑', title: 'Kadar pendapatan minimum', body: 'lebih tinggi bagi e-hailing & p-hailing', at: 1.4},
  {icon: '⚙', title: 'Kos kenderaan', body: 'bantuan penyelenggaraan & insurans', at: 2.8},
  {icon: '✚', title: 'Caruman PERKESO', body: 'perlindungan keselamatan sosial', at: 4.0},
];
export const ITEM_AT = ITEMS.map((i) => i.at);
export const BANNER_AT = 0.7;
export const Package: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const banner = ease(t, BANNER_AT, BANNER_AT + 0.4) * (1 - ease(t, BANNER_AT + 2.4, BANNER_AT + 2.8));
  return (
    <AbsoluteFill>
      <Phone {...PH} k={ease(t, 0, 0.7)} tilt={-8 + 4 * smooth(t, 0, 8)}>
        <Banner k={banner} title="Pakej RM160 juta" body="Kerajaan + Grab · untuk e-hailing & p-hailing" />
        <AppHeader sub="Pakej 2027" title="Apa yang ada?" />
        {ITEMS.map((it) => (
          <AppCard key={it.title} k={ease(t, it.at, it.at + 0.45)}>
            <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
              <div style={{width: 54, height: 54, borderRadius: 16, background: ACCENT, color: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30, flex: 'none'}}>{it.icon}</div>
              <div>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 27, color: C.ink, lineHeight: 1.1}}>{it.title}</div>
                <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.mid, marginTop: 4}}>{it.body}</div>
              </div>
            </div>
          </AppCard>
        ))}
        <div style={{margin: '22px 30px 0', opacity: ease(t, 5.0, 5.4), fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', lineHeight: 1.5}}>
          Dibiayai bersama kerajaan & Grab
          <br />
          <span style={{color: ACCENT}}>Mula 2027</span>
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

// ---------- L06: what +RM227 / +RM100 a month adds up to (Kiraan Paksi) ----------
export const EARN = {eh: [0.9, 3.4], switchAt: 4.8, ph: [5.2, 7.4]} as const;
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'O', 'S', 'O', 'N', 'D'];
export const Earnings: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const ph = t >= EARN.switchAt;
  const monthly = ph ? 100 : 227;
  const [a, b] = ph ? EARN.ph : EARN.eh;
  const grow = smooth(t, a, b);
  const shown = Math.floor(grow * 12 + 0.0001);
  const total = monthly * 12 * grow;
  const tab = interpolate(t, [EARN.switchAt - 0.2, EARN.switchAt + 0.2], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Phone {...PH} k={ease(t, 0, 0.7)} tilt={8 - 4 * smooth(t, 0, 9)}>
        <AppHeader sub="Pendapatan · unjuran 2027" title="Tambahan" />
        <div style={{position: 'relative', margin: '6px 22px 0', height: 56, borderRadius: 28, background: '#151513', border: '1px solid #262522', display: 'flex'}}>
          <div style={{position: 'absolute', top: 4, bottom: 4, left: `calc(4px + ${tab * 50}%)`, width: 'calc(50% - 8px)', borderRadius: 24, background: ACCENT}} />
          {['e-hailing', 'p-hailing'].map((l, i) => (
            <div key={l} style={{position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 24, color: (i === 1) === ph ? C.bg : C.mid}}>{l}</div>
          ))}
        </div>
        <div style={{margin: '26px 30px 0'}}>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase'}}>Sebulan · sehingga</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: -2, lineHeight: 1.05}}>+{rm(monthly)}</div>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', marginTop: 16}}>Setahun</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, color: ACCENT, letterSpacing: -3, lineHeight: 1.05}}>+{rm(total)}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 170, margin: '22px 30px 0'}}>
          {MONTHS.map((m, i) => {
            const on = i < shown;
            return (
              <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                <div style={{width: '100%', height: `${((i + 1) / 12) * 130}px`, borderRadius: 6, background: on ? ACCENT : '#262522', transition: 'none'}} />
                <div style={{fontFamily: MONO, fontSize: 14, color: on ? C.ink : C.dim}}>{m}</div>
              </div>
            );
          })}
        </div>
        <div style={{margin: '18px 30px 0', fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45}}>{ph ? 'Penghantar p-hailing' : 'Pemandu e-hailing · tahap median'} · Kiraan Paksi</div>
      </Phone>
    </AbsoluteFill>
  );
};

// ---------- L08: savings and financing ----------
export const PERKS = {ring: [0.8, 2.6], life: 2.8, bank: 4.6} as const;
export const Perks: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const ring = smooth(t, PERKS.ring[0], PERKS.ring[1]);
  const R = 70;
  const L = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <Phone {...PH} k={ease(t, 0, 0.7)} tilt={-6 + 3 * smooth(t, 0, 9)}>
        <AppHeader sub="Simpanan & pembiayaan" title="Untuk masa depan" />
        <AppCard k={ease(t, 0.5, 0.9)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <svg width={150} height={150} viewBox="0 0 170 170" style={{flex: 'none'}}>
              <circle cx={85} cy={85} r={R} fill="none" stroke="#262522" strokeWidth={16} />
              <circle cx={85} cy={85} r={R} fill="none" stroke={ACCENT} strokeWidth={16} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - ring)} transform="rotate(-90 85 85)" />
              <text x={85} y={82} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} fill="#F2F1EC">{rm(600 * ring)}</text>
              <text x={85} y={110} textAnchor="middle" fontFamily={MONO} fontSize={16} fill="#8C8C88">SETAHUN</text>
            </svg>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink, lineHeight: 1.1}}>Padanan simpanan KWSP</div>
          </div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 21, color: C.mid, marginTop: 10}}>untuk pemandu e-hailing & penghantar p-hailing</div>
          <div style={{marginTop: 10, display: 'inline-block', background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 19, padding: '4px 10px', transform: `scale(${pop(t, PERKS.life, PERKS.life + 0.3)})`, transformOrigin: '0 50%'}}>maks RM6,000 seumur hidup</div>
        </AppCard>
        <AppCard k={ease(t, PERKS.bank, PERKS.bank + 0.45)} hot>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase'}}>BSN & Agrobank</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, color: ACCENT, letterSpacing: -1.5, lineHeight: 1.05, marginTop: 4}}>RM270 juta</div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.ink, marginTop: 4}}>pembiayaan untuk berniaga & beli rumah pertama</div>
        </AppCard>
      </Phone>
    </AbsoluteFill>
  );
};

// ---------- L09: not final yet ----------
const STEPS = [
  {done: true, label: 'Akta Pekerja Gig 2025 berkuat kuasa', when: '31 Mac 2026', at: 2.4},
  {done: true, label: 'Majlis Perundingan Gig mula bermesyuarat', when: 'April 2026', at: 3.4},
  {done: false, label: 'Kadar pendapatan minimum muktamad', when: 'awal 2027', at: 4.6},
];
export const STEP_AT = STEPS.map((s) => s.at);
export const Status: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const file = 'malaymail_grab_tambang_2026-10-10.jpg';
  return (
    <AbsoluteFill>
      <ScreenshotCard src={`shared/assets/${file}`} credit={lic[file].credit} k={ease(t, 0.4, 0.85)} x={72} y={720} w={720} ratio={165 / 790} rotate={-1.2} />
      <div style={{position: 'absolute', left: 72, top: 960, width: W - 144, ...GLASS, padding: '20px 24px', boxSizing: 'border-box', opacity: ease(t, 2.0, 2.4)}}>
        {STEPS.map((s) => {
          const k = ease(t, s.at, s.at + 0.4);
          const pulse = s.done ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 3));
          return (
            <div key={s.label} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderTop: s.at === STEPS[0].at ? 'none' : `1px solid ${C.line}`, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
              <div style={{width: 46, height: 46, borderRadius: 23, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: s.done ? C.ink : 'transparent', border: `3px solid ${s.done ? C.ink : ACCENT}`, opacity: pulse}}>
                {s.done ? (
                  <svg width={26} height={26} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#050505" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : (
                  <div style={{width: 14, height: 14, borderRadius: 7, background: ACCENT}} />
                )}
              </div>
              <div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.15}}>{s.label}</div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 20, color: s.done ? C.mid : ACCENT, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{s.when}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- L10: the drivers' association ----------
const POINTS = [
  {head: 'Paling penting', body: 'bantuan kos insurans kenderaan yang semakin membebankan', at: 2.2},
  {head: 'Harapan', body: 'pelaksanaan ambil kira kos operasi berbeza ikut lokasi & jenis perkhidmatan', at: 3.8},
];
export const POINT_AT = POINTS.map((p) => p.at);
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const file = 'bernama_prgm_2026-10-09.jpg';
  return (
    <AbsoluteFill>
      <ScreenshotCard src={`shared/assets/${file}`} credit={lic[file].credit} k={ease(t, 0.4, 0.85)} x={72} y={690} w={820} ratio={164 / 765} rotate={-1.2} />
      {POINTS.map((p, i) => {
        const k = ease(t, p.at, p.at + 0.45);
        return k > 0 ? (
          <div key={p.head} style={{position: 'absolute', left: 72 + i * 40, top: 940 + i * 190, width: W - 144 - 40, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * 60}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 18, padding: '3px 10px', textTransform: 'uppercase'}}>PRGM · {p.head}</div>
            </div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, marginTop: 10, lineHeight: 1.2}}>{p.body}</div>
          </div>
        ) : null;
      })}
      <div style={{position: 'absolute', left: 72, top: 1320, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 4.4, 4.8)}}>Persatuan Rakan Grab Malaysia · kenyataan 9 Okt 2026 (Bernama)</div>
    </AbsoluteFill>
  );
};

