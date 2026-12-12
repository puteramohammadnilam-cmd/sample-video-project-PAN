import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {BLOC_FILL, BlocSwatch} from './Board';
import {Bloc} from './seats';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

const Shot: React.FC<{file: string; x: number; y: number; w: number; k: number; rotate?: number}> = ({file, x, y, w, k, rotate = -1}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 60}px) rotate(${rotate * k}deg)`}}>
      <Img src={staticFile(`shared/assets/${file}`)} style={{width: w, display: 'block', border: `2px solid ${C.ink}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}} />
      <div style={{fontFamily: MONO, fontSize: 13, color: C.mid, marginTop: 5, textTransform: 'uppercase'}}>{lic[file].credit}</div>
    </div>
  ) : null;

// ---------- L07: July — up to seven appointed assemblymen; PH leaves the state government ----------
export const NOM = {seats: 0.3, plus7: 1.6, vote: 2.8, exit: 4.4, why: 5.6} as const;
export const Nominated: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const plus = ease(t, NOM.plus7, NOM.plus7 + 0.6);
  const vote = ease(t, NOM.vote, NOM.vote + 0.4);
  const exit = pop(t, NOM.exit, NOM.exit + 0.3);
  const cell = 62;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 700, fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 0.1, 0.4)}}>DUN Melaka: 28 dipilih rakyat</div>
      {Array.from({length: 35}, (_, i) => {
        const ghost = i >= 28;
        const k = ghost ? ease(t, NOM.plus7 + (i - 28) * 0.08, NOM.plus7 + (i - 28) * 0.08 + 0.3) : ease(t, NOM.seats + i * 0.025, NOM.seats + i * 0.025 + 0.25);
        const col = i % 12;
        const row = Math.floor(i / 12);
        return k > 0 ? <div key={i} style={{position: 'absolute', left: 72 + col * (cell + 16), top: 740 + row * (cell + 16), width: cell, height: cell, borderRadius: cell / 2, boxSizing: 'border-box', opacity: k, transform: `scale(${0.5 + 0.5 * k})`, ...(ghost ? {border: `3px dashed ${ACCENT}`, background: 'rgba(255,176,0,0.08)'} : {background: C.ink})}} /> : null;
      })}
      {plus > 0 ? <div style={{position: 'absolute', right: 72, top: 690, opacity: plus, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: ACCENT}}>+ sehingga 7 dilantik</div> : null}
      {vote > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144, ...GLASS, padding: '14px 20px', boxSizing: 'border-box', opacity: vote, display: 'flex', alignItems: 'center', gap: 28}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 78, color: C.ink, letterSpacing: -2}}>23<span style={{color: C.mid}}>–</span>5</div>
          <div style={{fontFamily: MONO, fontSize: 17, color: C.ink, textTransform: 'uppercase', lineHeight: 1.45}}>Pindaan Perlembagaan negeri lulus · 14 Jul 2026<br /><span style={{color: ACCENT}}>Kesemua 5 ADUN PH menentang</span></div>
        </div>
      ) : null}
      {exit > 0 ? (
        <div style={{position: 'absolute', left: W / 2, top: 1215, transform: `translate(-50%, 0) rotate(-3deg) scale(${1.5 - 0.5 * exit})`, opacity: Math.min(1, exit * 1.5), border: `4px solid ${ACCENT}`, color: ACCENT, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '4px 16px', whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.6)'}}>PH KELUAR KERAJAAN NEGERI</div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1320, width: W - 144, fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45, opacity: ease(t, NOM.why, NOM.why + 0.4)}}>
        Ab Rauf Yusoh: untuk pakar, wanita, belia, Orang Asli & minoriti · janji manifesto BN 2021<br />DAP keluar 14 Jul · PH sahkan 17 Jul
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: the arithmetic — two claims, one board of 28 ----------
export const CLAIM = {bn: 0.6, ph: 2.0, overlap: 3.6, quotes: 4.8} as const;
export const Claims: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const w = W - 144;
  const cw = w / 28;
  const bn = smooth(t, CLAIM.bn, CLAIM.bn + 1.0);
  const ph = smooth(t, CLAIM.ph, CLAIM.ph + 1.0);
  const ov = pop(t, CLAIM.overlap, CLAIM.overlap + 0.3);
  const q = (i: number) => ease(t, CLAIM.quotes + i * 0.5, CLAIM.quotes + i * 0.5 + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 700, width: w, fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between', opacity: ease(t, 0.1, 0.4)}}>
        <span>28 kerusi</span><span>Sasaran, setakat 10 Okt</span>
      </div>
      <div style={{position: 'absolute', left: 72, top: 740, width: w, height: 70, display: 'flex', gap: 3}}>
        {Array.from({length: 28}, (_, i) => <div key={i} style={{flex: 1, border: `2px solid ${C.dim}`, opacity: ease(t, 0.1 + i * 0.01, 0.3 + i * 0.01)}} />)}
      </div>
      {/* BN claim fills from the left, PH's (18 at least) from the right */}
      <div style={{position: 'absolute', left: 72, top: 830, width: 21 * cw * bn, height: 70, boxSizing: 'border-box', ...BLOC_FILL.BN, display: 'flex', alignItems: 'center', paddingLeft: 14, overflow: 'hidden'}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, whiteSpace: 'nowrap'}}>BN · 21</span>
      </div>
      <div style={{position: 'absolute', left: 72 + w - 18 * cw * ph, top: 920, width: 18 * cw * ph, height: 70, boxSizing: 'border-box', ...BLOC_FILL.PH, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 14, overflow: 'hidden'}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, whiteSpace: 'nowrap', textShadow: '0 2px 6px #000'}}>PH · 18–21</span>
      </div>
      <div style={{position: 'absolute', left: 72 + w - 21 * cw * ph, top: 920, width: 3 * cw * ph, height: 70, boxSizing: 'border-box', border: `2px dashed ${C.mid}`, opacity: ph}} />
      {ov > 0 ? (
        <>
          <div style={{position: 'absolute', left: 72 + 10 * cw, top: 822, width: 11 * cw, height: 176, border: `4px solid ${ACCENT}`, boxShadow: '0 0 40px rgba(255,176,0,0.45)', opacity: Math.min(1, ov * 1.5)}} />
          <div style={{position: 'absolute', left: 72, top: 1020, width: w, opacity: Math.min(1, ov * 1.5), transform: `scale(${1.2 - 0.2 * ov})`, transformOrigin: '0 0'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: ACCENT, letterSpacing: -1.5, lineHeight: 1}}>11 hingga 14 kerusi bertindih</div>
            <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, marginTop: 8, textTransform: 'uppercase'}}>Kiraan Paksi: 21 + 18 − 28 = 11 · 21 + 21 − 28 = 14 · jika tiada persetujuan</div>
          </div>
        </>
      ) : null}
      {[
        {who: 'Ab Rauf Yusoh, pengerusi BN Melaka · Ogos 2026', what: 'BN mahu pertahan kesemua 21 kerusinya; itu had rundingan'},
        {who: 'Amirudin Shari, pengarah pilihan raya PH · 8 Okt', what: 'PH hampir pasti bertanding 18 hingga 21 kerusi; 28 sedang dipertimbang'},
      ].map((x, i) => (
        <div key={i} style={{position: 'absolute', left: 72, top: 1180 + i * 108, width: W - 144, opacity: q(i), transform: `translateX(${(1 - q(i)) * 30}px)`, borderLeft: `4px solid ${i === 0 ? '#E8E6DE' : C.mid}`, paddingLeft: 16}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1.2}}>{x.what}</div>
          <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 6, textTransform: 'uppercase'}}>{x.who}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- L09: PAS leans to BN; PN can't use its own logo ----------
