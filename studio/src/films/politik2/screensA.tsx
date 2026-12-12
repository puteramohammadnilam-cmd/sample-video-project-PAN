import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {AMB, Face, Head, INK, INNER, Label, PAD, PHOTOS, Plate, Row, Src, Title, Who, inAt, rise} from './kit';

// Screens 1 to 4 of FOKUS POLITIK 24 Jam, Sabtu 5 Dis 2026. Every line is in research/politik_2026-12-04/facts_*.md.
// u = seconds since the camera landed on the screen.

type Body = React.FC<{u: number}>;

/** A dated step on a vertical rail: the date in amber mono, one short sentence beside it. */
const Step: React.FC<{u: number; a: number; top: number; date: string; last?: boolean; children: React.ReactNode}> = ({u, a, top, date, last, children}) => {
  const k = inAt(u, a);
  return (
    <div style={{position: 'absolute', left: PAD, top, width: INNER, display: 'flex', gap: 22, alignItems: 'flex-start', ...rise(k, 10)}}>
      <div style={{width: 26, height: 26, marginTop: 8, flexShrink: 0, borderRadius: '50%', background: last ? AMB : C.bg, border: `5px solid ${last ? AMB : INK}`}} />
      <div style={{width: 170, flexShrink: 0, fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 1, color: last ? AMB : INK, marginTop: 4}}>{date}</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: INK, textWrap: 'pretty'}}>{children}</div>
    </div>
  );
};

// ---------- 1. Contempt bid against Chong Chieng Jen: the court case on one rail ----------
const CASE: {date: string; text: string}[] = [
  {date: '2022', text: 'Chong kalah saman fitnah. Mahkamah beri injunksi.'},
  {date: 'JUL 2026', text: 'Mahkamah Rayuan naikkan ganti rugi ke RM300,000.'},
  {date: '30 NOV', text: 'Kerajaan kata podcast Chong ulang kenyataan yang sama.'},
  {date: '3 DIS', text: 'Permohonan difailkan di Mahkamah Tinggi Kuching.'},
];

export const ChongContempt: Body = ({u}) => (
  <>
    <Head n={1} arena="PRN Sarawak" seal="emblem_sarawak_pd.png" />
    <Title size={50}>Kerajaan Sarawak mohon tindakan menghina mahkamah terhadap Chong Chieng Jen.</Title>
    <Who p={PHOTOS.chong} name="Chong Chieng Jen" role="Pengerusi DAP Sarawak" top={320} size={150} k={inAt(u, 0.2)} />
    <div style={{position: 'absolute', left: PAD + 12, top: 548, width: 4, height: 330, background: C.dim, opacity: inAt(u, 0.8)}} />
    {CASE.map((c, i) => (
      <Step key={c.date} u={u} a={0.9 + i * 0.7} top={520 + i * 96} date={c.date} last={i === CASE.length - 1}>
        {c.text}
      </Step>
    ))}
    <Row u={u} a={4.0} top={928}>
      Peguamnya, Michael Kong, kata Chong akan membantah.
    </Row>
    <Src>FMT, Dayak Daily, 4 Dis</Src>
  </>
);

// ---------- 2. Death threat on Facebook: the post itself is not shown ----------
const LAWS = ['Seksyen 4A Akta Kesalahan Pilihan Raya 1954', 'Seksyen 506 Kanun Keseksaan', 'Seksyen 233 Akta Komunikasi dan Multimedia 1998'];

export const Ugutan: Body = ({u}) => {
  const card = inAt(u, 0.2);
  return (
    <>
      <Head n={2} arena="PRN Sarawak" seal="emblem_sarawak_pd.png" />
      <Title size={52}>Polis siasat hantaran Facebook yang ugut bunuh seorang pemimpin Sarawak.</Title>
      {/* a stand-in post: grey bars only, the real words and account are not repeated */}
      <div style={{position: 'absolute', left: PAD, top: 330, width: INNER, height: 200, border: `2px solid ${C.dim}`, background: '#121211', ...rise(card)}}>
        <div style={{position: 'absolute', left: 26, top: 26, width: 64, height: 64, borderRadius: '50%', background: '#2a2a27'}} />
        <div style={{position: 'absolute', left: 110, top: 36, width: 260, height: 20, background: '#2a2a27'}} />
        <div style={{position: 'absolute', left: 110, top: 66, width: 150, height: 14, background: '#232320'}} />
        {[0, 1].map((r) => (
          <div key={r} style={{position: 'absolute', left: 26, top: 118 + r * 32, width: r ? 420 : 690, height: 16, background: '#2a2a27'}} />
        ))}
        <Label left={INNER - 470} top={20} k={card}>
          Hantaran tidak ditunjukkan
        </Label>
      </div>
      <Row u={u} a={1.0} top={566}>
        Pemimpin itu menang tanpa bertanding. Namanya tidak didedahkan.
      </Row>
      <Row u={u} a={2.0} top={690}>
        Belum ada tangkapan, kata Pesuruhjaya Polis Sarawak.
      </Row>
      <div style={{position: 'absolute', left: PAD, top: 816, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: AMB, opacity: inAt(u, 3.0)}}>DISIASAT DI BAWAH</div>
      {LAWS.map((l, i) => (
        <div key={l} style={{position: 'absolute', left: PAD, top: 862 + i * 66, padding: '8px 16px', border: `2px solid ${C.dim}`, fontFamily: SANS, fontWeight: 600, fontSize: 28, color: INK, ...rise(inAt(u, 3.2 + i * 0.4), 8)}}>
          {l}
        </div>
      ))}
      <Src>FMT, 4 Dis</Src>
    </>
  );
};

