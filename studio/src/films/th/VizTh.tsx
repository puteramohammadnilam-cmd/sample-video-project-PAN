import React from 'react';
import {C, W} from '../../lib/theme';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Stamp} from '../radar/fxBold';
import {AMBER, GREY, Mark, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS Tabung Haji. Every number maps to research/fokus_th_facts.md (ids in comments).
// Literal pictures: a flow for "untung jadi hibah", two conditions with tick boxes, bars for rates and for assets vs
// liabilities, a worked example labelled CONTOH MUDAH. Viz stays inside y 640 to 1290 (date rail at 1340).

const Rows: React.FC<{id: string; kicker: string; rows: {who: string; what: string; hot?: boolean}[]; src: string; gap?: number; at?: number}> = ({id, kicker, rows, src, gap = 220, at = 0.6}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, ...kick, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>{kicker}</div>
      {rows.map((r, i) => {
        const k = prog(t, at + i * 1.0, at + 0.5 + i * 1.0, ARRIVE);
        return (
          <div key={r.who} style={{position: 'absolute', left: 72, top: 710 + i * gap, width: W - 144, height: gap - 24, ...card, borderColor: r.hot ? AMBER : C.dim, padding: '22px 30px', ...rise(k)}}>
            <div style={{...kick, color: r.hot ? AMBER : C.ink, fontSize: 22}}>{r.who}</div>
            <div style={{...big(42, r.hot ? AMBER : C.ink), marginTop: 16, lineHeight: 1.15}}>{r.what}</div>
          </div>
        );
      })}
      <Src text={src} y={710 + rows.length * gap} k={prog(t, at + rows.length, at + rows.length + 0.4)} />
    </>
  );
};

// ---------- T02: who is charged (C1, C3) ----------
export const Accused: React.FC<{id: string}> = ({id}) => (
  <Rows
    id={id}
    kicker="MAHKAMAH SESYEN KUALA LUMPUR, 22 OKT"
    rows={[
      {who: 'BEKAS KETUA PEGAWAI EKSEKUTIF, 70', what: 'Johan Abdullah'},
      {who: 'BEKAS KETUA PEGAWAI KEWANGAN, 63', what: 'Rozaida Omar'},
      {who: 'HIBAH RM3.3 BILION', what: 'Dibayar kepada penyimpan, bukan kepada tertuduh', hot: true},
    ]}
    gap={190}
    src="BERNAMA, SINAR HARIAN, BUSINESS TODAY, 22 OKT 2026"
  />
);

