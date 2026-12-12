import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ hold), min 8 */
export const DUR = [10, 12, 10, 13, 12, 13, 10];

// IG carousel, RADAR "2 wanita rugi RM332,878, pelaburan palsu Kuantan dan Pekan" (10 Dis 2026). Facts: research/scamkp_facts.md.
// Single source: Sinar Harian, 10 Dis 2026. Two separate cases. Total is DIKIRA PAKSI. No generated images of victims.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'PENIPUAN PELABURAN, PAHANG';
const SRC = 'SUMBER: SINAR HARIAN, 10 DIS';
export const ASK = 'Siapakah patut menapis iklan pelaburan di media sosial?';

// dive1.jpg box 102.7307,2.5801 to 103.9893,4.3892 (2601x3739), drawn at 1080 wide, 1552 tall
const MAP_H = 600;
const MAP_TOP = -334;
const px = (lon: number, lat: number) => ({x: ((lon - 102.7307) / 1.2586) * 1080, y: ((4.3892 - lat) / 1.8091) * 1552});
const KTN = px(103.326, 3.8077);
const PKN = px(103.3897, 3.4925);

const Dot: React.FC<{p: {x: number; y: number}; at: number; hot?: boolean}> = ({p, at, hot}) => (
  <Stamp at={at} style={{position: 'absolute', left: p.x - 13, top: p.y - 13, transformOrigin: 'center'}}>
    <div style={{width: 26, height: 26, borderRadius: hot ? 0 : 13, background: hot ? AMBER : C.ink, border: `4px solid ${C.bg}`, boxSizing: 'border-box'}} />
  </Stamp>
);
const Name: React.FC<{left: number; top: number; at: number; hot?: boolean; children: string}> = ({left, top, at, hot, children}) => (
  <Stamp at={at} style={{position: 'absolute', left, top}}>
    <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.85)', color: hot ? AMBER : C.ink, padding: '4px 12px', border: `1px solid ${hot ? AMBER : C.line}`}}>{children}</div>
  </Stamp>
);

const Label: React.FC<{children: string}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginBottom: 8}}>{children}</div>
);
const Row: React.FC<{at: number; label: string; text: string}> = ({at, label, text}) => (
  <Slide at={at} style={{borderTop: `2px solid ${C.line}`, padding: '16px 0 18px'}}>
    <Label>{label}</Label>
    <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>{text}</p>
  </Slide>
);
const Big: React.FC<{at: number; value: string; sub: string; size?: number; hot?: boolean}> = ({at, value, sub, size = 88, hot}) => (
  <Stamp at={at} style={{marginTop: 18, borderTop: `4px solid ${hot ? AMBER : C.ink}`, paddingTop: 16}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -2, color: hot ? AMBER : C.ink}}>{value}</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, marginTop: 10}}>{sub}</div>
  </Stamp>
);
const Foot: React.FC<{n: number; text?: string}> = ({n, text = SRC}) => {
  const t = useT();
  return (
    <>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.0, 2.5), lineHeight: 1.3}}>{text}</Src>
      <Chrome n={n} total={TOTAL} swipe={false} />
    </>
  );
};

/** 1, cover: slow push-in on the satellite patch between Kuantan and Pekan */
export const IgScamkp1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  const cx = (KTN.x + PKN.x) / 2;
  const cy = (KTN.y + PKN.y) / 2;
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: MAP_H, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: MAP_TOP, width: 1080, height: 1552, transform: `scale(${1.02 + 0.1 * k})`, transformOrigin: `${cx}px ${cy}px`}}>
          <Img src={staticFile('ig/scamkp/dive1.jpg')} style={{width: 1080, height: 1552, filter: 'brightness(.85)'}} />
          <Dot p={KTN} at={0.6} hot />
          <Dot p={PKN} at={1.0} hot />
          <Name left={KTN.x - 170} top={KTN.y - 56} at={0.8} hot>Kuantan</Name>
          <Name left={PKN.x + 26} top={PKN.y - 16} at={1.2} hot>Pekan</Name>
        </div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 80%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', left: P, top: 350, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Jenayah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 615}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '20px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 1, letterSpacing: -3, wordSpacing: '0.08em', fontSize: 92}}>
          <div>2 wanita rugi</div>
          <div style={{color: AMBER}}>RM332,878</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 24}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Dua kes berasingan di Kuantan dan Pekan. Jumlah dikira PAKSI.</p>
          <p style={{margin: '16px 0 0', fontSize: 36, lineHeight: 1.3, fontWeight: 700, color: AMBER}}>Cara menyemak akaun penerima: slaid 6.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LOKASI PIN ANGGARAN.</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, case 1 Kuantan: the ad, the transfers, the loss */
export const IgScamkp2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Kes 1: Kuantan']} size={72} />
      <div style={{marginTop: 30}}>
        <Row at={0.3} label="MANGSA" text="Seorang ejen insurans wanita." />
        <Row at={0.8} label="IKLAN" text="Skim pelaburan saham di Facebook. Dia menekan pautan di iklan itu." />
      </div>
      <Big at={1.5} value="26 pemindahan wang" sub="ke beberapa akaun bank" size={80} />
      <Big at={2.0} value="Rugi RM254,015" sub="Kes disiasat polis di Kuantan" size={88} hot />
    </div>
    <Foot n={2} text={`${SRC}. KETUA POLIS DAERAH KUANTAN`} />
  </Page>
);

