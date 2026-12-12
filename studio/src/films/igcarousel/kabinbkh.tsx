import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {ASK} from '../radar/kabinbkh/Beats';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s), min 8 */
export const DUR = [10, 17, 24, 10, 14, 20, 10];

// IG carousel, RADAR "Kabin karaoke, Bukit Kayu Hitam" (9 Dis 2026). Facts: research/kabinbkh_facts.md.
// Only voice: Ketua Polis Kedah at the press conference. Suspects are ditahan/disiasat, never guilty.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'KABIN KARAOKE, BUKIT KAYU HITAM';
const SRC_ALL = 'SUMBER: SINAR HARIAN, UTUSAN, RTM (9 DIS)';

const Tag: React.FC<{children: string}> = ({children}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, color: C.bg, background: IG.mid, padding: '4px 14px'}}>{children}</div>
);

const PIN = {x: 551, y: 234};

/** 1, cover: slow push-in on the film's satellite texture */
export const IgKabinBkh1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile('radar/kabinbkh/dive3.jpg')} style={{width: 1080, height: 560, objectFit: 'cover', objectPosition: '50% 39%', transform: `scale(${1.05 + 0.3 * k})`, transformOrigin: `${PIN.x}px ${PIN.y}px`, filter: 'brightness(.85)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 80%,#050505 100%)'}} />
        <Stamp at={1.6} style={{position: 'absolute', left: PIN.x - 14, top: PIN.y - 14, transformOrigin: 'center'}}>
          <div style={{width: 28, height: 28, background: AMBER, border: `4px solid ${C.bg}`, boxSizing: 'border-box'}} />
        </Stamp>
        <Stamp at={2.0} style={{position: 'absolute', left: P, top: PIN.y + 50}}>
          <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.85)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>Bukit Kayu Hitam, KAWASAN SEMPADAN, ANGGARAN</div>
        </Stamp>
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Kedah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>POLIS KEDAH, SIDANG MEDIA 9 DIS</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 1, letterSpacing: -2, wordSpacing: '0.08em', fontSize: 64}}>
          <div>Pegawai polis dan kastam</div>
          <div>antara 9 ditahan di kabin</div>
          <div>karaoke, <span style={{color: AMBER}}>Bukit Kayu Hitam</span></div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Slaid 5 dan 6: apa yang disita dan apa yang disiasat polis.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>IMEJ SATELIT: ESRI, MAXAR</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const PHOTO = 400;
const PhotoBox: React.FC<{src: string; at: number; pos?: string}> = ({src, at, pos = '50% 50%'}) => (
  <Rise at={at} dy={20} style={{width: PHOTO, height: PHOTO, overflow: 'hidden', border: `2px solid ${C.line}`}}>
    <Img src={staticFile(src)} style={{width: PHOTO, height: PHOTO, objectFit: 'cover', objectPosition: pos}} />
  </Rise>
);

/** 2, what happened by date */
export const IgKabinBkh2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Apa yang berlaku,', 'ikut tarikh']} size={64} />
        <div style={{marginTop: 34}}>
          <Slide at={0.3} style={{borderTop: `2px solid ${C.line}`, padding: '16px 0 20px'}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8}}>AHAD 6 DIS, KIRA-KIRA 2.30 PAGI</div>
            <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>Serbuan ke kabin kontena yang dijadikan tempat karaoke persendirian, berhampiran kandang lembu.</p>
          </Slide>
          <Slide at={0.8} style={{borderTop: `2px solid ${C.line}`, padding: '16px 0 20px'}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8}}>RABU 9 DIS</div>
            <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>Sidang media IPK Kedah, Alor Setar.</p>
          </Slide>
        </div>
        <div style={{display: 'flex', gap: 20, marginTop: 16}}>
          <PhotoBox src="radar/kabinbkh/kabin1_utusan.jpg" at={1.3} />
          <PhotoBox src="radar/kabinbkh/kabin2_utusan.jpg" at={1.6} />
        </div>
        <Src style={{marginTop: 12, opacity: prog(t, 2.0, 2.5), lineHeight: 1.3}}>GAMBAR LOKASI DI PAPAN SIDANG MEDIA POLIS, FOTO: UTUSAN</Src>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3, board */
export const IgKabinBkh3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={KICK} title={['Disahkan polis', 'dan belum diketahui']} size={32}
    rows={[
      {chip: 'ok', label: 'DISAHKAN POLIS', text: '9 ditahan: 6 lelaki dan 3 wanita, berumur 26 hingga 44 tahun. Antaranya pegawai polis (41) dan pegawai kastam (38) yang bertugas di sempadan. Kata polis, kesemua positif ujian saringan air kencing dan direman hingga 11 Dis.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Sama ada dua pegawai itu masih bertugas sementara siasatan berjalan. Pertuduhan di mahkamah.'},
    ]}
    note={SRC_ALL}
  />
);

