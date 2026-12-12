import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {Globe} from '../radar/globe';
import {SEASIA, WORLD} from '../radar/card';

// Carousel infographic (TikTok photo mode / IG), 1080x1350, one slide per frame. Answers a viewer comment:
// "dakwaan jerebu Indonesia tu betul ke ada company Malaysia". Facts: research/jerebu_syarikat_facts.md (14 Okt 2026).

export const CW = 1080;
export const CH = 1350;
const A = BRAND.accent;
const N = 6;

const Shell: React.FC<{i: number; src: string; children: React.ReactNode; bg?: React.ReactNode}> = ({i, src, children, bg}) => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden', fontFamily: SANS, color: C.ink}}>
    {bg}
    <div style={{position: 'absolute', left: 64, top: 56}}>
      <PaksiLockup height={40} color={C.ink} accent={A} />
    </div>
    <div style={{position: 'absolute', right: 64, top: 58, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{background: A, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, padding: '6px 14px'}}>SEMAK FAKTA</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: C.mid}}>{i}/{N}</div>
    </div>
    {children}
    <div style={{position: 'absolute', left: 64, right: 64, bottom: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24}}>
      <div style={{fontFamily: MONO, fontSize: 17, lineHeight: 1.35, color: C.mid, textTransform: 'uppercase', maxWidth: 780}}>{src}</div>
      <div style={{fontFamily: MONO, fontSize: 20, color: A, whiteSpace: 'nowrap'}}>{i < N ? 'LERET →' : '@paksinews'}</div>
    </div>
    <Grain opacity={0.08} />
  </AbsoluteFill>
);

const Title: React.FC<{kicker: string; text: React.ReactNode; top?: number}> = ({kicker, text, top = 170}) => (
  <div style={{position: 'absolute', left: 64, right: 64, top}}>
    <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: A}}>{kicker}</div>
    <div style={{fontWeight: 800, fontSize: 74, lineHeight: 1.02, letterSpacing: -2.5, marginTop: 10}}>{text}</div>
  </div>
);

const Hl: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{background: A, color: C.bg, padding: '0 10px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>;

const Card: React.FC<{top: number; h?: number; children: React.ReactNode; tone?: 'glass' | 'amber' | 'warn'}> = ({top, h, children, tone = 'glass'}) => (
  <div style={{position: 'absolute', left: 64, right: 64, top, height: h, boxSizing: 'border-box', padding: '28px 32px', background: tone === 'amber' ? A : 'rgba(255,255,255,0.05)', color: tone === 'amber' ? C.bg : C.ink, border: tone === 'warn' ? `3px dashed ${A}` : tone === 'glass' ? '1px solid rgba(255,255,255,0.12)' : 'none'}}>{children}</div>
);

// ---------- 1. the question and the short answer ----------
const S1: React.FC = () => (
  <Shell
    i={1}
    src="Foto fail: jerebu di Kuala Lumpur, Sep 2026 (Wikimedia Commons, CC0)"
    bg={
      <>
        <Img src={staticFile('shared/assets/haze_kl_2026-09_cc0.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.1) brightness(0.55)'}} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.35) 40%, rgba(5,5,5,0.9) 72%, #050505 100%)'}} />
      </>
    }
  >
    <div style={{position: 'absolute', left: 64, right: 64, top: 170, display: 'flex', gap: 18, background: 'rgba(5,5,5,0.78)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 22, padding: '22px 26px'}}>
      <div style={{width: 64, height: 64, borderRadius: '50%', background: '#3A3A37', flexShrink: 0}} />
      <div>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.mid}}>Soalan penonton</div>
        <div style={{fontSize: 36, fontWeight: 600, lineHeight: 1.25, marginTop: 6}}>"Bang buat infographic pasal dakwaan jerebu Indonesia tu, betul ke ada company Malaysia?"</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 640}}>
      <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 3, color: C.ink}}>JAWAPAN RINGKAS</div>
      <div style={{fontWeight: 800, fontSize: 120, lineHeight: 0.98, letterSpacing: -4, marginTop: 14}}>YA, ADA.</div>
      <div style={{display: 'inline-block', fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -4, marginTop: 10, background: A, color: C.bg, padding: '4px 18px'}}>KLK DISEBUT NGO.</div>
      <div style={{fontSize: 34, lineHeight: 1.3, marginTop: 28, maxWidth: 900}}>Kumpulan KLK disenaraikan dalam laporan Greenpeace, dan WALHI dakwa kira-kira 26 lagi. Tapi KLK nafi, dan Indonesia belum namakan sesiapa.</div>
    </div>
  </Shell>
);

