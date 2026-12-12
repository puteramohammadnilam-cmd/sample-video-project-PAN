import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {DocZoom} from '../cukai/DocViz';
import {AMBER, GREY, Mark, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS Wang Tak Dituntut, chapters 3 and 4 plus the premise and the cover.
// Claims: research/fokus_wang_facts.md. Documents are the real JANM pages (public/wang/*.png), never redrawn.

const PAPER = '#D8D6CF';
/** Kick type at the 24 px floor (the shared kick is 22). */
const K: React.CSSProperties = {...kick, fontSize: 24, letterSpacing: 1.5};
/** Bold sans for running lines: lighter than `big`, looser tracking. */
const line = (size: number, color: string = C.ink): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.2, letterSpacing: -0.4, color});
const COL_W = W - 144; // 936; below y 900 content stays left of x 910, so those blocks use ROW_W
const ROW_W = 836;
const CREDIT = 'SOALAN LAZIM eGUMIS, DILIHAT 3 NOV 2026';

// ---------- W08: what JANM accepts, what it does not ----------
const OK_ROWS = ['Daftar dan isi borang eGUMIS', 'IC depan dan belakang', 'Penyata bank aktif'];
const NO_ROWS = ['Akaun Tabung Haji', 'E-wallet'];
export const Docs: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kNo = prog(t, 3.2, 3.6, ARRIVE);
  return (
    <>
      {OK_ROWS.map((r, i) => {
        const k = prog(t, 0.4 + i * 0.8, 0.8 + i * 0.8, ARRIVE);
        return (
          <div key={r} style={{position: 'absolute', left: 72, top: 636 + i * 94, display: 'flex', alignItems: 'center', gap: 26, ...rise(k)}}>
            <Mark ok k={k} size={62} />
            <div style={big(58)}>{r}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 944, width: ROW_W, height: 2, background: C.line, opacity: kNo}} />
      <div style={{position: 'absolute', left: 72, top: 968, ...K, color: C.ink, ...rise(kNo)}}>TAK DITERIMA UNTUK BAYARAN</div>
      {NO_ROWS.map((r, i) => {
        const k = prog(t, 3.2 + i * 0.6, 3.6 + i * 0.6, ARRIVE);
        return (
          <div key={r} style={{position: 'absolute', left: 72, top: 1018 + i * 68, display: 'flex', alignItems: 'center', gap: 22, ...rise(k)}}>
            <Mark ok={false} k={k} size={46} />
            <div style={big(44, C.mid)}>{r}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1190, width: ROW_W, boxSizing: 'border-box', borderLeft: `6px solid ${AMBER}`, background: 'rgba(5,5,5,0.94)', padding: '12px 22px', ...line(30), fontWeight: 600, lineHeight: 1.25, textWrap: 'balance', ...rise(prog(t, 4.6, 5, ARRIVE))}}>
        Nama atau IC tak sama? Perlu surat pengesahan asal dari syarikat.
      </div>
      <Src text="SOALAN LAZIM eGUMIS" y={1326} k={prog(t, 4.8, 5.2)} />
    </>
  );
};

// ---------- W09: two checks, then the payment ----------
const NODES = [
  {x: 96, label: 'SEMAKAN 1', at: 0.4},
  {x: 424, label: 'SEMAKAN 2', at: 1.2},
  {x: 752, label: 'BAYARAN', at: 2.0},
];
const TRACK_Y = 680;
export const Pay: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const fill = 328 * prog(t, 0.7, 1.2, CAMERA) + 328 * prog(t, 1.5, 2.0, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: 96, top: TRACK_Y - 3, width: 656, height: 6, background: C.line}} />
      <div style={{position: 'absolute', left: 96, top: TRACK_Y - 3, width: fill, height: 6, background: AMBER}} />
      {NODES.map((n) => {
        const k = prog(t, n.at, n.at + 0.35, ARRIVE);
        return (
          <React.Fragment key={n.label}>
            <div style={{position: 'absolute', left: n.x - 26, top: TRACK_Y - 26, width: 52, height: 52, borderRadius: '50%', boxSizing: 'border-box', border: `4px solid ${k > 0.5 ? AMBER : C.dim}`, background: C.bg}} />
            <div style={{position: 'absolute', left: n.x - 15, top: TRACK_Y - 15, width: 30, height: 30, borderRadius: '50%', background: AMBER, transform: `scale(${k})`}} />
            <div style={{position: 'absolute', left: n.x - 24, top: TRACK_Y + 50, ...big(38, k > 0.5 ? C.ink : C.mid)}}>{n.label}</div>
          </React.Fragment>
        );
      })}
      <DocZoom
        id={id}
        src="wang/faq_notif.png"
        view={{x: 0, y: 830, w: W, h: 400}}
        keys={[{t: 0, cx: 677, cy: 430, s: 0.8}]}
        tilt={0}
        marks={[
          {t: 2.4, x: 990, y: 570, w: 58, h: 46}, // 30
          {t: 2.7, x: 93, y: 624, w: 195, h: 46}, // hari bekerja
        ]}
        credit=""
      />
      <Src text="NOTIFIKASI YANG AKAN DITERIMA, SOALAN LAZIM eGUMIS" y={1246} k={prog(t, 0.4, 0.8)} />
    </>
  );
};

