import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PersonaProvider } from "@/lib/persona-context";
import { SkillProvider } from "@/lib/skill-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saakshi Rajeev Narayan — Portfolio",
  description:
    "MS Computer Science @ New York University. AI Engineer, Software Engineer, and Data Engineer building production-ready systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PersonaProvider>
          <SkillProvider>{children}</SkillProvider>
        </PersonaProvider>
      </body>
    </html>
  );
}