// ---------- T04: profit becomes hibah (H1) ----------
export const Flow: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const steps = ['TH labur duit simpanan', 'Pelaburan buat untung', 'Untung dibahagi: hibah'];
  return (
    <>
      {steps.map((s, i) => {
        const k = prog(t, 0.5 + i * 0.8, 1.0 + i * 0.8, ARRIVE);
        return (
          <React.Fragment key={s}>
            <div style={{position: 'absolute', left: 72, top: 680 + i * 170, width: W - 144, height: 120, ...card, borderColor: i === 2 ? AMBER : C.dim, display: 'flex', alignItems: 'center', padding: '0 30px', ...rise(k)}}>
              <div style={{...big(44, i === 2 ? AMBER : C.ink)}}>{s}</div>
            </div>
            {i < 2 ? <div style={{position: 'absolute', left: 140, top: 804 + i * 170, width: 4, height: 46 * prog(t, 1.0 + i * 0.8, 1.3 + i * 0.8), background: C.mid}} /> : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1200, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(prog(t, 3.0, 3.4, ARRIVE))}}>
        <div style={big(64, AMBER)}>9.7 juta</div>
        <div style={kick}>PENYIMPAN TH HARI INI</div>
      </div>
    </>
  );
};

// ---------- T05: the two conditions in s.22 (H2) ----------
export const Rule: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = ['Aset tidak kurang daripada liabiliti', 'Ada untung untuk dibahagi'];
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 680, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>AKTA TABUNG HAJI 1995, SEKSYEN 22</div>
      {rows.map((r, i) => {
        const k = prog(t, 0.8 + i * 0.8, 1.3 + i * 0.8, ARRIVE);
        return (
          <div key={r} style={{position: 'absolute', left: 72, top: 740 + i * 170, width: W - 144, height: 140, ...card, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', ...rise(k)}}>
            <div style={{...big(44, AMBER), width: 50}}>{i + 1}</div>
            <div style={{...big(42), lineHeight: 1.15}}>{r}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1110, ...big(40, AMBER), ...rise(prog(t, 2.8, 3.2, ARRIVE))}}>Dua-dua mesti dipenuhi.</div>
      <Src text="KENYATAAN MENTERI, DEWAN RAKYAT, 10 DIS 2018" y={1190} k={prog(t, 3.2, 3.6)} />
    </>
  );
};

// ---------- T06: hibah rates by year (H4) ----------
const RATES: [string, number][] = [['2014', 8.25], ['2015', 8], ['2016', 5.75], ['2017', 6.25], ['2018', 1.25], ['2019', 3.05], ['2025', 3.5]];
export const Rates: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const base = 1180;
  const px = 52;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, ...kick, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>KADAR HIBAH TH MENGIKUT TAHUN</div>
      <div style={{position: 'absolute', left: 72, right: 72, top: base, height: 3, background: C.dim}} />
      {RATES.map(([y, r], i) => {
        const g = prog(t, 0.5 + i * 0.18, 1.3 + i * 0.18, CAMERA);
        const hot = y === '2017';
        const x = 90 + i * 132;
        const h = r * px * g;
        return (
          <React.Fragment key={y}>
            <div style={{position: 'absolute', left: x, top: base - h, width: 96, height: h, background: hot ? AMBER : '#5A5A56'}} />
            <div style={{position: 'absolute', left: x - 10, width: 116, textAlign: 'center', top: base - h - 50, ...big(30, hot ? AMBER : C.ink), opacity: g > 0.95 ? 1 : 0}}>{r}%</div>
            <div style={{position: 'absolute', left: x - 10, width: 116, textAlign: 'center', top: base + 14, ...kick, fontSize: 22, color: hot ? AMBER : GREY}}>{y}</div>
          </React.Fragment>
        );
      })}
      <Src text="TH, NST, THE EDGE, THE VIBES. 2020 HINGGA 2024 TIDAK DITUNJUK" y={1240} k={prog(t, 2.2, 2.6)} />
    </>
  );
};

// ---------- T09: PwC's unrecorded value losses on the three buildings (P1) ----------
const PWC: [string, number][] = [['TH Platinum Park', 55], ['TH Perdana', 12], ['TH Selborne', 8]];
export const Pwc: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, ...kick, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>SEMAKAN PWC ATAS AKAUN 2017, DIS 2018</div>
      {PWC.map(([n, v], i) => {
        const k = prog(t, 0.6 + i * 0.7, 1.1 + i * 0.7, ARRIVE);
        const g = prog(t, 1.0 + i * 0.7, 1.8 + i * 0.7, CAMERA);
        return (
          <div key={n} style={{position: 'absolute', left: 72, top: 720 + i * 160, width: W - 144, height: 136, ...card, padding: '18px 30px', ...rise(k)}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <div style={big(40)}>{n}</div>
              <div style={big(40, AMBER)}>rugi RM{v} juta</div>
            </div>
            <div style={{marginTop: 18, height: 18, width: v * 13 * g, background: AMBER}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1210, ...big(36), ...rise(prog(t, 3.2, 3.6, ARRIVE))}}>Rugi nilai ini tidak dicatat dalam akaun 2017.</div>
      <Src text="THE EDGE, DIS 2018. NILAI KERTAS KERJA 9 FEB TIDAK DIDEDAH" y={1270} k={prog(t, 3.6, 4.0)} />
    </>
  );
};

// ---------- T10 to T12: why a higher building value raises profit (P2). A worked example, not TH's numbers ----------
const Building: React.FC<{x: number; y: number; h: number; k: number}> = ({x, y, h, k}) => (
  <svg width={200} height={h + 10} style={{position: 'absolute', left: x, top: y - h, opacity: k}} viewBox={`0 0 200 ${h + 10}`}>
    <rect x={20} y={6} width={160} height={h} fill="#1E1E1B" stroke={C.ink} strokeWidth={4} />
    {Array.from({length: Math.floor((h - 20) / 36)}).map((_, i) => (
      <line key={i} x1={40} x2={160} y1={30 + i * 36} y2={30 + i * 36} stroke="#3A3A37" strokeWidth={6} />
    ))}
  </svg>
);
export const Reval: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  // one example across three lines: T10 shows the building, T11 raises its value, T12 shows profit and hibah
  const stage = id === 'T10' ? 0 : id === 'T11' ? 1 : 2;
  const up = stage === 0 ? 0 : stage === 1 ? prog(t, 1.2, 2.4, CAMERA) : 1;
  const tag = (label: string, val: string, hot: boolean, k: number, y: number) => (
    <div style={{position: 'absolute', left: 330, top: y, ...card, borderColor: hot ? AMBER : C.dim, padding: '10px 18px', ...rise(k)}}>
      <div style={{...kick, fontSize: 20}}>{label}</div>
      <div style={big(48, hot ? AMBER : C.ink)}>{val}</div>
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, ...kick, color: AMBER}}>CONTOH MUDAH, BUKAN ANGKA TH</div>
      <Building x={90} y={1150} h={300 + up * 120} k={1} />
      {tag('NILAI DALAM AKAUN', 'RM100 juta', false, stage === 0 ? prog(t, 0.4, 0.8, ARRIVE) : 1 - up, 760)}
      {stage >= 1 ? tag('NILAI DINAIKKAN', 'RM150 juta', true, up, 760) : null}
      {stage >= 1 ? (
        <div style={{position: 'absolute', left: 330, top: 900, ...rise(prog(t, stage === 1 ? 2.6 : 0, stage === 1 ? 3.0 : 0.01, ARRIVE))}}>
          <div style={big(56, AMBER)}>+RM50 juta untung</div>
          <div style={{...kick, marginTop: 8}}>TIADA WANG TUNAI MASUK</div>
        </div>
      ) : null}
      {stage === 2 ? (
        <div style={{position: 'absolute', left: 72, top: 1180, width: W - 144, ...card, borderColor: AMBER, padding: '16px 26px', ...rise(prog(t, 0.4, 0.8, ARRIVE))}}>
          <div style={big(40)}>Untung naik, hibah boleh diisytihar lebih tinggi</div>
        </div>
      ) : null}
      {stage === 1 ? <Src text="MFRS 140: PERUBAHAN NILAI SAKSAMA MASUK UNTUNG ATAU RUGI" y={1200} k={prog(t, 3.2, 3.6)} /> : null}
    </>
  );
};

// ---------- T13, T20: assets vs liabilities, 2017 then 2025 (R1, T1) ----------
const Balance: React.FC<{id: string; year: string; a: number; l: number; src: string; verdict: string; hot: 'a' | 'l'}> = ({id, year, a, l, src, verdict, hot}) => {
  const t = useT(id);
  const px = 6;
  const g = prog(t, 0.6, 1.8, CAMERA);
  const bar = (label: string, v: number, y: number, isHot: boolean) => (
    <div style={{position: 'absolute', left: 72, top: y}}>
      <div style={{...kick, fontSize: 22, color: C.ink}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}>
        <div style={{height: 70, width: v * px * g, background: isHot ? AMBER : '#5A5A56'}} />
        <div style={{...big(44, isHot ? AMBER : C.ink), opacity: g > 0.9 ? 1 : 0}}>RM{v} bilion</div>
      </div>
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, ...kick, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>TABUNG HAJI, 31 DIS {year}</div>
      {bar('ASET', a, 720, hot === 'a')}
      {bar('LIABILITI', l, 880, hot === 'l')}
      <div style={{position: 'absolute', left: 72, top: 1060, ...big(46, AMBER), ...rise(prog(t, 2.2, 2.6, ARRIVE))}}>{verdict}</div>
      <Src text={src} y={1140} k={prog(t, 2.6, 3.0)} />
    </>
  );
};
export const Balance17: React.FC<{id: string}> = ({id}) => <Balance id={id} year="2017" a={70.3} l={74.4} hot="l" verdict="Kurang RM4.1 bilion" src="AKAUN 2017 DISEMAK PWC, DIBENTANG 10 DIS 2018" />;
export const Balance25: React.FC<{id: string}> = ({id}) => <Balance id={id} year="2025" a={98.6} l={95.6} hot="a" verdict="Aset melebihi liabiliti" src="KEMENTERIAN KEWANGAN, 11 OGOS 2026" />;

// ---------- T14: the minister in 2018 (R1) ----------
export const Minister: React.FC<{id: string}> = ({id}) => (
  <Rows id={id} kicker="DEWAN RAKYAT, 10 DIS 2018" rows={[{who: 'MENTERI HAL EHWAL AGAMA KETIKA ITU, MUJAHID YUSOF RAWA', what: 'Hibah sejak 2014 diisytihar tidak mengikut Akta Tabung Haji.', hot: true}]} gap={300} src="MALAYSIAKINI DAN THE EDGE, 10 DIS 2018" />
);

// ---------- T15: the rescue (R2, R3) ----------
export const Rescue: React.FC<{id: string}> = ({id}) => (
  <Rows
    id={id}
    kicker="PENYELAMATAN TH"
    rows={[
      {who: 'DIS 2018', what: 'Aset bermasalah dipindah ke Urusharta Jamaah, syarikat milik kerajaan'},
      {who: '1 JAN 2019', what: 'TH di bawah pengawasan Bank Negara'},
      {who: 'MENTERI KEWANGAN II, OGOS 2026', what: 'Kerajaan tanggung RM10.2 bilion', hot: true},
    ]}
    gap={180}
    at={0.5}
    src="NST 2019, KEMENTERIAN KEWANGAN 11 OGOS 2026"
  />
);

// ---------- T16, T17: reported profit flips to the RCI loss (R4) ----------
export const Flip: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const second = id === 'T17';
  const zero = 980;
  const px = 70;
  const grow = second ? 1 : prog(t, 0.6, 1.6, ARRIVE);
  const drop = second ? prog(t, 0.0, 1.0, CAMERA) : 0;
  const v = 3.4 * grow * (1 - drop) - 1.4 * drop;
  const h = Math.abs(v) * px;
  const loss = v < 0;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 660, ...kick, color: C.ink}}>TABUNG HAJI, TAHUN KEWANGAN 2017</div>
      <div style={{position: 'absolute', left: 72, right: 72, top: zero, height: 4, background: C.ink}} />
      <div style={{position: 'absolute', left: 120, width: 240, top: loss ? zero + 4 : zero - h, height: h, background: loss ? AMBER : C.ink}} />
      <div style={{position: 'absolute', left: 420, top: 740, opacity: second ? 1 - prog(t, 0, 0.3) : prog(t, 1.4, 1.8)}}>
        <div style={kick}>DILAPOR DALAM AKAUN</div>
        <div style={big(64)}>Untung RM3.4 bilion</div>
      </div>
      {second ? (
        <div style={{position: 'absolute', left: 420, top: 1020, ...rise(prog(t, 1.0, 1.4, ARRIVE))}}>
          <div style={{...kick, color: AMBER}}>LAPORAN RCI, 29 JUL 2026</div>
          <div style={big(64, AMBER)}>Rugi RM1.4 bilion</div>
        </div>
      ) : null}
      {second ? <Stamp text="HIBAH TETAP DIBAYAR" k={prog(t, 2.2, 2.7, STAMP)} size={40} rot={-6} style={{left: 640, top: 800}} /> : null}
    </>
  );
};

