import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide, CoverSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 14, 14, 10, 10, 12, 8];

// IG carousel, RADAR Tercampak KM 34 (22 Nov 2026). No crash picture, no illustration of people: real map only.
const TOTAL = 7;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

export const IgTercampak1: React.FC = () => (
  <CoverSlide
    img="ig/tercampak/map1.jpg" dur={DUR[0]} total={TOTAL} topic="TERCAMPAK"
    kick="Lebuhraya Persekutuan, Sabtu 21 Nov 2026"
    head={[<><span style={{color: AMBER}}>2</span> wanita maut</>, 'tercampak dari kereta.']} headSize={104}
    sub="Pemandu lelaki dipercayai berusia 20-an lari. Polis cari saksi: slide 6."
    band="KM 34, arah Kuala Lumpur" objectPosition="center 40%" bandAt={{left: 70, top: 360}}
    credit={CREDIT}
  />
);

export const IgTercampak2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick="Tercampak, KM 34" title={['Apa yang berlaku, ikut', 'masa.']} size={38} gap={44} railH={640}
    rows={[
      {date: 'SABTU 21 NOV, KIRA-KIRA 5.30 PAGI', text: 'Mercedes-Benz warna emas dipercayai hilang kawalan, langgar tebing di bahu kiri dan berpusing.', src: 'KATA POLIS, LAPOR BERNAMA, KOSMO'},
      {date: 'KIRA-KIRA 7 PAGI', text: 'Polis terima maklumat. Dua wanita disahkan meninggal di lokasi.', src: 'KATA POLIS, LAPOR BERNAMA'},
      {date: 'SELEPAS KEMALANGAN', text: 'Pemandu lelaki, dipercayai berusia 20-an, melarikan diri. Polis sedang mengesan.', src: 'KATA POLIS, LAPOR BERNAMA'},
    ]}
  />
);

export const IgTercampak3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="Tercampak, Siapa kata apa" title={['Apa yang disahkan, apa', 'yang belum.']}
    note="SETAKAT 22 NOV 2026"
    rows={[
      {chip: 'ok', label: 'KENYATAAN POLIS', text: 'Dua wanita tempatan, 20-an dan 30-an, penumpang belakang, meninggal di lokasi.', src: 'LAPOR BERNAMA'},
      {chip: 'claim', label: 'AWAL, KATA POLIS', text: 'Kereta dipercayai hilang kawalan, langgar tebing di bahu kiri dan berpusing.'},
      {chip: 'no', label: 'BELUM DITAHAN', text: 'Pemandu masih dikesan. Tiada penahanan dilaporkan setakat 22 Nov.'},
      {chip: 'no', label: 'BELUM DINYATAKAN', text: 'Lokasi tepat KM 34 dan nama pemandu.'},
    ]}
  />
);

/** 4, who investigates: real map under the text, the law line lands whole */
export const IgTercampak4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/tercampak/map2.jpg" dur={DUR[3]} position="center 50%" dim={0.55} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Siasatan polis</Kick>
        <H2 lines={['Dua wanita maut, polis', 'siasat pemandu.']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 170}}>
        <Rise at={0.4} dy={26}>
          <div style={{background: 'rgba(18,18,17,.92)', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 34, lineHeight: 1.35}}>Disiasat di bawah</div>
            <div style={{fontWeight: 800, fontSize: 52, color: AMBER, lineHeight: 1.1, margin: '6px 0 10px'}}>Seksyen 41(1), Akta Pengangkutan Jalan 1987</div>
            <div style={{fontSize: 34, lineHeight: 1.35}}>Ketua Polis Daerah Petaling Jaya, ACP Shamsudin Mamat.</div>
          </div>
        </Rise>
        <Src style={{marginTop: 22, opacity: prog(t, 1.2, 1.7)}}>LAPOR BERNAMA, 21 NOV. {CREDIT}</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, who: the figure appears whole */
export const IgTercampak5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/tercampak/map1.jpg" dur={DUR[4]} position="center 60%" dim={0.45} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Mangsa, kata polis</Kick>
        <H2 lines={['Dua penumpang belakang', 'meninggal di lokasi.']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        <Rise at={0.3} dy={30}>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 300, lineHeight: 0.9, letterSpacing: -6}}>2</div>
        </Rise>
        <Body at={0.9} style={{marginTop: 22}}>Wanita tempatan, 20-an dan 30-an. Mereka tercampak keluar melalui cermin belakang, kata polis. Nama tidak diumumkan.</Body>
        <Src style={{marginTop: 22, opacity: prog(t, 1.6, 2.1)}}>LAPOR BERNAMA. {CREDIT}</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6, useful slide: the witness card */
export const IgTercampak6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Polis cari saksi</Kick>
        <H2 lines={['Anda nampak kereta', 'ini?']} />
        <Rise at={0.3} dy={26} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 46, fontWeight: 700, lineHeight: 1.2}}>Mercedes-Benz warna emas, kira-kira 5.30 pagi, arah Kuala Lumpur.</div>
          </div>
        </Rise>
        <Rise at={1.0} dy={26} style={{marginTop: 30}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 36, lineHeight: 1.35}}>Ada maklumat? Hubungi IPD Petaling Jaya</div>
            <div style={{fontWeight: 800, fontSize: 104, color: AMBER, letterSpacing: -2, lineHeight: 1.05, whiteSpace: 'nowrap'}}>03-7966 2222</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi jika anda lalu situ pagi Sabtu itu.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>KATA POLIS, LAPOR BERNAMA DAN KOSMO</Src>
      </div>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

export const IgTercampak7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="Tercampak, KM 34" size={104}
    lines={['Takziah kepada', <span key="k" style={{color: AMBER}}>keluarga.</span>]}
    note="Dua wanita meninggal. Pemandu masih dikesan, setakat 22 Nov."
    sources="SUMBER: BERNAMA, KOSMO, FMT, BULETIN TV3"
  />
);

export const IG_TERCAMPAK = [IgTercampak1, IgTercampak2, IgTercampak3, IgTercampak4, IgTercampak5, IgTercampak6, IgTercampak7];
