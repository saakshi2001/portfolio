"use client";

import { useEffect } from "react";
import { Persona } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";

export function RoleSync({ role }: { role: Persona }) {
  const { setPersona } = usePersona();

  useEffect(() => {
    setPersona(role, "url");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role]);

  return null;
}
