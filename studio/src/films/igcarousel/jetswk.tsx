import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';
import {CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 12, 14, 16, 14, 12, 8];

// IG carousel, FOKUS "Jet VVIP Sarawak dibawa ke SPRM" (3 Dis 2026). Strings match films/radar/jetswk/Beats.tsx.
// Claims stay attributed (KATA CHONG vs JAWAPAN). SPRM has said nothing on record. No 'skandal'. Premier's-son claim left out (unproven).
const TOTAL = 7;
const P = IG.pad;
const KICK = 'PRN SARAWAK, KHAMIS 3 DIS';
const CHONG_IMG = 'radar/jetswk/chong_borneopost.jpg';
const CHONG_PHOTO = 'GAMBAR: CHIMON UPON, THE BORNEO POST, 3 DIS';

/** 1, cover: Borneo Post photo at SPRM, headline static from frame 0 */
export const IgJetSwk1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile(CHONG_IMG)} style={{width: 1080, height: 600, objectFit: 'cover', objectPosition: '40% 35%', transform: `scale(${1.04 + 0.08 * drift}) translateX(${-14 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#PRNSarawak</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>Jet VVIP</span> Sarawak</div>
          <div>dibawa ke SPRM</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>DAP serah dokumen. Hornbill kata sewaan ikut prosedur.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 1.6, 2.2)}}>{CHONG_PHOTO}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what Chong handed in: the photo pushes from his face to the letter */
export const IgJetSwk2: React.FC = () => {
  const t = useT();
  const z = prog(t, 0.8, 3.2, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>PEJABAT SPRM KUCHING, 3 DIS</Kick>
        <div style={{marginTop: 22, width: 920, height: 400, overflow: 'hidden'}}>
          <Img src={staticFile(CHONG_IMG)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${30 + 60 * z}% ${35 + 50 * z}%`, transform: `scale(${1 + 0.9 * z})`, transformOrigin: `${30 + 60 * z}% ${35 + 50 * z}%`}} />
        </div>
        <Src style={{marginTop: 10}}>{CHONG_PHOTO}</Src>
        <div style={{marginTop: 18, fontSize: 32, fontWeight: 700}}>Chong Chieng Jen, Pengerusi DAP Sarawak, calon Kota Sentosa.</div>
        <Rise at={0.6} dy={18} style={{marginTop: 26}}>
          <div style={{fontSize: 42, fontWeight: 800, lineHeight: 1.22, color: AMBER}}>Dia serah perjanjian sewa jet 2023 dan minit mesyuarat lembaga Hornbill.</div>
          <Src style={{marginTop: 8}}>SUMBER: SURAT CHONG KEPADA SPRM (GAMBAR), FMT, THE BORNEO POST</Src>
        </Rise>
        <Rise at={2.0} dy={14} style={{marginTop: 22}}>
          <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.28}}>Kata Chong, SPRM beritahu satu laporan sudah dibuat dua hari sebelum itu.</div>
          <Src style={{marginTop: 8}}>SUMBER: CHONG VIA FMT. SPRM BELUM BERI KENYATAAN.</Src>
        </Rise>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, wet vs dry: the add-ons drop out when Chong's version comes in */
export const IgJetSwk3: React.FC = () => {
  const t = useT();
  const dry = prog(t, 3.0, 3.8, CAMERA);
  const chips = ['JET', '+ KREW', '+ PENYELENGGARAAN', '+ INSURANS'];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>SEWA BASAH ATAU SEWA KERING?</Kick>
        <H2 lines={['Dua versi,', 'satu perjanjian.']} size={72} />
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34}}>
          {chips.map((c, i) => {
            const k = prog(t, 0.3 + i * 0.3, 0.8 + i * 0.3, STAMP);
            const out = i > 0 ? dry : 0;
            return (
              <div key={c} style={{opacity: k * (1 - 0.65 * out), transform: `translateY(${out * 26}px)`, fontFamily: MONO, fontSize: 28, padding: '10px 18px', border: `3px ${out > 0.5 ? 'dashed' : 'solid'} ${i === 0 ? AMBER : C.ink}`, color: i === 0 ? AMBER : C.ink}}>{c}</div>
            );
          })}
        </div>
        <Rise at={1.2} dy={16} style={{marginTop: 40}}>
          <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.26}}>Hornbill kata ini <span style={{color: AMBER}}>sewa basah</span>: jet datang bersama krew, penyelenggaraan dan insurans.</div>
          <Src style={{marginTop: 8}}>SUMBER: HORNBILL SKYWAYS VIA FMT, 3 DIS</Src>
        </Rise>
        <Rise at={3.0} dy={16} style={{marginTop: 30}}>
          <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.26}}>Chong kata perjanjian itu tulis <span style={{color: AMBER}}>sewa kering</span>: jet sahaja, tanpa krew dan penyelenggaraan.</div>
          <Src style={{marginTop: 8}}>SUMBER: CHONG VIA FMT, 3 DIS</Src>
        </Rise>
        <Rise at={4.6} dy={14} style={{marginTop: 30}}>
          <div style={{fontSize: 36, fontWeight: 800, color: AMBER, lineHeight: 1.22}}>Hanya isi perjanjian 2023 itu boleh jawab. Salinannya kini di tangan SPRM.</div>
        </Rise>
      </div>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