// ---------- T18: RCI finding (R4) ----------
export const Rci: React.FC<{id: string}> = ({id}) => (
  <Rows
    id={id}
    kicker="SURUHANJAYA SIASATAN DIRAJA (RCI), 29 JUL 2026"
    rows={[{who: 'DAPATAN RCI, PENGERUSI: BEKAS KETUA HAKIM NEGARA', what: 'Hibah 2014 hingga 2017 melebihi kemampuan kewangan TH', hot: true}]}
    gap={260}
    src="THE STAR DAN BERNAMA, 29 JUL 2026"
  />
);

// ---------- T19: the other charge so far (R5, C1) ----------
export const Cases: React.FC<{id: string}> = ({id}) => (
  <Rows
    id={id}
    kicker="KES MAHKAMAH SELEPAS LAPORAN RCI"
    rows={[
      {who: '14 SEP 2026, BEKAS MENTERI', what: 'Jamil Khir Baharom didakwa, aset TH RM860.3 juta di Arab Saudi'},
      {who: '22 OKT 2026, BEKAS CEO DAN CFO', what: 'Johan Abdullah dan Rozaida Omar didakwa, hibah 2017', hot: true},
    ]}
    gap={230}
    src="THE STAR 15 SEP, BERNAMA 22 OKT. SEMUA MENGAKU TIDAK BERSALAH"
  />
);

