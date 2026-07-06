"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

const OBSERVED_IDS = ["home", ...LINKS.map((l) => l.id), "contact"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    // A thin horizontal band through the vertical center of the viewport.
    // Whichever section overlaps it "wins" — works regardless of how tall
    // any individual section is (a fixed 0.5 area-ratio threshold fails for
    // sections taller than the viewport, like contact).
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { threshold: 0, rootMargin: "-45% 0px -45% 0px" }
    );
    for (const id of OBSERVED_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed inset-x-0 top-0 z-[200] flex items-center justify-between px-6 py-4 transition-all duration-300 sm:px-9"
      style={{
        background: scrolled ? "rgba(10,11,13,0.82)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
      }}
    >
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="logo-mark"
        aria-label="Back to top"
      >
        SN
      </a>

      <div className="flex items-center gap-4">
        <div className="nav-tabs">
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={`nav-tab ${active === id ? "active" : ""}`}>
              {label}
            </a>
          ))}
        </div>
        <a href="#contact" className="btn-primary" style={{ padding: "9px 20px", fontSize: 13 }}>
          Contact me
        </a>
      </div>
    </nav>
  );
}
