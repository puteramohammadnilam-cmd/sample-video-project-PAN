import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {Stamp} from '../radar/fxBold';
import {AMBER, Mark, Src, WazeMark, big, card, kick, rise, useT} from './VizA';

// 2D graphics for FOKUS Waze, chapters 4 to 6 (research/fokus_waze_facts.md ids in comments).

const GMaps: React.FC<{h: number}> = ({h}) => <Img src={staticFile('shared/assets/googlemaps_icon_2020.svg')} style={{height: h, width: (h * 512) / 734}} />;

// ---------- W14: the Raub MP's question (A11) ----------
export const Mp: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kG = prog(t, 0.4, 0.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, width: W - 144, height: 380, ...card, ...rise(kG)}}>
        <div style={{position: 'absolute', left: 34, top: 24, ...kick, color: C.ink, fontSize: 24}}>MILIK GOOGLE</div>
        <div style={{position: 'absolute', left: 60, top: 120, display: 'flex', alignItems: 'center', gap: 60}}>
          <WazeMark h={92} />
          <GMaps h={150} />
          <div style={{...big(40), lineHeight: 1.1}}>Google<br />Maps</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144, ...rise(prog(t, 1.6, 2.1, ARRIVE))}}>
        <div style={kick}>AHLI PARLIMEN RAUB, DEWAN RAKYAT, 21 OKT</div>
        <div style={{...big(48, AMBER), marginTop: 14, lineHeight: 1.15}}>“Apa beza risiko keselamatan data Waze dan Google Maps?”</div>
      </div>
      <Src text="FMT, 21 OKT. TERJEMAHAN PAKSI" y={1330} k={prog(t, 2.4, 2.8)} />
    </>
  );
};

// ---------- W15: NACSA's answer, side by side (A12, B1, B4) ----------
type Row = {label: string; waze: string; gm: string; hot?: boolean};
const ROWS: Row[] = [
  {label: 'PEMEGANG DATA', waze: 'Waze Mobile Ltd, Israel', gm: 'Google LLC, Amerika'},
  {label: 'UNDANG-UNDANG', waze: 'Israel, mahkamah Tel Aviv', gm: 'California, Amerika'},
  {label: 'PENJAWAT AWAM, TUGAS RASMI', waze: 'DILARANG', gm: 'BOLEH', hot: true},
];
export const Board: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const colX = [72, 330, 700];
  const head = prog(t, 0.3, 0.7, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: colX[1], top: 650, ...rise(head)}}>
        <WazeMark h={52} />
      </div>
      <div style={{position: 'absolute', left: colX[2], top: 636, display: 'flex', alignItems: 'center', gap: 14, ...rise(head)}}>
        <GMaps h={70} />
        <div style={big(34)}>Google Maps</div>
      </div>
      {ROWS.map((r, i) => {
        const k = prog(t, 0.8 + i * 1.2, 1.3 + i * 1.2, ARRIVE);
        const y = 740 + i * 200;
        return (
          <div key={r.label} style={{position: 'absolute', inset: 0, ...rise(k)}}>
            <div style={{position: 'absolute', left: 72, right: 72, top: y, borderTop: `2px solid ${C.dim}`}} />
            <div style={{position: 'absolute', left: colX[0], top: y + 26, width: 230, ...kick, fontSize: 21, color: C.ink, lineHeight: 1.35}}>{r.label}</div>
            <div style={{position: 'absolute', left: colX[1], top: y + 22, width: 340, ...big(r.hot ? 46 : 36, r.hot ? AMBER : C.ink), lineHeight: 1.15}}>{r.waze}</div>
            <div style={{position: 'absolute', left: colX[2], top: y + 22, width: 310, ...big(r.hot ? 46 : 36), lineHeight: 1.15}}>{r.gm}</div>
          </div>
        );
      })}
      <Src text="SOALAN LAZIM NACSA, 21 OKT. TERMA WAZE DAN GOOGLE" y={1350} k={prog(t, 3.6, 4.0)} />
    </>
  );
};

