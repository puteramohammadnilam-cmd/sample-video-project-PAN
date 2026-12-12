import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop} from '../../components/lab/hud';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

// ---------- L07: DNAA for VIPs by year (Dewan Rakyat answer to Tumpat, via Utusan 25 Feb 2025) ----------
// 2022 is not listed in the report; the listed years already add up to the stated total of 18.
const YEARS: [number, number][] = [[2018, 2], [2019, 3], [2020, 5], [2021, 1], [2022, 0], [2023, 5], [2024, 2]];
export const YEAR_AT = YEARS.map((_, i) => 0.8 + i * 0.3);
export const RECENT_AT = 3.4;
const BASE = 1225;
const SLAB = 50;
export const Years: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const colW = (W - 144) / YEARS.length;
  const recent = ease(t, RECENT_AT, RECENT_AT + 0.4);
  const total = YEARS.reduce((n, [, c], i) => n + (t >= YEAR_AT[i] ? c : 0), 0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 690, opacity: ease(t, 0.2, 0.5)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 130, lineHeight: 0.95, color: ACCENT, letterSpacing: -4, fontVariantNumeric: 'tabular-nums'}}>{total}</div>
        <div style={{fontFamily: MONO, fontSize: 19, color: C.ink, textTransform: 'uppercase'}}>kes DNAA melibatkan VIP · 2018–2024</div>
      </div>
      {YEARS.map(([y, n], i) => {
        const cx = 72 + i * colW + colW / 2;
        const hot = y >= 2023;
        const k = ease(t, YEAR_AT[i], YEAR_AT[i] + 0.3);
        return (
          <React.Fragment key={y}>
            {Array.from({length: n}, (_, j) => {
              const d = ease(t, YEAR_AT[i] + j * 0.07, YEAR_AT[i] + j * 0.07 + 0.3);
              return d > 0 ? <div key={j} style={{position: 'absolute', left: cx - 50, top: BASE - (j + 1) * SLAB, width: 100, height: SLAB - 6, background: hot ? ACCENT : '#2a251c', border: `1.5px solid ${hot ? '#ffcf5a' : '#4a4231'}`, opacity: d, transform: `translateY(${(1 - d) * -70}px)`}}><div style={{position: 'absolute', left: 8, top: 6, width: 34, height: 6, background: hot ? C.bg : '#4a4231', opacity: 0.6}} /></div> : null;
            })}
            <div style={{position: 'absolute', left: cx - 50, width: 100, top: BASE - n * SLAB - 44, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: hot ? ACCENT : C.ink, opacity: k}}>{n}</div>
            <div style={{position: 'absolute', left: cx - 50, width: 100, top: BASE + 10, textAlign: 'center', fontFamily: MONO, fontSize: 19, color: hot ? ACCENT : C.mid, opacity: k}}>{y}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: BASE, width: W - 144, height: 2, background: C.dim}} />
      {recent > 0 ? (
        <div style={{position: 'absolute', left: 72 + 5 * colW + 6, width: 2 * colW - 12, top: BASE - 5 * SLAB - 110, opacity: recent}}>
          <div style={{background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 28, padding: '4px 10px', textAlign: 'center'}}>7 sejak 2023</div>
          <div style={{height: 14, borderLeft: `3px solid ${ACCENT}`, borderRight: `3px solid ${ACCENT}`, borderTop: `3px solid ${ACCENT}`, marginTop: 8}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1300, width: W - 144, fontFamily: MONO, fontSize: 15, lineHeight: 1.5, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 4.2, 4.6)}}>
        VIP: kerabat diraja, pemimpin politik, hakim, pegawai kanan kerajaan (Pekeliling Ketua Pendaftar 1/2012)<br />2022: tiada kes disenaraikan · jawapan kepada Ahli Parlimen Tumpat
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: the two best-known cases ----------
type Step = {when: string; what: string; at: number; tone: 'ink' | 'amber' | 'open'};
const Pipeline: React.FC<{t: number; steps: Step[]}> = ({t, steps}) => (
  <div style={{display: 'flex', gap: 10, marginTop: 14}}>
    {steps.map((s, i) => {
      const k = ease(t, s.at, s.at + 0.35);
      const amber = s.tone === 'amber';
      return (
        <div key={i} style={{flex: 1, opacity: k, transform: `translateX(${(1 - k) * 24}px)`, background: amber ? ACCENT : 'transparent', border: `2px ${s.tone === 'open' ? 'dashed' : 'solid'} ${amber ? ACCENT : s.tone === 'open' ? C.mid : C.ink}`, padding: '8px 10px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: MONO, fontSize: 15, color: amber ? C.bg : C.mid, textTransform: 'uppercase'}}>{s.when}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 23, lineHeight: 1.15, color: amber ? C.bg : C.ink, marginTop: 2}}>{s.what}</div>
        </div>
      );
    })}
  </div>
);
const Case: React.FC<{t: number; top: number; photo: string; name: string; detail: string; steps: Step[]; note?: string; k: number}> = ({t, top, photo, name, detail, steps, note, k}) => (
  <div style={{position: 'absolute', left: 72, top, width: W - 144, opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{display: 'flex', gap: 22}}>
      <div style={{flex: 'none', width: 170}}>
        <Img src={staticFile(`shared/assets/${photo}`)} style={{width: 170, height: 210, objectFit: 'cover', objectPosition: '50% 15%', filter: 'grayscale(1) contrast(1.1)', border: `2px solid ${C.ink}`, display: 'block'}} />
        <div style={{fontFamily: MONO, fontSize: 11, color: C.mid, marginTop: 6, lineHeight: 1.3, textTransform: 'uppercase'}}>{lic[photo].credit}</div>
      </div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, color: C.ink, letterSpacing: -1, lineHeight: 1}}>{name}</div>
        <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, marginTop: 8, textTransform: 'uppercase', lineHeight: 1.4}}>{detail}</div>
        <Pipeline t={t} steps={steps} />
        {note ? <div style={{fontFamily: MONO, fontSize: 15, color: ACCENT, marginTop: 10, textTransform: 'uppercase', opacity: ease(t, steps[steps.length - 1].at + 0.4, steps[steps.length - 1].at + 0.8)}}>{note}</div> : null}
      </div>
    </div>
  </div>
);
export const CASE_AT = {a: 0.3, nfa: 2.0, b: 4.4} as const;
export const Cases: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Case
        t={t}
        top={690}
        k={ease(t, CASE_AT.a, CASE_AT.a + 0.4)}
        photo="zahid_2015_usembassy_pd.jpg"
        name="Ahmad Zahid Hamidi"
        detail="47 pertuduhan · pecah amanah, rasuah, pengubahan wang · Yayasan Akalbudi"
        steps={[
          {when: '2022', what: 'Dipanggil membela diri', at: 0.7, tone: 'ink'},
          {when: '4 Sep 2023', what: 'DNAA', at: 1.3, tone: 'amber'},
          {when: '8 Jan 2026', what: 'Tiada tindakan lanjut', at: CASE_AT.nfa, tone: 'ink'},
        ]}
        note="Azalina, 8 Okt: kes masih dalam pertimbangan mahkamah"
      />
      <div style={{position: 'absolute', left: 72 + 192, top: 1010, opacity: ease(t, 2.6, 3.0)}}>
        <Img src={staticFile('shared/assets/vibes_zahid_nfa_2026-01-08.jpg')} style={{width: 744, display: 'block', border: `2px solid ${C.ink}`}} />
        <div style={{fontFamily: MONO, fontSize: 13, color: C.mid, marginTop: 4, textTransform: 'uppercase'}}>{lic['vibes_zahid_nfa_2026-01-08.jpg'].credit}</div>
      </div>
      <Case
        t={t}
        top={1130}
        k={ease(t, CASE_AT.b, CASE_AT.b + 0.4)}
        photo="najib_2011_fco_ogl.jpg"
        name="Najib Razak"
        detail="3 pertuduhan pengubahan wang · RM27 juta · SRC"
        steps={[
          {when: '2019', what: 'Didakwa', at: 4.8, tone: 'ink'},
          {when: '20 Jun 2025', what: 'DNAA: pendakwaan belum sedia', at: 5.4, tone: 'amber'},
          {when: 'Seterusnya', what: 'Terpulang kepada pendakwaan', at: 6.0, tone: 'open'},
        ]}
      />
      <div style={{position: 'absolute', left: 72, top: 1430, width: W - 144, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 6.6, 7.0)}}>
        Jawapan Parlimen tidak menamakan 12 ahli politik itu · contoh daripada laporan mahkamah · NST, 20 Jun 2025
      </div>
    </AbsoluteFill>
  );
};

