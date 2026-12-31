import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Abdul Kader",
  description: "Hubungi Abdul Kader untuk proyek, kolaborasi, dan solusi digital.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Hubungi Abdul Kader",
    description: "Tersedia untuk proyek Full Stack, Cloud, dan solusi digital.",
    url: "/contact",
    images: [{ url: "/assets/og/contact.jpg", width: 1200, height: 630, alt: "Kontak Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hubungi Abdul Kader",
    description: "Hubungi untuk proyek dan kolaborasi teknologi.",
    images: ["/assets/og/contact.jpg"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
