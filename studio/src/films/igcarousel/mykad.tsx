import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 19, 10, 14, 15, 8];

// IG carousel, RADAR Tanpa MyKad, dipenjara sebagai warga asing (Tawau; posted 27 Nov 2026). Same rules as the film
// (research/radar_mykad_facts.md, Fable plan + stills): no name, the charge was NOT the no-MyKad offence, police statement only
// for the penalty, no agency for the arrest, no prison name, no section number, 20 days DIKIRA PAKSI.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'MyKad, kes di Tawau';
const ASK = 'Siapa akan jelaskan 20 hari tambahan itu?';

/** 1, cover: real satellite of Tawau town (Esri), headline static from frame 0 */
export const IgMykad1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.05 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 120, width: IG.w, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile('radar/mykad/dive3.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 41%', transform: `scale(${push})`, filter: 'grayscale(1) brightness(0.8)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 55%, rgba(5,5,5,0.92) 100%)'}} />
        <div style={{position: 'absolute', left: P, top: 40, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '4px 12px', opacity: prog(t, 0.4, 0.9)}}>TAWAU, SABAH</div>
      </div>
      <Src style={{position: 'absolute', left: P, top: 690, fontSize: 26}}>IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS</Src>
      <div style={{position: 'absolute', right: P, top: 150, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Mahkamah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 750}}>
        <Kick>Tawau, Sabah, 25 Nov</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: -2}}>
          <div>Tanpa MyKad,</div>
          <div style={{color: AMBER}}>dipenjara sebagai warga asing</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Lelaki 24 tahun keluar beli roti canai. Dia sebenarnya warganegara Malaysia.</p></Rise>
        <Src style={{marginTop: 14}}>SUMBER: DAILY EXPRESS, 25 NOV</Src>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgMykad2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa yang berlaku,', 'ikut tarikh.']} size={34} gap={26} railH={700}
    rows={[
      {date: '11 OKT', text: 'Dia keluar tanpa MyKad dan ditahan, disyaki warga asing.', src: 'DAILY EXPRESS'},
      {date: '20 OKT', text: 'Di Mahkamah Sesyen, dia mengaku salah masuk Malaysia tanpa pas sah. Penjara 5 bulan, kemudian dirujuk untuk diusir.', src: 'DAILY EXPRESS. LAPORAN TIDAK NYATAKAN KENAPA DIA MENGAKU SALAH'},
      {date: '5 NOV', text: 'JPN sahkan dia warganegara Malaysia melalui cap jari.', src: 'DAILY EXPRESS'},
      {date: '25 NOV', text: 'Pendakwaan sendiri mohon semakan. Mahkamah Tinggi batalkan sabitan dan hukuman.', src: 'DAILY EXPRESS'},
    ]}
  />
);

/** 3, the 20 days: the gap on a true-scale rail */
export const IgMykad3: React.FC = () => {
  const t = useT();
  const fill = prog(t, 0.4, 1.8, CAMERA);
  const x = (d: number) => (d / 45) * (IG.w - 2 * P);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 190}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: 0.9, letterSpacing: -6, color: AMBER}}>20 hari</div>
        <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.08}}>lagi di penjara selepas JPN sahkan dia warganegara.</div>
        <div style={{position: 'relative', height: 120, marginTop: 70}}>
          <div style={{position: 'absolute', left: 0, top: 40, width: '100%', height: 6, background: '#3A3935'}} />
          <div style={{position: 'absolute', left: x(25), top: 34, width: (x(45) - x(25)) * fill, height: 18, background: AMBER}} />
          {[[0, '11 OKT'], [9, '20 OKT'], [25, '5 NOV'], [45, '25 NOV']].map(([d, l]) => (
            <div key={l as string} style={{position: 'absolute', left: Math.min(x(d as number), IG.w - 2 * P - 120), top: 70, fontFamily: MONO, fontSize: 26, color: (d as number) >= 25 ? C.ink : IG.mid}}>{l}</div>
          ))}
        </div>
        <Src style={{marginTop: 10}}>5 HINGGA 25 NOV, DIKIRA PAKSI. TARIKH: DAILY EXPRESS</Src>
        <Rise at={1.2} dy={14} style={{marginTop: 60}}>
          <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.2}}>45 hari dalam tahanan semuanya, 11 Okt hingga 25 Nov.</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 8}}>DIKIRA PAKSI</div>
        </Rise>
      </div>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

/** 4, evidence: the Daily Express report + what he was charged with */
export const IgMykad4: React.FC = () => {
  const t = useT();
  const W = IG.w - 2 * P;
  const H = Math.round((W * 683) / 1040);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{`${KICK}, laporan asal`}</Kick>
      </div>
      <div style={{position: 'absolute', left: P, top: 240, width: W, height: H, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,.6)', opacity: prog(t, 0.2, 0.7)}}>
        <Img src={staticFile('radar/mykad/de_card.png')} style={{width: '100%', height: '100%'}} />
        <div style={{position: 'absolute', left: 6, top: Math.round((438 / 683) * H) - 6, width: W - 12, height: H - Math.round((438 / 683) * H), border: `5px solid ${AMBER}`, boxSizing: 'border-box', opacity: prog(t, 0.8, 1.2)}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 250 + H, fontSize: 26}}>PETIKAN LAPORAN DAILY EXPRESS, 25 NOV</Src>
      <Rise at={1.0} dy={14} style={{position: 'absolute', left: P, right: P, top: 320 + H}}>
        <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.25}}>Dia bukan didakwa kerana tak bawa MyKad. Dia didakwa masuk Malaysia tanpa pas sah.</div>
      </Rise>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, the useful slide to save */
export const IgMykad5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, anda perlu tahu`}</Kick>
      <H2 lines={['Tak bawa MyKad,', 'apa risikonya?']} />
      <Rise at={0.3} dy={24} style={{marginTop: 36}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '26px 32px'}}>
          <div style={{fontSize: 38, lineHeight: 1.3, fontWeight: 700}}>Polis kata, keluar tanpa kad pengenalan boleh didenda hingga RM20,000, penjara hingga 3 tahun, atau kedua-duanya.</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 10}}>TIMBALAN KETUA POLIS NEGARA, 18 FEB 2021 (SAYS)</div>
        </div>
      </Rise>
      <Rise at={0.9} dy={20} style={{marginTop: 26}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '26px 32px'}}>
          <div style={{fontSize: 38, lineHeight: 1.3, fontWeight: 700}}>MyDigital ID tidak menggantikan MyKad.</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 10}}>TIMBALAN MENTERI DALAM NEGERI, DEWAN RAKYAT, 4 FEB 2026 (NST)</div>
        </div>
      </Rise>
      <Rise at={1.6} dy={16} style={{marginTop: 34}}>
        <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
          <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
          Simpan dan kongsi slide ini.
        </div>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgMykad6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={80}
    lines={['Siapa akan jelaskan', <span key="k" style={{color: AMBER}}>20 hari tambahan itu?</span>]}
    note="Setakat petang 27 Nov, kami belum jumpa kenyataan JPN, Imigresen atau polis."
    sources="SUMBER: DAILY EXPRESS (25, 26 NOV), THE RAKYAT POST (27 NOV), SAYS (2021), NST (FEB 2026)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_MYKAD = [IgMykad1, IgMykad2, IgMykad3, IgMykad4, IgMykad5, IgMykad6];
export const IG_MYKAD_ASK = ASK;
