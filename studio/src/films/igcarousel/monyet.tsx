import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 14, 8, 13, 9, 8];

// IG carousel, RADAR Bayi 5 bulan cedera, monyet liar, Sungai Buloh (25 Nov 2026). SENSITIVE: injured minor.
// No name, no parents' details, no photo of the family or house, no kampung name (B3), no wound description beyond "cedera di muka".
// Real map (district level, area ring) + the film's floor plan (ILUSTRASI) only. Facts: research/plan_monyet.md.
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const KICK = 'Sungai Buloh, Selangor';
const POLICE = 'KATA POLIS, 24 NOV';
// ONE constant for the status: update here and in the film's STATUS together.
const STATUS = 'Keadaan terkini bayi itu belum dimaklumkan.';

/** 1, cover: landed map with the area ring, headline static from frame 0 */
export const IgMonyet1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('ig/monyet/map1.jpg')} style={{width: 1080, height: 600, objectFit: 'cover', transform: `scale(${1.02 + 0.06 * drift}) translateX(${-14 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#HidupanLiar</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{`${KICK}, Ahad 22 Nov`}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Bayi 5 bulan cedera,</div>
          <div style={{color: AMBER}}>dipercayai diserang monyet liar</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Monyet dipercayai masuk melalui tingkap terbuka, kata polis.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgMonyet2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa yang berlaku, ikut', 'masa.']} size={36} gap={40} railH={660}
    rows={[
      {date: 'AHAD 22 NOV, KIRA-KIRA 8.18 MLM', text: 'Bayi tidur dalam buaian di ruang tamu, ibunya di dapur. Ibu terdengar jeritan dan dapati seekor monyet dekat bayinya.', src: POLICE},
      {date: 'SELEPAS KEJADIAN', text: 'Bayi itu dibawa ke Hospital Sungai Buloh. Polis rujuk kes ini kepada Perhilitan.', src: POLICE},
      {date: 'SELASA 24 NOV', text: 'Pegawai Perhilitan Daerah Petaling bertemu bapa bayi itu.', src: 'PERHILITAN, MELALUI SINAR HARIAN'},
    ]}
  />
);

/** 3, the film's floor plan (ILUSTRASI): route in and out the same window, slow push-in */
export const IgMonyet3: React.FC = () => {
  const t = useT();
  const k = prog(t, 0.2, 0.9);
  const push = 1.0 + 0.04 * prog(t, 0, DUR[2], CAMERA);
  const W = 920;
  const H = Math.round((W * 390) / 788);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{`${KICK}, ikut kenyataan polis`}</Kick>
        <H2 lines={['Masuk dan keluar', 'tingkap yang sama.']} />
      </div>
      <div style={{position: 'absolute', left: (1080 - W) / 2, top: 470, width: W, height: H, overflow: 'hidden', opacity: k, border: '2px solid #2A2A27'}}>
        <Img src={staticFile('ig/monyet/plan.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
      </div>
      <Rise at={0.8} dy={14} style={{position: 'absolute', left: P, right: P, top: 470 + H + 26}}>
        <p style={{margin: 0, fontSize: 34, lineHeight: 1.35}}>Monyet itu dipercayai masuk melalui tingkap yang terbuka, dan lari melalui tingkap yang sama.</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 1.6, 2.2)}}>ILUSTRASI. SUMBER: {POLICE}</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgMonyet4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick={`${KICK}, setakat 24 Nov`} title={['Apa yang sudah', 'disahkan.']}
    note="SUMBER: POLIS DAN PERHILITAN, 24 NOV"
    rows={[
      {chip: 'ok', label: 'KATA POLIS', text: 'Bayi itu cedera di muka dan dibawa ke Hospital Sungai Buloh.'},
      {chip: 'ok', label: 'DIRUJUK', text: 'Polis rujuk kes ini kepada Perhilitan.'},
      {chip: 'claim', label: 'DICADANG', text: 'Perhilitan cadang operasi tangkap monyet liar di kawasan itu, Rabu 25 Nov hingga Selasa 1 Dis.'},
      {chip: 'no', label: 'BELUM DIMAKLUMKAN', text: STATUS},
    ]}
  />
);

/** 5, the useful slide to save: Perhilitan hotline */
export const IgMonyet5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{`${KICK}, simpan nombor ini`}</Kick>
        <H2 lines={['Nampak monyet liar', 'dekat rumah?']} />
        <Rise at={0.3} dy={26} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 38, lineHeight: 1.3}}>Hubungi talian Perhilitan</div>
            <div style={{fontWeight: 800, fontSize: 118, color: AMBER, letterSpacing: -3, lineHeight: 1.05}}>1-800-88-5151</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slide ini.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>SUMBER: WILDLIFE.GOV.MY</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgMonyet6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={['Keadaan bayi itu', <span key="k" style={{color: AMBER}}>belum dimaklumkan.</span>]}
    note="Perhilitan cadang operasi tangkap monyet liar dari 25 Nov hingga 1 Dis."
    sources="SUMBER: POLIS DAERAH SUNGAI BULOH (SINAR HARIAN, UTUSAN, 24 NOV), PERHILITAN (SINAR HARIAN, 24 NOV)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_MONYET = [IgMonyet1, IgMonyet2, IgMonyet3, IgMonyet4, IgMonyet5, IgMonyet6];
