"use client";

import { useEffect, useState } from "react";
import { profile, personas, Persona } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";
import { PersonaToggle } from "./PersonaToggle";

const resumeByPersona: Record<Persona, string> = {
  ai: "/resumes/ai/Saakshi Rajeev Narayan Resume.pdf",
  swe: "/resumes/swe/Saakshi Rajeev Narayan Resume.pdf",
  data: "/resumes/data/Saakshi Rajeev Narayan Resume.pdf",
};

const CTA_COUNT = 4; // resume, github, linkedin, contact

export function Hero() {
  const { persona } = usePersona();
  const active = personas.find((p) => p.id === persona);
  const resumeHref = persona ? resumeByPersona[persona] : resumeByPersona.swe;

  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setSpotlightIndex((i) => (i + 1) % CTA_COUNT);
    }, 3000);
    return () => clearInterval(interval);
  }, [paused]);

  const spotlight = (index: number) => (!paused && spotlightIndex === index ? "cta-spotlight" : "");

  return (
    <div
      id="home"
      className="relative flex min-h-[680px] items-center justify-center overflow-hidden"
      style={{ height: "100vh" }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]"
        style={{ height: 220, background: "linear-gradient(to top, #0a0b0d, transparent)" }}
      />

      <div className="relative z-[2] mx-auto max-w-3xl px-6 text-center">
        <h1
          className="display fade-up mb-4"
          style={{
            fontSize: "clamp(22px, 6.5vw, 70px)",
            fontWeight: 700,
            color: "#f4efe4",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            opacity: 0,
            animationDelay: "0.1s",
          }}
        >
          {profile.name}
        </h1>
        <p className="fade-up gradient-text mb-1.5" style={{ fontSize: "clamp(18px, 3vw, 24px)", fontWeight: 700, opacity: 0, animationDelay: "0.22s" }}>
          {profile.roleline}
        </p>
        <p
          className="fade-up mb-5 mono"
          style={{
            fontSize: "clamp(12px, 1.5vw, 14px)",
            fontWeight: 700,
            opacity: 0,
            animationDelay: "0.28s",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(240,162,58,0.08)",
            border: "1px solid rgba(240,162,58,0.28)",
            borderRadius: 999,
            padding: "5px 14px",
            color: "#ffc169",
            letterSpacing: "0.02em",
          }}
        >
          <span style={{ color: "#f0a23a", fontSize: 9 }}>◆</span>
          {profile.subline}
        </p>
        <p
          className="fade-up mx-auto mb-9 max-w-xl"
          style={{ color: "#ada48f", fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.8, opacity: 0, animationDelay: "0.34s" }}
        >
          {active ? active.tagline : "I build AI-powered applications, scalable backend systems, and real-time data pipelines."}
        </p>

        <div className="fade-up mb-8" style={{ opacity: 0, animationDelay: "0.42s" }}>
          <PersonaToggle />
        </div>

        <div
          className="fade-up flex flex-wrap items-center justify-center gap-3.5"
          style={{ opacity: 0, animationDelay: "0.5s" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <a href={resumeHref} download className={`btn-primary ${spotlight(0)}`}>
            Resume
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`btn-ghost ${spotlight(1)}`}>
            GitHub →
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`btn-ghost ${spotlight(2)}`}>
            LinkedIn →
          </a>
          <a href="#contact" className={`btn-ghost ${spotlight(3)}`}>
            Contact →
          </a>
        </div>
      </div>
    </div>
  );
}
