import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, GREY, Mark, Src, big, card, kick, rise, useT} from '../waze/VizA';
import {TrainGlyph} from './VizTren';

// 2D graphics for FOKUS Tren, chapters 2 to 5 (research/fokus_tren_facts.md ids in comments).

// ---------- T10: load factor above capacity (T-ids: load) ----------
// One dot per 1% of capacity: 100 inside the carriage, the extra 9 pressed at the door.
export const Load: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const pct = 109 * prog(t, 0.4, 3.0, CAMERA);
  const CX = 72;
  const CY = 700;
  const CWID = W - 230;
  return (
    <>
      <div style={{position: 'absolute', left: CX, top: CY, width: CWID, height: 330, border: `4px solid ${C.ink}`, borderRadius: 40, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: CX + CWID - 120, top: CY + 60, width: 70, height: 270, borderLeft: `4px solid ${AMBER}`, borderRight: `4px solid ${AMBER}`}} />
      {Array.from({length: 109}, (_, i) => {
        const on = pct >= i + 1;
        const extra = i >= 100;
        const x = extra ? CX + CWID - 112 + ((i - 100) % 3) * 20 : CX + 40 + (i % 20) * 37;
        const y = extra ? CY + 90 + Math.floor((i - 100) / 3) * 70 : CY + 40 + Math.floor(i / 20) * 54;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 22, height: 22, borderRadius: 11, background: extra ? AMBER : C.ink, opacity: on ? 1 : 0, transform: `scale(${on ? 1 : 0.4})`}} />;
      })}
      <div style={{position: 'absolute', left: 72, top: 1080, display: 'flex', alignItems: 'baseline', gap: 10}}>
        <RollingNumber value={pct} digits={3} size={130} />
        <span style={big(80, AMBER)}>%</span>
        <span style={{...kick, fontSize: 24, color: C.ink, marginLeft: 20, width: 380, lineHeight: 1.45}}>FAKTOR MUATAN, LALUAN KELANA JAYA, APRIL 2026</span>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1250, width: W - 144, ...kick, fontSize: 22, color: AMBER, lineHeight: 1.45, opacity: prog(t, 3.0, 3.4)}}>LEBIH 100%: MELEBIHI MUATAN REKA BENTUK (PENJELASAN PAKSI; RAPID RAIL TIDAK HURAIKAN ISTILAH)</div>
      <Src text="RAPID RAIL, 20 MEI 2026. SETIAP TITIK 1%, ILUSTRASI" y={1350} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

// ---------- T11: overhaul costs almost as much as new, so 26 new trains (T-ids: overhaul, order) ----------
export const Cost: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const bars = [
    {label: 'BELI TREN BAHARU', v: 1, hot: false},
    {label: 'BAIK PULIH TREN 15 TAHUN', v: 0.9, hot: true},
  ];
  return (
    <>
      {bars.map((b, i) => {
        const k = prog(t, 0.4 + i * 0.6, 1.4 + i * 0.6, ARRIVE);
        return (
          <div key={b.label} style={{position: 'absolute', left: 72, top: 680 + i * 170}}>
            <div style={{...kick, fontSize: 23, color: b.hot ? AMBER : C.ink}}>{b.label}</div>
            <div style={{marginTop: 14, width: (W - 144) * b.v * k, height: 64, background: b.hot ? AMBER : C.ink}} />
            {b.hot ? <div style={{position: 'absolute', left: (W - 144) * 0.9 - 270, top: 52, width: 250, textAlign: 'right', ...big(44, C.bg), opacity: prog(t, 1.9, 2.2)}}>~90%</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1050, width: W - 224, height: 180, ...card, borderColor: AMBER, display: 'flex', alignItems: 'center', gap: 30, padding: '0 30px', ...rise(prog(t, 2.8, 3.3, ARRIVE))}}>
        <TrainGlyph w={190} color={AMBER} fill="rgba(255,176,0,0.18)" />
        <div>
          <div style={big(46)}>26 tren baharu</div>
          <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 8}}>LEBIH RM1 BILION, CRRC (CHINA)</div>
        </div>
      </div>
      <Src text="PRASARANA, BERNAMA 13 OKT" y={1270} k={prog(t, 3.2, 3.6)} />
    </>
  );
};

