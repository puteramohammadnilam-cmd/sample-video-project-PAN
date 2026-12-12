import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 12, 16, 16, 14, 8];

// IG carousel, FOKUS "Ulang SPM: Anwar mahu lebih awal" (4 Dis 2026). Strings match films/radar/spmulang/Beats.tsx (Fable-checked
// 4 Dis): Anwar's direct quote from Utusan Melayu Plus (Buletin TV3), 'pertengahan Januari' as FMT reported speech; KPM via Kosmo/FMT
// citing Berita Harian (reported 4 Dis); Form 1 delay only DIPERTIMBANG; MRSM 25 Jan decided (MARA chairman).
const TOTAL = 6;
const P = IG.pad;

/** 1, cover: file photo, headline static from frame 0 */
export const IgSpmUlang1: React.FC = () => {
  const t = useT();
  const z = prog(t, 0, DUR[0], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 130, width: 1080, height: 520, overflow: 'hidden'}}>
        <Img src={staticFile('radar/spmulang/cover_src.jpg')} style={{width: 1080, height: 608, objectFit: 'cover', transform: `scale(${1.02 + 0.05 * z})`, transformOrigin: '60% 30%'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 118, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Sekolah</div>
      </div>
      <Src style={{position: 'absolute', right: P, top: 656, fontSize: 22}}>GAMBAR FAIL: PEJABAT PM, VIA MEDIA SELANGOR</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 700}}>
        <Kick>SPM BOCOR, SUSULAN. JUMAAT 4 DIS</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>Ulang SPM:</span> Anwar</div>
          <div>mahu lebih awal</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: IG.mid}}>KPM timbang lewatkan kemasukan Tingkatan 1. Leret untuk tarikh yang sudah tetap.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, Anwar's words */
export const IgSpmUlang2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>PERDANA MENTERI, JUMAAT 4 DIS</Kick>
      <div style={{display: 'flex', gap: 34, marginTop: 34}}>
        <div style={{flex: '0 0 300px', height: 360, overflow: 'hidden', outline: `3px solid ${C.ink}`}}>
          <Img src={staticFile('radar/spmulang/anwar.jpg')} style={{width: 300, height: 360, objectFit: 'cover'}} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.14, letterSpacing: -1}}>“Kita mencadangkan supaya peperiksaan yang terpaksa diulang itu disegerakan, tetapi tertakluk kepada percetakan.”</div>
      </div>
      <Src style={{marginTop: 14}}>GAMBAR FAIL: PEJABAT PM, VIA MEDIA SELANGOR</Src>
      <Body at={0.9} style={{marginTop: 40, borderLeft: `8px solid ${AMBER}`, paddingLeft: 22}}>Beliau mahu ia tidak berlarutan hingga pertengahan Januari, tetapi tidak beri tarikh baharu.</Body>
      <Src style={{marginTop: 24}}>SUMBER: ANWAR IBRAHIM, MASJID AL-FALAH USJ 9. PETIKAN: UTUSAN MELAYU PLUS (BULETIN TV3). BARIS BAWAH: FMT.</Src>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, the 8 papers */
const PAPERS: [string, string, boolean][] = [
  ['Sejarah K1', '410,808', true],
  ['Matematik K2', '407,225', true],
  ['Perniagaan K2', '78,632', true],
  ['Biologi K1', '74,391', true],
  ['Biologi K2', '74,391', true],
  ['Sains K1', '309,837', false],
  ['Sains K2', '309,837', false],
  ['Fizik K1', '94,613', false],
];
export const IgSpmUlang3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>8 KERTAS TERJEJAS</Kick>
      <H2 lines={['5 diambil semula,', '3 ditunda.']} size={72} />
      <div style={{marginTop: 30, border: `3px solid ${C.line}`, padding: '10px 20px', background: '#0a0a09'}}>
        <div style={{display: 'flex', fontFamily: MONO, fontSize: 24, color: IG.mid, padding: '6px 0'}}>
          <div style={{flex: 1}}>KERTAS</div>
          <div style={{width: 190, textAlign: 'right'}}>CALON</div>
          <div style={{width: 300, paddingLeft: 30}}>STATUS</div>
        </div>
        {PAPERS.map(([n, c, ulang], i) => (
          <Rise key={n} at={0.3 + i * 0.12} dy={10}>
            <div style={{display: 'flex', alignItems: 'center', borderTop: `1px solid ${C.line}`, padding: '9px 0'}}>
              <div style={{flex: 1, fontWeight: 800, fontSize: 36}}>{n}</div>
              <div style={{width: 190, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 32}}>{c}</div>
              <div style={{width: 300, paddingLeft: 30, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: ulang ? AMBER : C.ink}}>{ulang ? 'AMBIL SEMULA' : 'DITUNDA'}</div>
            </div>
          </Rise>
        ))}
      </div>
      <Body at={1.6} style={{marginTop: 26, fontSize: 36}}>5 kertas sudah dijawab tetapi didapati bocor. 3 lagi belum sempat dijawab. Kertas lain, 7 hingga 17 Dis, ikut jadual.</Body>
      <Src style={{marginTop: 14}}>SUMBER: LEMBAGA PEPERIKSAAN, 2 DIS, VIA FMT. 420,828 CALON SPM 2026.</Src>
    </div>
    <Chrome n={3} total={TOTAL} />
  </Page>
);

