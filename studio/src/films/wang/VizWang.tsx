import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, drift, prog} from '../../lib/motion';
import {AMBER, Mark, Src, big, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS Wang Tak Dituntut, chapters 1 and 2 (claims: research/fokus_wang_facts.md).
// Literal pictures only: the real eGUMIS search page on a phone, the manual's own result screen, year cells that fill one by one.

/** Masked identity number. Drawn as dots so no font fallback decides how it looks; the screens show it hidden. */
const MASK = '●●●●●●-●●-●●●●';
/** Kick text at phone-readable size (the shared kick is 22 px). */
const kick24: React.CSSProperties = {...kick, fontSize: 24, letterSpacing: 1};

const Masked: React.FC<{n: number; dot: number; gap: number; color: string}> = ({n, dot, gap, color}) => (
  <div style={{display: 'flex', alignItems: 'center', gap}}>
    {MASK.split('')
      .slice(0, n)
      .map((ch, i) =>
        ch === '●' ? (
          <span key={i} style={{width: dot, height: dot, borderRadius: '50%', background: color, flex: 'none'}} />
        ) : (
          <span key={i} style={{width: dot * 0.8, height: Math.max(3, dot * 0.16), background: color, flex: 'none'}} />
        ),
      )}
  </div>
);

/** Number of mask characters typed so far, p 0..1 (one at a time). */
const typed = (p: number): number => Math.floor(p * MASK.length + 1e-4);

// ---------- the real eGUMIS search page, on a phone ----------
// search.png is a 1170 x 2532 phone screenshot. Positions below are in its own pixels (measured from the file).
const PAGE = {w: 1170, h: 2532};
const FIELD = {x: 60, y: 1317, w: 900, h: 102};
const CHECK = {x: 100, y: 1588, w: 83, h: 83};
const CARI = {x: 105, y: 1797, w: 162, h: 102};

const BEZEL = 12;
const BAR_H = 58;

interface PhoneProps {
  x: number;
  y: number;
  w: number;
  h: number;
  /** page pixels scrolled off the top of the window */
  scroll: number;
  transform?: string;
  /** 0..1 amber outline on the address bar */
  barGlow?: number;
  /** the home bar at the foot of the screen (off where it would sit across page text) */
  home?: boolean;
  /** overlays, drawn in page pixels on top of the real screenshot; s is screen px per page px */
  children?: (s: number) => React.ReactNode;
}

const Phone: React.FC<PhoneProps> = ({x, y, w, h, scroll, transform, barGlow = 0, home = true, children}) => {
  const sw = w - BEZEL * 2;
  const s = sw / PAGE.w;
  const wh = h - BEZEL * 2 - BAR_H;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: BEZEL, borderRadius: 58, background: '#141413', boxShadow: 'inset 0 0 0 3px #3A3A36', transform}}>
      <div style={{position: 'relative', width: sw, height: h - BEZEL * 2, borderRadius: 46, overflow: 'hidden', background: '#FFFFFF'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: sw, height: BAR_H, background: '#1B1B1A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: sw - 40, height: 40, borderRadius: 20, background: '#2B2B28', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: `4px solid rgba(255,176,0,${barGlow})`, outlineOffset: 1, fontFamily: SANS, fontWeight: 600, fontSize: 26, color: barGlow > 0.5 ? AMBER : C.ink}}>egumis.anm.gov.my</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: BAR_H, width: sw, height: wh, overflow: 'hidden', background: '#FFFFFF'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: PAGE.w, height: PAGE.h, transformOrigin: '0 0', transform: `scale(${s}) translateY(${-scroll}px)`}}>
            <Img src={staticFile('wang/search.png')} style={{width: PAGE.w, height: PAGE.h, display: 'block'}} />
            {children ? children(s) : null}
          </div>
        </div>
        {home ? <div style={{position: 'absolute', left: sw / 2 - 64, bottom: 10, width: 128, height: 6, borderRadius: 3, background: 'rgba(0,0,0,0.45)'}} /> : null}
      </div>
    </div>
  );
};

