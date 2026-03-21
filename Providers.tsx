"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// ─── Language Context ─────────────────────────────────────────────
type Lang = "bn" | "en";

interface LangContextType {
  lang: Lang;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextType>({
  lang: "bn",
  toggleLang: () => {},
});

export const useLanguage = () => useContext(LangContext);

// ─── Providers Wrapper ────────────────────────────────────────────
export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("bn");

  const toggleLang = () => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  };

  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}
