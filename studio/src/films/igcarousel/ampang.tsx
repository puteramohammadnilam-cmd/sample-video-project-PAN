import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide, CoverSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 14, 10, 10, 14, 8];

// IG carousel, RADAR Hospital Ampang (22 Nov 2026). Ratio only, no absolute counts: JKNS gave none.
const TOTAL = 7;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

export const IgAmpang1: React.FC = () => (
  <CoverSlide
    img="ig/ampang/map2.jpg" dur={DUR[0]} total={TOTAL} topic="AMPANG"
    kick="Hospital Ampang, Selangor, 21 Nov 2026"
    head={[<>Setiap <span key="a" style={{color: AMBER}}>4</span> pesakit,</>, <>kini sehingga <span key="b" style={{color: AMBER}}>5.</span></>]} headSize={104}
    sub="Zon Kuning Jabatan Kecemasan, kata JKNS. Apa yang belum diumumkan: slide 6."
    band="Hospital Ampang" objectPosition="center 45%" bandAt={{left: 70, top: 360}}
    credit={CREDIT}
  />
);

export const IgAmpang2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick="Hospital Ampang" title={['Apa yang berlaku, ikut', 'tarikh.']} size={38} gap={44} railH={620}
    rows={[
      {date: 'SABTU 21 NOV, 5.37 PETANG', text: 'JKNS kata pesakit di Zon Kuning bertambah sehingga 25 peratus daripada purata kehadiran harian.', src: 'LAPOR HARIAN METRO'},
      {date: 'LANGKAH JKNS', text: 'Aliran kemasukan dan discaj diperkukuh, ruang menunggu discaj dipertingkatkan.', src: 'KATA JKNS, LAPOR HARIAN METRO'},
      {date: 'AHAD 22 NOV', text: 'FMT lapor kesesakan menjejaskan tempoh kemasukan pesakit ke wad.', src: 'FMT'},
    ]}
  />
);

export const IgAmpang3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="Hospital Ampang, Siapa kata apa" title={['Apa yang disahkan, apa', 'yang belum.']} size={34}
    note="SETAKAT 22 NOV 2026"
    rows={[
      {chip: 'ok', label: 'KENYATAAN JKNS', text: 'Zon Kuning: pesakit sehingga 25 peratus daripada purata kehadiran harian.', src: 'LAPOR HARIAN METRO'},
      {chip: 'claim', label: 'DAKWAAN DI THREADS', text: 'Seorang pengguna mendakwa bapanya menunggu tiga hari untuk masuk wad.', src: 'LAPOR HARIAN METRO'},
      {chip: 'no', label: 'TIDAK DINYATAKAN JKNS', text: 'Berapa jam menunggu?'},
      {chip: 'no', label: 'TIDAK DINYATAKAN JKNS', text: 'Berapa katil?'},
    ]}
  />
);

/** 4, evidence: the JKNS line as a quote card over the real map */
export const IgAmpang4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/ampang/map1.jpg" dur={DUR[3]} position="center 40%" dim={0.5} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Kenyataan JKNS, 21 Nov</Kick>
        <H2 lines={['Apa kata JKNS', 'sendiri.']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 190}}>
        <Rise at={0.4} dy={26}>
          <div style={{background: 'rgba(18,18,17,.93)', borderLeft: `8px solid ${AMBER}`, padding: '32px 36px'}}>
            <div style={{fontSize: 40, lineHeight: 1.3, fontWeight: 600}}>
              &ldquo;JKT Hospital Ampang menerima lonjakan jumlah pesakit yang tinggi di Zon Kuning &hellip; dengan peningkatan pesakit <span style={{color: AMBER}}>sehingga 25 peratus</span> daripada purata kehadiran harian.&rdquo;
            </div>
          </div>
        </Rise>
        <Src style={{marginTop: 22, opacity: prog(t, 1.4, 1.9)}}>KENYATAAN JKNS, LAPOR HARIAN METRO. {CREDIT}</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, who: ratio blocks, the fifth block stamps in whole */
