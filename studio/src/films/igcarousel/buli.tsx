import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s) */
export const DUR = [10, 17, 14, 10, 10, 17, 10];

// IG carousel, FOKUS "Aduan buli tanpa nama" (9 Dis 2026). Facts: KPM written replies in the Dewan Rakyat dated 8 Dis (The Star, 9 Dis),
// KPM pages and SISPAA form checked by PAKSI on 9 Dis, The Star 21 Nov 2025, RTM. Every KPM claim stays attributed.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'ADUAN BULI TANPA NAMA';
const SRC_KPM = 'SUMBER: JAWAPAN BERTULIS KPM, DEWAN RAKYAT, 8 DIS (THE STAR, 9 DIS)';

const Push: React.FC<{src: string; w: number; h: number; pos: string}> = ({src, w, h, pos}) => {
  const k = prog(useT(), 0, 2.6, CAMERA);
  return <Img src={staticFile(src)} style={{width: w, height: h, objectFit: 'cover', objectPosition: pos, transform: `scale(${1.02 + 0.08 * k})`, transformOrigin: '50% 50%', filter: 'brightness(.9)'}} />;
};

const Tag: React.FC<{children: string; bg?: string}> = ({children, bg = IG.mid}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, color: C.bg, background: bg, padding: '4px 14px'}}>{children}</div>
);

/** 1, cover */
export const IgBuli1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Push src="radar/buli/cover_hero.jpg" w={1080} h={560} pos="50% 55%" />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
        <div style={{position: 'absolute', left: P, bottom: 40}}><Tag>ILUSTRASI</Tag></div>
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Pendidikan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 68}}>Aduan buli tanpa nama:</div>
          <div style={{fontSize: 68}}>tiada kebocoran</div>
          <div style={{fontSize: 68}}>dilaporkan,</div>
          <div style={{fontSize: 76, color: AMBER, marginTop: 12}}>kata KPM.</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Slaid 6: ke mana boleh mengadu buli. Simpan untuk kemudian.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>GAMBAR: ILUSTRASI PAKSI</Src>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 2, what KPM said */
export const IgBuli2: React.FC = () => (
  <BoardSlide
    n={2} total={TOTAL} kick={KICK} title={['Jawapan bertulis KPM', 'pada 8 Disember']} size={34}
    rows={[
      {chip: 'claim', label: 'SOALAN', text: 'Dr. Ahmad Fakhruddin Fakhrurazi, Ahli Parlimen Kuala Kedah, bertanya sejauh mana saksi dan mangsa buli dilindungi.'},
      {chip: 'claim', label: 'MENURUT KPM', text: 'Pengadu, saksi dan pemberi maklumat tidak perlu mendedahkan identiti mereka.'},
      {chip: 'claim', label: 'MENURUT KPM', text: 'Kerahsiaan saluran aduan tanpa nama kekal 100 peratus, dan tiada kebocoran dilaporkan pada peringkat aduan atau siasatan.'},
    ]}
    note={SRC_KPM}
  />
);

/** 3, board: KPM said / PAKSI checked / not known */
export const IgBuli3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={KICK} title={['Dakwaan, semakan', 'dan yang belum diketahui']} size={34}
    rows={[
      {chip: 'claim', label: 'KPM BERKATA', text: 'Kerahsiaan kekal 100 peratus dan tiada kebocoran dilaporkan.'},
      {chip: 'ok', label: 'DISEMAK PAKSI', text: 'Borang SISPAA mewajibkan nama, e-mel, nombor pengenalan dan alamat.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Saluran tanpa nama yang dimaksudkan tidak dinamakan. Laporan tentang jawapan itu tidak menyebut sebarang semakan bebas.'},
    ]}
    note="PAKSI TIDAK MENGUJI SALURAN TELEFON DAN WHATSAPP."
  />
);

const FORM_W = 920;
const FORM_SC = FORM_W / 727;
const FORM_TOP = 420;
const ROWS: [number, number][] = [[50, 92], [97, 139], [192, 234], [238, 360]];

