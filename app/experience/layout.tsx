import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pengalaman Abdul Kader",
  description: "Pengalaman kerja, kepemimpinan, dan kontribusi Abdul Kader di bidang teknologi.",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Pengalaman Abdul Kader",
    description: "Founder Aether Nusantara dan pengalaman sebagai Full Stack Developer.",
    url: "/experience",
    images: [{ url: "/assets/og/experience.jpg", width: 1200, height: 630, alt: "Pengalaman Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pengalaman Abdul Kader",
    description: "Pengalaman kerja dan kepemimpinan Abdul Kader.",
    images: ["/assets/og/experience.jpg"],
  },
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
