import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {SEATS} from '../melaka/seats';
import {AMB, Face, Head, INK, INNER, Label, PAD, PHOTOS, Row, SealChip, Src, Title, Who, inAt, rise} from './kit';

// Screens 1 to 4 of the FOKUS POLITIK room, 14 Nov 2026. Every line is in research/politik_2026-11-14/*.md.
// u = seconds since the camera landed on the screen. The headline is on the glass before the camera lands.

type Body = React.FC<{u: number}>;

// ---------- 1. Melaka votes today; the Ilham Centre survey ----------
const PH_SAFE = ['N20', 'N22']; // Kota Laksamana, Bandar Hilir: "comfortable lead" for PH (Ilham Centre via FMT, 13 Nov)
const CLOSE = ['N16', 'N19']; // Ayer Keroh, Kesidang: "closely contested"
const AHEAD = SEATS.filter((s) => !PH_SAFE.includes(s.code) && !CLOSE.includes(s.code)).map((s) => s.code);
if (AHEAD.length !== 24) throw new Error(`Ilham board must light 24 seats, got ${AHEAD.length}`);

const TILE = {w: 100, h: 60, gx: 113, gy: 70};
const SURVEY_AT = 4.2; // the board turns from "28 seats" into the survey
const HATCH = `repeating-linear-gradient(45deg, ${INK} 0 5px, transparent 5px 12px)`;

const Stat: React.FC<{k: number; n: string; label: string}> = ({k, n, label}) => (
  <div style={rise(k)}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1, color: AMB, letterSpacing: -1.5}}>{n}</div>
    <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: INK, marginTop: 6, textTransform: 'uppercase'}}>{label}</div>
  </div>
);

const Legend: React.FC<{k: number; top: number; swatch: React.CSSProperties; children: React.ReactNode}> = ({k, top, swatch, children}) => (
  <div style={{position: 'absolute', left: PAD, top, width: INNER, display: 'flex', alignItems: 'center', gap: 16, ...rise(k)}}>
    <div style={{width: 44, height: 30, flexShrink: 0, border: `2px solid ${INK}`, ...swatch}} />
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.15, color: INK}}>{children}</div>
  </div>
);

export const Melaka: Body = ({u}) => {
  const survey = inAt(u, SURVEY_AT, 0.5);
  return (
    <>
      <Head n={1} arena="PRN Melaka" seal="emblem_melaka_pd.png" />
      <Title size={76}>Melaka mengundi hari ini.</Title>
      <div style={{position: 'absolute', left: PAD, top: 312, width: INNER, display: 'flex', justifyContent: 'space-between'}}>
        <Stat k={inAt(u, 0.3)} n="28" label="kerusi" />
        <Stat k={inAt(u, 0.55)} n="79" label="calon" />
        <Stat k={inAt(u, 0.8)} n="240" label="pusat mengundi" />
        <Stat k={inAt(u, 1.05)} n="675,166" label="pengundi biasa" />
      </div>
      <Label left={PAD} top={424} k={survey} solid>
        Tinjauan Ilham Centre, bukan keputusan
      </Label>
      <div style={{position: 'absolute', left: PAD + 4, top: 480, transformStyle: 'preserve-3d'}}>
        {SEATS.map((s, i) => {
          const order = AHEAD.indexOf(s.code);
          const at = order >= 0 ? SURVEY_AT + 0.5 + order * 0.07 : PH_SAFE.includes(s.code) ? SURVEY_AT + 2.5 : SURVEY_AT + 2.9;
          const k = prog(u, at, at + 0.3, ARRIVE);
          const paint: React.CSSProperties = order >= 0 ? {background: AMB} : PH_SAFE.includes(s.code) ? {background: INK} : {backgroundImage: HATCH};
          return (
            <div key={s.code} style={{position: 'absolute', left: s.col * TILE.gx, top: s.row * TILE.gy, width: TILE.w, height: TILE.h, transformStyle: 'preserve-3d', ...rise(inAt(u, 0.2 + i * 0.02, 0.3), 10)}}>
              <div style={{position: 'absolute', inset: 4, background: '#000', opacity: 0.55 * k, filter: 'blur(7px)'}} />
              <div style={{position: 'absolute', inset: 0, border: `2px solid ${C.dim}`, background: '#161615', transform: `translateZ(${(26 * k).toFixed(1)}px)`}}>
                <div style={{position: 'absolute', inset: -2, opacity: k, ...paint}} />
                <div style={{position: 'absolute', left: 8, top: 6, fontFamily: MONO, fontWeight: 500, fontSize: 22, color: k > 0.5 && !CLOSE.includes(s.code) ? C.bg : C.mid, background: CLOSE.includes(s.code) && k > 0.5 ? C.bg : 'transparent', padding: '0 3px'}}>{s.code}</div>
              </div>
            </div>
          );
        })}
      </div>
      {/* before the survey: when the polls open and close; then the three survey readings take its place */}
      <div style={{opacity: 1 - prog(u, SURVEY_AT - 0.35, SURVEY_AT - 0.05)}}>
        <Row u={u} a={1.5} top={916}>
          Pusat mengundi buka dari 8 pagi hingga 6 petang.
        </Row>
      </div>
      <Legend k={inAt(u, SURVEY_AT + 0.6)} top={914} swatch={{background: AMB, borderColor: AMB}}>
        BN dan PN mendahului di 24 kerusi.
      </Legend>
      <Legend k={inAt(u, SURVEY_AT + 2.5)} top={964} swatch={{background: INK}}>
        PH selesa di Kota Laksamana dan Bandar Hilir.
      </Legend>
      <Legend k={inAt(u, SURVEY_AT + 2.9)} top={1014} swatch={{backgroundImage: HATCH}}>
        Sengit di Ayer Keroh dan Kesidang.
      </Legend>
      <div style={{position: 'absolute', left: PAD, top: 1074, width: INNER, fontFamily: MONO, fontSize: 22, letterSpacing: 0.6, color: C.mid, textTransform: 'uppercase', opacity: survey}}>805 responden, 1 hingga 12 Nov. Susunan petak: ilustrasi.</div>
      <Src>SPR (Sinar Harian, RTM, The Vibes); Ilham Centre (FMT)</Src>
    </>
  );
};