// ---------- W16, W22: the Digital Minister in the Dewan (A13) ----------
const MinisterCard: React.FC<{id: string; rows: {ok: boolean; text: string}[]; band?: string}> = ({id, rows, band}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>MENTERI DIGITAL GOBIND SINGH DEO, DEWAN RAKYAT, 22 OKT</div>
      {rows.map((r, i) => {
        const k = prog(t, 0.7 + i * 0.9, 1.2 + i * 0.9, ARRIVE);
        return (
          <div key={r.text} style={{position: 'absolute', left: 72, top: 760 + i * 190, width: W - 144, height: 160, ...card, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', ...rise(k)}}>
            <Mark ok={r.ok} k={prog(t, 1.0 + i * 0.9, 1.3 + i * 0.9, STAMP)} />
            <div style={{...big(40), lineHeight: 1.15}}>{r.text}</div>
          </div>
        );
      })}
      {band ? <div style={{position: 'absolute', left: 72, top: 760 + rows.length * 190 + 10, ...big(44, AMBER), ...rise(prog(t, 2.8, 3.2, ARRIVE))}}>{band}</div> : null}
      <Src text="THE STAR DAN MALAYSIAKINI, 21 HINGGA 22 OKT" y={1330} k={prog(t, 2.0, 2.4)} />
    </>
  );
};
export const Gobind: React.FC<{id: string}> = ({id}) => (
  <MinisterCard id={id} rows={[{ok: true, text: 'Google Maps dan app lain masih boleh diguna'}, {ok: true, text: 'Rakyat tidak diwajibkan guna TuJu'}]} />
);
export const Upgrade: React.FC<{id: string}> = ({id}) => (
  <MinisterCard id={id} rows={[{ok: true, text: 'TuJu diluaskan ke jalan menuju lebuh raya utama'}]} band="Tarikh: belum diumum" />
);

// ---------- W17: what TuJu is (C1, C2) ----------
export const Tuju: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  return (
    <div style={{position: 'absolute', left: 72, top: 690, width: W - 144, height: 520, ...card, borderColor: AMBER, padding: '40px 40px', ...rise(k)}}>
      <div style={{...big(120, AMBER), letterSpacing: -4}}>TuJu</div>
      <div style={{...kick, color: C.ink, marginTop: 24, fontSize: 24, lineHeight: 1.5}}>LEMBAGA LEBUHRAYA MALAYSIA (LLM)<br />DENGAN PROSIGNAL CONSORTIUM SDN BHD</div>
      <div style={{display: 'flex', gap: 18, marginTop: 40}}>
        {['DILANCAR 26 NOV 2025', 'APP NAVIGASI LEBUH RAYA'].map((c, i) => (
          <div key={c} style={{...card, padding: '10px 16px', ...kick, color: C.ink, fontSize: 21, ...rise(prog(t, 1.2 + i * 0.4, 1.6 + i * 0.4, ARRIVE))}}>{c}</div>
        ))}
      </div>
    </div>
  );
};

// ---------- W18, W19: downloads and the outage (C3, C4) ----------
export const Down: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const second = id === 'W19';
  const slam = second ? 1 : prog(t, 0.1, 0.6, STAMP);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, opacity: second ? 1 : prog(t, 0, 0.2)}}>
        <div style={kick}>MUAT TURUN TUJU, KATA LLM, 22 OKT</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 10}}>
          <div style={{...big(56, C.ink)}}>Lebih</div>
          <div style={{...big(150, AMBER), letterSpacing: -5, transform: `scale(${1.4 - 0.4 * slam})`, transformOrigin: '0 70%', opacity: slam > 0 ? 1 : 0}}>700,000</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144, height: 170, ...card, borderColor: AMBER, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', ...rise(second ? 1 : prog(t, 1.8, 2.3, ARRIVE))}}>
        <svg width={64} height={64} viewBox="0 0 64 64" fill="none" stroke={AMBER} strokeWidth={5}>
          <path d="M32 6 L60 56 H4 Z" strokeLinejoin="round" />
          <path d="M32 24 V40" strokeLinecap="round" />
          <circle cx={32} cy={48} r={2.5} fill={AMBER} />
        </svg>
        <div>
          <div style={big(46, AMBER)}>Navigasi terganggu</div>
          <div style={{...kick, marginTop: 8}}>CCTV DAN FUNGSI LAIN MASIH BERFUNGSI</div>
        </div>
      </div>
      {second ? (
        <div style={{position: 'absolute', left: 72, top: 1210, width: W - 144, ...rise(prog(t, 0.4, 0.9, ARRIVE))}}>
          <div style={kick}>KENYATAAN LLM DAN PROSIGNAL, 22 OKT</div>
          <div style={{...big(44), marginTop: 12, lineHeight: 1.15}}>Mohon maaf. Sedang dipulihkan dan kapasiti ditambah.</div>
        </div>
      ) : null}
      {second ? <Stamp text="TIADA TARIKH PULIH" k={prog(t, 1.8, 2.3, STAMP)} size={40} style={{left: W / 2, top: 1440}} /> : null}
      <Src text="KOSMO, SINAR HARIAN, FMT, BERNAMA, 22 OKT" y={second ? 1520 : 1200} k={prog(t, 2.2, 2.6)} />
    </>
  );
};

