"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { NavbarItem } from "./desktop/types";

type JournalNavigation = {
  pathname: string;
  items: NavbarItem[];
  logoImage?: string;
};

const JournalNavigationContext = createContext<JournalNavigation | null>(null);
const SetJournalNavigationContext = createContext<Dispatch<SetStateAction<JournalNavigation | null>> | null>(null);

export function JournalNavigationProvider({ children }: { children: ReactNode }) {
  const [navigation, setNavigation] = useState<JournalNavigation | null>(null);

  return (
    <SetJournalNavigationContext.Provider value={setNavigation}>
      <JournalNavigationContext.Provider value={navigation}>
        {children}
      </JournalNavigationContext.Provider>
    </SetJournalNavigationContext.Provider>
  );
}

export function useJournalNavigation() {
  return useContext(JournalNavigationContext);
}

export function useSetJournalNavigation() {
  const setNavigation = useContext(SetJournalNavigationContext);
  if (!setNavigation) throw new Error("JournalNavigationProvider is missing");
  return setNavigation;
}
