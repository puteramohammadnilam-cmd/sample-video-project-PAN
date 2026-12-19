import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo} from 'remotion';
import {CAMERA, prog} from '../../../lib/motion';
import {FPS} from '../../../lib/theme';
import {FollowPill} from '../../../components/silent/Follow';
import {amber, asset, blue, bold, label, Note, reveal} from '../airperakv2/Layout';
import {Plant} from '../airperakv2/Plant';
import {Tanks} from '../airperakv2/Tanks';
import {Atlas, Source} from './Atlas';

type Shot = React.FC<{t: number}>;
export const Opening: Shot = ({t}) => <Atlas view="open" t={t} />;
export const Muda: Shot = ({t}) => <Atlas view="muda" t={t} />;
export const Perak: Shot = ({t}) => <Atlas view="perak" t={t} />;
export const Districts: Shot = ({t}) => <Atlas view="districts" t={t} />;

const Speech: React.FC<{t: number; last?: boolean}> = ({t, last}) => (
  <>
    <div style={{position: 'absolute', left: 88, top: 342, ...label, color: amber}}>GOMBAK, SELANGOR</div>
    <div style={{position: 'absolute', left: 86, top: 395, ...bold, fontSize: 74}}>Anwar Ibrahim</div>
    <div style={{position: 'absolute', left: 88, top: 482, fontSize: 36}}>Perdana Menteri</div>
    <OffthreadVideo
      src={asset('pm.mp4')}
      trimBefore={last ? Math.round(FPS * 14.05) : 0}
      volume={last ? (f) => (f < 0.24 * FPS ? 0 : 1) : 1}
      style={{position: 'absolute', top: 553, width: 1080, borderTop: '5px solid ' + amber}}
    />
    <Note t={t} top={1210} size={61}>
      {last ? (
        <>
          Anwar tidak menyebut <span style={{color: amber}}>tarikh baharu</span> dalam ucapannya.
        </>
      ) : (
        <>
          Projek air untuk Kerian dan Pulau Pinang akan <span style={{color: amber}}>dipercepat.</span>
        </>
      )}
    </Note>
    <Source>Berita RTM dan Pejabat Perdana Menteri, 12 Dis 2026</Source>
  </>
);
export const Announcement: Shot = ({t}) => <Speech t={t} />;
export const Answer: Shot = ({t}) => <Speech t={t} last />;

export const Demand: Shot = ({t}) => {
  const u = Math.min(t * 1.48, 11);
  return (
    <>
      <div style={{position: 'absolute', top: 478}}>
        <Tanks t={u} />
      </div>
      <AbsoluteFill style={{opacity: 'var(--copy,1)'}}>
        <div style={{position: 'absolute', left: 88, top: 365, ...bold, fontSize: 68}}>
          Penggunaan air sehari
        </div>
        <div style={{position: 'absolute', left: 92, top: 464, ...label, color: blue}}>JUTA LITER</div>

        {['2025', 'UNJURAN 2032'].map((s, i) => (
          <div
            key={s}
            style={{
              position: 'absolute',
              left: 162 + i * 440,
              width: 316,
              top: 731,
              textAlign: 'center',
              ...reveal(u - 0.2 - i * 3.2),
            }}
          >
            <span style={{...label, background: i ? amber : blue, color: '#050505', padding: '6px 12px'}}>
              {s}
            </span>
            <div
              style={{
                ...bold,
                fontSize: 103,
                textShadow: '0 4px 14px #001526',
                marginTop: 14,
                ...reveal(u - 2.5 - i * 3.1),
              }}
            >
              {i ? '1,100' : '865'}
            </div>
          </div>
        ))}
        <Note t={t - 4} top={1285} size={55}>
          Penggunaan harian dijangka meningkat sebanyak <span style={{color: amber}}>235 juta liter.</span>
        </Note>
        <Source>
          <span style={{color: amber}}>ILUSTRASI</span>　PBAPP, 24 Nov 2026
          <br />
          DIKIRA PAKSI
        </Source>
      </AbsoluteFill>
    </>
  );
};