// ---------- W01: the headline number, and the empty field it can be found with ----------
export const Hero: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kPhone = prog(t, 0.1, 0.7, ARRIVE);
  const kNum = prog(t, 0.5, 0.9, ARRIVE);
  const kWord = prog(t, 0.6, 1.0, ARRIVE);
  const kLabel = prog(t, 0.7, 1.0, ARRIVE);
  const caretOn = t > 0.7 && Math.floor((t - 0.7) * 2) % 2 === 0;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 610, whiteSpace: 'nowrap', ...big(150, AMBER), letterSpacing: -5, ...rise(kNum)}}>RM14 BILION</div>
      <div style={{position: 'absolute', left: 76, top: 776, ...kick24, color: C.ink, ...rise(kLabel)}}>BAKI WANG TAK DITUNTUT, SETAKAT 30 SEP 2026</div>
      <Phone x={72} y={836} w={570} h={690} scroll={1060} transform={`translateY(${(1 - kPhone) * 90}px) ${drift(t)} rotate(-3deg)`} barGlow={0}>
        {(s) => (
          <>
            <div style={{position: 'absolute', left: FIELD.x - 4, top: FIELD.y - 4, width: FIELD.w + 8, height: FIELD.h + 8, border: `${2 / s}px solid ${AMBER}`, boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: FIELD.x + 34, top: FIELD.y + 22, width: 7, height: 58, background: '#111', opacity: caretOn ? 1 : 0}} />
          </>
        )}
      </Phone>
      <div style={{position: 'absolute', left: 672, top: 1000, width: 232, ...rise(kWord)}}>
        <div style={{...big(52), lineHeight: 1.08, letterSpacing: -1}}>Semak guna nombor IC</div>
      </div>
      <div style={{position: 'absolute', left: 672, top: 1240, width: 232}}>
        <Src text="AMIR HAMZAH, MENTERI KEWANGAN II, DEWAN RAKYAT, 3 NOV" y={0} x={0} k={prog(t, 0.8, 1.0)} />
      </div>
    </>
  );
};

// ---------- W02: two rulers of years, same cell size so the lengths read to scale ----------
const CELL = {w: 108, h: 92, gap: 8};
const Cell: React.FC<{n: number; left: number; top: number; k: number}> = ({n, left, top, k}) => (
  <div style={{position: 'absolute', left, top, width: CELL.w, height: CELL.h, boxSizing: 'border-box', border: `2px solid ${k > 0 ? AMBER : C.dim}`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: AMBER, transformOrigin: '0 50%', transform: `scaleX(${k})`}} />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...big(52, k > 0.5 ? C.bg : C.mid)}}>{n}</div>
  </div>
);

export const Types: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cellLeft = (i: number) => 72 + i * (CELL.w + CELL.gap);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 646, ...kick24, color: C.ink, opacity: prog(t, 0.2, 0.5)}}>AKAUN SIMPANAN, SEMASA, SIMPANAN TETAP</div>
      {Array.from({length: 7}, (_, i) => (
        <Cell key={i} n={i + 1} left={cellLeft(i)} top={690} k={prog(t, 0.5 + i * 0.3, 0.8 + i * 0.3, CAMERA)} />
      ))}
      <div style={{position: 'absolute', left: 72, top: 800, ...big(64, AMBER), letterSpacing: -0.6, wordSpacing: 8, ...rise(prog(t, 2.6, 3.0, ARRIVE))}}>7 TAHUN TAK BERGERAK</div>
      <div style={{position: 'absolute', left: 72, top: 912, ...kick24, color: C.ink, opacity: prog(t, 2.6, 2.9)}}>GAJI, BONUS, DIVIDEN, INSURANS DILULUSKAN</div>
      <div style={{opacity: prog(t, 2.6, 2.9)}}>
        {Array.from({length: 2}, (_, i) => (
          <Cell key={i} n={i + 1} left={cellLeft(i)} top={956} k={prog(t, 2.8 + i * 0.4, 3.2 + i * 0.4, CAMERA)} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 72, top: 1066, ...big(64, AMBER), letterSpacing: -0.6, wordSpacing: 8, ...rise(prog(t, 3.7, 4.1, ARRIVE))}}>2 TAHUN TAK DIBAYAR</div>
      <div style={{position: 'absolute', left: 72, top: 1180, width: 838, boxSizing: 'border-box', background: AMBER, padding: '16px 26px', ...big(36, C.bg), letterSpacing: 0, wordSpacing: 6, lineHeight: 1.14, ...rise(prog(t, 4.2, 4.6, ARRIVE))}}>
        BANK DAN SYARIKAT SERAH KEPADA JABATAN AKAUNTAN NEGARA (JANM)
      </div>
      <Src text="SEKURANG-KURANGNYA. JANM, BAHAGIAN WANG TAK DITUNTUT" y={1322} k={prog(t, 4.6, 5.0)} />
    </>
  );
};