// ---------- W20: what TuJu has today (C2, C5, C6) ----------
export const TujuCheck: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = [
    {label: 'Navigasi lebuh raya', ans: 'ADA', ok: true},
    {label: 'CarPlay, Android Auto', ans: 'BELUM ADA', ok: false},
    {label: 'Rating Play Store', ans: '2.5 DARIPADA 5', ok: false},
  ];
  return (
    <>
      {rows.map((r, i) => {
        const k = prog(t, 0.6 + i * 0.6, 1.0 + i * 0.6, ARRIVE);
        return (
          <div key={r.label} style={{position: 'absolute', left: 72, top: 690 + i * 165, width: W - 144, height: 140, ...card, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', ...rise(k)}}>
            <Mark ok={r.ok} k={prog(t, 0.9 + i * 0.6, 1.2 + i * 0.6, STAMP)} />
            <div style={{...big(42), flex: 1}}>{r.label}</div>
            <div style={{...kick, fontSize: 24, color: r.ok ? AMBER : C.mid}}>{r.ans}</div>
          </div>
        );
      })}
      <Src text="BERNAMA, PAULTAN.ORG, SOYACINCAU, 21 HINGGA 22 OKT" y={1200} k={prog(t, 2.2, 2.6)} />
    </>
  );
};

// ---------- W21: Lim Guan Eng (C8) ----------
export const Lim: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 670, width: 400, ...rise(k)}}>
        <div style={{position: 'relative', width: 400, height: 470, overflow: 'hidden'}}>
          <Img src={staticFile('shared/assets/limguaneng_2019.jpg')} style={{width: 400, height: 470, objectFit: 'cover', objectPosition: '50% 25%', filter: 'grayscale(1) contrast(1.15) brightness(0.92)'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 34, height: 34, borderLeft: `5px solid ${AMBER}`, borderTop: `5px solid ${AMBER}`}} />
        </div>
        <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 8}}>FOTO: KEDUTAAN AS KL, DOMAIN AWAM, 2019</div>
      </div>
      <div style={{position: 'absolute', left: 520, top: 690, width: W - 520 - 72}}>
        <div style={{display: 'inline-block', background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1.5, padding: '3px 10px', ...rise(k)}}>AHLI PARLIMEN BAGAN, DAP</div>
        <div style={{...big(44), marginTop: 12, ...rise(k)}}>Lim Guan Eng</div>
        <div style={{...kick, marginTop: 30, color: C.ink, lineHeight: 1.4, ...rise(prog(t, 1.0, 1.4, ARRIVE))}}>SOKONG GANTI WAZE. TENTANG TUJU:</div>
        <div style={{...big(52, AMBER), marginTop: 12, ...rise(prog(t, 1.6, 2.0, ARRIVE))}}>“Memalukan negara”</div>
        <div style={{...kick, marginTop: 30, color: C.ink, lineHeight: 1.4, ...rise(prog(t, 2.6, 3.0, ARRIVE))}}>TANYA BERAPA KOS TUJU. BELUM ADA JAWAPAN DILAPORKAN.</div>
      </div>
      <Src text="KENYATAAN MEDIA 22 OKT, VIA DAILY EXPRESS DAN FOCUS MALAYSIA" y={1290} k={prog(t, 2.0, 2.4)} />
    </>
  );
};