// ---------- 2. where the claim comes from: the Greenpeace / Pantau Gambut data ----------
const Bar: React.FC<{label: string; n: number; of: number; hot?: boolean}> = ({label, n, of, hot}) => (
  <div style={{marginTop: 22}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 32, fontWeight: 700}}>
      <span>{label}</span>
      <span style={{color: hot ? A : C.ink}}>{n.toLocaleString('en-US')}</span>
    </div>
    <div style={{height: 22, background: '#1A1A18', marginTop: 10}}>
      <div style={{width: `${(n / of) * 100}%`, height: '100%', background: hot ? A : '#8C8B85'}} />
    </div>
  </div>
);
const S2: React.FC = () => (
  <Shell
    i={2}
    src="Sumber: Greenpeace Indonesia, Greenpeace Malaysia dan Pantau Gambut, kenyataan 5 Okt 2026"
    bg={
      <>
        <div style={{position: 'absolute', left: 0, right: 0, top: -140, height: 1920, opacity: 0.6}}>
          <Globe patches={[WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'}]} pose={{lat: 0.5, lon: 107, alt: 7600, tilt: 0}} hl={{'seasia_idn.png': 1, 'seasia_malaysia.png': 0.6}} fillAlt={[4000, 12000]} />
        </div>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0.35) 18%, rgba(5,5,5,0.55) 35%, rgba(5,5,5,0.95) 55%)'}} />
        <div style={{position: 'absolute', left: 110, top: 390, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.ink, opacity: 0.8}}>SUMATERA</div>
        <div style={{position: 'absolute', right: 110, top: 410, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.ink, opacity: 0.8}}>KALIMANTAN</div>
      </>
    }
  >
    <Title kicker="DARIPADA MANA DAKWAAN INI" text={<>Laporan NGO, <Hl>5 Okt</Hl></>} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 560}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.mid}}>TITIK SUMBER ASAP DI INDONESIA, 8 OGOS HINGGA 20 SEP</div>
      <div style={{fontWeight: 800, fontSize: 150, letterSpacing: -6, lineHeight: 1, color: A, marginTop: 6}}>5,540</div>
      <Bar label="Dalam konsesi hutan (115)" n={859} of={5540} hot />
      <Bar label="Dalam konsesi sawit (210)" n={774} of={5540} hot />
      <Bar label="Di kawasan tanah gambut" n={2951} of={5540} />
      <div style={{fontSize: 28, lineHeight: 1.3, marginTop: 26, color: C.mid}}>Laporan itu senaraikan 20 entiti teratas yang konsesinya ada titik sumber asap.</div>
    </div>
  </Shell>
);

// ---------- 3. which Malaysian names come up ----------
const S3: React.FC = () => (
  <Shell i={3} src="Sumber: Greenpeace dan Pantau Gambut (5 Okt); WALHI melalui IT-NEWS (10 Okt); CNN Indonesia (13 Okt)">
    <Title kicker="SYARIKAT MALAYSIA YANG DISEBUT" text={<>Siapa <Hl>dinamakan?</Hl></>} />
    <Card top={410} h={300}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: A}}>GREENPEACE: 20 ENTITI TERATAS</div>
      <div style={{fontWeight: 800, fontSize: 64, letterSpacing: -2, marginTop: 10}}>Kumpulan KLK</div>
      <div style={{fontSize: 30, lineHeight: 1.3, marginTop: 8}}>Melalui anak syarikatnya di Indonesia, PT Menteng Jaya Sawit Perdana. Turut disebut 4 konsesi berkaitan kumpulan Singapura.</div>
    </Card>
    <Card top={735} h={250}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: A}}>WALHI, NGO INDONESIA</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 6}}>
        <span style={{fontWeight: 800, fontSize: 110, letterSpacing: -4, lineHeight: 1}}>26</span>
        <span style={{fontSize: 32, lineHeight: 1.25}}>syarikat berkaitan Malaysia, daripada 372 yang ditandakan</span>
      </div>
    </Card>
    <Card top={1010} h={190} tone="warn">
      <div style={{fontSize: 31, lineHeight: 1.3, fontWeight: 600}}>Ini data titik panas dan pemilikan konsesi. Laporan itu sendiri tidak menuduh syarikat ini yang memulakan kebakaran.</div>
    </Card>
  </Shell>
);

