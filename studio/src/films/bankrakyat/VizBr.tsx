import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {Question} from '../../components/silent/Question';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS Bank Rakyat (research/fokus_bankrakyat_facts.md). Quotes on screen are the sources' own words:
// Fahmi via RTM (BM, direct quote), the bank's statement as RTM reported it (no quote marks), BNM's own page (screenshot).
// The website is drawn as an ILUSTRASI and never shows the defacement itself.

const PAPER = '#EDEBE4';
const INK = '#151515';
const RED = '#C24A1C';
const X = 72;
const WW = W - 144;

const Mark: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <span style={{background: `linear-gradient(90deg, ${AMBER} ${k * 100}%, transparent ${k * 100}%)`, fontWeight: 800}}>{children}</span>
);
const Quote: React.FC<{y: number; k: number; who: string; children: React.ReactNode}> = ({y, k, who, children}) => (
  <div style={{position: 'absolute', left: X, top: y, width: WW, background: PAPER, padding: '20px 28px', boxSizing: 'border-box', ...rise(k)}}>
    <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: '#555'}}>{who}</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: INK, marginTop: 10}}>{children}</div>
  </div>
);

// ---------- B01-B02 (hero): two accounts, the minister's and the bank's ----------
/** first: the hook line (Fahmi's card); bankId: the line that adds the bank's card. Both cards stay up across the two lines. */
export const makeClaims = (first: string, bankId: string): React.FC<{id: string}> => () => {
  const t = useT(first);
  const tb = useT(bankId);
  return (
    <>
      <Quote y={1000} k={prog(t, 0.8, 1.3, ARRIVE)} who="FAHMI FADZIL, MENTERI KOMUNIKASI, DOHA, 7 NOV">
        “Bank Rakyat memaklumkan bahawa laman sesawangnya yang dikendalikan oleh pihak ketiga <Mark k={prog(t, 2.0, 2.6, CAMERA)}>telah digodam</Mark>.”
      </Quote>
      {tb >= 0 ? (
        <Quote y={1222} k={prog(tb, 0.3, 0.8, ARRIVE)} who="KENYATAAN BANK RAKYAT, 7 NOV, SEPERTI DILAPOR RTM">
          Gangguan hanya melibatkan laman web korporat, dan berpunca daripada <Mark k={prog(tb, 1.4, 2.0, CAMERA)}>masalah teknikal</Mark> pada sistem penyedia perkhidmatan pihak ketiga.
        </Quote>
      ) : null}
    </>
  );
};

// ---------- B03: what the minister says was hit, where users were sent, and what Lowyat.net saw ----------
const Label: React.FC<{text: string; color: string; k: number}> = ({text, color, k}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color, border: `2px solid ${color}`, padding: '3px 10px', opacity: k}}>{text}</span>
);
export const Layers: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const a = prog(t, 0.3, 0.7, ARRIVE);
  const arrow = prog(t, 2.2, 3.0, CAMERA);
  const b = prog(t, 2.8, 3.2, ARRIVE);
  const l = prog(t, 4.6, 5.0, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, width: WW, ...card, borderColor: RED, ...rise(a)}}>
        <div style={{display: 'flex', gap: 10, padding: '14px 18px', borderBottom: `2px solid ${C.dim}`, alignItems: 'center'}}>
          {[0, 1, 2].map((i) => <span key={i} style={{width: 14, height: 14, borderRadius: 7, background: '#3A3A37'}} />)}
          <span style={{...kick, fontSize: 22, marginLeft: 12, textTransform: 'none', letterSpacing: 0.5, color: C.ink}}>www.bankrakyat.com.my</span>
          <span style={{...kick, fontSize: 22, marginLeft: 'auto'}}>ILUSTRASI</span>
        </div>
        <div style={{padding: '20px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div>
            <div style={{...big(42)}}>Laman web korporat</div>
            <div style={{...kick, fontSize: 22, marginTop: 8}}>DIURUS PIHAK KETIGA</div>
          </div>
          <Label text="PAPARAN DIUBAH" color={RED} k={prog(t, 1.2, 1.5)} />
        </div>
      </div>
      <div style={{position: 'absolute', left: W / 2 - 3, top: 852, width: 6, height: 60 * arrow, background: AMBER}} />
      <div style={{position: 'absolute', left: X, top: 920, width: WW, ...card, borderColor: AMBER, padding: '18px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...rise(b)}}>
        <div style={{...big(48, AMBER)}}>iRakyat</div>
        <div style={{...kick, fontSize: 22, color: C.ink}}>PENGGUNA DIALIH KE SINI</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1050, width: WW, padding: '16px 24px', boxSizing: 'border-box', border: `3px dashed ${GREY}`, ...rise(l)}}>
        <div style={{...kick, fontSize: 22}}>LAPOR LOWYAT.NET, JUMAAT MALAM</div>
        <div style={{...big(34), marginTop: 8}}>Halaman log masuk iRakyat juga diubah.</div>
      </div>
      <Src text="FAHMI FADZIL, 7 NOV (BERNAMA, RTM); LOWYAT.NET, 7 NOV" y={1250} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- B04: the attacker's claim, then what the bank and the minister say ----------
export const Claim: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const c = prog(t, 0.3, 0.7, ARRIVE);
  const o = prog(t, 2.4, 2.8, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, width: WW, padding: '20px 26px', boxSizing: 'border-box', border: `3px dashed ${RED}`, background: 'rgba(5,5,5,0.9)', ...rise(c)}}>
        <div style={{...kick, fontSize: 22, color: RED}}>DAKWAAN DALAM NOTA PENGGODAM, DILAPOR POKDE.NET</div>
        <div style={{...big(40), marginTop: 12}}>Ada sampel data dalaman.</div>
        <div style={{marginTop: 14}}><Label text="BELUM DISAHKAN" color={RED} k={prog(t, 1.2, 1.5)} /></div>
      </div>
      <div style={{position: 'absolute', left: X, top: 900, width: WW, ...card, borderColor: AMBER, padding: '22px 26px', ...rise(o)}}>
        <div style={{...kick, fontSize: 22}}>KATA PIHAK RASMI, 7 NOV</div>
        {[
          {v: 'Data dan simpanan tak terjejas.', who: 'BANK RAKYAT'},
          {v: 'Tiada data dicuri setakat ini.', who: 'FAHMI FADZIL'},
        ].map((r, i) => (
          <div key={r.who} style={{marginTop: 18, ...rise(prog(t, 2.8 + i * 1.2, 3.2 + i * 1.2, ARRIVE))}}>
            <div style={{...big(38)}}>{r.v}</div>
            <div style={{...kick, fontSize: 22, color: AMBER, marginTop: 6}}>{r.who}</div>
          </div>
        ))}
      </div>
    </>
  );
};

