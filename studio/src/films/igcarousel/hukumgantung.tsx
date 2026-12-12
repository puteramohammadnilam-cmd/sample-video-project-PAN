import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';

/** seconds per slide: words / 3 per second, rounded up, min 8 */
export const DUR = [10, 21, 15, 19, 12];

// IG carousel, RADAR "72 tahun penjara diganti hukuman mati" (Mahkamah Rayuan, 30 Nov 2026).
// Wording follows films/radar/hukumgantung/Beats.tsx (Fable-checked). Sensitive case: calm, no photos of people, no victim names.
const TOTAL = 5;
const P = IG.pad;
const CW = IG.w - 2 * P; // 920
const KICK = 'MAHKAMAH RAYUAN, 30 NOV';

const SeriesTag: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
      <div style={{fontFamily: MONO, fontSize: 26}}>#MAHKAMAH</div>
    </div>
  );
};

/** 1, cover: Istana Kehakiman (building only), headline static from frame 0 */
export const IgHukumgantung1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 580, overflow: 'hidden'}}>
        <Img src={staticFile('shared/assets/istana_kehakiman_2026_cc0.jpg')} style={{width: 1080, height: 580, objectFit: 'cover', objectPosition: 'center 55%', transform: `scale(${1.04 + 0.05 * drift})`, filter: 'grayscale(1) brightness(1.0) contrast(1.05)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.8) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 80%,#050505 100%)'}} />
      </div>
      <SeriesTag />
      <div style={{position: 'absolute', left: P, right: P, top: 600}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 20, fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 108}}>72 tahun penjara</div>
          <div style={{fontSize: 80, color: AMBER, marginTop: 8}}>diganti hukuman mati</div>
        </div>
        <p style={{margin: '24px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mid}}>Kes di Melaka, 2019. Panel tiga hakim, sebulat suara.</p>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56}}>Foto: Istana Kehakiman, Wikimedia Commons, CC0</Src>
      <div style={{position: 'absolute', right: P, bottom: 56, fontFamily: MONO, fontSize: 26, color: AMBER, zIndex: 5}}>Swipe</div>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const COL1 = 400; // label column
const COL2 = 250;
const Row: React.FC<{at: number; no: string; what: string}> = ({at, no, what}) => {
  const t = useT();
  const strike = prog(t, at + 0.5, at + 1.1, CAMERA);
  return (
    <Rise at={at} dy={16}>
      <div style={{padding: '24px 0', borderTop: `2px solid ${C.line}`}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 1}}>{no}</div>
        <div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.15, marginTop: 6}}>{what}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 20}}>
          <div style={{flex: `0 0 ${COL1}px`}}>
            <span style={{position: 'relative', display: 'inline-block', fontSize: 36, fontWeight: 600, color: IG.mid, lineHeight: 1.15}}>
              36 tahun + 12 sebatan
              <span style={{position: 'absolute', left: 0, top: '54%', height: 4, width: `${strike * 100}%`, background: C.ink}} />
            </span>
          </div>
          <div style={{fontFamily: MONO, fontSize: 36, color: IG.mid}}>→</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: AMBER, lineHeight: 1.05, opacity: prog(t, at + 0.9, at + 1.3)}}>Hukuman mati</div>
        </div>
      </div>
    </Rise>
  );
};