// ---------- W03: why money goes unclaimed, one reason at a time ----------
const REASONS = ['Tak tahu wang ni wujud', 'Alamat dan telefon dah lama', 'Pemilik meninggal, waris belum tuntut'];
const REASON_AT = [0.3, 1.5, 2.7];
export const Reasons: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      {REASONS.map((r, i) => {
        const k = prog(t, REASON_AT[i], REASON_AT[i] + 0.45, ARRIVE);
        const older = i < REASONS.length - 1 ? prog(t, REASON_AT[i + 1], REASON_AT[i + 1] + 0.4) : 0;
        return (
          <div key={r} style={{position: 'absolute', left: 72, top: 646 + i * 214, width: 838, height: 192, borderTop: `2px solid ${C.dim}`, display: 'flex', alignItems: 'center', gap: 28, ...rise(k)}}>
            <div style={{...big(190, AMBER), letterSpacing: -4, width: 120, textAlign: 'center', flex: 'none'}}>{i + 1}</div>
            <div style={{...big(56), lineHeight: 1.08, opacity: 1 - 0.5 * older}}>{r}</div>
          </div>
        );
      })}
      <Src text="AMIR HAMZAH, DEWAN RAKYAT, 3 NOV" y={1294} k={prog(t, 3.1, 3.5)} />
    </>
  );
};

// ---------- W04: the real search, step by step, on the real screen ----------
export const TYPE_AT = 1.5;
export const TICK_AT = 3.2;
export const TAP_AT = 4.2;
const STEPS: {label: string; at: number}[] = [
  {label: 'Buka eGUMIS', at: 0.3},
  {label: 'Nombor IC', at: TYPE_AT},
  {label: 'Tick robot', at: TICK_AT},
  {label: 'Tekan Cari', at: TAP_AT},
];
const STEP_X = 704;
const STEP_Y = 664;
const STEP_PITCH = 124;
const STEP_BOX = 56;
const TYPE_S = 1.4;

/** An amber outline around a real element of the page (px in page pixels). */
const Ring: React.FC<{r: {x: number; y: number; w: number; h: number}; s: number; k: number; pad?: number}> = ({r, s, k, pad = 8}) => (
  <div style={{position: 'absolute', left: r.x - pad, top: r.y - pad, width: r.w + pad * 2, height: r.h + pad * 2, border: `${4 / s}px solid ${AMBER}`, boxSizing: 'border-box', opacity: k}} />
);

