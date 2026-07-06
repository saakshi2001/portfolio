"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type SkillContextValue = {
  selectedSkill: string | null;
  setSelectedSkill: (skill: string | null) => void;
};

const SkillContext = createContext<SkillContextValue | undefined>(undefined);

export function SkillProvider({ children }: { children: ReactNode }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  return <SkillContext.Provider value={{ selectedSkill, setSelectedSkill }}>{children}</SkillContext.Provider>;
}

export function useSkillHighlight() {
  const ctx = useContext(SkillContext);
  if (!ctx) throw new Error("useSkillHighlight must be used within SkillProvider");
  return ctx;
}
