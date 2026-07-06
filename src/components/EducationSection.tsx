import { education, certifications, Certification } from "@/lib/data";
import { RevealSection } from "./RevealSection";

export function EducationSection() {
  return (
    <RevealSection id="education">
      <h2 className="section-title">Education</h2>

      <div className="mb-14 flex flex-col gap-7">
        {education.map((e) => (
          <div key={e.school} className="timeline-item">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 style={{ color: "#f4efe4", fontWeight: 700, fontSize: 16 }}>{e.school}</h3>
              <span className="mono" style={{ color: "#cbc3b3", fontSize: 13 }}>
                {e.dates}
              </span>
            </div>
            <p style={{ color: "#b9b2a2", fontSize: 14 }}>{e.degree}</p>
            <p style={{ color: "#cbc3b3", fontSize: 14 }}>
              {e.location} &middot; {e.detail}
            </p>
          </div>
        ))}
      </div>

      <p className="mono mb-4" style={{ color: "#f4efe4", fontSize: 16, fontWeight: 700, letterSpacing: "0.04em" }}>
        Certifications
      </p>
      <ul className="list-disc space-y-1.5 pl-5" style={{ color: "#b9b2a2", fontSize: 14, lineHeight: 1.8 }}>
        {certifications.map((c: Certification) => (
          <li key={c.name}>
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="cert-link">
                {c.name}
              </a>
            ) : (
              <span style={{ color: "#b9b2a2" }}>{c.name}</span>
            )}{" "}
            <span style={{ color: "#8f8775" }}>— {c.date}</span>
          </li>
        ))}
      </ul>
    </RevealSection>
  );
}
