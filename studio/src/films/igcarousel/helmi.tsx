import React from 'react';
import {Freeze, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s) */
export const DUR = [12, 22, 24, 9, 28, 24, 10];

// IG carousel, RADAR "Pelajar Bangladesh didakwa, kematian Helmi" (7 Dis 2026). Facts: research/radar_helmi_facts.md.
// Never shown: the accused's name or face, the plate, the 45 m detail, any person photo. Junction pin = LOKASI ANGGARAN.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'HELMI, kes Ayer Keroh';
const CLIP_FRAMES = 78; // 2.6 s: motion ends, then the last frame holds
const HAS_CLIPS = true; // true once ig/helmi/*.mp4 are cut from the RADAR render

const S_BERNAMA = 'SUMBER: BERNAMA, 7 DIS';
const S_POLIS = 'SUMBER: JSPT MELAKA MELALUI MALAYSIAGAZETTE, 5 DIS';

/** moving map: clip from the RADAR if cut, else a slow push on the satellite patch; motion ends by 2.6 s */
const MapBand: React.FC<{clip: string; w: number; h: number; frames?: number; from?: number; pos?: string}> = ({clip, w, h, frames = CLIP_FRAMES, from = 1.0, pos = '50% 46%'}) => {
  const f = useCurrentFrame();
  const t = useT();
  if (HAS_CLIPS) {
    return (
      <Freeze frame={Math.min(f, frames - 2)}>
        <OffthreadVideo src={staticFile(clip)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />
      </Freeze>
    );
  }
  const k = prog(t, 0, 2.6, CAMERA);
  return <Img src={staticFile('radar/helmi/dive2.jpg')} style={{width: w, height: h, objectFit: 'cover', objectPosition: pos, transform: `scale(${from + 0.35 * k})`, filter: 'grayscale(1) brightness(.85)'}} />;
};

const Chip: React.FC<{text: string; solid?: boolean}> = ({text, solid}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, ...(solid ? {background: AMBER, color: C.bg} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{text}</span>
);

/** 1, cover: moving map, hook static from frame 0 */
export const IgHelmi1: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 510, overflow: 'hidden'}}>
        <MapBand clip="ig/helmi/landing.mp4" w={1080} h={510} frames={60} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Kemalangan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 580}}>
        <Kick>MAHKAMAH MAJISTRET AYER KEROH, 7 DIS</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 92}}>Pelajar Bangladesh,</div>
          <div style={{fontSize: 92}}>18, didakwa</div>
          <div style={{fontSize: 70, color: AMBER, marginTop: 10}}>mengaku tidak bersalah</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Kemalangan di Melaka pada 5 Dis meragut nyawa Muhammad Helmi, 44, pengawal keselamatan.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>{S_BERNAMA}. PIN: ANGGARAN.</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened by date */
export const IgHelmi2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick="HELMI, apa berlaku" title={['Tiga hari, tiga tarikh']} size={34} gap={36} railH={760}
    rows={[
      {date: 'SABTU 5 DIS, KIRA-KIRA 4 PTG', text: 'Kemalangan melibatkan enam kenderaan. Kata polis, pemandu Lexus dipercayai gagal mematuhi lampu merah. Muhammad Helmi, 44, pengawal keselamatan, maut di tempat kejadian. Dua lagi cedera.', src: S_POLIS},
      {date: 'AHAD 6 DIS', text: 'Pemandu direman dua hari.', src: 'SUMBER: MALAYSIAGAZETTE, 6 DIS'},
      {date: 'ISNIN 7 DIS', text: 'Pemandu didakwa di Mahkamah Majistret Ayer Keroh dan mengaku tidak bersalah.', src: S_BERNAMA},
    ]}
  />
);

