import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 24, 10, 9, 12, 10, 8];

// IG carousel, RADAR "Murid SK Setia Alam terkandas hingga 11 malam" (Selasa 1 Dis 2026). Same facts as the film
// (radar/setiaalam/Beats.tsx). No children, no viral frames, no names of parents. Map: the film's own z16 satellite patch (dive3).
const TOTAL = 7;
const P = IG.pad;
const KICK = 'Murid terkandas, SK Setia Alam';
const MAP_CREDIT = 'PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

const Pin: React.FC<{x: number; y: number; r: number; fill: string; label: string; ink: string; bg: string; at: number; side?: 'right' | 'left'}> = ({x, y, r, fill, label, ink, bg, at, side = 'right'}) => (
  <>
    <Stamp at={at} style={{position: 'absolute', left: x - r, top: y - r, transformOrigin: 'center'}}>
      <div style={{width: r * 2, height: r * 2, borderRadius: r, background: fill, border: '4px solid #050505', boxSizing: 'border-box'}} />
    </Stamp>
    <Rise at={at + 0.1} dy={8} style={{position: 'absolute', top: y - 20, ...(side === 'right' ? {left: x + r + 14} : {right: 1080 - x + r + 14})}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, padding: '4px 12px', whiteSpace: 'nowrap', color: ink, background: bg}}>{label}</div>
    </Rise>
  </>
);

/** 1, cover: real satellite of the school area, slow push, headline static from frame 0 */
export const IgSetiaalam1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.05 * prog(t, 0, DUR[0], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 480, overflow: 'hidden'}}>
        <Img src={staticFile('ig/setiaalam/cover.jpg')} style={{width: 1080, height: 558, marginTop: -39, objectFit: 'cover', filter: 'grayscale(1) brightness(.75)', transform: `scale(${push})`, transformOrigin: '50% 55%'}} />
        <div style={{position: 'absolute', inset: 0}}>
          <Pin x={540} y={290} r={15} fill={AMBER} label="SK SETIA ALAM" ink="#050505" bg={AMBER} at={0.3} />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, top: 640, fontSize: 26}}>{MAP_CREDIT}</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 750}}>
        <Kick>Banjir kilat, Shah Alam</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Murid terkandas</div>
          <div style={{color: AMBER}}>hingga 11 malam.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Selasa 1 Dis, banjir kilat di SK Setia Alam, Shah Alam. Sebahagian murid terkandas di sekolah hingga kira-kira 11 malam.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened, by the clock */
export const IgSetiaalam2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Dari 4.30 petang', 'hingga 11 malam.']} size={32} gap={24} railH={770}
    rows={[
      {date: '4.30 PTG', text: 'Murid sesi petang mula terperangkap.', src: 'SUMBER: HAMDAN HAMZAH, JBPM SELANGOR, VIA UTUSAN'},
      {date: '5 PTG', text: 'Jalan sesak dari Plaza Tol Setia Alam. Sementara itu guru jaga murid, makanan diagihkan.', src: 'SUMBER: BAPA MURID VIA BERNAMA, SINAR, KOSMO'},
      {date: '9 MLM', text: 'Bomba terima panggilan tentang sekolah ini.', src: 'SUMBER: BOMBA VIA UTUSAN'},
      {date: 'KEMUDIAN', text: 'Bomba bawa keluar 20 murid yang masih tinggal dengan 4x4.', src: 'SUMBER: JBPM VIA SINAR, KOSMO, BERNAMA'},
      {date: 'MENJELANG 11 MLM', text: 'Semua murid dan guru sudah keluar.', src: 'SUMBER: BOMBA VIA UTUSAN'},
    ]}
  />
);

/** 3, the map: school and the car park the poster named */
export const IgSetiaalam3: React.FC = () => {
  const t = useT();
  const line = prog(t, 0.6, 2.2, CAMERA);
  const S = {x: 600, y: 745};
  const K = {x: 438, y: 76};
  const mapTop = 310;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 160}}>
        <Kick>{`${KICK}, ibu bapa`}</Kick>
      </div>
      <div style={{position: 'absolute', left: 0, top: mapTop, width: 1080, height: 800, overflow: 'hidden'}}>
        <Img src={staticFile('ig/setiaalam/map.jpg')} style={{width: 1080, height: 868, marginTop: -34, filter: 'grayscale(1) brightness(.62)'}} />
        <svg width={1080} height={800} style={{position: 'absolute', inset: 0}}>
          <line x1={K.x} y1={K.y} x2={S.x} y2={S.y} stroke="#F2F0E8" strokeWidth={5} strokeDasharray="10 12" strokeLinecap="round" opacity={0.85} />
          <line x1={K.x} y1={K.y} x2={K.x + (S.x - K.x) * line} y2={K.y + (S.y - K.y) * line} stroke={AMBER} strokeWidth={7} strokeLinecap="round" />
        </svg>
        <Pin x={K.x} y={K.y} r={13} fill="#F2F0E8" label="INSTITUT KESIHATAN NEGARA" ink="#F2F0E8" bg="rgba(5,5,5,.88)" at={0.2} />
        <Pin x={S.x} y={S.y} r={15} fill={AMBER} label="SK SETIA ALAM" ink="#050505" bg={AMBER} at={0.3} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 6%,rgba(5,5,5,0) 90%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 160 + 40}}>
        <H2 lines={['Letak kereta jauh,', 'jalan meredah air.']} size={60} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: mapTop + 800 + 6}}>
        <Rise at={1.6} dy={12}><p style={{margin: 0, fontSize: 34, lineHeight: 1.3, fontWeight: 600}}>Poster tular minta ibu bapa letak kereta dekat Institut Kesihatan Negara. Ramai berjalan meredah air.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 52, fontSize: 26, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>{MAP_CREDIT}</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, how deep: the measure, not a picture of a child */
