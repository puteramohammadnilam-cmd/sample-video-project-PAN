import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, CoverSlide} from './parts';

/** seconds per slide: words / 3 per second (min 9 s) */
export const DUR = [9, 15, 18, 12, 15, 12];

// IG carousel, RADAR klinik Desa Petaling (12 Dis 2026). The clinic is never named; the claim is unconfirmed.
const TOTAL = 6;
const P = IG.pad;
const W = 1080 - 2 * P;
const KICK = 'Dakwaan klinik Desa Petaling, 11 Dis';

/** 1, cover: Desa Petaling satellite, slow drift */
export const IgKlinik1: React.FC = () => (
  <CoverSlide
    img="radar/klinik/dive2.jpg" dur={DUR[0]} total={TOTAL} kick="KKM siasat, Desa Petaling" topic="KLINIK"
    head={['KKM SIASAT DAKWAAN', 'KLINIK TOLAK', 'PESAKIT SESAK NAFAS']} headSize={74}
    sub="Slaid 5: apa yang perlu anda tahu dalam kecemasan. Simpan."
    band="DESA PETALING, KUALA LUMPUR" credit="IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS" objectPosition="50% 45%" bandAt={{left: 70, top: 440}}
  />
);

/** 2, what happened */
export const IgKlinik2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Hantaran viral', 'di Threads.']} size={76} />
        <Rise at={0.3} dy={20} style={{marginTop: 40}}>
          <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, letterSpacing: 1, padding: '6px 14px', border: `2px solid ${AMBER}`, color: AMBER}}>DAKWAAN DALAM HANTARAN THREADS</div>
        </Rise>
        <Rise at={0.8} dy={20} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 500}}>Hantaran itu mendakwa sebuah klinik swasta di Desa Petaling, Kuala Lumpur enggan merawat pesakit yang sukar bernafas.</p>
        </Rise>
        <Rise at={1.5} dy={20} style={{marginTop: 36, borderLeft: `6px solid ${AMBER}`, paddingLeft: 28}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, letterSpacing: -1}}>“Saya tidak boleh mengambil risiko.”</div>
          <Src style={{marginTop: 10}}>KATA SEORANG INDIVIDU DI KLINIK ITU, MENURUT DAKWAAN. DILAPOR FMT</Src>
        </Rise>
        <Rise at={2.0} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.3, color: C.mid}}>Hantaran itu berkata seorang doktor lain kemudian membantu pesakit sementara menunggu ambulans.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.2, 2.6)}}>11 DIS 2026</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, board */
export const IgKlinik3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="Klinik Desa Petaling, status dakwaan" title={['Apa yang sudah jelas,', 'apa yang belum.']} size={34}
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: 'KKM menyiasat dakwaan ini dan akan mendapatkan penjelasan pihak terlibat sebelum sebarang tindakan.', src: 'KKM, 11 DIS'},
      {chip: 'claim', label: 'KENYATAAN SAHAJA', text: 'Menurut KKM, klinik swasta mesti beri rawatan kecemasan awal mengikut kemampuan dan rujuk dengan selamat jika perlu.', src: 'KKM, AKTA 586'},
      {chip: 'no', label: 'BELUM DISAHKAN', text: 'Sama ada dakwaan itu benar. Nama klinik dan penjelasannya. Keadaan pesakit.'},
    ]}
    note="SIASATAN BELUM SELESAI"
  />
);

/** 4, evidence: the real s.38 page, highlight fades in */
export const IgKlinik4: React.FC = () => {
  const t = useT();
  const iw = W;
  const ih = Math.round((W * 513) / 1088);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Klinik Desa Petaling, undang-undang</Kick>
        <H2 lines={['Apa kata', 'Akta 586, seksyen 38.']} size={64} />
        <Rise at={0.3} dy={22} style={{marginTop: 40}}>
          <div style={{position: 'relative', width: iw, height: ih, overflow: 'hidden', boxShadow: '0 24px 40px rgba(0,0,0,.55)', background: '#fff'}}>
            <Img src={staticFile('klinik/s38.png')} style={{position: 'absolute', inset: 0, width: iw, height: ih}} />
            <Img src={staticFile('klinik/s38_hl.png')} style={{position: 'absolute', inset: 0, width: iw, height: ih, opacity: prog(t, 0.9, 1.7)}} />
          </div>
        </Rise>
        <Src style={{marginTop: 18, opacity: prog(t, 1.2, 1.7)}}>SUMBER: LOM.AGC.GOV.MY (CETAKAN SEMULA BM 2015)</Src>
        <Rise at={1.6} dy={16} style={{marginTop: 24}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>Kemudahan jagaan kesihatan swasta berlesen mesti mampu memulakan langkah menyelamatkan nyawa.</p>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, the useful slide to save */
const Item: React.FC<{at: number; n: string; head: string; text: string}> = ({at, n, head, text}) => (
  <Rise at={at} dy={18} style={{display: 'flex', gap: 26, marginBottom: 38}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER, width: 44}}>{n}</div>
    <div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1}}>{head}</div>
      <p style={{margin: '8px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mid}}>{text}</p>
    </div>
  </Rise>
);
export const IgKlinik5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Klinik Desa Petaling, simpan</Kick>
        <H2 lines={['Dalam kecemasan,', 'ingat ini.']} size={72} />
        <div style={{marginTop: 46}}>
          <Item at={0.3} n="1" head="Hubungi 999" text="Talian kecemasan MERS 999." />
          <Item at={0.8} n="2" head="Rawatan kecemasan awal" text="Klinik swasta mesti memberinya mengikut kemampuan kemudahan itu." />
          <Item at={1.3} n="3" head="Rujukan yang selamat" text="Jika pesakit perlu rawatan lanjut, klinik mesti memastikan rujukan dibuat dengan selamat." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>MENURUT KKM, AKTA 586. 11 DIS 2026</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, closing question */
export const IgKlinik6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick="Klinik Desa Petaling, soalan" size={72}
    lines={['Ke manakah anda akan', 'pergi dahulu ketika', 'kecemasan, ', <span key="t" style={{color: AMBER}}>klinik atau hospital?</span>]}
    sources="SUMBER: FMT, KKM (11 DIS), LOM.AGC.GOV.MY"
  />
);

export const IG_KLINIK = [IgKlinik1, IgKlinik2, IgKlinik3, IgKlinik4, IgKlinik5, IgKlinik6];
