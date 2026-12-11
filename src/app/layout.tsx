import type { Metadata, Viewport } from "next";
import { BRANDING } from "@/config/branding";
import { fredoka, playfair, plusJakarta } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${BRANDING.appName} — Buat Kartu Ulang Tahun Pertama Anak`,
  description: BRANDING.appTagline,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${playfair.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-[#f6f4ef] text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
