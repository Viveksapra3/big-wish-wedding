import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

const storageKey = 'bigWishHomeIntroCompleted';

interface HomeIntroContextValue {
  completed: boolean;
  markCompleted: () => void;
  reset: () => void;
}

const HomeIntroContext = createContext<HomeIntroContextValue | null>(null);

export function HomeIntroProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState(
    () => window.sessionStorage.getItem(storageKey) === 'true'
  );

  const markCompleted = useCallback(() => {
    window.sessionStorage.setItem(storageKey, 'true');
    setCompleted(true);
  }, []);

  const reset = useCallback(() => {
    window.sessionStorage.removeItem(storageKey);
    setCompleted(false);
  }, []);

  const value = useMemo(
    () => ({ completed, markCompleted, reset }),
    [completed, markCompleted, reset]
  );

  return <HomeIntroContext.Provider value={value}>{children}</HomeIntroContext.Provider>;
}

export function useHomeIntro() {
  const context = useContext(HomeIntroContext);
  if (!context) {
    throw new Error('useHomeIntro must be used within a HomeIntroProvider');
  }
  return context;
}
