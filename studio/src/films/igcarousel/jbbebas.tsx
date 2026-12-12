import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 14, 12, 14, 8];

// IG carousel, RADAR Johor Bahru High Court 11 Dis 2026 (stories_jbbebas.tsx). Single source (The Star 11 Dis): every
// release line is "menurut The Star"; no remission sum; judge's findings as "Hakim:"; no weapon, no night, no victim photo;
// road outlined, no pin. Real artifacts: satellite map, Penal Code page crop (1 Jan 2015 reprint text).
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const SRC = 'THE STAR, 11 DIS 2026';
const KICK = 'Mahkamah Tinggi Johor Bahru';
// held 15 Apr 2021 -> 11 Dec 2026 over the 7-year term (15 Apr 2021 -> 15 Apr 2028)
// Jalan Siu Chin on map1.jpg (OSM ways 106590683 + 644048163, projected onto the dive3 crop)
const ROAD_PX = '594,278 578,287 548,304 519,321 490,338';
const HELD = (Date.UTC(2026, 11, 11) - Date.UTC(2021, 3, 15)) / (Date.UTC(2028, 3, 15) - Date.UTC(2021, 3, 15));

/** 1 · cover: the outlined road, slow push */
export const IgJbbebas1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA); // push ends by 2.6 s (Fable)
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 620, overflow: 'hidden'}}>
        <Img src={staticFile('ig/jbbebas/map1.jpg')} style={{width: 1080, height: 620, objectFit: 'cover', transform: `scale(${1.0 + 0.1 * k})`, filter: 'grayscale(1) brightness(.8)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
        {/* road in amber over the grey map, pushed with it (scale about the centre) */}
        <svg width={1080} height={620} style={{position: 'absolute', inset: 0, transform: `scale(${1.0 + 0.1 * k})`}}>
          <polyline points={ROAD_PX} fill="none" stroke="rgba(5,5,5,.9)" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={ROAD_PX} fill="none" stroke={AMBER} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{position: 'absolute', left: 300, top: 372, background: 'rgba(5,5,5,.88)', border: `2px solid ${AMBER}`, padding: '6px 12px 4px', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2}}>JALAN SIU CHIN</div>
      </div>
      <div style={{position: 'absolute', right: P, top: 170, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#JOHOR</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 650}}>
        <Kick>{KICK}, 11 Dis 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1.04, whiteSpace: 'nowrap', letterSpacing: -1.5}}>
          <div>DITUDUH MEMBUNUH</div>
          <div style={{color: AMBER}}>DIPENJARA 7 TAHUN</div>
          <div>DIJANGKA DIBEBASKAN</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Hakim: tertuduh melampaui had hak mempertahankan diri. Menurut The Star, dia dijangka dibebaskan selepas remisi.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2 · what happened, by date */
export const IgJbbebas2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/jbbebas/map2.jpg" dur={DUR[1]} position="center 50%" dim={0.45} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, apa yang berlaku</Kick>
        <H2 lines={['Didakwa membunuh,', 'disabitkan lebih ringan.']} size={68} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        <Rise at={0.3} dy={16}><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: AMBER, letterSpacing: 2}}>15 APRIL 2021</div></Rise>
        <Body at={0.4}>Mendiang S. Mathi Alagan maut dalam kejadian di Jalan Siu Chin, Johor Bahru.</Body>
        <Rise at={1.1} dy={16} style={{marginTop: 30}}><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: AMBER, letterSpacing: 2}}>KEPUTUSAN</div></Rise>
        <Body at={1.2}>M. Naresh, 37 tahun, didakwa di bawah Seksyen 302 Kanun Keseksaan. Mahkamah Tinggi membuat keputusan pada 11 Disember 2026.</Body>
        <Src style={{marginTop: 20, opacity: prog(t, 1.8, 2.3)}}>{SRC}</Src>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3 · board: reported by one outlet, and what is not known */