// ---------- B05: BNM's own penalty page (screenshot, bnm.gov.my, 1 Apr 2026) ----------
// Source image 800 x 893; the crop shows its top 420 px. Highlights sit on the RM1,000,000 line and the "external threat actor" paragraph.
const SHOT_W = 800;
const SHOT_CROP = 400;
export const Bnm: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const s = WW / SHOT_W;
  const k = prog(t, 0.4, 0.9, ARRIVE);
  const h1 = prog(t, 1.4, 2.0, CAMERA);
  const h2 = prog(t, 3.0, 3.8, CAMERA);
  const band = (y: number, h: number, p: number) => <div style={{position: 'absolute', left: 14 * s, top: y * s, width: (SHOT_W - 34) * s * p, height: h * s, background: 'rgba(255,176,0,0.32)', mixBlendMode: 'multiply'}} />;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>BANK NEGARA MALAYSIA, DIUMUM 1 APR 2026</div>
      <div style={{position: 'absolute', left: X, top: 684, width: WW, height: SHOT_CROP * s, overflow: 'hidden', background: '#fff', ...rise(k)}}>
        <Img src={staticFile('fokusbr/bnm_amp.jpg')} style={{position: 'absolute', left: 0, top: 0, width: WW}} />
        {band(224, 22, h1)}
        {band(364, 48, h2)}
      </div>
      <div style={{position: 'absolute', left: X, top: 684 + SHOT_CROP * s + 24, width: WW, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 1.6, 2.0, ARRIVE))}}>
        <div style={{...big(84, AMBER), letterSpacing: -3}}>RM1 juta</div>
        <div style={{...big(32), letterSpacing: -0.2}}>dikenakan 20 Jan, dibayar 26 Jan</div>
      </div>
      <Src text="BNM.GOV.MY, TANGKAPAN SKRIN 7 NOV" y={1290} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- B06-B12: the ledger of incidents since September, one row per line ----------
