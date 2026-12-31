import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pendidikan Abdul Kader",
  description: "Riwayat pendidikan dan pelatihan Abdul Kader di bidang teknologi.",
  alternates: { canonical: "/education" },
  openGraph: {
    title: "Pendidikan Abdul Kader",
    description: "Riwayat pendidikan dan pengembangan kompetensi teknologi.",
    url: "/education",
    images: [{ url: "/assets/og/education.jpg", width: 1200, height: 630, alt: "Pendidikan Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pendidikan Abdul Kader",
    description: "Riwayat pendidikan dan pelatihan Abdul Kader.",
    images: ["/assets/og/education.jpg"],
  },
};

export default function EducationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