// ---------- W23: who must do what (A3, A8) ----------
export const Who: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const rows = [
    {who: 'PENJAWAT AWAM', what: 'Henti guna Waze untuk tugas rasmi', note: 'INGKAR: TINDAKAN TATATERTIB (MKN)', hot: true},
    {who: 'ORANG AWAM', what: 'Tiada larangan. Digesa buang', note: 'PILIHAN SENDIRI', hot: false},
  ];
  return (
    <>
      {rows.map((r, i) => {
        const k = prog(t, 0.6 + i * 1.6, 1.1 + i * 1.6, ARRIVE);
        return (
          <div key={r.who} style={{position: 'absolute', left: 72, top: 690 + i * 290, width: W - 144, height: 260, ...card, borderColor: r.hot ? AMBER : C.dim, padding: '26px 34px', ...rise(k)}}>
            <div style={{...kick, color: C.ink, fontSize: 24}}>{r.who}</div>
            <div style={{...big(50, r.hot ? AMBER : C.ink), marginTop: 22}}>{r.what}</div>
            <div style={{...kick, marginTop: 18}}>{r.note}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- W24, W25: delete the account first (B6) ----------
const STEPS = ['Menu', 'View profile', 'Account and login', 'Delete account'];
export const Delete: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const second = id === 'W25';
  const kPhone = second ? 1 : prog(t, 0.2, 0.7, ARRIVE);
  const px = 300;
  const pw = 480;
  return (
    <>
      <div style={{position: 'absolute', left: px, top: 660, width: pw, height: 560, borderRadius: 54, border: `6px solid ${C.ink}`, background: '#0E0E0D', boxSizing: 'border-box', padding: '70px 30px', ...rise(kPhone)}}>
        <div style={{...kick, fontSize: 18, color: C.mid}}>APP WAZE</div>
        {STEPS.map((s, i) => {
          const on = second ? 1 : prog(t, 1.0 + i * 0.7, 1.3 + i * 0.7, ARRIVE);
          const last = i === STEPS.length - 1;
          return (
            <div key={s} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 40, opacity: 0.25 + 0.75 * on}}>
              <div style={{width: 46, height: 46, borderRadius: '50%', background: on > 0.5 ? AMBER : C.dim, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{i + 1}</div>
              <div style={{...big(36, last && on > 0.5 ? AMBER : C.ink)}}>{s}</div>
            </div>
          );
        })}
      </div>
      {second ? (
        <div style={{position: 'absolute', left: 72, top: 1270, width: W - 144, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 0.5, 1.0, ARRIVE))}}>
          <div style={big(64, AMBER)}>~2 bulan</div>
          <div style={{...kick, color: C.ink}}>UNTUK DATA DIPADAM</div>
        </div>
      ) : null}
      <Src text="BANTUAN WAZE DAN DASAR PRIVASI WAZE" y={second ? 1370 : 1250} k={prog(t, 1.4, 1.8)} />
    </>
  );
};

// ---------- W26: other apps (A12, A13, C2; NACSA FAQ names TuJu and Pintaz) ----------
export const Options: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const opts = [
    {name: 'Google Maps', note: 'BOLEH, KATA MENTERI DIGITAL', icon: true},
    {name: 'HERE WeGo', note: 'APP ANTARABANGSA', icon: false},
    {name: 'Pintaz', note: 'APP TEMPATAN, DISEBUT NACSA', icon: false},
    {name: 'TuJu', note: 'UNTUK LEBUH RAYA', icon: false},
  ];
  return (
    <>
      {opts.map((o, i) => {
        const k = prog(t, 0.6 + i * 0.5, 1.0 + i * 0.5, ARRIVE);
        return (
          <div key={o.name} style={{position: 'absolute', left: 72, top: 690 + i * 150, width: W - 144, height: 126, ...card, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', ...rise(k)}}>
            {o.icon ? <GMaps h={70} /> : <div style={{width: 49}} />}
            <div style={{...big(44), flex: 1}}>{o.name}</div>
            <div style={{...kick, fontSize: 19, textAlign: 'right'}}>{o.note}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- W27: the premise above the closing question (C2, A13) ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 470, width: W - 144, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      PM gesa rakyat beralih ke app tempatan. TuJu dibina untuk lebuh raya.
    </div>
  );
};

// ---------- cover graphic: the Waze mark under a stamp ----------
export const CoverMark: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}>
    <WazeMark h={170} style={{opacity: 0.9}} />
  </div>
);
