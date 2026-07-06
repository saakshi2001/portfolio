"use client";

import { useRouter } from "next/navigation";
import { personas } from "@/lib/data";
import { usePersona } from "@/lib/persona-context";
import { SLUG_BY_PERSONA } from "@/lib/roles";

export function PersonaToggle() {
  const { persona, source } = usePersona();
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {personas.map((p) => {
        const active = persona === p.id;
        const viaUrl = active && source === "url";

        return (
          <button
            key={p.id}
            onClick={() => router.push(`/${SLUG_BY_PERSONA[p.id]}`)}
            className={`persona-tab mono rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${active ? "is-active" : ""}`}
            style={
              viaUrl
                ? {
                    background: "linear-gradient(135deg, #2bb3a3, #4fd6c4)",
                    color: "#06231f",
                    border: "1px solid transparent",
                    boxShadow: "0 10px 28px rgba(43,179,163,0.4)",
                  }
                : active
                  ? {
                      background: "linear-gradient(135deg, #f0a23a, #c2603a)",
                      color: "#100b06",
                      border: "1px solid transparent",
                      boxShadow: "0 10px 28px rgba(240,162,58,0.35)",
                    }
                  : {
                      color: "#ada48f",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(255,255,255,0.02)",
                    }
            }
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