const ROWS = [
  {label: 'HARGA', claim: 'US$71.77 juta, kira-kira RM300 juta, untuk sewa 5 tahun.', answer: 'Hornbill: tak adil banding dengan harga jet terpakai, sebab sewa termasuk perkhidmatan.', src: 'CHONG VIA THE STAR, 21 OKT. HORNBILL VIA FMT', stamp: 'BELUM DISAHKAN'},
  {label: 'LAPORAN PwC', claim: 'Laporan PwC 2024 dikaitkan dengan sewa jet ini.', answer: 'PwC dan Hornbill: laporan itu untuk cadangan Falcon 7X, bukan jet ini. Chong akui.', src: 'THE STAR, THE MALAYSIA PRESS, 3 DIS', stamp: 'BUKAN JET INI'},
];

/** 4, the ledger: claim vs answer, stamped */
export const IgJetSwk4: React.FC = () => {
  const t = useT();
  const COL = 450;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>DAKWAAN DAN JAWAPAN</Kick>
        <div style={{display: 'flex', gap: 20, marginTop: 26, fontFamily: MONO, fontSize: 28, letterSpacing: 2}}>
          <div style={{width: COL, color: AMBER}}>KATA CHONG</div>
          <div style={{width: COL}}>JAWAPAN</div>
        </div>
        {ROWS.map((r, i) => {
          const at = 0.4 + i * 2.6;
          return (
            <Rise key={r.label} at={at} dy={20} style={{marginTop: 34, position: 'relative'}}>
              <div style={{fontFamily: MONO, fontSize: 24, color: IG.mid, letterSpacing: 2, marginBottom: 8}}>{r.label}</div>
              <div style={{display: 'flex', gap: 20}}>
                <div style={{width: COL, boxSizing: 'border-box', border: `3px solid ${AMBER}`, padding: '16px 18px', fontSize: 33, fontWeight: 700, lineHeight: 1.2, minHeight: 230}}>{r.claim}</div>
                <div style={{width: COL, boxSizing: 'border-box', border: `2px solid #3A3A36`, background: '#0E0E0D', padding: '16px 18px', fontSize: 33, fontWeight: 700, lineHeight: 1.2, minHeight: 230, opacity: prog(t, at + 0.8, at + 1.2)}}>{r.answer}</div>
              </div>
              <Src style={{marginTop: 8}}>SUMBER: {r.src}</Src>
              <Stamp at={at + 1.8} style={{position: 'absolute', left: COL - 230, top: -8}}>
                <div style={{transform: 'rotate(-4deg)', border: `3px solid ${AMBER}`, background: '#050505', padding: '2px 12px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: AMBER}}>{r.stamp}</div>
              </Stamp>
            </Rise>
          );
        })}
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

const Speaker: React.FC<{at: number; img: string; text: string; src: string}> = ({at, img, text, src}) => (
  <Rise at={at} dy={20} style={{display: 'flex', gap: 28, marginTop: 40}}>
    <Wipe at={at} dur={0.6} style={{flex: '0 0 200px'}}>
      <Img src={staticFile(img)} style={{width: 200, height: 240, objectFit: 'cover', objectPosition: '50% 25%', display: 'block'}} />
    </Wipe>
    <div>
      <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.24}}>{text}</div>
      <Src style={{marginTop: 10}}>{src}</Src>
    </div>
  </Rise>
);

/** 5, the state's answer: Uggah, then PBB's Abdul Karim */
export const IgJetSwk5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>JAWAPAN PIHAK NEGERI</Kick>
      <H2 lines={['Kerajaan negeri:', 'ikut prosedur.']} size={72} />
      <Speaker at={0.4} img="radar/jetswk/uggah.jpg" text="Uggah, Timbalan Premier, di DUN 21 Okt: Hornbill ikut prosedur yang betul." src="SUMBER: THE STAR, 21 OKT" />
      <Speaker at={2.4} img="radar/jetswk/karim.jpg" text="“Kalau tak puas hati, buat laporan, dan biar badan bebas siasat.”" src="ABDUL KARIM RAHMAN HAMZAH, KETUA PENERANGAN PBB, 3 DIS. TERJEMAHAN, VIA THE STAR" />
    </div>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

/** 6, the rail to polling day */
export const IgJetSwk6: React.FC = () => (
  <TimelineSlide
    n={6} total={TOTAL} kick="SPRM: BELUM ADA KENYATAAN" title={['Sembilan hari', 'ke hari mengundi.']} size={40} railH={520}
    rows={[
      {date: '3 DIS', text: 'Dokumen diserah kepada SPRM Kuching.', src: 'FMT, THE BORNEO POST'},
      {date: '?', text: 'SPRM belum umum sama ada siasatan dibuka, setakat malam 3 Dis.', src: 'SEMAKAN PAKSI: FMT, THE STAR, SINAR, KOSMO'},
      {date: '8 DIS', text: 'Undi awal.'},
      {date: '12 DIS', text: 'Hari mengundi PRN Sarawak.'},
    ]}
  />
);

export const IgJetSwk7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="PRN SARAWAK, SOALAN UNTUK ANDA" size={80}
    lines={[<span key="a"><span style={{color: AMBER}}>Siapa</span> patut dedahkan</span>, 'perjanjian sewa jet ini', 'sebelum 12 Disember?']}
    sources="SUMBER: FMT, THE BORNEO POST, THE STAR, THE MALAYSIA PRESS, DAYAKDAILY."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_JETSWK = [IgJetSwk1, IgJetSwk2, IgJetSwk3, IgJetSwk4, IgJetSwk5, IgJetSwk6, IgJetSwk7];
