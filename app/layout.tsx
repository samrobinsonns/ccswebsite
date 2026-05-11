import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CCS Leeds - Leased Lines, Broadband & Web Hosting",
    template: "%s | CCS Leeds",
  },
  description:
    "CCS Leeds are leading experts in UK networks - providing professional services in internet connectivity, hosting, telephony and network security.",
  keywords: [
    "leased line",
    "broadband",
    "web hosting",
    "colocation",
    "VoIP",
    "Leeds",
    "UK internet provider",
  ],
  authors: [{ name: "C.C.S. (Leeds) Ltd." }],
  creator: "CCS Leeds",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.ccsleeds.co.uk",
    siteName: "CCS Leeds",
    title: "CCS Leeds - Leased Lines, Broadband & Web Hosting",
    description:
      "Leading experts in UK networks, providing professional services in internet connectivity, hosting, telephony and network security.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CCS Leeds - Leased Lines, Broadband & Web Hosting",
    description: "UK network, broadband and hosting specialists based in Leeds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
