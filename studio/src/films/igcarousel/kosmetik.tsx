import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [9, 17, 14, 16, 14, 15, 9];

// IG carousel, RADAR kosmetik (23 Nov 2026). No product pictures, only type plates. Ipoh man "memiliki" the product.
const TOTAL = 7;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

/** 1, cover: whole Malaysia on the real satellite base, land tinted, slow drift */
export const IgKosmetik1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, CAMERA);
  const lit = 0.35 * prog(t, 0.3, 1.1, CAMERA);
  const S = 0.52;
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 640, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -261, top: -150, width: 3072 * S, height: 2112 * S, transform: `scale(${1.0 + 0.05 * drift})`, transformOrigin: '800px 330px'}}>
          <Img src={staticFile('radar/seasia.jpg')} style={{width: '100%', height: '100%', filter: 'grayscale(1) brightness(.75)'}} />
          <Img src={staticFile('radar/seasia_malaysia.png')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', mixBlendMode: 'screen', opacity: lit}} />
        </div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 22%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 120, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Kesihatan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 680}}>
        <Kick>KKM, DILAPOR 23 NOV</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>2</span> kosmetik</div>
          <div>dilarang dijual</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 32, lineHeight: 1.33, color: C.mid}}>Kes lain di Ipoh: lelaki didenda RM10,000 kerana memiliki produk pelangsing tidak berdaftar. Cara semak produk: slaid 6.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Plate: React.FC<{at: number; name: string; trace: string; line: string}> = ({at, name, trace, line}) => (
  <div style={{position: 'relative', background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '20px 30px 22px', marginBottom: 24, height: 356, boxSizing: 'border-box'}}>
    <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid}}>ILUSTRASI</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.05, letterSpacing: -1, marginTop: 6}}>{name}</div>
    <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginTop: 10, letterSpacing: 1}}>KKM KESAN: {trace}</div>
    <Rise at={at + 0.2} dy={14}><p style={{margin: '10px 0 0', fontSize: 34, lineHeight: 1.26, fontWeight: 600, width: 640}}>{line}</p></Rise>
    <div style={{position: 'absolute', right: 24, bottom: 22}}>
      <Stamp at={at} style={{transformOrigin: 'center'}}>
        <div style={{transform: 'rotate(-6deg)', border: `4px solid ${AMBER}`, color: AMBER, fontFamily: MONO, fontSize: 28, fontWeight: 700, padding: '6px 12px', background: 'rgba(5,5,5,.85)'}}>DILARANG DIJUAL</div>
      </Stamp>
    </div>
  </div>
);

/** 2, the two products as type plates */
export const IgKosmetik2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>KKM, DUA KOSMETIK DILARANG DIJUAL</Kick>
        <H2 lines={['Dua produk, dua bahan.']} size={68} />
        <div style={{marginTop: 34}}>
          <Plate at={0.4} name="Toporin-Hydra Sensitive Cream" trace="MICONAZOLE" line="Miconazole ialah ubat. Ia tidak dibenarkan dalam kosmetik." />
          <Plate at={1.2} name="Wan Fu Shuang Lotion" trace="IMAZALIL" line="Imazalil ialah racun kulat. Guna berulang atau lama berpotensi jejaskan fungsi hati." />
        </div>
        <Rise at={2.0} dy={14}><div style={{fontSize: 40, fontWeight: 800, color: AMBER, marginTop: 4}}>Ada produk ini di rumah? Berhenti guna.</div></Rise>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgKosmetik3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="KKM, DUA KOSMETIK DILARANG DIJUAL" title={['Apa yang disahkan, apa', 'yang belum.']} size={36}
    note="SETAKAT 23 NOV 2026"
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: 'KKM arah penjual dan pengedar berhenti jual serta‑merta.', src: 'KATA KKM, VIA BERNAMA DAN FMT'},
      {chip: 'ok', label: 'DISAHKAN', text: 'Penjual dua kosmetik ini boleh didenda sehingga RM25,000 atau penjara 3 tahun, bagi kesalahan pertama.', src: 'KATA KKM, UNTUK KES KOSMETIK SAHAJA'},
      {chip: 'no', label: 'BELUM DINYATAKAN', text: 'Di mana dua kosmetik ini dijual.'},
    ]}
  />
);

