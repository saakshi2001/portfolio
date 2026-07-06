"use client";

import { useEffect, useState } from "react";

const SECTIONS = ["home", "about", "skills", "projects", "experience", "education", "contact"];

export function ProgressRail() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    // A thin band through the vertical center of the viewport — whichever
    // section overlaps it "wins". Robust regardless of how tall any given
    // section is (a fixed area-ratio threshold gets stuck on tall sections).
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { threshold: 0, rootMargin: "-45% 0px -45% 0px" }
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="progress-rail fixed right-6 top-1/2 z-[150] hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
      {SECTIONS.map((id) => (
        <button
          key={id}
          aria-label={`Go to ${id}`}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
          className={`progress-dot ${active === id ? "active" : ""}`}
        />
      ))}
    </div>
  );
}