/** 4, evidence: the press-conference photo */
export const IgKabinBkh4: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Sidang media polis,', 'Alor Setar, 9 Dis']} size={62} />
      </div>
      <div style={{position: 'absolute', left: P, top: 430, width: 700, height: 700, overflow: 'hidden', border: `2px solid ${C.line}`}}>
        <Img src={staticFile('radar/kabinbkh/adzli_solo_utusan.jpg')} style={{width: 700, height: 700, objectFit: 'cover', objectPosition: '50% 30%', transform: `scale(${1.02 + 0.06 * k})`, transformOrigin: '55% 40%'}} />
      </div>
      <Src style={{position: 'absolute', left: P, right: P, top: 1150, lineHeight: 1.35, opacity: prog(t, 0.6, 1.1)}}>Ketua Polis Kedah Datuk Adzli Abu Shah di sidang media, 9 Dis. Foto: Utusan.</Src>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

const ITEMS: {label: string; value: string; dim?: boolean}[] = [
  {label: 'Dadah, tiga jenis', value: 'RM1,924', dim: true},
  {label: 'Toyota Land Cruiser', value: 'RM382,000'},
  {label: 'Mercedes CLA45S', value: 'RM310,000'},
  {label: 'Ford Everest', value: 'RM250,000'},
  {label: 'Barang kemas 63.20 gram', value: 'RM29,239.32'},
  {label: 'Wang tunai', value: 'RM5,000'},
];

/** 5, hero figure: the seizure list */
export const IgKabinBkh5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Senarai sitaan polis']} size={68} />
        <div style={{marginTop: 34}}>
          {ITEMS.map((r, i) => (
            <Rise key={r.label} at={0.3 + i * 0.3} dy={14} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `2px solid ${C.line}`, padding: '16px 0'}}>
              <span style={{fontSize: 36, fontWeight: 600, color: r.dim ? IG.mid : C.ink}}>{r.label}</span>
              <span style={{fontFamily: MONO, fontSize: 36, color: r.dim ? IG.mid : C.ink}}>{r.value}</span>
            </Rise>
          ))}
        </div>
        <Stamp at={2.2} style={{marginTop: 18, borderTop: `4px solid ${AMBER}`, paddingTop: 20}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: AMBER}}>JUMLAH HARTA DISITA</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 112, lineHeight: 1, letterSpacing: -3, color: AMBER}}>RM976,239.32</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, marginTop: 14}}>Polis tidak memperincikan pemilik harta itu.</div>
        </Stamp>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.4, 2.8), lineHeight: 1.3}}>SUMBER: SINAR HARIAN, UTUSAN (9 DIS). SENARAI MENURUT KETUA POLIS KEDAH.</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

const Card: React.FC<{at: number; chip: string; hot?: boolean; text: string; sub?: string}> = ({at, chip, hot, text, sub}) => (
  <div style={{padding: '18px 0 20px', borderTop: `2px solid ${C.line}`}}>
    <Stamp at={at}><div style={{marginBottom: 10}}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, ...(hot ? {background: AMBER, color: C.bg} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{chip}</span></div></Stamp>
    <Rise at={at + 0.15} dy={12}>
      <p style={{margin: 0, fontSize: 34, lineHeight: 1.26, fontWeight: 600}}>{text}</p>
      {sub ? <Src style={{marginTop: 6}}>{sub}</Src> : null}
    </Rise>
  </div>
);

/** 6, the useful slide: what police are investigating */
export const IgKabinBkh6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Apa yang disiasat polis']} size={64} />
        <div style={{marginTop: 24}}>
          <Card at={0.3} hot chip="SIASATAN, BUKAN KEPUTUSAN" text="Polis menyiasat kemungkinan dadah itu diseludup melalui sempadan, dan kemungkinan dua anggota penguat kuasa itu terlibat." sub="MENURUT RTM, 9 DIS" />
          <Card at={0.9} chip="PERUNTUKAN UNDANG-UNDANG" text="Kes disiasat di bawah Seksyen 39B Akta Dadah Berbahaya 1952." />
          <Card at={1.5} chip="STATUS" text="Belum ada pertuduhan setakat 9 Dis." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>{SRC_ALL}</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, close */
export const IgKabinBkh7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={54}
    lines={[ASK]}
    note="Tulis jawapan anda di ruangan komen."
    sources="SUMBER: SINAR HARIAN, UTUSAN, RTM (9 DIS). FOTO: UTUSAN."
  />
);

export const IG_KABINBKH = [IgKabinBkh1, IgKabinBkh2, IgKabinBkh3, IgKabinBkh4, IgKabinBkh5, IgKabinBkh6, IgKabinBkh7];