/** 4, Ipoh case with the real Star headline */
export const IgKosmetik4: React.FC = () => {
  const t = useT();
  const k = prog(t, 0.2, 0.8);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>KES LAIN, DILAPORKAN 23 NOV</Kick>
        <H2 lines={['Kes lain di Ipoh.']} size={70} />
        <div style={{marginTop: 30, opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
          <div style={{background: '#FFFFFF', padding: '10px 12px 6px', width: 896, boxShadow: '0 16px 36px rgba(0,0,0,.5)'}}>
            <Img src={staticFile('radar/kosmetik/star_head.png')} style={{width: '100%', display: 'block', aspectRatio: String(1040 / 356)}} />
          </div>
          <Src style={{marginTop: 8}}>TANGKAPAN SKRIN THE STAR, 23 NOV</Src>
        </div>
        <Rise at={1.0} dy={16} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 600}}>Seorang lelaki mengaku salah di Mahkamah Majistret Ipoh, 10 Nov, memiliki Retatrutide, produk pelangsing tidak berdaftar.</p>
        </Rise>
        <Rise at={1.8} dy={16} style={{marginTop: 22}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.26, fontWeight: 800, color: AMBER}}>Dia didenda RM10,000, atau 3 bulan penjara.</p>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, record tiles (offence years) */
export const IgKosmetik5: React.FC = () => {
  const t = useT();
  const tiles = [{y: '2018'}, {y: '2024'}, {y: '2025'}, {y: 'KES INI', now: true}];
  const k = prog(t, 2.0, 2.5);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>KES LAIN, REKOD LELAKI ITU</Kick>
        <H2 lines={['Pernah disabitkan', 'tiga kali sebelum ini.']} size={68} />
        <Src style={{marginTop: 34}}>TAHUN KESALAHAN</Src>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>
          {tiles.map((x, i) => (
            <Slide key={x.y} at={0.3 + i * 0.4} dx={0} style={{flex: 1}}>
              <div style={{height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: x.now ? 38 : 52, letterSpacing: -1, boxSizing: 'border-box', ...(x.now ? {background: AMBER, color: C.bg} : {border: `2px solid ${IG.mid}`})}}>{x.y}</div>
            </Slide>
          ))}
        </div>
        <Rise at={1.8} dy={16} style={{marginTop: 40}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.28, fontWeight: 600}}>Dia pernah disabitkan tiga kali sebelum ini bagi kesalahan seumpama, kata JKN Perak.</p>
        </Rise>
        <div style={{marginTop: 34, opacity: k}}>
          <div style={{background: '#FFFFFF', padding: '8px 10px', width: 900}}>
            <Img src={staticFile('radar/kosmetik/star_priors.png')} style={{width: '100%', display: 'block', aspectRatio: String(1040 / 160)}} />
          </div>
          <Src style={{marginTop: 8}}>TANGKAPAN SKRIN THE STAR, 23 NOV</Src>
        </div>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, the useful slide to save */
export const IgKosmetik6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>DUA KOSMETIK DILARANG DIJUAL: CARA SEMAK</Kick>
        <H2 lines={['Sebelum beli, semak', 'status produk.']} size={72} />
        <Rise at={0.3} dy={26} style={{marginTop: 40}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '28px 36px'}}>
            <div style={{fontSize: 38, lineHeight: 1.3}}>Cari di QUEST3+ NPRA</div>
            <div style={{fontWeight: 800, fontSize: 64, color: AMBER, letterSpacing: -1, lineHeight: 1.1, marginTop: 6}}>quest3plus.bpfk.gov.my</div>
          </div>
        </Rise>
        <Rise at={1.0} dy={20} style={{marginTop: 30}}>
          <div style={{fontSize: 38, lineHeight: 1.3, fontWeight: 600}}>Nampak ubat tidak berdaftar dijual? Lapor KKM:</div>
          <div style={{fontWeight: 800, fontSize: 80, letterSpacing: -1, wordSpacing: '0.2em', color: AMBER, marginTop: 6}}>03-7841 3200</div>
        </Rise>
        <Rise at={1.7} dy={16} style={{marginTop: 30}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slaid ini.
          </div>
        </Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 2.4, 2.6)}}>NPRA QUEST3+, KKM</Src>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgKosmetik7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="KKM, DUA KOSMETIK DILARANG DIJUAL" size={78}
    lines={['Bila patut KKM', 'dedahkan di mana', <span key="k" style={{color: AMBER}}>produk ini dijual?</span>]}
    sources="SUMBER: KKM MELALUI BERNAMA DAN FMT, THE STAR (JKN PERAK)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_KOSMETIK = [IgKosmetik1, IgKosmetik2, IgKosmetik3, IgKosmetik4, IgKosmetik5, IgKosmetik6, IgKosmetik7];