export const PhoneSearch: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cur = STEPS.reduce((c, st, i) => (t >= st.at ? i : c), -1);
  const kPhone = prog(t, 0.0, 0.5, ARRIVE);
  const glow = prog(t, STEPS[0].at, STEPS[0].at + 0.25) * (1 - prog(t, TYPE_AT - 0.05, TYPE_AT + 0.1));
  const fieldK = prog(t, TYPE_AT, TYPE_AT + 0.2) * (1 - prog(t, TICK_AT - 0.05, TICK_AT + 0.1));
  const tickK = prog(t, TICK_AT, TICK_AT + 0.3, STAMP);
  const checkRing = prog(t, TICK_AT, TICK_AT + 0.2) * (1 - prog(t, TAP_AT - 0.05, TAP_AT + 0.1));
  const digits = typed(prog(t, TYPE_AT + 0.1, TYPE_AT + 0.1 + TYPE_S));
  // button press: a quick dip, then a slight swell (the real button is covered by a copy so it can scale both ways)
  const press = prog(t, TAP_AT, TAP_AT + 0.12) * (1 - prog(t, TAP_AT + 0.12, TAP_AT + 0.4, ARRIVE));
  const swell = prog(t, TAP_AT + 0.12, TAP_AT + 0.4, ARRIVE);
  const cariScale = 1 - 0.07 * press + 0.06 * swell;
  const cx = CARI.x + CARI.w / 2;
  const cy = CARI.y + CARI.h / 2;
  const ringAt = (d: number) => prog(t, TAP_AT + d, TAP_AT + d + 0.7, ARRIVE);
  const fill = cur < 0 ? 0 : cur * STEP_PITCH;
  return (
    <>
      <Phone x={72} y={610} w={606} h={916} scroll={1060} transform={`translateY(${(1 - kPhone) * 60}px)`} barGlow={glow} home={false}>
        {(s) => (
          <>
            <Ring r={FIELD} s={s} k={fieldK} pad={6} />
            <div style={{position: 'absolute', left: FIELD.x + 38, top: FIELD.y, height: FIELD.h, display: 'flex', alignItems: 'center'}}>
              <Masked n={digits} dot={36} gap={20} color="#14181F" />
            </div>
            <Ring r={CHECK} s={s} k={checkRing} pad={10} />
            <svg width={CHECK.w} height={CHECK.h} viewBox="0 0 64 64" style={{position: 'absolute', left: CHECK.x, top: CHECK.y, transform: `scale(${tickK})`}}>
              <path d="M12 34 L26 48 L53 16" fill="none" stroke="#14181F" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{position: 'absolute', left: CARI.x - 4, top: CARI.y - 4, width: CARI.w + 8, height: CARI.h + 8, background: '#FFFFFF'}} />
            <div style={{position: 'absolute', left: CARI.x, top: CARI.y, width: CARI.w, height: CARI.h, backgroundImage: `url(${staticFile('wang/search.png')})`, backgroundPosition: `-${CARI.x}px -${CARI.y}px`, backgroundSize: `${PAGE.w}px ${PAGE.h}px`, transform: `scale(${cariScale})`}} />
            {[0, 0.3].map((d) => {
              const lin = prog(t, TAP_AT + d, TAP_AT + d + 0.8);
              const r = 40 + 90 * ARRIVE(lin);
              return <div key={d} style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `14px solid ${AMBER}`, boxSizing: 'border-box', opacity: lin > 0 && lin < 1 ? 1 - lin : 0}} />;
            })}
            <div style={{position: 'absolute', left: cx - 30, top: cy - 30, width: 60, height: 60, borderRadius: '50%', background: 'rgba(20,24,31,0.35)', opacity: prog(t, TAP_AT, TAP_AT + 0.06) * (1 - prog(t, TAP_AT + 0.3, TAP_AT + 0.5))}} />
          </>
        )}
      </Phone>
      <div style={{position: 'absolute', left: STEP_X + STEP_BOX / 2 - 2, top: STEP_Y + STEP_BOX / 2, width: 4, height: 3 * STEP_PITCH, background: C.line}} />
      <div style={{position: 'absolute', left: STEP_X + STEP_BOX / 2 - 2, top: STEP_Y + STEP_BOX / 2, width: 4, height: fill, background: AMBER}} />
      {STEPS.map((st, i) => {
        const lit = prog(t, st.at, st.at + 0.25, ARRIVE);
        const now = i === cur;
        const done = i < cur;
        return (
          <div key={st.label} style={{position: 'absolute', left: STEP_X, top: STEP_Y + i * STEP_PITCH, height: STEP_BOX, display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: STEP_BOX, height: STEP_BOX, boxSizing: 'border-box', border: `3px solid ${lit > 0 ? AMBER : C.dim}`, background: now ? AMBER : C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', ...big(36, now ? C.bg : lit > 0 ? AMBER : C.mid)}}>{i + 1}</div>
            <div style={{...big(34, now ? AMBER : done ? C.ink : C.mid), whiteSpace: 'nowrap', letterSpacing: -0.6}}>{st.label}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: STEP_X, top: 1150, width: 206, ...kick24, color: AMBER, lineHeight: 1.3, ...rise(prog(t, 5.3, 5.7, ARRIVE))}}>JUGA BOLEH SEMAK DALAM APP MyGOV</div>
      <div style={{position: 'absolute', left: STEP_X, top: 1330, width: 206}}>
        <Src text="SKRIN SEBENAR, NOMBOR DISEMBUNYIKAN" y={0} x={0} k={prog(t, 0.6, 1.0)} />
      </div>
    </>
  );
};

// ---------- W05: what the result screen says: a count of records ----------
// result.png is 1425 x 798, the manual's own screenshot (ID blacked out). Cropped to the form and the result line; its header and footer are left out.
const CROP = {x: 8, y: 214, w: 1410, h: 425};
const CARD = {x: 72, y: 622, w: 928};
const S0 = CARD.w / CROP.w;
const CARD_H = Math.round(CROP.h * S0);
const BOX = {x: 516, y: 591, w: 109, h: 45};
const ZOOM = 2.06;
// the result line, centered at screenshot (330, 615); the camera ends with it low enough in the card to keep the Cari buttons above it in view
// (kept at 0 or less so the screenshot's own left border, just outside the crop, never slides into the card)
const ZOOM_TX = Math.min(0, CARD.w / 2 - (330 - CROP.x) * S0 * ZOOM);
const ZOOM_TY = CARD_H * 0.64 - (615 - CROP.y) * S0 * ZOOM;

export const Count: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kCard = prog(t, 0.1, 0.4, ARRIVE);
  const cam = prog(t, 0.4, 1.6, CAMERA);
  const mark = prog(t, 1.7, 2.1, CAMERA);
  const pad = 3;
  return (
    <>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD_H, overflow: 'hidden', background: '#FFFFFF', ...rise(kCard)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: CARD.w, height: CARD_H, transformOrigin: '0 0', transform: `translate(${ZOOM_TX * cam}px, ${ZOOM_TY * cam}px) scale(${1 + (ZOOM - 1) * cam})`}}>
          <Img src={staticFile('wang/result.png')} style={{position: 'absolute', left: -CROP.x * S0, top: -CROP.y * S0, width: 1425 * S0, height: 798 * S0, display: 'block'}} />
          <div style={{position: 'absolute', left: (BOX.x - CROP.x - pad) * S0, top: (BOX.y - CROP.y - pad) * S0, width: (BOX.w + pad * 2) * S0, height: (BOX.h + pad * 2) * S0, boxSizing: 'border-box', border: `${3 * mark}px solid ${AMBER}`, background: 'rgba(255,176,0,0.38)', mixBlendMode: 'multiply', clipPath: `inset(0 ${(1 - mark) * 100}% 0 0)`}} />
        </div>
      </div>
      <Src text="WTD: WANG TAK DITUNTUT. CONTOH DARI MANUAL PENGGUNA eGUMIS, JUN 2026" y={CARD.y + CARD_H + 14} k={prog(t, 0.5, 0.9)} />
      <div style={{position: 'absolute', left: 72, top: 1010, width: 838, ...big(76), lineHeight: 1.08, ...rise(prog(t, 2.2, 2.7, ARRIVE))}}>
        Ini bilangan rekod,
        <br />
        <span style={{color: AMBER}}>bukan jumlah ringgit.</span>
      </div>
    </>
  );
};