// ---------- 2. Anwar's Facebook post to Melaka voters ----------
export const Anwar: Body = ({u}) => (
  <>
    <Head n={2} arena="PRN Melaka" seal="emblem_melaka_pd.png" />
    <Title>Anwar ajak pengundi Melaka tolak penunggang agama dan perasuah.</Title>
    {/* the post, rebuilt as a card with his own words */}
    <div style={{position: 'absolute', left: PAD, top: 400, width: INNER, background: '#121211', border: `2px solid ${C.dim}`, padding: '28px 30px 34px', transformStyle: 'preserve-3d', ...rise(inAt(u, 0.2))}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <Face p={PHOTOS.anwar} size={116} />
        <div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK}}>Anwar Ibrahim</div>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: INK, marginTop: 6, textTransform: 'uppercase'}}>Pengerusi Pakatan Harapan</div>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: C.mid, marginTop: 2, textTransform: 'uppercase'}}>Hantaran Facebook, Jumaat malam</div>
        </div>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 42, lineHeight: 1.24, color: INK, marginTop: 26, textWrap: 'pretty'}}>
        “…tolak <span style={{background: AMB, color: C.bg, padding: '0 8px'}}>penunggang agama</span> dan mereka yang bersembunyi di sebalik topeng membela kaum tetapi hakikatnya{' '}
        <span style={{background: AMB, color: C.bg, padding: '0 8px'}}>menjulang perasuah</span>.”
      </div>
    </div>
    <Row u={u} a={2.0} top={960}>
      Tempoh berkempen tamat pada 11.59 malam Jumaat, kata SPR.
    </Row>
    <Src>Sinar Harian, Bernama, Malaysiakini, 13 Nov</Src>
  </>
);

// ---------- 3. Najib: eight hours outside the house ----------
const OUT_MIN = 10 * 60 + 25; // 10.25 pagi
const BACK_MIN = 18 * 60 + 25; // 6.25 petang
const clock = (min: number): string => {
  const h = Math.floor(min / 60);
  const part = h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam';
  return `${((h + 11) % 12) + 1}.${String(Math.floor(min % 60)).padStart(2, '0')} ${part}`;
};

const Stop: React.FC<{u: number; a: number; top: number; seal: string; place: string; lines: string[]}> = ({u, a, top, seal, place, lines}) => (
  <div style={{position: 'absolute', left: PAD, top, width: INNER, display: 'flex', gap: 20, ...rise(inAt(u, a))}}>
    <SealChip file={seal} />
    <div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: AMB, textTransform: 'uppercase'}}>{place}</div>
      {lines.map((l, i) => (
        <div key={l} style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.24, color: INK, marginTop: i ? 2 : 6, ...rise(inAt(u, a + 0.25 + i * 0.3), 8)}}>{l}</div>
      ))}
    </div>
  </div>
);

