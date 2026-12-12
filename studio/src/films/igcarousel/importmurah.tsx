import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 16, 12, 14, 14, 14, 12];

// IG carousel, RADAR "Produk import murah, kualiti rendah banjiri pasaran, kata Menteri MITI" (26 Nov 2026).
// Facts only from FMT BM/EN (25 Nov), The Vibes/Newswav (26 Nov), The Star 23 Jul and 27 Aug, ST guideline. Wording matches the film.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'IMPORT MURAH, MITI';
const DIR = 'ig/importmurah/';

const Tag: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 1, ...style}}>{children}</div>
);

/** 1 · cover: illustrated parcels band drifting slowly, hook static from frame 0 */
export const IgImportmurah1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile(`${DIR}cover_parcels.jpg`)} style={{width: 1080, height: 1920, objectFit: 'cover', marginTop: -420, transform: `scale(${1.04 + 0.06 * drift}) translateY(${-30 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 28%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Pengguna</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{KICK} · Kata menteri, 25 Nov</Kick>
        <div style={{margin: '22px 0 26px', fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 1, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Import murah</div>
          <div style={{color: AMBER}}>banjiri pasaran.</div>
        </div>
        <Rise at={0.5} dy={16}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, color: C.mid}}>Kata menteri, barang import dalam talian mesti ikut standard yang sama. Cara semak label elektrik: <span style={{color: C.ink, fontWeight: 700}}>slide 6</span>.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 1.0, 1.6)}}>ILUSTRASI PAKSI</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const SAID: [string, React.ReactNode][] = [
  ['STANDARD SAMA', <>Barang import yang dijual melalui platform e-dagang mesti ikut standard kualiti dan keselamatan yang sama seperti barang tempatan.</>],
  ['KPDN DAN MCMC', <>Perbincangan diadakan dengan Menteri KPDN Armizan Mohd Ali dan MCMC bagi mengenal pasti cara mengawal selia platform e-dagang.</>],
  ['TINDAKAN', <>MCMC akan mempertimbangkan tindakan terhadap platform yang gagal mematuhi standard kualiti.</>],
];

/** 2 · what was said on 25 Nov */
export const IgImportmurah2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Apa yang dikata</Kick>
        <H2 size={64} lines={['Menteri MITI di Majlis', 'SIRIM, Rabu 25 Nov.']} />
        <div style={{marginTop: 44}}>
          {SAID.map(([lab, txt], i) => {
            const at = 0.3 + i * 0.55;
            return (
              <div key={lab} style={{padding: '22px 0', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
                <Slide at={at}>
                  <Tag style={{marginBottom: 10}}>{lab}</Tag>
                  <p style={{margin: 0, fontSize: 38, lineHeight: 1.26, fontWeight: 600}}>{txt}</p>
                </Slide>
              </div>
            );
          })}
          <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 1.9, 2.3, CAMERA)})`, transformOrigin: 'left'}} />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.2, 2.8)}}>SUMBER: FMT, 25 NOV. NEWSWAV, 26 NOV</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3 · board */
