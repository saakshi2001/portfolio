"use client";

import { profile, Persona } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";
import { RevealSection } from "./RevealSection";

const resumeByPersona: Record<Persona, string> = {
  ai: "/resumes/ai/Saakshi Rajeev Narayan Resume.pdf",
  swe: "/resumes/swe/Saakshi Rajeev Narayan Resume.pdf",
  data: "/resumes/data/Saakshi Rajeev Narayan Resume.pdf",
};

const STATS = [
  { value: "May 2027", label: "Anticipated graduation" },
  { value: "2 years", label: "Industry experience" },
];

export function Contact() {
  const { persona } = usePersona();
  const resumeHref = persona ? resumeByPersona[persona] : resumeByPersona.ai;

  return (
    <RevealSection id="contact">
      <div className="contact-grid">
        <div>
          <span className="pill-label mb-6 inline-block">Get in touch</span>
          <h2 className="section-title" style={{ marginBottom: 18 }}>
            Let&apos;s build something.
          </h2>
          <p style={{ color: "#b9b2a2", fontSize: 16, maxWidth: 460, lineHeight: 1.8, marginBottom: 24 }}>
            Open to internships and new-grad roles in AI, backend, and data engineering — if there&apos;s a fit, I&apos;d love to hear from you.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              Email me
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              GitHub ↗
            </a>
            <a href={resumeHref} download className="btn-ghost">
              Resume ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