export const Najib: Body = ({u}) => {
  const sweep = prog(u, 0.5, 2.9, CAMERA);
  return (
    <>
      <Head n={3} arena="Tahanan rumah" />
      <Title>Najib di luar rumah selama 8 jam pada hari Jumaat.</Title>
      {/* the day as one bar, from the two times in the Prisons Department statement */}
      <div style={{position: 'absolute', left: PAD, top: 290, width: INNER}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontWeight: 800, fontSize: 38, color: INK}}>
          <span>10.25 pagi</span>
          <span style={{opacity: prog(u, 2.7, 3.0)}}>6.25 petang</span>
        </div>
        <div style={{position: 'relative', height: 20, marginTop: 10, background: '#1c1c1a', border: `2px solid ${C.dim}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${sweep * 100}%`, background: AMB}} />
          <div style={{position: 'absolute', left: `${sweep * 100}%`, top: -10, width: 5, height: 36, marginLeft: -2, background: INK}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: C.mid, marginTop: 12, textTransform: 'uppercase'}}>
          <span>Keluar dari Langgak Duta</span>
          <span style={{color: sweep < 1 ? AMB : C.mid}}>{sweep < 1 ? clock(OUT_MIN + sweep * (BACK_MIN - OUT_MIN)) : 'Sampai di rumah'}</span>
        </div>
      </div>
      {/* the department's own sentence (Kosmo prints the statement in quotes) */}
      <div style={{position: 'absolute', left: PAD, top: 440, width: INNER, boxSizing: 'border-box', borderLeft: `8px solid ${AMB}`, paddingLeft: 22, ...rise(inAt(u, 2.9))}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: AMB, textTransform: 'uppercase'}}>Kenyataan Jabatan Penjara</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.24, color: INK, marginTop: 8, textWrap: 'pretty'}}>“…bukan hanya melibatkan urusan menunaikan solat Jumaat seperti yang dilaporkan.”</div>
      </div>
      <Stop u={u} a={4.2} top={606} seal="emblem_kuala_lumpur_pd.png" place="Hospital Kuala Lumpur" lines={['Rawatan susulan di Jabatan Ortopedik.']} />
      <Stop u={u} a={5.0} top={724} seal="emblem_selangor_pd.png" place="Kemudian, Penjara Kajang" lines={['Solat Jumaat di masjid penjara.', 'Sesi al-Quran dengan ustaz JAKIM.', 'Kaunseling dengan pegawai psikologi.']} />
      <Row u={u} a={6.6} top={946} size={34}>
        Jabatan itu kata, semuanya ikut SOP dan syarat tahanan rumah.
      </Row>
      <Src>Jabatan Penjara Malaysia (Kosmo, Sinar Harian, FMT)</Src>
    </>
  );
};

// ---------- 4. Ong Kian Ming's question to DAP, on a podcast ----------
const Wave: React.FC<{u: number; n: number; h: number}> = ({u, n, h}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 6, height: h}}>
    {Array.from({length: n}, (_, i) => {
      const a = 0.25 + 0.75 * Math.abs(Math.sin(u * (2.1 + (i % 5) * 0.37) + i * 1.3)) * (0.55 + 0.45 * Math.sin(i * 0.9 + 1) ** 2);
      return <div key={i} style={{width: 8, height: h * a, background: i % 4 === 0 ? AMB : INK, opacity: 0.9}} />;
    })}
  </div>
);

export const KianMing: Body = ({u}) => {
  const ask = inAt(u, 1.0, 0.6);
  return (
    <>
      <Head n={4} arena="Tahanan rumah" />
      <Title>Ong Kian Ming tanya DAP: apa sebenarnya masalah dengan tahanan rumah Najib?</Title>
      <Who p={PHOTOS.ong} name="Ong Kian Ming" role="Bekas Ahli Parlimen DAP" top={420} size={170} k={inAt(u, 0.1)} />
      {/* his question travels from the podcast to the party it is aimed at */}
      <div style={{position: 'absolute', left: PAD, top: 640, width: INNER, height: 150, display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{border: `2px solid ${C.dim}`, background: '#121211', padding: '16px 20px', width: 400, ...rise(inAt(u, 0.4))}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: AMB}}>PODCAST KELUAR SEKEJAP</div>
          <div style={{marginTop: 10}}>
            <Wave u={u} n={26} h={62} />
          </div>
        </div>
        <svg width={170} height={60} style={{flexShrink: 0, overflow: 'visible'}}>
          <line x1={0} y1={30} x2={150 * ask} y2={30} stroke={AMB} strokeWidth={6} />
          <path d="M-22 -16 L0 0 L-22 16" transform={`translate(${150 * ask + 14} 30)`} fill="none" stroke={AMB} strokeWidth={6} opacity={ask > 0.05 ? 1 : 0} />
        </svg>
        <div style={{flex: 1, border: `5px solid ${INK}`, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 72, letterSpacing: 2, color: INK, padding: '14px 0', ...rise(inAt(u, 1.3))}}>DAP</div>
      </div>
      <Row u={u} a={2.2} top={836}>
        Dia kata dia masih keliru, apa sebenarnya yang DAP tak setuju.
      </Row>
      <Row u={u} a={3.2} top={950} size={32}>
        Sebelum ini, Loke letak jawatan menteri selepas Najib dipindahkan ke tahanan rumah pada 10 November.
      </Row>
      <Src>FMT, 13 Nov</Src>
    </>
  );
};
