import { Persona } from "./data";

export const ROLE_SLUGS: Record<string, Persona> = {
  "software-engineer": "swe",
  "ai-engineer": "ai",
  "data-engineer": "data",
};

export const SLUG_BY_PERSONA: Record<Persona, string> = {
  swe: "software-engineer",
  ai: "ai-engineer",
  data: "data-engineer",
};

export function personaForSlug(slug: string): Persona | null {
  return ROLE_SLUGS[slug] ?? null;
}
