import { createContext, useContext } from 'react';

interface NavActions {
  onNext: () => void;
  onReplay: () => void;
}

const NavCtx = createContext<NavActions>({ onNext: () => {}, onReplay: () => {} });

export const NavProvider = NavCtx.Provider;
export const useNav = () => useContext(NavCtx);
