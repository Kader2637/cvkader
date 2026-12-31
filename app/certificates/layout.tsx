import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sertifikat Abdul Kader",
  description: "Sertifikasi dan pencapaian Abdul Kader dalam pengembangan perangkat lunak.",
  alternates: { canonical: "/certificates" },
  openGraph: {
    title: "Sertifikat Abdul Kader",
    description: "Sertifikasi, kompetisi, dan pencapaian profesional.",
    url: "/certificates",
    images: [{ url: "/assets/og/certificates.jpg", width: 1200, height: 630, alt: "Sertifikat Abdul Kader" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sertifikat Abdul Kader",
    description: "Sertifikasi dan pencapaian Abdul Kader.",
    images: ["/assets/og/certificates.jpg"],
  },
};

export default function CertificatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
