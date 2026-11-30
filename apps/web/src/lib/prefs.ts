import { useSyncExternalStore } from 'react';

/** "Show map" preference (on by default), stored in this browser only. */
const KEY = 'nr-show-map';
const EVENT = 'nr:show-map';
const read = () => {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
};
let cache = read();

export function useMapEnabled(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(
    (cb) => {
      window.addEventListener(EVENT, cb);
      return () => window.removeEventListener(EVENT, cb);
    },
    () => cache,
    () => true,
  );
  return [
    on,
    (next) => {
      cache = next;
      try {
        localStorage.setItem(KEY, next ? 'on' : 'off');
      } catch {
        /* storage blocked: applies for this visit */
      }
      window.dispatchEvent(new Event(EVENT));
    },
  ];
}
