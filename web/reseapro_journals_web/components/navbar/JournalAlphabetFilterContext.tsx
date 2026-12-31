"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type JournalAlphabetFilterContextValue = {
  activeLetter: string;
  availableLetters: Set<string> | null;
  setActiveLetter: Dispatch<SetStateAction<string>>;
  setAvailableLetters: Dispatch<SetStateAction<Set<string> | null>>;
};

const JournalAlphabetFilterContext = createContext<JournalAlphabetFilterContextValue | null>(null);

export function JournalAlphabetFilterProvider({ children }: { children: ReactNode }) {
  const [activeLetter, setActiveLetter] = useState("All");
  const [availableLetters, setAvailableLetters] = useState<Set<string> | null>(null);

  return (
    <JournalAlphabetFilterContext.Provider
      value={{ activeLetter, availableLetters, setActiveLetter, setAvailableLetters }}
    >
      {children}
    </JournalAlphabetFilterContext.Provider>
  );
}

export function useJournalAlphabetFilter() {
  const context = useContext(JournalAlphabetFilterContext);
  if (!context) throw new Error("JournalAlphabetFilterProvider is missing");
  return context;
}