// ---------- L09: the promised fix — separating the Attorney-General and the Public Prosecutor ----------
const STEPS = [
  {when: 'Feb 2026', what: 'Bacaan kali pertama', state: 'done'},
  {when: 'Mac 2026', what: 'Dirujuk ke Jawatankuasa Pilihan Khas', state: 'done'},
  {when: '14 Jul 2026', what: 'Bacaan kedua ditangguh', state: 'stop'},
  {when: 'Okt 2026', what: 'Majlis Raja-Raja (dijangka)', state: 'wait'},
  {when: '?', what: 'Bacaan kedua & ketiga', state: 'wait'},
] as const;
export const STEP_AT = STEPS.map((_, i) => 1.2 + i * 0.5);
export const VOTE_AT = 4.6;
export const Reform: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const head = ease(t, 0.2, 0.6);
  const vote = ease(t, VOTE_AT, VOTE_AT + 0.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 690, width: W - 144, ...GLASS, padding: '14px 20px', boxSizing: 'border-box', opacity: head}}>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>RUU pindaan Perlembagaan · pengasingan peranan</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1.25, marginTop: 4}}>Pendakwa Raya bebas berkuasa <span style={{color: ACCENT}}>memulakan, menjalankan atau menghentikan</span> pendakwaan. Peguam Negara hanya menasihati kerajaan.</div>
      </div>
      <div style={{position: 'absolute', left: 104, top: 880, width: 4, height: 4 * 92 * ease(t, 1.0, 3.4), background: C.dim}} />
      {STEPS.map((s, i) => {
        const k = ease(t, STEP_AT[i], STEP_AT[i] + 0.35);
        const stop = s.state === 'stop';
        const done = s.state === 'done';
        return (
          <div key={i} style={{position: 'absolute', left: 72, top: 862 + i * 92, display: 'flex', alignItems: 'center', gap: 22, opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
            <div style={{width: 68, display: 'flex', justifyContent: 'center'}}>
              {stop ? (
                <div style={{width: 40, height: 40, background: ACCENT, display: 'flex', gap: 6, alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * pop(t, STEP_AT[i], STEP_AT[i] + 0.3)})`}}>
                  <div style={{width: 7, height: 20, background: C.bg}} /><div style={{width: 7, height: 20, background: C.bg}} />
                </div>
              ) : (
                <div style={{width: 26, height: 26, borderRadius: 13, background: done ? C.ink : C.bg, border: `3px ${done ? 'solid' : 'dashed'} ${done ? C.ink : C.mid}`}} />
              )}
            </div>
            <div>
              <div style={{fontFamily: MONO, fontSize: 16, color: stop ? ACCENT : C.mid, textTransform: 'uppercase'}}>{s.when}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: stop ? ACCENT : done ? C.ink : C.mid}}>{s.what}</div>
            </div>
          </div>
        );
      })}
      {vote > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1340, width: W - 144, opacity: vote}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 17, color: C.ink, textTransform: 'uppercase'}}>
            <span>Perlu dua pertiga Dewan Rakyat</span>
            <span style={{color: ACCENT}}>148 / 222 undi</span>
          </div>
          <div style={{position: 'relative', height: 26, marginTop: 8, background: '#1c1c1a', border: `1px solid ${C.line}`}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(148 / 222) * 100 * vote}%`, background: ACCENT}} />
            <div style={{position: 'absolute', left: `${(148 / 222) * 100}%`, top: -8, bottom: -8, width: 3, background: C.ink}} />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