export const IgSetiaalam4: React.FC = () => {
  const H = 560;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{`${KICK}, air`}</Kick>
        <H2 lines={['Air kira-kira', '0.6 meter.']} size={92} />
      </div>
      <div style={{position: 'absolute', left: P, top: 530, width: 920}}>
        <div style={{display: 'flex', gap: 70, alignItems: 'flex-end'}}>
          <Rise at={0.3} dy={20}>
            <div style={{position: 'relative', width: 260, height: H, border: `3px solid ${C.ink}`, boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: H / 2, background: AMBER}} />
              <div style={{position: 'absolute', left: -3, right: -3, bottom: H / 2 - 2, height: 4, background: C.ink}} />
              <div style={{position: 'absolute', left: 24, bottom: H / 2 - 64, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: '#050505', whiteSpace: 'nowrap'}}>0.6 m</div>
            </div>
          </Rise>
          <Rise at={0.8} dy={20} style={{flex: 1, alignSelf: 'center'}}>
            <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 600}}>Paras air di kawasan sekolah, kata Bomba via Utusan.</p>
            <p style={{margin: '22px 0 0', fontSize: 38, lineHeight: 1.28, fontWeight: 600}}>Kira-kira separuh tinggi murid tahun satu.</p>
            <Src style={{marginTop: 14}}>ANGGARAN PAKSI</Src>
          </Rise>
        </div>
      </div>
      <Rise at={1.4} dy={10} style={{position: 'absolute', left: P, right: P, bottom: 96}}>
        <Src>UKURAN PARAS AIR. BUKAN GAMBARAN MURID DALAM AIR.</Src>
      </Rise>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, confirmed vs not known */
export const IgSetiaalam5: React.FC = () => (
  <BoardSlide
    n={5} total={TOTAL} kick={KICK} title={['Apa yang disahkan,', 'apa yang belum.']}
    note="SETAKAT MALAM TADI (SINAR, 1 DIS, 10.43 MLM) DAN 7.30 PAGI 2 DIS."
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: 'Tiada kecederaan dilaporkan setakat malam tadi.', src: 'SUMBER: SINAR HARIAN'},
      {chip: 'claim', label: 'LAPORAN BERBEZA', text: 'Media sebut 80 hingga 631 murid.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Jumlah rasmi murid terkandas.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Status sesi sekolah hari ini.'},
    ]}
  />
);

/** 6, the useful slide to save */
export const IgSetiaalam6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 300}}>
      <Kick>{`${KICK}, untuk ibu bapa`}</Kick>
      <H2 lines={['Simpan slaid ini', 'sebelum sesi petang.']} size={84} />
      <Rise at={0.4} dy={20} style={{marginTop: 50}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '40px 40px', fontSize: 58, lineHeight: 1.25, fontWeight: 700}}>
          Sebelum hantar anak ke sesi petang, semak <span style={{color: AMBER}}>makluman sekolah</span> dan <span style={{color: AMBER}}>amaran MetMalaysia</span>.
        </div>
      </Rise>
    </div>
    <Chrome n={6} total={TOTAL} />
  </Page>
);

export const IgSetiaalam7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={78}
    lines={['Siapa patut maklumkan', 'ibu bapa dahulu', <span key="k" style={{color: AMBER}}>bila murid terkandas di sekolah?</span>]}
    note="Komen pendapat anda."
    sources="SUMBER: UTUSAN, SINAR HARIAN, KOSMO, BERNAMA, BERITA HARIAN, 1 DIS 2026."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_SETIAALAM = [IgSetiaalam1, IgSetiaalam2, IgSetiaalam3, IgSetiaalam4, IgSetiaalam5, IgSetiaalam6, IgSetiaalam7];
