import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 10, 12, 8];

// IG carousel, RADAR Harga beras RM2.60-2.80 (25 Nov 2026). Facts and wording follow the film (films/radar/stories_beras.tsx,
// research/plan_beras.md). Single outlet: The Star 25 Nov reporting the minister's written reply of 24 Nov. No Cabinet date.
const TOTAL = 5;
const P = IG.pad;
const KICK = 'Jawapan bertulis Parlimen, 24 Nov';
const SRC = 'SUMBER: MENTERI PERTANIAN DAN KETERJAMINAN MAKANAN, JAWAPAN BERTULIS PARLIMEN 24 NOV, MELALUI THE STAR 25 NOV';

/** 1, cover: the sack (ILUSTRASI), headline static from frame 0 */
export const IgBeras1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 640, overflow: 'hidden'}}>
        <Img src={staticFile('radar/beras/cover_sack.jpg')} style={{position: 'absolute', left: 0, top: -260, width: 1080, transform: `scale(${1.02 + 0.05 * drift})`, transformOrigin: '50% 40%'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 28%,rgba(5,5,5,0) 78%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Beras</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 660}}>
        <Kick>{`Seluruh negara, ${KICK.toLowerCase()}`}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Harga beras di kedai</div>
          <div>kekal <span style={{color: AMBER}}>RM2.60 hingga</span></div>
          <div style={{color: AMBER}}>RM2.80 sekilo</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: IG.mid}}>Ikut kos pengeluaran tempatan sekarang, anggaran RM3 hingga RM3.20 sekilo, kata Menteri Pertanian.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.6, 3.2)}}>GAMBAR KAMPIT: ILUSTRASI. SUMBER: THE STAR, 25 NOV 2026</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** a shelf price tag; ghost = the minister's estimate (dashed) */
const Tag: React.FC<{label: string; big: string; unit: string; note?: string; ghost?: boolean; at: number}> = ({label, big, unit, note, ghost, at}) => (
  <Rise at={at} dy={22} style={{marginTop: 26}}>
    <div style={{position: 'relative', height: 186, borderRadius: 8, background: ghost ? 'transparent' : '#EDE7D3', border: ghost ? `3px dashed ${IG.mid}` : 'none', color: ghost ? IG.mid : '#26241C'}}>
      <div style={{position: 'absolute', left: 28, top: 18, fontFamily: MONO, fontWeight: 800, fontSize: 26}}>{label}</div>
      <div style={{position: 'absolute', right: 28, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 24}}>{unit}</div>
      <div style={{position: 'absolute', left: 24, top: 54, fontFamily: SANS, fontWeight: 800, fontSize: 98, lineHeight: 1, letterSpacing: -3}}>{big}</div>
      {note ? <div style={{position: 'absolute', right: 28, bottom: 14, fontFamily: MONO, fontWeight: 700, fontSize: 22}}>{note}</div> : null}
    </div>
  </Rise>
);

/** 2, the save slide: a kilo and a 10 kg bag, side by side in time */
export const IgBeras2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>Anggaran Menteri Pertanian</Kick>
        <H2 lines={['Ikut kos pengeluaran,', <span key="a">harga dianggar <span style={{color: AMBER}}>lebih tinggi.</span></span>]} size={58} />
        <Tag at={0.4} label="HARGA DI KEDAI, KATA MENTERI" big="RM2.60–2.80" unit="SEKILO" />
        <Tag at={1.0} ghost label="IKUT KOS PENGELUARAN TEMPATAN" big="RM3.00–3.20" unit="SEKILO" note="ANGGARAN MENTERI" />
        <Rise at={1.8} dy={16} style={{marginTop: 30}}>
          <div style={{fontSize: 40, fontWeight: 800}}>Untuk beg 10 kilo, kiraan PAKSI: <span style={{color: AMBER}}>RM26–28</span> berbanding RM30–32, beza kira-kira <span style={{color: AMBER}}>RM4 hingga RM6.</span></div>
        </Rise>
        <Src style={{marginTop: 20, color: AMBER, opacity: prog(t, 2.6, 3.1)}}>DIKIRA PAKSI: HARGA SEKILO DIDARAB 10</Src>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, the real Star paragraph */
export const IgBeras3: React.FC = () => {
  const t = useT();
  const W = 920;
  const H = Math.round((W * 450) / 1040);
  const hl = prog(t, 0.8, 2.6);
  const rects: [number, number, number, number][] = [[160, 626, 78, 118], [421, 864, 134, 174], [671, 989, 342, 382]];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>The Star, 25 Nov</Kick>
        <H2 lines={['Kata menteri, seperti', 'dilaporkan The Star.']} />
      </div>
      <div style={{position: 'absolute', left: (1080 - W) / 2, top: 470, width: W, height: H, overflow: 'hidden', background: '#fff', borderRadius: 6}}>
        <Img src={staticFile('radar/beras/star_price.png')} style={{width: '100%', height: '100%', display: 'block'}} />
        {rects.map(([x0, x1, y0, y1], i) => {
          const k = prog(hl * rects.length, i, i + 1);
          return <div key={i} style={{position: 'absolute', left: `${(x0 / 1040) * 100}%`, width: `${((x1 - x0) / 1040) * 100 * k}%`, top: `${(y0 / 450) * 100}%`, height: `${((y1 - y0) / 450) * 100}%`, background: 'rgba(255,176,0,0.3)', borderBottom: `4px solid ${AMBER}`}} />;
        })}
      </div>
      <Rise at={1.6} dy={14} style={{position: 'absolute', left: P, right: P, top: 470 + H + 30}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.35}}>Laporan The Star <span style={{color: AMBER, fontWeight: 800}}>tidak menyebut</span> jumlah rebat itu.</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.2, 2.8)}}>TANGKAP LAYAR: THE STAR, 25 NOV 2026</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgBeras4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick={KICK} title={['Apa yang menteri', 'kata.']}
    note={SRC}
    rows={[
      {chip: 'ok', label: 'HARGA DI KEDAI', text: 'Menteri kata harga beras di kedai kekal RM2.60 hingga RM2.80 sekilo.'},
      {chip: 'ok', label: 'CARANYA', text: 'Beras tempatan dicampur beras import, ditambah program rebat untuk pemborong.'},
      {chip: 'claim', label: 'ANGGARAN MENTERI', text: 'Ikut kos pengeluaran tempatan sekarang, RM3 hingga RM3.20 sekilo.'},
      {chip: 'no', label: 'TIDAK DISEBUT', text: 'Jumlah rebat kepada pemborong, dalam laporan The Star.'},
    ]}
  />
);

export const IgBeras5: React.FC = () => (
  <CloseSlide
    n={5} total={TOTAL} kick={KICK} size={84}
    lines={['Bila patut kerajaan', <span key="k" style={{color: AMBER}}>umum jumlah rebat</span>, <span key="k2" style={{color: AMBER}}>beras ini?</span>]}
    note="Tulis di ruang komen."
    sources={SRC + '.'}
    more="SUMBER PENUH DALAM KAPSYEN"
  />
);

export const IG_BERAS = [IgBeras1, IgBeras2, IgBeras3, IgBeras4, IgBeras5];
