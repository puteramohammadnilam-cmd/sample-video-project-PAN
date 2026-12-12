import React from 'react';
import {C} from '../../lib/theme';
import {Kicker, Say, wordsK} from './ui';

/** Kicker plus the scene's hot headline (word by word), shared by the gambaran scenes. */
export const Head: React.FC<{t: number; a: number; kicker: string; text: string; hot: string[]; start?: number; wps?: number; top?: number}> = ({t, a, kicker, text, hot, start = 0.3, wps = 3.6, top = 330}) => (
  <>
    <Kicker text={kicker} t={t} s={a} />
    <Say text={text} top={top} k={wordsK(t, a + start, text, wps)} size={48} weight={800} hot={hot} color={C.ink} />
  </>
);
