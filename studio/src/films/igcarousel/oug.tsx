import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 10, 13, 10, 11, 9];

// IG carousel, RADAR "Kes di tandas sekolah, Taman OUG: polis cari seorang lelaki" (2 Dis 2026). Same facts and wording as the
// film (radar/oug/Beats.tsx, post.txt). SENSITIVE: child never drawn or identified, no school marker, area-level map only
// (public/ig/oug/map.jpg, Esri dive1 crop ~10 m/px), offence word once (slide 2), nationality once (slide 3, "kata polis").
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Kes tandas sekolah, OUG';
const POLICE = 'SUMBER: KETUA POLIS BRICKFIELDS, VIA FMT DAN UTUSAN, 2 DIS';

/** 1, cover: area map, ring draws round Taman OUG, headline static from frame 0 */
export const IgOug1: React.FC = () => {
  const t = useT();
  const d = prog(t, 0.3, 1.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 150, width: 1080, height: 472, overflow: 'hidden'}}>
        <Img src={staticFile('ig/oug/map.jpg')} style={{width: 1080, height: 472, filter: 'brightness(.6) contrast(1.1)'}} />
        <svg width={1080} height={472} style={{position: 'absolute', inset: 0}}>
          <circle cx={540} cy={236} r={130} fill="none" stroke={AMBER} strokeWidth={5} strokeDasharray="14 12" pathLength={1} style={{strokeDasharray: `${d} 1`}} />
        </svg>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 12%,rgba(5,5,5,0) 88%,#050505 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 636}}>TAMAN OUG, KUALA LUMPUR. NAMA SEKOLAH TIDAK DIDEDAHKAN</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 720}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Polis cari</div>
          <div style={{color: AMBER}}>seorang lelaki.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Kes di tandas sebuah sekolah di Taman OUG, minggu lalu. Suspek belum ditahan, setakat laporan media 2 Dis.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened */
export const IgOug2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 200}}>
      <Kick>{`${KICK}, apa berlaku`}</Kick>
      <H2 lines={['Seorang murid', <span key="a" style={{color: AMBER}}>berusia 8 tahun.</span>]} size={96} />
      <Rise at={0.4} dy={20} style={{marginTop: 50}}>
        <p style={{margin: 0, fontSize: 46, lineHeight: 1.28, fontWeight: 600}}>Seorang lelaki disyaki mencabul murid itu di tandas sebuah sekolah di Taman OUG, minggu lalu.</p>
        <Src style={{marginTop: 14}}>{POLICE}</Src>
      </Rise>
      <Stamp at={1.6} style={{marginTop: 60, display: 'block'}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px', fontSize: 44, lineHeight: 1.22, fontWeight: 700}}>
          Nama sekolah tidak didedahkan untuk lindungi murid.
        </div>
      </Stamp>
    </div>
    <Chrome n={2} total={TOTAL} swipe={false} />
  </Page>
);

/** 3, case file board */
export const IgOug3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, fail polis`} title={['Dicari polis.', 'Belum ditahan.']} size={40}
    note="SETAKAT LAPORAN MEDIA 2 DIS 2026. SEMAKAN PAKSI."
    rows={[
      {chip: 'claim', label: 'KATA POLIS', text: 'Suspek lelaki warga Myanmar, kira-kira 33 tahun. Dua saksi sudah beri keterangan.', src: POLICE},
      {chip: 'no', label: 'BELUM DINYATAKAN', text: 'Kaitan suspek dengan sekolah, dan status dokumennya.', src: 'SEMAKAN PAKSI: FMT, UTUSAN, NST'},
      {chip: 'no', label: 'BELUM DIKELUARKAN', text: 'Gambar suspek.', src: 'SEMAKAN PAKSI, 2 DIS'},
    ]}
  />
);

/** 4, the law */
export const IgOug4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 200}}>
      <Kick>{`${KICK}, undang-undang`}</Kick>
      <H2 lines={['Seksyen 14(a)', 'Akta 792.']} size={110} />
      <Rise at={0.4} dy={20} style={{marginTop: 40}}>
        <p style={{margin: 0, fontSize: 44, lineHeight: 1.28, fontWeight: 600}}>Akta Kesalahan-Kesalahan Seksual terhadap Kanak-Kanak 2017.</p>
      </Rise>
      <Stamp at={1.4} style={{marginTop: 56, display: 'block'}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '32px 38px', fontSize: 54, lineHeight: 1.2, fontWeight: 800}}>
          Jika sabit kesalahan: penjara sehingga <span style={{color: AMBER}}>20 tahun</span> dan boleh disebat.
        </div>
      </Stamp>
      <Src style={{marginTop: 18}}>SUMBER: AKTA 792, S.14. POLIS VIA FMT, 2 DIS</Src>
    </div>
    <Chrome n={4} total={TOTAL} swipe={false} />
  </Page>
);

/** 5, the useful slide: who to call, what not to do */
export const IgOug5: React.FC = () => {
  const t = useT();
  const nums = [
    {n: '03-2146 0585', l: 'TALIAN POLIS KUALA LUMPUR'},
    {n: '03-2297 9222', l: 'IPD BRICKFIELDS'},
  ];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 190}}>
        <Kick>{`${KICK}, simpan nombor ini`}</Kick>
        <H2 lines={['Ada maklumat?', <span key="a" style={{color: AMBER}}>Hubungi polis.</span>]} size={84} />
        <div style={{marginTop: 40}}>
          {nums.map((x, i) => (
            <div key={x.n} style={{marginBottom: 34, opacity: prog(t, 0.3 + i * 0.4, 0.6 + i * 0.4, ARRIVE)}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 92, lineHeight: 1}}>{x.n}</div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: IG.mid, marginTop: 10}}>{x.l}</div>
            </div>
          ))}
        </div>
        <Rise at={1.2} dy={14}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.28, fontWeight: 600}}>Polis minta orang ramai jangan buat spekulasi di media sosial.</p>
          <p style={{margin: '18px 0 0', fontSize: 40, lineHeight: 1.28, fontWeight: 800, color: AMBER}}>Jangan tuduh sesiapa. Jangan sebar nama sekolah.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56}}>SUMBER: POLIS VIA UTUSAN, 2 DIS</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgOug6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={80}
    lines={['Apa patut sekolah buat', <span key="k" style={{color: AMBER}}>supaya murid selamat ketika ke tandas?</span>]}
    note="Komen pendapat anda."
    sources="SUMBER: POLIS BRICKFIELDS VIA FMT, UTUSAN, NST. AKTA 792. IMEJ SATELIT: ESRI, MAXAR."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_OUG = [IgOug1, IgOug2, IgOug3, IgOug4, IgOug5, IgOug6];
