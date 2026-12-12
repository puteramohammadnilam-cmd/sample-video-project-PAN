import React from 'react';
import {C, W} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {AMBER, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS Ranau, chapters 2 to 4 (research/fokus_ranau_facts.md ids in comments).

// ---------- R08: medical officers in Sabah, 2021 to Okt 2026 (JKNS data via CodeBlue 12 Okt) ----------
const HEADCOUNT: [string, number][] = [
  ['2021', 3908],
  ['2022', 2883],
  ['2023', 2951],
  ['2024', 2556],
  ['2025', 2884],
  ['JUN 26', 2546],
  ['OKT 26', 2208],
];
export const Decline: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const base = 1200;
  const top = 780;
  const bw = 112;
  const gap = (W - 144 - bw * HEADCOUNT.length) / (HEADCOUNT.length - 1);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>PEGAWAI PERUBATAN DI SABAH</div>
      {HEADCOUNT.map(([label, n], i) => {
        const k = prog(t, 0.4 + i * 0.35, 0.9 + i * 0.35, ARRIVE);
        const h = ((base - top) * n) / 3908;
        const last = i === HEADCOUNT.length - 1;
        const first = i === 0;
        return (
          <React.Fragment key={label}>
            <div style={{position: 'absolute', left: 72 + i * (bw + gap), top: base - h * k, width: bw, height: h * k, background: last ? AMBER : first ? C.ink : '#4A4945'}} />
            <div style={{position: 'absolute', left: 72 + i * (bw + gap), top: base + 12, width: bw, textAlign: 'center', ...kick, fontSize: 19, opacity: k}}>{label}</div>
            {first || last ? (
              <div style={{position: 'absolute', left: 72 + i * (bw + gap) - 30, top: base - h - 56, width: bw + 60, textAlign: 'center', ...big(40, last ? AMBER : C.ink), opacity: prog(t, 0.6 + i * 0.35, 1.0 + i * 0.35)}}>
                {n.toLocaleString('en-US')}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1250, ...big(36), ...rise(prog(t, 3.4, 3.8, ARRIVE))}}>
        Turun <span style={{color: AMBER}}>44%</span> dalam lima tahun
      </div>
      <Src text="DATA JKN SABAH, DILAPOR CODEBLUE 12 OKT 2026" y={1320} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- R09: a year ago, the same complaint; 13 doctors then, 9 now (CodeBlue 21 Nov 2025; JKN Sabah 31 Okt) ----------
export const Then: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const now = prog(t, 3.6, 4.0, ARRIVE);
  const col = (x: number, k: number, n: string, label: string, sub: string, amber: boolean) => (
    <div style={{position: 'absolute', left: x, top: 700, width: 440, ...card, borderColor: amber ? AMBER : '#3A3A37', padding: '20px 24px', ...rise(k)}}>
      <div style={{...kick, fontSize: 20, color: amber ? AMBER : C.ink}}>{label}</div>
      <div style={{...big(150, amber ? AMBER : C.ink), letterSpacing: -6, marginTop: 6}}>{n}</div>
      <div style={{...big(34)}}>doktor di Ranau</div>
      <div style={{...kick, fontSize: 19, marginTop: 10}}>{sub}</div>
    </div>
  );
  return (
    <>
      {col(72, prog(t, 0.6, 1.0, ARRIVE), '13', 'NOV 2025', 'JKN SABAH, VIA CODEBLUE', false)}
      {col(568, now, '9', 'OKT 2026', 'JKN SABAH, VIA MMA SABAH', true)}
    </>
  );
};

// ---------- R10: the minister's answer in the Dewan Rakyat, 8 Okt (Bernama) ----------
export const Minister: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const fill = prog(t, 1.0, 2.6, CAMERA);
  const why = prog(t, 3.4, 3.8, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>DR DZULKEFLY AHMAD, MENTERI KESIHATAN, DEWAN RAKYAT 8 OKT</div>
      <div style={{position: 'absolute', left: 72, top: 710, width: W - 144, height: 90, ...card, opacity: prog(t, 0.4, 0.8)}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * (336 / 528) * 100}%`, background: AMBER}} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 820, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(prog(t, 2.4, 2.8, ARRIVE))}}>
        <div style={{...big(80, AMBER)}}>336</div>
        <div style={{...big(36)}}>daripada 528 lapor diri di Sabah</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 960, width: W - 144, ...rise(why)}}>
        <div style={{...kick, fontSize: 20, color: AMBER}}>SEBAB DITOLAK, KATA MENTERI</div>
        <div style={{...big(34), marginTop: 8, lineHeight: 1.25}}>Jauh dari keluarga. Mahu bertugas di bandar. Kos berpindah.</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1130, width: W - 144, ...rise(prog(t, 4.6, 5.0, ARRIVE))}}>
        <div style={{...kick, fontSize: 20, color: AMBER}}>LANGKAH KKM</div>
        <div style={{...big(34), marginTop: 8, lineHeight: 1.25}}>Elaun pindah penuh. Kuota 30% latihan pakar sedang dikaji.</div>
      </div>
      <Src text="BERNAMA 8 OKT 2026" y={1290} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- R11: the next intake reports on 15 Feb 2027; meanwhile 3 more doctors to Ranau ----------
const DAYS = 107; // 31 Okt 2026 to 15 Feb 2027 (Kiraan PAKSI)
export const Wait: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const run = prog(t, 1.0, 3.4, CAMERA);
  const BAR = {x: 72, y: 800, w: W - 144};
  return (
    <>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: 10, background: '#3A3A37', opacity: prog(t, 0.3, 0.6)}} />
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w * run, height: 10, background: AMBER}} />
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y - 50, ...kick, fontSize: 20, color: C.ink, opacity: prog(t, 0.4, 0.8)}}>31 OKT 2026</div>
      <div style={{position: 'absolute', left: BAR.x + BAR.w - 220, top: BAR.y - 50, width: 220, textAlign: 'right', ...kick, fontSize: 20, color: AMBER, opacity: prog(t, 0.4, 0.8)}}>15 FEB 2027</div>
      <div style={{position: 'absolute', left: 72, top: 850, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(prog(t, 3.2, 3.6, ARRIVE))}}>
        <div style={{...big(90, AMBER)}}>{DAYS}</div>
        <div style={{...big(36)}}>hari lagi ke tarikh yang dicadang</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1040, width: W - 144, ...card, padding: '16px 20px', ...rise(prog(t, 4.0, 4.4, ARRIVE))}}>
        <div style={{...kick, fontSize: 20, color: AMBER}}>BUAT MASA INI, JKN SABAH AKAN</div>
        <div style={{...big(36), marginTop: 6}}>Tambah 3 doktor ke Ranau, berperingkat</div>
      </div>
      <Src text="MMA SABAH, 31 OKT 2026, VIA FMT. HARI: KIRAAN PAKSI" y={1260} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- R12: the premise above the question ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      67% calon pengganti dari luar Sabah tak lapor diri, kata JKN Sabah.
    </div>
  );
};

// ---------- cover: Ranau under Kinabalu, Sentinel-2 (EOX); Ranau hospital marked ----------
export const RanauCover: React.FC = () => (
  <Cover
    photo={{src: 'ranau/ranau_sat.jpg', credit: 'Imej satelit: Sentinel-2 cloudless, EOX', focusX: 1080, scale: 0.75, top: 150, face: {x: 1250, y: 940, w: 80, h: 80}, faceTag: 'Hospital Ranau'}}
    kicker="Sabah, 31 Okt 2026"
    pre="11 doktor dipindah keluar"
    lines={['TINGGAL 9']}
  />
);