// ---------- 4. what they and Malaysia say ----------
const S4: React.FC = () => (
  <Shell i={4} src="Sumber: Kementerian Perladangan dan Komoditi via FMT (9 Okt); Utusan Malaysia (9 Sep 2026)">
    <Title kicker="JAWAPAN" text={<>Apa kata <Hl>mereka?</Hl></>} />
    <Card top={410} h={300}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: A}}>KLK, 6 OKT</div>
      <div style={{fontSize: 36, lineHeight: 1.3, fontWeight: 600, marginTop: 10}}>Amalkan dasar tanpa bakar. Kebanyakan kebakaran bermula di luar kawasan konsesinya.</div>
    </Card>
    <Card top={735} h={200}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: A}}>KEMENTERIAN PERLADANGAN DAN KOMODITI</div>
      <div style={{fontSize: 34, lineHeight: 1.3, fontWeight: 600, marginTop: 10}}>Panggil 6 syarikat Malaysia pada 10 Sep untuk penjelasan.</div>
    </Card>
    <Card top={960} h={250} tone="amber">
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2}}>PM ANWAR, 8 SEP</div>
      <div style={{fontSize: 40, lineHeight: 1.25, fontWeight: 800, marginTop: 10}}>"Kalau ada syarikat Malaysia yang terlibat, kita beri ruang Indonesia ambil tindakan."</div>
    </Card>
  </Shell>
);

// ---------- 5. what Indonesia has done ----------
const Stat: React.FC<{n: string; l: string; x: number; y: number}> = ({n, l, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 460}}>
    <div style={{fontWeight: 800, fontSize: 120, letterSpacing: -5, lineHeight: 1, color: A}}>{n}</div>
    <div style={{fontSize: 30, lineHeight: 1.25, marginTop: 6}}>{l}</div>
  </div>
);
const S5: React.FC = () => (
  <Shell i={5} src="Sumber: Kedutaan Indonesia via FMT (9 Okt); CNN Indonesia (13 Okt 2026)">
    <Title kicker="TINDAKAN INDONESIA" text={<>Siapa disiasat <Hl>Jakarta?</Hl></>} />
    <Stat n="57" l="syarikat, 33,514 hektar konsesi terbakar" x={64} y={420} />
    <Stat n="26" l="dikenakan sekatan: 5 permit dibatal, 13 digantung" x={556} y={420} />
    <Stat n="46" l="entiti syarikat dalam kes jenayah" x={64} y={700} />
    <Stat n="88%" l="kawasan terbakar itu di Kalimantan" x={556} y={700} />
    <Card top={975} h={230} tone="warn">
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: A}}>YANG BELUM ADA</div>
      <div style={{fontSize: 38, lineHeight: 1.25, fontWeight: 800, marginTop: 10}}>Nama dan negara asal syarikat yang disiasat belum didedahkan.</div>
    </Card>
  </Shell>
);

// ---------- 6. verdict, precedent and the question ----------
const Mark: React.FC<{kind: 'yes' | 'no' | 'ask'; color: string}> = ({kind, color}) => (
  <svg width={36} height={36} viewBox="0 0 24 24">
    {kind === 'yes' ? <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /> : kind === 'no' ? <path d="M5 5L19 19M19 5L5 19" stroke={color} strokeWidth={3.4} strokeLinecap="round" /> : <text x={12} y={19} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={20} fill={color}>?</text>}
  </svg>
);
const Row: React.FC<{mark: 'yes' | 'no' | 'ask'; text: string; tone: string}> = ({mark, text, tone}) => (
  <div style={{display: 'flex', alignItems: 'flex-start', gap: 22, marginTop: 26}}>
    <div style={{width: 64, height: 64, flexShrink: 0, border: `4px solid ${tone}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mark kind={mark} color={tone} /></div>
    <div style={{fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>{text}</div>
  </div>
);
const S6: React.FC = () => (
  <Shell i={6} src="Sumber: seperti slaid 2 hingga 5; Jakarta Post dan Malaysiakini (Sep 2019)">
    <Title kicker="JADI, BETUL KE?" text={<>Kesimpulan</>} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 330}}>
      <Row mark="yes" tone={A} text="Ada syarikat berkaitan Malaysia dikaitkan dengan titik api, menurut NGO." />
      <Row mark="no" tone={C.ink} text="Indonesia belum namakan mana-mana syarikat Malaysia." />
      <Row mark="ask" tone={C.ink} text="Siasatan Indonesia ke atas 57 syarikat masih berjalan." />
    </div>
    <Card top={790} h={170}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: A}}>PERNAH BERLAKU</div>
      <div style={{fontSize: 32, lineHeight: 1.3, fontWeight: 600, marginTop: 8}}>Pada 2019, Indonesia segel tanah 4 unit syarikat berkaitan Malaysia.</div>
    </Card>
    <div style={{position: 'absolute', left: 64, right: 64, top: 1000, fontWeight: 800, fontSize: 64, lineHeight: 1.05, letterSpacing: -2}}>
      <Hl>Siapa patut</Hl> siasat syarikat Malaysia yang disebut?
    </div>
  </Shell>
);

const SLIDES = [S1, S2, S3, S4, S5, S6];
export const JerebuSyarikat: React.FC = () => {
  const f = useCurrentFrame();
  const S = SLIDES[Math.min(SLIDES.length - 1, f)];
  return <S />;
};
