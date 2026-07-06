"use client";

import { useEffect, useRef } from "react";
import { skillGroups, projects, experience } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";
import { useSkillHighlight } from "@/lib/skill-context";
import { stackMatches, textContainsSkill } from "@/lib/skill-match";
import { RevealSection } from "./RevealSection";

const NO_MATCH_AUTO_CLEAR_MS = 4000;

export function Skills() {
  const { persona } = usePersona();
  const { selectedSkill, setSelectedSkill } = useSkillHighlight();
  const clearTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (clearTimeoutRef.current) clearTimeout(clearTimeoutRef.current);
    };
  }, []);

  const sorted = [...skillGroups].sort((a, b) => {
    if (!persona) return 0;
    const aMatch = a.personas.includes(persona) ? 0 : 1;
    const bMatch = b.personas.includes(persona) ? 0 : 1;
    return aMatch - bMatch;
  });

  const handleSkillClick = (skill: string) => {
    if (clearTimeoutRef.current) {
      clearTimeout(clearTimeoutRef.current);
      clearTimeoutRef.current = null;
    }

    if (selectedSkill === skill) {
      setSelectedSkill(null);
      return;
    }
    setSelectedSkill(skill);

    const matchedProject = projects.find((p) => p.stack.some((s) => stackMatches(skill, s)));
    if (matchedProject) {
      document.getElementById(`project-${matchedProject.slug}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const matchedExperience = experience.find((e) => e.bullets.some((b) => textContainsSkill(b, skill)));
    if (matchedExperience) {
      document.getElementById(`experience-${matchedExperience.slug}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Skill isn't tied to any project or experience bullet — clear the
    // selection automatically so the highlight doesn't linger forever.
    clearTimeoutRef.current = setTimeout(() => {
      setSelectedSkill(null);
      clearTimeoutRef.current = null;
    }, NO_MATCH_AUTO_CLEAR_MS);
  };

  return (
    <RevealSection id="skills">
      <h2 className="section-title">Technical Skills</h2>
      <p className="mono mb-8" style={{ color: "#8f8775", fontSize: 12.5 }}>
        Click a skill to see where it shows up in my projects and experience.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {sorted.map((group) => {
          const highlighted = !persona || group.personas.includes(persona);
          return (
            <div key={group.category}>
              <p
                className="mono mb-3"
                style={{ color: "#ada48f", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}
              >
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleSkillClick(skill)}
                    className={`skill-chip mono ${highlighted ? "" : "dim"} ${selectedSkill === skill ? "active" : ""}`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </RevealSection>
  );
}
