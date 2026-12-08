import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { getAreas, putAreas } from '../api/client';
import { toggle } from './content';

// loading: first read from the server · saved: server has what you see · saving: a change is on its
// way · offline: the server didn't answer, so what you see is not saved.
export type SaveStatus = 'loading' | 'saved' | 'saving' | 'offline';

type AreasState = { selected: string[]; status: SaveStatus; toggleArea: (key: string) => void };

const AreasContext = createContext<AreasState | null>(null);

// One list of picked areas for the whole app (onboarding Areas screen and the Me screen),
// saved on the server (GET/PUT /me/areas).
export function AreasProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<SaveStatus>('loading');
  const latest = useRef(0); // only the newest save may set the status

  useEffect(() => {
    let alive = true;
    getAreas()
      .then((areas) => {
        if (alive) {
          setSelected(areas);
          setStatus('saved');
        }
      })
      .catch(() => alive && setStatus('offline'));
    return () => {
      alive = false;
    };
  }, []);

  const toggleArea = useCallback(
    (key: string) => {
      const next = toggle(selected, key);
      setSelected(next);
      setStatus('saving');
      const id = ++latest.current;
      putAreas(next)
        .then(() => id === latest.current && setStatus('saved'))
        .catch(() => id === latest.current && setStatus('offline'));
    },
    [selected],
  );

  return <AreasContext.Provider value={{ selected, status, toggleArea }}>{children}</AreasContext.Provider>;
}

export function useAreas(): AreasState {
  const ctx = useContext(AreasContext);
  if (!ctx) throw new Error('useAreas must be used inside AreasProvider');
  return ctx;
}

export function statusLabel(status: SaveStatus): string {
  return {
    loading: 'Loading…',
    saving: 'Saving…',
    saved: 'Saved',
    offline: "Not saved: can't reach the server",
  }[status];
}