type Row = {line: string; date: string; org: string; hit: string; src: string; third?: boolean};
export const LEDGER: Row[] = [
  {line: 'B06', date: '11 SEP', org: 'Duopharma Biotech', hit: 'DATA', src: 'BURSA'},
  {line: 'B07', date: '23 SEP', org: 'CTOS', hit: 'DATA', src: 'BURSA'},
  {line: 'B08', date: '7 OKT', org: 'Tabung Haji', hit: 'SISTEM', src: 'TABUNG HAJI'},
  {line: 'B09', date: '30 OKT', org: 'Rakuten Trade', hit: 'DAGANGAN', src: 'THE EDGE'},
  {line: 'B10', date: '31 OKT', org: 'Malaysia Airlines', hit: 'DATA', src: 'MAS', third: true},
  {line: 'B12', date: '6 NOV', org: 'Bank Rakyat', hit: 'LAMAN WEB', src: 'FAHMI', third: true},
];
const ROW_H = 94;
/** final: the line that tags the two third-party cases (the board is complete by then). */
export const makeLedger = (final: string): React.FC<{id: string}> => ({id}) => {
  const ts = LEDGER.map((r) => useT(r.line)); // fixed count, so hook order is stable
  const tf = useT(final);
  const t0 = useT(LEDGER[0].line);
  const shown = ts.filter((x) => x >= 0).length;
  const last = shown - 1;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, width: WW, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', opacity: prog(t0, 0.1, 0.4)}}>
        <div>
          <div style={{...kick, fontSize: 22, color: C.ink}}>INSIDEN SIBER DI MALAYSIA SEJAK SEPTEMBER</div>
          <div style={{...kick, fontSize: 22, marginTop: 4}}>TARIKH DIKESAN ATAU DILAPOR</div>
        </div>
        <div style={{...big(40, AMBER)}}>{shown}</div>
      </div>
      {LEDGER.map((r, i) => {
        const tr = ts[i];
        if (tr < 0) return null;
        const k = prog(tr, 0.2, 0.6, ARRIVE);
        const hot = id === final ? !!r.third : i === last;
        const tag = r.third ? prog(tf, 0.8 + (i - 4) * 0.5, 1.2 + (i - 4) * 0.5, STAMP) : 0;
        return (
          <div key={r.org} style={{position: 'absolute', left: X, top: 724 + i * ROW_H, width: WW, height: ROW_H - 10, display: 'flex', alignItems: 'center', gap: 22, borderBottom: `2px solid ${C.dim}`, ...rise(k)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: hot ? AMBER : GREY, width: 128, flexShrink: 0}}>{r.date}</div>
            <div style={{flex: 1}}>
              <div style={{...big(40, hot ? AMBER : C.ink)}}>{r.org}</div>
              <div style={{...kick, fontSize: 22, marginTop: 4}}>SUMBER: {r.src}</div>
            </div>
            {tag > 0 ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.bg, background: AMBER, padding: '4px 10px', opacity: tag, transform: `scale(${1.3 - 0.3 * tag})`}}>PIHAK KETIGA</div> : null}
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: hot ? C.ink : GREY, border: `2px solid ${hot ? AMBER : C.dim}`, padding: '4px 10px', width: 170, textAlign: 'center', flexShrink: 0}}>{r.hit}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- B11: the national threat level, 4 Nov (MKN statement via Bernama) ----------
export const Level: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const flip = prog(t, 1.6, 2.4, CAMERA);
  const strike = prog(t, 1.2, 1.6, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>TAHAP ANCAMAN KESELAMATAN SIBER NEGARA</div>
      <div style={{position: 'absolute', left: X, top: 710, ...rise(prog(t, 0.3, 0.7, ARRIVE))}}>
        <div style={{position: 'relative', display: 'inline-block', ...big(96, GREY)}}>
          RENDAH
          <div style={{position: 'absolute', left: 0, top: '52%', height: 8, width: `${strike * 100}%`, background: RED}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: X, top: 840, opacity: flip, transform: `translateY(${(1 - flip) * 40}px)`}}>
        <span style={{...big(120, C.bg), background: AMBER, padding: '0 18px 8px', display: 'inline-block'}}>SEDERHANA</span>
      </div>
      <div style={{position: 'absolute', left: X, top: 1030, width: WW, ...rise(prog(t, 3.0, 3.4, ARRIVE))}}>
        <div style={{...big(34), letterSpacing: -0.4}}>Sehari selepas Anwar kata Malaysia antara sasaran.</div>
      </div>
      <Src text="MAJLIS KESELAMATAN NEGARA, 4 NOV (BERNAMA)" y={1262} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- question + its premise ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: X, top: 470, width: WW, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, textTransform: 'none', letterSpacing: 0.5, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      Bank sebut masalah teknikal. Menteri kata bank maklumkan digodam.
    </div>
  );
};
export const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

// ---------- cover: Bank Rakyat, Jalan Tangsi (Khairul hazim, CC BY-SA 4.0, 2013) ----------
export const BrCover: React.FC = () => (
  <Cover
    floor
    photo={{src: 'fokusbr/br_tangsi.jpg', credit: 'Foto: Khairul hazim, CC BY-SA 4.0', focusX: 520, scale: 1.0, top: 150}}
    kicker="Kata menteri, 7 Nov 2026"
    pre="Laman web Bank Rakyat"
    lines={['DIGODAM']}
  />
);
