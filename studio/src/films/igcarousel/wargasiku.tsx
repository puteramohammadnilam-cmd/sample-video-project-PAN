import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';
import {ASK, REMAND_STATUS} from '../radar/wargasiku/Beats';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 15, 9, 15, 9, 8];

// IG carousel, RADAR 3 ditahan, disyaki serang lelaki 62 tahun selepas kemalangan, Kuala Terengganu (25 Nov 2026).
// ALLEGATION ONLY: disyaki, dipercayai, kata polis, BELUM DIDAKWA; never three attackers; no suspect ages on the slides
// (caption only); no video frame; no "hidung patah". Real map + the film's road diagram (ILUSTRASI) + police text only.
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const KICK = 'Kuala Terengganu';
const POLICE = 'KATA POLIS, 24 NOV';

/** 1, cover: landed map with the pin, headline static from frame 0 */
export const IgWargasiku1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('ig/wargasiku/map1.jpg')} style={{width: 1080, height: 600, objectFit: 'cover', transform: `scale(${1.02 + 0.06 * drift}) translateX(${-14 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Keselamatan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{`${KICK}, Isnin 23 Nov`}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{color: AMBER}}>3 lelaki ditahan,</div>
          <div>kes serang lelaki 62 tahun</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Selepas kemalangan dua kereta, kata polis.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgWargasiku2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa yang berlaku, ikut', 'masa.']} size={34} gap={36} railH={700}
    rows={[
      {date: 'ISNIN 23 NOV, KIRA-KIRA 5 PTG', text: 'Sebuah Perodua Alza dipercayai melanggar belakang sebuah Skoda di Lorong Ikhwan, Jalan Pasir Panjang.', src: POLICE},
      {date: 'SELEPAS ITU', text: 'Suami pemandu Skoda, 62 tahun, keluar memeriksa kereta. Polis kata dia diserang dengan tumbukan, siku dan tendangan.', src: POLICE},
      {date: 'SELASA 24 NOV', text: 'Tiga lelaki ditahan.', src: POLICE},
      {date: 'RABU 25 NOV', text: REMAND_STATUS, src: POLICE},
    ]}
  />
);

/** 3, the film's road diagram (ILUSTRASI) on the real map, slow push-in */
export const IgWargasiku3: React.FC = () => {
  const t = useT();
  const k = prog(t, 0.2, 0.9);
  const push = 1.0 + 0.04 * prog(t, 0, DUR[2], CAMERA);
  const W = 920;
  const H = Math.round((W * 380) / 790);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{`${KICK}, ikut kenyataan polis`}</Kick>
        <H2 lines={['Kemalangan dua kereta,', 'kemudian serangan.']} />
      </div>
      <div style={{position: 'absolute', left: (1080 - W) / 2, top: 470, width: W, height: H, overflow: 'hidden', opacity: k, border: '2px solid #2A2A27'}}>
        <Img src={staticFile('ig/wargasiku/diagram.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
      </div>
      <Rise at={0.8} dy={14} style={{position: 'absolute', left: P, right: P, top: 470 + H + 26}}>
        <p style={{margin: 0, fontSize: 34, lineHeight: 1.35}}>Polis kata dia diserang individu dari Alza itu. Dia cedera di muka dan dirawat di hospital.</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 1.6, 2.2)}}>ILUSTRASI. SUMBER: {POLICE}</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgWargasiku4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick={`${KICK}, setakat 24 Nov`} title={['Status kes', 'setakat ini.']}
    note="SUMBER: POLIS DAERAH KUALA TERENGGANU, 24 NOV"
    rows={[
      {chip: 'ok', label: 'DITAHAN', text: 'Tiga lelaki ditahan oleh polis.'},
      {chip: 'ok', label: 'SEKSYEN 325', text: 'Kes disiasat bawah Seksyen 325 Kanun Keseksaan: sengaja menyebabkan kecederaan parah.'},
      {chip: 'claim', label: 'JIKA SABIT', text: 'Penjara sehingga 7 tahun dan boleh didenda.'},
      {chip: 'no', label: 'BELUM DIDAKWA', text: 'Belum ada pertuduhan di mahkamah.'},
    ]}
  />
);

/** 5, the useful slide to save: what police ask drivers to do after a crash */
export const IgWargasiku5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{`${KICK}, nasihat polis`}</Kick>
        <H2 lines={['Selepas', 'kemalangan:']} />
        <Rise at={0.3} dy={26} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontWeight: 800, fontSize: 64, lineHeight: 1.1, color: AMBER}}>Jangan bertindak sendiri.</div>
          </div>
        </Rise>
        <Rise at={0.9} dy={20} style={{marginTop: 24}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '26px 36px'}}>
            <div style={{fontWeight: 700, fontSize: 48, lineHeight: 1.15}}>Serahkan pertikaian kepada pihak berkuasa.</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slide ini.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>SUMBER: KETUA POLIS DAERAH KUALA TERENGGANU, 24 NOV</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgWargasiku6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={76}
    lines={['Apa patut pemandu', 'buat dahulu selepas', <span key="k" style={{color: AMBER}}>berlaku kemalangan?</span>]}
    note="Kongsi pendapat anda di ruang komen."
    sources="SUMBER: KETUA POLIS DAERAH KUALA TERENGGANU (SINAR HARIAN, KOSMO, 24 NOV). AKTA 574: AGC."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

// the close slide's question must match the film's ASK word for word
if (`Apa patut pemandu buat dahulu selepas berlaku kemalangan?` !== ASK) throw new Error('IG close slide question out of sync with the film ASK');

export const IG_WARGASIKU = [IgWargasiku1, IgWargasiku2, IgWargasiku3, IgWargasiku4, IgWargasiku5, IgWargasiku6];