export const PN_AT = {hadi: 0.5, logo: 2.6, stamp: 3.4, court: 4.6} as const;
export const PnScene: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const hadi = ease(t, PN_AT.hadi, PN_AT.hadi + 0.4);
  const logo = ease(t, PN_AT.logo, PN_AT.logo + 0.4);
  const stamp = pop(t, PN_AT.stamp, PN_AT.stamp + 0.3);
  const court = ease(t, PN_AT.court, PN_AT.court + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 700, width: W - 144, ...GLASS, padding: '16px 20px', boxSizing: 'border-box', opacity: hadi, transform: `translateY(${(1 - hadi) * 24}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>Abdul Hadi Awang, presiden PAS · 2 Okt 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.25, marginTop: 6}}>Kebanyakan pimpinan BN setuju bekerjasama dengan PAS. Pilihan di tangan BN, tetapi PAS akan <span style={{color: ACCENT}}>usaha pastikan PH kalah</span>.</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 930, width: 300, height: 300, opacity: logo, border: `4px dashed ${C.mid}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.mid, textAlign: 'center', lineHeight: 1.4}}>LOGO<br />PERIKATAN<br />NASIONAL</div>
        {stamp > 0 ? <div style={{position: 'absolute', left: 150, top: 150, transform: `translate(-50%, -50%) rotate(-14deg) scale(${1.7 - 0.7 * stamp})`, opacity: Math.min(1, stamp * 1.5), border: `4px solid ${ACCENT}`, color: ACCENT, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '2px 12px', background: 'rgba(5,5,5,0.7)', whiteSpace: 'nowrap'}}>DIGANTUNG</div> : null}
      </div>
      <div style={{position: 'absolute', left: 410, top: 940, width: W - 72 - 410, opacity: logo}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, lineHeight: 1.15}}>Perintah gantung ROS, 23 Sep</div>
        <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, marginTop: 8, textTransform: 'uppercase', lineHeight: 1.45}}>PN tidak boleh guna nama & logo gabungan dalam PRN Melaka · PAS boleh guna logo sendiri</div>
      </div>
      {court > 0 ? (
        <div style={{position: 'absolute', left: 410, top: 1110, opacity: court, display: 'flex', gap: 16, alignItems: 'center'}}>
          <div style={{width: 92, border: `3px solid ${ACCENT}`, textAlign: 'center'}}>
            <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 15, padding: '2px 0'}}>OKT</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: C.ink, lineHeight: 1.2}}>13</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.ink, textTransform: 'uppercase', lineHeight: 1.45}}>Mahkamah Tinggi dengar<br />permohonan semakan<br />kehakiman PN</div>
        </div>
      ) : null}
      <Shot file="bernama_pn_court_2026-10.jpg" x={72} y={1290} w={W - 144} k={ease(t, 5.4, 5.8)} />
    </AbsoluteFill>
  );
};

