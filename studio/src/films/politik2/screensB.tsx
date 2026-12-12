import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMB, Head, INK, INNER, PAD, PHOTOS, Row, Src, Title, Who, inAt, rise} from './kit';

// Screens 5 to 8 of FOKUS POLITIK 24 Jam, Sabtu 5 Dis 2026. Every line is in research/politik_2026-12-04/facts_*.md.

type Body = React.FC<{u: number}>;

// ---------- 5. Warisan on the RM900 juta: one bar for the 2026 interim money ----------
export const Warisan: Body = ({u}) => {
  const fill = prog(u, 1.2, 2.6, CAMERA);
  return (
    <>
      <Head n={5} arena="Sabah" seal="emblem_sabah_pd.png" />
      <Title size={52}>Warisan: RM900 juta dari Putrajaya belum selesaikan hak 40% Sabah.</Title>
      <Who p={PHOTOS.lisa} name="Lisa Hassan Alban" role="ADUN Sungai Sibuga, Warisan" top={330} size={150} k={inAt(u, 0.2)} />
      <div style={{position: 'absolute', left: PAD, top: 540, width: INNER, ...rise(inAt(u, 1.0))}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: INK}}>PERUNTUKAN INTERIM 2026: RM1.5 BILION</div>
        <div style={{position: 'relative', marginTop: 16, height: 76, border: `3px solid ${INK}`}}>
          {/* the 3 Dis payment completes the RM1.5 bilion (Borneo Post); 900 / 1,500 of the bar */}
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${60 * fill}%`, background: AMB}} />
        </div>
        <div style={{marginTop: 12, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMB, opacity: prog(u, 2.4, 2.8)}}>RM900 juta, diumum 3 Dis</div>
      </div>
      <Row u={u} a={3.2} top={790}>
        Lisa kata, ia belum penuhi hak Sabah di bawah Perkara 112C dan 112D Perlembagaan.
      </Row>
      <Src>The Borneo Post, 3 Dis</Src>
    </>
  );
};

// ---------- 6. Kelantan Menteri Besar: the facts as a case card ----------
const CASE: {k: string; v: string}[] = [
  {k: 'BILA', v: 'Khamis 3 Dis, selepas Maghrib.'},
  {k: 'DI MANA', v: 'Surau maahad tahfiz di Pasir Mas.'},
  {k: 'CEDERA', v: 'Ringan.'},
  {k: 'SUSPEK', v: 'Lelaki 29 tahun, direman 4 hari.'},
];

export const Kelantan: Body = ({u}) => (
  <>
    <Head n={6} arena="Kelantan" seal="emblem_kelantan_pd.png" />
    <Title size={52}>MB Kelantan dilaporkan ditendang ketika solat di surau.</Title>
    <Who p={PHOTOS.nass} name="Mohd Nassuruddin Daud" role="Menteri Besar Kelantan" top={290} size={150} k={inAt(u, 0.2)} />
    {CASE.map((c, i) => (
      <div key={c.k} style={{position: 'absolute', left: PAD, top: 488 + i * 86, width: INNER, display: 'flex', gap: 20, alignItems: 'baseline', borderTop: `2px solid ${C.dim}`, paddingTop: 14, ...rise(inAt(u, 0.8 + i * 0.5), 10)}}>
        <div style={{width: 170, flexShrink: 0, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: AMB}}>{c.k}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: INK}}>{c.v}</div>
      </div>
    ))}
    <Row u={u} a={3.2} top={866} size={32}>
      Polis kata ujian awal air kencingnya positif dadah.
    </Row>
    <Row u={u} a={4.0} top={966} size={32}>
      Keluarganya kata dia ada kemurungan, dan mohon maaf.
    </Row>
    <Src>Sinar Harian, Kosmo, FMT, 4 Dis</Src>
  </>
);

// ---------- 7. Loke still on leave: three dates on one rail ----------
const DATES: {x: number; date: string; what: string}[] = [
  {x: 116, date: '10 Nov', what: 'Letak jawatan'},
  {x: INNER / 2, date: '25 Nov', what: 'Anwar belum terima'},
  {x: INNER - 100, date: '4 Dis', what: 'Tak hadir kabinet'},
];

export const Loke: Body = ({u}) => {
  const draw = prog(u, 1.6, 3.2, CAMERA);
  return (
    <>
      <Head n={7} arena="Putrajaya" seal="emblem_putrajaya_ccbysa.png" />
      <Title size={52}>Loke masih bercuti, tak hadir mesyuarat kabinet Jumaat.</Title>
      <Who p={PHOTOS.loke} name="Anthony Loke" role="Menteri Pengangkutan" top={300} size={150} k={inAt(u, 0.2)} />
      <Row u={u} a={0.9} top={490} size={32}>
        Dia letak jawatan selepas Najib dibenar jalani baki hukuman di rumah.
      </Row>
      <div style={{position: 'absolute', left: PAD, top: 610, width: INNER, height: 260}}>
        <div style={{position: 'absolute', left: DATES[0].x, top: 86, width: DATES[2].x - DATES[0].x, height: 6, background: C.dim, opacity: inAt(u, 1.4)}}>
          <div style={{width: `${draw * 100}%`, height: '100%', background: INK}} />
        </div>
        {DATES.map((d, i) => {
          const k = inAt(u, 1.6 + i * 0.7);
          const last = i === DATES.length - 1;
          return (
            <div key={d.date} style={{position: 'absolute', left: d.x - 130, top: 68, width: 260, textAlign: 'center', ...rise(k, 10)}}>
              <div style={{width: 40, height: 40, margin: '0 auto', borderRadius: '50%', background: last ? AMB : C.bg, border: `5px solid ${last ? AMB : INK}`}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1, color: last ? AMB : INK, marginTop: 18}}>{d.date}</div>
              <div style={{fontFamily: MONO, fontSize: 23, letterSpacing: 1, color: INK, marginTop: 10, textTransform: 'uppercase'}}>{d.what}</div>
            </div>
          );
        })}
      </div>
      <Row u={u} a={3.8} top={930}>
        Fahmi kata, soal dia kembali bertugas tidak dibincang.
      </Row>
      <Src>FMT, The Star, 25 Nov dan 4 Dis</Src>
    </>
  );
};

// ---------- 8. Myanmar detainees: two lanes, two outcomes ----------
const Lane: React.FC<{u: number; a: number; top: number; from: string; to: string; hot?: boolean}> = ({u, a, top, from, to, hot}) => {
  const k = inAt(u, a);
  const arrow = prog(u, a + 0.3, a + 0.9, CAMERA);
  const col = hot ? AMB : INK;
  return (
    <div style={{position: 'absolute', left: PAD, top, width: INNER, ...rise(k)}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: col}}>{from}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
        <svg width={70} height={40} style={{flexShrink: 0}}>
          <line x1={4} y1={20} x2={4 + 50 * arrow} y2={20} stroke={col} strokeWidth={6} />
          <path d="M48 6 L66 20 L48 34" fill="none" stroke={col} strokeWidth={6} opacity={arrow > 0.9 ? 1 : 0} />
        </svg>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: hot ? 48 : 36, lineHeight: 1.15, color: hot ? AMB : INK, opacity: prog(u, a + 0.6, a + 1.0), textWrap: 'pretty'}}>{to}</div>
      </div>
    </div>
  );
};

export const Myanmar: Body = ({u}) => (
  <>
    <Head n={8} arena="Putrajaya" seal="emblem_putrajaya_ccbysa.png" />
    <Title size={52}>KDN: tahanan Myanmar yang takut dianiaya boleh mohon suaka.</Title>
    <Lane u={u} a={0.4} top={330} from="TAKUT DIANIAYA" to="Isytihar diri pencari suaka kepada Imigresen, yang akan buat semakan." />
    <Lane u={u} a={2.0} top={580} from="MAHU TERUS KERJA DI MALAYSIA" to="Tetap dihantar pulang." hot />
    <Row u={u} a={3.4} top={820} size={32}>
      Kata pegawai dasar migrasi KDN, Kamal Norfarid Kamaruddin, kepada Harian Metro.
    </Row>
    <Src>FMT memetik Harian Metro, 4 Dis</Src>
  </>
);
