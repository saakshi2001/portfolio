import { profile } from "@/lib/data";
import { RevealSection } from "./RevealSection";

export function About() {
  return (
    <RevealSection id="about">
      <span className="section-label">About me</span>
      <h2 className="section-title">
        Building things
        <br />
        with intention.
      </h2>
      <p style={{ color: "#ada48f", lineHeight: 1.9, fontSize: 16, maxWidth: 640 }}>{profile.about}</p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-7 inline-flex items-center gap-1.5 font-semibold transition-all"
        style={{ color: "#4fd6c4", fontSize: 15, textDecoration: "none" }}
      >
        {profile.email} →
      </a>
    </RevealSection>
  );
}