export const Treatment: Shot = ({t}) => {
  const i = Math.min(2, Math.floor(t / 4));
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 375,
          width: 1080,
          height: 900,
          maskImage: 'linear-gradient(transparent,black 12%,black 87%,transparent)',
        }}
      >
        <Plant t={(t * 13) / 12} />
      </div>
      <AbsoluteFill style={{opacity: 'var(--copy,1)'}}>
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 345,
            ...label,
            color: i === 2 ? blue : amber,
            ...reveal(t - i * 4),
          }}
        >
          {['AIR MENTAH', 'LOJI RAWATAN AIR', 'AIR TERAWAT'][i]}
        </div>

        <Note t={t - i * 4} top={1230} size={59}>
          {
            [
              'Untuk Pulau Pinang pula, air Sungai Perak perlu dirawat dahulu.',
              'Perak merancang untuk membina loji khas bagi projek ini.',
              'Pulau Pinang bercadang membeli air terawat itu dari Perak.',
            ][i]
          }
        </Note>
        <Source>
          <span style={{color: amber}}>ILUSTRASI</span>　PBA Holdings, 12 Nov 2026, halaman 3 dan 4
        </Source>
      </AbsoluteFill>
    </>
  );
};

// Page 3, rows 3 and 2. Keep the quantity and unit together while the date is revealed.
export const Filing: Shot = ({t}) => {
  const push = prog(t, 0, 2.5, CAMERA);
  const shift = prog(t, 4.1, 6.5, CAMERA);
  const z = 1.71 + 0.68 * push + 0.65 * shift;
  const x = 287 - 51 * shift;
  const y = 442.5 - 14.2 * shift;
  return (
    <>
      <div style={{position: 'absolute', left: 88, top: 347, ...label, color: amber}}>
        CADANGAN PEMBELIAN AIR TERAWAT
      </div>
      <div style={{position: 'absolute', top: 432, left: 86, width: 836, ...bold, fontSize: 81}}>
        Pulau Pinang bercadang membeli
      </div>
      <div style={{position: 'absolute', left: 84, top: 642, ...bold}}>
        <div style={{fontSize: 111, letterSpacing: -3, color: amber}}>300 hingga 500</div>
        <div style={{fontSize: 65, marginTop: 6}}>juta liter sehari.</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 63,
          top: 912,
          width: 954,
          height: 222,
          overflow: 'hidden',
          background: '#fff',
        }}
      >
        <div
          style={{
            position: 'absolute',
            transformOrigin: '0 0',
            transform: `translate(${477 - x * z}px,${111 - y * z}px) scale(${z})`,
          }}
        >
          <Img src={asset('pba.png')} style={{width: 595.44, height: 841.68, display: 'block'}} />
          <div
            style={{
              position: 'absolute',
              left: 97,
              top: 435.6,
              width: 379 * prog(t, 0.65, 1.55),
              height: 13.9,
              opacity: 1 - prog(t, 3.6, 4.1),
              background: '#ffbe2599',
              mixBlendMode: 'multiply',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 97,
              top: 421.5,
              width: 278 * prog(t, 4.25, 5.22),
              height: 13.9,
              background: '#ffbe2599',
              mixBlendMode: 'multiply',
            }}
          />
        </div>
        <AbsoluteFill
          style={{background: 'linear-gradient(white 10%,transparent 38%,transparent 62%,white 90%)'}}
        />
        <AbsoluteFill
          style={{
            opacity: prog(t, 3.65, 4.08),
            background: `linear-gradient(white ${24 + 15 * shift}%,transparent ${27 + 14 * shift}%,transparent ${41 + 18 * shift}%,white ${43 + 18 * shift}%)`,
          }}
        />
      </div>
      <div style={{position: 'absolute', left: 86, top: 1200, ...reveal(t - 4.3)}}>
        <div style={{...bold, fontSize: 53}}>Sasaran mula membeli air</div>
        <div style={{...bold, fontSize: 113, color: amber, marginTop: 10}}>31 Mac 2032</div>
      </div>
      <Source>PBA Holdings, 12 Nov 2026, halaman 3</Source>
    </>
  );
};

export const Closing: Shot = ({t}) => (
  <>
    <Atlas view="end" t={t} />
    <AbsoluteFill style={{background: 'linear-gradient(transparent 10%,#000a 48%, transparent 76%)'}} />
    <div style={{position: 'absolute', left: 88, top: 528, ...label}}>SASARAN MULA MEMBELI AIR</div>
    <div style={{position: 'absolute', left: 84, top: 590, ...bold, fontSize: 118}}>31 Mac 2032</div>
    <Note t={t - 0.4} top={967} size={81}>
      <span style={{color: amber}}>Bilakah</span> kerajaan patut
      <br />
      mengumumkan
      <br />
      jadual terkini?
    </Note>
    <div style={{position: 'absolute', left: 96, top: 1358}}>
      <FollowPill t={t - 1.6} dur={4.9} floor />
    </div>
  </>
);