// ---------- L10: three ways it can go ----------
const SCEN: {pair: Bloc[]; solo?: boolean; title: string; like: string}[] = [
  {pair: ['BN', 'PH'], title: 'BN bersama PH', like: 'Seperti kerajaan perpaduan di Putrajaya'},
  {pair: ['BN', 'PN'], title: 'BN bersama PN', like: 'Seperti Negeri Sembilan, Ogos 2026'},
  {pair: ['BN', 'PH', 'PN'], solo: true, title: 'Semua bertanding sendiri', like: 'Seperti Johor 2026 dan Melaka 2021'},
];
export const SCEN_AT = SCEN.map((_, i) => 0.5 + i * 1.1);
export const Scenarios: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {SCEN.map((s, i) => {
        const k = ease(t, SCEN_AT[i], SCEN_AT[i] + 0.45);
        return (
          <div key={s.title} style={{position: 'absolute', left: 72, top: 700 + i * 200, width: W - 144, height: 176, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', opacity: k, transform: `translateX(${(1 - k) * 60}px)`, display: 'flex', alignItems: 'center', gap: 26}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: ACCENT, width: 54}}>{String.fromCharCode(65 + i)}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, width: 300}}>
              {s.pair.map((b, j) => (
                <React.Fragment key={b}>
                  {j > 0 ? <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: s.solo ? C.mid : C.ink}}>{s.solo ? '|' : '+'}</span> : null}
                  <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><BlocSwatch bloc={b} size={52} /><span style={{fontFamily: MONO, fontSize: 16, color: C.ink}}>{b}</span></span>
                </React.Fragment>
              ))}
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, lineHeight: 1.1}}>{s.title}</div>
              <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 8, textTransform: 'uppercase', lineHeight: 1.35}}>{s.like}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1320, width: W - 144, fontFamily: MONO, fontSize: 17, color: C.ink, textTransform: 'uppercase', opacity: ease(t, 4.2, 4.6)}}>
        Jawapan muktamad: paling lewat <span style={{color: ACCENT}}>31 Okt</span>, hari penamaan calon
      </div>
    </AbsoluteFill>
  );
};
