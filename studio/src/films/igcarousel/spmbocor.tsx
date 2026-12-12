import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [10, 10, 8, 14, 8];

// IG carousel, RADAR Soalan SPM Pendidikan Moral didakwa bocor (25 Nov 2026). Wording follows the film
// (films/radar/stories_spmbocor.tsx). Never shows the viral screenshots, never names the poster.
const TOTAL = 5;
const P = IG.pad;
const KICK = 'Dakwaan di Threads, 25 Nov';

/** 1, cover: typographic, no photo, headline static from frame 0 */
export const IgSpmBocor1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#SPM</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 330}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '30px 0', fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 0.98, letterSpacing: -3, wordSpacing: '0.08em'}}>
          <div>Soalan SPM</div>
          <div>Pendidikan</div>
          <div>Moral</div>
          <div style={{color: AMBER}}>didakwa bocor,</div>
          <div>belum disahkan.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: IG.mid}}>LP balas di Threads dan minta maklumat untuk siasatan lanjut.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.6, 3.2)}}>SUMBER: KOSMO, 25 NOV 2026</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what went viral: the screenshots are not shown */
export const IgSpmBocor2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Apa yang tular</Kick>
        <H2 size={62} lines={['Tangkap layar yang tular', 'dipercayai kertas soalan', 'dan dokumen seperti skema', 'pemarkahan Moral.']} />
        <Rise at={0.8} dy={16} style={{marginTop: 36}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 800, color: AMBER}}>PAKSI tidak memaparkan tangkap layar itu.</p>
        </Rise>
        <Stamp at={1.6} style={{marginTop: 70, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 52, padding: '20px 34px'}}>420,879 CALON SPM 2026</div>
        </Stamp>
        <Src style={{marginTop: 16, opacity: prog(t, 2.0, 2.5)}}>SUMBER: KPM, MELALUI RTM, 18 OGOS 2026</Src>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.2, 2.8)}}>SUMBER: KOSMO, 25 NOV 2026</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, the Kosmo report crop */
export const IgSpmBocor3: React.FC = () => {
  const t = useT();
  const W = 920;
  const IW = 1040;
  const IH = 644;
  const H = Math.round((W * IH) / IW);
  const hl = prog(t, 0.8, 2.6);
  const rects: [number, number, number, number][] = [[16, 1014, 534, 582], [16, 662, 583, 630]];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Jawapan Lembaga Peperiksaan</Kick>
        <H2 size={62} lines={['LP minta individu itu', 'hantar maklumat untuk', 'siasatan lanjut.']} />
      </div>
      <div style={{position: 'absolute', left: (1080 - W) / 2, top: 560, width: W, height: H, overflow: 'hidden', background: '#fff', borderRadius: 6}}>
        <Img src={staticFile('radar/spmbocor/kosmo_lp_card.png')} style={{width: '100%', height: '100%', display: 'block'}} />
        {rects.map(([x0, x1, y0, y1], i) => {
          const k = prog(hl * rects.length, i, i + 1);
          return <div key={i} style={{position: 'absolute', left: `${(x0 / IW) * 100}%`, width: `${((x1 - x0) / IW) * 100 * k}%`, top: `${(y0 / IH) * 100}%`, height: `${((y1 - y0) / IH) * 100}%`, background: 'rgba(255,176,0,0.3)', borderBottom: `4px solid ${AMBER}`}} />;
        })}
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.2, 2.8)}}>LAPORAN KOSMO, 25 NOV 2026, 3.49 PTG</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgSpmBocor4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick="Rekod, bukan senarai penuh" title={['Sejak Dis 2024,', '4 dakwaan bocor SPM', 'dinafikan.']}
    note="REKOD LAMA BUKAN JAWAPAN KES INI. TARIKH IALAH TARIKH LAPORAN."
    size={32}
    rows={[
      {chip: 'no', label: '19 DIS 2024', text: 'Ujian Bertutur BI: dinafikan Menteri Pendidikan (The Star).'},
      {chip: 'no', label: '9 JAN 2025', text: 'Kertas Sejarah: dinafikan KPM (The Star).'},
      {chip: 'no', label: '11 NOV 2025', text: 'Ujian Bertutur BM dan BI: dinafikan KPM (Malaysia Gazette).'},
      {chip: 'no', label: '3 NOV 2026', text: 'Ujian Bertutur BI: dinafikan Lembaga Peperiksaan (Kosmo).'},
      {chip: 'claim', label: '25 NOV 2026', text: 'Kertas Pendidikan Moral: belum ada keputusan rasmi (Kosmo).'},
    ]}
  />
);

export const IgSpmBocor5: React.FC = () => (
  <CloseSlide
    n={5} total={TOTAL} kick={KICK} size={80}
    lines={['Bila patut Lembaga', <span key="a" style={{color: AMBER}}>Peperiksaan beri</span>, <span key="b" style={{color: AMBER}}>penjelasan rasmi</span>, 'kepada calon SPM?']}
    note="Tulis di ruang komen."
    sources="SUMBER: KOSMO, 25 NOV 2026. LOBAK MERAH, 25 NOV 2026. THE STAR (19 DIS 2024, 9 JAN 2025, 3 NOV 2026). MALAYSIA GAZETTE, 11 NOV 2025. RTM, 18 OGOS 2026."
    more="SUMBER PENUH DALAM KAPSYEN"
  />
);

export const IG_SPMBOCOR = [IgSpmBocor1, IgSpmBocor2, IgSpmBocor3, IgSpmBocor4, IgSpmBocor5];