// ---------- T21: deposits guaranteed (T1) ----------
export const Guarantee: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 700, width: W - 144, height: 170, ...card, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', ...rise(prog(t, 0.4, 0.9, ARRIVE))}}>
        <Mark ok k={prog(t, 0.8, 1.1, STAMP)} />
        <div style={{...big(42), lineHeight: 1.15}}>Simpanan dijamin kerajaan, Seksyen 24 Akta TH</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 920, ...rise(prog(t, 1.6, 2.0, ARRIVE))}}>
        <div style={kick}>KEMENTERIAN KEWANGAN, 11 OGOS 2026</div>
        <div style={{...big(52, AMBER), marginTop: 10}}>“Simpanan haji rakyat selamat.”</div>
      </div>
      <Src text="TERJEMAHAN PAKSI. BERNAMA, NST" y={1100} k={prog(t, 2.2, 2.6)} />
    </>
  );
};

// ---------- T22: the charge (C2) ----------
export const Charge: React.FC<{id: string}> = ({id}) => (
  <Rows
    id={id}
    kicker="PERTUDUHAN, SEKSYEN 417 KANUN KESEKSAAN"
    rows={[
      {who: 'HUKUMAN MAKSIMUM', what: 'Penjara 5 tahun, denda, atau kedua-duanya'},
      {who: 'JAMINAN', what: 'RM60,000 seorang. Sebutan semula 8 Dis'},
    ]}
    gap={210}
    src="BERNAMA, 22 OKT 2026"
  />
);

// ---------- T23: premise above the closing question ----------
export const Premise: React.FC<{id: string; text: string}> = ({id, text}) => {
  const t = useT(id);
  return <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>{text}</div>;
};
