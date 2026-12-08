import { createContext, useContext, useState, type ReactNode } from 'react';

import { toggle } from './content';

type AreasState = { selected: string[]; toggleArea: (key: string) => void };

const AreasContext = createContext<AreasState | null>(null);

// Keeps the picked areas while you move between start screens. Saving them comes later.
export function AreasProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggleArea = (key: string) => setSelected((s) => toggle(s, key));
  return <AreasContext.Provider value={{ selected, toggleArea }}>{children}</AreasContext.Provider>;
}

export function useAreas(): AreasState {
  const ctx = useContext(AreasContext);
  if (!ctx) throw new Error('useAreas must be used inside AreasProvider');
  return ctx;
}
