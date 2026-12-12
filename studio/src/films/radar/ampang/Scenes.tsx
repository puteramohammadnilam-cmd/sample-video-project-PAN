// RADAR Ampang (Sat 21 Nov 2026), the two data scenes over the map. Strings trace to research/radar_ampang_facts.md (Harian Metro body read).
// 1. Lanes (ILUSTRASI): a schematic floor of the emergency department, one lit plate ZON KUNING. Four blocks become five: the ratio of the
//    JKNS "sehingga 25 peratus daripada purata kehadiran harian" with NO invented patient counts. Then a stalled arrow to WAD ("tempoh
//    kemasukan ke wad terjejas") and the two things JKNS did not say, drawn as empty slots (advisor fix, 22 Nov).
// 2. Real artifact: headless-Edge screenshot of the Harian Metro article (headline + lede), pushed in on "sehingga 25 peratus".
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const DIM = '#4A4944';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});

// ---------- strings ----------
export const LANE = {
  ratio: 'Bagi setiap 4 pesakit pada hari biasa, kini sehingga 5.', // ratio of "sehingga 25 peratus", no counts
  wad: 'Yang perlu masuk wad menunggu lama.', // JKNS: "menjejaskan tempoh kemasukan pesakit ke wad"
};
export const SHOT = {
  quote: 'Kenyataan JKNS: sehingga 25 peratus daripada purata kehadiran harian.',
  claim: 'Pengguna Threads mendakwa bapanya sudah tiga hari menunggu masuk wad.', // HM: "mendakwa", handle not shown
};

// ---------- hero timeline (seconds since the beat starts); no question chips (they return in the summary) ----------
export const L_AT = {floor: 0.1, plate: 0.35, blocks: [0.5, 0.65, 0.8, 0.95], base: 0.6, fifth: 1.5, up: 1.8, ratio: 0.9, arrow: 3.0, stall: 3.9, stallLbl: 4.0, wad: 3.1, wadLine: 4.1};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (w: number) => w / 3 + 0.4;
export const RATIO_END = L_AT.ratio + readS(wordsOf(LANE.ratio)); // about 4.5
export const HERO_S = 6.7;

const PLATE = {x: 128, y: 500, w: 462, h: 380};
const BLK = 68;
const BLK_GAP = 14;
const ROW_Y = 690;
const blockX = (i: number) => PLATE.x + 24 + i * (BLK + BLK_GAP);

