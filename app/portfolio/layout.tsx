import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio Abdul Kader",
  description: "Kumpulan proyek web, mobile, IoT, AI, dan game karya Abdul Kader.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio Abdul Kader",
    description: "Proyek web, mobile, IoT, AI, dan game yang telah dikembangkan.",
    url: "/portfolio",
    images: [{ url: "/assets/og/portfolio.jpg", width: 1200, height: 630, alt: "Portfolio Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio Abdul Kader",
    description: "Karya web, mobile, IoT, AI, dan game Abdul Kader.",
    images: ["/assets/og/portfolio.jpg"],
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
