import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CARD} from './data';

// FOKUS MediAsas, Hero A: an ink-line plastic medical card (new family, 16 Nov 2026). Front: the plan's name and the honesty
// line. Back: an age toggle and three rows; the two numbers that change at 60 roll together when the toggle moves.
// No BNM logo, no card number, no fake member details: ILUSTRASI PAKSI, BUKAN KAD SEBENAR.

const AMBER = BRAND.accent;
const PAPER = '#D8D6CF';
export const CARD_W = 850;
export const CARD_H = 576; // +40 px (v2) so the last row clears the honesty line

/**
 * A rolling figure with thousands commas: `value` (continuous) is the leading part, followed by `zeros` fixed zeros,
 * e.g. value 100 -> 150 with zeros 3 reads RM100,000 -> RM150,000. Same odometer carry as components/motion/RollingNumber.
 */
export const RollGrouped: React.FC<{value: number; digits: number; zeros: number; size: number; color?: string}> = ({value, digits, zeros, size, color = AMBER}) => {
  const v = Math.max(0, value);
  const lead = Math.ceil(v - 1e-9).toString().length; // a wheel shows as soon as it starts to turn in (9.5 -> "0.5" of a ten)
  const cell = (d: React.ReactNode, key: string) => (
    <div key={key} style={{height: size, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 14%, black 86%, transparent)'}}>
      {d}
    </div>
  );
  const glyph = (s: string) => <div style={{height: size, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color, textAlign: 'center', fontVariantNumeric: 'tabular-nums'}}>{s}</div>;
  const parts: React.ReactNode[] = [];
  for (let p = digits - 1; p >= 0; p--) {
    if (p >= lead && p > 0) continue; // leading zeros hidden
    const unit = 10 ** p;
    const wheel = (Math.floor(v / unit) % 10) + Math.max(0, (v % unit) - (unit - 1));
    parts.push(
      cell(
        <div style={{transform: `translateY(${-wheel * size}px)`}}>
          {Array.from({length: 11}, (_, d) => (
            <React.Fragment key={d}>{glyph(String(d % 10))}</React.Fragment>
          ))}
        </div>,
        `w${p}`,
      ),
    );
    if ((p + zeros) % 3 === 0 && p + zeros > 0) parts.push(<React.Fragment key={`c${p}`}>{glyph(',')}</React.Fragment>);
  }
  for (let q = zeros - 1; q >= 0; q--) {
    parts.push(<React.Fragment key={`z${q}`}>{glyph('0')}</React.Fragment>);
    if (q % 3 === 0 && q > 0) parts.push(<React.Fragment key={`zc${q}`}>{glyph(',')}</React.Fragment>);
  }
  return <div style={{display: 'inline-flex', alignItems: 'flex-start'}}>{parts}</div>;
};

const shell: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 30,
  border: `3px solid ${PAPER}`,
  background: 'linear-gradient(160deg, #1d1d1b 0%, #0c0c0b 70%)',
  boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
  overflow: 'hidden',
  backfaceVisibility: 'hidden',
};

/** The front: plan name, a drawn plus, the honesty line. `honesty` false when the card is shown small (the label goes outside). */
export const CardFront: React.FC<{honesty?: boolean}> = ({honesty = true}) => (
  <div style={shell}>
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 26, background: AMBER}} />
    <div style={{position: 'absolute', left: 56, top: 92, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: '#A9A8A2'}}>{CARD.kind}</div>
    <div style={{position: 'absolute', left: 52, top: 140, fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -2.5, color: C.ink}}>MediAsas</div>
    <div style={{position: 'absolute', left: 56, top: 250, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, letterSpacing: -1, color: AMBER}}>Teras</div>
    {/* drawn plus, outline only */}
    <svg width={150} height={150} style={{position: 'absolute', right: 60, top: 88}}>
      <path d="M52 8 H98 V52 H142 V98 H98 V142 H52 V98 H8 V52 H52 Z" fill="none" stroke={PAPER} strokeWidth={5} strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 56, right: 56, top: 400, height: 2, background: '#3A3A37'}} />
    {honesty ? <div style={{position: 'absolute', left: 56, top: 448, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: '#A9A8A2'}}>{CARD.honesty}</div> : null}
  </div>
);