// ---------- 3. Temple works: PBK's claim and Kong's reply side by side ----------
const Side: React.FC<{u: number; a: number; left: number; p: typeof PHOTOS.kong; name: string; role: string; tag: string; solid?: boolean; children: React.ReactNode}> = ({u, a, left, p, name, role, tag, solid, children}) => {
  const k = inAt(u, a);
  const W2 = (INNER - 36) / 2;
  return (
    <div style={{position: 'absolute', left, top: 360, width: W2, ...rise(k)}}>
      <Face p={p} size={150} />
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: INK, lineHeight: 1.1, marginTop: 16}}>{name}</div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, marginTop: 6, textTransform: 'uppercase'}}>{role}</div>
      <div style={{display: 'inline-block', marginTop: 22, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, padding: '4px 12px', color: solid ? C.bg : AMB, background: solid ? AMB : 'transparent', border: `2px solid ${AMB}`}}>{tag}</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 33, lineHeight: 1.22, color: INK, marginTop: 14, textWrap: 'pretty'}}>{children}</div>
    </div>
  );
};

export const Kuil: Body = ({u}) => (
  <>
    <Head n={3} arena="PRN Sarawak" seal="emblem_sarawak_pd.png" />
    <Title size={48}>PBK dakwa kerja kuil RM173,365 diberi kepada syarikat saudara calon DAP.</Title>
    <Side u={u} a={0.3} left={PAD} p={PHOTOS.voon} name="Voon Lee Shan" role="Presiden PBK" tag="DAKWA">
      Dakwanya, kontraktor itu syarikat saudara lelaki Kong. Katanya, ini aduan, bukan keputusan.
    </Side>
    <Side u={u} a={1.8} left={PAD + (INNER + 36) / 2} p={PHOTOS.kong} name="Michael Kong" role="Calon DAP Padungan" tag="JAWAB" solid>
      Kami tak sentuh satu sen pun. Kuil ada kuasa penuh pilih kontraktor.
    </Side>
    <Row u={u} a={3.4} top={988} size={30}>
      Dana dari peruntukan persekutuan untuk rumah ibadat bukan Islam.
    </Row>
    <Src>Dayak Daily, FMT, The Borneo Post, 3 dan 4 Dis</Src>
  </>
);

// ---------- 4. Sabah Budget 2027: the real booklet photo, then the money ----------
export const BajetSabah: Body = ({u}) => (
  <>
    <Head n={4} arena="Sabah" seal="emblem_sabah_pd.png" />
    <div style={{position: 'absolute', left: PAD, top: 124, width: INNER, height: 400, border: `2px solid ${C.dim}`, ...rise(inAt(u, 0, 0.3))}}>
      <Plate p={PHOTOS.masidi} w={INNER - 4} h={396} faceH={120} fy={0.22} dim={0.25} />
      <div style={{position: 'absolute', left: 18, bottom: 14, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: INK, background: 'rgba(5,5,5,0.8)', padding: '2px 10px'}}>MASIDI MANJUN, MENTERI KEWANGAN SABAH</div>
    </div>
    <Title top={548} size={52}>Sabah bentang Bajet 2027: belanja RM7.106 bilion.</Title>
    <Row u={u} a={1.0} top={700}>
      Bajet tertinggi dalam sejarah Sabah, kata Masidi.
    </Row>
    <Row u={u} a={2.0} top={800}>
      Penjawat awam negeri dapat 1.5 bulan gaji, minimum RM3,000.
    </Row>
    <Row u={u} a={3.0} top={944}>
      Dibayar dua kali, Januari dan Mei 2027.
    </Row>
    <Src>FMT, Daily Express, 4 Dis</Src>
  </>
);