export const Lanes: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HERO_S, 0.4, 0.3);
  if (k <= 0) return null;
  const at = (a: number, d = 0.3) => prog(T, a, a + d, ARRIVE);
  const fifth = prog(T, L_AT.fifth, L_AT.fifth + 0.45, CAMERA);
  const arrow = prog(T, L_AT.arrow, L_AT.stall, CAMERA);
  const ax0 = PLATE.x + PLATE.w + 6;
  const ax1 = ax0 + 70; // stops short of the WAD box on purpose
  const lineA = life(T, L_AT.ratio, L_AT.wadLine + 0.2, 0.4, 0.4);
  const lineB = prog(T, L_AT.wadLine, L_AT.wadLine + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: at(0.1)}}>KECEMASAN DAN TRAUMA, AMPANG</div>
      <div style={{position: 'absolute', left: X0, top: 446, border: `3px solid ${AMBER}`, padding: '2px 12px', ...mono(22, AMBER, 800), opacity: at(0.2)}}>ILUSTRASI</div>
      {/* floor outline (schematic), right edge clear of the tag chip */}
      <div style={{position: 'absolute', left: X0, top: 486, width: 728, height: 420, border: `3px solid ${DIM}`, boxSizing: 'border-box', opacity: at(L_AT.floor, 0.4)}} />
      <div style={{position: 'absolute', left: 612, top: 500, width: 214, height: 30, background: 'rgba(242,240,232,0.06)', opacity: at(L_AT.floor + 0.2, 0.4)}} />
      <div style={{position: 'absolute', left: 612, top: 860, width: 214, height: 30, background: 'rgba(242,240,232,0.06)', opacity: at(L_AT.floor + 0.3, 0.4)}} />
      {/* the one lit plate */}
      <div style={{position: 'absolute', left: PLATE.x, top: PLATE.y, width: PLATE.w, height: PLATE.h, boxSizing: 'border-box', border: `4px solid ${AMBER}`, background: 'rgba(255,176,0,0.10)', opacity: at(L_AT.plate, 0.4)}} />
      <div style={{position: 'absolute', left: PLATE.x + 24, top: PLATE.y + 22, ...mono(34, INK, 800), opacity: at(L_AT.plate + 0.1)}}>ZON KUNING</div>
      <div style={{position: 'absolute', left: PLATE.x + 24, top: ROW_Y - 58, ...mono(24, LBL, 800), opacity: at(L_AT.base) * (1 - at(L_AT.up - 0.1, 0.2))}}>HARI BIASA</div>
      <div style={{position: 'absolute', left: PLATE.x + 24, top: ROW_Y - 58, ...mono(24, AMBER, 800), opacity: at(L_AT.up)}}>SEHINGGA 25% LEBIH</div>
      <div style={{position: 'absolute', left: PLATE.x + 24, top: ROW_Y + BLK + 30, width: PLATE.w - 48, ...mono(22, LBL, 700), whiteSpace: 'normal', letterSpacing: 0, lineHeight: 1.25, opacity: at(L_AT.up + 0.2)}}>NISBAH SAHAJA. ANGKA SEBENAR TIDAK DIUMUMKAN.</div>
      {L_AT.blocks.map((a, i) => (
        <div key={i} style={{position: 'absolute', left: blockX(i), top: ROW_Y, width: BLK, height: BLK, background: INK, ...rise(at(a, 0.3), 10)}} />
      ))}
      <div style={{position: 'absolute', left: blockX(4), top: ROW_Y, width: BLK, height: BLK, boxSizing: 'border-box', border: `3px dashed ${AMBER}`, opacity: at(L_AT.up - 0.4, 0.3) * (1 - fifth)}} />
      <div style={{position: 'absolute', left: blockX(4), top: ROW_Y, width: BLK, height: BLK, background: AMBER, opacity: fifth, transform: `translateY(${(1 - fifth) * -16}px)`}} />
      {/* WAD box and the stalled arrow */}
      <div style={{position: 'absolute', left: 692, top: 640, width: 132, height: 170, boxSizing: 'border-box', border: `3px solid ${INK}`, opacity: at(L_AT.wad, 0.4)}} />
      <div style={{position: 'absolute', left: 692, top: 640, width: 132, textAlign: 'center', paddingTop: 62, ...mono(38, INK, 800), opacity: at(L_AT.wad + 0.1)}}>WAD</div>
      <div style={{position: 'absolute', left: ax0, top: 721, width: (ax1 - ax0) * arrow, height: 6, background: AMBER}} />
      {arrow > 0.02 ? <div style={{position: 'absolute', left: ax0 + (ax1 - ax0) * arrow - 4, top: 709, width: 0, height: 0, borderTop: '15px solid transparent', borderBottom: '15px solid transparent', borderLeft: `22px solid ${AMBER}`}} /> : null}
      <div style={{position: 'absolute', left: ax1 + 22, top: 696, width: 8, height: 54, background: INK, opacity: at(L_AT.stall, 0.2)}} />
      <div style={{position: 'absolute', left: ax0 + 4, top: 826, width: 236, textAlign: 'center', ...mono(24, AMBER, 800), letterSpacing: 0, opacity: at(L_AT.stallLbl, 0.3)}}>TUNGGU KATIL WAD</div>
      {/* lines under the floor */}
      <div style={{position: 'absolute', left: X0, top: 934, width: 770, ...said(42), opacity: lineA}}>
        Bagi setiap 4 pesakit pada hari biasa, <span style={{color: AMBER}}>kini sehingga 5.</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: 934, width: 770, ...said(42), opacity: lineB}}>
        Yang perlu masuk wad <span style={{color: AMBER}}>menunggu lama.</span>
      </div>
    </div>
  );
};

