import { describe, expect, it } from 'vitest';
import { canCompare, toggleMarket, isStale } from '@/features/settings';
describe('market comparison',()=>{it('requires between 2 and 4 distinct markets',()=>{expect(canCompare(['a'])).toBe(false);expect(canCompare(['a','b'])).toBe(true);expect(canCompare(['a','b','c','d'])).toBe(true);expect(canCompare(['a','b','c','d','e'])).toBe(false);expect(canCompare(['a','a'])).toBe(false);});it('does not add a fifth market',()=>{expect(toggleMarket(['a','b','c','d'],'e')).toEqual(['a','b','c','d']);});});
describe('data freshness',()=>{const time='2026-11-14T00:00:00Z';const base=Date.parse(time);it('marks mandi records stale after 2 days',()=>{expect(isStale('mandi',time,base+48*3600000)).toBe(false);expect(isStale('mandi',time,base+48*3600000+1)).toBe(true);});it('marks observations stale after 3 hours',()=>{expect(isStale('observation',time,base+3*3600000)).toBe(false);expect(isStale('observation',time,base+3*3600000+1)).toBe(true);});it('marks forecasts stale after 12 hours',()=>{expect(isStale('forecast',time,base+12*3600000)).toBe(false);expect(isStale('forecast',time,base+12*3600000+1)).toBe(true);});});

import { mspSeed } from '@/services/api/msp-seed';
import { test as t2, expect as e2 } from 'vitest';
t2('wheat MSP 2026-27 is Rs 2585 and wheat is rabi only', () => {
  e2(mspSeed.find(x => x.crop === 'wheat' && x.marketing_year === '2026-27')?.amount).toBe('2585');
  e2(mspSeed.filter(x => x.crop === 'wheat').every(x => x.season === 'rabi')).toBe(true);
});
