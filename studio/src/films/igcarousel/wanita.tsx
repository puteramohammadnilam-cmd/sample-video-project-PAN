import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';
import {Dial} from '../wanita/SceneHook';
import {markMin} from '../wanita/data';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 13, 12, 10, 8];

// IG carousel, FOKUS Keganasan terhadap wanita (25 Nov 2026). Facts and wording follow the film (films/wanita/data.ts,
// Fable plan + stills review). No victim photos, no faces, no injury imagery. Global numbers say "di seluruh dunia".
const TOTAL = 6;
const P = IG.pad;

/** 1, cover: the one-hour dial lights its 5 marks; headline static from frame 0 */
export const IgWanita1: React.FC = () => {
  const t = useT();
  const sweep = prog(t, 0.2, 3.2);
  const lit = [0, 1, 2, 3, 4].reduce((n, i) => n + prog(t, 0.2 + (3 * markMin(i)) / 60, 0.55 + (3 * markMin(i)) / 60), 0);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <Dial cx={540} cy={390} r={200} sweep={sweep} lit={lit} />
      <div style={{position: 'absolute', left: 340, top: 300, width: 400, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 170, lineHeight: '170px', color: AMBER}}>5</div>
      <div style={{position: 'absolute', left: 340, top: 470, width: 400, textAlign: 'center', fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: IG.mid}}>PURATA SEJAM</div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Wanita</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 630}}>
        <Kick>Di seluruh dunia, 2025</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{color: AMBER}}>5 wanita dibunuh</div>
          <div>setiap jam oleh</div>
          <div>pasangan atau ahli</div>
          <div>keluarga</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: IG.mid}}>Kata PBB, 24 Nov. Di Malaysia, PDRM rekod 7,391 kes keganasan rumah tangga pada 2025.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.6, 3.2)}}>SUMBER: UN NEWS, 24 NOV 2026. PDRM MELALUI KPWKM, 5 NOV 2026</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgWanita2: React.FC = () => (
  <BoardSlide
    n={2} total={TOTAL} kick="Di Malaysia" title={['Kes keganasan rumah', 'tangga direkod PDRM.']} size={36}
    note="SUMBER: PDRM MELALUI MENTERI KPWKM, 5 NOV 2026 (RTM). THE STAR (BERNAMA), 25 NOV 2026"
    rows={[
      {chip: 'ok', label: '2025', text: '7,391 kes keganasan rumah tangga direkodkan.'},
      {chip: 'ok', label: '2024', text: '7,116 kes.'},
      {chip: 'ok', label: 'JANUARI HINGGA SEPTEMBER 2026', text: '5,862 kes, kira-kira 21 kes sehari (dikira PAKSI).'},
      {chip: 'claim', label: 'BUKAN WANITA SAHAJA', text: 'Akta Keganasan Rumah Tangga juga melindungi lelaki dan bekas pasangan.'},
    ]}
  />
);

