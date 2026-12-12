import React from 'react';
import {INDIA} from './data';
import {CommunityPage} from './Cards';

// Same page for every community (equal seconds, three cards, one real slide for the rest).
export const IndiaScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => <CommunityPage t={t} a={a} b={b} tab={3} c={INDIA} />;