export const IgJbbebas3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, keputusan`} title={['Apa yang dilaporkan,', 'apa yang belum.']}
    note="SATU SUMBER: THE STAR, 11 DIS 2026"
    rows={[
      {chip: 'claim', label: 'HAKIM', text: 'Pendakwaan gagal membuktikan kesalahan membunuh.'},
      {chip: 'claim', label: 'HAKIM', text: 'Tertuduh melampaui had hak mempertahankan diri.'},
      {chip: 'claim', label: 'HUKUMAN', text: 'Disabitkan di bawah Seksyen 304(b), dipenjara 7 tahun dari tarikh tangkapan.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Sama ada pendakwaan akan merayu, dan cara remisi dikira.'},
    ]}
  />
);

/** 4 · evidence: the real page of the Penal Code */
export const IgJbbebas4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, apa kata undang-undang</Kick>
        <H2 lines={['Melampaui had hak', 'mempertahankan diri:', 'kesalahan lebih ringan.']} size={64} />
        <Rise at={0.4} dy={22} style={{marginTop: 40, marginLeft: 24 - P, marginRight: 24 - P}}>
          <div style={{background: '#F2F0E8', borderRadius: 6, padding: 12, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
            <Img src={staticFile('jbbebas/s300_exc2_hl.png')} style={{width: '100%', display: 'block'}} />
          </div>
        </Rise>
        <Rise at={1.0} dy={16} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Seksyen 300, Pengecualian 2: jika dilakukan dengan suci hati dan tanpa rancangan.</p>
        </Rise>
        <Src style={{marginTop: 22, opacity: prog(t, 1.6, 2.1)}}>AKTA 574, S.300 PENGECUALIAN 2 (TEKS 1 JAN 2015). PADANAN OLEH PAKSI, TIADA DALAM LAPORAN</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · the useful slide: how the 7 years count (no remission sum) */
export const IgJbbebas5: React.FC = () => {
  const t = useT();
  const fill = HELD * prog(t, 0.4, 1.6, ARRIVE);
  const rest = prog(t, 1.7, 2.2);
  const lab: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.2};
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, simpan untuk faham</Kick>
        <H2 lines={['Hukuman dikira dari', 'tarikh tangkapan.']} size={68} />
        <div style={{position: 'relative', marginTop: 60, height: 300}}>
          <div style={{...lab, color: C.ink, fontSize: 30}}>HUKUMAN: 7 TAHUN</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 54, height: 70, border: `3px solid ${C.mid}`, borderRadius: 6, overflow: 'hidden', background: '#121211'}}>
            <div style={{position: 'absolute', left: `${HELD * 100}%`, top: 0, bottom: 0, right: 0, opacity: rest, background: 'repeating-linear-gradient(135deg, rgba(169,168,162,.6) 0 6px, transparent 6px 18px)'}} />
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: AMBER}} />
          </div>
          <div style={{...lab, position: 'absolute', left: 0, top: 140, color: C.mid}}>15 APR 2021 (DITANGKAP)</div>
          <div style={{...lab, position: 'absolute', right: 0, top: 140, color: C.mid}}>15 APR 2028 (TAMAT 7 TAHUN)</div>
          <div style={{...lab, position: 'absolute', left: 0, top: 192, color: AMBER, opacity: prog(t, 1.4, 1.8)}}>DALAM TAHANAN: HAMPIR 5 TAHUN 8 BULAN</div>
          <div style={{...lab, position: 'absolute', left: 0, top: 240, color: C.mid, opacity: rest, border: `2px dashed ${C.mid}`, padding: '4px 10px 2px'}}>BAKI: KIRA-KIRA 1 TAHUN 4 BULAN, DIKIRA PAKSI</div>
        </div>
        <Rise at={1.8} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.3, fontWeight: 600}}>Banduan boleh diberi remisi, iaitu pengurangan satu pertiga daripada tempoh hukuman.</p>
        </Rise>
        <Src style={{marginTop: 16, opacity: prog(t, 2.0, 2.4)}}>PERATURAN-PERATURAN PENJARA 2000, PERATURAN 43</Src>
        <Src style={{marginTop: 10, opacity: prog(t, 2.0, 2.4)}}>CARA REMISI DIKIRA DALAM KES INI TIDAK DINYATAKAN DALAM LAPORAN.</Src>
        <Rise at={2.0} dy={12} style={{marginTop: 22}}>
          <div style={{display: 'inline-block', background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, padding: '8px 14px 6px'}}>DIJANGKA DIBEBASKAN SELEPAS REMISI, MENURUT THE STAR</div>
        </Rise>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · closing question */
export const IgJbbebas6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={72}
    lines={['Siapakah yang patut', 'menerangkan had hak', <span key="h" style={{color: AMBER}}>mempertahankan diri</span>, 'kepada orang ramai?']}
    sources={`SUMBER: THE STAR (11 DIS 2026), KANUN KESEKSAAN (AKTA 574), PERATURAN-PERATURAN PENJARA 2000. ${CREDIT}`}
  />
);

export const IG_JBBEBAS = [IgJbbebas1, IgJbbebas2, IgJbbebas3, IgJbbebas4, IgJbbebas5, IgJbbebas6];
