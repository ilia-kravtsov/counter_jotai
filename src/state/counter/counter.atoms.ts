import { atom } from 'jotai';
import type { LastUpdated } from './counter.types';

export const countAtom = atom(0);
export const stepAtom = atom(1);
export const lastUpdatedAtom = atom<LastUpdated>(null);

export const incrementAtom = atom(null, (get, set) => {
  const step = get(stepAtom);
  set(countAtom, get(countAtom) + step);
  set(lastUpdatedAtom, 'increment');
});

export const decrementAtom = atom(null, (get, set) => {
  const step = get(stepAtom);
  set(countAtom, get(countAtom) - step);
  set(lastUpdatedAtom, 'decrement');
});

export const resetAtom = atom(null, (_, set) => {
  set(countAtom, 0);
  set(lastUpdatedAtom, 'reset');
});

export const setStepAtom = atom(null, (_, set, newStep: number) => {
  set(stepAtom, newStep);
});