/** 4, evidence: the SISPAA form */
export const IgBuli4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Borang SISPAA mewajibkan', 'maklumat peribadi']} size={62} />
      </div>
      <Rise at={0.2} dy={16} style={{position: 'absolute', left: P, top: FORM_TOP}}>
        <Img src={staticFile('radar/buli/sispaa_form.jpg')} style={{display: 'block', width: FORM_W, border: `2px solid ${C.line}`}} />
      </Rise>
      {ROWS.map(([a, b], i) => {
        const k = prog(t, 0.8 + i * 0.4, 1.1 + i * 0.4, STAMP);
        return <div key={i} style={{position: 'absolute', boxSizing: 'border-box', left: P - 6, top: FORM_TOP + a * FORM_SC - 4, width: FORM_W + 12, height: (b - a) * FORM_SC + 8, border: `4px solid ${AMBER}`, opacity: k}} />;
      })}
      <Src style={{position: 'absolute', left: P, right: P, top: FORM_TOP + 412 * FORM_SC + 16, opacity: prog(t, 0.6, 1.0)}}>TANGKAPAN SKRIN MOE.SPAB.GOV.MY, 9 DIS 2026</Src>
      <Rise at={2.0} dy={14} style={{position: 'absolute', left: P, right: P, top: FORM_TOP + 412 * FORM_SC + 90}}>
        <p style={{margin: 0, fontSize: 38, lineHeight: 1.26, fontWeight: 700}}>Nama, e-mel, nombor pengenalan dan alamat wajib diisi.</p>
        <p style={{margin: '18px 0 0', fontSize: 30, lineHeight: 1.3, fontWeight: 600, color: IG.mid}}>PAKSI tidak menguji saluran telefon dan WhatsApp.</p>
      </Rise>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, before: Yeo Bee Yin, Nov 2025 */
export const IgBuli5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>SEBELUM INI, NOVEMBER 2025</Kick>
        <H2 lines={['Yeo Bee Yin']} size={76} />
        <div style={{marginTop: 14, fontFamily: MONO, fontSize: 26, lineHeight: 1.4, color: IG.mid}}>PENGERUSI JAWATANKUASA PILIHAN KHAS PARLIMEN (WANITA, KANAK-KANAK DAN PEMBANGUNAN MASYARAKAT), KETIKA ITU</div>
      </div>
      <Rise at={0.4} dy={20} style={{position: 'absolute', left: P, right: P, top: 520}}>
        <div style={{border: `2px solid ${C.line}`, borderLeftWidth: 8, borderLeftColor: AMBER, padding: '34px 34px'}}>
          <p style={{margin: 0, fontSize: 50, lineHeight: 1.22, fontWeight: 800}}>Walaupun peti aduan di sekolah sepatutnya tanpa nama, peti itu diletakkan di lokasi yang terlalu terdedah.</p>
          <div style={{marginTop: 24}}><Tag>TERJEMAHAN</Tag></div>
        </div>
      </Rise>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 1.6, 2.2), lineHeight: 1.3}}>SUMBER: THE STAR, 21 NOV 2025. TERJEMAHAN PAKSI</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

const Card: React.FC<{at: number; chip: string; hot?: boolean; big?: string[]; text: string; sub?: string}> = ({at, chip, hot, big, text, sub}) => (
  <div style={{padding: '18px 0 20px', borderTop: `2px solid ${C.line}`}}>
    <Stamp at={at}><div style={{marginBottom: 10}}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, ...(hot ? {background: AMBER, color: C.bg} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{chip}</span></div></Stamp>
    <Rise at={at + 0.15} dy={12}>
      {big ? big.map((b) => <div key={b} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1}}>{b}</div>) : null}
      <p style={{margin: big ? '8px 0 0' : 0, fontSize: 32, lineHeight: 1.25, fontWeight: 500}}>{text}</p>
      {sub ? <Src style={{marginTop: 6}}>{sub}</Src> : null}
    </Rise>
  </div>
);

/** 6, the useful slide to save */
export const IgBuli6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Ke mana boleh mengadu']} size={64} />
        <div style={{marginTop: 24}}>
          <Card at={0.3} hot chip="SALURAN ADUAN BULI KPM" big={['03-8884 9325', 'WhatsApp 014-800 9325']} text="Atau borang SISPAA. Hanya untuk buli antara murid di sekolah KPM." />
          <Card at={0.9} chip="TRIBUNAL ANTIBULI" text="Jika tidak selesai di sekolah, permohonan boleh dibuat di tab.bheuu.gov.my." />
          <Card at={1.5} chip="LAPORAN POLIS" text="Jika ada kecederaan atau ugutan, buat laporan polis." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: ADUANBULI.MOE.GOV.MY (9 DIS), RTM (16 JUN 2026, 11 JUL 2025), TAB.BHEUU.GOV.MY</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, close */
export const IgBuli7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={56}
    lines={[<span key="a"><span style={{color: AMBER}}>Siapakah</span> yang patut menyemak</span>, 'sama ada identiti pengadu buli', 'benar-benar dirahsiakan?']}
    note="Tulis jawapan anda di ruangan komen."
    sources="SUMBER: THE STAR (9 DIS 2026, 21 NOV 2025), RTM, ADUANBULI.MOE.GOV.MY."
  />
);

export const IG_BULI = [IgBuli1, IgBuli2, IgBuli3, IgBuli4, IgBuli5, IgBuli6, IgBuli7];
