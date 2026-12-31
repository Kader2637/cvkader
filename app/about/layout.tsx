import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Abdul Kader",
  description: "Profil Abdul Kader, Full Stack Developer dan Founder Aether Nusantara.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Tentang Abdul Kader",
    description: "Full Stack Developer, Systems Architect, dan Founder Aether Nusantara.",
    url: "/about",
    images: [{ url: "/assets/og/about.jpg", width: 1200, height: 630, alt: "Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Abdul Kader",
    description: "Profil dan perjalanan karier Abdul Kader.",
    images: ["/assets/og/about.jpg"],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