type BRow = {chip: string; solid?: boolean; text: string};
const Board: React.FC<{rows: BRow[]}> = ({rows}) => {
  const t = useT();
  return (
    <div style={{marginTop: 40}}>
      {rows.map((r, i) => {
        const at = 0.3 + i * 0.5;
        return (
          <div key={r.chip} style={{padding: '20px 0', position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
            <Stamp at={at}><div style={{marginBottom: 12}}><Chip text={r.chip} solid={r.solid} /></div></Stamp>
            <Rise at={at + 0.15} dy={14}><p style={{margin: 0, fontSize: 34, lineHeight: 1.26, fontWeight: 600}}>{r.text}</p></Rise>
          </div>
        );
      })}
      <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 1.7, 2.1, CAMERA)})`, transformOrigin: 'left'}} />
    </div>
  );
};

/** 3, board */
export const IgHelmi3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>HELMI, status kes</Kick>
        <H2 lines={['Apa yang disahkan', 'dan apa yang belum']} size={72} />
        <Board rows={[
          {chip: 'DISAHKAN', solid: true, text: 'Pertuduhan di bawah Seksyen 41(1) Akta Pengangkutan Jalan 1987, memandu dengan kelajuan yang menyebabkan kematian. Tertuduh mengaku tidak bersalah.'},
          {chip: 'KATA POLIS', text: 'Pemandu dipercayai gagal mematuhi lampu merah. Lesen memandu percubaan masih sah. Ujian dadah dan alkohol negatif.'},
          {chip: 'BELUM DIKETAHUI', text: 'Kelajuan Lexus. Tiada angka dinyatakan.'},
        ]} />
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: BERNAMA, 7 DIS; JSPT MELAKA MELALUI MALAYSIAGAZETTE, 5 DIS</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, evidence: the junction satellite, no person photos */
export const IgHelmi4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>HELMI, lokasi kejadian</Kick>
        <H2 lines={['Simpang lampu isyarat', 'Hospital Pantai']} size={74} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 470, width: 1080, height: 454, overflow: 'hidden'}}>
        <MapBand clip="ig/helmi/route.mp4" w={1080} h={454} from={1.05} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 12%,rgba(5,5,5,0) 88%,#050505 100%)'}} />
      </div>
      <Rise at={0.9} dy={12} style={{position: 'absolute', left: P, right: P, top: 950}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.28, fontWeight: 600}}>Jalan Tun Abdul Razak, Ayer Keroh, Melaka. Kemalangan berlaku kira-kira 4 petang, 5 Dis.</p>
        <p style={{margin: '14px 0 0', fontSize: 36, lineHeight: 1.28, fontWeight: 800, color: AMBER}}>LOKASI ANGGARAN</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>{S_POLIS}. IMEJ: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

const Row: React.FC<{at: number; chip: string; solid?: boolean; children: React.ReactNode}> = ({at, chip, solid, children}) => (
  <div style={{padding: '14px 0 16px', position: 'relative', borderTop: `2px solid ${C.line}`}}>
    <Stamp at={at}><div style={{marginBottom: 10}}><Chip text={chip} solid={solid} /></div></Stamp>
    <Rise at={at + 0.15} dy={12}>{children}</Rise>
  </div>
);
const T: React.CSSProperties = {margin: 0, fontSize: 38, lineHeight: 1.24, fontWeight: 600};

/** 5, bail ledger */
export const IgHelmi5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>HELMI, permohonan jaminan</Kick>
        <H2 lines={['Tiga pihak, tiga', 'pendirian tentang jaminan']} size={64} />
        <div style={{marginTop: 28}}>
          <Row at={0.3} chip="TPR MOHON TIADA JAMINAN"><p style={T}>Tertuduh warga asing dan berisiko melarikan diri.</p></Row>
          <Row at={0.8} chip="KATA PEGUAMNYA"><p style={T}>Pemegang visa MM2H dan sudah dua tahun di Malaysia.</p></Row>
          <Row at={1.3} chip="MAHKAMAH TETAPKAN" solid>
            <p style={{...T, fontSize: 40}}>Jaminan RM15,000 dengan empat syarat:</p>
            <ol style={{margin: '8px 0 0', paddingLeft: 40, fontSize: 36, lineHeight: 1.24, fontWeight: 500}}>
              <li>Dua penjamin warganegara Malaysia</li>
              <li>Serah pasport kepada mahkamah</li>
              <li>Lapor diri di balai polis setiap dua minggu</li>
              <li>Semua lesen memandu digantung</li>
            </ol>
          </Row>
          <Rise at={2.0} dy={10} style={{borderTop: `2px solid ${C.line}`, paddingTop: 16}}>
            <p style={{margin: 0, fontSize: 38, lineHeight: 1.24, fontWeight: 800, color: AMBER}}>Jaminan bukan pembebasan. Kes masih berjalan.</p>
          </Rise>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6)}}>{S_BERNAMA}. KATA PEGUAMNYA: KOSMO, SINAR HARIAN</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, the slide to save: penalty, next date, family aid */
export const IgHelmi6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>HELMI, simpan slaid ini</Kick>
        <H2 lines={['Apa seterusnya']} size={84} />
        <div style={{marginTop: 24}}>
          <Row at={0.3} chip="JIKA SABIT KESALAHAN" solid>
            <p style={T}>Penjara 5 hingga 10 tahun, denda RM20,000 hingga RM50,000, hilang kelayakan lesen sekurang-kurangnya 5 tahun.</p>
          </Row>
          <Row at={0.8} chip="SEBUTAN SEMULA">
            <p style={T}><span style={{color: AMBER, fontWeight: 800}}>12 Jan 2027</span> untuk serahan dokumen.</p>
          </Row>
          <Row at={1.3} chip="KELUARGA HELMI">
            <p style={T}>Isteri dan lima anak, tiga masih bersekolah. JKM: bantuan segera RM500 dan RM200 sebulan bagi setiap anak yang bersekolah.</p>
            <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap'}}>
              <span style={{fontSize: 38, fontWeight: 800}}>RM600 sebulan untuk tiga anak</span>
              <Chip text="DIKIRA PAKSI" />
            </div>
          </Row>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: BERNAMA, SINAR HARIAN, 7 DIS</Src>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

export const IgHelmi7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="HELMI, kes Ayer Keroh" size={76}
    lines={['Siapa patut membantu', 'menyara keluarga', 'Muhammad Helmi', 'sementara kes ini', <span key="a" style={{color: AMBER}}>berjalan?</span>]}
    note="Tulis di ruang komen."
    sources="SUMBER: BERNAMA, SINAR HARIAN, JSPT MELAKA MELALUI MALAYSIAGAZETTE."
  />
);

export const IG_HELMI = [IgHelmi1, IgHelmi2, IgHelmi3, IgHelmi4, IgHelmi5, IgHelmi6, IgHelmi7];