// ---------- W06: four identities, each checked the same way ----------
const FAMILY = ['MAK', 'AYAH', 'ABANG', 'ADIK'];
const FAMILY_AT = [0.3, 0.9, 1.5, 2.1];
const FILL_S = 0.45;
export const Family: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      {FAMILY.map((who, i) => {
        const at = FAMILY_AT[i];
        const top = 650 + i * 112;
        const p = prog(t, at, at + FILL_S);
        const k = prog(t, 0.1 + i * 0.05, 0.4 + i * 0.05, ARRIVE);
        const ok = prog(t, at + FILL_S + 0.05, at + FILL_S + 0.35, STAMP);
        return (
          <React.Fragment key={who}>
            <div style={{position: 'absolute', left: 72, top, height: 92, width: 200, display: 'flex', alignItems: 'center', ...big(46), ...rise(k)}}>{who}</div>
            <div style={{position: 'absolute', left: 290, top, width: 520, height: 92, boxSizing: 'border-box', border: `2px solid ${ok > 0 ? AMBER : p > 0 ? C.ink : C.dim}`, padding: '0 28px', display: 'flex', alignItems: 'center', opacity: k}}>
              <Masked n={typed(p)} dot={22} gap={10} color={C.ink} />
            </div>
            <div style={{position: 'absolute', left: 836, top: top + 14}}>
              <Mark ok k={ok} size={64} />
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1118, ...big(66), ...rise(prog(t, 3.0, 3.4, ARRIVE))}}>
        Tanpa login: <span style={{color: AMBER}}>tiada had</span>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1204, ...kick24, ...rise(prog(t, 3.3, 3.7, ARRIVE))}}>LEPAS LOGIN: 2 CARIAN SEHARI, IKUT TETAPAN SISTEM</div>
      <Src text="MANUAL PENGGUNA eGUMIS, JUN 2026" y={1268} k={prog(t, 3.5, 3.9)} />
    </>
  );
};

// ---------- W07: where to go if online is hard for them ----------
export const Counter: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const row = (at: number) => prog(t, at, at + 0.45, ARRIVE);
  const rule: React.CSSProperties = {borderTop: `2px solid ${C.dim}`};
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 646, width: 838, height: 150, ...rule, ...rise(row(0.3))}}>
        <div style={{...big(88), marginTop: 18}}>Setiap negeri</div>
        <div style={{...kick24, color: AMBER, marginTop: 8}}>KAUNTER JANM</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 820, width: 838, height: 250, ...rule, display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...rise(row(1.5))}}>
        <div style={{...big(240, AMBER), letterSpacing: -8}}>176</div>
        <div style={{...kick24, width: 400, color: C.ink, lineHeight: 1.35}}>
          BOOTH SETAKAT 30 OKT,
          <br />
          89 PADA 2025
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1094, width: 838, height: 150, ...rule, ...rise(row(2.7))}}>
        <div style={{...big(88), marginTop: 18}}>2 kali sebulan</div>
        <div style={{...kick24, color: AMBER, marginTop: 8}}>BAS BERGERAK</div>
      </div>
      <Src text="AMIR HAMZAH, DEWAN RAKYAT, 3 NOV; SOALAN LAZIM eGUMIS" y={1290} k={prog(t, 3.2, 3.6)} />
    </>
  );
};
