import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

// MOCKUP ONLY: before/after boards for the key-visual review (16 to 17 Oct 2026). Second 0 = sawit frames, second 1 = grid.

export const BOARD_W = 2400;
export const BOARD_H = 1500;
const AMBER = BRAND.accent;
const LABEL = '#A9A8A2';

const Title: React.FC<{text: string; sub: string}> = ({text, sub}) => (
  <div style={{position: 'absolute', left: 80, top: 50}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, letterSpacing: -1, color: C.ink}}>{text}</div>
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, color: LABEL, marginTop: 6}}>{sub}</div>
  </div>
);
const Tag: React.FC<{after?: boolean; children: React.ReactNode}> = ({after, children}) => (
  <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 4, color: after ? AMBER : LABEL, marginBottom: 12}}>{children}</div>
);
const Phone: React.FC<{src: string; label: string; after?: boolean}> = ({src, label, after}) => (
  <div>
    <Tag after={after}>{label}</Tag>
    <div style={{width: 500, height: 889, borderRadius: 24, overflow: 'hidden', boxShadow: `0 0 0 2px ${after ? AMBER : '#2A2A28'}`}}>
      <Img src={staticFile(`kvmock/${src}`)} style={{width: 500, height: 889, display: 'block'}} />
    </div>
  </div>
);
const Notes: React.FC<{items: [string, string][]; width: number}> = ({items, width}) => (
  <div style={{width, display: 'flex', flexDirection: 'column', gap: 18}}>
    {items.map(([n, text]) => (
      <div key={n} style={{display: 'flex', gap: 16, alignItems: 'flex-start'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.bg, background: AMBER, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 25, lineHeight: 1.35, color: C.ink}}>{text}</div>
      </div>
    ))}
  </div>
);

const FrameBoard: React.FC = () => (
  <AbsoluteFill style={{background: '#0E0E0D'}}>
    <Title text="Sawit RADAR, before and after" sub="Same facts, same map, same seconds (1.8 s and 8.4 s). Mockup only, engine unchanged." />
    <div style={{position: 'absolute', left: 80, top: 210, display: 'flex', gap: 28}}>
      <Phone src="before_open.png" label="BEFORE · 1.8 S" />
      <Phone src="after_open.png" label="AFTER · 1.8 S" after />
      <Phone src="before_map.png" label="BEFORE · 8.4 S" />
      <Phone src="after_map.png" label="AFTER · 8.4 S" after />
    </div>
    <div style={{position: 'absolute', left: 80, top: 1170, display: 'flex', gap: 60}}>
      <Notes
        width={1060}
        items={[
          ['3', 'Type floor: everything meant to be read is 28 px or more, labels 22 px. The attribution "Polis Indonesia, 14 Okt" is now legible on a phone.'],
          ['4', 'Amber budget: one amber hero per frame ("tiada" at 1.8 s, the "9" at 8.4 s). Chips, pins and hotspots go grey or dim.'],
          ['5', 'Declutter: no barcode, micro text or source pill. The 30-word summary becomes 11 words; the details stay in the card and caption.'],
        ]}
      />
      <Notes
        width={1060}
        items={[
          ['6', 'Sans 800 headline: three short lines at 88 px instead of mono caps. Mono is kept for the data layer: dates, labels, sources.'],
          ['7', 'One world per job: the map is HUD (the rubber stamp becomes a flat banner); paper stays for documents, like the "siapa cakap apa" card.'],
          ['', 'The luggage tag stays as the one branding prop. Fixes 1 and 2 (cover cards) are on the grid board.'],
        ]}
      />
    </div>
  </AbsoluteFill>
);

const BEFORE = ['c_spm', 'c_bungkusan', 'c_sawit', 'c_gst', 'c_pg', 'c_tutup', 'c_sarawak', 'c_najib', 'c_gurun'];
const AFTER = ['c_spm', 'n_bungkusan', 'n_sawit', 'n_gst', 'n_pg', 'c_tutup', 'n_sarawak', 'c_najib', 'n_gurun'];
const Grid: React.FC<{tiles: string[]; label: string; after?: boolean}> = ({tiles, label, after}) => (
  <div>
    <Tag after={after}>{label}</Tag>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 300px)', gap: 3, boxShadow: `0 0 0 2px ${after ? AMBER : '#2A2A28'}`}}>
      {tiles.map((t, i) => (
        <div key={i} style={{width: 300, height: 400, overflow: 'hidden', position: 'relative'}}>
          <Img src={staticFile(`kvmock/${t}.png`)} style={{position: 'absolute', left: 0, top: -67, width: 300, height: 533}} />
          {after && t.startsWith('n_') ? <div style={{position: 'absolute', left: 8, bottom: 8, fontFamily: MONO, fontSize: 16, color: C.bg, background: AMBER, padding: '2px 6px'}}>BARU</div> : null}
        </div>
      ))}
    </div>
  </div>
);
const GridBoard: React.FC = () => (
  <AbsoluteFill style={{background: '#0E0E0D'}}>
    <Title text="Profile grid, before and after" sub="Same 9 posts. 6 RADAR covers redesigned as cover cards; SPM, TUTUP and Najib kept as they were." />
    <div style={{position: 'absolute', left: 80, top: 210, display: 'flex', gap: 70}}>
      <Grid tiles={BEFORE} label="BEFORE" />
      <Grid tiles={AFTER} label="AFTER" after />
    </div>
    <div style={{position: 'absolute', left: 2050 - 80, top: 260}}>
      <Notes
        width={420}
        items={[
          ['1', 'A designed cover card added as the last 0.5 s of each RADAR (as FOKUS already does). Pick it in TikTok, so the video still opens on the headline.'],
          ['2', 'Each tile: 2 to 4 words or one number, plus one hero (map, parcel, receipt). Readable at thumbnail size; the 9 dark-map tiles stop blurring together.'],
          ['', 'Kicker in mono for the source and date, so trust cues stay visible on the grid.'],
        ]}
      />
    </div>
  </AbsoluteFill>
);

export const KV_BOARD_S = 2;
export const KvBoard: React.FC = () => {
  const {fps} = useVideoConfig();
  return (
    <>
      <Sequence durationInFrames={fps}>
        <FrameBoard />
      </Sequence>
      <Sequence from={fps} durationInFrames={fps}>
        <GridBoard />
      </Sequence>
    </>
  );
};