// ---------- W10: where the RM13b sits, and the four rules ----------
const BAR_X = 72;
const BAR_Y = 744;
const BAR_H = 88;
const LEFT_W = 450; // 7 of 13 units of 836
const RIGHT_W = 386; // 6 of 13
export const Rules: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const g = prog(t, 0.4, 1.2, CAMERA);
  const gap = 4 * g;
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 696, ...K, color: C.ink, opacity: prog(t, 0.1, 0.5)}}>PECAHAN TERAKHIR KAMI JUMPA: LEBIH RM13 BILION, 31 JAN</div>
      <div style={{position: 'absolute', left: BAR_X, top: BAR_Y, width: LEFT_W * g - gap, height: BAR_H, background: AMBER}} />
      <div style={{position: 'absolute', left: BAR_X + LEFT_W * g, top: BAR_Y, width: Math.max(0, RIGHT_W * g - gap), height: BAR_H, background: PAPER}} />
      <div style={{position: 'absolute', left: 72, top: 860, width: 372, ...rise(prog(t, 1.2, 1.7, ARRIVE))}}>
        <div style={{...big(70, AMBER), letterSpacing: -2}}>Kira-kira RM7 bilion</div>
        <div style={{...K, marginTop: 14}}>DALAM AKAUN AMANAH</div>
      </div>
      <div style={{position: 'absolute', left: BAR_X + LEFT_W + 14, top: 860, width: RIGHT_W - 14, ...rise(prog(t, 1.7, 2.2, ARRIVE))}}>
        <div style={{...big(66, PAPER), letterSpacing: -2}}>Selebihnya</div>
        <div style={{...K, letterSpacing: 1, marginTop: 14}}>AKAUN HASIL DISATUKAN KERAJAAN, LEPAS 10 TAHUN TAK DITUNTUT</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1124, width: ROW_W, boxSizing: 'border-box', ...card, borderColor: AMBER, padding: '12px 24px', ...line(32), ...rise(prog(t, 2.6, 3.1, ARRIVE))}}>JANM kata tetap dibayar kalau dituntut.</div>
      <Src text="AKAUNTAN NEGARA VIA RTM, 7 MAC 2026; SOALAN LAZIM eGUMIS" y={1216} k={prog(t, 3.2, 3.6)} />
    </>
  );
};

// ---------- W11: JANM's own FAQ, question 6 ----------
export const Agent: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <DocZoom
        id={id}
        src="wang/faq_ejen.png"
        view={{x: 0, y: 610, w: W, h: 680}}
        keys={[
          {t: 0, cx: 681, cy: 680, s: 0.84},
          {t: 4.2, cx: 672, cy: 720, s: 0.88},
        ]}
        moveS={3.4}
        tilt={0}
        marks={[
          {t: 1.0, x: 807, y: 805, w: 240, h: 46}, // tidak pernah
          {t: 1.5, x: 93, y: 860, w: 954, h: 45}, // melantik mana-mana syarikat/firma atau individu
          {t: 2.0, x: 93, y: 915, w: 255, h: 45}, // sebagai ejen
        ]}
        credit=""
      />
      <Src text={CREDIT} y={1306} k={prog(t, 0.4, 0.8)} />
    </>
  );
};

