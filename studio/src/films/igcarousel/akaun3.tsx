import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 16, 8, 12, 10];

// IG carousel, SEMAK FAKTA Akaun 3 dan pinjaman rumah (post Sabtu 28 Nov 2026). Same rules as the film
// (research/plan_akaun3*.md): verdict BELUM DISAHKAN never PALSU; bank lines name Public Bank only; phone is ILUSTRASI.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Akaun 3 dan pinjaman rumah';
const RED = '#E5484D';

const Notif: React.FC<{app: string; body: React.ReactNode; loan?: boolean}> = ({app, body, loan}) => (
  <div style={{marginTop: 12, borderRadius: 22, background: '#2E2E2C', borderLeft: loan ? `8px solid ${RED}` : undefined, padding: '12px 22px'}}>
    <div style={{fontFamily: MONO, fontSize: 26, color: loan ? RED : C.mid}}>{app}</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: loan ? 40 : 32, lineHeight: 1.2}}>{body}</div>
  </div>
);

/** 1, cover: claim as a question from frame 0, the verdict stamp drops by 1.2 s */
export const IgAkaun31: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  const st = prog(t, 0.9, 1.2, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 120, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>SEMAK FAKTA</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Kewangan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 250}}>
        <Kick>Dakwaan tular, Threads</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: -2}}>
          <div>Keluar Akaun 3,</div>
          <div style={{color: AMBER}}>bank tolak pinjaman rumah?</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: P + 40, right: P + 40, top: 640, opacity: 1 - 0.55 * st}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: C.bg, background: '#CFCDC5', display: 'inline-block', padding: '2px 10px'}}>ILUSTRASI</div>
        <Notif app="PINJAMAN RUMAH" body={<>Permohonan anda <span style={{color: RED, fontWeight: 800}}>DITOLAK</span></>} loan />
        <Notif app="PENGELUARAN" body="Akaun 3: RM50 berjaya dikeluarkan" />
        <Notif app="PENGELUARAN" body="Akaun 3: RM50 berjaya dikeluarkan" />
        <Notif app="PENGELUARAN" body="Akaun 3: RM50 berjaya dikeluarkan" />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 830, display: 'flex', justifyContent: 'center', opacity: st, transform: `rotate(-6deg) scale(${1.4 - 0.4 * st})`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, color: AMBER, border: `8px solid ${AMBER}`, padding: '4px 24px', background: 'rgba(5,5,5,0.85)'}}>BELUM DISAHKAN</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 1130}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>Kami semak apa yang rasmi. Slide 5: apa perlu disediakan sebelum mohon.</p>
        <Src style={{marginTop: 10}}>SUMBER DAKWAAN: KOSMO, 27 NOV</Src>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Plate: React.FC<{file: string; ratio: number; label: string; at: number}> = ({file, ratio, label, at}) => {
  const w = IG.w - 2 * P;
  return (
    <Rise at={at} dy={14} style={{marginTop: 22}}>
      <div style={{width: w, height: Math.round(w / ratio), background: '#fff', overflow: 'hidden'}}>
        <Img src={staticFile(file)} style={{width: w, height: Math.round(w / ratio)}} />
      </div>
      <Src style={{marginTop: 8}}>{label}</Src>
    </Rise>
  );
};

const Row: React.FC<{at: number; text: string; src: string; edge?: string; dashed?: boolean; tag?: string}> = ({at, text, src, edge = AMBER, dashed, tag}) => (
  <Rise at={at} dy={14} style={{marginTop: 22}}>
    <div style={{background: dashed ? 'transparent' : '#121211', border: dashed ? `3px dashed ${AMBER}` : undefined, borderLeft: dashed ? undefined : `8px solid ${edge}`, padding: '18px 26px'}}>
      {tag ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: dashed ? AMBER : C.ink, marginBottom: 6}}>{tag}</div> : null}
      <div style={{fontSize: 36, lineHeight: 1.28, fontWeight: 700}}>{text}</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 8}}>{src}</div>
    </div>
  </Rise>
);