/** 2, ledger: two charges, High Court term struck, Court of Appeal sentence */
export const IgHukumgantung2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Dua pertuduhan,', 'satu keputusan baru.']} size={66} />
        <div style={{marginTop: 34, display: 'flex', fontFamily: MONO, fontSize: 26, lineHeight: 1.3}}>
          <div style={{flex: `0 0 ${COL1 + 82}px`, color: IG.mid}}>MAHKAMAH TINGGI MELAKA<br />18 OGOS 2025</div>
          <div style={{flex: 1, color: AMBER}}>MAHKAMAH RAYUAN<br />30 NOV 2026</div>
        </div>
        <div style={{marginTop: 16}}>
          <Row at={0.3} no="PERTUDUHAN 1" what="Bunuh isteri, 27 tahun" />
          <Row at={0.9} no="PERTUDUHAN 2" what="Bunuh anak tiri, 11 tahun" />
          <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 2.0, 2.4, CAMERA)})`, transformOrigin: 'left'}} />
        </div>
        <Rise at={2.0} dy={8} style={{marginTop: 26}}>
          <Src>SEBELUM INI: JUMLAH 72 TAHUN DAN 24 SEBATAN, DIJALANI BERTURUT-TURUT. SUMBER: THE STAR, 18 OGOS 2025</Src>
          <Src style={{marginTop: 12, color: AMBER}}>SEBULAT SUARA, PANEL TIGA HAKIM. SUMBER: BERNAMA, 30 NOV</Src>
        </Rise>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3, the court's reason */
export const IgHukumgantung3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>ALASAN MAHKAMAH</Kick>
      <H2 lines={['Dua mangsa,', 'bukan satu.']} size={76} />
      <Rise at={0.3} dy={18} style={{marginTop: 40}}>
        <div style={{background: '#121211', border: `2px solid ${C.line}`, borderLeft: `8px solid ${AMBER}`, padding: '30px 36px 32px'}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: AMBER}}>HAKIM DATUK AZMAN ABDULLAH</div>
          <p style={{margin: '14px 0 0', fontSize: 44, lineHeight: 1.2, fontWeight: 700, fontStyle: 'italic'}}>“Walaupun ia berlaku dalam transaksi yang sama tetapi ia melibatkan dua orang mangsa.”</p>
        </div>
      </Rise>
      <Rise at={1.0} dy={16} style={{marginTop: 38}}>
        <p style={{margin: 0, fontSize: 42, lineHeight: 1.25, fontWeight: 600}}>Rayuan supaya hukuman dijalani serentak ditolak.</p>
      </Rise>
      <Rise at={1.6} dy={16} style={{marginTop: 26}}>
        <p style={{margin: 0, fontSize: 42, lineHeight: 1.25, fontWeight: 600, color: AMBER}}>Mahkamah sifatkan perbuatan itu kejam dan amat menyayat hati.</p>
      </Rise>
      <Rise at={2.0} dy={8} style={{marginTop: 30}}>
        <Src>SUMBER: BERNAMA, 30 NOV</Src>
      </Rise>
    </div>
    <Chrome n={3} total={TOTAL} swipe={false} />
  </Page>
);

/** 4, the law (slide to save): s.302 crop */
export const IgHukumgantung4: React.FC = () => {
  const ch = (CW / 1397) * 350;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>UNDANG-UNDANG</Kick>
        <H2 lines={['Hukuman mati tidak', 'lagi wajib sejak', 'Julai 2023.']} size={66} />
        <Rise at={0.3} dy={16} style={{marginTop: 34}}>
          <div style={{width: CW, height: ch, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,.6)'}}>
            <Img src={staticFile('radar/hukumgantung/s302.png')} style={{width: CW, height: ch, display: 'block'}} />
          </div>
          <Src style={{marginTop: 12}}>KANUN KESEKSAAN S.302, AGC, SETAKAT 4 JULAI 2023</Src>
        </Rise>
        <Rise at={1.2} dy={16} style={{marginTop: 34}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.25, fontWeight: 600}}>Hakim boleh pilih: <span style={{color: AMBER}}>hukuman mati,</span> atau penjara 30 hingga 40 tahun dan sekurang-kurangnya 12 sebatan.</p>
        </Rise>
        <Rise at={2.0} dy={14} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.25, fontWeight: 700}}>Mahkamah Tinggi pilih penjara. Mahkamah Rayuan pilih hukuman mati.</p>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, close */
export const IgHukumgantung5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 380}}>
      <Kick>SETERUSNYA</Kick>
      <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.06, letterSpacing: -1.5, wordSpacing: '0.08em', color: AMBER}}>
        Rayuan ke Mahkamah Persekutuan belum dilaporkan, setakat 1 Dis. Kami kemas kini bila ada.
      </div>
      <Rise at={0.8} dy={12} style={{marginTop: 50}}>
        <p style={{margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 500, color: C.mid}}>Takziah kepada keluarga mangsa.</p>
      </Rise>
    </div>
    <Rise at={1.4} dy={12} style={{position: 'absolute', left: P, bottom: 190}}>
      <div style={{display: 'inline-block', background: AMBER, color: C.bg, fontWeight: 800, fontSize: 34, padding: '14px 28px'}}>Follow @paksinews</div>
    </Rise>
    <Src style={{position: 'absolute', left: P, bottom: 110}}>SUMBER DALAM KOMEN PERTAMA</Src>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

export const IG_HUKUMGANTUNG = [IgHukumgantung1, IgHukumgantung2, IgHukumgantung3, IgHukumgantung4, IgHukumgantung5];
