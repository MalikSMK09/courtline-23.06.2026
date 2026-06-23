import { createContext, useContext } from 'react';

const AppReadyContext = createContext(false);

export function AppReadyProvider({ ready, children }) {
  return <AppReadyContext.Provider value={ready}>{children}</AppReadyContext.Provider>;
}

export function useAppReady() {
  return useContext(AppReadyContext);
}