/** 2, where the claim comes from: the real Kosmo report */
export const IgAkaun32: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Kick>{`${KICK}, dari mana`}</Kick>
      <Plate file="akaun3/kosmo_head.png" ratio={1120 / 240} label="TANGKAPAN SKRIN: KOSMO, 27 NOV 2026, 9.33 MLM" at={0} />
      <Plate file="akaun3/kosmo_claim.png" ratio={1040 / 220} label="TANGKAPAN SKRIN: KOSMO, 27 NOV 2026" at={0.3} />
      <Row at={0.6} text="Sumbernya satu hantaran Threads, dengan screenshot WhatsApp. Lebih 154,000 tontonan." src="KOSMO, 27 NOV" />
      <Row at={0.9} edge={C.ink} text="Kosmo tidak namakan bank itu." src="SEMAKAN PAKSI, 28 NOV" />
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, board: what is official vs not confirmed */
export const IgAkaun33: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Kick>{`${KICK}, yang rasmi`}</Kick>
      <H2 lines={['Rasmi, atau belum?']} />
      <Row at={0.3} tag="RASMI" text="Public Bank senaraikan penyata KWSP sebagai satu pilihan bukti pendapatan." src="PUBLIC BANK, SENARAI DOKUMEN PINJAMAN" />
      <Row at={0.6} tag="RASMI" text="Bank Negara: gaji bersih anda, selepas belanja keperluan dan hutang lain, mesti cukup untuk bayar pinjaman." src="BANK NEGARA, 20 SEP 2016. TERJEMAHAN PAKSI" />
      <Row at={0.9} dashed tag="BELUM DISAHKAN" text="Kerap keluar Akaun 3 punca pinjaman rumah ditolak." src="TIADA SUMBER RASMI SAHKAN ATAU NAFIKAN, SETAKAT 28 NOV" />
      <Row at={1.2} dashed tag="BELUM DISAHKAN" text="Penyata KWSP tunjuk setiap pengeluaran Akaun 3." src="SEMAKAN PAKSI, 28 NOV" />
    </div>
    <Chrome n={3} total={TOTAL} />
  </Page>
);

/** 4, who is affected: one hero figure, shown whole */
export const IgAkaun34: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 200}}>
      <Kick>{`${KICK}, isu ini sentuh ramai`}</Kick>
      <Rise at={0.2} dy={18}>
        <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: 1, letterSpacing: -8, color: AMBER}}>5.5 juta</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, marginTop: 6}}>ahli sudah keluarkan</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 1.05, letterSpacing: -4, color: AMBER, marginTop: 24}}>RM19.87 bilion</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56}}>dari Akaun 3</div>
      </Rise>
      <Rise at={0.6} dy={12} style={{marginTop: 30}}>
        <div style={{fontSize: 36, fontWeight: 600, color: C.mid}}>Setakat 31 Mei 2026.</div>
        <Src style={{marginTop: 8}}>SUMBER: KEMENTERIAN KEWANGAN, DEWAN RAKYAT, 9 JUL 2026 (BERITA HARIAN)</Src>
      </Rise>
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

/** 5, the useful slide to save */
export const IgAkaun35: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 160}}>
      <Kick>{`${KICK}, anda perlu tahu`}</Kick>
      <H2 lines={['Sebelum mohon', 'pinjaman rumah']} />
      <div style={{display: 'inline-block', marginTop: 10, fontFamily: MONO, fontSize: 26, color: C.mid, border: '2px dashed #8C8C88', padding: '2px 10px'}}>PANDUAN UMUM, BUKAN NASIHAT KEWANGAN</div>
      <Row at={0.3} text="1. Sediakan bukti pendapatan: slip gaji, penyata bank atau penyata KWSP." src="SENARAI DOKUMEN PUBLIC BANK" />
      <Row at={0.6} edge={C.ink} text="2. Kira berapa banyak gaji anda pergi bayar hutang setiap bulan." src="BANK NEGARA: BANK SEMAK KEMAMPUAN BAYAR" />
      <Row at={0.9} text="3. Tanya bank anda terus, dokumen apa yang mereka perlukan." src="BANK BOLEH MINTA DOKUMEN TAMBAHAN (PUBLIC BANK)" />
      <Rise at={1.6} dy={16} style={{marginTop: 28}}>
        <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
          <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
          Simpan dan kongsi slide ini.
        </div>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgAkaun36: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={76}
    lines={['Siapa perlu jelaskan apa yang bank tengok', <span key="k" style={{color: AMBER}}>dalam penyata KWSP anda?</span>]}
    note="Dakwaan ini baru tular Jumaat malam. Setakat Sabtu pagi, kami belum jumpa jawapan rasmi."
    sources="SUMBER: KOSMO (27 NOV); PUBLIC BANK; BANK NEGARA (20 SEP 2016); KEMENTERIAN KEWANGAN VIA BERITA HARIAN (10 JUL 2026)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_AKAUN3 = [IgAkaun31, IgAkaun32, IgAkaun33, IgAkaun34, IgAkaun35, IgAkaun36];
