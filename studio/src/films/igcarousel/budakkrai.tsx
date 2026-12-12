import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 12, 8, 10, 8];

// IG carousel, RADAR Budak hilang Kuala Krai (22 Nov 2026). SENSITIVE: missing minor.
// No name, no child photo, no village, no house location, no caregiver detail, no illustration. Real map and Bomba photo only.
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

// ONE constant for the time-stamped status: update here (and in the film's STATUS) when the child is found.
const STATUS = {
  long: 'laporan 11.11 malam Ahad',
  dial: '11.11 MLM',
  src: 'BOMBA VIA SINAR HARIAN, 22 NOV',
};
const KNOWN = `Setakat ${STATUS.long}, dia belum ditemui.`;
const APPEAL = 'Ada maklumat? Hubungi balai polis terdekat atau 999.';
const HOPE_A = 'Semoga dia ditemui';
const PHOTO_CREDIT = 'FOTO: SINAR HARIAN';
const KICK = 'Kuala Krai, Kelantan';

/** 1, cover: Kelantan with Kuala Krai district lit (no pin), headline static from frame 0 */
export const IgBudakkrai1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('ig/budakkrai/map1.jpg')} style={{width: 1080, height: 600, objectFit: 'cover', transform: `scale(${1.02 + 0.06 * drift}) translateX(${-14 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <Stamp at={2.0} style={{position: 'absolute', left: 70, top: 470, zIndex: 2}}>
        <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.8)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>DAERAH KUALA KRAI</div>
      </Stamp>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Keselamatan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{`${KICK}, 22 Nov`}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 112, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Budak 20 bulan</div>
          <div style={{color: AMBER}}>hilang</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>{KNOWN}</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgBudakkrai2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa yang berlaku, ikut', 'masa.']} size={38} gap={44} railH={640}
    rows={[
      {date: 'AHAD 22 NOV, KIRA-KIRA 4 PTG', text: 'Dia dipercayai hilang ketika bermain di halaman rumah. Keluarga mencari di sekitar rumah.', src: 'KATA BOMBA, LAPOR SINAR HARIAN'},
      {date: '6.37 PTG, PANGGILAN KECEMASAN', text: 'Bomba terima panggilan dan mula operasi mencari.', src: 'KATA BOMBA, LAPOR SINAR HARIAN'},
      {date: `${STATUS.dial}, LAPORAN SINAR HARIAN`, text: 'Setakat laporan ini, operasi mencari diteruskan.', src: STATUS.src},
    ]}
  />
);

export const IgBudakkrai3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, operasi mencari`} title={['Apa yang sudah', 'diperiksa.']}
    note={STATUS.src}
    rows={[
      {chip: 'ok', label: 'KOLAM IKAN', text: 'Sebuah kolam ikan kira-kira 50 meter dari rumah sudah dikeringkan. Dia tidak ditemui di situ.'},
      {chip: 'ok', label: 'HUTAN', text: 'Hutan berhampiran juga diperiksa.'},
      {chip: 'ok', label: 'BANTUAN', text: 'Polis dan orang awam turut membantu.'},
      {chip: 'no', label: 'BELUM DITEMUI', text: KNOWN},
    ]}
  />
);

/** 4, real Bomba photo (child cropped out), slow push-in, credit on the photo */
export const IgBudakkrai4: React.FC = () => {
  const t = useT();
  const k = prog(t, 0.2, 0.9);
  const push = 1.02 + 0.05 * prog(t, 0, DUR[3], CAMERA);
  const W = 700;
  const H = Math.round((W * 638) / 568);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{`${KICK}, operasi mencari`}</Kick>
        <H2 lines={['Operasi mencari', 'pada Ahad, 22 Nov.']} />
      </div>
      <div style={{position: 'absolute', left: P, top: 440, width: W, height: H, overflow: 'hidden', opacity: k, boxShadow: '0 18px 40px rgba(0,0,0,.55)'}}>
        <Img src={staticFile('radar/budakkrai/bomba.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '55% 60%'}} />
        <div style={{position: 'absolute', left: 14, bottom: 14, padding: '6px 14px', background: 'rgba(5,5,5,.78)', fontFamily: MONO, fontSize: 26, color: '#D8D6CC'}}>{PHOTO_CREDIT}</div>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, the useful slide to save */
export const IgBudakkrai5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{`${KICK}, anda boleh bantu`}</Kick>
        <H2 lines={['Ada maklumat?', 'Hubungi polis.']} />
        <Rise at={0.3} dy={26} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 38, lineHeight: 1.3}}>Hubungi balai polis terdekat atau</div>
            <div style={{fontWeight: 800, fontSize: 200, color: AMBER, letterSpacing: -4, lineHeight: 1.0}}>999</div>
          </div>
        </Rise>
        <Rise at={1.0} dy={20} style={{marginTop: 30}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '26px 36px'}}>
            <div style={{fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>{KNOWN}</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slide ini.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>{STATUS.src}</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgBudakkrai6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={[HOPE_A, <span key="k" style={{color: AMBER}}>selamat.</span>]}
    note={APPEAL}
    sources="SUMBER: BOMBA KUALA KRAI VIA SINAR HARIAN DAN KOSMO, 22 NOV. FOTO: SINAR HARIAN."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_BUDAKKRAI = [IgBudakkrai1, IgBudakkrai2, IgBudakkrai3, IgBudakkrai4, IgBudakkrai5, IgBudakkrai6];