// ---------- real artifact: two fitted full-width crops, no push-in ----------
// head = whole headline; body = the verbatim JKNS quote paragraph; claim = the HM paragraph with the Threads claim (handle left out) (swaps in for the second line).
export const S_AT = {kick: 0.1, quote: 0.3, img: 0.5, mark: 1.0, claim: 3.6};
export const SHOT_S = Math.round((S_AT.claim + readS(wordsOf(SHOT.claim))) * 20) / 20; // about 7.7
const IMG_W = 768;
const HEAD_H = Math.round((IMG_W * 260) / 1040); // 192
const BODY_H = Math.round((IMG_W * 210) / 1040); // 155
const HEAD_Y = 560;
const BODY_Y = HEAD_Y + HEAD_H + 14;
export const MARK_BODY = {x: 242, y: 80, w: 214, h: 30}; // "sehingga 25 peratus" in the body crop (768 wide)
const CLAIM_MARK = {x: 350, y: 8, w: 205, h: 30};

export const ShotCard: React.FC<{s: number}> = ({s}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  const quote = life(s, S_AT.quote, S_AT.claim, 0.4, 0.3);
  const claim = prog(s, S_AT.claim, S_AT.claim + 0.4, ARRIVE);
  const mk = (m: {x: number; y: number; w: number; h: number}, a: number) => (
    <div style={{position: 'absolute', left: m.x - 4, top: m.y - 3, width: m.w * prog(s, a, a + 0.5, CAMERA) + 8, height: m.h + 6, border: `3px solid ${AMBER}`, background: 'rgba(255,176,0,0.22)', boxSizing: 'border-box'}} />
  );
  const frame: React.CSSProperties = {position: 'absolute', left: X0, width: IMG_W, overflow: 'hidden', background: '#fff', boxShadow: '0 6px 30px rgba(0,0,0,0.6)'};
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: at(S_AT.kick)}}>HARIAN METRO, SABTU 21 NOV, 5.37 PTG</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 770, ...said(40), opacity: quote}}>
        Kenyataan JKNS: <span style={{color: AMBER}}>sehingga 25 peratus</span> daripada purata kehadiran harian.
      </div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 770, ...said(40), ...rise(claim, 12)}}>
        Pengguna Threads <span style={{color: AMBER}}>mendakwa</span> bapanya sudah tiga hari menunggu masuk wad.
      </div>
      <div style={{...frame, top: HEAD_Y, height: HEAD_H, ...rise(at(S_AT.img, 0.4), 18)}}>
        <Img src={staticFile('radar/ampang/hm_head.png')} style={{width: IMG_W, height: HEAD_H, display: 'block'}} />
      </div>
      <div style={{...frame, top: BODY_Y, height: BODY_H, ...rise(at(S_AT.img + 0.15, 0.4), 18)}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - claim}}>
          <Img src={staticFile('radar/ampang/hm_body.png')} style={{width: IMG_W, height: BODY_H, display: 'block'}} />
          {mk(MARK_BODY, S_AT.mark)}
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: claim}}>
          <Img src={staticFile('radar/ampang/hm_claim.png')} style={{width: IMG_W, height: BODY_H, display: 'block'}} />
          {claim > 0 ? mk(CLAIM_MARK, S_AT.claim + 0.3) : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + BODY_H + 12, ...mono(22, LBL, 700), opacity: at(S_AT.img + 0.3)}}>TANGKAPAN SKRIN HARIAN METRO</div>
    </>
  );
};
