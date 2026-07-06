"use client";

import { experience } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";
import { useSkillHighlight } from "@/lib/skill-context";
import { highlightSegments, textContainsSkill } from "@/lib/skill-match";
import { RevealSection } from "./RevealSection";

export function Experience() {
  const { persona } = usePersona();
  const { selectedSkill } = useSkillHighlight();

  const sorted = [...experience].sort((a, b) => {
    if (!persona) return 0;
    const aMatch = a.personas.includes(persona) ? 0 : 1;
    const bMatch = b.personas.includes(persona) ? 0 : 1;
    return aMatch - bMatch;
  });

  return (
    <RevealSection id="experience">
      <h2 className="section-title">Work Experience</h2>
      <div className="flex flex-col gap-10">
        {sorted.map((item) => {
          const isTarget = !!selectedSkill && item.bullets.some((b) => textContainsSkill(b, selectedSkill));
          return (
            <div key={item.slug} id={`experience-${item.slug}`} className={`timeline-item ${isTarget ? "timeline-item-active" : ""}`}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <h3 style={{ color: "#f4efe4", fontWeight: 700, fontSize: 16 }}>
                  {item.role} <span style={{ color: "#4fd6c4" }}>&middot; {item.company}</span>
                </h3>
                <span className="mono" style={{ color: "#cbc3b3", fontSize: 13 }}>
                  {item.dates}
                </span>
              </div>
              <p className="mb-3" style={{ color: "#cbc3b3", fontSize: 14 }}>
                {item.location}
              </p>
              <ul className="list-disc space-y-1.5 pl-5" style={{ color: "#b9b2a2", fontSize: 14, lineHeight: 1.8 }}>
                {item.bullets.map((b, i) => (
                  <li key={i}>
                    {selectedSkill
                      ? highlightSegments(b, selectedSkill).map((seg, j) =>
                          seg.match ? (
                            <mark key={j} className="skill-mark">
                              {seg.text}
                            </mark>
                          ) : (
                            <span key={j}>{seg.text}</span>
                          )
                        )
                      : b}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </RevealSection>
  );
}