export const IgImportmurah3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}: Disahkan, belum diketahui`} title={['Apa dilaporkan,', 'apa belum diketahui.']} size={36}
    note="BERDASARKAN LAPORAN FMT, 25 NOV"
    rows={[
      {chip: 'ok', label: 'DISAHKAN, KATA MENTERI', text: 'Menteri berkata produk import e-dagang mesti ikut standard yang sama. Dilaporkan FMT dan Newswav.'},
      {chip: 'claim', label: 'KENYATAAN SAHAJA', text: 'MCMC akan mempertimbangkan tindakan terhadap platform. Belum ada tindakan diumumkan.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Bila berkuat kuasa, produk mana, tindakan apa.'},
    ]}
  />
);

const HL: [number, number, number, number][] = [[35, 916, 24, 58], [33, 490, 80, 107]];
const QW = 1020;
const QH = 130;

/** 4 · evidence: real FMT headline + quote, Bernama photo */
export const IgImportmurah4: React.FC = () => {
  const t = useT();
  const photo = prog(t, 0.2, 0.8, ARRIVE);
  const head = prog(t, 0.7, 1.3, ARRIVE);
  const quote = prog(t, 1.2, 1.8, ARRIVE);
  const hl = prog(t, 1.8, 2.6);
  const CW = 920;
  const ch = (CW / QW) * QH;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Bukti</Kick>
        <H2 size={62} lines={['Kata menteri, dalam', 'laporan FMT.']} />
      </div>
      <div style={{position: 'absolute', left: P, top: 430, width: 320, height: 222, overflow: 'hidden', borderRadius: 6, boxShadow: '0 12px 28px rgba(0,0,0,.6)', opacity: photo, transform: `translateY(${(1 - photo) * 14}px)`}}>
        <Img src={staticFile(`${DIR}johari.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% 20%'}} />
      </div>
      <div style={{position: 'absolute', left: P + 352, top: 450, width: 548, opacity: photo, transform: `translateY(${(1 - photo) * 10}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.05}}>Johari Abdul Ghani</div>
        <div style={{marginTop: 10, fontFamily: MONO, fontSize: 26, lineHeight: 1.3, color: IG.mid}}>MENTERI PELABURAN, PERDAGANGAN DAN INDUSTRI</div>
        <div style={{marginTop: 10, fontFamily: MONO, fontSize: 26, color: AMBER}}>GAMBAR: BERNAMA, 24 OKT</div>
      </div>
      <div style={{position: 'absolute', left: P, top: 684, width: CW, borderRadius: 6, overflow: 'hidden', boxShadow: '0 14px 34px rgba(0,0,0,.6)', opacity: head, transform: `translateY(${(1 - head) * 16}px)`}}>
        <Img src={staticFile(`${DIR}fmt_head.png`)} style={{width: CW, display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: P, top: 684 + (CW / 1020) * 420 + 20, width: CW, height: ch, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,.6)', opacity: quote, transform: `translateY(${(1 - quote) * 16}px)`}}>
        <Img src={staticFile(`${DIR}fmt_quote.png`)} style={{width: '100%', height: '100%', display: 'block'}} />
        {HL.map(([x0, x1, y0, y1], i) => {
          const ki = prog(hl * HL.length, i, i + 1);
          return <div key={i} style={{position: 'absolute', left: `${(x0 / QW) * 100}%`, width: `${((x1 - x0) / QW) * 100 * ki}%`, top: `${((y0 - 6) / QH) * 100}%`, height: `${((y1 - y0 + 12) / QH) * 100}%`, background: 'rgba(255,176,0,.3)', borderBottom: `4px solid ${AMBER}`}} />;
        })}
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.2, 2.8)}}>TANGKAP LAYAR: FMT, 25 NOV 2026</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · why cheaper, kata menteri (bars are ILUSTRASI) */
const BAR_BASE = 520;
const BAR_CERT = 220;
export const IgImportmurah5: React.FC = () => {
  const t = useT();
  const b1 = prog(t, 0.3, 1.1, ARRIVE);
  const c1 = prog(t, 1.2, 2.0, ARRIVE);
  const b2 = prog(t, 2.2, 3.0, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Kenapa murah</Kick>
        <H2 size={62} lines={['Kata menteri, kenapa', 'harganya lebih murah.']} />
        <Body at={0.3} style={{marginTop: 36, fontSize: 38}}>Pengeluar tempatan perlu tanggung kos pensijilan. Produk asing masuk pasaran tanpa kos itu. {'"'}Sebab itu harganya kelihatan jauh lebih murah,{'"'} katanya.</Body>
        <div style={{marginTop: 48}}>
          <Tag style={{color: C.ink, opacity: b1}}>BUATAN TEMPATAN</Tag>
          <div style={{display: 'flex', marginTop: 12, height: 96}}>
            <div style={{width: BAR_BASE * b1, background: '#EDE7D3', display: 'flex', alignItems: 'center', paddingLeft: 24, overflow: 'hidden'}}><span style={{fontWeight: 800, fontSize: 34, color: '#1A1A18', whiteSpace: 'nowrap'}}>Harga barang</span></div>
            <div style={{width: BAR_CERT * c1, background: AMBER, display: 'flex', alignItems: 'center', paddingLeft: 18, overflow: 'hidden'}}><span style={{fontWeight: 800, fontSize: 30, color: '#050505', whiteSpace: 'nowrap'}}>+ kos sijil</span></div>
          </div>
          <Tag style={{color: C.ink, marginTop: 34, opacity: b2}}>IMPORT TANPA SIJIL</Tag>
          <div style={{display: 'flex', marginTop: 12, height: 96}}>
            <div style={{width: BAR_BASE * b2, background: '#EDE7D3', display: 'flex', alignItems: 'center', paddingLeft: 24, overflow: 'hidden'}}><span style={{fontWeight: 800, fontSize: 34, color: '#1A1A18', whiteSpace: 'nowrap'}}>Harga barang</span></div>
          </div>
        </div>
        <Src style={{marginTop: 26, opacity: prog(t, 2.6, 3.2)}}>ILUSTRASI PAKSI, BUKAN SKALA SEBENAR</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · the useful slide to save */
export const IgImportmurah6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Simpan slide ini</Kick>
        <H2 size={70} lines={['Beli barang elektrik', 'dalam talian?']} />
        <Stamp at={0.5} style={{marginTop: 44, transformOrigin: 'left center'}}>
          <div style={{background: AMBER, color: C.bg, padding: '28px 36px'}}>
            <div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 2}}>PANDUAN SURUHANJAYA TENAGA</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.05, marginTop: 10}}>Cari label ST-SIRIM pada barang itu sendiri, bukan pada kotak.</div>
          </div>
        </Stamp>
        <Rise at={1.4} dy={20} style={{marginTop: 56}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 0.95, letterSpacing: -3, color: AMBER}}>Lebih separuh</div>
          <p style={{margin: '14px 0 0', fontSize: 40, lineHeight: 1.25, fontWeight: 600}}>pengecas telefon yang dijual tiada sijil ST-SIRIM, hasil pemeriksaan rawak pada Julai.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.2, 2.8)}}>SUMBER: SURUHANJAYA TENAGA. TIMBALAN MENTERI KEWANGAN, THE STAR, 23 JUL</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7 · closing question + Follow + sources */
export const IgImportmurah7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={`${KICK}: Soalan untuk anda`} size={80}
    lines={['Apa patut platform buat', 'dengan penjual', <span key="k" style={{color: AMBER}}>barang tanpa sijil?</span>]}
    note="Tulis di ruang komen."
    sources="SUMBER: FMT, 25 NOV 2026. THE STAR, 23 JUL 2026. SURUHANJAYA TENAGA. GAMBAR: BERNAMA. BUNGKUSAN: ILUSTRASI PAKSI."
    more="PAUTAN PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_IMPORTMURAH = [IgImportmurah1, IgImportmurah2, IgImportmurah3, IgImportmurah4, IgImportmurah5, IgImportmurah6, IgImportmurah7];
