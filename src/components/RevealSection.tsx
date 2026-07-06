"use client";

import { useEffect, useRef, ReactNode } from "react";

export function RevealSection({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("section-visible");
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`section-hidden reveal-section relative mx-auto w-full max-w-5xl px-6 py-24 sm:py-28 ${className}`}
    >
      <div className="reveal-rail" />
      {children}
    </section>
  );
}