// ---------- W12: the reveal, Sijil Faraid is not a Surat Kuasa Mentadbir ----------
export const FARAID_HIT = 0.5;
export const FARAID_SWEEP2 = 3.9;
export const Faraid: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <DocZoom
        id={id}
        src="wang/faq_faraid.png"
        view={{x: 0, y: 610, w: W, h: 620}}
        keys={[
          {t: 0, cx: 649, cy: 1905, s: 0.9},
          {t: 3.8, cx: 649, cy: 1252, s: 0.9},
        ]}
        moveS={1.8}
        tilt={0}
        marks={[
          {t: FARAID_HIT, x: 255, y: 1860, w: 675, h: 45}, // Sijil Faraid adalah bukan Surat Kuasa
          {t: FARAID_HIT + 0.3, x: 93, y: 1915, w: 189, h: 45}, // Mentadbir.
          {t: FARAID_SWEEP2, x: 92, y: 1094, w: 794, h: 46}, // 5. Surat Kuasa Mentadbir harta pusaka yang
          {t: FARAID_SWEEP2 + 0.4, x: 92, y: 1364, w: 894, h: 46}, // mengandungi maklumat WTD dalam senarai harta
        ]}
        credit=""
      />
      <Src text={CREDIT} y={1244} k={prog(t, 0.4, 0.8)} />
      <div style={{position: 'absolute', left: 72, top: 1290, width: 830, ...rise(prog(t, 5.0, 5.4, ARRIVE))}}>
        <div style={{...K, color: AMBER}}>DIKELUARKAN OLEH</div>
        <div style={{...line(36), marginTop: 8, lineHeight: 1.18}}>Mahkamah Tinggi, Amanah Raya, JKPTG, Pejabat Daerah Sabah atau Sarawak</div>
      </div>
    </>
  );
};

// ---------- W13: the 2024 note that today's FAQ does not carry ----------
export const Small: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 596, ...K, color: C.ink, opacity: prog(t, 0, 0.4)}}>DOKUMEN JANM PERLIS, JUN 2024</div>
      <DocZoom
        id={id}
        src="wang/doc2024.png"
        view={{x: 0, y: 636, w: W, h: 240}}
        keys={[{t: 0, cx: 888, cy: 1650, s: 0.78}]}
        tilt={0}
        marks={[
          {t: 0.7, x: 955, y: 1602, w: 251, h: 28}, // sehingga RM2,000
          {t: 1.2, x: 217, y: 1639, w: 393, h: 28}, // kuasa mentadbir kelonggaran
        ]}
        credit=""
      />
      <div style={{position: 'absolute', left: 72, top: 906, width: ROW_W, ...rise(prog(t, 2.4, 2.8, ARRIVE))}}>
        <div style={{...K, color: C.ink}}>SOALAN LAZIM eGUMIS, 3 NOV 2026</div>
        <div style={{...big(66, AMBER), marginTop: 8, letterSpacing: -1.5}}>Kelonggaran ni tak disebut.</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1070, ...rise(prog(t, 3.6, 4.0, ARRIVE))}}>
        <div style={{...K, color: C.ink}}>TANYA DULU</div>
        <div style={{...big(112), letterSpacing: -3, marginTop: 6}}>03-8000 8600</div>
        <div style={{...K, marginTop: 8}}>TALIAN eGUMIS</div>
      </div>
    </>
  );
};