export const IgAmpang5: React.FC = () => {
  const t = useT();
  const blk: React.CSSProperties = {width: 150, height: 150, boxSizing: 'border-box'};
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Zon Kuning, Jabatan Kecemasan</Kick>
        <H2 lines={['Pesakit bertambah, katil', 'wad menunggu.']} />
        <div style={{display: 'flex', gap: 22, marginTop: 70, alignItems: 'center'}}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{...blk, background: '#3A3A37'}} />)}
          <Stamp at={0.7} style={{transformOrigin: 'center'}}><div style={{...blk, background: AMBER}} /></Stamp>
        </div>
        <Rise at={0.4} dy={12}><Src style={{marginTop: 18}}>ILUSTRASI: SETIAP 4 PESAKIT, KINI SEHINGGA 5</Src></Rise>
        <Rise at={1.1} dy={20} style={{marginTop: 50}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -4, color: AMBER, whiteSpace: 'nowrap'}}>sehingga 25%</div>
        </Rise>
        <Body at={1.4} style={{marginTop: 22}}>Kata JKNS. Angka sebenar pesakit tidak dinyatakan.</Body>
        <Src style={{marginTop: 20, opacity: prog(t, 2.0, 2.5)}}>KATA JKNS, LAPOR HARIAN METRO</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6, useful: what is known, what is not, and the national line with the Ampang caveat */
export const IgAmpang6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>Hospital Ampang, Disimpan untuk rujukan</Kick>
      <H2 lines={['Yang diketahui,', 'yang tidak.']} />
      <Rise at={0.3} dy={20} style={{marginTop: 40}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 1, marginBottom: 8}}>DIKETAHUI</div>
        <p style={{margin: 0, fontSize: 38, fontWeight: 700, lineHeight: 1.25}}>Zon Kuning sehingga 25% lebih pesakit. JKNS perkemas aliran kemasukan dan discaj.</p>
      </Rise>
      <Rise at={0.9} dy={20} style={{marginTop: 36}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: C.ink, letterSpacing: 1, marginBottom: 8}}>TIDAK DINYATAKAN JKNS</div>
        <p style={{margin: 0, fontSize: 38, fontWeight: 700, lineHeight: 1.25, border: `2px dashed ${C.ink}`, padding: '16px 22px'}}>Berapa jam menunggu?<br />Berapa katil?</p>
      </Rise>
      <Rise at={1.5} dy={20} style={{marginTop: 36}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, letterSpacing: 1, marginBottom: 8}}>SELURUH NEGARA, JUN 2026</div>
        <p style={{margin: 0, fontSize: 34, lineHeight: 1.3, fontWeight: 500}}>28 daripada 39 hospital besar capai purata masa tunggu katil bawah 8 jam, kata kerajaan di Dewan Rakyat.</p>
        <p style={{margin: '12px 0 0', fontSize: 34, lineHeight: 1.3, fontWeight: 800, color: AMBER}}>Angka Hospital Ampang tidak diumumkan.</p>
        <Src style={{marginTop: 8}}>LAPOR THE STAR, 27 OKT</Src>
      </Rise>
    </div>
    <Chrome n={6} total={TOTAL} />
  </Page>
);

export const IgAmpang7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="Soalan untuk anda" size={92}
    lines={['Bila patut KKM', 'umum masa menunggu', <span key="k" style={{color: AMBER}}>katil di Hospital</span>, <span key="k2" style={{color: AMBER}}>Ampang?</span>]}
    note="Tulis pendapat anda di ruangan komen."
    sources="SUMBER: HARIAN METRO, FMT, THE STAR"
  />
);

export const IG_AMPANG = [IgAmpang1, IgAmpang2, IgAmpang3, IgAmpang4, IgAmpang5, IgAmpang6, IgAmpang7];
