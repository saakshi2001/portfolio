import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer
      className="mono flex flex-col items-center justify-between gap-3 px-6 py-7 sm:flex-row sm:px-9"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: "#6b6457", fontSize: 12.5 }}
    >
      <span>
        &copy; {new Date().getFullYear()} {profile.name}
      </span>
      <div className="flex items-center gap-5">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-link">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="social-link">
          Email
        </a>
      </div>
    </footer>
  );
}