/** 3, case 1: the screen showed profit, then a demand to pay more */
export const IgScamkp3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Kes 1: aplikasi menunjukkan', 'untung RM1.15 juta']} size={64} />
      <div style={{marginTop: 30}}>
        <Row at={0.3} label="APA YANG DIPAPARKAN" text="Platform pelaburan itu menunjukkan keuntungan RM1.15 juta." />
        <Row at={0.8} label="APA YANG DIMINTA" text="Dia disuruh membayar lagi bagi tujuan pengeluaran wang." />
      </div>
      <Big at={1.5} value="RM185,092" sub="jumlah yang diminta untuk mengeluarkan wang" size={112} hot />
      <Rise at={2.0} dy={14} style={{marginTop: 28}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>Wang yang sudah hilang: RM254,015.</p>
      </Rise>
    </div>
    <Foot n={3} text={`${SRC}. KETUA POLIS DAERAH KUANTAN`} />
  </Page>
);

/** 4, case 2 Pekan */
export const IgScamkp4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Kes 2: Pekan']} size={72} />
      <div style={{marginTop: 26}}>
        <Row at={0.3} label="MANGSA" text="Seorang pesara guru wanita, 67 tahun." />
        <Row at={0.8} label="IKLAN" text="Iklan pelaburan pada November, kemudian pautan untuk menyertai kumpulan WhatsApp." />
      </div>
      <Big at={1.4} value="14 pemindahan di ATM" sub="1 hingga 5 Dis, ke enam akaun bank" size={72} />
      <Big at={1.9} value="Rugi RM78,863" sub="Diminta membayar RM46,000 lagi" size={88} hot />
    </div>
    <Foot n={4} text={`${SRC}. KETUA POLIS DAERAH PEKAN`} />
  </Page>
);

/** 5, the pattern and the total */
export const IgScamkp5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Dalam kedua-dua kes,', 'mangsa diminta', 'membayar lagi.']} size={64} />
      <div style={{marginTop: 28}}>
        <Slide at={0.3} style={{borderTop: `2px solid ${C.line}`, padding: '14px 0 16px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
          <span style={{fontFamily: MONO, fontSize: 28, color: AMBER}}>KUANTAN</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -1}}>RM185,092</span>
        </Slide>
        <Slide at={0.8} style={{borderTop: `2px solid ${C.line}`, padding: '14px 0 16px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
          <span style={{fontFamily: MONO, fontSize: 28, color: AMBER}}>PEKAN</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -1}}>RM46,000</span>
        </Slide>
      </div>
      <Big at={1.5} value="RM332,878" sub="JUMLAH RUGI (DIKIRA PAKSI: RM254,015 + RM78,863)" size={116} hot />
      <Rise at={2.1} dy={14} style={{marginTop: 24}}>
        <p style={{margin: 0, fontSize: 32, lineHeight: 1.3, fontWeight: 600}}>Kedua-dua kes disiasat di bawah Seksyen 420 Kanun Keseksaan (menipu).</p>
      </Rise>
    </div>
    <Foot n={5} />
  </Page>
);

/** 6, the useful slide: check before transferring, and who to call */
export const IgScamkp6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Semak sebelum', 'anda memindahkan wang']} size={64} />
      <Slide at={0.3} style={{marginTop: 28, borderTop: `2px solid ${C.line}`, padding: '16px 0 18px'}}>
        <Label>NASIHAT POLIS: SEMAK MULE PDRM</Label>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.05, letterSpacing: -1, color: AMBER}}>semakmule.rmp.gov.my</div>
        <p style={{margin: '12px 0 0', fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>Semak akaun bank atau nombor telefon penerima dahulu.</p>
      </Slide>
      <Stamp at={1.2} style={{marginTop: 20, borderTop: `4px solid ${AMBER}`, paddingTop: 18}}>
        <div style={{fontFamily: MONO, fontSize: 28, color: AMBER}}>JIKA SUDAH TERTIPU, HUBUNGI NSRC</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 1, letterSpacing: -3, color: AMBER, marginTop: 8}}>997</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, marginTop: 12}}>Buat laporan polis dengan segera.</div>
      </Stamp>
    </div>
    <Foot n={6} text="SUMBER: NASIHAT POLIS, DILAPORKAN SINAR HARIAN (10 DIS)" />
  </Page>
);

/** 7, close */
export const IgScamkp7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={60}
    lines={[ASK]}
    note="Tulis jawapan anda di ruangan komen."
    sources="SUMBER: SINAR HARIAN, 10 DIS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS."
  />
);

export const IG_SCAMKP = [IgScamkp1, IgScamkp2, IgScamkp3, IgScamkp4, IgScamkp5, IgScamkp6, IgScamkp7];