/** 3, the slide to save: safety first, then the lawyer's three kinds of evidence */
export const IgWanita3: React.FC = () => {
  const t = useT();
  const steps = [
    ['Gambar', 'Ambil gambar atau video kecederaan. Pastikan muka anda nampak.'],
    ['Mesej', 'Screenshot mesej ugutan. Pastikan nombor pengirim nampak. Jangan edit.'],
    ['Catatan', 'Catat tarikh, masa dan jenis setiap kejadian.'],
  ];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Kata peguam Nor Zabetha Muhamad Nor</Kick>
        <Rise at={0.2} dy={22} style={{marginTop: 26}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '24px 32px'}}>
            <div style={{fontWeight: 800, fontSize: 46, lineHeight: 1.1, color: AMBER}}>Dalam bahaya?</div>
            <div style={{fontWeight: 700, fontSize: 36, lineHeight: 1.25, marginTop: 8}}>Segera minta bantuan polis, Jabatan Kebajikan Masyarakat atau pengawal keselamatan di kawasan rumah.</div>
          </div>
        </Rise>
        <Rise at={0.9} dy={18} style={{marginTop: 40}}>
          <H2 lines={['Kalau selamat,', 'simpan bukti dari awal:']} size={60} />
        </Rise>
        {steps.map(([k, s], i) => (
          <Rise key={k} at={1.4 + i * 0.5} dy={16} style={{marginTop: 22, display: 'flex', gap: 22, alignItems: 'flex-start'}}>
            <div style={{flex: '0 0 56px', height: 56, background: AMBER, color: C.bg, fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontSize: 36, lineHeight: 1.25, fontWeight: 600}}><b>{k}.</b> {s}</div>
          </Rise>
        ))}
        <Rise at={3.0} dy={14} style={{marginTop: 34}}>
          <div style={{fontSize: 30, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={32} height={32} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 32px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slide ini.
          </div>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.5)}}>SUMBER: THE STAR (BERNAMA), 25 NOV 2026</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgWanita4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick="Akta Keganasan Rumah Tangga 1994" title={['Perintah Perlindungan', 'Kecemasan.']} size={36}
    note="SUMBER: AKTA 521, S.3A, S.4, S.5, CETAKAN SEMULA AGC 2023"
    rows={[
      {chip: 'ok', label: 'JKM', text: 'Mangsa boleh mohon sendiri kepada pegawai kebajikan masyarakat.'},
      {chip: 'ok', label: '2 JAM', text: 'Perintah dikeluarkan dalam 2 jam selepas mohon, jika boleh.'},
      {chip: 'ok', label: 'TANPA LAPORAN POLIS', text: 'Laporan polis tidak diperlukan.'},
      {chip: 'ok', label: '7 HARI', text: 'Sah 7 hari. Perlindungan lebih lama dimohon melalui mahkamah.'},
    ]}
  />
);

/** 5, the second slide to save: help lines */
export const IgWanita5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>Simpan nombor ini</Kick>
        <H2 lines={['Talian bantuan.']} />
        <Rise at={0.3} dy={24} style={{marginTop: 36}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '26px 34px'}}>
            <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2}}>TALIAN KASIH, 24 JAM</div>
            <div style={{fontWeight: 800, fontSize: 130, color: AMBER, letterSpacing: -3, lineHeight: 1.05}}>15999</div>
            <div style={{fontWeight: 700, fontSize: 38}}>WhatsApp 019-261 5999</div>
          </div>
        </Rise>
        <Rise at={0.9} dy={20} style={{marginTop: 24}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '24px 34px'}}>
            <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2}}>WOMEN’S AID ORGANISATION (WAO)</div>
            <div style={{fontWeight: 800, fontSize: 72, letterSpacing: -2, lineHeight: 1.1}}>03-3000 8858</div>
            <div style={{fontWeight: 700, fontSize: 38}}>WhatsApp TINA 018-988 8058</div>
          </div>
        </Rise>
        <Rise at={1.5} dy={16} style={{marginTop: 26}}>
          <div style={{fontWeight: 800, fontSize: 52}}>Kecemasan: 999</div>
        </Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 2.0, 2.5)}}>SUMBER: KPWKM (TALIAN KASIH), WAO.ORG.MY</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgWanita6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick="Hari Antarabangsa Penghapusan Keganasan Terhadap Wanita, 25 Nov" size={80}
    lines={['Kenal seseorang yang', 'perlukan bantuan?', <span key="k" style={{color: AMBER}}>Kongsi nombor ini.</span>]}
    note="Talian Kasih 15999, 24 jam. WhatsApp 019-261 5999."
    sources="SUMBER: UN NEWS, UNODC DAN UN WOMEN (24 NOV 2026). PDRM MELALUI KPWKM (5 NOV 2026). THE STAR (BERNAMA, 25 NOV 2026). AKTA 521: AGC."
    more="SUMBER PENUH DALAM KAPSYEN"
  />
);

export const IG_WANITA = [IgWanita1, IgWanita2, IgWanita3, IgWanita4, IgWanita5, IgWanita6];
