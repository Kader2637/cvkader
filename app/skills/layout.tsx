import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keahlian Abdul Kader",
  description: "Keahlian Full Stack Development, Cloud, DevOps, IoT, dan Software Engineering.",
  alternates: { canonical: "/skills" },
  openGraph: {
    title: "Keahlian Abdul Kader",
    description: "Laravel, React, Next.js, Cloud, DevOps, IoT, dan teknologi modern.",
    url: "/skills",
    images: [{ url: "/assets/og/skills.jpg", width: 1200, height: 630, alt: "Keahlian Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keahlian Abdul Kader",
    description: "Full Stack, Cloud, DevOps, IoT, dan Software Engineering.",
    images: ["/assets/og/skills.jpg"],
  },
};

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
