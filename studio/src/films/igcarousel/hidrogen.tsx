import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (min ~4 s) */
export const DUR = [8, 12, 14, 10, 10, 12, 9];

// IG carousel, FOKUS Hidrogen Sarawak (12 Dis 2026). Cover plate is ILUSTRASI (no victims); real photo on slide 4.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'Hidrogen Sarawak';
const PLATE = 'radar/h2/plate_site.png';
const W = 1080 - 2 * P;

/** 1, cover: the site plate, slow push */
export const IgHidrogen1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 640, overflow: 'hidden'}}>
        <Img src={staticFile(PLATE)} style={{width: 1080, height: 640, objectFit: 'cover', objectPosition: '50% 55%', transform: `scale(${1.0 + 0.08 * k})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
        <div style={{position: 'absolute', left: P, bottom: 40, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.bg, background: AMBER, padding: '4px 12px'}}>ILUSTRASI</div>
      </div>
      <div style={{position: 'absolute', right: P, top: 170, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#EKONOMI</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 660}}>
        <Kick>{KICK}, Bintulu</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{color: AMBER}}>RM8.5 BILION</div>
          <div>PROJEK HIDROGEN</div>
          <div>DIBATALKAN</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Nilai anggaran Bloomberg. Slaid 3: apa yang disahkan, dan apa yang belum didedahkan.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened, by date */
const Row: React.FC<{at: number; when: string; text: string; src: string; amber?: boolean}> = ({at, when, text, src, amber}) => (
  <Rise at={at} dy={18} style={{display: 'flex', gap: 28, marginBottom: 34}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: amber ? AMBER : C.mid, width: 190, flex: 'none', paddingTop: 6}}>{when}</div>
    <div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: amber ? AMBER : C.ink}}>{text}</div>
      <Src style={{marginTop: 4}}>{src}</Src>
    </div>
  </Rise>
);
export const IgHidrogen2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, apa berlaku</Kick>
      <H2 lines={['Dari 2023', 'hingga minggu ini.']} size={68} />
      <div style={{marginTop: 46}}>
        <Row at={0.3} when="DIS 2023" text="H2ornbill dimeterai: kira-kira 90,000 tan setahun mulai 2030." src="SUMITOMO, 18 DIS 2023" />
        <Row at={0.8} when="AKHIR OGOS" text="Sumitomo memutuskan untuk membatalkan projek itu." src="BLOOMBERG, VIA FMT, 8 DIS" />
        <Row at={1.3} when="8 DIS" text="Pembatalan diketahui umum." src="BLOOMBERG, VIA FMT" amber />
        <Row at={1.8} when="9 DIS" text="Premier Sarawak: rancangan hidrogen diteruskan." src="MALAY MAIL, 9 DIS" />
      </div>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, board: confirmed / statements only / not disclosed */
const Board: React.FC<{at: number; tag: string; tone: string; lines: string[]}> = ({at, tag, tone, lines}) => (
  <Rise at={at} dy={18} style={{marginBottom: 30, borderLeft: `8px solid ${tone}`, paddingLeft: 26}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: tone}}>{tag}</div>
    {lines.map((l) => <div key={l} style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.22, marginTop: 8}}>{l}</div>)}
  </Rise>
);
export const IgHidrogen3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, adakah Sarawak rugi?</Kick>
      <H2 lines={['Apa yang kita tahu.']} size={68} />
      <div style={{marginTop: 42}}>
        <Board at={0.3} tag="DISAHKAN" tone={C.ink} lines={['Sumitomo membatalkan H2ornbill (kepada Bloomberg, 8 Dis).']} />
        <Board at={0.9} tag="KENYATAAN SAHAJA" tone={IG.mid} lines={['Sim Kui Hian: "Kita tidak rugi wang."', 'Timbalan Menteri Ekonomi: tiada implikasi kewangan kepada kerajaan.']} />
        <Board at={1.5} tag="TIDAK DIDEDAHKAN" tone={AMBER} lines={['Jumlah yang telah dibelanjakan untuk hidrogen.']} />
      </div>
    </div>
    <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(useT(), 2.0, 2.6)}}>THE STAR 9 DIS, DEWAN NEGARA 10 DIS VIA FMT</Src>
    <Chrome n={3} total={TOTAL} swipe={false} />
  </Page>
);

/** 4, evidence: real photo of the Premier + his words */
export const IgHidrogen4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, jawapan Premier</Kick>
        <H2 lines={['"Kita akan teruskan."']} size={68} />
        <Rise at={0.4} dy={22} style={{marginTop: 36, display: 'flex', gap: 34, alignItems: 'flex-start'}}>
          <div style={{width: 300, height: 380, flex: 'none', overflow: 'hidden', borderRadius: 6, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
            <Img src={staticFile('radar/h2/abangjo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}} />
          </div>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>Abang Johari berkata isunya eksport: pembeli memerlukan insentif kerajaan Jepun. Sarawak sudah menghasilkan hidrogen secara kecil untuk kegunaan domestik.</p>
        </Rise>
        <Src style={{marginTop: 26, opacity: prog(t, 2.0, 2.5)}}>MALAY MAIL, 9 DIS. TERJEMAHAN PAKSI. FOTO: WIKIMEDIA COMMONS (CC BY 2.0)</Src>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, hero figure: cost per kg, made vs delivered */
export const IgHidrogen5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, kos sekilogram</Kick>
      <H2 lines={['Murah dihasilkan,', 'mahal dihantar.']} size={68} />
      <div style={{marginTop: 50, display: 'flex', gap: 40}}>
        <Rise at={0.3} dy={20} style={{flex: 1}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.mid}}>DI SARAWAK, KURANG</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -4}}>RM20</div>
          <Src>ANGGARAN BORNEO POST, 27 MEI 2026</Src>
        </Rise>
        <Rise at={0.9} dy={20} style={{flex: 1}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: AMBER}}>DI JEPUN, KIRA-KIRA</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -4, color: AMBER}}>RM50</div>
          <Src>PENGERUSI SEDC ENERGY, VIA BORNEO POST</Src>
        </Rise>
      </div>
      <Rise at={1.5} dy={16} style={{marginTop: 50}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 600, width: W}}>Menurut Bloomberg, projek itu tidak terpilih untuk subsidi 15 tahun kerajaan Jepun.</p>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

/** 6, the useful slide to save: where Sarawak hydrogen stands now */
const Item: React.FC<{at: number; n: string; head: string; text: string}> = ({at, n, head, text}) => (
  <Rise at={at} dy={18} style={{display: 'flex', gap: 26, marginBottom: 36}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER, width: 44}}>{n}</div>
    <div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1}}>{head}</div>
      <p style={{margin: '8px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mid}}>{text}</p>
    </div>
  </Rise>
);
export const IgHidrogen6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, simpan</Kick>
        <H2 lines={['Hidrogen Sarawak,', 'kini.']} size={72} />
        <div style={{marginTop: 46}}>
          <Item at={0.3} n="1" head="H2ornbill (Jepun)" text="Dibatalkan oleh Sumitomo." />
          <Item at={0.8} n="2" head="H2biscus (Korea)" text="Masih dirancang, kapasiti dikecilkan." />
          <Item at={1.3} n="3" head="Kegunaan domestik" text="Loji Darul Hana, 4 tan sebulan." />
          <Item at={1.8} n="4" head="Sasaran 90,000 tan" text="Tidak lagi dapat dicapai, kata pengerusi SEDC Energy (Mei 2026)." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.2, 2.6)}}>SUMBER: BLOOMBERG, THE STAR 9 DIS, FMT, BORNEO POST</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, closing question */
export const IgHidrogen7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={84}
    lines={[<span key="b" style={{color: AMBER}}>Bilakah</span>, 'Sarawak patut', 'mendedahkan belanja', 'hidrogennya?']}
    sources="SUMBER: BLOOMBERG VIA FMT DAN THE STAR (8-9 DIS), MALAY MAIL (9 DIS), THE EDGE (10 DIS), BORNEO POST. FOTO: WIKIMEDIA COMMONS. TAPAK: ILUSTRASI PAKSI"
  />
);

export const IG_HIDROGEN = [IgHidrogen1, IgHidrogen2, IgHidrogen3, IgHidrogen4, IgHidrogen5, IgHidrogen6, IgHidrogen7];
