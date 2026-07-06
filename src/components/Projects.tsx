"use client";

import { projects } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";
import { useSkillHighlight } from "@/lib/skill-context";
import { stackMatches } from "@/lib/skill-match";
import { RevealSection } from "./RevealSection";

export function Projects() {
  const { persona } = usePersona();
  const { selectedSkill } = useSkillHighlight();

  const filtered = persona ? projects.filter((p) => p.personas.includes(persona)) : projects;

  return (
    <RevealSection id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid grid grid-cols-1 gap-5 sm:grid-cols-2">
        {filtered.map((project, i) => {
          const isTarget = !!selectedSkill && project.stack.some((s) => stackMatches(selectedSkill, s));
          return (
            <div
              key={project.slug}
              id={`project-${project.slug}`}
              className={`project-card ${isTarget ? "project-card-active" : ""}`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="mono" style={{ color: "#f0a23a", fontSize: 11, letterSpacing: "0.1em" }}>
                  0{i + 1}
                </span>
                <div className="flex gap-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f4efe4" }}>{project.title}</h3>
                <span className="mono" style={{ color: "#cbc3b3", fontSize: 13 }}>
                  {project.dates}
                </span>
              </div>
              <p style={{ color: "#b9b2a2", lineHeight: 1.75, fontSize: 14, marginBottom: 14 }}>{project.blurb}</p>
              <ul style={{ color: "#ada48f", lineHeight: 1.8, fontSize: 13, marginBottom: 20 }} className="list-disc space-y-1 pl-5">
                {project.description.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span key={t} className={`tag ${selectedSkill && stackMatches(selectedSkill, t) ? "tag-active" : ""}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <p style={{ color: "#ada48f" }}>No projects tagged for this persona yet.</p>}
      </div>
    </RevealSection>
  );
}
