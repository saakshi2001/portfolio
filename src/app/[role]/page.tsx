import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioPage } from "@/components/PortfolioPage";
import { personas, profile } from "@/lib/data";
import { ROLE_SLUGS, personaForSlug } from "@/lib/roles";

type RouteParams = { role: string };

export function generateStaticParams() {
  return Object.keys(ROLE_SLUGS).map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { role } = await params;
  const persona = personaForSlug(role);
  if (!persona) return {};
  const info = personas.find((p) => p.id === persona);
  return {
    title: `${profile.name} — ${info?.label ?? ""}`,
    description: info?.tagline ?? "",
  };
}

export default async function RolePage({ params }: { params: Promise<RouteParams> }) {
  const { role } = await params;
  const persona = personaForSlug(role);
  if (!persona) notFound();
  return <PortfolioPage role={persona} />;
}
