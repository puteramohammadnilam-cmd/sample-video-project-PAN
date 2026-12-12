import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 8, 11, 10, 16, 7];

// IG carousel, RADAR "Tiket ECRL dijual Sabtu 5 Dis, diskaun 30%" (4 Dis 2026). Strings match films/radar/ecrltiket/Beats.tsx
// after Fable's review: dates not "esok", "buat masa ini" for online-only, the full MRL warning, Ekspres ±RM103 DIKIRA PAKSI,
// ticket labelled ILUSTRASI. SoyaCincau-only limits (citizens, adults, IC) sit on the board as REPORT ONLY.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Tiket ECRL, Sabtu 5 Dis';
const SRC = 'SUMBER: KENYATAAN MRL MELALUI BERNAMA, 3 DIS 2026';

/** 1, cover: typographic, headline static from frame 0; promises the useful slide */
export const IgEcrlTiket1: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Pengguna</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 330}}>
        <Kick>Kenyataan MRL, 3 Dis</Kick>
        <div style={{margin: '30px 0', fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 0.98, letterSpacing: -3, wordSpacing: '0.08em'}}>
          <div>Tiket ECRL</div>
          <div style={{color: AMBER}}>diskaun 30%</div>
        </div>
        <p style={{margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 700}}>Dijual Sabtu 5 Dis, 12.01 tengah hari. Tren Gombak ke Kota Bharu mula 12 Dis.</p>
        <Rise at={0.7} dy={16} style={{marginTop: 34}}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: IG.mid}}>Cara beli dengan selamat di slaid 3.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>{SRC}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, the line on the film's map */
export const IgEcrlTiket2: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[1], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{KICK}</Kick>
        <H2 size={62} lines={['Gombak ke Kota Bharu,', 'tren mula 12 Dis.']} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 430, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('ig/ecrltiket/map.jpg')} style={{width: 1080, height: 720, marginTop: -60, display: 'block', transform: `scale(${1.0 + 0.04 * drift})`, transformOrigin: '45% 45%'}} />
      </div>
      <Stamp at={1.0} style={{position: 'absolute', left: P, top: 1060, display: 'inline-block'}}>
        <div style={{background: AMBER, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '14px 26px'}}>6 pagi hingga 12 malam, 12 hingga 16 trip sehari</div>
      </Stamp>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 900, opacity: prog(t, 1.8, 2.4)}}>{`${SRC}. LALUAN ANGGARAN. IMEJ SATELIT ESRI`}</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, the slide to save: when and where to buy, and MRL's warning */
export const IgEcrlTiket3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Beli di mana</Kick>
        <div style={{marginTop: 34, height: 104, borderRadius: 52, background: '#F2F0E8', display: 'flex', alignItems: 'center', gap: 20, padding: '0 38px'}}>
          <svg width={30} height={36} viewBox="0 0 30 36" fill="none" stroke="#26241C" strokeWidth={3.5}>
            <rect x={3} y={15} width={24} height={18} rx={3} fill="#26241C" />
            <path d="M8 15v-5a7 7 0 0 1 14 0v5" />
          </svg>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 50, color: '#26241C'}}>www.ecrl.com.my</span>
        </div>
        <p style={{margin: '36px 0 0', fontFamily: SANS, fontSize: 54, fontWeight: 800, lineHeight: 1.1}}>Dijual Sabtu 5 Dis, 12.01 tengah hari.</p>
        <p style={{margin: '14px 0 0', fontSize: 38, lineHeight: 1.3, fontWeight: 700, color: AMBER}}>Buat masa ini dalam talian sahaja. Kaunter stesen buka 12 Dis.</p>
        <Rise at={0.9} dy={16} style={{marginTop: 46, borderLeft: `10px solid ${AMBER}`, paddingLeft: 30}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.22, fontWeight: 800}}>Jangan beli di laman web, pautan atau agen yang tidak dikenali, kata MRL.</p>
        </Rise>
        <Src style={{marginTop: 14}}>{SRC}</Src>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>SIMPAN SLAID INI</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

/** 4, the ticket (illustration) with the PAKSI sum disclosed */
export const IgEcrlTiket4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Diskaun 30%, kelas Ekonomi</Kick>
        <H2 size={58} lines={['Untuk perjalanan', '12 Dis hingga 12 Jan.']} />
      </div>
      <Rise at={0.3} dy={20} style={{position: 'absolute', left: (1080 - 920) / 2, top: 470, width: 920}}>
        <Img src={staticFile('ig/ecrltiket/ticket.png')} style={{width: 920, display: 'block', boxShadow: '0 16px 40px rgba(0,0,0,.6)'}} />
      </Rise>
      <div style={{position: 'absolute', left: P, right: P, top: 920}}>
        <p style={{margin: 0, fontSize: 40, lineHeight: 1.25, fontWeight: 800}}>Ekspres bermula RM147. Lepas 30%, kira-kira RM103 (dikira PAKSI).</p>
        <p style={{margin: '14px 0 0', fontSize: 32, lineHeight: 1.3, fontWeight: 600, color: IG.mid}}>MRL belum umum harga promosi Ekspres. Tambang dinamik, harga boleh berubah.</p>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 900, opacity: prog(t, 2.0, 2.6)}}>{`${SRC}. TIKET: ILUSTRASI PAKSI`}</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

export const IgEcrlTiket5: React.FC = () => (
  <BoardSlide
    n={5} total={TOTAL} kick={KICK} title={['Siapa dapat', 'diskaun 30%?']}
    note={`${SRC}. SOYACINCAU, 4 DIS 2026.`}
    size={32}
    rows={[
      {chip: 'ok', label: 'KATA MRL', text: 'Kelas Ekonomi, Ekspres dan Transit. Perjalanan 12 Dis 2026 hingga 12 Jan 2027.'},
      {chip: 'ok', label: 'KATA MRL', text: 'Tak boleh digabung dengan konsesi: 50% kanak-kanak, warga emas, OKU, pesara kerajaan; 40% pelajar 13 hingga 24 tahun.'},
      {chip: 'claim', label: 'LAPORAN SOYACINCAU SAHAJA', text: 'Warganegara Malaysia, tiket dewasa, satu tiket ikut kad pengenalan.'},
      {chip: 'no', label: 'BELUM DIUMUMKAN', text: 'Harga promosi Ekspres.'},
    ]}
  />
);

export const IgEcrlTiket6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={88}
    lines={['Berapa tambang ECRL', <span key="a" style={{color: AMBER}}>ke Kota Bharu</span>, 'yang anda', 'sanggup bayar?']}
    note="Tulis di ruang komen."
    sources="SUMBER: KENYATAAN MRL MELALUI BERNAMA, 3 DIS 2026. SOYACINCAU, 4 DIS 2026."
  />
);

export const IG_ECRLTIKET = [IgEcrlTiket1, IgEcrlTiket2, IgEcrlTiket3, IgEcrlTiket4, IgEcrlTiket5, IgEcrlTiket6];