const Row: React.FC<{label: string; k: number; children: React.ReactNode; top: number}> = ({label, k, children, top}) => (
  <div style={{position: 'absolute', left: 48, right: 48, top, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, color: '#A9A8A2', textTransform: 'uppercase'}}>{label}</div>
    <div style={{marginTop: 8, display: 'flex', alignItems: 'flex-start', gap: 6}}>{children}</div>
  </div>
);

const Rm: React.FC<{size: number}> = ({size}) => <span style={{fontFamily: SANS, fontWeight: 800, fontSize: size * 0.55, lineHeight: 1, color: AMBER, marginTop: size * 0.06}}>RM</span>;

/** The back: toggle (age60 = 0 under 60, 1 = 60 and above), rows fading in by rowK, the numbers rolling with age60. */
export const CardBack: React.FC<{age60: number; rowK: number[]}> = ({age60, rowK}) => {
  const SZ = 66;
  const knobX = 6 + age60 * 238;
  return (
    <div style={{...shell, transform: 'rotateY(180deg)'}}>
      {/* toggle */}
      <div style={{position: 'absolute', left: 48, top: 34, display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: '#A9A8A2'}}>UMUR</div>
        <div style={{position: 'relative', width: 488, height: 62, borderRadius: 31, border: `2px solid #3A3A37`, background: '#090908'}}>
          <div style={{position: 'absolute', left: knobX, top: 5, width: 238, height: 48, borderRadius: 24, background: AMBER}} />
          {CARD.ages.map((a, i) => {
            const on = i === 0 ? 1 - age60 : age60;
            return (
              <div key={a} style={{position: 'absolute', left: 6 + i * 238, top: 5, width: 238, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: on > 0.5 ? C.bg : C.ink}}>
                {a}
              </div>
            );
          })}
        </div>
      </div>
      <Row label={CARD.rows[0].label} k={rowK[0]} top={126}>
        <Rm size={SZ} />
        <RollGrouped value={CARD.rows[0].lo + (CARD.rows[0].hi - CARD.rows[0].lo) * age60} digits={3} zeros={3} size={SZ} />
      </Row>
      <Row label={CARD.rows[1].label} k={rowK[1]} top={256}>
        <Rm size={SZ} />
        <RollGrouped value={CARD.rows[1].lo + (CARD.rows[1].hi - CARD.rows[1].lo) * age60} digits={2} zeros={2} size={SZ} />
        <span style={{alignSelf: 'flex-end', marginLeft: 14, marginBottom: 8, fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: '32px', color: C.ink, whiteSpace: 'nowrap'}}>{CARD.rows[1].per}</span>
      </Row>
      <Row label={CARD.life.label} k={rowK[2]} top={386}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: SZ * 0.8, lineHeight: 1, color: C.ink}}>{CARD.life.value}</div>
      </Row>
      <div style={{position: 'absolute', right: 48, top: 520, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, color: '#77756f'}}>{CARD.honesty}</div>
    </div>
  );
};

/** The whole card: flip 0 = front, 1 = back (turns about its vertical axis); turn = extra degrees about the same axis (slow idle turn). */
export const MedCard: React.FC<{flip: number; age60: number; rowK: number[]; left: number; top: number; scale?: number; tilt?: number; o?: number; small?: boolean; turn?: number}> = ({flip, age60, rowK, left, top, scale = 1, tilt = 0, o = 1, small, turn = 0}) => (
  <div style={{position: 'absolute', left, top, width: CARD_W, height: CARD_H, opacity: o, perspective: 2200, transform: `scale(${scale}) rotate(${tilt}deg)`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip * 180 + turn}deg)`}}>
      <CardFront honesty={!small} />
      <CardBack age60={age60} rowK={rowK} />
    </div>
  </div>
);