// ---------- W14: the card to screenshot ----------
const RECAP = ['Semak: eGUMIS, nombor IC', 'Tuntut: IC, penyata bank', 'Duit arwah: Surat Kuasa Mentadbir'];
const ROW_H = 190;
export const Recap: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kCard = prog(t, 0, 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', left: 72, top: 620, width: ROW_W, height: 780, boxSizing: 'border-box', border: `4px solid ${AMBER}`, background: 'rgba(5,5,5,0.96)', ...rise(kCard)}}>
      <div style={{position: 'absolute', left: 32, top: 30, fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 6, color: AMBER}}>SIMPAN</div>
      <div style={{position: 'absolute', left: 32, right: 32, top: 90, height: 2, background: C.line}} />
      {RECAP.map((r, i) => {
        const k = prog(t, 0.3 + i * 0.6, 0.7 + i * 0.6, ARRIVE);
        const cut = r.indexOf(':') + 1;
        return (
          <div key={r} style={{position: 'absolute', left: 32, right: 32, top: 106 + i * ROW_H, height: ROW_H - 12, display: 'flex', alignItems: 'center', gap: 26, ...rise(k)}}>
            <div style={{...big(104, AMBER), width: 62, textAlign: 'center', letterSpacing: -2}}>{i + 1}</div>
            <div style={{...big(54), fontWeight: 700, lineHeight: 1.08, letterSpacing: -1, flex: 1}}>
              <span style={{color: AMBER}}>{r.slice(0, cut)}</span>
              {r.slice(cut)}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 32, right: 32, top: 680, height: 2, background: C.line}} />
      <div style={{position: 'absolute', left: 32, top: 708, ...K, color: C.ink, opacity: prog(t, 2.2, 2.6)}}>PERCUMA. JANM TAK LANTIK EJEN.</div>
    </div>
  );
};

// ---------- W15: the premise above the question ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 440, width: COL_W, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      Menteri kata pemilik susah dikesan. eGUMIS dah bersambung dengan MyGOV sejak 22 Januari.
    </div>
  );
};

// ---------- cover: a tilted phone on the real search page ----------
const PHONE_W = 380;
const PHONE_H = 760;
const PHONE_X = 610; // left edge
const PHONE_Y = 436; // below the series tag the engine hangs at top right (y 258 to 475)
const BAR_PX = 84; // browser chrome inside the screen
const PAGE_SCALE = (PHONE_W - 6 - 28) / 1170; // search.png fitted to the screen width
const PAGE_SHIFT = 100 * PAGE_SCALE; // page scrolled past the phone/e-mail lines
const FIELD = {x: 61, y: 1317, w: 897, h: 101}; // the No. Pengenalan box in search.png pixels

const Phone: React.FC = () => (
  <div style={{position: 'absolute', left: PHONE_X, top: PHONE_Y, width: PHONE_W, height: PHONE_H, boxSizing: 'border-box', transform: 'rotate(7deg)', borderRadius: 58, background: '#0D0D0C', border: '3px solid #3A3935', boxShadow: '0 40px 90px rgba(0,0,0,0.85), 0 0 120px rgba(255,176,0,0.18)', WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)'}}>
    <div style={{position: 'absolute', left: 14, right: 14, top: 14, bottom: 14, borderRadius: 46, overflow: 'hidden', background: '#FFFFFF'}}>
      <div style={{position: 'relative', height: BAR_PX, background: '#F1F1EF'}}>
        <div style={{position: 'absolute', left: 20, right: 20, top: 26, height: 48, borderRadius: 24, background: '#DAD9D5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 24, color: '#1E1E1C'}}>egumis.anm.gov.my</div>
      </div>
      <Img src={staticFile('wang/search.png')} style={{display: 'block', width: '100%', marginTop: -PAGE_SHIFT}} />
      <div style={{position: 'absolute', left: FIELD.x * PAGE_SCALE - 6, top: BAR_PX + (FIELD.y - 100) * PAGE_SCALE - 6, width: FIELD.w * PAGE_SCALE + 12, height: FIELD.h * PAGE_SCALE + 12, boxSizing: 'border-box', border: `4px solid ${AMBER}`, boxShadow: '0 0 28px rgba(255,176,0,0.7)'}} />
    </div>
  </div>
);

export const WangCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 48% 30% at 76% 50%, rgba(255,176,0,0.2), transparent 70%)'}} />
    <Phone />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 690, display: 'inline-block', background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px', textTransform: 'uppercase'}}>Dewan Rakyat, 3 Nov 2026</div>
    <div style={{position: 'absolute', left: 72, top: 758, width: 520, ...big(100), letterSpacing: -2.5, wordSpacing: 8, lineHeight: 0.98}}>Duit awak dalam ni?</div>
    <div style={{position: 'absolute', left: 54, top: 1190, display: 'inline-block', background: AMBER, padding: '0 18px 8px'}}>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -6, color: C.bg}}>RM14 BILION</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1378, ...big(56), fontWeight: 700, letterSpacing: -1.2, wordSpacing: 6}}>Semak guna nombor IC</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