// ---------- T12 to T14: the arrival date, as each official said it (T-ids: loke, rapid, delivery) ----------
// One board, three states. A newer date slides in from the right and pushes the older one left, struck.
type Said = {date: string; who: string; what: string};
const SAID: Record<string, Said[]> = {
  T12: [{date: 'SEP 2028', who: 'MENTERI PENGANGKUTAN, 7 JAN 2026', what: 'TREN PERTAMA'}],
  T13: [
    {date: 'SEP 2028', who: 'MENTERI PENGANGKUTAN, 7 JAN 2026', what: 'TREN PERTAMA'},
    {date: '2031', who: 'RAPID RAIL, 20 MEI 2026', what: 'MULA BEROPERASI'},
  ],
  T14: [
    {date: 'MAC 2029', who: 'PRASARANA, DILAPOR 13 OKT 2026', what: 'TREN PERTAMA'},
    {date: '2031', who: 'RAPID RAIL, 20 MEI 2026', what: 'MULA BEROPERASI'},
  ],
};
export const Dates: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = SAID[id] ?? [];
  const swap = id === 'T14' ? prog(t, 0.6, 1.4, CAMERA) : 1; // 2028 card leaves left, MAC 2029 arrives from the right
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, fontSize: 24, color: C.ink}}>26 TREN BAHARU, LALUAN KELANA JAYA</div>
      {rows.map((r, i) => {
        const fresh = id === 'T13' && i === 1;
        const k = fresh ? prog(t, 0.6, 1.1, ARRIVE) : 1;
        const moving = id === 'T14' && i === 0;
        const y = 720 + i * 270;
        return (
          <React.Fragment key={r.date + r.who}>
            {moving ? (
              <div style={{position: 'absolute', left: 72 - 900 * prog(t, 0.6, 1.4, LEAVE), top: y, width: W - 224, height: 240, ...card, opacity: 1 - swap}}>
                <Row r={SAID.T12[0]} struck />
              </div>
            ) : null}
            <div style={{position: 'absolute', left: 72 + (moving ? 900 * (1 - swap) : 0), top: y, width: W - 224, height: 240, ...card, borderColor: moving ? AMBER : C.dim, ...rise(k)}}>
              <Row r={r} hot={moving} />
            </div>
          </React.Fragment>
        );
      })}
      <Src text={id === 'T14' ? 'BERNAMA 13 OKT. 7 JAN: THESUN. 20 MEI: BERNAMA' : '7 JAN: THESUN. 20 MEI: BERNAMA, MALAY MAIL'} y={1270} k={prog(t, 1.6, 2.0)} />
    </>
  );
};
const Row: React.FC<{r: Said; hot?: boolean; struck?: boolean}> = ({r, hot, struck}) => (
  <>
    <div style={{position: 'absolute', left: 34, top: 28, ...kick, fontSize: 21, color: hot ? AMBER : GREY}}>{r.who}</div>
    <div style={{position: 'absolute', left: 34, top: 74, ...big(110, hot ? AMBER : struck ? C.mid : C.ink), letterSpacing: -4}}>{r.date}</div>
    {struck ? <div style={{position: 'absolute', left: 26, top: 135, width: 300, height: 8, background: C.mid}} /> : null}
    <div style={{position: 'absolute', right: 34, top: 120, ...kick, fontSize: 24, color: C.ink}}>{r.what}</div>
  </>
);

// ---------- T15: PAKSI's arithmetic, 2 a month from March 2029 (T-ids: delivery) ----------
const MONTHS = ['MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS', 'JAN', 'FEB', 'MAC'];
export const Deliveries: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const CW = 150;
  const shown = Math.floor(13 * prog(t, 0.5, 3.8));
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, fontSize: 24, color: C.ink}}>KIRAAN PAKSI: 2 TREN SEBULAN, BERMULA MAC 2029</div>
      {MONTHS.map((m, i) => {
        const on = i < shown;
        const yr = i < 10 ? '2029' : '2030';
        return (
          <div key={i} style={{position: 'absolute', left: 72 + (i % 5) * (CW + 12), top: 710 + Math.floor(i / 5) * 150, width: CW, height: 134, ...card, borderColor: on ? AMBER : C.line, opacity: on ? 1 : 0.35}}>
            <div style={{position: 'absolute', left: 12, top: 10, fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: on ? AMBER : GREY}}>{m} {yr}</div>
            {on ? [0, 1].map((j) => <TrainGlyph key={j} w={62} color={C.ink} style={{position: 'absolute', left: 10 + j * 70, top: 80}} />) : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1200, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 0.6, 1.0, ARRIVE))}}>
        <RollingNumber value={Math.min(26, shown * 2)} digits={2} size={90} />
        <span style={{...kick, fontSize: 24, color: C.ink}}>DARIPADA 26 TREN</span>
      </div>
      <Src text="ANGGARAN PAKSI, IKUT JADUAL PRASARANA. BUKAN TARIKH RASMI" y={1300} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

// ---------- T16: what Prasarana is doing meanwhile (T-ids: interim) ----------
export const Interim: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = ['Penyelenggaraan 24 jam di depoh', 'Lebih polis bantuan dan Prasarana Troopers di platform', 'Bajet 2027: lebih RM3.4 bilion baik pulih rel Prasarana'];
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 680, ...kick, fontSize: 23, color: C.ink, opacity: prog(t, 0.2, 0.6)}}>LANGKAH SEMENTARA PRASARANA</div>
      {rows.map((r, i) => (
        <div key={r} style={{position: 'absolute', left: 72, top: 740 + i * 170, width: W - 224, height: 150, ...card, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', ...rise(prog(t, 0.6 + i * 0.9, 1.1 + i * 0.9, ARRIVE))}}>
          <Mark ok k={prog(t, 0.9 + i * 0.9, 1.2 + i * 0.9, STAMP)} />
          <div style={{...big(40), lineHeight: 1.15}}>{r}</div>
        </div>
      ))}
      <Src text="PRASARANA, BERNAMA 13 OKT. BAJET 2027: BERNAMA 9 OKT" y={1270} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

// ---------- closing premise (question line) ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      Tren baharu pertama tiba Mac 2029. Hari ini: 290,000 penumpang sehari.
    </div>
  );
};

// ---------- cover: crowded platform photo, headline with tension ----------
export const TrenCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Img src={staticFile('tren/cover.jpg')} style={{position: 'absolute', left: 0, top: 240, width: W, height: 760, objectFit: 'cover', filter: 'grayscale(0.6) brightness(0.75)'}} />
    <div style={{position: 'absolute', left: 0, top: 640, width: W, height: 360, background: `linear-gradient(transparent, ${C.bg})`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1010, width: W - 144}}>
      <div style={{display: 'inline-block', background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>LRT KELANA JAYA, 30 OKT 2026</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -4, color: C.ink, marginTop: 20}}>Tren penuh hari-hari</div>
      <div style={{marginTop: 18}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -3, color: C.bg, background: BRAND.accent, padding: '0 16px 6px', marginLeft: -16}}>BILA LEGA?</span>
      </div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