/** 4, dates */
export const IgSpmUlang4: React.FC = () => {
  const rows: [string, string, string, boolean][] = [
    ['4 JAN', 'Sesi sekolah 2027 mula.', 'KPM VIA RTM, 3 OKT', false],
    ['11–21 JAN', 'Kertas diambil semula dan ditunda. Tarikh tepat setiap kertas belum diumum.', 'LEMBAGA PEPERIKSAAN, 2 DIS, VIA FMT', true],
    ['25 JAN', 'Daftar MRSM Tingkatan 1 dan 4 (asal 5 Jan).', 'PENGERUSI MARA, 4 DIS', false],
  ];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>TARIKH YANG ANDA PERLU TAHU</Kick>
        {rows.map(([d, txt, src, hot], i) => (
          <Rise key={d} at={0.4 + i * 0.6} dy={14} style={{display: 'flex', gap: 26, marginTop: 34}}>
            <div style={{flex: '0 0 250px', fontFamily: MONO, fontWeight: 800, fontSize: 38, color: hot ? AMBER : C.ink}}>{d}</div>
            <div>
              <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.22}}>{txt}</div>
              <Src style={{marginTop: 6, fontSize: 22}}>{src}</Src>
            </div>
          </Rise>
        ))}
        <Rise at={2.4} dy={14} style={{marginTop: 46, border: `3px dashed ${AMBER}`, padding: '20px 24px'}}>
          <Stamp at={2.6} style={{display: 'inline-block', border: `4px dashed ${AMBER}`, padding: '4px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: AMBER}}>DIPERTIMBANG</Stamp>
          <div style={{marginTop: 14, fontSize: 36, fontWeight: 700, lineHeight: 1.25}}>KPM timbang lewatkan kemasukan Tingkatan 1, kelas dalam talian Tingkatan 2, dan pelajar asrama Tingkatan 5 balik awal. Belum ada keputusan.</div>
          <Src style={{marginTop: 8, fontSize: 22}}>KP PENDIDIKAN AZAM AHMAD KEPADA BERITA HARIAN, VIA KOSMO DAN FMT, 4 DIS</Src>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, known vs not known */
export const IgSpmUlang5: React.FC = () => {
  const unknown = [
    'Tarikh tepat setiap kertas, dan sama ada lebih awal.',
    'Sama ada kemasukan Tingkatan 1 dilewatkan. Menteri Pendidikan dijadual beri penjelasan di Parlimen, Isnin 7 Dis.',
    'Tarikh keputusan SPM dan kemasukan universiti. Belum ada pengumuman rasmi yang kami jumpa.',
  ];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>BELUM DIKETAHUI</Kick>
        <H2 lines={['Apa yang belum', 'diumum lagi.']} size={72} />
        {unknown.map((u, i) => (
          <Rise key={u} at={0.5 + i * 1.4} dy={14} style={{display: 'flex', gap: 22, marginTop: 34}}>
            <div style={{flex: '0 0 52px', height: 52, border: `3px dashed ${AMBER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 32, color: AMBER}}>?</div>
            <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.24}}>{u}</div>
          </Rise>
        ))}
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgSpmUlang6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick="ULANG SPM, SOALAN UNTUK ANDA" size={84}
    lines={[<span key="a"><span style={{color: AMBER}}>Bila</span> patut KPM</span>, 'tetapkan tarikh ulang', '5 kertas SPM ini?']}
    sources="SUMBER: LEMBAGA PEPERIKSAAN, KPM, ANWAR IBRAHIM, MARA, VIA FMT, KOSMO, UTUSAN, RTM, THE STAR."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_SPMULANG = [IgSpmUlang1, IgSpmUlang2, IgSpmUlang3, IgSpmUlang4, IgSpmUlang5, IgSpmUlang6];
