"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Persona } from "./data";

type PersonaSource = "manual" | "url";

type PersonaContextValue = {
  persona: Persona | null;
  source: PersonaSource;
  setPersona: (p: Persona | null, source?: PersonaSource) => void;
};

const PersonaContext = createContext<PersonaContextValue | undefined>(undefined);

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [persona, setPersonaState] = useState<Persona | null>(null);
  const [source, setSource] = useState<PersonaSource>("manual");

  const setPersona = (p: Persona | null, src: PersonaSource = "manual") => {
    setPersonaState(p);
    setSource(src);
  };

  return (
    <PersonaContext.Provider value={{ persona, source, setPersona }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error("usePersona must be used within PersonaProvider");
  return ctx;
}
